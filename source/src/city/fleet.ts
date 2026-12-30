import * as THREE from 'three';
import { glide, type Track } from './glide';
import { BRIDGES, bridgeArm, person, suitcase, fuelTanker, baggageTrain, boardingStairs, jetBody, JET_ENGINE, jetFan, jetFlap, jetGear, lightProp, ON_FLOATS, seaplane, seaplaneGear, linerBody, linerFan, linerFlap, linerGear, propBlades, propBody, propGear, pushTug, RUNWAY, STANDS } from './airport';
import type { Sign } from './home';
import type { Massing } from './massing';

/**
 * The planes at the airport. They leave their stand backwards, taxi, take off over the sea, and come back to land.
 * Everything is worked out from one clock, so the picture is right at any moment and nothing can drift apart.
 * Distances are in the airport's own space: planes point to -x, and the terminal is at -z.
 */

type Name = 'jet' | 'liner' | 'prop' | 'small';
export type PlaneName = Name;
const FLIGHTS: Record<Name, string> = { jet: 'Flight SP 101', liner: 'Flight SP 108', prop: 'Flight SP 115', small: 'The little plane' };
/** Where the small plane rests in the hangar. */
const HANGAR = [21.8, -10.4] as const;
/** How fast to go after how many units: [distance, units a second]. */
type Pace = readonly (readonly [number, number])[];

interface Spot {
  at: THREE.Vector3;
  /** The way it moves. */
  way: THREE.Vector3;
  speed: number;
  bank: number;
}

const GROUND = 0.1;
const Z = RUNWAY.z;
const v3 = (x: number, z: number, y = 0) => new THREE.Vector3(x, y, z);
const { smoothstep, clamp, lerp } = THREE.MathUtils;

/** A way with a speed for every stretch of it. */
class Leg {
  readonly length: number;
  readonly lasts: number;
  private readonly when: number[] = [0];
  constructor(private curve: THREE.CatmullRomCurve3, private pace: Pace) {
    curve.arcLengthDivisions = 3000;
    this.length = curve.getLength();
    const n = 2500;
    for (let i = 1; i <= n; i++) this.when.push(this.when[i - 1]! + this.length / n / Math.max(0.35, this.speed(((i - 0.5) / n) * this.length)));
    this.lasts = this.when[n]!;
  }

  /** How long it takes to get this far. */
  reach(s: number) {
    return this.when[Math.min(this.when.length - 1, Math.ceil((s / this.length) * (this.when.length - 1)))]!;
  }

  private speed(s: number) {
    const i = this.pace.findIndex((p) => p[0] >= s);
    if (i <= 0) return this.pace[i < 0 ? this.pace.length - 1 : 0]![1];
    const [[a, from], [b, to]] = [this.pace[i - 1]!, this.pace[i]!];
    // Even braking: the square of the speed changes evenly with the distance
    return Math.sqrt(lerp(from * from, to * to, (s - a) / (b - a)));
  }

  at(t: number): Spot {
    const { when } = this;
    let [low, high] = [0, when.length - 1];
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (when[mid]! <= t) low = mid;
      else high = mid;
    }
    const u = clamp((low + clamp((t - when[low]!) / (when[high]! - when[low]!), 0, 1)) / (when.length - 1), 0, 1);
    const at = this.curve.getPointAt(u);
    at.y = Math.max(0, at.y);
    const way = this.curve.getTangentAt(u);
    const [before, after] = [this.curve.getTangentAt(Math.max(0, u - 0.02)), this.curve.getTangentAt(Math.min(1, u + 0.02))];
    let turn = Math.atan2(after.z, after.x) - Math.atan2(before.z, before.x);
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    return { at, way, speed: this.speed(u * this.length), bank: clamp(-turn * 2.2, -0.5, 0.5) * smoothstep(at.y, 3, 14) };
  }
}

const path = (points: THREE.Vector3[]) => new THREE.CatmullRomCurve3(points, false, 'centripetal');
const LIFT = 2;
const END = RUNWAY.to - 8;

function leaving([x, z]: readonly [number, number]) {
  const push = new Leg(path([v3(x, z), v3(x, z + 5), v3(x, Z - 6), v3(x - 1.6, Z - 1.6), v3(x - 5, Z), v3(x - 9, Z)]), [[0, 0.5], [4, 2.6], [Z - z, 2.4], [Z - z + 6, 0.4]]);
  const out = END - x + 9;
  const taxi = new Leg(path([v3(x - 9, Z), v3(x, Z), v3(END - 14, Z), v3(END - 7, Z - 0.6), v3(END - 3.6, Z - 1.7), ...Array.from({ length: 11 }, (_, i) => (((i - 5) * 23) / 180) * Math.PI).map((a) => v3(END + 2 + Math.cos(a) * 3.5, Z + Math.sin(a) * 3.5)), v3(END - 3.6, Z + 1.7), v3(END - 7, Z + 0.5), v3(END - 11, Z), v3(END - 15, Z)]), [[0, 0.5], [14, 13], [out - 24, 13], [out - 7, 3.8], [out + 18, 4.2], [out + 26, 0.4]]);
  const run = END - 15 - LIFT;
  const fly = new Leg(path([v3(END - 15, Z), v3(40, Z), v3(LIFT + 12, Z), v3(LIFT, Z), v3(-26, Z, 3.4), v3(-62, Z + 1, 12), v3(-108, Z + 8, 26), v3(-156, Z + 34, 42), v3(-196, Z + 86, 58), v3(-214, Z + 160, 74), v3(-210, Z + 250, 92)]), [[0, 0.6], [run, 22], [run + 60, 27], [run + 600, 30]]);
  return { push, taxi, fly };
}

function arriving([x, z]: readonly [number, number]) {
  const down = RUNWAY.to - 21;
  const points = [v3(300, Z + 120, 70), v3(262, Z + 60, 58), v3(214, Z + 16, 43), v3(166, Z, 28), v3(118, Z, 13.5), v3(86, Z, 4.2), v3(down + 8, Z, 0.7), v3(down, Z), v3(down - 10, Z), v3(x + 22, Z), v3(x + 9, Z), v3(x + 3.2, Z - 1), v3(x + 0.4, Z - 4.4), v3(x, Z - 8.5), v3(x, z + 3), v3(x, z)];
  const curve = path(points);
  const full = curve.getLength();
  const slow = full - (Z - z) - 14;
  const touch = slow - (down - x - 14);
  return { land: new Leg(curve, [[0, 27], [touch - 60, 25], [touch, 21], [slow, 5], [full - 6, 3.4], [full, 0.4]]), touch };
}

/** Out of the hangar, once round the whole city, and back to the front of the hangar. Then it is pushed in backwards by hand. */
function touring() {
  const [x, z] = HANGAR;
  const points = [v3(x, z), v3(x, -2), v3(x - 0.4, 3), v3(x - 4, 7.6), v3(12.4, 9.6), v3(11, 13), v3(9.4, Z - 1.4), v3(5, Z), v3(0, Z), v3(-14, Z), v3(-24, Z, 1), v3(-46, Z - 1, 8), v3(-74, Z - 14, 19), v3(-92, -34, 29), v3(-90, -88, 34), v3(-52, -134, 36), v3(18, -150, 36), v3(82, -128, 34), v3(122, -72, 30), v3(136, -18, 22), v3(118, 14, 12), v3(92, Z, 5.4), v3(66, Z, 0.7), v3(58, Z), v3(48, Z), v3(26, Z), v3(14.6, Z), v3(11.6, Z - 1.6), v3(11, 13), v3(12.2, 9.4), v3(16.4, 6), v3(19.3, 2.4), v3(20.4, 1.9), v3(21.5, 2.3), v3(21.9, 3.4), v3(21.9, 5.2)];
  const curve = path(points);
  const full = curve.getLength();
  // Distances to the places where the speed changes
  const along = (i: number) => path(points.slice(0, i + 1)).getLength();
  const [turn, line, off, down, slow] = [along(4), along(8), along(10), along(23), along(26)];
  const tour = new Leg(curve, [[0, 0.6], [4, 2.6], [turn, 3.4], [line, 1], [off, 13], [off + 60, 17], [down - 70, 17], [down, 12.5], [slow, 3.6], [full - 6, 2], [full, 0.4]]);
  return {
    tour,
    /** When it is away over the sea, and the runway is free. */
    clear: tour.reach(along(12)),
    tuck: new Leg(path([v3(21.9, 5.2), v3(21.8, 1), v3(x, z + 4), v3(x, z)]), [[0, 0.4], [3, 1.7], [12, 1.7], [15.6, 0.4]]),
  };
}

interface Craft {
  name: Name;
  group: THREE.Group;
  /** How it lies in the air, twice: the second follows the first, so that it never leans, turns or lifts its nose with a jerk. */
  lies: [[number, number, number], [number, number, number]] | null;
  /** Leans and climbs, while its shadow stays flat. */
  hull: THREE.Group;
  gear: THREE.Group;
  spins: THREE.Object3D[];
  flaps: THREE.Object3D[];
  shade: THREE.Mesh;
  glows: { sprite: THREE.Sprite; kind: 'steady' | 'beacon' | 'strobe' | 'landing'; size: number }[];
  pool: THREE.Mesh;
  stand: readonly [number, number];
  way: ReturnType<typeof leaving> & ReturnType<typeof arriving>;
  nose: number;
  turned: number;
}

type Doing = 'flown' | 'tour' | 'tuck' | 'parked' | 'push' | 'start' | 'taxi' | 'hold' | 'fly' | 'land' | 'away';

const START = 3;
const HOLD = 2.5;

/** A plane that someone else flies, in the airport's own space. It turns round y with its nose to -x. */
export interface Pilot {
  at: THREE.Vector3;
  turn: number;
  pitch: number;
  roll: number;
  power: number;
  speed: number;
}

export interface Fleet {
  /** Someone takes a plane over. In the air it goes on from where it is, and from the ground the autopilot has taken it up over the sea first. */
  take(name: Name): Pilot;
  /** It flies back by itself, lands when the runway is free, and waits on its stand until it is its turn again. */
  give(atOnce?: boolean): void;
  group: THREE.Group;
  /** `dark` runs from 0 to 1. While `still`, nothing is in the air. */
  move(seconds: number, dark: number, still: boolean): void;
  /** For a special delivery every plane waits on its stand, and the jet is away. */
  lent: boolean;
  /** The tower hurries the next plane along. Says what it told the pilot. */
  clear(): string;
  /** Someone is on their way to the airport: the quiet minutes are cut short until a plane is about to land or leave. */
  greet(): void;
  debug(at?: number): object;
  /** Called with a line for the speakers when a plane leaves or has landed. */
  onNews: ((words: string) => void) | null;
  whereIs(name: Name): { from: THREE.Vector3; doing: string; up: number };
  /** What a plane is about to do, in one line. */
  about(name: Name): string;
  /** The plane someone points at. */
  near(ray: THREE.Ray): Name | undefined;
  /** The planes themselves, for someone who looks from above. */
  craft: Record<Name, { group: THREE.Group; hull: THREE.Group; running(): boolean; doing(): string }>;
  /** What is too small to see from far away. */
  small: THREE.Object3D[];
  /** How loud the engines are, and where. */
  loudest: { level: number; at: THREE.Vector3 };
}

function softDisc() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const c = canvas.getContext('2d')!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

/** The outline of a plane from above, for the shadow under it. */
function outline(nose: number, tail: number, wide: number, span: number, wing: number, sweep: number) {
  const s = new THREE.Shape();
  const side: [number, number][] = [[-nose, 0], [-nose + 1, wide], [wing, wide], [wing + sweep, span], [wing + sweep + 0.7, span], [wing + 2.4, wide], [tail - 1.9, wide * 0.6], [tail - 0.8, span * 0.38], [tail - 0.2, span * 0.38], [tail, 0]];
  side.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z)));
  [...side].reverse().slice(1, -1).forEach(([x, z]) => s.lineTo(x, -z));
  return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
}

export function buildFleet(make: (draw: (m: Massing) => void) => THREE.Group, letter: (sign: Sign) => THREE.Mesh): Fleet {
  const group = new THREE.Group();
  const soft = softDisc();
  const add = (into: THREE.Object3D, draw: (m: Massing) => void, x = 0, y = 0, z = 0) => {
    const part = make(draw);
    part.position.set(x, y, z);
    into.add(part);
    return part;
  };
  const glow = (into: THREE.Object3D, colour: number, size: number, x: number, y: number, z: number, kind: Craft['glows'][number]['kind']) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: colour, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(size);
    into.add(sprite);
    return { sprite, kind, size };
  };

  // The small plane has a way of its own
  const idle = { ...leaving(STANDS.liner), ...arriving(STANDS.liner) };
  const craft = (name: Name, nose: number, shape: THREE.BufferGeometry, body: (m: Massing) => void, wheels: (m: Massing) => void): Craft => {
    const [plane, hull] = [new THREE.Group(), new THREE.Group()];
    hull.rotation.order = 'YZX';
    plane.add(hull);
    const stand = name === 'small' ? HANGAR : STANDS[name];
    add(hull, body);
    const shade = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ color: 0x0b1020, transparent: true, opacity: 0.3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(13, 7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: soft, color: 0xfff1cf, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4 }));
    group.add(plane, shade, pool);
    return { name, group: plane, hull, gear: add(hull, wheels), spins: [], flaps: [], shade, pool, glows: [], stand, way: name === 'small' ? idle : { ...leaving(stand), ...arriving(stand) }, nose, turned: 0, lies: null };
  };

  const around = touring();
  const liner = craft('liner', 7.15, outline(7.1, 7.5, 0.95, 7.5, -1.6, 2.6), linerBody, linerGear);
  for (const side of [-1, 1]) {
    liner.spins.push(add(liner.hull, linerFan, -2.39, 0.98, side * 2.68));
    const flap = add(liner.hull, linerFlap, 1.72, 1.6, side * 2.75);
    flap.rotation.x = -side * 0.09;
    liner.flaps.push(flap);
    liner.glows.push(glow(liner.hull, side > 0 ? 0xff4338 : 0x49ff8b, 1.3, 1.3, 2.1, side * 7.1, 'steady'), glow(liner.hull, 0xffffff, 2.2, 2.1, 2.2, side * 7.1, 'strobe'), glow(liner.hull, 0xfff3d6, 2.6, -1.6, 1.5, side * 0.95, 'landing'));
    const name = letter({ text: 'SAHAN AIR', at: [-1.7, 2.51, side * 0.775], size: [2.7, 0.3], colour: '#1d5f68' });
    name.rotation.order = 'YXZ';
    name.rotation.set(-0.66, side > 0 ? 0 : Math.PI, 0);
    liner.hull.add(name);
  }
  liner.glows.push(glow(liner.hull, 0xff4338, 1.7, -2.4, 3.02, 0, 'beacon'), glow(liner.hull, 0xffffff, 1.3, 7.6, 2, 0, 'steady'));

  const jet = craft('jet', 4.85, outline(4.8, 4.9, 0.55, 4.4, -1, 1.9), jetBody, jetGear);
  for (const side of [-1, 1]) jet.glows.push(glow(jet.hull, side > 0 ? 0xff4338 : 0x49ff8b, 0.95, 1.2, 1.4, side * 4.42, 'steady'), glow(jet.hull, 0xffffff, 1.6, 1.5, 1.45, side * 4.42, 'strobe'), glow(jet.hull, 0xfff3d6, 1.9, -1, 1, side * 0.6, 'landing'));
  for (const side of [-1, 1]) {
    jet.spins.push(add(jet.hull, jetFan, JET_ENGINE[0] - 0.52, JET_ENGINE[1], side * JET_ENGINE[2]));
    jet.flaps.push(add(jet.hull, jetFlap, 0.72, 0.985, side * 1.4));
  }
  jet.glows.push(glow(jet.hull, 0xff4338, 1.2, -1, 1.88, 0, 'beacon'));

  const prop = craft('prop', 3.15, outline(3.1, 3.3, 0.42, 3.55, -0.6, 0.1), propBody, propGear);
  for (const side of [-1, 1]) {
    prop.spins.push(add(prop.hull, propBlades, -1.16, 1.26, side * 1.35));
    prop.glows.push(glow(prop.hull, side > 0 ? 0xff4338 : 0x49ff8b, 0.8, -0.2, 1.46, side * 3.55, 'steady'), glow(prop.hull, 0xfff3d6, 1.6, -0.7, 1.34, side * 2.3, 'landing'));
  }
  prop.glows.push(glow(prop.hull, 0xff4338, 1, 0.4, 1.55, 0, 'beacon'));

  const small = craft('small', 2.5, outline(2.5, 2.7, 0.95, 3.1, -0.9, 0), seaplane, seaplaneGear);
  small.spins.push(add(small.hull, lightProp, -2.2, 1 + ON_FLOATS));
  // A clear disc hides the blades once they turn fast
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.8, 28).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x39424a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  disc.position.set(-2.24, 1 + ON_FLOATS, 0);
  small.hull.add(disc);
  for (const side of [-1, 1]) small.glows.push(glow(small.hull, side > 0 ? 0x49ff8b : 0xff4338, 0.7, -0.6, 2.57, side * 3.12, 'steady'), glow(small.hull, 0xfff3d6, 1.1, -0.98, 2.42, side * 1.42, 'landing'));
  small.glows.push(glow(small.hull, 0xff4338, 0.8, 0.42, 2.44, 0, 'beacon'));

  /* ---------- who goes when ---------- */

  const all: Record<Name, Craft> = { jet, liner, prop, small };
  const plan: { who: Name; what: 'leave' | 'come'; from: number }[] = [];
  const parts = (c: Craft) => {
    const push = c.way.push.lasts;
    const taxi = push + START + c.way.taxi.lasts;
    return { push, start: push + START, taxi, hold: taxi + HOLD, up: taxi + HOLD + 7.5, gone: taxi + HOLD + c.way.fly.lasts };
  };
  let end = 2;
  for (const [who, what] of [['jet', 'leave'], ['liner', 'come'], ['prop', 'leave'], ['jet', 'come'], ['liner', 'leave'], ['small', 'leave']] as const) {
    plan.push({ who, what, from: end });
    // While the little plane is out over the city, another one uses the free runway
    if (who === 'small') plan.push({ who: 'prop', what: 'come', from: end + around.clear });
    end += who === 'small' ? around.tour.lasts + around.tuck.lasts + 1 : what === 'leave' ? parts(all[who]).up + 2 : all[who].way.land.lasts + 1;
  }
  const round = end + 4;

  const state = (c: Craft, now: number): { doing: Doing; t: number } => {
    if (fleet.lent) return { doing: c.name === 'jet' ? 'away' : 'parked', t: 900 };
    // The last thing it set out to do, this round or the one before
    const mine = plan.filter((p) => p.who === c.name).map((p) => ({ ...p, since: (((now - p.from) % round) + round) % round }));
    const last = mine.reduce((a, b) => (a.since < b.since ? a : b));
    const t = last.since;
    if (c.name === 'small') return t < around.tour.lasts ? { doing: 'tour', t } : t < around.tour.lasts + around.tuck.lasts ? { doing: 'tuck', t: t - around.tour.lasts } : { doing: 'parked', t: t - around.tour.lasts - around.tuck.lasts };
    if (last.what === 'come') return t < c.way.land.lasts ? { doing: 'land', t } : { doing: 'parked', t: t - c.way.land.lasts };
    const at = parts(c);
    if (t < at.push) return { doing: 'push', t };
    if (t < at.start) return { doing: 'start', t: t - at.push };
    if (t < at.taxi) return { doing: 'taxi', t: t - at.start };
    if (t < at.hold) return { doing: 'hold', t: t - at.taxi };
    if (t < at.gone) return { doing: 'fly', t: t - at.hold };
    return { doing: 'away', t: t - at.gone };
  };

  /* ---------- a plane in other hands ---------- */

  let guest = null as { name: Name; stage: 'flown' | 'home' | 'land' | 'tour' | 'tuck' | 'parked'; t: number; pilot: Pilot; way: Track | null; far: number; round: boolean; since: number } | null;
  /** Seconds that a plane has flown on while the clock stood still. */
  const later = new Map<Name, number>();
  /** What a plane is really doing: its schedule, or what its guest does with it. */
  const real = (c: Craft, now: number): { doing: Doing; t: number } => {
    if (guest?.name !== c.name) {
      const s = state(c, now);
      const more = later.get(c.name) ?? 0;
      return more && s.doing === 'fly' ? (s.t + more < c.way.fly.lasts ? { doing: 'fly', t: s.t + more } : { doing: 'away', t: 0 }) : s;
    }
    return { doing: guest.stage === 'home' ? 'flown' : guest.stage, t: guest.t };
  };
  /** While someone else flies one of them, the others finish what they do, and nobody sets off or comes in. */
  const holding = () => {
    if (!guest || guest.stage === 'parked') return false;
    const next = Math.min(...plan.filter((p) => p.who !== guest!.name).map((p) => (((p.from - clock) % round) + round) % round));
    return next < 0.3 && others().every((c) => {
      const s = real(c, clock);
      return s.doing === 'parked' || s.doing === 'away' || (s.doing === 'fly' && s.t > 7);
    });
  };
  const others = () => Object.values(all).filter((c) => c.name !== guest?.name);
  /** Where a returning plane joins its usual way: the start of its approach, or for the little plane the last part of its round. */
  const joins = (name: Name) => {
    if (name !== 'small') return { t: 0, spot: all[name].way.land.at(0) };
    let t = around.clear;
    while (around.tour.at(t).at.x < 100) t += 0.5;
    return { t, spot: around.tour.at(t) };
  };
  const guide2 = (g: NonNullable<typeof guest>) => {
    const { at, turn, pitch } = g.pilot;
    const to = joins(g.name).spot;
    const ahead = v3(-Math.cos(turn) * Math.cos(pitch), Math.sin(turn) * Math.cos(pitch), Math.sin(pitch));
    // If the runway is busy, it goes once round out at sea first
    return g.round ? glide(at, to.way, to.at, to.way, 44, true) : glide(at, ahead, to.at, to.way, 36);
  };
  const fly = (step: number) => {
    const g = guest;
    if (!g) return;
    if (fleet.lent) return void (guest = null);
    g.t += step;
    g.since += step;
    const c = all[g.name];
    if (g.stage === 'home') {
      g.way ??= guide2(g);
      const { pilot: p } = g;
      // On the last stretch it takes the speed of what comes next
      const goal = lerp(27, joins(g.name).spot.speed, smoothstep(g.far, 0.6, 0.95));
      p.speed += (goal - p.speed) * (1 - Math.exp(-step));
      g.far += (p.speed * step) / g.way.getLength();
      const u = Math.min(1, g.far);
      p.at.copy(g.way.getPointAt(u));
      const [w, next] = [g.way.getTangentAt(u), g.way.getTangentAt(Math.min(1, u + 0.03))];
      let bend = Math.atan2(next.z, next.x) - Math.atan2(w.z, w.x);
      bend = Math.atan2(Math.sin(bend), Math.cos(bend));
      const soft2 = 1 - Math.exp(-step * 2.5);
      const turn = yaw(w) - p.turn;
      p.turn += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-step * 6));
      p.pitch += (Math.asin(clamp(w.y, -1, 1)) - p.pitch) * soft2;
      p.roll += (clamp(-bend * 3, -0.6, 0.6) - p.roll) * soft2;
      p.power = 0.7;
      if (g.far >= 1) {
        const busy = others().some((o) => ['push', 'start', 'taxi', 'hold', 'land', 'tour', 'tuck'].includes(real(o, clock).doing) || (real(o, clock).doing === 'fly' && real(o, clock).t < 12));
        // What it flew too far in this step belongs to what comes next
        const over = (g.far - 1) * g.way.getLength();
        g.round = busy;
        g.way = busy ? guide2(g) : null;
        g.far = busy ? over / g.way!.getLength() : 0;
        if (g.way) g.way.getPointAt(g.far, p.at);
        else Object.assign(g, { since: 0, ...(g.name === 'small' ? { stage: 'tour', t: joins('small').t + over / p.speed } : { stage: 'land', t: over / p.speed }) });
      }
    } else if (g.stage === 'land' && g.t >= c.way.land.lasts) Object.assign(g, { stage: 'parked', t: 0 });
    else if (g.stage === 'tour' && g.t >= around.tour.lasts) Object.assign(g, { stage: 'tuck', t: 0 });
    else if (g.stage === 'tuck' && g.t >= around.tuck.lasts) Object.assign(g, { stage: 'parked', t: 0 });
    // It goes on with its schedule once that also says it is on its stand
    else if (g.stage === 'parked' && state(c, clock).doing === 'parked') guest = null;
  };

  /* ---------- on the ground ---------- */

  const stairs = add(group, boardingStairs);
  const bags = add(group, baggageTrain);
  const fuel = add(group, fuelTanker);
  const tug = add(group, pushTug);
  // Each waits by the buildings, and drives out while the large plane is on its stand
  const crews = [
    { car: stairs, late: 1.5, way: path([v3(1.6, -3.4), v3(3.4, -2.2), v3(5.6, -1.75), v3(9.1, -1.75)]), face: 0 },
    { car: bags, late: 3, way: path([v3(-15.5, -2.2), v3(-10.6, 5.6), v3(-2, 8.4), v3(4.5, 8.2), v3(8.4, 6.6)]), face: 0 },
    { car: fuel, late: 4.5, way: path([v3(31, -3.6), v3(28, 1.4), v3(23, 5.6), v3(19, 7), v3(15.6, 7.2)]), face: 0 },
  ];
  const yaw = (way: THREE.Vector3) => Math.atan2(way.z, -way.x);

  // Walkways that swing out to the two smaller planes
  const arms = (['jet', 'prop'] as const).map((name) => {
    const { at, turn, reach } = BRIDGES[name];
    return { name, turn: THREE.MathUtils.degToRad(turn), part: add(group, (m) => bridgeArm(m, reach), at[0], 0, at[1]) };
  });

  // People from the large plane: down the stairs, over the apron and in at the door
  const people = ([['#b8433a', '#39424f', '#0f5a63'], ['#3b7dd8', '#e8dcc6', '#e07b39'], ['#e08aa8', '#5b4a7a', ''], ['#5b8f54', '#39424f', '#b8433a'], ['#e0a33a', '#2f4858', ''], ['#7a5fb0', '#39424f', '#3b3f45'], ['#f0ece2', '#6b4a33', '#0f5a63']] as const).map(([top, legs, bag]) => add(group, (m) => person(m, 0, 0, 0, -90, top, legs, false, bag ? suitcase(bag) : undefined)));
  const walk = path([v3(10, -1.75), v3(9.55, -1.75), v3(8.1, -1.75), v3(6.6, -2.1), v3(3.2, -3.9), v3(0, -5.2), v3(-1.6, -6.4), v3(-1.7, -7.7)]);
  const stroll = walk.getLength();
  const PACE = 1.7;
  const EVERY = 1.5;
  const crowd = stroll / PACE + EVERY * people.length;

  // One marshaller brings every plane to its stand
  const guide = add(group, (m) => person(m, 0, 0, 0, 0, '#ff8a2b', '#2f4858'));
  const sticks = [-1, 1].map((side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.15, 0.62, 0);
    guide.add(arm);
    add(arm, (m) => m.rod([0, 0, 0], [0, -0.3, 0], 0.036, '#ff8a2b', 0.03, 5));
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.3, 6).translate(0, -0.46, 0), new THREE.MeshBasicMaterial({ color: 0xff5a2a }));
    arm.add(stick);
    return { arm, side, light: glow(arm, 0xff6a30, 0.6, 0, -0.5, 0, 'steady') };
  });
  const post = (c: Craft) => v3(c.stand[0], c.stand[1] - c.nose - (c.name === 'liner' ? 1.9 : 1.1), GROUND);
  guide.position.copy(post(liner));

  const puffs = Array.from({ length: 10 }, () => {
    const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xe9edf0, transparent: true, opacity: 0, depthWrite: false }));
    group.add(p);
    return p;
  });

  /* ---------- the clock ---------- */

  // Starts with the first plane already on its way to the runway
  let clock = 2 + parts(jet).push + START + 4;
  let last = 0;
  let hurry = false;
  let greeting = false;
  let pace = 1;
  const loudest = { level: 0, at: new THREE.Vector3() };
  let driving = false;
  /** True while nothing on the airfield moves, so time can run ahead without anyone seeing it. */
  const quiet = () =>
    !tugged && !people.some((p) => p.visible) && !driving && others().every((c) => {
      const [now, soon] = [state(c, clock), state(c, clock + 3)];
      return [now, soon].every((s) => s.doing === 'away' || (s.doing === 'parked' && s.t > 7)) && (now.doing === 'away' || until(c) > 9);
    });

  const REST = v3(-0.6, -4.4);
  /** Where the tug let go of the last plane, until it is home again. */
  let tugged = null as { from: THREE.Vector3; turn: number; at: number } | null;
  // When each plane's wheels meet the runway
  const touches = new Map(
    Object.values(all).map((c) => {
      let t = 0;
      while (t < c.way.land.lasts && c.way.land.at(t).at.y > 0.03) t += 0.05;
      return [c.name, t] as const;
    }),
  );

  /** Its way is made of many short pieces, and a plane is too heavy to follow every corner at once. */
  const settle = (c: Craft, seconds: number, steered: boolean) => {
    const r = c.hull.rotation;
    const goal: [number, number, number] = [r.x, r.y, r.z];
    // Whoever flies it by hand feels every move at once, and with reduced motion nothing eases
    if (!c.lies || steered || !seconds) return void (c.lies = [[...goal], [...goal]]);
    for (const i of [0, 1, 2] as const) {
      const k = 1 - Math.exp(-seconds * (i === 1 ? 14 : 6));
      const [first, second] = c.lies;
      const by = goal[i] - first[i];
      first[i] += Math.atan2(Math.sin(by), Math.cos(by)) * k;
      const then = first[i] - second[i];
      second[i] += Math.atan2(Math.sin(then), Math.cos(then)) * k;
    }
    r.set(...c.lies[1]);
  };
  const place = (c: Craft, now: number, seconds: number, dark: number, still: boolean) => {
    const { doing, t } = real(c, now);
    const mine = guest?.name === c.name ? guest.pilot : null;
    const [x, z] = c.stand;
    let spot: Spot | null = null;
    let rise = 0;
    let backwards = false;
    let work = 0;
    const { way } = c;
    if (doing === 'flown') spot = { at: mine!.at.clone(), way: v3(-Math.cos(mine!.turn), Math.sin(mine!.turn)), speed: mine!.speed, bank: mine!.roll };
    else if (doing === 'push') [spot, backwards] = [way.push.at(t), true];
    else if (doing === 'start') [spot, backwards] = [way.push.at(1e9), true];
    else if (doing === 'tour') {
      spot = around.tour.at(t);
      rise = 0.08 * smoothstep(spot.speed, 11, 13) * (spot.at.y < 20 ? 1 : 0.3);
    } else if (doing === 'tuck') [spot, backwards] = [around.tuck.at(t), true];
    else if (doing === 'taxi') spot = way.taxi.at(t);
    else if (doing === 'hold') spot = way.fly.at(0);
    else if (doing === 'fly') {
      spot = way.fly.at(t);
      // The nose comes up before the wheels leave the ground
      rise = 0.16 * smoothstep(spot.speed, 18, 22) * (1 - smoothstep(spot.at.y, 22, 60));
    } else if (doing === 'land') {
      spot = way.land.at(t);
      rise = 0.13 * smoothstep(-spot.at.y, -9, -0.6) * (spot.at.y > 0.02 ? 1 : smoothstep(spot.speed, 15, 21));
    }
    const at = spot?.at ?? v3(x, z);
    const air = at.y;
    const shown = doing !== 'away' && !(still && air > 0.05 && !mine);
    c.group.visible = shown;
    if (!shown) c.lies = null;
    c.shade.visible = shown && air < 22;
    c.pool.visible = shown && dark > 0.05;
    if (!shown) return;
    c.group.position.copy(at).setY(at.y + (c.name === 'small' ? lerp(GROUND, 0.25, smoothstep(-at.z, 6, 7.4) * (at.y > 0 || Math.abs(at.x - HANGAR[0]) > 4 ? 0 : 1)) : GROUND));
    if (spot) {
      const facing = backwards ? spot.way.clone().negate() : spot.way;
      c.hull.rotation.set(spot.bank, yaw(facing), -(Math.asin(clamp(backwards ? 0 : facing.y, -1, 1)) * (doing === 'land' ? 0.35 : 0.8) + rise));
      if (doing === 'flown') c.hull.rotation.set(mine!.roll, mine!.turn, -mine!.pitch);
      else if (mine && guest!.since < 1.8) {
        // From the last bend into its usual way, without a jerk
        const r = c.hull.rotation;
        const k = smoothstep(guest!.since, 0, 1.8);
        const turned = Math.atan2(Math.sin(r.y - mine.turn), Math.cos(r.y - mine.turn));
        r.set(lerp(mine.roll, r.x, k), mine.turn + turned * k, lerp(-mine.pitch, r.z, k));
      }
    } else c.hull.rotation.set(0, c.name === 'small' ? Math.PI / 2 : -Math.PI / 2, 0);
    settle(c, seconds, doing === 'flown');
    // Wheels fold away once it climbs, and come out again well before the runway
    const down = doing === 'fly' ? 1 - smoothstep(air, 3, 9) : doing === 'flown' ? 0 : doing === 'land' ? 1 - smoothstep(air, 24, 34) : doing === 'tour' ? 1 - smoothstep(air, 2, 6) : 1;
    c.gear.visible = down > 0.02;
    c.gear.scale.y = Math.max(0.02, down);
    c.gear.position.y = (1 - down) * (c.name === 'small' ? 0.45 : 1.1);
    const flap = doing === 'fly' ? 0.3 * (1 - smoothstep(air, 10, 24)) : doing === 'land' ? 0.62 * (1 - smoothstep(t, way.land.lasts - 9, way.land.lasts - 5)) : doing === 'hold' || doing === 'taxi' ? 0.3 : 0;
    c.flaps.forEach((f) => (f.rotation.z = -flap));

    work = doing === 'flown' ? mine!.power : doing === 'tour' ? 0.3 + 0.7 * smoothstep(spot!.speed, 4, 14) : doing === 'tuck' ? 0 : doing === 'fly' ? smoothstep(t, -1, 2.5) : doing === 'land' ? (air > 0 ? 0.55 : 0.35 + 0.3 * smoothstep(spot!.speed, 9, 18)) : doing === 'taxi' || doing === 'hold' ? 0.3 : doing === 'start' ? 0.3 * (t / START) : doing === 'parked' ? 0.3 * (1 - smoothstep(t, 0, 5)) : 0;
    c.turned += seconds * (work > 0 ? 3 + work * 26 : 0);
    c.spins.forEach((s) => (s.rotation.x = c.turned));

    const near = 1 - smoothstep(air, 0, 22);
    c.shade.position.set(at.x, GROUND + 0.06, at.z);
    c.shade.rotation.y = c.hull.rotation.y;
    (c.shade.material as THREE.MeshBasicMaterial).opacity = 0.32 * near * (1 - dark * 0.45);
    const busy = doing !== 'parked';
    const lamp = (doing === 'tour' && spot!.speed > 5) || doing === 'flown' || doing === 'fly' || doing === 'land' || doing === 'hold' ? 1 : doing === 'taxi' || doing === 'tour' ? 0.55 : 0;
    const ahead = v3(-1, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), c.hull.rotation.y);
    c.pool.position.set(at.x, GROUND + 0.09, at.z).addScaledVector(ahead, c.nose + 5);
    c.pool.rotation.y = c.hull.rotation.y;
    (c.pool.material as THREE.MeshBasicMaterial).opacity = 0.5 * lamp * dark * near;
    c.glows.forEach(({ sprite, kind, size }) => {
      const beat = (now + c.nose) % 1.5;
      const on = kind === 'beacon' ? (busy ? Math.max(0, 1 - Math.abs(beat - 0.2) * 7) : 0) : kind === 'strobe' ? (lamp === 1 && (beat < 0.07 || (beat > 0.16 && beat < 0.23)) ? 1 : 0) : kind === 'landing' ? lamp : 0.8 * dark;
      (sprite.material as THREE.SpriteMaterial).opacity = on * (0.45 + 0.55 * dark);
      sprite.visible = on > 0.02;
      sprite.scale.setScalar(size * (1 + 0.5 * dark));
    });

    if (c.name === 'small') disc.material.opacity = 0.32 * smoothstep(work, 0, 0.3);

    const level = work * (doing === 'fly' || doing === 'flown' || doing === 'land' ? 1 : doing === 'tour' ? 0.45 : 0.4);
    if (level > loudest.level) {
      loudest.level = level;
      loudest.at.copy(at);
    }

    // A puff from the tyres where it touches down
    if (doing === 'land') {
      const speed = 21;
      const since = t - touches.get(c.name)!;
      if (since > 0 && since < 3) puffs.forEach((p, i) => {
        const age = since - i * 0.035;
        const k = clamp(age / 2.4, 0, 1);
        p.position.set(RUNWAY.to - 21 - i * 0.035 * speed + 0.6 - k * 1.4, 0.3 + k * 1.1, Z + (i % 2 ? 1 : -1) * (c.name === 'liner' ? 1.5 : 0.85));
        p.scale.setScalar(0.5 + k * 3);
        p.material.opacity = age > 0 ? 0.62 * (1 - k) * (1 - dark * 0.6) : 0;
      });
      else if (since > 0) puffs.forEach((p) => (p.material.opacity = 0));
    }

    // The tug pushes from the front, lets go, and drives home behind the plane
    if (doing === 'push' || doing === 'start') {
      tug.position.copy(at).addScaledVector(ahead, c.nose - 0.9 + (doing === 'start' ? smoothstep(t, 0, START) * 5 : 0)).setY(GROUND);
      tug.rotation.y = c.hull.rotation.y + Math.PI;
      tugged = { from: tug.position.clone(), turn: tug.rotation.y, at: now };
    }
  };

  const heard = new Map<Name, string>();
  const until = (c: Craft) => {
    const out = plan.find((p) => p.who === c.name && p.what === 'leave')!;
    return (((out.from - clock) % round) + round) % round;
  };

  const fleet: Fleet = {
    group,
    lent: false,
    craft: Object.fromEntries(Object.values(all).map((c) => [c.name, { group: c.group, hull: c.hull, running: () => !['parked', 'away', 'tuck'].includes(real(c, clock).doing), doing: () => real(c, clock).doing }])) as Fleet['craft'],
    small: [stairs, bags, fuel, tug, guide, ...people],
    onNews: null,
    take(name) {
      const c = all[name];
      const at = c.group.position;
      const high = c.group.visible && at.y > 14;
      const pilot: Pilot = high ? { at: at.clone(), turn: c.hull.rotation.y, pitch: -c.hull.rotation.z, roll: c.hull.rotation.x, power: 0.8, speed: name === 'small' ? 18 : 25 } : { at: v3(-150, -40, 42), turn: yaw(v3(0.97, -0.24)), pitch: 0.04, roll: 0, power: 0.8, speed: name === 'small' ? 18 : 25 };
      guest = { name, stage: 'flown', t: 0, pilot, way: null, far: 0, round: false, since: 9 };
      return pilot;
    },
    give(atOnce) {
      if (atOnce) return void (guest = null);
      if (guest?.stage === 'flown') Object.assign(guest, { stage: 'home', t: 0, way: null, far: 0, round: false });
    },
    whereIs(name) {
      const c = all[name];
      return { from: c.group.position.clone().setY(c.group.position.y + (name === 'liner' ? 1.4 : name === 'small' ? 1.3 : 0.9)), doing: real(c, clock).doing, up: c.group.position.y };
    },
    about(name) {
      const { doing } = real(all[name], clock);
      if (doing === 'flown') return `${FLIGHTS[name]} is on its way`;
      if (doing === 'land') return `${FLIGHTS[name]} is landing`;
      if (doing === 'tour') return 'The little plane is on its round';
      if (doing !== 'parked' && doing !== 'tuck') return `${FLIGHTS[name]} is on its way`;
      const wait = until(all[name]);
      return `${FLIGHTS[name]} leaves in ${wait < 55 ? `${Math.max(5, Math.ceil(wait / 5) * 5)} seconds` : wait < 90 ? 'a minute' : `${Math.round(wait / 60)} minutes`}`;
    },
    near(ray) {
      const mine = new THREE.Ray().copy(ray).applyMatrix4(new THREE.Matrix4().copy(group.matrixWorld).invert());
      let best: { name: Name; far: number } | null = null;
      for (const c of Object.values(all)) {
        if (!c.group.visible) continue;
        const middle = c.group.position.clone().setY(c.group.position.y + 1);
        // From far away a plane is small, so near misses count too
        const far = middle.distanceTo(mine.origin);
        const size = c.name === 'small' && c.group.position.z < -4 ? 1.6 : Math.max(c.nose * 0.62, far * 0.028);
        if (mine.distanceToPoint(middle) < size && (!best || far < best.far)) best = { name: c.name, far };
      }
      return best?.name;
    },
    loudest,
    /** For tests: jumps to a moment, and says when everything happens. */
    debug(at?: number) {
      if (at !== undefined) clock = at;
      return { clock, round, plan, parts: Object.fromEntries(Object.values(all).map((c) => [c.name, { ...parts(c), land: c.way.land.lasts, touch: touches.get(c.name) }])) };
    },
    greet: () => void (greeting = true),
    clear() {
      const now = Object.values(all).map((c) => state(c, clock));
      if (now.some((s) => s.doing === 'fly' && s.t < 14)) return 'Have a good flight!';
      hurry = true;
      return now.some((s) => s.doing === 'land') ? 'Cleared to land. Then it is your turn.' : 'Cleared for take-off!';
    },
    move(seconds, dark, still) {
      const step = clamp(seconds - last, 0, 0.1);
      last = seconds;
      if (greeting && Object.values(all).some((c) => {
        const { doing, t } = state(c, clock);
        return doing === 'hold' || (doing === 'fly' && t < 7) || (doing === 'land' && t > 4 && t < 15) || (doing === 'tour' && t > around.clear - 14 && t < around.clear + 4);
      })) greeting = false;
      // Only the waiting is cut short: whatever moves keeps its own speed
      const rush = (greeting || hurry) && quiet() ? 9 : hurry ? 1.4 : 1;
      if (hurry && Object.values(all).some((c) => state(c, clock).doing === 'fly')) hurry = false;
      pace += (rush - pace) * (1 - Math.exp(-step * (pace > 1.5 && rush < 2 ? 12 : 3)));
      const held = holding();
      for (const c of others()) {
        if (state(c, clock).doing !== 'fly') later.delete(c.name);
        else if (held) later.set(c.name, (later.get(c.name) ?? 0) + step);
      }
      if (!still && !held) clock += step * pace;
      fly(step);
      loudest.level = 0;
      fleet.small.forEach((o) => (o.visible = true));
      Object.values(all).forEach((c) => place(c, clock, still ? 0 : step, dark, still));

      for (const c of Object.values(all)) {
        const { doing, t } = state(c, clock);
        const key = doing === 'land' && t > touches.get(c.name)! + 1.5 ? 'landed' : doing === 'tour' && t > 14 ? 'tour-up' : doing;
        const before = heard.get(c.name);
        heard.set(c.name, key);
        if (!before || before === key || still || pace > 4 || guest?.name === c.name) continue;
        if (key === 'push') fleet.onNews?.(`${FLIGHTS[c.name]} is leaving`);
        else if (key === 'landed') fleet.onNews?.(`${FLIGHTS[c.name]} has landed`);
        else if (key === 'tour') fleet.onNews?.('The little plane goes for a round over the city');
      }

      arms.forEach(({ name, turn, part }) => {
        const c = all[name];
        const { doing, t } = state(c, clock);
        const out = doing === 'parked' ? smoothstep(t, 2, 7) * smoothstep(until(c), 1, 6) : 0;
        part.rotation.y = lerp(turn * 0.2, turn, out);
        part.scale.z = lerp(0.5, 1, out);
      });

      const coming = plan.filter((p) => p.what === 'come').map((p) => ({ c: all[p.who], in: (((p.from - clock) % round) + round) % round }));
      const busy = coming.find(({ c }) => state(c, clock).doing === 'land' || (state(c, clock).doing === 'parked' && state(c, clock).t < 4));
      const next = busy?.c ?? coming.reduce((a, b) => (a.in < b.in ? a : b)).c;
      const goal = post(next);
      const way = goal.clone().sub(guide.position);
      const far = way.length();
      if (far > 0.05) {
        guide.position.addScaledVector(way.normalize(), Math.min(far, step * 2.6));
        guide.position.y = GROUND + Math.abs(Math.sin(clock * 9)) * 0.03;
        guide.rotation.y = Math.atan2(way.x, way.z);
      } else {
        guide.position.y = GROUND;
        guide.rotation.y = 0;
      }
      const its = state(next, clock);
      const rolling = its.doing === 'land' && next.way.land.at(its.t).at.y < 0.01;
      const cross = its.doing === 'parked' && its.t < 4 && far < 0.1;
      sticks.forEach(({ arm, side, light }) => {
        // Arms up and swinging while it comes, crossed when it should stop, down for the rest
        const lift = cross ? 2.72 : rolling && far < 0.1 ? 2.15 + 0.5 * Math.sin(clock * 5) : 0.12;
        const to = cross ? -side * lift : side * lift;
        arm.rotation.z += (to - arm.rotation.z) * (1 - Math.exp(-step * 9));
        light.sprite.material.opacity = 0.35 + 0.6 * dark;
      });

      const inn = plan.find((p) => p.who === 'liner' && p.what === 'come')!;
      const out = plan.find((p) => p.who === 'liner' && p.what === 'leave')!;
      const now = clock % round;
      const [parked, off] = [inn.from + liner.way.land.lasts, out.from];
      driving = false;
      crews.forEach(({ car, way, late, face }) => {
        const [go, back] = [smoothstep(now, parked + late, parked + late + 6.5), smoothstep(now, off - 10 + late * 0.6, off - 3.5 + late * 0.6 - 1)];
        const u = clamp(go - back, 0, 1);
        driving ||= (go > 0 && go < 1) || (back > 0 && back < 1);
        car.position.copy(way.getPointAt(u)).setY(GROUND);
        // It drives out forwards and backs away again
        car.rotation.y = yaw(way.getTangentAt(clamp(u, 0.001, 0.999))) + face;
      });
      // Off the plane once the stairs are there, and back on in good time before it leaves
      const [offAt, onAt] = [parked + 9, off - 13 - crowd];
      people.forEach((one, i) => {
        const gone = now < (offAt + onAt) / 2 ? (now - offAt - i * EVERY) * PACE : stroll - (now - onAt - i * EVERY) * PACE;
        one.visible = gone > 0 && gone < stroll;
        if (!one.visible) return;
        const [here, dir] = [walk.getPointAt(gone / stroll), walk.getTangentAt(gone / stroll)];
        if (now >= (offAt + onAt) / 2) dir.negate();
        const steps = 1.28 * (1 - clamp((10 - here.x - 0.6) / 1.35, 0, 1));
        one.position.set(here.x, GROUND + steps + Math.abs(Math.sin(gone * 4.2 + i)) * 0.045, here.z + Math.sin(i * 2.4) * 0.12 * smoothstep(gone, 2, 5));
        one.rotation.set(0, yaw(dir), Math.sin(gone * 4.2 + i) * 0.05);
      });
      if (tugged) {
        const k = smoothstep(clock - tugged.at, 0.2, 9);
        if (k >= 1) tugged = null;
        else if (k > 0) {
          tug.position.lerpVectors(tugged.from, REST, k).setY(GROUND);
          const to = REST.clone().sub(tugged.from);
          tug.rotation.y = lerp(tugged.turn, yaw(to), smoothstep(k, 0, 0.15));
        }
      } else if (!Object.values(all).some((c) => ['push', 'start'].includes(state(c, clock).doing))) {
        tug.position.copy(REST).setY(GROUND);
        tug.rotation.y = -Math.PI / 2;
      }
    },
  };
  return fleet;
}
