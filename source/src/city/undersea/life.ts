import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIGHT } from '../massing';
import { inWater, sea } from './water';

/* Everything that lives down there. Swimming is worked out on the graphics card, so a school costs no more than one fish. */

const TAU = Math.PI * 2;
type V = readonly [number, number, number];
let dice = 5;
export const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
export const between = (a: number, b: number) => a + (b - a) * random();
const tint = (c: string) => new THREE.Color(c);
const { smoothstep, lerp } = THREE.MathUtils;

/** Gives a shape one colour, and drops what is not needed. */
export function dyed(g: THREE.BufferGeometry, colour: string | ((p: THREE.Vector3) => THREE.Color)) {
  const flat = g.index ? g.toNonIndexed() : g;
  flat.deleteAttribute('uv');
  if (!flat.attributes.normal) flat.computeVertexNormals();
  const p = flat.attributes.position!;
  const out = new Float32Array(p.count * 3);
  const [v, one] = [new THREE.Vector3(), typeof colour === 'string' ? tint(colour) : null];
  for (let i = 0; i < p.count; i++) (one ?? (colour as (p: THREE.Vector3) => THREE.Color)(v.fromBufferAttribute(p, i))).toArray(out, i * 3);
  flat.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return flat;
}

interface Ring {
  z: number;
  /** Half its width, how far it reaches up and down, and how high its middle lies. */
  w: number;
  up: number;
  down: number;
  y?: number;
}
/** A body drawn through rings, from the tail to the nose, with its back and belly in their own colours. */
function body(rings: Ring[], back: string, belly: string, marks?: (z: number, a: number, c: THREE.Color) => void, sides = 18) {
  const curve = (get: (r: Ring) => number) => {
    const c = new THREE.CatmullRomCurve3(rings.map((r) => new THREE.Vector3(get(r), 0, r.z)), false, 'centripetal');
    return (t: number) => c.getPoint(t);
  };
  const [w, up, down, y] = [curve((r) => r.w), curve((r) => r.up), curve((r) => r.down), curve((r) => r.y ?? 0)];
  const steps = rings.length * 4;
  const [at, colours, index]: [number[], number[], number[]] = [[], [], []];
  const [top, low, c] = [tint(back), tint(belly), new THREE.Color()];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = w(t);
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * TAU;
      const s = Math.sin(a);
      at.push(Math.cos(a) * Math.max(0.002, p.x), y(t).x + s * Math.max(0.002, (s > 0 ? up : down)(t).x), p.z);
      c.copy(low).lerp(top, smoothstep(s, -0.45, 0.05));
      marks?.(p.z, a, c);
      colours.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < steps; i++) for (let k = 0; k < sides; k++) {
    const [a, b] = [i * sides + k, i * sides + ((k + 1) % sides)];
    index.push(a, b, a + sides, b, b + sides, a + sides);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g.toNonIndexed();
}

/** A fin: from its root along `out`, bending back by `sweep`, thinner towards its tip. */
function fin(root: V, out: V, chord: number, tip: number, sweep: number, thick: number, colour: string, along: V = [0, 0, 1]) {
  const [n, m] = [7, 6];
  const [o, l] = [new THREE.Vector3(...out), new THREE.Vector3(...along)];
  const up = new THREE.Vector3().crossVectors(o, l).normalize();
  const at: number[] = [];
  const index: number[] = [];
  const v = new THREE.Vector3();
  for (const side of [1, -1]) for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) {
    const [s, c] = [i / n, (k / m) * 2 - 1];
    const wide = lerp(chord, tip, s) * (s > 0.8 ? Math.sqrt(Math.max(0.02, 1 - ((s - 0.8) / 0.2) ** 2)) : 1);
    v.set(...root).addScaledVector(o, s).addScaledVector(l, (c * wide) / 2 - sweep * s ** 1.5).addScaledVector(up, side * thick * (1 - c * c) * (1 - s * 0.85));
    at.push(v.x, v.y, v.z);
  }
  const row = m + 1;
  for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) {
    const a = f * (n + 1) * row + i * row + k;
    const quad = [a, a + 1, a + row, a + 1, a + row + 1, a + row];
    index.push(...(f ? quad.reverse() : quad));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return dyed(g, colour);
}
const ball = (r: number, at: V, colour: string, detail = 8) => dyed(new THREE.SphereGeometry(r, detail, Math.max(4, detail - 2)).translate(...at), colour);

/** How an animal swims: `up` waves its tail up and down, `side` from side to side, `wing` beats what sticks out. */
interface Swim {
  up?: number;
  side?: number;
  wing?: number;
  /** From where on its sides it counts as a wing. */
  from?: number;
  length: number;
  speed: number;
}
export function animal(parts: THREE.BufferGeometry[], { up = 0, side = 0, wing = 0, from = 0, length, speed }: Swim, shine = '') {
  const phase = { value: random() * 10 };
  const n = (x: number) => x.toFixed(3);
  const material = inWater(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), {
    head: 'uniform float uPhase;',
    move: /* glsl */ `{
      float t = uTime * ${n(speed)} + uPhase;
      float back = clamp(0.5 - moved.z / ${n(length)}, 0.0, 1.0);
      float bend = sin(t - back * 3.4) * back * back;
      moved.y += bend * ${n(up)}; moved.x += bend * ${n(side)};
      float slope = cos(t - back * 3.4) * back * 3.4 / ${n(length)};
      objectNormal = normalize(objectNormal + vec3(slope * ${n(side)} * -objectNormal.z, slope * ${n(up)} * -objectNormal.z, 0.0));
      float out_ = max(0.0, abs(moved.x) - ${n(from)});
      moved.y += sin(t - moved.z * 0.12) * pow(out_, 1.4) * ${n(wing)};
      moved.x -= sign(moved.x) * out_ * abs(sin(t)) * ${n(Math.min(0.12, wing * 0.4))};
    }`,
    shine,
    uniforms: { uPhase: phase },
  });
  const mesh = new THREE.Mesh(mergeGeometries(parts), material);
  mesh.frustumCulled = false;
  return mesh;
}

/** A blue whale, 62 long. They really do pass by the south coast of Sri Lanka. */
export function blueWhale() {
  const mottled = (z: number, a: number, c: THREE.Color) => {
    c.multiplyScalar(0.9 + 0.13 * Math.sin(z * 1.9 + Math.sin(a * 5 + z * 0.7) * 2.2) + 0.08 * Math.sin(z * 4.3 + a * 9));
    // The folds under its throat
    if (Math.sin(a) < -0.2 && z > 4) c.multiplyScalar(0.8 + 0.28 * Math.max(0, Math.sin(a * 34)));
  };
  return animal([
    body([
      { z: -30, w: 0.25, up: 0.5, down: 0.5 }, { z: -26, w: 0.55, up: 1.1, down: 1 }, { z: -19, w: 1.4, up: 1.9, down: 1.7 }, { z: -9, w: 2.9, up: 2.7, down: 2.7 }, { z: 3, w: 3.8, up: 2.9, down: 3.5 },
      { z: 14, w: 3.7, up: 2.5, down: 3.6 }, { z: 22, w: 3.1, up: 1.7, down: 2.9, y: -0.2 }, { z: 28, w: 2, up: 0.9, down: 1.7, y: -0.5 }, { z: 31.4, w: 0.3, up: 0.2, down: 0.4, y: -0.7 },
    ], '#5b82a3', '#b4cad6', mottled, 34),
    fin([0.1, 0, -29], [-7.4, 0, 0], 4.2, 0.7, 3.4, 0.24, '#3f5d78'), fin([-0.1, 0, -29], [7.4, 0, 0], 4.2, 0.7, 3.4, 0.24, '#3f5d78'),
    fin([-3.1, -1.7, 12], [-4.8, -3, 0], 2.4, 0.6, 3.6, 0.3, '#47667f'), fin([3.1, -1.7, 12], [4.8, -3, 0], 2.4, 0.6, 3.6, 0.3, '#47667f'),
    fin([0, 2, -16], [0, 1.4, 0], 2, 0.4, 1.4, 0.16, '#3f5d78'),
    ball(0.2, [3.1, -0.75, 21.5], '#10161c'), ball(0.2, [-3.1, -0.75, 21.5], '#10161c'),
  ], { up: 4.6, length: 62, speed: 0.85, wing: 0.02, from: 3.8 });
}

export const shark = () => animal([
  body([{ z: -5.4, w: 0.07, up: 0.2, down: 0.2 }, { z: -3.8, w: 0.25, up: 0.34, down: 0.3 }, { z: -1, w: 0.85, up: 0.85, down: 0.8 }, { z: 2, w: 1.05, up: 0.95, down: 0.95 }, { z: 4.4, w: 0.72, up: 0.55, down: 0.62 }, { z: 6, w: 0.06, up: 0.08, down: 0.1, y: 0.1 }], '#6d8290', '#dfe7ea'),
  fin([0, 0.75, 1], [0, 2, 0], 1.8, 0.4, 1.5, 0.12, '#62767f'), fin([0, 0, -5], [0, 2.4, 0], 1.3, 0.35, 1.5, 0.08, '#62767f'), fin([0, 0, -5], [0, -1.4, 0], 1, 0.3, 0.9, 0.08, '#62767f'),
  fin([-0.85, -0.35, 2.2], [-2.7, -1, 0], 1.6, 0.35, 1.7, 0.1, '#62767f'), fin([0.85, -0.35, 2.2], [2.7, -1, 0], 1.6, 0.35, 1.7, 0.1, '#62767f'),
  ball(0.1, [0.62, 0.18, 4.5], '#0b0e10', 6), ball(0.1, [-0.62, 0.18, 4.5], '#0b0e10', 6),
], { side: 2.1, length: 11, speed: 2.3 });

export const manta = () => animal([
  body([{ z: -3.4, w: 0.1, up: 0.1, down: 0.1 }, { z: -2.4, w: 0.7, up: 0.35, down: 0.25 }, { z: 0, w: 1.7, up: 0.75, down: 0.6 }, { z: 2.2, w: 1.5, up: 0.5, down: 0.5 }, { z: 3, w: 1.1, up: 0.2, down: 0.25 }], '#263641', '#e8eef0'),
  fin([-0.9, 0.05, 0.4], [-6.6, 0, 0], 4.6, 0.5, 2.6, 0.28, '#2b3d49'), fin([0.9, 0.05, 0.4], [6.6, 0, 0], 4.6, 0.5, 2.6, 0.28, '#2b3d49'),
  fin([-1, 0, 2.7], [-0.15, -0.2, 1.7], 0.7, 0.3, 0, 0.1, '#33464f', [1, 0, 0]), fin([1, 0, 2.7], [0.15, -0.2, 1.7], 0.7, 0.3, 0, 0.1, '#33464f', [1, 0, 0]),
  dyed(new THREE.CylinderGeometry(0.02, 0.09, 6, 5).rotateX(-Math.PI / 2).translate(0, 0, -6), '#263641'),
], { wing: 0.24, from: 1.2, up: 0.3, length: 9, speed: 1.35 });

export function turtle() {
  const shell = new THREE.SphereGeometry(1, 20, 12);
  const p = shell.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 1.5, p.getY(i) > 0 ? p.getY(i) * 0.85 : p.getY(i) * 0.36, p.getZ(i) * (1.95 + 0.12 * Math.abs(p.getX(i))));
  shell.computeVertexNormals();
  const [dark, pale, under] = [tint('#4a3a1f'), tint('#a5823f'), tint('#e4d9a8')];
  return animal([
    // The plates of its shell
    dyed(shell, (v) => (v.y < 0 ? under : pale).clone().lerp(dark, v.y < 0 ? 0 : 0.35 + 0.6 * Math.max(0, Math.cos(v.x * 5.2) * Math.cos(v.z * 4.1 + Math.floor(v.x + 2) * 1.6)))),
    body([{ z: 1.6, w: 0.34, up: 0.3, down: 0.3 }, { z: 2.3, w: 0.42, up: 0.38, down: 0.34, y: 0.06 }, { z: 2.9, w: 0.36, up: 0.3, down: 0.3, y: 0.04 }, { z: 3.3, w: 0.06, up: 0.06, down: 0.1 }], '#77793f', '#d8cd94', undefined, 10),
    fin([-1.1, -0.05, 1.1], [-2.6, 0, 0], 0.95, 0.4, 1.5, 0.1, '#6f7a42'), fin([1.1, -0.05, 1.1], [2.6, 0, 0], 0.95, 0.4, 1.5, 0.1, '#6f7a42'),
    fin([-0.9, -0.05, -1.5], [-0.9, 0, 0], 0.7, 0.4, 0.8, 0.08, '#6f7a42'), fin([0.9, -0.05, -1.5], [0.9, 0, 0], 0.7, 0.4, 0.8, 0.08, '#6f7a42'),
    ball(0.07, [0.36, 0.14, 2.75], '#0d0f0c', 6), ball(0.07, [-0.36, 0.14, 2.75], '#0d0f0c', 6),
  ], { wing: 0.42, from: 1.5, length: 6, speed: 1.5 });
}

/** An anglerfish: first only its light can be seen. */
export function angler() {
  const teeth: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - 0.5) * 2.1;
    for (const s of [1, -1]) teeth.push(dyed(new THREE.ConeGeometry(0.055, 0.5 - Math.abs(a) * 0.1, 5).rotateX(s > 0 ? Math.PI : 0).translate(Math.sin(a) * 1.02, s > 0 ? 0.32 : -0.5, 1.55 + Math.cos(a) * 0.62), '#d9dccb'));
  }
  const rod = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.1, 0.8), new THREE.Vector3(0, 2.3, 1.5), new THREE.Vector3(0, 2.3, 2.9), new THREE.Vector3(0, 1.7, 3.5)]);
  const mesh = animal([
    body([{ z: -2.6, w: 0.12, up: 0.2, down: 0.2 }, { z: -1.4, w: 0.6, up: 0.7, down: 0.7 }, { z: 0.2, w: 1.35, up: 1.3, down: 1.35 }, { z: 1.3, w: 1.25, up: 1, down: 1.25 }, { z: 1.75, w: 0.95, up: 0.45, down: 0.75 }, { z: 1.4, w: 0.5, up: 0.2, down: 0.3 }], '#4a3a3f', '#5f464a', (z, a, c) => c.multiplyScalar(0.8 + 0.3 * Math.sin(z * 7 + a * 5) ** 2)),
    ...teeth,
    dyed(new THREE.TubeGeometry(rod, 12, 0.05, 5), '#6b565a'),
    fin([0, 0, -2.4], [0, 0, -1.3], 1.7, 1.5, 0, 0.05, '#5b464b', [0, 1, 0]), fin([-1.1, -0.3, -0.2], [-0.9, -0.2, -0.3], 0.8, 0.8, 0.2, 0.05, '#5b464b'), fin([1.1, -0.3, -0.2], [0.9, -0.2, -0.3], 0.8, 0.8, 0.2, 0.05, '#5b464b'),
    ball(0.17, [0.86, 0.75, 1.05], '#e9f2d8', 8), ball(0.17, [-0.86, 0.75, 1.05], '#e9f2d8', 8), ball(0.09, [0.95, 0.78, 1.17], '#0a0c0c', 6), ball(0.09, [-0.95, 0.78, 1.17], '#0a0c0c', 6),
  ], { side: 0.5, length: 6, speed: 1.6 });
  const lure = halo('#9dfff0', 3.4);
  lure.position.set(0, 1.65, 3.55);
  mesh.add(lure);
  return mesh;
}

/* ---------- schools ---------- */

const fishShape = (long: number, tall: number) => {
  const g = new THREE.SphereGeometry(1, 8, 6).scale(0.1, tall, 0.5);
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) < 0) p.setX(i, p.getX(i) * (1 + p.getZ(i)));
  const tail = new THREE.BufferGeometry();
  tail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.42, 0, tall * 1.1, -0.82, 0, 0, -0.68, 0, 0, -0.42, 0, 0, -0.68, 0, -tall * 1.1, -0.82], 3));
  tail.computeVertexNormals();
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute([0, tall * 0.9, 0.2, 0, tall * 1.45, -0.12, 0, tall * 0.7, -0.3], 3));
  top.computeVertexNormals();
  const clean = [g.toNonIndexed(), tail, top].map((x) => (x.deleteAttribute('uv'), x));
  return mergeGeometries(clean).scale(long, long, long);
};
interface School {
  count: number;
  /** The middle of the round they swim, and how far they are spread out. */
  at: V;
  wide: V;
  spread: number;
  speed: number;
  size: number;
  tall?: number;
  colours: string[];
  glow?: number;
}
/** A school that swims rounds. Each fish has its own place in it, and a tail that beats. */
export function school({ count, at, wide, spread, speed, size, tall = 0.24, colours, glow = 0 }: School) {
  count = Math.round(count * (LIGHT ? 0.5 : 1));
  const shape = fishShape(size, tall);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', shape.attributes.position!);
  g.setAttribute('normal', shape.attributes.normal!);
  const [seat, skin] = [new Float32Array(count * 4), new Float32Array(count * 3)];
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    // Places in a ball, so the edge of the school is soft
    const [a, h, r] = [random() * TAU, random() * 2 - 1, Math.cbrt(random())];
    const flat = Math.sqrt(1 - h * h) * r;
    seat.set([Math.cos(a) * flat, h * r, random() * TAU, random()], i * 4);
    c.set(colours[i % colours.length]!).multiplyScalar(0.85 + random() * 0.3).toArray(skin, i * 3);
  }
  g.setAttribute('seat', new THREE.InstancedBufferAttribute(seat, 4));
  g.setAttribute('skin', new THREE.InstancedBufferAttribute(skin, 3));
  g.instanceCount = count;
  const n = (x: number) => x.toFixed(3);
  const material = inWater(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    head: 'attribute vec4 seat; attribute vec3 skin; varying vec3 vSkin;',
    move: /* glsl */ `
      vSkin = skin * (0.72 + 0.5 * smoothstep(0.05, -0.12, position.y / ${n(size)}));
      {
        float way = ${n(Math.sign(speed))};
        float a = seat.z + uTime * ${n(speed)} * (0.9 + 0.2 * seat.w);
        // They do not swim perfect rounds
        float r = 1.0 + 0.16 * sin(a * 2.0 + seat.w * 3.0);
        vec3 p = vec3(cos(a) * ${n(wide[0])} * r + seat.x * ${n(spread)}, sin(a * 1.5 + 1.0) * ${n(wide[1])} + seat.y * ${n(spread)} * 0.7 + sin(uTime * 0.7 + seat.w * 20.0) * 0.4, sin(a) * ${n(wide[2])} * r + seat.x * ${n(spread)} * 0.6);
        vec2 f = normalize(vec2(-sin(a) * ${n(wide[0])}, cos(a) * ${n(wide[2])})) * way;
        float beat = sin(uTime * 9.0 + seat.w * 50.0 + position.z / ${n(size)} * 4.0);
        moved.x += beat * ${n(size * 0.12)} * smoothstep(0.35, -0.8, position.z / ${n(size)});
        moved = vec3(moved.x * f.y + moved.z * f.x, moved.y, -moved.x * f.x + moved.z * f.y) + p;
        objectNormal = vec3(objectNormal.x * f.y + objectNormal.z * f.x, objectNormal.y, -objectNormal.x * f.x + objectNormal.z * f.y);
      }`,
    shine: glow ? `outgoingLight += vSkin * ${n(glow)};` : '',
  });
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSkin;').replace('#include <color_fragment>', 'diffuseColor.rgb *= vSkin;');
  };
  const mesh = new THREE.Mesh(g, material);
  mesh.position.set(...at);
  mesh.frustumCulled = false;
  return mesh;
}

/* ---------- jellyfish ---------- */

/** Glowing jellyfish that open and close as they rise. */
export function jellies(seats: { at: V; size: number; colour: string }[]) {
  const bell = new THREE.SphereGeometry(1, 20, 9, 0, TAU, 0, Math.PI * 0.56);
  const arms: THREE.BufferGeometry[] = [bell.toNonIndexed()];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const inner = i % 3 === 0;
    const strip = new THREE.PlaneGeometry(inner ? 0.26 : 0.05, inner ? 2.3 : 3.6, 1, 8).translate(0, inner ? -1 : -1.9, 0).rotateY(a).translate(Math.cos(a) * (inner ? 0.22 : 0.86), 0, Math.sin(a) * (inner ? 0.22 : 0.86));
    arms.push(strip.toNonIndexed());
  }
  arms.forEach((g) => g.deleteAttribute('uv'));
  const shape = mergeGeometries(arms);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', shape.attributes.position!);
  g.setAttribute('normal', shape.attributes.normal!);
  g.setAttribute('seat', new THREE.InstancedBufferAttribute(new Float32Array(seats.flatMap(({ at, size }) => [...at, size])), 4));
  g.setAttribute('skin', new THREE.InstancedBufferAttribute(new Float32Array(seats.flatMap(({ colour }) => tint(colour).toArray())), 3));
  g.instanceCount = seats.length;
  const material = new THREE.ShaderMaterial({
    uniforms: sea,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec4 seat; attribute vec3 skin; uniform float uTime; varying vec3 vSkin, vNormal_, vEye; varying float vLow, vTop, vFar;
      void main() {
        float own = seat.x * 1.7 + seat.z;
        float beat = sin(uTime * 1.5 + own);
        vec3 p = position;
        float low = max(0.0, -p.y);
        float rim = smoothstep(1.0, -0.2, p.y);
        p.xz *= 1.0 + 0.17 * beat * rim * exp(-low * 0.4);
        p.y *= 1.0 - 0.13 * beat * step(0.0, p.y);
        // The arms follow later
        p.xz += vec2(sin(uTime * 0.9 + own - low * 1.5), cos(uTime * 0.8 + own - low * 1.3)) * low * 0.13;
        vec3 at = seat.xyz + vec3(sin(uTime * 0.13 + own) * 2.0, sin(uTime * 0.21 + own) * 2.5 + max(0.0, -beat) * 0.3, 0.0);
        float lean = sin(uTime * 0.3 + own) * 0.2;
        p.xy = vec2(p.x * cos(lean) - p.y * sin(lean), p.x * sin(lean) + p.y * cos(lean));
        vec4 v = viewMatrix * vec4(at + p * seat.w, 1.0);
        vEye = -v.xyz; vFar = length(v.xyz); vNormal_ = mat3(viewMatrix) * normal; vSkin = skin * (0.75 + 0.25 * beat); vLow = low; vTop = position.y;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vSkin, vNormal_, vEye; varying float vLow, vTop, vFar; uniform float uThick;
      void main() {
        float edge = 1.0 - abs(dot(normalize(vNormal_), normalize(vEye)));
        float bell = step(-0.19, vTop);
        float a = mix(0.42 * exp(-vLow * 0.42), 0.12 + 0.75 * edge * edge + 0.35 * smoothstep(0.05, -0.12, vTop), bell);
        gl_FragColor = vec4(vSkin * a * exp(-vFar * uThick * 0.8), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  return mesh;
}

/* ---------- lights ---------- */

let round: THREE.CanvasTexture | null = null;
/** A soft round glow. */
export function halo(colour: string, size: number) {
  if (!round) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const draw = c.getContext('2d')!;
    const r = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.22, 'rgba(255,255,255,.5)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    draw.fillStyle = r;
    draw.fillRect(0, 0, 64, 64);
    round = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: round, color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size);
  s.renderOrder = 8;
  return s;
}
/** The glow picture belongs to one trip. */
export const forget = () => {
  round?.dispose();
  round = null;
};

/* ---------- the garden ---------- */

const branch = () => {
  const parts: THREE.BufferGeometry[] = [];
  const grow = (x: number, y: number, z: number, tx: number, tz: number, long: number, thick: number, left: number) => {
    const up = new THREE.Vector3(tx, 1, tz).normalize();
    const g = new THREE.CylinderGeometry(thick * 0.66, thick, long, 5).translate(0, long / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), up)).translate(x, y, z);
    parts.push(g);
    if (!left) return;
    const end = up.multiplyScalar(long * 0.92);
    for (let i = 0; i < 2 + (left > 1 ? 1 : 0); i++) {
      const a = random() * TAU;
      grow(x + end.x, y + end.y, z + end.z, tx * 0.6 + Math.cos(a) * 0.75, tz * 0.6 + Math.sin(a) * 0.75, long * 0.74, thick * 0.68, left - 1);
    }
  };
  for (let i = 0; i < 4; i++) grow(between(-0.2, 0.2), 0, between(-0.2, 0.2), Math.cos(i * 1.6) * 0.7, Math.sin(i * 1.6) * 0.7, 0.62, 0.13, 2);
  return mergeGeometries(parts.map((g) => g.toNonIndexed()));
};
const boulder = (rough: number, flat = 1) => {
  const g = new THREE.IcosahedronGeometry(1, 3);
  const p = g.attributes.position!;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    v.multiplyScalar(1 + rough * (Math.sin(v.x * 4.1 + v.z * 2.3) * 0.5 + Math.sin(v.y * 6.3 + v.x * 5.7) * 0.3 + Math.sin(v.z * 9.1) * 0.2));
    p.setXYZ(i, v.x, v.y * flat, v.z);
  }
  g.computeVertexNormals();
  return g;
};
/** One shelf of a table coral, with a wavy rim. */
const plate = (r: number, y: number, x: number, z: number) => {
  const g = new THREE.CylinderGeometry(r, r * 0.3, 0.3, 26, 1);
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const k = 1 + 0.1 * Math.sin(a * 5 + x) + 0.07 * Math.sin(a * 11);
    p.setXYZ(i, p.getX(i) * k + x, p.getY(i) + y + 0.09 * Math.sin(a * 4) * Math.hypot(p.getX(i), p.getZ(i)), p.getZ(i) * k + z);
  }
  g.computeVertexNormals();
  return g;
};
const table = () => mergeGeometries([new THREE.CylinderGeometry(0.16, 0.3, 0.7, 7).translate(0, 0.35, 0), plate(1.5, 0.78, 0, 0), plate(0.95, 1.2, 0.5, 0.3), plate(0.6, 0.5, -0.9, -0.5), new THREE.CylinderGeometry(0.1, 0.12, 0.5, 6).translate(0.5, 0.95, 0.3)].map((g) => g.toNonIndexed()));
const tubes = () => mergeGeometries(Array.from({ length: 6 }, (_, i) => {
  const [a, h] = [i * 1.1, 1 + ((i * 0.618) % 1) * 1.5];
  return new THREE.LatheGeometry([[0.2, 0], [0.24, h * 0.5], [0.3, h], [0.21, h + 0.03], [0.16, h * 0.55]].map(([r, y]) => new THREE.Vector2(r, y)), 9).translate(Math.cos(a) * 0.45 * (i ? 1 : 0), 0, Math.sin(a) * 0.45 * (i ? 1 : 0)).toNonIndexed();
}));
const fan = () => {
  // A flat bush: many thin ribs that fork as they grow
  const parts: THREE.BufferGeometry[] = [];
  const grow = (x: number, y: number, a: number, long: number, thick: number, left: number) => {
    const [tx, ty] = [x + Math.sin(a) * long, y + Math.cos(a) * long];
    const strip = new THREE.BufferGeometry();
    const [cx, cy, end] = [Math.cos(a) * thick, -Math.sin(a) * thick, 0.7];
    const [z0, z1] = [0.12 * Math.sin(x * 2.4), 0.12 * Math.sin(tx * 2.4)];
    strip.setAttribute('position', new THREE.Float32BufferAttribute([x - cx, y - cy, z0, x + cx, y + cy, z0, tx + cx * end, ty + cy * end, z1, x - cx, y - cy, z0, tx + cx * end, ty + cy * end, z1, tx - cx * end, ty - cy * end, z1], 3));
    strip.computeVertexNormals();
    parts.push(strip);
    if (left) for (const s of left > 2 ? [-1, 0, 1] : [-1, 1]) grow(tx, ty, a + s * between(0.24, 0.46), long * between(0.74, 0.9), thick * 0.72, left - 1);
  };
  grow(0, 0, 0, 0.5, 0.075, LIGHT ? 4 : 5);
  return mergeGeometries(parts);
};
const blades = (long: number, n: number) => mergeGeometries(Array.from({ length: n }, (_, i) => {
  const g = new THREE.PlaneGeometry(0.2, long * (0.7 + ((i * 0.618) % 1) * 0.5), 1, 6);
  g.translate(0, (g.parameters.height as number) / 2, 0);
  const p = g.attributes.position!;
  for (let k = 0; k < p.count; k++) p.setX(k, p.getX(k) * (1.1 - p.getY(k) / (long * 1.25)));
  return g.rotateY(i * 1.3).translate(Math.cos(i * 2.4) * 0.42, 0, Math.sin(i * 2.4) * 0.42).toNonIndexed();
}));

export type Plant = 'rock' | 'brain' | 'branch' | 'table' | 'tubes' | 'fan' | 'grass' | 'kelp';
export interface Seat {
  at: V;
  size: number;
  colour: string;
  turn?: number;
  flat?: number;
}
const SHAPES: Record<Plant, () => THREE.BufferGeometry> = { rock: () => boulder(0.22), brain: () => boulder(0.07, 0.72), branch, table, tubes, fan, grass: () => blades(1.6, 7), kelp: () => blades(9, 5) };
const SWAYS: Partial<Record<Plant, number>> = { fan: 0.07, grass: 0.2, kelp: 0.035 };

/** Many copies of one plant or stone. The soft ones sway with the water. */
export function garden(kind: Plant, seats: Seat[], sunny = true) {
  const g = SHAPES[kind]();
  g.deleteAttribute('uv');
  const sway = SWAYS[kind];
  const material = inWater(new THREE.MeshLambertMaterial({ side: sway || kind === 'tubes' ? THREE.DoubleSide : THREE.FrontSide }), {
    net: sunny,
    ...(sway ? { move: `{ float own = instanceMatrix[3].x * 0.2 + instanceMatrix[3].z * 0.13; float h = moved.y; moved.x += (sin(uTime * 0.9 + own + h * 0.3) * 0.8 + 0.4) * h * h * ${sway.toFixed(3)}; moved.z += cos(uTime * 0.7 + own) * h * h * ${(sway * 0.6).toFixed(3)}; }` } : {}),
    // Deep in between it is darker, and the tips are pale
    ...(kind === 'branch' || kind === 'fan' ? { shine: '' } : {}),
  });
  const mesh = new THREE.InstancedMesh(g, material, seats.length);
  const [o, c] = [new THREE.Object3D(), new THREE.Color()];
  seats.forEach(({ at, size, colour, turn = random() * TAU, flat = 1 }, i) => {
    o.position.set(...at);
    o.rotation.set(between(-0.12, 0.12), turn, between(-0.12, 0.12));
    o.scale.set(size, size * flat, size);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
    mesh.setColorAt(i, c.set(colour).multiplyScalar(between(0.85, 1.15)));
  });
  mesh.computeBoundingSphere();
  return mesh;
}
