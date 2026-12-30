import * as THREE from 'three';
import { DARK_TEAK, INK, PAPER, STEEL } from '../furniture';
import type { Massing } from '../massing';
import { type Mark, tracks } from './walk';

/** What the counter can make. Each drink is one line of time, so it looks the same however fast the pictures come. */
export type Drink = 'latte' | 'iced' | 'tea';
export type Heard = 'grind' | 'press' | 'lock' | 'pour' | 'steam' | 'milk' | 'ice' | 'water' | 'clink' | 'leaves' | 'sip' | 'stir';
interface Recipe {
  long: number;
  /** What is being done, in words, and from when. */
  says: [number, string][];
  hears: [at: number, what: Heard, seconds: number][];
  /** Where the eyes are, and what they follow. */
  shots: [at: number, eye: readonly [number, number, number], see: readonly [number, number, number]][];
}

export const TOP = 1.27;
/** The spot on the counter where a drink is finished. */
export const POUR = [1.52, TOP, -1.86] as const;
const GROUP = [0.17, 1.7, -1.96] as const;
const GRIND = [-0.55, 1.6, -1.86] as const;
const MAT = [-0.05, TOP + 0.13, -1.8] as const;
const WAND = [1.14, TOP + 0.21, -1.9] as const;

export const RECIPES: Record<Drink, Recipe> = {
  latte: {
    long: 21.4,
    says: [[0, 'Grinding fresh beans'], [4.1, 'Pressing the coffee'], [7.7, 'The espresso runs'], [10.4, 'Warming the milk'], [14.2, 'Pouring the picture'], [19, 'One latte']],
    hears: [[1, 'grind', 2.7], [4.9, 'press', 0.5], [6.6, 'lock', 0.5], [8, 'pour', 4.2], [10.7, 'steam', 2.7], [14.9, 'milk', 3.7], [19.7, 'clink', 0.3]],
    shots: [[1.2, [-0.4, 1.84, -0.86], [-0.55, 1.6, -1.95]], [3.6, [-0.36, 1.82, -0.92], [-0.5, 1.56, -1.9]], [5.4, [0, 1.86, -0.98], [-0.05, 1.42, -1.82]], [7.2, [0.22, 1.76, -0.95], [0.18, 1.58, -1.96]], [9.4, [0.32, 1.7, -0.98], [0.2, 1.52, -1.94]], [11.4, [0.98, 1.78, -0.98], [1.06, 1.5, -1.92]], [13.1, [1.06, 1.82, -1], [1.18, 1.46, -1.9]], [15.2, [1.46, 1.94, -1.16], [1.52, 1.44, -1.86]], [18.6, [1.5, 1.97, -1.28], [1.53, 1.42, -1.85]], [21.4, [1.42, 1.93, -1.1], [1.52, 1.4, -1.86]]],
  },
  iced: {
    long: 20.4,
    says: [[0, 'Grinding fresh beans'], [4.1, 'Pressing the coffee'], [7.7, 'A short, strong espresso'], [11, 'Plenty of ice'], [13.4, 'Cold milk first'], [15.7, 'Then the coffee, slowly'], [19, 'One iced coffee']],
    hears: [[1, 'grind', 2.7], [4.9, 'press', 0.5], [6.6, 'lock', 0.5], [8, 'pour', 3], [11.7, 'ice', 1.6], [13.9, 'milk', 1.6], [16.3, 'milk', 2.2], [19.1, 'clink', 0.3]],
    shots: [[1.2, [-0.4, 1.84, -0.86], [-0.55, 1.6, -1.95]], [3.6, [-0.36, 1.82, -0.92], [-0.5, 1.56, -1.9]], [5.4, [0, 1.86, -0.98], [-0.05, 1.42, -1.82]], [7.2, [0.22, 1.76, -0.95], [0.18, 1.58, -1.96]], [9.8, [0.36, 1.7, -0.98], [0.2, 1.5, -1.94]], [12, [1.4, 1.74, -0.94], [1.54, 1.46, -1.9]], [15.4, [1.46, 1.66, -0.96], [1.52, 1.45, -1.88]], [18.4, [1.5, 1.64, -1.0], [1.52, 1.45, -1.86]], [20.4, [1.42, 1.78, -0.92], [1.52, 1.44, -1.86]]],
  },
  tea: {
    long: 19.6,
    says: [[0, 'Ceylon tea, from the hills of Sri Lanka'], [4, 'Water, just off the boil'], [7.6, 'Now it needs a moment'], [11.4, 'Pouring the tea'], [17, 'One cup of Ceylon tea']],
    hears: [[1.4, 'leaves', 0.8], [4.4, 'water', 2.8], [12.2, 'water', 3.2], [17.6, 'clink', 0.3]],
    shots: [[1.4, [2.12, 1.84, -0.92], [2.2, 1.42, -1.92]], [4.4, [2.06, 1.8, -0.92], [2.06, 1.46, -1.9]], [7.4, [1.98, 1.72, -0.98], [1.98, 1.44, -1.9]], [10.2, [1.94, 1.64, -1.06], [1.96, 1.42, -1.9]], [12.6, [1.62, 1.78, -0.98], [1.64, 1.45, -1.88]], [16, [1.54, 1.86, -1.08], [1.55, 1.42, -1.87]], [19.6, [1.42, 1.93, -1.08], [1.52, 1.4, -1.86]]],
  },
};
/** The eyes at the counter while a drink is made, as marks on a walk. */
export const shots = (drink: Drink): Mark[] => RECIPES[drink].shots.map(([at, eye, see], i, all) => ({ after: at - (all[i - 1]?.[0] ?? 0), at: eye, see }));

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;
const UV = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
export const clockwork = { time: { value: 0 }, light: { value: 1 }, shake: { value: 0 } };

/** What lies on top in the cup: crema with milk poured through it, or clear tea. */
function surface(tea: boolean) {
  const uniforms = { uTime: clockwork.time, uLight: clockwork.light, uShake: clockwork.shake, uArt: { value: 0 }, uStir: { value: 0 }, uMilk: { value: 0 }, uKind: { value: 0 } };
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms, vertexShader: UV,
    fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uLight, uShake, uArt, uStir, uMilk, uKind;
      float leaf(vec2 p) {
        float y = (p.y + 0.62) / 1.3;
        float wide = 0.56 * sqrt(max(0.0, y)) * pow(max(0.0, 1.0 - y), 0.62) * 1.55;
        float in_ = smoothstep(0.0, 0.05, wide - abs(p.x)) * step(0.0, y) * step(y, 1.0);
        float bands = smoothstep(-0.25, 0.25, sin((p.y * 1.0 + abs(p.x) * 0.95 - abs(p.x) * abs(p.x) * 0.5) * 27.0));
        float stem = smoothstep(0.028, 0.008, abs(p.x)) * step(0.0, y) * smoothstep(1.02, 0.9, y);
        return max(in_ * bands * (1.0 - smoothstep(0.035, 0.02, abs(p.x))), stem);
      }
      float heart(vec2 p) {
        p.y -= 0.08; p *= 1.32;
        float d = pow(length(vec2(p.x, p.y - 0.62 * sqrt(abs(p.x)) + 0.08)), 1.0);
        return smoothstep(0.62, 0.57, d) * (1.0 - 0.75 * smoothstep(0.035, 0.0, abs(d - 0.44)) - 0.75 * smoothstep(0.03, 0.0, abs(d - 0.3)));
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        ${tea ? `
        vec3 deep = vec3(0.55, 0.17, 0.045), thin = vec3(0.86, 0.42, 0.13);
        vec3 c = mix(deep, thin, smoothstep(0.55, 1.0, r) * 0.8 + 0.12 * noise(p * 2.0 + uTime * 0.05));
        c += vec3(1.0, 0.8, 0.5) * 0.32 * smoothstep(0.16, 0.05, length(p - vec2(0.32, -0.36)) + 0.02 * sin(uTime * 1.3 + p.x * 14.0));
        ` : `
        float a = uStir * (1.35 - r) * 5.5;
        vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
        q += (noise(p * 5.0 + 3.0) - 0.5) * 0.035;
        vec3 crema = mix(vec3(0.5, 0.25, 0.1), vec3(0.74, 0.45, 0.21), 0.45 * noise(q * 4.0) + 0.35 * noise(q * 11.0) + 0.3 * uMilk);
        vec3 milk = vec3(0.985, 0.93, 0.83);
        float shape = uKind < 0.5 ? leaf(q) : heart(q);
        // The picture grows from the far side towards the hand that pours
        float grown = uArt >= 1.0 ? 1.0 : smoothstep(0.0, 0.12, (uArt * 1.75 - 0.75) - q.y + 0.0);
        vec3 c = mix(crema, milk, shape * grown * (1.0 - 0.55 * smoothstep(0.3, 1.0, uStir)));
        c = mix(c, vec3(0.8, 0.56, 0.33), smoothstep(0.45, 1.0, uStir) * 0.62);
        c *= 1.0 - 0.3 * smoothstep(0.84, 1.0, r);`}
        // Rings from the middle, when a train shakes the table
        c *= 1.0 + 0.22 * uShake * sin(r * 26.0 - uTime * 16.0) * smoothstep(1.0, 0.2, r);
        gl_FragColor = vec4(c * uLight, 1.0);
      }`,
  }));
  return { mesh, uniforms };
}

/** Steam that rises and curls. */
export function steam(w: number, h: number) {
  const amount = { value: 0 };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.ShaderMaterial({
    uniforms: { uTime: clockwork.time, uAmount: amount }, vertexShader: UV, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uAmount;
      void main() {
        float y = vUv.y;
        // It leans and curls more the higher it gets, and tears into wisps
        float x = vUv.x - 0.5 + (noise(vec2(y * 2.2 - uTime * 0.28, 3.0)) - 0.5) * 0.75 * y + (noise(vec2(y * 6.0 - uTime * 0.5, 8.0)) - 0.5) * 0.2 * y;
        vec2 q = vec2(x * 5.0, y * 3.0 - uTime * 0.4);
        q += 0.7 * vec2(noise(q * 1.3 + 4.0), noise(q * 1.3 + 9.0));
        float a = smoothstep(0.38, 0.95, noise(q * 1.5) * 0.65 + noise(q * 3.1) * 0.4);
        a *= exp(-pow(abs(x) / (0.1 + 0.16 * y), 2.0) * 1.6) * smoothstep(0.0, 0.16, y) * smoothstep(0.95, 0.2, y);
        gl_FragColor = vec4(1.0, 0.97, 0.92, a * 0.9 * uAmount);
      }`,
  }));
  mesh.renderOrder = 6;
  return { mesh, amount };
}

/** A drink that can be carried, drunk and stirred. */
export interface Vessel {
  group: THREE.Group;
  /** How full it is, from 0 to 1. */
  level: number;
  fill(level: number): void;
  /** How far it is stirred, and where the spoon is: 0 lies beside it, 1 is in it. `round` is its way round. */
  stir(mixed: number, spoon: number, round: number): void;
  art(grown: number, milk: number, kind: number): void;
  mixed: number;
  /** How much it steams, if it is hot. */
  smoke: { value: number } | null;
  /** The height of its rim. */
  rim: number;
}

type Make = (build: (m: Massing) => void) => THREE.Group;
const lerp = THREE.MathUtils.lerp;
const between = (t: number, a: number, b: number) => THREE.MathUtils.smootherstep(t, a, b);
/** Up from a, and down again at b. */
const during = (t: number, a: number, b: number, edge = 0.25) => between(t, a, a + edge) * (1 - between(t, b - edge, b));

function spoonOf(make: Make, long = 0.24) {
  return make((m) => m.of('metal').rod([0, 0, 0], [0, long, 0], 0.0065, STEEL, 0.0045, 8).pillow(0.046, 0.066, 0.014, 0, -0.018, 0, STEEL, 0, 0.9).of());
}
const NO_STIR = { stir() {}, art() {} };

/** A wide cup on a saucer, with a spoon. */
function cupOf(make: Make, tea: boolean): Vessel {
  const group = new THREE.Group();
  const shade = tea ? '#f4efe3' : PAPER;
  const line = tea ? '#b9933f' : '#2f6b5b';
  const saucer = make((m) => {
    m.of('gloss').turned([[0, 0.004], [0.095, 0], [0.105, 0.01], [0.19, 0.03], [0.205, 0.04], [0.2, 0.044], [0.17, 0.034], [0.1, 0.018], [0, 0.016]], 0, 0, 0, shade, 48).turned([[0.2, 0.0445], [0.206, 0.0415]], 0, 0, 0, line, 48).of();
  });
  const cup = make((m) => {
    m.of('gloss').turned([[0, 0.012], [0.062, 0.01], [0.066, 0], [0.072, 0.002], [0.074, 0.016], [0.102, 0.05], [0.124, 0.1], [0.132, 0.158], [0.129, 0.163], [0.1255, 0.158], [0.117, 0.1], [0.094, 0.052], [0.06, 0.024], [0, 0.02]], 0, 0.016, 0, shade, 56)
      .turned([[0.1295, 0.146], [0.1318, 0.1535]], 0, 0.016, 0, line, 56)
      .tube([[0.118, 0.156, 0], [0.165, 0.165, 0], [0.195, 0.135, 0], [0.182, 0.088, 0], [0.145, 0.066, 0], [0.105, 0.066, 0]], 0.0115, shade, 34).of();
  });
  const top = surface(tea);
  const spoon = spoonOf(make);
  const s = steam(0.34, 0.72);
  s.mesh.position.y = 0.17;
  group.add(saucer, cup, top.mesh, spoon, s.mesh);
  const inner = (y: number) => lerp(0.06, 0.124, Math.pow(THREE.MathUtils.clamp((y - 0.04) / 0.13, 0, 1), 0.62));
  const lies = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2 + 0.12));
  const stands = new THREE.Quaternion();
  const vessel: Vessel = {
    group, level: 0, mixed: 0, smoke: s.amount, rim: 0.18,
    fill(level) {
      vessel.level = level;
      const y = lerp(0.042, 0.158, level);
      top.mesh.visible = level > 0.01;
      top.mesh.position.y = y;
      top.mesh.scale.setScalar(inner(y));
    },
    stir(mixed, k, round) {
      vessel.mixed = mixed;
      top.uniforms.uStir.value = mixed;
      const [x, z] = [Math.cos(round) * 0.055, Math.sin(round) * 0.055];
      stands.setFromEuler(new THREE.Euler(z * 5, 0, -x * 5));
      spoon.quaternion.slerpQuaternions(lies, stands, k);
      spoon.position.set(lerp(-0.1, x * 0.6, k), lerp(0.05, 0.062, k) + Math.sin(Math.PI * k) * 0.2, lerp(0.155, z * 0.6, k));
    },
    art(grown, milk, kind) {
      top.uniforms.uArt.value = grown;
      top.uniforms.uMilk.value = milk;
      top.uniforms.uKind.value = kind;
    },
  };
  // The saucer waits for the cup while the coffee runs
  (group.userData as { cup: THREE.Object3D[]; saucer: THREE.Object3D[] }) = { cup: [cup, top.mesh, s.mesh], saucer: [saucer, spoon] };
  vessel.stir(0, 0, 0);
  return vessel;
}

/** A tall glass: milk below, coffee above, and ice. */
function glassOf(make: Make, clear: THREE.Material): Vessel & { drop(t: number): void; straw(k: number): void; coffee(k: number): void } {
  const group = new THREE.Group();
  const H = 0.31;
  const uniforms = { uTime: clockwork.time, uLight: clockwork.light, uLevel: { value: 0 }, uCoffee: { value: 0 }, uMix: { value: 0 } };
  const shader = (top: boolean) => new THREE.ShaderMaterial({
    uniforms, vertexShader: 'varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${NOISE} varying vec2 vUv; varying vec3 vN; uniform float uTime, uLight, uLevel, uCoffee, uMix;
      void main() {
        float y = ${top ? 'uLevel' : 'vUv.y'};
        if (y > uLevel) discard;
        float a = ${top ? 'atan(vUv.y - 0.5, vUv.x - 0.5) / 6.283' : 'vUv.x'};
        float drift = (noise(vec2(a * 16.0, y * 5.0 - uTime * 0.09)) - 0.5) * 0.3 + (noise(vec2(a * 38.0, y * 14.0 - uTime * 0.05)) - 0.5) * 0.12;
        float line = 0.52 - 0.12 * uCoffee;
        float k = uCoffee * smoothstep(line - 0.13, line + 0.2, y + drift);
        vec3 milk = vec3(0.95, 0.89, 0.79), coffee = vec3(0.24, 0.105, 0.04), both = vec3(0.68, 0.47, 0.3);
        vec3 c = mix(milk, both, smoothstep(0.0, 0.5, k));
        c = mix(c, coffee, smoothstep(0.42, 1.0, k));
        c = mix(c, both, uMix);
        c *= 0.72 + 0.34 * ${top ? '1.0' : 'max(0.0, normalize(vN).z)'};
        gl_FragColor = vec4(c * uLight, 1.0);
      }`,
  });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.0905, 0.076, H - 0.035, 40, 1, true).translate(0, (H - 0.035) / 2 + 0.024, 0), shader(false));
  const lid = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), shader(true));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(([[0, 0], [0.082, 0], [0.1, H], [0.096, H + 0.004], [0.0925, H], [0.0775, 0.022], [0, 0.022]] as const).map(([r, y]) => new THREE.Vector2(r, y)), 44), clear);
  glass.renderOrder = 4;
  const ice = new THREE.MeshStandardMaterial({ color: 0xe9f4f8, roughness: 0.12, emissive: 0xcfe3ea, emissiveIntensity: 0.38, transparent: true, opacity: 0.84 });
  const cubes = ([[0.03, 0.03, 0.3], [-0.034, -0.012, 1.1], [0.016, -0.038, 2], [-0.02, 0.034, 0.7], [0.034, -0.008, 1.7], [-0.03, -0.028, 2.6]] as const).map(([x, z, turn], i) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.055, 0.058), ice);
    o.rotation.set(0.25 * Math.sin(i * 3), turn, 0.3 * Math.cos(i * 2));
    o.userData = { x, z, rest: 0.054 + Math.floor(i / 2) * 0.062 + (i % 2) * 0.026 };
    return o;
  });
  const straw = make((m) => {
    m.rod([0, 0, 0], [0, 0.4, 0], 0.011, '#f5efe2', 0.011, 14);
    for (let i = 0; i < 9; i++) m.cylinder(0.0118, 0.0118, 0.015, 0, 0.03 + i * 0.042, 0, '#2f6b5b', 14);
  });
  const mat = make((m) => m.of('fabric').cylinder(0.125, 0.125, 0.008, 0, -0.004, 0, '#a8743f', 32).of());
  group.add(mat, liquid, lid, glass, ...cubes, straw);
  const lift = { fall: 9 };
  /** Ice floats, so what is on top stays on top while the glass empties. */
  const settle = () => cubes.forEach((c, i) => {
    const { x, z, rest } = c.userData as { x: number; z: number; rest: number };
    const at = THREE.MathUtils.clamp((lift.fall - i * 0.24) / 0.34, 0, 1);
    const floats = 0.024 + vessel.level * (H - 0.035) - 0.012 - (i % 3) * 0.02;
    c.visible = at > 0;
    const bed = i < 3 ? 0.052 + (i % 3) * 0.02 : rest;
    c.position.set(x, lerp(0.62, Math.max(i < 3 ? bed : 0.06 + (i - 3) * 0.05, vessel.level > 0.12 ? floats : rest), at * at), z);
  });
  const vessel = {
    group, level: 0, mixed: 0, smoke: null, rim: H,
    fill(level: number) {
      vessel.level = level;
      uniforms.uLevel.value = level;
      liquid.visible = lid.visible = level > 0.01;
      lid.position.y = 0.024 + level * (H - 0.035);
      lid.scale.setScalar(lerp(0.076, 0.0903, level));
      settle();
    },
    drop(t: number) {
      lift.fall = t;
      settle();
    },
    coffee: (k: number) => void (uniforms.uCoffee.value = k),
    straw(k: number) {
      straw.visible = k > 0;
      straw.position.set(-0.036, lerp(0.42, 0.03, k), 0.02);
      straw.rotation.set(-0.1, 0, 0.2);
    },
    stir(mixed: number, k: number, round: number) {
      vessel.mixed = mixed;
      uniforms.uMix.value = mixed;
      if (k <= 0) return vessel.straw(1);
      straw.position.set(Math.cos(round) * 0.03 * k - 0.036 * (1 - k), 0.03 + 0.02 * k, Math.sin(round) * 0.03 * k + 0.02 * (1 - k));
      straw.rotation.set(Math.sin(round) * 0.16 * k - 0.1 * (1 - k), 0, -Math.cos(round) * 0.16 * k + 0.2 * (1 - k));
    },
    art: NO_STIR.art,
  };
  return vessel;
}

/** The machine: cream enamel, walnut and brass, with two groups, a gauge and a steam pipe. */
function machine(m: Massing) {
  const CREAM = '#efe4cd';
  const BRASS = '#d9a648';
  m.at(0.45, TOP, -2.18, 0, (b) => {
    for (const [x, z] of [[-0.58, -0.2], [0.58, -0.2], [-0.58, 0.24], [0.58, 0.24]] as const) b.of('metal').cylinder(0.035, 0.045, 0.04, x, 0, z, INK, 16);
    b.of('metal').box(1.32, 0.07, 0.62, 0, 0.035, 0.02, STEEL).box(1.2, 0.012, 0.36, 0, 0.1, 0.13, INK);
    // The grid the cups stand on
    for (let i = 0; i < 25; i++) b.box(0.012, 0.014, 0.35, -0.576 + i * 0.048, 0.106, 0.13, STEEL);
    b.of('gloss').soft(1.3, 0.44, 0.22, 0, 0.1, -0.2, CREAM, 0.2).soft(1.36, 0.25, 0.56, 0, 0.5, -0.03, CREAM, 0.32);
    b.of('wood').box(0.98, 0.13, 0.014, 0, 0.56, 0.25, DARK_TEAK);
    for (const s of [-1, 1]) b.of('wood').soft(0.045, 0.62, 0.6, s * 0.685, 0.1, -0.02, DARK_TEAK, 0.4);
    b.of('metal').box(1.3, 0.022, 0.52, 0, 0.752, -0.03, STEEL);
    // The rail that keeps the cups on top from falling
    b.tube([[-0.62, 0.86, 0.2], [0.62, 0.86, 0.2]], 0.009, BRASS).tube([[-0.62, 0.86, 0.2], [-0.62, 0.86, -0.26]], 0.009, BRASS).tube([[0.62, 0.86, 0.2], [0.62, 0.86, -0.26]], 0.009, BRASS);
    for (const [x, z] of [[-0.62, 0.2], [-0.21, 0.2], [0.21, 0.2], [0.62, 0.2], [-0.62, -0.26], [0.62, -0.26]] as const) b.rod([x, 0.77, z], [x, 0.86, z], 0.008, BRASS).globe(0.014, x, 0.862, z, BRASS);
    // The two groups, where the coffee comes out
    for (const x of [-0.28, 0.28]) b.cylinder(0.105, 0.115, 0.06, x, 0.47, 0.22, STEEL, 32).cylinder(0.1, 0.1, 0.028, x, 0.445, 0.22, INK, 32).cylinder(0.12, 0.12, 0.012, x, 0.528, 0.22, BRASS, 32);
    // The pressure gauge and the knobs
    b.of('metal').mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.02, 32).rotateX(Math.PI / 2), 0, 0.625, 0.262, BRASS).of('paint').mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.006, 32).rotateX(Math.PI / 2), 0, 0.625, 0.274, '#fbf6ea').rod([0, 0.625, 0.279], [0.026, 0.656, 0.279], 0.0035, '#b5342a');
    for (const x of [-0.28, 0.28]) b.of('paint').mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 20).rotateX(Math.PI / 2), x, 0.625, 0.262, '#f7e3b0');
    for (const s of [-1, 1]) b.of('metal').rod([s * 0.56, 0.62, 0.24], [s * 0.56, 0.62, 0.3], 0.012, STEEL).of('wood').mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.045, 24).rotateX(Math.PI / 2), s * 0.56, 0.62, 0.32, DARK_TEAK);
    b.of('metal').tube([[0.6, 0.55, 0.23], [0.68, 0.52, 0.29], [0.71, 0.4, 0.3], [0.69, 0.21, 0.28]], 0.0125, STEEL, 24).globe(0.017, 0.69, 0.205, 0.28, STEEL).of();
  });
}
/** The mill: a steel body with a glass of beans on it. */
function mill(m: Massing) {
  m.at(GRIND[0], TOP, -2.12, 0, (b) => {
    b.of('metal').box(0.3, 0.035, 0.44, 0, 0, 0.05, INK).soft(0.25, 0.52, 0.24, 0, 0.035, -0.04, '#30363a', 0.24).cylinder(0.12, 0.13, 0.03, 0, 0.555, -0.04, STEEL, 32);
    b.box(0.09, 0.1, 0.1, 0, 0.42, 0.12, '#30363a').cylinder(0.05, 0.032, 0.05, 0, 0.4, 0.25 - 0.06, STEEL, 24).box(0.07, 0.07, 0.12, 0, 0.43, 0.13, STEEL);
    for (const s of [-1, 1]) b.rod([s * 0.075, 0.325, 0.08], [s * 0.075, 0.325, 0.3], 0.008, STEEL);
    b.of('paint').box(0.09, 0.045, 0.006, 0, 0.3, 0.083, '#d9f0dc').of();
  });
}

export interface Bar {
  group: THREE.Group;
  vessels: Record<Drink, Vessel>;
  machine: THREE.Object3D;
  /** Everything as it is `t` seconds into making a drink. `turn` picks the picture on the milk. */
  pose(drink: Drink, t: number, turn: number): void;
  /** The counter as it is when nobody makes anything. */
  rest(): void;
}

export function buildBar(make: Make): Bar {
  const group = new THREE.Group();
  const add = <T extends THREE.Object3D>(o: T, x = 0, y = 0, z = 0) => {
    o.position.set(x, y, z);
    group.add(o);
    return o;
  };
  const clear = new THREE.MeshStandardMaterial({ color: 0xe8f3f1, roughness: 0.04, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 });
  const flat = (colour: number) => new THREE.MeshBasicMaterial({ color: colour, toneMapped: false });
  const brewer = add(make(machine));
  const grinder = add(make(mill));
  const hopper = add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.085, 0.24, 32, 1, true), clear), GRIND[0], TOP + 0.7, -2.16);
  hopper.renderOrder = 4;
  add(make((m) => m.of('wood').cylinder(0.168, 0.168, 0.022, GRIND[0], TOP + 0.82, -2.16, DARK_TEAK, 32).globe(0.022, GRIND[0], TOP + 0.856, -2.16, DARK_TEAK).of()));
  // Single beans, so the glass doesn't look painted
  const beans = add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.0165, 8, 6).scale(1, 0.62, 0.72), new THREE.MeshStandardMaterial({ color: 0x4a2412, roughness: 0.45, emissive: 0x4a2412, emissiveIntensity: 0.6 }), 520), GRIND[0], TOP + 0.6, -2.16);
  const [matrix, spin, at, one] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Vector3(), new THREE.Vector3(1, 1, 1)];
  for (let i = 0; i < 520; i++) {
    const chance = (k: number) => Math.abs(Math.sin(i * k + k) * 43758.5453) % 1;
    // A heap, a little higher in the middle
    const h = chance(12.99) * 0.15;
    const r = Math.sqrt(chance(78.23)) * (0.072 + h * 0.3);
    beans.setMatrixAt(i, matrix.compose(at.set(Math.cos(i * 2.4) * r, h + 0.02 * (1 - r / 0.11), Math.sin(i * 2.4) * r), spin.setFromEuler(new THREE.Euler(i, i * 1.7, i * 0.6)), one));
  }
  beans.frustumCulled = false;

  /* ---------- the things that move ---------- */
  const holder = add(make((m) => {
    m.of('metal').cylinder(0.092, 0.08, 0.055, 0, -0.03, 0, STEEL, 32).turned([[0.092, 0.025], [0.1, 0.025], [0.1, 0.012], [0.092, 0.01]], 0, 0, 0, STEEL, 32).rod([0, -0.005, 0.085], [0, -0.012, 0.17], 0.013, STEEL).of('wood').rod([0, -0.012, 0.16], [0, -0.03, 0.36], 0.019, DARK_TEAK, 0.025, 16).globe(0.025, 0, -0.03, 0.36, DARK_TEAK);
    for (const s of [-1, 1]) m.of('metal').tube([[0, -0.03, 0], [s * 0.016, -0.055, 0], [s * 0.028, -0.085, 0]], 0.0085, STEEL, 10);
    m.of();
  }));
  const grounds = new THREE.Mesh(new THREE.SphereGeometry(0.082, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a1c0d, roughness: 1, emissive: 0x3a1c0d, emissiveIntensity: 0.7 }));
  grounds.position.y = 0.012;
  holder.add(grounds);
  const tamper = add(make((m) => m.of('metal').cylinder(0.079, 0.079, 0.028, 0, 0, 0, STEEL, 32).cylinder(0.018, 0.024, 0.05, 0, 0.028, 0, STEEL, 20).of('wood').turned([[0.02, 0.07], [0.03, 0.085], [0.024, 0.115], [0.038, 0.16], [0.03, 0.182], [0, 0.186]], 0, 0, 0, DARK_TEAK, 28).of()));
  add(make((m) => m.of('fabric').cylinder(0.15, 0.15, 0.045, MAT[0], TOP, MAT[2], '#2b2f2e', 36).of()));
  const JUG = 0.21;
  const jug = add(make((m) => m.of('metal').turned([[0, 0], [0.088, 0], [0.094, 0.01], [0.092, 0.08], [0.074, 0.15], [0.082, JUG], [0.077, JUG], [0.069, 0.15], [0.086, 0.08], [0.086, 0.014], [0, 0.012]], 0, 0, 0, STEEL, 40).rod([-0.058, JUG - 0.055, 0], [-0.105, JUG - 0.001, 0], 0.03, STEEL, 0.011, 20).tube([[0.076, 0.185, 0], [0.14, 0.19, 0], [0.155, 0.12, 0], [0.13, 0.055, 0], [0.09, 0.04, 0]], 0.0095, STEEL, 28).of()));
  const milkTop = new THREE.Mesh(new THREE.CircleGeometry(0.076, 32).rotateX(-Math.PI / 2), flat(0xf6ecdb));
  jug.add(milkTop);
  const bottle = add(make((m) => m.of('gloss').turned([[0, 0], [0.066, 0], [0.072, 0.01], [0.072, 0.17], [0.034, 0.235], [0.034, 0.275], [0.04, 0.285], [0, 0.285]], 0, 0, 0, '#f3ecdf', 32).cylinder(0.0725, 0.0725, 0.07, 0, 0.05, 0, '#2f6b5b', 32).of()));
  const shotGlass = add(new THREE.Group());
  const shotWall = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.058, 0.125], [0.054, 0.125], [0.047, 0.01], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)), 32), clear);
  shotWall.renderOrder = 4;
  const shot = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.047, 1, 32).translate(0, 0.5, 0), [flat(0x3c1b0a), flat(0xb87b3f), flat(0x3c1b0a)]);
  shot.position.y = 0.011;
  shotGlass.add(shot, shotWall);
  add(make((m) => {
    m.of('metal').turned([[0, 0], [0.11, 0], [0.14, 0.2], [0.146, 0.2], [0.146, 0.21], [0.132, 0.21], [0.104, 0.012], [0, 0.012]], 1.86, TOP, -2.36, '#c99a55', 36).of();
    for (let i = 0; i < 9; i++) m.of('gloss').at(1.86 + Math.cos(i * 2.4) * 0.07 * (i ? 1 : 0), TOP + 0.17 + (i % 3) * 0.018, -2.36 + Math.sin(i * 2.4) * 0.07, i * 40, (b) => b.box(0.062, 0.058, 0.062, 0, 0, 0, '#dcebf0'));
    m.of();
  }));
  // For the tea: a kettle with a long neck, a glass pot, a tin and a scoop
  const kettle = add(make((m) => {
    m.of('metal').turned([[0, 0], [0.135, 0], [0.14, 0.012], [0.128, 0.09], [0.098, 0.17], [0.09, 0.18], [0, 0.186]], 0, 0, 0, '#2f3437', 40).cylinder(0.022, 0.03, 0.02, 0, 0.184, 0, '#2f3437', 20).tube([[-0.12, 0.045, 0], [-0.2, 0.055, 0], [-0.215, 0.13, 0], [-0.235, 0.2, 0], [-0.285, 0.222, 0]], 0.0125, '#2f3437', 36);
    m.of('wood').globe(0.018, 0, 0.214, 0, DARK_TEAK).tube([[0.1, 0.16, 0], [0.19, 0.19, 0], [0.215, 0.13, 0], [0.2, 0.06, 0]], 0.0155, DARK_TEAK, 26).of();
  }));
  add(make((m) => m.of('metal').cylinder(0.15, 0.155, 0.03, 2.42, TOP, -2.06, INK, 40).of()));
  const teapot = add(new THREE.Group());
  /** The belly of the pot, a little smaller for what is in it. */
  const belly = (less: number, top: number) => {
    const line = new THREE.SplineCurve([[0.084, 0.002], [0.119, 0.028], [0.138, 0.085], [0.124, 0.142], [0.096, 0.17], [0.074, 0.184]].map(([r, y]) => new THREE.Vector2(r! - less, y! + (y! < 0.02 ? less : 0)))).getPoints(28).filter((p) => p.y <= top);
    return [new THREE.Vector2(0, line[0]!.y), ...line];
  };
  const potGlass = new THREE.Mesh(new THREE.LatheGeometry(belly(0, 1), 56), clear);
  potGlass.renderOrder = 4;
  const spout = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.115, 0.07, 0], [-0.175, 0.09, 0], [-0.2, 0.145, 0], [-0.235, 0.172, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), 18, 0.0155, 12), clear);
  spout.renderOrder = 4;
  const brew = { uTime: clockwork.time, uLight: clockwork.light, uLevel: { value: 0 }, uDark: { value: 0 } };
  const infusion = new THREE.Mesh(new THREE.LatheGeometry(belly(0.007, 0.158), 56), new THREE.ShaderMaterial({
    uniforms: brew, transparent: true, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vP, vN; varying vec2 vUv; void main() { vP = position; vUv = uv; vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${NOISE} varying vec3 vP, vN; varying vec2 vUv; uniform float uTime, uLight, uLevel, uDark;
      void main() {
        if (vP.y > 0.009 + uLevel * 0.147) discard;
        // The colour sinks from the leaves in slow threads
        float n = noise(vec2(vUv.x * 22.0, vP.y * 26.0 + uTime * 0.25)) * 0.6 + noise(vec2(vUv.x * 9.0 + 4.0, vP.y * 60.0 + uTime * 0.12)) * 0.4;
        float k = clamp(uDark * 1.5 - (0.5 - uDark * 0.5) * n, 0.0, 1.0);
        vec3 c = mix(vec3(0.9, 0.86, 0.72), vec3(0.88, 0.5, 0.14), smoothstep(0.0, 0.45, k));
        c = mix(c, vec3(0.6, 0.2, 0.045), smoothstep(0.4, 1.0, k));
        // Light comes through where it is thin, and the window shines on the round of it
        float side = abs(normalize(vN).z);
        c = mix(c * 1.5 + vec3(0.12, 0.05, 0.0), c, smoothstep(0.1, 0.85, side));
        c += vec3(1.0, 0.85, 0.6) * 0.35 * smoothstep(0.93, 0.99, dot(normalize(vN), normalize(vec3(-0.45, 0.5, 0.75))));
        gl_FragColor = vec4(c * uLight, mix(0.42, 0.9, k));
      }`,
  }));
  infusion.renderOrder = 3;
  const potLid = make((m) => m.of('wood').cylinder(0.078, 0.076, 0.016, 0, 0.18, 0, DARK_TEAK, 40).globe(0.02, 0, 0.21, 0, DARK_TEAK).of());
  const potWood = make((m) => m.of('metal').tube([[0.12, 0.14, 0], [0.19, 0.15, 0], [0.205, 0.095, 0], [0.13, 0.05, 0]], 0.0105, '#c99a55', 24).of());
  const leaves = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.0035, 0.0045), new THREE.MeshBasicMaterial({ color: 0x2c160a, toneMapped: false }), 90);
  leaves.frustumCulled = false;
  teapot.add(infusion, leaves, potWood, potLid, spout, potGlass);
  add(make((m) => m.of('metal').cylinder(0.09, 0.09, 0.2, 2.76, TOP, -1.98, '#235447', 36).turned([[0.0905, 0.06], [0.0912, 0.062], [0.0912, 0.14], [0.0905, 0.142]], 2.76, TOP, -1.98, '#e3c272', 36).of()));
  const lid = add(make((m) => m.of('metal').cylinder(0.093, 0.093, 0.034, 0, 0, 0, '#1b4238', 36).globe(0.014, 0, 0.042, 0, '#d9a648').of()));
  const scoop = add(make((m) => m.of('metal').rod([0, 0, 0], [0.2, 0.05, 0], 0.006, '#d9a648').pillow(0.07, 0.03, 0.05, -0.02, 0, 0, '#d9a648', 0, 0.9).of('paint').pillow(0.055, 0.022, 0.04, -0.02, 0.012, 0, '#2c160a', 0, 0.9).of()));

  const vessels = { latte: cupOf(make, false), iced: glassOf(make, clear), tea: cupOf(make, true) };
  for (const v of Object.values(vessels)) group.add(v.group);

  /* ---------- everything that runs ---------- */
  const run = (colour: number) => {
    const o = add(new THREE.Mesh(new THREE.CylinderGeometry(1, 0.72, 1, 12).translate(0, -0.5, 0), flat(colour)));
    o.visible = false;
    return (x = 0, from = 0, to = 0, z = 0, r = 0) => {
      o.visible = r > 0.0004 && from > to;
      o.position.set(x, from, z);
      const wobble = 1 + 0.12 * Math.sin(clockwork.time.value * 31);
      o.scale.set(r * wobble, from - to, r * wobble);
    };
  };
  const [left, right, milk, water] = [run(0x6b3514), run(0x6b3514), run(0xf8eedd), run(0xdcebee)];
  const teaRun = run(0xc46a22);
  const dust = add(new THREE.InstancedMesh(new THREE.SphereGeometry(0.0062, 5, 4), flat(0x3a1c0d), 46));
  dust.frustumCulled = false;
  const hiss = steam(0.3, 0.5);
  add(hiss.mesh, WAND[0] - 0.03, TOP + 0.28, WAND[2] + 0.04);
  const boil = steam(0.26, 0.5);
  kettle.add(boil.mesh);
  boil.mesh.position.set(-0.28, 0.23, 0);

  /** Holds something so that its lip is at a spot while it leans over to the left. */
  const lean = (o: THREE.Object3D, lip: readonly [number, number], tilt: number, x: number, y: number, z: number) => {
    const [c, s] = [Math.cos(tilt), Math.sin(tilt)];
    o.position.set(x - (lip[0] * c - lip[1] * s), y - (lip[0] * s + lip[1] * c), z);
    o.rotation.set(0, 0, tilt);
  };

  /* The ways of each thing: [time, x, y, z, turn] */
  const holding = tracks([[0, MAT[0], MAT[1], MAT[2], 0], [0.25, MAT[0], MAT[1], MAT[2], 0], [0.95, GRIND[0], GRIND[1], GRIND[2], 0], [3.85, GRIND[0], GRIND[1], GRIND[2], 0], [4.7, MAT[0], MAT[1], MAT[2], 0], [6, MAT[0], MAT[1], MAT[2], 0], [6.35, 0.06, 1.62, -1.78, 0.5], [6.8, GROUP[0], GROUP[1] - 0.03, GROUP[2], 0.7], [7.2, GROUP[0], GROUP[1], GROUP[2], 0], [30, GROUP[0], GROUP[1], GROUP[2], 0]]);
  const REST = [-0.24, TOP, -1.98] as const;
  const press = tracks([[0, ...REST, 0], [4.6, ...REST, 0], [5, MAT[0], TOP + 0.36, MAT[2], 0], [5.35, MAT[0], MAT[1] + 0.026, MAT[2], 0], [5.62, MAT[0], MAT[1] + 0.012, MAT[2], 0.9], [5.95, MAT[0], TOP + 0.36, MAT[2], 0.9], [6.5, ...REST, 0], [30, ...REST, 0]]);
  const TRAY = TOP + 0.12;
  const OTHER = [0.73, TRAY, -1.96] as const;
  const under = tracks([[0, ...OTHER], [6.9, ...OTHER], [7.6, GROUP[0], TRAY, GROUP[2]], [12.5, GROUP[0], TRAY, GROUP[2]], [13, 0.5, TRAY + 0.1, -1.72], [14, POUR[0], TOP + 0.03, POUR[2]], [14.25, ...POUR], [30, ...POUR]]);
  const JUG_REST = [1.14, TOP, -1.88] as const;
  const jugWay = tracks([[0, ...JUG_REST], [10, ...JUG_REST], [10.6, WAND[0], TOP + 0.075, WAND[2]], [13.5, WAND[0], TOP + 0.045, WAND[2]], [14.1, 1.3, TOP + 0.2, -1.8], [14.6, POUR[0] + 0.2, TOP + 0.24, POUR[2] + 0.02], [18.7, POUR[0] + 0.2, TOP + 0.24, POUR[2] + 0.02], [19.6, ...JUG_REST], [30, ...JUG_REST]]);
  const BOTTLE_REST = [2.12, TOP, -2.3] as const;
  const bottleWay = tracks([[0, ...BOTTLE_REST], [13, ...BOTTLE_REST], [13.7, POUR[0] + 0.32, TOP + 0.4, POUR[2]], [15.5, POUR[0] + 0.32, TOP + 0.4, POUR[2]], [16.3, ...BOTTLE_REST], [30, ...BOTTLE_REST]]);
  const shotWay = tracks([[0, ...OTHER], [6.9, ...OTHER], [7.6, GROUP[0], TRAY, GROUP[2]], [14.6, GROUP[0], TRAY, GROUP[2]], [15.3, 0.8, TOP + 0.4, -1.66], [16, POUR[0] - 0.2, TOP + 0.44, POUR[2]], [18.6, POUR[0] - 0.2, TOP + 0.44, POUR[2]], [19.3, 1.24, TOP, -1.74], [30, 1.24, TOP, -1.74]]);
  const KETTLE_REST = [2.42, TOP + 0.03, -2.06] as const;
  const POT_REST = [2.0, TOP, -1.86] as const;
  const kettleWay = tracks([[0, ...KETTLE_REST], [3.4, ...KETTLE_REST], [4.3, POT_REST[0] + 0.26, TOP + 0.36, POT_REST[2]], [7.2, POT_REST[0] + 0.26, TOP + 0.36, POT_REST[2]], [8.1, ...KETTLE_REST], [30, ...KETTLE_REST]]);
  const potWay = tracks([[0, ...POT_REST], [11.1, ...POT_REST], [12, POUR[0] + 0.26, TOP + 0.34, POUR[2]], [15.5, POUR[0] + 0.26, TOP + 0.34, POUR[2]], [16.5, ...POT_REST], [30, ...POT_REST]]);
  /** The lid of the pot, measured from where it sits. */
  const potLidWay = tracks([[0, 0, 0, 0], [0.5, 0.06, 0.12, 0.05], [1.2, 0.19, -0.18, 0.13], [7.7, 0.19, -0.18, 0.13], [8.4, 0.06, 0.12, 0.05], [8.9, 0, 0, 0], [30, 0, 0, 0]]);
  const TIN = [2.76, TOP + 0.2, -1.98] as const;
  const lidWay = tracks([[0, ...TIN], [0.7, 2.86, TOP + 0.42, -1.86], [2.6, 2.86, TOP + 0.42, -1.86], [3.4, ...TIN], [30, ...TIN]]);
  const SCOOP_REST = [2.37, TOP + 0.014, -1.72] as const;
  const scoopWay = tracks([[0, ...SCOOP_REST, 0], [0.7, 2.72, TOP + 0.36, -1.96, 0], [1, 2.74, TOP + 0.26, -1.97, 0], [1.3, 2.7, TOP + 0.38, -1.94, 0], [1.9, POT_REST[0] + 0.02, TOP + 0.31, POT_REST[2], 0], [2.4, POT_REST[0] + 0.02, TOP + 0.3, POT_REST[2], 1.9], [3.3, ...SCOOP_REST, 0], [30, ...SCOOP_REST, 0]]);

  const set = (o: THREE.Object3D, [x, y, z]: readonly number[]) => o.position.set(x!, y!, z!);

  /** The part that every coffee has: grinding, pressing, locking in, and two thin streams. */
  function espresso(t: number, stops: number, into: { y: number }) {
    const [x, y, z, turn] = holding(t);
    const shiver = during(t, 1, 3.7) * 0.0016 * Math.sin(t * 190);
    holder.position.set(x! + shiver, y!, z!);
    holder.rotation.set(0, turn!, 0);
    grinder.position.x = shiver;
    beans.position.y = TOP + 0.6 - 0.012 * between(t, 1, 3.7);
    beans.rotation.y = 0.25 * between(t, 1, 3.7);
    const ground = between(t, 1.1, 3.7);
    const flat_ = between(t, 5.2, 5.4);
    grounds.visible = ground > 0.02;
    grounds.scale.set(lerp(0.4, 1, Math.min(1, ground * 1.6)), lerp(0.75 * ground, 0.1, flat_), lerp(0.4, 1, Math.min(1, ground * 1.6)));
    const falling = during(t, 1.05, 3.75, 0.15);
    dust.visible = falling > 0.01;
    if (dust.visible) for (let i = 0; i < 46; i++) {
      const k = (t * 3.1 + i * 0.618) % 1;
      const size = falling > (i % 10) / 10 ? 1 : 0;
      dust.setMatrixAt(i, matrix.makeScale(size, size, size).setPosition(GRIND[0] + Math.sin(i * 7.1) * 0.02 * (0.6 + k * 0.7), GRIND[1] + 0.075 - k * k * 0.065, GRIND[2] + Math.cos(i * 5.3) * 0.02 * (0.6 + k * 0.7)));
    }
    dust.instanceMatrix.needsUpdate = true;
    const [tx, ty, tz, twist] = press(t);
    tamper.position.set(tx!, ty!, tz!);
    tamper.rotation.y = twist!;
    // It begins drop by drop, runs, and ends in drops again
    const flow = during(t, 7.9, stops, 0.5);
    const beat = t < 8.5 ? 0.55 + 0.45 * Math.sin(t * 26) : 1;
    left(GROUP[0] - 0.028, GROUP[1] - 0.085, into.y, GROUP[2], 0.0075 * flow * beat);
    right(GROUP[0] + 0.028, GROUP[1] - 0.085, into.y, GROUP[2], 0.0075 * flow * beat);
  }
  const quiet = () => {
    for (const f of [left, right, milk, water, teaRun]) f();
    dust.visible = false;
    hiss.amount.value = 0;
    boil.amount.value = 0.35;
    set(holder, MAT);
    holder.rotation.set(0, 0, 0);
    grounds.visible = false;
    set(tamper, REST);
    tamper.rotation.set(0, 0, 0);
    set(jug, JUG_REST);
    jug.rotation.set(0, -0.35, 0);
    milkTop.visible = true;
    milkTop.position.y = 0.1;
    milkTop.scale.setScalar(1);
    set(bottle, BOTTLE_REST);
    bottle.rotation.set(0, 0, 0);
    set(shotGlass, OTHER);
    shotGlass.rotation.set(0, 0, 0);
    shotGlass.visible = false;
    shot.visible = false;
    set(kettle, KETTLE_REST);
    kettle.rotation.set(0, 0, 0);
    set(teapot, POT_REST);
    teapot.rotation.set(0, 0, 0);
    brew.uLevel.value = brew.uDark.value = 0;
    leaves.visible = infusion.visible = false;
    set(lid, TIN);
    set(scoop, SCOOP_REST);
    scoop.rotation.set(0, 0, 0);
    grinder.position.x = 0;
  };

  const making = {
    latte(t: number, turn: number) {
      const v = vessels.latte;
      const { cup, saucer } = v.group.userData as { cup: THREE.Object3D[]; saucer: THREE.Object3D[] };
      const [x, y, z] = under(t) as [number, number, number];
      v.group.position.set(...POUR);
      v.group.rotation.set(0, 0, 0);
      cup.forEach((o) => {
        o.position.x = x - POUR[0];
        o.position.z = z - POUR[2];
      });
      cup[0]!.position.y = y - POUR[1];
      saucer.forEach((o) => (o.visible = true));
      const full = 0.4 * between(t, 7.9, 12.4) + 0.56 * between(t, 14.9, 18.4);
      v.fill(full);
      cup[1]!.position.y += y - POUR[1];
      cup[2]!.position.y = 0.17 + y - POUR[1];
      v.smoke!.value = 0.35 * between(t, 9, 12) + 0.65 * between(t, 18.5, 20.5);
      espresso(t, 12.4, { y: y + cup[1]!.position.y - (y - POUR[1]) + 0.002 });
      const poured = between(t, 14.9, 18.4);
      v.art(t > 18.7 ? 1 : 0.999 * between(t, 16.1, 18.5), poured, turn);
      v.stir(0, 0, 0);
      // The jug: under the steam pipe, and then over the cup, where the hand swings a little to draw the picture
      const [jx, jy, jz] = jugWay(t) as [number, number, number];
      const over = between(t, 14, 14.9) * (1 - between(t, 18.5, 19.2));
      const tilt = over * lerp(0.62, 1.08, between(t, 14.8, 18));
      const wag = during(t, 15.9, 17.9, 0.4) * Math.sin(t * 9.4) * 0.02;
      const back = lerp(0.03, -0.045, between(t, 15.6, 17.8)) + 0.085 * between(t, 18.0, 18.45);
      if (over > 0.001) {
        const free = new THREE.Vector3(jx, jy, jz);
        lean(jug, [-0.1, JUG - 0.004], tilt, POUR[0] + 0.02 + wag, TOP + lerp(0.3, 0.225, between(t, 15.2, 16.4)), POUR[2] + back);
        jug.position.lerpVectors(free, jug.position.clone(), over);
      } else {
        jug.position.set(jx, jy, jz);
        jug.rotation.set(0, -0.35 * (1 - between(t, 10, 10.6)), -0.12 * during(t, 10.2, 13.6, 0.5));
      }
      const steaming = during(t, 10.7, 13.4, 0.35);
      hiss.amount.value = steaming;
      milkTop.position.y = 0.1 + 0.045 * between(t, 10.8, 13.4) - 0.08 * poured + steaming * 0.002 * Math.sin(t * 40);
      milkTop.visible = tilt < 0.3;
      const flow = during(t, 14.95, 18.5, 0.3);
      milk(POUR[0] + 0.02 + wag, TOP + lerp(0.3, 0.225, between(t, 15.2, 16.4)) - 0.006, TOP + 0.042 + full * 0.116, POUR[2] + back, 0.0125 * flow * lerp(0.7, 1.15, between(t, 15.4, 16.4)));
    },
    iced(t: number) {
      const v = vessels.iced;
      v.group.position.set(POUR[0], TOP + 0.004, POUR[2]);
      v.group.rotation.set(0, 0, 0);
      shotGlass.visible = true;
      const [x, y, z] = shotWay(t) as [number, number, number];
      const ran = between(t, 7.9, 11);
      const gone = between(t, 16.3, 18.5);
      const over = between(t, 15.7, 16.3) * (1 - between(t, 18.4, 19));
      const tilt = -over * lerp(0.75, 1.5, gone);
      if (over > 0.001) {
        const free = new THREE.Vector3(x, y, z);
        lean(shotGlass, [0.056, 0.124], tilt, POUR[0] - 0.03, TOP + 0.4, POUR[2]);
        shotGlass.position.lerpVectors(free, shotGlass.position.clone(), over);
      } else {
        shotGlass.position.set(x, y, z);
        shotGlass.rotation.set(0, 0, 0);
      }
      const inShot = ran * (1 - gone);
      shot.visible = inShot > 0.02;
      shot.scale.set(1 - 0.1 * over, 0.085 * inShot * (1 - 0.35 * over) + 0.001, 1 - 0.1 * over);
      espresso(t, 11, { y: TRAY + 0.012 + 0.085 * ran });
      v.drop(t - 11.7);
      const white = between(t, 13.9, 15.5);
      const full = 0.52 * white + 0.42 * gone;
      v.fill(full);
      v.coffee(gone);
      v.straw(between(t, 18.7, 19.4));
      v.stir(0, 0, 0);
      if (t < 18.7) v.straw(0);
      const [bx, by, bz] = bottleWay(t) as [number, number, number];
      const tip = between(t, 13.3, 13.9) * (1 - between(t, 15.3, 15.9));
      if (tip > 0.001) {
        const free = new THREE.Vector3(bx, by, bz);
        lean(bottle, [-0.034, 0.28], tip * lerp(1.5, 1.86, white), POUR[0] + 0.03, TOP + 0.4, POUR[2]);
        bottle.position.lerpVectors(free, bottle.position.clone(), tip);
      } else {
        bottle.position.set(bx, by, bz);
        bottle.rotation.set(0, 0, 0);
      }
      const surface = TOP + 0.028 + full * 0.275;
      if (t < 15.7) milk(POUR[0] + 0.03, TOP + 0.4, surface, POUR[2], 0.0135 * during(t, 13.9, 15.5, 0.3));
      else milk();
      const down = during(t, 16.3, 18.5, 0.3);
      water();
      teaRun(POUR[0] - 0.03, TOP + 0.4, surface, POUR[2], 0);
      left(...(down > 0 ? ([POUR[0] - 0.03, TOP + 0.4, surface, POUR[2], 0.0095 * down] as const) : t > 11 ? ([] as const) : ([GROUP[0] - 0.028, GROUP[1] - 0.085, TRAY + 0.012 + 0.085 * ran, GROUP[2], 0.0075 * during(t, 7.9, 11, 0.5)] as const)));
    },
    tea(t: number) {
      const v = vessels.tea;
      v.group.position.set(...POUR);
      v.group.rotation.set(0, 0, 0);
      set(lid, lidWay(t));
      set(potLid, potLidWay(t));
      const [sx, sy, sz, turn] = scoopWay(t) as [number, number, number, number];
      scoop.position.set(sx, sy, sz);
      scoop.rotation.set(turn, 0, 0);
      const water_ = between(t, 4.4, 7.2);
      const poured = between(t, 12.2, 15.4);
      const dark = between(t, 5, 11.4);
      brew.uLevel.value = 0.9 * water_ - 0.42 * poured;
      brew.uDark.value = dark;
      infusion.visible = water_ > 0.01;
      // Leaves fall in, whirl up in the hot water and sink again
      const inPot = between(t, 2.05, 2.5);
      leaves.visible = inPot > 0;
      const whirl = during(t, 4.4, 10.5, 1.4);
      if (leaves.visible) for (let i = 0; i < 90; i++) {
        const chance = (k: number) => Math.abs(Math.sin(i * k + k) * 43758.5453) % 1;
        const r = Math.sqrt(chance(12.99)) * (0.062 + 0.03 * whirl);
        const a = i * 2.4 + t * whirl * (1.6 + (i % 5) * 0.25);
        const h = 0.012 + chance(78.23) * lerp(0.014, 0.1 * water_, whirl) + (1 - between(t, 2.05 + (i % 9) * 0.04, 2.45 + (i % 9) * 0.04)) * 0.24;
        leaves.setMatrixAt(i, matrix.compose(at.set(Math.cos(a) * r, h, Math.sin(a) * r), spin.setFromEuler(new THREE.Euler(i, a, i * 0.7 * whirl)), one));
      }
      leaves.instanceMatrix.needsUpdate = true;
      const [kx, ky, kz] = kettleWay(t) as [number, number, number];
      const tip = between(t, 3.9, 4.5) * (1 - between(t, 7.1, 7.7));
      if (tip > 0.001) {
        const free = new THREE.Vector3(kx, ky, kz);
        lean(kettle, [-0.29, 0.224], tip * 0.62, POT_REST[0], TOP + 0.36, POT_REST[2]);
        kettle.position.lerpVectors(free, kettle.position.clone(), tip);
      } else {
        kettle.position.set(kx, ky, kz);
        kettle.rotation.set(0, 0, 0);
      }
      water(POT_REST[0], TOP + 0.355, TOP + 0.012 + 0.13 * water_, POT_REST[2], 0.0105 * during(t, 4.4, 7.2, 0.3));
      const [px, py, pz] = potWay(t) as [number, number, number];
      const over = between(t, 11.6, 12.3) * (1 - between(t, 15.3, 16));
      if (over > 0.001) {
        const free = new THREE.Vector3(px, py, pz);
        lean(teapot, [-0.236, 0.172], over * lerp(0.5, 0.74, poured), POUR[0] + 0.02, TOP + lerp(0.27, 0.42, during(t, 12.8, 15, 0.9)), POUR[2]);
        teapot.position.lerpVectors(free, teapot.position.clone(), over);
      } else {
        teapot.position.set(px, py, pz);
        teapot.rotation.set(0, 0, 0);
      }
      v.fill(0.94 * poured);
      v.stir(0, 0, 0);
      v.smoke!.value = between(t, 13, 16);
      boil.amount.value = 0.35 + 0.65 * tip;
      teaRun(POUR[0] + 0.02, TOP + lerp(0.27, 0.42, during(t, 12.8, 15, 0.9)), TOP + 0.042 + 0.94 * poured * 0.116, POUR[2], 0.0088 * during(t, 12.25, 15.4, 0.25));
    },
  };
  quiet();
  for (const v of Object.values(vessels)) v.group.visible = false;
  return {
    group,
    vessels,
    machine: brewer,
    pose(drink, t, turn) {
      quiet();
      for (const [name, v] of Object.entries(vessels)) v.group.visible = name === drink;
      making[drink](Math.min(t, RECIPES[drink].long), turn);
    },
    rest: quiet,
  };
}
