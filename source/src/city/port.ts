import * as THREE from 'three';
import { BERTH, cargoShip, cargoSigns, container, CRANES, DESTROYER, fishingBoat, HOLD, LIGHTS, oruwa, SEA, spreader, SUB, trolley, truck, tug } from './harbour';
import { abyssAtPier, abyssSigns, BOW_LAMPS, COMPANION, CRADLE, FLOATS, PIER_SCALE } from './abyss';
import { RED, TEAL } from './furniture';
import type { Sign } from './home';
import { later, LIGHT, type Massing, type Point } from './massing';
import { buildGunnery, type Gunnery } from './gunnery';
import { fromCity, openSea, Patrol, SubPatrol } from './patrol';
import { funnelsAt, lampsAt, padAt, radarsAt, ROTOR, rotor, rotorAt, sentinel, sentinelHelicopter, sentinelSigns, shipRadar, tailRotor, tailRotorAt, turret, turretsAt } from './sentinel';

/*
 * Everything that moves in the harbour. One clock drives it all, as at the airport, so nothing can drift apart:
 * the cargo ship comes in, two tugs push it to the quay, the cranes empty and fill it, and it leaves again.
 * All of it is in the harbour's own space (see harbour.ts), except that ships stand on the water.
 */

/** `lit` keeps the lights behind the windows on by day too. */
type Draw = (build: (m: Massing) => void, lit?: boolean) => THREE.Group;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const soft = (t: number, a: number, b: number) => {
  const k = clamp((t - a) / (b - a), 0, 1);
  return k * k * k * (k * (k * 6 - 15) + 10);
};
const TAU = Math.PI * 2;

/* ---------- the cargo ship ---------- */

/** Seconds: it reaches the berth, lies still, is pushed off, has turned round, and is out of sight. */
const [IN, TIED, OFF, CLEAR, TURNED, GONE] = [46, 54, 134, 144, 160, 196];
const ROUND = 204;
const arrival = new THREE.CatmullRomCurve3([[34, 178], [32, 120], [30, 70], [28.5, 36], [23, 18], [15.5, 9.4], [BERTH.x, 6.4]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
const departure = new THREE.CatmullRomCurve3([[10, 14], [12, 34], [19, 70], [27, 120], [32, 178]].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
/** At the berth its bow points at -x. */
const BERTHED = Math.PI * 1.5;

interface Pose {
  at: THREE.Vector3;
  turn: number;
  speed: number;
}
function cargoAt(t: number, out: Pose): boolean {
  const { at } = out;
  out.speed = 0;
  if (t < IN) {
    const u = 1 - (1 - t / IN) ** 2.1;
    arrival.getPointAt(u, at);
    const d = arrival.getTangentAt(u);
    // The way it faces never jumps: from straight in (pi) to along the quay
    out.turn = lerp((Math.atan2(d.x, d.z) + TAU) % TAU, BERTHED, smoothstep(u, 0.8, 1));
    out.speed = (1 - t / IN) ** 1.1;
  } else if (t < CLEAR) {
    at.set(BERTH.x, 0, lerp(6.4, BERTH.z, soft(t, IN, TIED)));
    at.z = lerp(at.z, 13, soft(t, OFF, CLEAR + 4));
    out.turn = BERTHED;
  } else {
    at.set(lerp(BERTH.x, 10, soft(t, CLEAR, TURNED)), 0, lerp(13, 14, soft(t, CLEAR, TURNED)));
    at.z = Math.min(at.z, lerp(BERTH.z, 13, soft(t, OFF, CLEAR + 4)) + soft(t, CLEAR, TURNED));
    out.turn = lerp(BERTHED, TAU + 0.1, soft(t, CLEAR, TURNED));
    if (t > TURNED) {
      const u = clamp((t - TURNED) / (GONE - TURNED), 0, 1) ** 1.9;
      departure.getPointAt(u, at);
      const d = departure.getTangentAt(u);
      out.turn = lerp(TAU + 0.1, TAU + Math.atan2(d.x, d.z), smoothstep(u, 0, 0.12));
      out.speed = Math.min(1, u * 5);
    }
  }
  // Far out it comes up over the edge of the sea, mast first
  at.y = SEA - 9 * smoothstep(at.z, 105, 172);
  return t < GONE;
}

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** Where the practice targets float: far out in the north, with nothing but sea behind them. */
const RANGE = ([[-4, -216], [28, -222], [60, -214]] as const).map(([x, z]) => fromCity(x, z));

/* ---------- the helicopter ---------- */

const HOP = 132;
const [WAIT, LIFT, AWAY, BACK, DOWN] = [34, 42, 47, 104, 113];
const pad = new THREE.Vector3(DESTROYER.x + padAt[0], SEA + padAt[1], DESTROYER.z + padAt[2]);
const above = pad.clone().add(new THREE.Vector3(0, 5.2, 0));
const tour = new THREE.CatmullRomCurve3(
  [above.clone(), new THREE.Vector3(-20, 9.5, 24), new THREE.Vector3(-10, 11.5, 45), new THREE.Vector3(18, 12.5, 52), new THREE.Vector3(43, 13, 34), new THREE.Vector3(37, 12.5, 12), new THREE.Vector3(12, 14, -1), new THREE.Vector3(-12, 12, -6), new THREE.Vector3(-22, 8.5, -2), above.clone()],
  false, 'centripetal',
);
tour.arcLengthDivisions = 2000;

/* ---------- cranes and trucks ---------- */

type Key = readonly [at: number, z: number, y: number];
const HIGH = 6.7;
const LANE = -3;
const ON_TRUCK = 1.62;
const onShip = SEA + HOLD[0][1] + 1.12;
/** First it takes a container off the ship, then it puts one back. Where the trolley is, and how high the frame hangs. */
const UNLOAD: Key[] = [[0, LANE, HIGH], [3.4, BERTH.z, HIGH], [6.6, BERTH.z, onShip], [7.4, BERTH.z, onShip], [10.6, BERTH.z, HIGH], [14.4, LANE, HIGH], [17.6, LANE, ON_TRUCK], [18.4, LANE, ON_TRUCK], [21.4, LANE, HIGH]];
const LOAD: Key[] = [[0.6, LANE, HIGH], [3.8, LANE, ON_TRUCK], [4.6, LANE, ON_TRUCK], [7.8, LANE, HIGH], [11.6, BERTH.z, HIGH], [14.8, BERTH.z, onShip], [15.6, BERTH.z, onShip], [18.8, BERTH.z, HIGH], [22.6, LANE, HIGH]];
const along = (keys: Key[], t: number): [z: number, y: number] => {
  const next = keys.findIndex((k) => k[0] > t);
  if (next === 0) return [keys[0]![1], keys[0]![2]];
  if (next < 0) return [keys.at(-1)![1], keys.at(-1)![2]];
  const [a, b] = [keys[next - 1]!, keys[next]!];
  const k = soft(t, a[0], b[0]);
  return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
};
/** The way round the quay that the trucks drive, once every 40 seconds. */
const LAP = 40;
const corners = [[18.6, LANE], [-2.6, LANE], [-3.3, -3.7], [-3.3, -6.1], [-2.6, -6.8], [18.6, -6.8], [19.3, -6.1], [19.3, -3.7]] as const;
const lap = new THREE.CurvePath<THREE.Vector3>();
corners.forEach(([x, z], i) => {
  const [nx, nz] = corners[(i + 1) % corners.length]!;
  lap.add(new THREE.LineCurve3(new THREE.Vector3(x, 0.05, z), new THREE.Vector3(nx, 0.05, nz)));
});

/* ---------- shapes that are drawn in a special way ---------- */

/** White water around and behind a ship: a flat sheet with moving foam on it. */
function wake(length: number, beam: number, clock: { value: number }) {
  const g = new THREE.PlaneGeometry(beam * 4.4, length * 2.5, 1, 1).rotateX(-Math.PI / 2).translate(0, 0.075, -length * 0.62);
  const power = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: clock, uPower: power, uLight: light, uShape: { value: new THREE.Vector2(beam / (beam * 4.4), 1 / 2.5) } },
    vertexShader: 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec2 vAt; uniform float uTime, uPower, uLight; uniform vec2 uShape;
      float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
      void main() {
        // From the bow (0) to the end of the wake (1)
        float back = 1.0 - vAt.y;
        float side = abs(vAt.x - 0.5) * 2.0;
        float spread = mix(uShape.x * 0.55, 0.92, pow(back, 0.8));
        float arms = exp(-pow((side - spread) * 11.0, 2.0)) * (1.0 - back) * smoothstep(0.0, 0.06, back);
        float churn = smoothstep(uShape.x * 1.1, 0.0, side - 0.02) * smoothstep(uShape.y * 0.92, uShape.y * 1.05, back) * pow(1.0 - back, 1.3) * 1.5;
        float foam = n(vec2(vAt.x * 34.0, vAt.y * 60.0 + uTime * 1.6)) * 0.6 + n(vec2(vAt.x * 90.0, vAt.y * 150.0 + uTime * 3.0)) * 0.4;
        float a = (arms * 1.3 + churn) * smoothstep(0.25, 0.72, foam + (arms + churn) * 0.25) * uPower;
        gl_FragColor = vec4(vec3(uLight) * mix(vec3(0.7, 0.95, 1.5), vec3(1.0), uLight), clamp(a, 0.0, 0.85));
      }`,
    transparent: true, depthWrite: false,
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.renderOrder = 2;
  return { mesh, power };
}
/** How bright white things are now: less at night. */
const light = { value: 1 };

/** The water in the harbour: clearer and greener than the open sea, with small waves on it. */
function basin(clock: { value: number }) {
  const material = new THREE.MeshStandardMaterial({ color: 0x4a9fae, roughness: 0.24, metalness: 0.1, transparent: true, depthWrite: false });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWater;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWater = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */ `#include <common>
        varying vec2 vWater; uniform float uTime;
        float wh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wn(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(wh(i), wh(i + vec2(1, 0)), f.x), mix(wh(i + vec2(0, 1)), wh(i + 1.0), f.x), f.y); }
        float waves(vec2 p) { return wn(p * 0.42 + vec2(uTime * 0.16, uTime * 0.09)) + 0.55 * wn(p * 1.15 - vec2(uTime * 0.2, uTime * 0.13)) + 0.24 * wn(p * 3.1 + vec2(-uTime * 0.3, uTime * 0.35)); }`)
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
        {
          float near = 1.0 - smoothstep(4.0, 26.0, vWater.y);
          float h = waves(vWater);
          diffuseColor.rgb = mix(vec3(0.05, 0.24, 0.35), vec3(0.075, 0.42, 0.45), near);
          diffuseColor.rgb *= 0.78 + 0.26 * h;
          // The edge of the patch melts into the open sea
          vec2 off = (vWater - vec2(6.0, 24.0)) / vec2(47.0, 38.0);
          diffuseColor.a = 0.94 * (1.0 - smoothstep(0.62, 1.0, length(off)));
        }`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        {
          float far = 1.0 - smoothstep(40.0, 150.0, length(vViewPosition));
          float e = 0.12;
          float h0 = waves(vWater);
          vec2 slope = vec2(waves(vWater + vec2(e, 0.0)) - h0, waves(vWater + vec2(0.0, e)) - h0) / e;
          normal = normalize(normal + mat3(viewMatrix) * vec3(-slope.x, 0.0, -slope.y) * 0.16 * far);
        }`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(94, 76).rotateX(-Math.PI / 2).translate(6, SEA + 0.045, 24), material);
  mesh.renderOrder = 1;
  return mesh;
}

/** Seagulls: two bent wings each, all in one shape that is worked out again for every picture. */
function gulls(count: number) {
  const at = new Float32Array(count * 12 * 3);
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(at, 3));
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xf5f6f4, side: THREE.DoubleSide }));
  mesh.frustumCulled = false;
  const [p, f, r] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  return {
    mesh,
    set(s: number) {
      let n = 0;
      const put = (x: number, y: number, z: number) => {
        at[n++] = p.x + r.x * x + f.x * z;
        at[n++] = p.y + y;
        at[n++] = p.z + r.z * x + f.z * z;
      };
      for (let i = 0; i < count; i++) {
        const speed = 0.11 + (i % 3) * 0.022;
        const a = s * speed * (i % 2 ? 1 : -1) + i * 2.4;
        const [wide, deep] = [9 + (i % 4) * 4, 7 + (i % 3) * 4];
        p.set((i % 2 ? 2 : -14) + Math.cos(a) * wide, 6.5 + (i % 5) * 1.5 + Math.sin(s * 0.31 + i) * 1.2, 20 + Math.sin(a) * deep);
        f.set(-Math.sin(a) * wide, 0, Math.cos(a) * deep).normalize().multiplyScalar(i % 2 ? 1 : -1);
        r.set(f.z, 0, -f.x);
        // They beat their wings a few times, then glide
        const beat = Math.sin(s * 7.5 + i * 1.7) * smoothstep(Math.sin(s * 0.6 + i * 2.1), -0.2, 0.5);
        const [mid, tip] = [0.12 + beat * 0.13, 0.05 + beat * 0.3];
        for (const w of [-1, 1]) {
          put(0, 0, 0.17), put(0, 0, -0.14), put(w * 0.36, mid, 0.05);
          put(w * 0.36, mid, 0.05), put(w * 0.34, mid, -0.12), put(w * 0.8, tip, -0.14);
        }
      }
      g.attributes.position!.needsUpdate = true;
    },
  };
}

/** Puffs of smoke that grow and thin out. */
function smoke(count: number) {
  const material = new THREE.MeshLambertMaterial({ color: 0xd8dcdf, transparent: true, opacity: 0.2, depthWrite: false });
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), material, count);
  mesh.frustumCulled = false;
  const o = new THREE.Object3D();
  return {
    mesh,
    set(i: number, from: THREE.Vector3, age: number, strength: number) {
      const size = strength * (0.16 + age * 0.62) * smoothstep(age, 0, 0.12) * (1 - smoothstep(age, 0.62, 1));
      o.position.set(from.x - age * 1.6, from.y + age * 3.1, from.z + age * 1.1 + Math.sin(age * 5 + i) * 0.12);
      o.scale.setScalar(Math.max(0.0001, size));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    },
    done: () => (mesh.instanceMatrix.needsUpdate = true),
  };
}

/* ---------- the harbour at work ---------- */

export interface Port {
  group: THREE.Group;
  /** Draws the harbour at one moment. `glow` is 0 by day and 1 at night. */
  move(seconds: number, glow: number): void;
  /** What lies under the pointer, given a ray in the harbour's own space. */
  near(ray: THREE.Ray): 'submarine' | 'ship' | 'helicopter' | null;
  /** Sends the helicopter up now, and turns the guns, as a salute. Says whether it was standing on the deck. */
  salute(): boolean;
  /** The submarine leaves the pier and goes under. Seconds since it set off, or null to lie at the pier. */
  dive: number | null;
  /** It comes up again and settles at the pier. Seconds since it began to rise, or null. */
  rise: number | null;
  /** Where the submarine is, in the harbour's own space. */
  submarine: THREE.Object3D;
  /** The ships and boats someone can look at from above. */
  fleet: Record<'ship' | 'helicopter' | 'cargo' | 'tug' | 'tug2' | 'trawler' | 'canoe', THREE.Object3D>;
  patrol: Patrol;
  trips: SubPatrol;
  guns: Gunnery;
  /** False while nobody can see the ship, so it may hurry. */
  seen: boolean;
  /** Someone is at the harbour: the ship and the submarine come home. */
  visited: boolean;
  /** Someone else has the ship: which way its guns should point, from the bow, in radians. */
  aim: number | null;
  /** Fires at the practice targets, or straight ahead of the guns. Says no when that isn't safe. */
  shoot(): 'fired' | 'loading' | 'blocked';
  flares(): void;
  /** Puts practice targets into open sea near the ship. Says which way they lie, from the bow, or null when there is no safe place. */
  practise(): number | null;
  /** Where the helicopter is while someone else flies it. */
  pilot: { at: THREE.Vector3; turn: number; pitch: number; roll: number; power: number } | null;
  /** The ship is out in open water at once, with everyone on board. Only while nobody can see it happen. */
  putOut(): void;
  /** Its landing pad on the ship, in the harbour's own space, and which way the ship faces. */
  pad(out: THREE.Vector3): number;
  searchlight: boolean;
  /** The helicopter is back on the deck, and rests there for a while. */
  landed(): void;
}
/** How long the submarine takes to go under, and to come back. */
export const DIVE = 11.5;
export const RISE = 9;

export function buildPort(draw: Draw, paint: (sign: Sign) => THREE.Mesh): Port {
  const group = new THREE.Group();
  const clock = { value: 0 };
  const add = (build: (m: Massing) => void, signs: Sign[] = [], lit = false) => {
    const o = draw(build, lit);
    signs.forEach((s) => o.add(paint(s)));
    group.add(o);
    return o;
  };
  const place = (o: THREE.Object3D, [x, y, z]: Point) => o.position.set(x, y, z);

  group.add(basin(clock));

  // The Sentinel lies at the outer side of the pier
  const ship = add((m) => sentinel(m), sentinelSigns);
  ship.position.set(DESTROYER.x, SEA, DESTROYER.z);
  ship.rotation.order = 'YXZ';
  const radars = radarsAt.map(({ at, wide }) => {
    const o = draw((m) => shipRadar(m, wide));
    place(o, at);
    ship.add(o);
    return o;
  });
  const guns = turretsAt.map(({ at, turn }) => {
    const o = draw(turret);
    place(o, at);
    o.rotation.y = THREE.MathUtils.degToRad(turn);
    ship.add(o);
    return { o, turn: o.rotation.y };
  });

  const helicopter = add(sentinelHelicopter);
  helicopter.rotation.order = 'YXZ';
  const blades = draw(rotor);
  const tail = draw(tailRotor);
  place(blades, rotorAt);
  place(tail, tailRotorAt);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(ROTOR, 30).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1b2024, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  place(disc, rotorAt);
  const bulb = new THREE.SphereGeometry(0.045, 7, 5);
  const lamp = (at: Point, colour: number, into: THREE.Object3D, size = 1) => {
    const o = new THREE.Mesh(bulb, new THREE.MeshBasicMaterial({ color: colour, toneMapped: false }));
    place(o, at);
    o.scale.setScalar(size);
    into.add(o);
    return o;
  };
  const flash = lamp(lampsAt.flash, 0xffffff, helicopter, 1.3);
  lamp(lampsAt.red, 0xff3b30, helicopter);
  lamp(lampsAt.green, 0x38f08a, helicopter);
  helicopter.add(blades, tail, disc);

  const cargo = add(cargoShip, cargoSigns);
  // The two containers the cranes take off and put back
  const loads = CRANES.map((_, i) => add((m) => container(m, i * 3 + 1)));
  const tugs = [add((m) => tug(m, RED)), add((m) => tug(m, TEAL))];
  const trolleys = CRANES.map(() => add(trolley));
  const frames = CRANES.map(() => add(spreader));
  const ropes = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(CRANES.length * 8 * 3), 3)), new THREE.LineBasicMaterial({ color: 0x2c3238 }));
  ropes.frustumCulled = false;
  group.add(ropes);
  const trucks = CRANES.map(() => add(truck));

  const trawler = add((m) => fishingBoat(m, '#2f7fb8', '#f2c744'));
  const canoe = add(oruwa);
  canoe.userData.canoe = true;
  const moored = ([['#d8573c', '#f4e9cf', -26.6, 7.5, 24], ['#3a9a72', '#f2c744', -29.6, 12.5, 40], ['#e8b23c', '#a8382c', -8.4, 9.6, 176]] as const).map(([colour, trim, x, z, turn], i) => {
    const o = add((m) => fishingBoat(m, colour, trim));
    o.position.set(x, SEA, z);
    o.rotation.y = THREE.MathUtils.degToRad(turn);
    return { o, i };
  });

  const sub = add(abyssAtPier, abyssSigns, true);
  // Under water its grey plates look blue, so they get that blue here too. The other colours stay as they are.
  const [shade, hsl] = [new THREE.Color(), { h: 0, s: 0, l: 0 }];
  later(() => sub.traverse((o) => {
    const colours = o instanceof THREE.Mesh ? (o.geometry as THREE.BufferGeometry).getAttribute('color') : undefined;
    if (!colours) return;
    for (let i = 0; i < colours.count; i++) {
      shade.fromBufferAttribute(colours, i).getHSL(hsl);
      if (hsl.s < 0.5 && shade.b > shade.r && shade.r < 0.3) colours.setXYZ(i, shade.r * 0.42, shade.g * 0.86, shade.b * 1.02);
    }
  }));
  // The glass ball in which the pilot of the small one sits
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.83, 24, 16), new THREE.MeshStandardMaterial({ color: 0xbfe9f5, roughness: 0.05, transparent: true, opacity: 0.26, depthWrite: false }));
  bubble.position.set(0, 0.28, 1.15).multiplyScalar(COMPANION).add(new THREE.Vector3(...CRADLE)).multiplyScalar(PIER_SCALE).setY(bubble.position.y + FLOATS);
  bubble.scale.setScalar(COMPANION * PIER_SCALE);
  sub.add(bubble);
  sub.rotation.order = 'YXZ';
  const eyes = [-1, 1].map((s) => lamp([s * BOW_LAMPS[0] * PIER_SCALE, FLOATS + BOW_LAMPS[1] * PIER_SCALE, BOW_LAMPS[2] * PIER_SCALE], 0xfff2c4, sub, 2));

  const shifted = [new THREE.Vector3(), new THREE.Vector3()];
  const wakes = { cargo: wake(25, 4.3, clock), tugs: tugs.map(() => wake(4.4, 1.75, clock)), trawler: wake(5.2, 1.55, clock), ship: wake(19, 2.3, clock), canoe: wake(5, 0.8, clock), sub: wake(12, 2, clock) };
  cargo.add(wakes.cargo.mesh);
  ship.add(wakes.ship.mesh);
  tugs.forEach((o, i) => o.add(wakes.tugs[i]!.mesh));
  trawler.add(wakes.trawler.mesh);
  canoe.add(wakes.canoe.mesh);
  group.add(wakes.sub.mesh);
  const birds = gulls(LIGHT ? 6 : 10);
  const puffs = smoke(LIGHT ? 8 : 14);
  group.add(birds.mesh, puffs.mesh);

  // Where it bubbles while the submarine goes under
  const foam = new THREE.Mesh(new THREE.RingGeometry(0.4, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
  foam.renderOrder = 3;
  group.add(foam);

  const pose: Pose = { at: new THREE.Vector3(), turn: 0, speed: 0 };
  const beside = new THREE.Vector3();
  const idle = [[-6.8, 3.2], [-6.8, 5.6]] as const;
  const [p, q, v] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  /** Where a tug is: waiting near the pier, or at the outer side of the ship. */
  const tugAt = (i: number, t: number, out: THREE.Vector3) => {
    const k = Math.max(soft(t, 22 + i * 3, 42) * (1 - soft(t, 57, 71 - i * 2)), soft(t, 116 + i * 2, 131) * (1 - soft(t, 161, 178 - i * 3)));
    cargoAt(t, pose);
    const push = 3.08 + 0.7 * soft(t, TIED, TIED + 3) - 0.7 * soft(t, OFF - 6, OFF - 1);
    beside.set(push + 1.3, 0, i ? -6.4 : 6.2).applyAxisAngle(THREE.Object3D.DEFAULT_UP, pose.turn).add(pose.at);
    const [x, z] = idle[i]!;
    out.set(lerp(x, beside.x, k), 0, lerp(z, beside.z, k) + Math.sin(k * Math.PI) * (i ? 10 : 6));
    return k;
  };
  let began = 0;
  let saluted = -1000;
  let hop = 0;
  let last = 0;
  const [patrol, trips, gunnery] = [new Patrol(), new SubPatrol(), buildGunnery((build) => draw(build))];
  group.add(gunnery.group);
  /** Where each turret points, and where it should, from the bow. */
  const bearing = guns.map((g) => g.turn);
  let [loaded, volley, drill, lamp2, spun] = [0, 0, false, 0, 0];
  const quick = new THREE.Quaternion();

  // The searchlight under the helicopter's nose, and its spot on the ground
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 1, 1, 26, 1, true).translate(0, -0.5, 0), new THREE.ShaderMaterial({
    uniforms: { power: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying float vAt; varying vec3 vN; varying vec3 vP; void main() { vAt = -position.y; vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying float vAt; varying vec3 vN; varying vec3 vP; uniform float power; void main() { float e = pow(abs(dot(normalize(vN), normalize(vP))), 1.5); gl_FragColor = vec4(vec3(1.0, 0.95, 0.82) * power * e * 0.34 * (1.0 - vAt * 0.8), 1.0); }',
  }));
  shaft.frustumCulled = false;
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { power: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vAt; void main() { vAt = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec2 vAt; uniform float power; void main() { float d = length(vAt); gl_FragColor = vec4(vec3(1.0, 0.93, 0.78) * power * 0.6 * (1.0 - smoothstep(0.55, 1.0, d)), 1.0); }',
  }));
  pool.renderOrder = 4;
  group.add(shaft, pool);

  /** Where a turret stands, and which way its barrels point. */
  const muzzle = (i: number, barrel: number, at: THREE.Vector3, way: THREE.Vector3) => {
    const { o } = guns[i]!;
    at.set((barrel - 1) * 0.31, 0.43, 2.7).applyAxisAngle(THREE.Object3D.DEFAULT_UP, o.rotation.y).add(o.position).applyQuaternion(quick.setFromEuler(ship.rotation)).add(ship.position);
    way.set(0, 0.09, 1).applyAxisAngle(THREE.Object3D.DEFAULT_UP, o.rotation.y).applyQuaternion(quick).normalize();
  };
  /** Every turret that can point there fires its three barrels. */
  const volleyAt = (goal: number, reach: number) => {
    let fired = false;
    guns.forEach((_, i) => {
      if (Math.abs(wrap(bearing[i]! - goal)) > 0.07) return;
      fired = true;
      for (let b = 0; b < 3; b++) {
        const [from, way] = [new THREE.Vector3(), new THREE.Vector3()];
        muzzle(i, b, from, way);
        const target = b === 1 && volley % 2 === 1 ? gunnery.targets.findIndex((t) => t.up > 0.9 && Math.abs(wrap(Math.atan2(t.o.position.x - from.x, t.o.position.z - from.z) - ship.rotation.y - goal)) < 0.06) : -1;
        const to = target >= 0 ? gunnery.targets[target]!.o.position.clone() : ship.position.clone().add(new THREE.Vector3(Math.sin(goal + ship.rotation.y), 0, Math.cos(goal + ship.rotation.y)).multiplyScalar(reach + (Math.random() - 0.5) * 9)).add(new THREE.Vector3((Math.random() - 0.5) * 7, 0, (Math.random() - 0.5) * 7));
        gunnery.fire(from, way, to.setY(SEA), target >= 0 ? target : null, i * 0.22 + b * 0.06);
      }
    });
    if (fired) volley++;
    return fired;
  };

  const port: Port = {
    group,
    fleet: { ship, helicopter, cargo, tug: tugs[0]!, tug2: tugs[1]!, trawler, canoe },
    patrol,
    trips,
    guns: gunnery,
    seen: true,
    visited: false,
    aim: null,
    pilot: null,
    searchlight: false,
    landed: () => void (began = last),
    pad(out) {
      out.set(...padAt).applyAxisAngle(THREE.Object3D.DEFAULT_UP, ship.rotation.y).add(ship.position);
      return ship.rotation.y;
    },
    shoot() {
      if (last - loaded < 1.5) return 'loading';
      const goal = port.aim ?? 0;
      const turn = goal + ship.rotation.y;
      // Every part of the way has to be open sea, and a good piece beyond it too
      for (const far of [24, 38, 50, 62, 74]) if (openSea(ship.position.x + Math.sin(turn) * far, ship.position.z + Math.cos(turn) * far) < 16) return 'blocked';
      if (!volleyAt(goal, 50)) return 'loading';
      loaded = last;
      return 'fired';
    },
    flares() {
      for (let i = 0; i < 4; i++) {
        const side = i % 2 ? 1 : -1;
        const at = new THREE.Vector3(side * 1.1, 3.1, -1.4 - i * 0.5).applyAxisAngle(THREE.Object3D.DEFAULT_UP, ship.rotation.y).add(ship.position);
        gunnery.flare(at, new THREE.Vector3(side * 0.6, 0, i < 2 ? 0.35 : -0.35).applyAxisAngle(THREE.Object3D.DEFAULT_UP, ship.rotation.y), i + volley);
      }
    },
    practise() {
      let best: { far: number; turn: number } | null = null;
      for (let a = 0; a < 24; a++) {
        const turn = (a / 24) * Math.PI * 2;
        const from = wrap(turn - ship.rotation.y);
        // Neither straight ahead nor behind, where the ship would sail into them
        if (Math.abs(from) < 0.6 || Math.abs(from) > 2.5) continue;
        const far = Math.min(...[24, 50, 74].map((d) => openSea(ship.position.x + Math.sin(turn) * d, ship.position.z + Math.cos(turn) * d)));
        if (far > 18 && (!best || Math.min(far, 60) - Math.abs(Math.abs(from) - 1.4) * 14 > Math.min(best.far, 60) - Math.abs(Math.abs(wrap(best.turn - ship.rotation.y)) - 1.4) * 14)) best = { far, turn };
      }
      if (!best) return null;
      const { turn } = best;
      gunnery.range([-0.24, 0, 0.24].map((off, i) => [ship.position.x + Math.sin(turn + off) * (i === 1 ? 52 : 47), ship.position.z + Math.cos(turn + off) * (i === 1 ? 52 : 47)] as const));
      return wrap(turn - ship.rotation.y);
    },
    putOut() {
      patrol.putOut();
      if (!port.pilot) began = last;
    },
    dive: null,
    rise: null,
    submarine: sub,
    near(ray) {
      const reach = (o: THREE.Object3D, half: number, wide: number, up: number) => {
        p.set(0, up, -half).applyMatrix4(o.matrix);
        q.set(0, up, half).applyMatrix4(o.matrix);
        return ray.distanceSqToSegment(p, q) < wide * wide;
      };
      if (port.dive === null && port.rise === null && !trips.away && reach(sub, 5, 1.5, 0.8)) return 'submarine';
      if (ray.distanceToPoint(helicopter.position) < 1.3) return 'helicopter';
      return reach(ship, 9.5, 2.6, 1.8) ? 'ship' : null;
    },
    salute() {
      const waiting = hop < WAIT || hop > DOWN + 6;
      if (!waiting || patrol.doing !== 'docked') return false;
      // The guns turn first, then the rotor starts
      saluted = last;
      began = last - WAIT + 2;
      return true;
    },
    move(s, glow) {
      const step = clamp(s - last, 0, 0.1);
      last = clock.value = s;
      light.value = 1 - 0.72 * glow;
      const swell = (n: number, size = 1) => (Math.sin(s * 0.8 + n) * 0.03 + Math.sin(s * 0.47 + n * 2) * 0.03) * size;

      /* The ship and its helicopter */
      const cargoTime = (s + 60) % ROUND;
      const docked = patrol.doing === 'docked';
      const subBusy = trips.now.dive !== null || trips.now.rise !== null || port.dive !== null || port.rise !== null;
      patrol.recalled = port.visited;
      const gateFree = cargoTime > TIED + 2 && cargoTime < 92 && !subBusy;
      patrol.move(step, gateFree, hop < WAIT - 3 && !port.pilot, port.seen);
      const away = patrol.doing !== 'docked';
      ship.position.set(patrol.at.x, SEA + swell(1, 0.7), patrol.at.z);
      ship.rotation.set(away ? Math.sin(s * 0.6) * 0.008 : 0, patrol.turn, Math.sin(s * 0.42) * 0.006 + (away ? Math.sin(s * 0.53) * 0.012 : 0) + patrol.rudder * patrol.speed * 0.005);
      wakes.ship.power.value += (clamp(patrol.speed / 6, 0, 1) * (patrol.doing === 'returning' ? 0.35 : 1) - wakes.ship.power.value) * Math.min(1, step * 1.5);
      wakes.ship.mesh.visible = wakes.ship.power.value > 0.02;
      radars.forEach((o, i) => (o.rotation.y = s * (i ? -1.1 : 0.8)));

      // The guns: to the targets on patrol, where someone points them, or a salute at the pier
      const ranging = patrol.doing === 'drill';
      if (ranging !== drill) {
        drill = ranging;
        if (port.aim === null) gunnery.range(ranging ? RANGE : null);
      }
      let goal: number | null = port.aim;
      if (goal === null && ranging) {
        const t = gunnery.targets[Math.floor(volley / 3) % 3]!;
        const [dx, dz] = [t.to.x - ship.position.x, t.to.z - ship.position.z];
        goal = wrap(Math.atan2(dx, dz) - ship.rotation.y);
        if (t.up > 0.9 && s - loaded > 3.6 && volleyAt(goal, Math.hypot(dx, dz))) loaded = s;
      }
      const aim = soft(s - saluted, 0.4, 5) * (1 - soft(s - saluted, 16, 22));
      guns.forEach(({ o, turn }, i) => {
        // The first two reach everything but the stern, the last one everything but the bow
        const reach = goal !== null && Math.abs(wrap(goal - turn)) < 2.45;
        const to = reach ? turn + wrap(goal! - turn) : turn + aim * (i === 2 ? -0.62 : 0.62) + Math.sin(s * 0.11 + i) * 0.03;
        bearing[i]! += clamp(to - bearing[i]!, -0.75 * step, 0.75 * step);
        o.rotation.y = bearing[i]!;
      });
      // Nobody takes off just before it sails, or while it is away
      if (hop < WAIT - 1 && (!docked || (patrol.sent && gateFree) || port.pilot)) began += step;
      hop = (((s - began) % HOP) + HOP) % HOP;
      const flying = soft(hop, WAIT + 5, WAIT + 7.5) * (1 - soft(hop, DOWN, DOWN + 1.6));
      const spin = smoothstep(hop, WAIT - 1, WAIT + 7) * (1 - smoothstep(hop, DOWN + 1, DOWN + 9));
      const turned = spin >= 1 ? hop : hop < DOWN ? Math.max(0, hop - WAIT + 1) ** 2 / 16 : DOWN + 1 + (hop - DOWN - 1) * (1 - (hop - DOWN - 1) / 18);
      const { pilot } = port;
      spun += pilot ? step * pilot.power : 0;
      blades.rotation.y = -(turned + spun) * 13;
      tail.rotation.x = (turned + spun) * 19;
      (disc.material as THREE.MeshBasicMaterial).opacity = 0.13 * smoothstep(pilot ? pilot.power : spin, 0.4, 1);
      blades.visible = true;
      const h = helicopter;
      if (hop <= AWAY || hop >= BACK) {
        const up = hop <= AWAY ? soft(hop, LIFT - 1, AWAY) : 1 - soft(hop, BACK, DOWN);
        if (away) port.pad(h.position);
        else h.position.copy(pad).lerp(above, up);
        h.position.y += (away ? 0 : swell(1, 0.7)) * (1 - up) + Math.sin(s * 1.7) * 0.05 * up;
      }
      const u = (() => {
        const k = clamp((hop - AWAY) / (BACK - AWAY), 0, 1);
        return k < 0.14 ? (k * k) / 0.28 / 0.86 : k > 0.86 ? 1 - ((1 - k) * (1 - k)) / 0.28 / 0.86 : (k - 0.07) / 0.86;
      })();
      if (hop > AWAY && hop < BACK) tour.getPointAt(clamp(u, 0, 1), h.position);
      // It looks where it goes, and leans into its turns. Over the deck it faces the bow again.
      const pace = hop > AWAY && hop < BACK ? Math.min(1, Math.min(hop - AWAY, BACK - hop) / 8) : 0;
      tour.getTangentAt(clamp(u, 0.001, 0.999), v);
      tour.getTangentAt(clamp(u + 0.02, 0.001, 0.999), q);
      const way = Math.atan2(v.x, v.z);
      let bend = Math.atan2(q.x, q.z) - way;
      bend = Math.atan2(Math.sin(bend), Math.cos(bend));
      const facing = pace > 0.12 ? way : ship.rotation.y;
      // On the deck it turns with the ship. In the air it turns by itself, never faster than it can.
      const off = wrap(facing - h.rotation.y);
      h.rotation.y += flying > 0 && step < 0.5 ? clamp(off * (1 - Math.exp(-step * 2.2)), -1.3 * step, 1.3 * step) : off;
      h.rotation.x = 0.13 * smoothstep(pace, 0, 0.5) * lerp(1, -0.8, smoothstep(hop, BACK - 11, BACK - 5));
      h.rotation.z = clamp(-bend * 1.7, -0.34, 0.34) * pace;
      if (pilot) {
        h.position.copy(pilot.at);
        h.rotation.set(pilot.pitch, pilot.turn, pilot.roll);
      }
      flash.visible = flying > 0 || spin > 0 || !!pilot?.power ? s % 1.2 < 0.12 : false;
      lamp2 += ((port.searchlight ? 1 : 0) - lamp2) * Math.min(1, step * 4);
      shaft.visible = pool.visible = lamp2 > 0.01;
      if (shaft.visible) {
        // It looks down and a little ahead
        const foot = SEA + 1.9;
        const tall = Math.max(0.5, h.position.y - foot);
        q.set(Math.sin(h.rotation.y), 0, Math.cos(h.rotation.y)).multiplyScalar(tall * 0.45 + 0.4);
        p.copy(h.position).add(q).setY(foot);
        v.copy(h.position).addScaledVector(q.normalize(), 0.4);
        const long = v.distanceTo(p);
        shaft.position.copy(v);
        shaft.quaternion.setFromUnitVectors(q.set(0, -1, 0), p.clone().sub(v).normalize());
        const wide = 0.9 + long * 0.2;
        shaft.scale.set(wide, long, wide);
        pool.position.copy(p);
        pool.scale.setScalar(wide * 1.1);
        shaft.material.uniforms.power!.value = pool.material.uniforms.power!.value = lamp2 * (0.35 + 0.65 * glow);
      }

      /* The cargo ship and its tugs */
      const t = (s + 60) % ROUND;
      cargo.visible = cargoAt(t, pose);
      cargo.position.copy(pose.at);
      cargo.position.y += swell(3);
      cargo.rotation.y = pose.turn;
      wakes.cargo.power.value = pose.speed * 0.9;
      wakes.cargo.mesh.visible = pose.speed > 0.02;
      const smoking = cargo.visible ? 0.45 + 0.55 * pose.speed : 0;
      p.set(0, 5.5, -10.7).applyAxisAngle(THREE.Object3D.DEFAULT_UP, pose.turn).add(cargo.position);
      const half = Math.floor(puffs.mesh.count / 2);
      for (let i = 0; i < puffs.mesh.count; i++) {
        const age = (s * 0.17 + i / half) % 1;
        if (i < half) puffs.set(i, p, age, smoking);
        else {
          const [x, y, z] = funnelsAt[i % 2]!;
          puffs.set(i, q.set(x, y, z).applyAxisAngle(THREE.Object3D.DEFAULT_UP, ship.rotation.y).add(ship.position), age, 0.42);
        }
      }
      puffs.done();
      (puffs.mesh.material as THREE.MeshLambertMaterial).opacity = 0.2 - 0.08 * glow;
      tugs.forEach((o, i) => {
        const k = tugAt(i, t, p);
        tugAt(i, t + 0.4, q);
        v.subVectors(q, p);
        const speed = v.length() / 0.4;
        const quayside = Math.PI * 0.5;
        cargoAt(t, pose);
        const at = k > 0.5 ? pose.turn - Math.PI / 2 : quayside;
        // Under way it points where it goes; close to its place it turns to the ship, or to where it rests
        const going = smoothstep(speed, 0.25, 1.1) * (k > 0.97 ? 0.35 : 1);
        const goal = speed > 0.02 ? Math.atan2(v.x, v.z) : at;
        const turn = Math.atan2(Math.sin(goal) * going + Math.sin(at) * (1 - going), Math.cos(goal) * going + Math.cos(at) * (1 - going));
        const lag = Math.atan2(Math.sin(turn - o.rotation.y), Math.cos(turn - o.rotation.y));
        o.rotation.y += clamp(lag * 0.05, -0.7 * step, 0.7 * step);
        o.position.set(p.x, SEA + swell(5 + i, 1.4), p.z);
        o.rotation.z = Math.sin(s * 0.9 + i * 2) * 0.025;
        const working = (t > IN && t < TIED) || (t > OFF && t < TURNED) ? 0.6 : 0;
        const w = wakes.tugs[i]!;
        w.power.value += (Math.max(working, Math.min(0.8, speed * 0.28)) - w.power.value) * 0.05;
        w.mesh.visible = w.power.value > 0.03;
      });

      /* Cranes and trucks: one container off, one back on, while the ship is there */
      const at = t - TIED;
      const busy = at >= 0 && at < OFF - TIED;
      const n = Math.floor(at / LAP);
      const c = ((at % LAP) + LAP) % LAP;
      const line = ropes.geometry.attributes.position as THREE.BufferAttribute;
      CRANES.forEach((x, i) => {
        const late = i * 0.7;
        const [z, y] = busy ? along(n ? LOAD : UNLOAD, c - late) : [LANE, HIGH];
        trolleys[i]!.position.set(x, 0, z);
        frames[i]!.position.set(x, y, z);
        [[-0.9, -0.36], [0.9, -0.36], [-0.9, 0.36], [0.9, 0.36]].forEach(([dx, dz], k) => {
          line.setXYZ(i * 8 + k * 2, x + dx!, 7.72, z + dz!);
          line.setXYZ(i * 8 + k * 2 + 1, x + dx!, y, z + dz!);
        });
        // The truck drives round between two visits, and rests when there is no ship
        const drive = at < 0 || at >= OFF - TIED + LAP ? 0 : soft(c, n === 1 ? 6 : n === 0 ? 20 : 4, LAP - 1);
        const from = (corners[0][0] - (x - 0.3)) / lap.getLength();
        const spot = truckAt((from + drive) % 1);
        const o = trucks[i]!;
        o.position.copy(spot.at);
        o.rotation.y = spot.turn;
        const load = loads[i]!;
        const [gets, leaves] = n === 0 ? [6.9, 18] : [4.2, 15.2];
        const held = busy && n < 2 && c - late > gets && c - late < leaves;
        const onTruck = busy && (n === 0 ? c - late >= leaves : n === 1 && c - late <= gets);
        load.visible = held || onTruck || cargo.visible;
        if (held) load.position.set(x, y, z), (load.rotation.y = 0);
        else if (onTruck) {
          load.position.set(0, 1.58, -0.3).applyAxisAngle(THREE.Object3D.DEFAULT_UP, spot.turn).add(spot.at);
          load.rotation.y = spot.turn - Math.PI / 2;
        } else {
          load.position.set(0, HOLD[i]![1] + 1.12, HOLD[i]![2]).applyAxisAngle(THREE.Object3D.DEFAULT_UP, pose.turn).add(cargo.position);
          load.rotation.y = pose.turn - Math.PI / 2;
        }
      });
      line.needsUpdate = true;

      /* Small boats */
      const loop = (o: THREE.Object3D, w: ReturnType<typeof wake>, a: number, cx: number, cz: number, rx: number, rz: number, way: number, n: number) => {
        o.position.set(cx + Math.cos(a) * rx, SEA + swell(n, 2), cz + Math.sin(a) * rz);
        o.rotation.set(Math.sin(s * 1.1 + n) * 0.03, Math.atan2(-Math.sin(a) * rx * way, Math.cos(a) * rz * way), Math.sin(s * 0.8 + n) * 0.045);
        w.power.value = 0.55;
      };
      loop(trawler, wakes.trawler, s * 0.055, -14, 59, 26, 7, 1, 11);
      loop(canoe, wakes.canoe, -s * 0.034 + 2, 8, 46, 17, 6, -1, 14);
      wakes.canoe.power.value = 0.3;
      // Small boats keep out of the way of the large ones. They glide aside, they don't jump.
      const aside = [new THREE.Vector3(), new THREE.Vector3()];
      for (const [big, half, busy] of [[ship, 9.6, away], [cargo, 13, cargo.visible]] as const) {
        if (!busy) continue;
        v.set(Math.sin(big.rotation.y), 0, Math.cos(big.rotation.y));
        for (const [i, o] of [trawler, canoe].entries()) {
          const along = clamp((o.position.x - big.position.x) * v.x + (o.position.z - big.position.z) * v.z, -half - 5, half + 9);
          p.set(o.position.x - big.position.x - v.x * along, 0, o.position.z - big.position.z - v.z * along);
          const far = p.length();
          const keep = 8;
          if (far < keep * 1.9) aside[i]!.addScaledVector(p.multiplyScalar(1 / Math.max(0.01, far)), Math.max(0, (keep * 1.9 - far) * 0.5) * (1 - smoothstep(Math.abs(along), half + 2, half + 9)));
        }
      }
      [trawler, canoe].forEach((o, i) => o.position.add(shifted[i]!.lerp(aside[i]!, 1 - Math.exp(-Math.min(step, 0.1) * 0.8))));
      moored.forEach(({ o, i }) => {
        o.position.y = SEA + swell(20 + i, 1.8);
        o.rotation.z = Math.sin(s * 0.9 + i * 2) * 0.05;
      });
      birds.mesh.visible = glow < 0.75;
      if (birds.mesh.visible) birds.set(s);

      /* The submarine */
      trips.wanted = port.visited;
      trips.move(port.dive !== null || port.rise !== null ? 0 : step, !(away && patrol.doing !== 'patrol' && patrol.doing !== 'drill') && !patrol.sent, RISE);
      const [dive, rise] = [port.dive ?? trips.now.dive, port.rise ?? trips.now.rise];
      const { sea } = trips.now;
      const slow = rise === null;
      const out = dive ?? 0;
      const go = soft(out, 1, 12.5);
      // It comes back up a little way out, and settles at the pier
      const back = slow ? 0 : 1 - soft(rise, 2.5, RISE);
      const under = sea ? smoothstep(sea.deep, 0, 4.3) : slow ? soft(out, 4.6, 10.6) : 1 - soft(rise, 0.4, 5.2);
      if (sea) {
        sub.position.set(sea.x, SEA + swell(7, 1.1) * (1 - under) - sea.deep, sea.z);
        // From the way it dived to the way it sails, and back, without a jerk
        const turned = wrap(sea.turn - sub.rotation.y);
        sub.rotation.set(sea.tilt, step < 0.5 ? sub.rotation.y + turned * (1 - Math.exp(-step * 1.6)) : sea.turn, Math.sin(s * 0.7) * 0.02 * (1 - under));
      } else {
        sub.position.set(SUB.x + go * go * 9, SEA + swell(7, 1.1) * (1 - under) - under * 4.3, SUB.z + go * 17.5 + back * 2.4);
        sub.rotation.set(under * (1 - under) * (slow ? 0.42 : -0.5), Math.atan2(18 * go, 17.5) * smoothstep(go, 0, 0.25), Math.sin(s * 0.7) * 0.012 * (1 - under));
      }
      const power = (sea ? 0.9 : smoothstep(go, 0.02, 0.2)) * (1 - smoothstep(under, 0.45, 0.95));
      wakes.sub.power.value = power;
      wakes.sub.mesh.visible = power > 0.02;
      wakes.sub.mesh.position.set(sub.position.x, SEA, sub.position.z);
      wakes.sub.mesh.rotation.y = sub.rotation.y;
      foam.position.set(sub.position.x, SEA + 0.08, sub.position.z + 1);
      foam.scale.set(1 + under * 3.4, 1, 3 + under * 5);
      (foam.material as THREE.MeshBasicMaterial).opacity = Math.sin(under * Math.PI) * 0.4 * light.value;
      eyes.forEach((o) => (o.visible = dive !== null || !slow || !!sea || glow > 0.4));
      gunnery.move(s, step, glow);
    },
  };
  return port;
}

const spotNow = { at: new THREE.Vector3(), turn: 0 };
/** Where a truck is on its way round, and which way it faces. Its front and back axle follow the line, so it takes the corners smoothly. */
function truckAt(u: number) {
  const step = 1.1 / lap.getLength();
  const [a, b] = [lap.getPointAt((u + step) % 1), lap.getPointAt((u - step + 1) % 1)];
  spotNow.at.addVectors(a, b).multiplyScalar(0.5);
  spotNow.turn = Math.atan2(a.x - b.x, a.z - b.z);
  return spotNow;
}

/** The lamps on the ends of the breakwaters, for the night. */
export const beacons = LIGHTS.map(([x, z], i) => ({ at: [x, SEA + 5.8, z] as Point, colour: i ? 0x39f08c : 0xff4338 }));
