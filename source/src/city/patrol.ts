import * as THREE from 'three';
import { DESTROYER, SEA, SUB } from './harbour';
import { COAST, RAIL } from './land';

/*
 * The Sentinel's patrol round the island, and the submarine's short trips. Everything is in the harbour's own space:
 * +z leads out to sea, and the city lies behind it.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const flat = (points: readonly (readonly [number, number])[]) => new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');

/** From the city's map to the harbour's, which lies at [-62, 42] and is turned by a quarter. */
export const fromCity = (x: number, z: number): [number, number] => [z - 42, -(x + 62)];
export const toCity = (x: number, z: number): [number, number] => [-z - 62, x + 42];

/** How fast the ship goes by itself, and how fast it turns at that speed, with the rudder hard over. */
export const CRUISE = 6.8;
export const turnRate = (speed: number) => 0.3 * clamp(speed / 5, 0.35, 1.2);

/** Out between the breakwaters. The ship comes back the same way, stern first, so that its bow points to the sea again. */
const GATE: [number, number][] = [[DESTROYER.x, DESTROYER.z], [DESTROYER.x, 23], [-17.6, 30.5], [-12.4, 35.8], [-4, 38], [5, 41], [13, 50], [19, 73], [24, 100]];
/** Round the north of the island and back, always west and north of the railway bridges and clear of the small boats. */
const ROUND = ([[-186, 46], [-190, 10], [-176, -50], [-144, -108], [-88, -148], [-12, -164], [60, -162], [120, -136], [150, -98], [160, -62], [158, -32], [143, -14], [125, -20], [115, -46], [106, -80], [80, -107], [30, -124], [-30, -120], [-84, -98], [-120, -56], [-136, -12]] as const).map(([x, z]) => fromCity(x, z));
const HOME: [number, number][] = [[-27, 80], [-6, 74.5], [8, 75], [18.5, 84], [24, 100]];
const way = flat([...GATE, ...ROUND, ...HOME]);
way.arcLengthDivisions = 1600;
const total = way.getLength();
const gate = flat([...GATE, ROUND[0]!]);
gate.arcLengthDivisions = 600;
/** How far it is from the pier to where it waits outside, along the gate. */
const out = (() => {
  const p = new THREE.Vector3();
  let [best, at] = [Infinity, 0];
  for (let i = 0; i <= 600; i++) {
    const d = gate.getPointAt(i / 600, p).distanceTo(new THREE.Vector3(24, 0, 100));
    if (d < best) [best, at] = [d, i / 600];
  }
  return at * gate.getLength();
})();

/** Where someone who takes the wheel at the pier begins: out in open water. */
const START = (() => {
  const [x, z] = fromCity(-168, -66);
  const p = new THREE.Vector3();
  let [best, at] = [Infinity, 0];
  for (let d = out; d < total / 2; d += 2) {
    way.getPointAt(d / total, p);
    const far = Math.hypot(p.x - x, p.z - z);
    if (far < best) [best, at] = [far, d];
  }
  return at;
})();

export type ShipDoing = 'docked' | 'leaving' | 'patrol' | 'drill' | 'waiting' | 'returning';

/** Where the ship is on its patrol. It is moved by steps, so it can be held, hurried or steered at any moment. */
export class Patrol {
  readonly at = new THREE.Vector3(DESTROYER.x, SEA, DESTROYER.z);
  turn = 0;
  speed = 0;
  /** How far it has come. Null at the pier. */
  private d: number | null = null;
  private astern: number | null = null;
  /** Seconds at the pier. It starts with some, so the first patrol begins soon. */
  docked = 78;
  /** Someone sent it out, or wants to see it come home. */
  sent = false;
  recalled = false;
  /** How fast it goes: 1 is normal, 0 holds it where it is. */
  pace = 1;
  /** While it is steered by hand: which way, from -1 to 1. */
  helm: number | null = null;
  /** Where the rudder is. It follows the helm, and the ship leans with it. */
  rudder = 0;
  /** After steering by hand it goes back to its way over this distance. */
  private aside = { x: 0, z: 0, turn: 0, left: 0, time: 16 };
  private readonly p = new THREE.Vector3();
  private readonly v = new THREE.Vector3();

  get doing(): ShipDoing {
    if (this.astern !== null) return this.astern >= out ? 'waiting' : 'returning';
    if (this.d === null) return 'docked';
    if (this.d < out) return 'leaving';
    return this.ranging ? 'drill' : 'patrol';
  }
  /** On the stretch in front of the practice targets. */
  private get ranging() {
    const [x, z] = toCity(this.at.x, this.at.z);
    return this.helm === null && this.d !== null && this.d < total * 0.55 && z < -146 && x > -62 && x < 92;
  }
  /** Seconds until it is back, roughly. */
  get back() {
    if (this.d === null && this.astern === null) return 0;
    return this.astern !== null ? this.astern / 3 : (total - this.d!) / 6.6 + out / 3;
  }

  /** `clear` says whether the way through the gate is free, and `ready` whether everyone is on board. `seen` is false while nobody can see the ship. */
  move(step: number, clear: boolean, ready: boolean, seen: boolean) {
    const { p, v, aside } = this;
    if (this.helm === null) this.rudder *= Math.exp(-step * 1.5);
    if (this.d === null && this.astern === null) {
      this.docked += step;
      this.speed = 0;
      this.recalled = false;
      if (clear && ready && (this.sent || this.docked > 100)) {
        this.d = 0;
        this.sent = false;
      } else return;
    }
    if (this.recalled && !seen && this.d !== null && this.d > out + 20 && this.d < total - 90) this.d = total - 80;
    if (this.astern !== null) {
      // It waits outside until the cargo ship lies still, then goes in backwards, slower and slower
      const goal = this.astern >= out && !clear ? 0 : Math.min(3.4, 0.35 + this.astern * 0.16);
      this.speed += (goal * this.pace - this.speed) * (1 - Math.exp(-step * 0.5));
      this.astern = Math.max(0, this.astern - this.speed * step);
      const u = clamp(this.astern / gate.getLength(), 0, 1);
      gate.getPointAt(u, p);
      gate.getTangentAt(u, v);
      if (this.astern < 0.04) {
        this.astern = this.d = null;
        this.docked = 0;
        this.speed = 0;
      }
    } else {
      const d = this.d!;
      const goal = d < out ? Math.min(4.6, 0.5 + d * 0.09) : Math.min(this.ranging ? 5 : 6.8, 0.4 + (total - d) * 0.14);
      if (this.helm !== null && d >= out) {
        // By hand, anywhere at sea. It answers a little late, as a ship does, and turns slowly when it lies still.
        this.speed += (CRUISE * this.pace - this.speed) * (1 - Math.exp(-step * 0.7));
        this.rudder += (this.helm - this.rudder) * (1 - Math.exp(-step * 2.4));
        this.turn += this.rudder * step * turnRate(this.speed);
        this.at.x += Math.sin(this.turn) * this.speed * step;
        this.at.z += Math.cos(this.turn) * this.speed * step;
        this.freed = true;
        return;
      }
      this.speed += (goal * this.pace - this.speed) * (1 - Math.exp(-step * 0.5));
      if (this.freed) this.rejoin();
      this.d = Math.min(total, this.d! + this.speed * step);
      const u = this.d / total;
      way.getPointAt(u, p);
      way.getTangentAt(u, v);
      if (this.d >= total - 0.05) {
        this.astern = out;
        this.d = null;
      }
    }
    aside.left = Math.max(0, aside.left - step / aside.time);
    const k = smoothstep(aside.left, 0, 1);
    const goal = Math.atan2(v.x, v.z);
    this.at.set(p.x + aside.x * k, SEA, p.z + aside.z * k);
    if (k > 0) {
      const turn = goal + aside.turn * k;
      this.turn += Math.atan2(Math.sin(turn - this.turn), Math.cos(turn - this.turn)) * (1 - Math.exp(-step * 0.8));
    } else {
      // The way is a little uneven, a ship is not
      const off = Math.atan2(Math.sin(goal - this.turn), Math.cos(goal - this.turn));
      const most = 0.3 * step;
      this.turn += clamp(off * (1 - Math.exp(-step * (0.12 + this.speed * 0.42))), -most, most);
    }
  }
  private freed = false;
  /** Puts it out in open water, north-west of the island. Only while nobody can see it happen. */
  putOut() {
    this.astern = null;
    this.d = START;
    this.aside.left = 0;
    this.speed = CRUISE * 0.7;
    this.rudder = 0;
    way.getPointAt(START / total, this.p);
    way.getTangentAt(START / total, this.v);
    this.at.set(this.p.x, SEA, this.p.z);
    this.turn = Math.atan2(this.v.x, this.v.z);
  }
  /** Finds the nearest place of its way after it was steered by hand, and goes there gently. */
  private rejoin() {
    this.freed = false;
    const [x, z] = [this.at.x, this.at.z];
    let [best, at] = [Infinity, this.d!];
    for (let d = out; d < total - 90; d += 4) {
      way.getPointAt(d / total, this.p);
      way.getTangentAt(d / total, this.v);
      const ahead = (this.p.x - x) * Math.sin(this.turn) + (this.p.z - z) * Math.cos(this.turn);
      const off = Math.hypot(this.p.x - x, this.p.z - z) + (ahead < 0 ? 30 : 0) + 14 * (1 - (this.v.x * Math.sin(this.turn) + this.v.z * Math.cos(this.turn)));
      if (off < best) [best, at] = [off, d];
    }
    this.d = at;
    way.getPointAt(at / total, this.p);
    way.getTangentAt(at / total, this.v);
    const goal = Math.atan2(this.v.x, this.v.z);
    // The farther away it is, the longer it takes
    const far = Math.hypot(x - this.p.x, z - this.p.z);
    Object.assign(this.aside, { time: Math.max(16, far / 3.5), x: x - this.p.x, z: z - this.p.z, turn: Math.atan2(Math.sin(this.turn - goal), Math.cos(this.turn - goal)), left: 1 });
    // Where land or a bridge lies between, or it would take too long, it is back on its way at once
    let clear = far < 90;
    for (let k = 0; clear && k < 1; k += 0.1) clear = openSea(lerp(this.p.x, x, k), lerp(this.p.z, z, k), false) > 8;
    if (clear) return;
    this.aside.left = 0;
    this.at.set(this.p.x, SEA, this.p.z);
    this.turn = goal;
  }
  /** Takes the wheel out of the visitor's hands, while nobody can see the ship. */
  giveBack() {
    this.helm = null;
    this.pace = 1;
    if (this.freed) this.rejoin();
  }
  /** For tests: puts it at a share of its way. */
  skip(share: number) {
    this.astern = null;
    this.d = share * total;
    way.getTangentAt(share, this.v);
    this.turn = Math.atan2(this.v.x, this.v.z);
  }
}

/* ---------- where it is safe to shoot ---------- */

let coast: THREE.Vector3[] = [];
let rails: [number, number][] = [];
// Worked out at the first question, when every file has been read
const survey = () => {
  coast = new THREE.CatmullRomCurve3(COAST.map(([x, z]) => { const [a, b] = fromCity(x, z); return new THREE.Vector3(a, 0, b); }), true).getPoints(90);
  rails = RAIL.map(([x, z]) => fromCity(x, z));
};
/** How far a place is from anything that must not be hit: the island, the harbour and the railway bridges. Negative on land. `lane`: also from the way of the cargo ship. */
export function openSea(x: number, z: number, lane = true) {
  if (!coast.length) survey();
  let far = Infinity;
  let inside = false;
  coast.forEach((a, i) => {
    const b = coast[(i + 1) % coast.length]!;
    far = Math.min(far, Math.hypot(a.x - x, a.z - z));
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) inside = !inside;
  });
  for (let i = 1; i < rails.length; i++) {
    const [[ax, az], [bx, bz]] = [rails[i - 1]!, rails[i]!];
    const k = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2), 0, 1);
    far = Math.min(far, Math.hypot(lerp(ax, bx, k) - x, lerp(az, bz, k) - z));
  }
  // The harbour with its boats, and the way of the cargo ship
  const boats = Math.max(Math.abs(x - 0) - 46, Math.abs(z - 30) - 36);
  const cargo = Math.max(Math.abs(x - 27) - 14, 0, 60 - z);
  far = Math.min(far, Math.max(0, boats), lane && z > 60 ? cargo : Infinity);
  return inside ? -far : far;
}

/** The edge of the map for a ship, from the middle of the city. */
const EDGE = 285;
/** How far a ship at this place is from the coast, the bridges, the harbour and the edge of the map. */
export function seaRoom(x: number, z: number) {
  const [cx, cz] = toCity(x, z);
  return Math.min(openSea(x, z, false), EDGE - Math.hypot(cx, cz + 20));
}

/** The officer on watch. The wheel does what the visitor wants, as long as the next seconds stay clear of everything. */
export class Lookout {
  private last = 0;
  /** The visitor steers at something, and the officer steers past it. */
  busy = false;
  constructor(private patrol: Patrol, private room: (x: number, z: number) => number) {}
  /** How much room bow, middle and stern have on the way ahead with this helm. */
  private ahead(helm: number, seconds: number) {
    const { at, speed } = this.patrol;
    let [x, z, turn, rudder] = [at.x, at.z, this.patrol.turn, this.patrol.rudder];
    const pace = Math.max(3, speed);
    let least = Infinity;
    const [n, long] = [6, seconds / 6];
    for (let i = 0; i <= n; i++) {
      if (i) {
        rudder += (helm - rudder) * (1 - Math.exp(-long * 2.4));
        turn += rudder * turnRate(pace) * long;
        x += Math.sin(turn) * pace * long;
        z += Math.cos(turn) * pace * long;
      }
      for (const off of [10, 0, -10]) least = Math.min(least, this.room(x + Math.sin(turn) * off, z + Math.cos(turn) * off));
    }
    return least;
  }
  /** What the wheel does, and how fast the ship may go. */
  steer(want: number): { helm: number; pace: number } {
    const need = Math.min(7, this.ahead(0, 0) - 0.02);
    const seconds = 5;
    this.busy = false;
    if (this.ahead(want, seconds) >= need) {
      this.last = 0;
      return { helm: want, pace: 2 };
    }
    this.busy = true;
    let best: { helm: number; cost: number } | null = null;
    let most = { helm: 0, room: -Infinity };
    for (let helm = -1; helm <= 1.01; helm += 0.25) {
      const room = this.ahead(helm, seconds);
      if (room > most.room) most = { helm, room };
      // Once it has chosen a side it stays with it
      const cost = Math.abs(helm - want) + (this.last && Math.sign(helm) !== this.last ? 1.5 : 0);
      if (room >= need && (!best || cost < best.cost)) best = { helm, cost };
    }
    const helm = best?.helm ?? most.helm;
    this.last = Math.sign(helm) || this.last;
    return { helm, pace: best ? 1 : 0 };
  }
}

/* ---------- the submarine ---------- */

/** Seconds: it casts off and dives, runs under water, comes up at sea, and goes home the same way. */
const SAIL = { dive: 11.5, far: 40, up: 34, home: 44 } as const;
export const TRIP = SAIL.dive + SAIL.far + SAIL.up + SAIL.home;
const REST = 150;
const under = flat([[SUB.x + 9, SUB.z + 17.5], [2, 44], [10, 66], [2, 92], [-24, 104], [-52, 100], [-80, 95], [-104, 100], [-112, 112], [-98, 124], [-60, 122], [-20, 112], [-2, 86], [-4, 56], [SUB.x + 1, 34], [SUB.x, SUB.z + 2.4]]);
under.arcLengthDivisions = 500;

export interface SubSpot {
  /** Seconds since it cast off, while it dives beside the pier. */
  dive: number | null;
  /** Seconds since it began to rise beside the pier. */
  rise: number | null;
  /** Where it is out at sea, how deep, and which way it faces. */
  sea: { x: number; z: number; deep: number; turn: number; tilt: number; speed: number } | null;
}
export class SubPatrol {
  private t = -46;
  readonly now: SubSpot = { dive: null, rise: null, sea: null };
  /** Someone is at the pier: it doesn't leave, and comes home as soon as it can. */
  wanted = false;
  readonly deepest = 13;
  private readonly p = new THREE.Vector3();
  private readonly v = new THREE.Vector3();

  get away() {
    return this.t >= 0;
  }
  /** `clear`: no ship is in the way at the gate. */
  move(step: number, clear: boolean, riseTime: number) {
    const { now } = this;
    const before = this.t;
    if (before >= 0 || (clear && !this.wanted) || before < -5) this.t += step;
    now.dive = now.rise = now.sea = null;
    let t = this.t;
    if (t < 0) return;
    const sail = TRIP - SAIL.dive;
    if (this.wanted && t > SAIL.dive) {
      // Under water nobody sees it hurry
      const a = (t - SAIL.dive) / sail;
      const up = SAIL.far / sail;
      const down = (SAIL.far + SAIL.up) / sail;
      if (a < up - 0.05 || (a > down + 0.05 && a < 1)) t = this.t = TRIP;
      else if (a < down) t = this.t = Math.max(t, SAIL.dive + SAIL.far + SAIL.up - 5);
    }
    if (t < SAIL.dive) now.dive = t;
    else if (t < TRIP) {
      const s = t - SAIL.dive;
      // It gathers way and loses it again, and near the end it turns round under water, so that it lies at the pier as before
      const ramp = 7;
      const u = clamp((s < ramp ? (s * s) / (2 * ramp) : s > sail - ramp ? sail - ramp - (sail - s) ** 2 / (2 * ramp) : s - ramp / 2) / (sail - ramp), 0, 1);
      const swing = Math.PI * smoothstep(s, sail - 24, sail - 9);
      under.getPointAt(u, this.p);
      under.getTangentAt(u, this.v);
      const up = smoothstep(s, SAIL.far - 5, SAIL.far + 3) * (1 - smoothstep(s, SAIL.far + SAIL.up - 3, SAIL.far + SAIL.up + 6));
      const low = smoothstep(s, 2, 16) * (1 - smoothstep(s, sail - 14, sail - 1));
      now.sea = { x: this.p.x, z: this.p.z, deep: lerp(4.3, this.deepest, low) * (1 - up), turn: Math.atan2(this.v.x, this.v.z) + swing, tilt: up * (1 - up) * (s < SAIL.far + SAIL.up / 2 ? -0.5 : 0.45), speed: under.getLength() / sail };
    } else if (t < TRIP + riseTime) now.rise = t - TRIP;
    else this.t = -REST;
  }
  /** For tests, and when someone sends it out. */
  go(at = 0) {
    this.t = at;
  }
}
