import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAINTS, type View } from '../../nightjar';

/*
 * The Nightjar, from Sahan's own page. Its nose points to +x and one unit is a metre. Hundreds of small shapes are
 * joined into one for each part that moves, so the graphics card draws it in a few steps.
 */

const { clamp, smoothstep } = THREE.MathUtils;
type P3 = readonly [number, number, number];

/** Colour, roughness, metalness, own light, and whether it wears the camouflage. */
interface Stuff { c: number; r: number; m: number; g?: number; camo?: boolean }
const S = {
  skin: { c: 0xffffff, r: 0.7, m: 0.22, camo: true }, dark: { c: 0x111418, r: 0.7, m: 0.3 }, metal: { c: 0x5b636c, r: 0.35, m: 0.85 },
  lens: { c: 0x0b6a96, r: 0.05, m: 0.9, g: 0.5 }, red: { c: 0xff2030, r: 0.4, m: 0, g: 1.6 }, green: { c: 0x20ff70, r: 0.4, m: 0, g: 1.4 },
  blade: { c: 0x1b2026, r: 0.55, m: 0.4 }, trim: { c: 0xe0a81c, r: 0.5, m: 0.2 }, stripe: { c: 0xb8261c, r: 0.5, m: 0.2 },
  brass: { c: 0xc99a3a, r: 0.35, m: 0.9 }, chrome: { c: 0xd5dde4, r: 0.18, m: 1 }, rubber: { c: 0x0b0c0e, r: 0.95, m: 0 },
  glow: { c: 0xff6a18, r: 0.5, m: 0, g: 0.7 }, strip: { c: 0x8cff5a, r: 0.5, m: 0, g: 0.35 }, lamp: { c: 0xeaf4ff, r: 0.1, m: 0.2, g: 1.2 }, screen: { c: 0x3dff8a, r: 0.4, m: 0, g: 0.5 },
} satisfies Record<string, Stuff>;
export type StuffName = keyof typeof S;

const UP = new THREE.Vector3(0, 1, 0);

/** Collects shapes that move together. */
export class Parts {
  private solid: THREE.BufferGeometry[] = [];
  private lines: THREE.BufferGeometry[] = [];
  private frame = new THREE.Matrix4();

  /** Everything `draw` adds stands in a place of its own. */
  within(at: P3, turn: P3, draw: (p: this) => void) {
    const before = this.frame.clone();
    this.frame.multiply(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(1, 1, 1)));
    draw(this);
    this.frame.copy(before);
    return this;
  }
  add(geometry: THREE.BufferGeometry, stuff: StuffName | Stuff, at: P3 = [0, 0, 0], turn: P3 = [0, 0, 0], heat = 0.08) {
    const s: Stuff = typeof stuff === 'string' ? S[stuff] : stuff;
    const placed = new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(1, 1, 1)).premultiply(this.frame);
    const edges = new THREE.EdgesGeometry(geometry, 18).applyMatrix4(placed);
    this.lines.push(edges);
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
    g.applyMatrix4(placed);
    g.computeVertexNormals();
    const n = g.attributes.position!.count;
    const [colour, made, hot] = [new Float32Array(n * 3), new Float32Array(n * 4), new Float32Array(n).fill(heat)];
    const c = new THREE.Color(s.c);
    for (let i = 0; i < n; i++) {
      c.toArray(colour, i * 3);
      made.set([s.r, s.m, s.g ?? 0, s.camo ? 1 : 0], i * 4);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
    g.setAttribute('made', new THREE.BufferAttribute(made, 4));
    g.setAttribute('heat', new THREE.BufferAttribute(hot, 1));
    this.solid.push(g);
    geometry.dispose();
    return this;
  }
  box(w: number, h: number, d: number, stuff: StuffName | Stuff, at: P3, turn?: P3, heat?: number) {
    return this.add(new THREE.BoxGeometry(w, h, d), stuff, at, turn, heat);
  }
  /** A round bar along x. */
  tube(r1: number, r2: number, long: number, stuff: StuffName | Stuff, at: P3, around = 12, heat?: number) {
    return this.add(new THREE.CylinderGeometry(r1, r2, long, around), stuff, at, [0, 0, -Math.PI / 2], heat);
  }
  bar(a: P3, b: P3, r: number, stuff: StuffName | Stuff) {
    const from = new THREE.Vector3(...a);
    const way = new THREE.Vector3(...b).sub(from);
    const g = new THREE.CylinderGeometry(r, r, way.length(), 5);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, way.clone().normalize())).translate(from.x + way.x / 2, from.y + way.y / 2, from.z + way.z / 2);
    return this.add(g, stuff);
  }
  done() {
    const [solid, lines] = [mergeGeometries(this.solid), mergeGeometries(this.lines)];
    [...this.solid, ...this.lines].forEach((g) => g.dispose());
    return { solid, lines };
  }
}

/** A faceted body through a row of cross-sections: x, bottom, widest, top, and half the width at each. */
type Station = [x: number, bottom: number, chine: number, top: number, wide: number, topWide: number, bottomWide: number];
function loft(stations: Station[]) {
  const rings = stations.map(([x, b, c, t, w, tw, bw]): P3[] => [[x, t, -tw], [x, t, tw], [x, c, w], [x, b, bw], [x, b, -bw], [x, c, -w]]);
  const at: number[] = [];
  const tri = (a: P3, b: P3, c: P3) => at.push(...a, ...c, ...b);
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 6; j++) {
    const [a, b, c, d] = [rings[i]![j]!, rings[i]![(j + 1) % 6]!, rings[i + 1]![(j + 1) % 6]!, rings[i + 1]![j]!];
    tri(a, b, c);
    tri(a, c, d);
  }
  const [first, last] = [rings[0]!, rings.at(-1)!];
  for (let j = 1; j < 5; j++) {
    tri(first[0]!, first[j + 1]!, first[j]!);
    tri(last[0]!, last[j]!, last[j + 1]!);
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
}
function plate(points: [number, number][], depth: number, bevel = 0.03, hole?: THREE.Path) {
  const shape = new THREE.Shape(points.map((p) => new THREE.Vector2(...p)));
  if (hole) shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 28 }).translate(0, 0, -depth / 2);
}

const FRAME: [x: number, chine: number, top: number, wide: number, topWide: number][] = [[4.8, 0.16, 0.24, 0.26, 0.1], [3.5, 0.52, 0.98, 0.44, 0.2], [2.6, 0.64, 0.98, 0.46, 0.2], [2.3, 0.82, 1.34, 0.46, 0.22], [1.2, 1, 1.38, 0.46, 0.22], [0.3, 0.95, 1.05, 0.32, 0.2]];
const SEATS = [[3.05, 0.62], [1.55, 0.98]] as const;

function fuselage(p: Parts) {
  p.add(loft([[6.2, -0.28, -0.18, -0.08, 0.05, 0.02, 0.02], [5, -0.62, -0.18, 0.22, 0.52, 0.2, 0.25], [3.4, -0.88, -0.15, 0.48, 0.86, 0.38, 0.45], [1.2, -1, -0.1, 0.95, 1.12, 0.46, 0.62], [-1.2, -0.96, 0, 1.05, 1.15, 0.5, 0.6], [-2.8, -0.6, 0.08, 0.9, 0.72, 0.3, 0.36], [-4, -0.15, 0.25, 0.72, 0.34, 0.14, 0.18], [-7.2, 0.18, 0.4, 0.64, 0.17, 0.07, 0.09]]), 'skin');
  p.add(loft([[0.6, 0.9, 1, 1.12, 0.3, 0.15, 0.3], [-0.3, 0.9, 1.25, 1.72, 0.5, 0.24, 0.5], [-1.3, 0.9, 1.2, 1.62, 0.44, 0.2, 0.5], [-3.6, 0.6, 0.72, 0.84, 0.16, 0.06, 0.2]]), 'skin', [0, 0, 0], [0, 0, 0], 0.3);
  for (const s of [-1, 1]) {
    p.add(loft([[0.9, 0.2, 0.55, 0.9, 0.34, 0.22, 0.22], [-0.4, 0.12, 0.6, 1.08, 0.46, 0.26, 0.28], [-2.3, 0.2, 0.58, 0.96, 0.38, 0.2, 0.24], [-4, 0.42, 0.52, 0.62, 0.3, 0.22, 0.22]]), 'skin', [0, 0, s * 0.82], [0, 0, 0], 0.72);
    p.box(0.08, 0.46, 0.42, 'dark', [0.93, 0.55, s * 0.82], undefined, 0.4).box(0.7, 0.07, 0.38, 'dark', [-4.05, 0.54, s * 0.82], undefined, 1).box(0.04, 0.05, 0.3, 'glow', [-4.42, 0.53, s * 0.82], undefined, 1);
    for (let i = 0; i < 5; i++) p.box(0.03, 0.025, 0.42, 'metal', [0.99, 0.37 + i * 0.09, s * 0.82]);
    for (let i = 0; i < 4; i++) p.box(0.05, 0.03, 0.4, 'dark', [-3.4 - i * 0.17, 0.62 - i * 0.005, s * 0.82], undefined, 0.9);
    // Wings
    p.add(plate([[0.9, 0], [-0.4, 2.3], [-1.25, 2.3], [-1.5, 0]], 0.14), 'skin', [0, -0.12, s * 0.75], [(s * Math.PI) / 2, 0, 0]);
    p.add(new THREE.ConeGeometry(0.11, 0.9, 4), 'skin', [-0.55, -0.12, s * 3.1], [0, 0, -Math.PI / 2]);
    p.add(new THREE.OctahedronGeometry(0.07), s < 0 ? 'red' : 'green', [-1.1, -0.02, s * 3.12]);
    // Stabilisers, slits, strips of light, sensors, steps, handholds and hatches
    p.add(plate([[0.45, 0], [-0.35, 1.6], [-0.95, 1.6], [-0.75, 0]], 0.08), 'skin', [-6.3, 0.42, s * 0.1], [s * (Math.PI / 2 - 0.32), 0, 0]);
    p.box(1.1, 0.035, 0.03, 'lens', [3.6, -0.14, s * 0.88], [0, s * 0.14, 0]).box(0.7, 0.035, 0.02, 'strip', [-3.2, 0.3, s * 0.56]).box(0.55, 0.2, 0.1, 'dark', [-3.4, 0.12, s * 0.52]);
    p.add(new THREE.OctahedronGeometry(0.09), 'lens', [2.6, -0.05, s]);
    for (let i = 0; i < 8; i++) p.box(0.07, 0.07, 0.02, 'brass', [-3.6 + (i % 4) * 0.13, 0.08 + (i >> 2) * 0.09, s * 0.58]);
    p.box(0.09, 0.5, 0.02, 'stripe', [0.93, 0.55, s * 1.05]).box(0.8, 0.025, 0.025, 'metal', [5.2, -0.2, s * 0.5]);
    for (const [x, z] of [[3.1, 0.7], [1.7, 0.92]] as const) {
      const h = z + 0.16;
      p.box(0.36, 0.04, 0.16, 'metal', [x, -0.47, s * (z + 0.05)]).box(0.3, 0.015, 0.02, 'trim', [x, -0.445, s * (z + 0.12)]);
      p.bar([x - 0.22, 0.02, s * (h - 0.14)], [x - 0.22, 0.02, s * h], 0.018, 'metal').bar([x + 0.22, 0.02, s * (h - 0.14)], [x + 0.22, 0.02, s * h], 0.018, 'metal').bar([x - 0.22, 0.02, s * h], [x + 0.22, 0.02, s * h], 0.022, 'metal');
    }
    p.within([-1.9, -0.3, s * 0.86], [s * 0.52, 0, 0], (q) => {
      q.box(0.62, 0.36, 0.035, 'skin', [0, 0, 0]).box(0.12, 0.03, 0.025, 'dark', [0.18, 0, s * 0.025]);
      for (const x of [-0.27, 0, 0.27]) for (const y of [-0.14, 0.14]) q.box(0.035, 0.035, 0.02, 'metal', [x, y, s * 0.025]);
    });
    // Headlights
    p.box(0.22, 0.12, 0.12, 'skin', [4.45, -0.66, s * 0.39]);
    p.tube(0.12, 0.08, 0.24, 'dark', [4.55, -0.74, s * 0.46], 18).tube(0.135, 0.125, 0.07, 'metal', [4.7, -0.74, s * 0.46], 18).tube(0.1, 0.1, 0.02, 'lamp', [4.74, -0.74, s * 0.46], 18);
  }
  // The fin round the tail rotor
  const hole = new THREE.Path().absarc(-7.55, 0.72, 0.64, 0, Math.PI * 2, true) as THREE.Path;
  p.add(plate([[-6.3, 0.2], [-7.3, -0.3], [-8.35, -0.05], [-8.45, 0.9], [-9.15, 2.35], [-8.3, 2.35], [-6.7, 1.35], [-6.1, 0.6]], 0.3, 0.05, hole), 'skin');
  p.add(new THREE.TorusGeometry(0.66, 0.06, 6, 32), 'dark', [-7.55, 0.72, 0]);
  for (let i = 0; i < 3; i++) p.box(0.06, 1.28, 0.03, 'skin', [-7.55, 0.72, -0.13], [0, 0, (i * Math.PI) / 3 + 0.25]);
  p.box(0.3, 0.07, 0.34, 'trim', [-8.72, 2.36, 0]).box(0.12, 0.5, 0.36, 'trim', [-5.6, 0.4, 0]).box(0.12, 0.45, 0.3, 'stripe', [-5.95, 0.4, 0]);
  for (const [x, y, h] of [[-3.2, 1.05, 0.5], [-4.8, 0.85, 0.35], [-2, 1.25, 0.3]] as const) p.box(0.14, h, 0.025, 'dark', [x, y, 0]);
  p.box(0.04, 0.45, 0.04, 'metal', [4.6, 0.42, 0], [0, 0, -0.7]);
  // The mast and the dome on top, which stand still while the rotor turns
  p.add(new THREE.CylinderGeometry(0.16, 0.22, 0.7, 8), 'metal', [-0.55, 1.95, 0], [0, 0, 0], 0.5).add(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 10), 'metal', [-0.55, 1.98, 0]);
  p.bar([-0.55, 2.55, 0], [-0.55, 2.8, 0], 0.07, 'dark').add(new THREE.CylinderGeometry(0.2, 0.36, 0.14, 8), 'skin', [-0.55, 2.86, 0]).add(new THREE.CylinderGeometry(0.08, 0.2, 0.1, 8), 'dark', [-0.55, 2.98, 0]);
  // The frame of the canopy, and two people with their screens
  for (const s of [-1, 1]) FRAME.slice(1).forEach(([x, c, t, w, tw], i) => {
    const [px, pc, pt, pw, ptw] = FRAME[i]!;
    p.bar([px, pt, s * ptw], [x, t, s * tw], 0.022, 'dark').bar([px, pc, s * pw], [x, c, s * w], 0.022, 'dark').bar([x, c, s * w], [x, t, s * tw], 0.022, 'dark').bar([x, t, 0], [x, t, s * tw], 0.022, 'dark');
  });
  for (const [x, y] of SEATS) {
    p.box(0.14, 0.5, 0.34, 'dark', [x - 0.25, y, 0]).box(0.24, 0.3, 0.32, 'rubber', [x, y - 0.04, 0], undefined, 0.6).add(new THREE.IcosahedronGeometry(0.14, 1), 'metal', [x, y + 0.24, 0], [0, 0, 0], 0.6);
    p.box(0.04, 0.06, 0.2, 'lens', [x + 0.13, y + 0.24, 0]).box(0.08, 0.2, 0.42, 'dark', [x + 0.4, y + 0.04, 0]);
    for (const z of [-0.1, 0.1]) p.box(0.01, 0.14, 0.16, 'screen', [x + 0.355, y + 0.05, z]);
  }
}

const canopy = () => loft(FRAME.map(([x, c, t, w, tw], i): Station => [x, [0.12, 0.38, 0.5, 0.55, 0.8, 0.85][i]!, c, t, w, tw, [0.3, 0.5, 0.54, 0.54, 0.52, 0.42][i]!]));

function hub(p: Parts) {
  p.add(new THREE.CylinderGeometry(0.34, 0.6, 0.24, 10), 'dark').add(new THREE.CylinderGeometry(0.12, 0.34, 0.18, 10), 'metal', [0, 0.2, 0]);
  for (let i = 0; i < 5; i++) p.within([0, 0, 0], [0, (i / 5) * Math.PI * 2, 0], (q) => q.box(0.2, 0.11, 0.5, 'metal', [0, 0, 0.66]).box(0.09, 0.15, 0.12, 'dark', [0, 0, 0.95]).bar([0.26, -0.36, 0.12], [0.14, -0.02, 0.55], 0.022, 'metal'));
}
const REACH = 6.2;
function blades(p: Parts) {
  for (let i = 0; i < 5; i++) p.within([0, 0, 0], [0, (i / 5) * Math.PI * 2, 0], (q) => {
    const g = new THREE.BoxGeometry(0.46, 0.035, 5.7, 1, 1, 14);
    const a = g.attributes.position!;
    for (let k = 0; k < a.count; k++) {
      const tip = Math.max(0, ((a.getZ(k) + 2.85) / 5.7 - 0.82) / 0.18);
      a.setXYZ(k, a.getX(k) * (1 - 0.3 * tip) - 0.2 * tip, a.getY(k), a.getZ(k) + 3.35);
    }
    q.add(g, 'blade').box(0.33, 0.045, 0.3, 'trim', [-0.2, 0, 6.05]);
  });
}
function fan(p: Parts) {
  for (let i = 0; i < 9; i++) p.within([0, 0, 0], [0, 0, (i / 9) * Math.PI * 2 + (i % 2) * 0.14], (q) => q.box(0.11, 0.52, 0.025, 'metal', [0, 0.33, 0], [0, 0.4, 0]));
  p.add(new THREE.CylinderGeometry(0.13, 0.13, 0.26, 8), 'dark', [0, 0, 0], [Math.PI / 2, 0, 0]);
}

interface Leg { at: P3; long: number; r: number; splay: number; side: number; slide: number }
const LEGS: Leg[] = [{ at: [1.2, -0.85, -0.7], long: 1.35, r: 0.36, splay: -0.3, side: -1, slide: 0 }, { at: [1.2, -0.85, 0.7], long: 1.35, r: 0.36, splay: 0.3, side: 1, slide: 0 }, { at: [-6.2, 0.12, 0], long: 2.42, r: 0.26, splay: 0, side: 0, slide: 1.1 }];
const alongLeg = ({ long, splay }: Leg) => (f: number): P3 => [0, -long * f, splay * f];
function upperLeg(p: Parts, l: Leg) {
  const at = alongLeg(l);
  p.bar(at(0), at(0.55), 0.095, 'dark').bar(at(0.5), at(0.56), 0.12, 'metal').bar([0.62, 0.02, 0], at(0.45), 0.035, 'metal').bar([0.34, 0.01, 0], at(0.25), 0.022, 'chrome');
}
function lowerLeg(p: Parts, l: Leg) {
  const at = alongLeg(l);
  const knee: P3 = [-0.27, -l.long * 0.74, l.splay * 0.74];
  const z = l.splay + l.side * 0.17;
  p.bar(at(0.45), at(1), 0.055, 'chrome').bar(at(0.91), at(1.02), 0.09, 'metal').bar(at(0.55), knee, 0.028, 'metal').bar(knee, at(0.92), 0.028, 'metal').bar(at(1), [0, -l.long, z], 0.05, 'metal');
  p.add(new THREE.TorusGeometry(l.r - 0.09, 0.09, 10, 24), 'rubber', [0, -l.long, z]);
  for (const [r, d, stuff] of [[l.r - 0.13, 0.13, 'metal'], [l.r * 0.3, 0.2, 'dark'], [0.05, 0.25, 'chrome']] as const) p.add(new THREE.CylinderGeometry(r, r, d, 16), stuff, [0, -l.long, z], [Math.PI / 2, 0, 0]);
}

/** The lowest point of its wheels, and how high the rotor turns. */
export const WHEELS = -2.56;
export const LENGTH = 6.2 + 9.15;
export const ROTOR = REACH * 2;
export const HEIGHT = 3.03 - WHEELS;

const heatColour = /* glsl */ `
  vec3 heatOf(float h) {
    vec3 c = mix(vec3(0.03, 0.0, 0.10), vec3(0.32, 0.02, 0.45), smoothstep(0.0, 0.3, h));
    c = mix(c, vec3(0.95, 0.22, 0.12), smoothstep(0.28, 0.6, h));
    c = mix(c, vec3(1.0, 0.75, 0.2), smoothstep(0.58, 0.82, h));
    return mix(c, vec3(1.0, 1.0, 0.9), smoothstep(0.85, 1.0, h));
  }`;

function softDot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const draw = c.getContext('2d')!;
  const r = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff');
  r.addColorStop(0.25, '#fff8');
  r.addColorStop(1, '#fff0');
  draw.fillStyle = r;
  draw.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function buildNightjar(shine: THREE.Texture) {
  const group = new THREE.Group();
  const junk: { dispose(): void }[] = [];
  const paint = { c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, belly: { value: new THREE.Color() }, uOwn: { value: 0 } };

  const skin = (extra: THREE.MeshStandardMaterialParameters = {}) => {
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, envMap: shine, envMapIntensity: 0.6, ...extra });
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, paint);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 made;\nvarying vec4 vMade;\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMade = made;\nvP = position;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vMade;\nvarying vec3 vP;\nuniform vec3 c1, c2, c3, belly;\nuniform float uOwn;')
        .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
          if (vMade.w > 0.5) {
            float n = sin(vP.x * 1.7 + 2.0 * sin(vP.z * 2.1 + vP.y * 1.7)) * sin(vP.y * 2.9 + vP.x * 0.8 + 1.0) + 0.5 * sin(vP.z * 3.1 - vP.x * 1.1);
            float soft = fwidth(n) + 0.004;
            vec3 pc = mix(c1, c2, smoothstep(0.35 - soft, 0.35 + soft, n));
            pc = mix(pc, c3, smoothstep(-0.4 + soft, -0.4 - soft, n));
            pc = mix(pc, belly, smoothstep(-0.54, -0.56, vP.y));
            // Panel lines, rivets and grime. They fade out from far away, where they would only shimmer.
            float fine = 1.0 - smoothstep(0.01, 0.05, length(fwidth(vP)));
            float px = abs(fract(vP.x / 0.9) - 0.5) * 0.9, py = abs(fract(vP.y / 0.42 + 0.3) - 0.5) * 0.42;
            float line = max(1.0 - smoothstep(0.006, 0.013, px), 1.0 - smoothstep(0.005, 0.011, py)) * fine;
            float rivet = (1.0 - step(0.012, abs(px - 0.05))) * step(fract((vP.y + vP.z) / 0.085), 0.22) * fine;
            float grain = fract(sin(dot(floor(vP * 38.0), vec3(12.9, 78.2, 37.7))) * 43758.5);
            float streak = 0.5 + 0.5 * sin(vP.x * 9.0 + 3.0 * sin(vP.z * 7.0)) * sin(vP.x * 3.7 + vP.y * 2.0);
            pc *= 1.0 + 0.16 * (grain - 0.5) * fine;
            pc *= 1.0 - 0.22 * streak * smoothstep(0.5, -0.8, vP.y);
            pc = mix(pc, pc * 0.35, line);
            pc = mix(pc, pc * 1.7 + 0.02, rivet);
            diffuseColor.rgb = pc;
          }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vMade.x;')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMade.y;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (vMade.z * 2.0 + uOwn);');
    };
    material.customProgramCacheKey = () => 'nightjar';
    junk.push(material);
    return material;
  };
  const real = skin();
  const turning = skin({ transparent: true });
  const glass = new THREE.MeshStandardMaterial({ color: 0x8a6a2a, roughness: 0.08, metalness: 1, envMap: shine, envMapIntensity: 1.2, transparent: true, opacity: 0.48, depthWrite: false, flatShading: true });
  const blue = new THREE.MeshBasicMaterial({ color: 0x0f4a78, transparent: true, opacity: 0.16, depthWrite: false, fog: false });
  const ink = new THREE.LineBasicMaterial({ color: 0x9fe0ff, transparent: true, opacity: 0.62, fog: false });
  const thermal = new THREE.ShaderMaterial({
    vertexShader: 'attribute float heat;\nvarying float vHeat;\nvarying vec3 vN;\nvarying vec3 vP;\nvoid main() { vHeat = heat; vP = position; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying float vHeat;\nvarying vec3 vN;\nvarying vec3 vP;\n${heatColour}\nvoid main() { float up = 0.5 + 0.5 * vN.y; gl_FragColor = vec4(heatOf(clamp(vHeat * (0.86 + 0.14 * vN.z) + 0.05 * up + 0.05 * abs(vN.z), 0.0, 1.0)), 1.0);\n#include <colorspace_fragment>\n}`,
  });
  junk.push(glass, blue, ink, thermal);

  const nodes: { solid: THREE.Mesh; lines: THREE.LineSegments; own: THREE.Material }[] = [];
  const node = (draw: (p: Parts) => void, into: THREE.Object3D, own: THREE.Material = real) => {
    const parts = new Parts();
    draw(parts);
    const { solid, lines } = parts.done();
    const made = { solid: new THREE.Mesh(solid, own), lines: new THREE.LineSegments(lines, ink), own };
    made.lines.visible = false;
    into.add(made.solid, made.lines);
    nodes.push(made);
    junk.push(solid, lines);
    return made;
  };
  const holder = (at: P3, into: THREE.Object3D = group) => {
    const g = new THREE.Group();
    g.position.set(...at);
    into.add(g);
    return g;
  };

  node(fuselage, group);
  const cover = node((p) => p.add(canopy(), 'dark', [0, 0, 0], [0, 0, 0], 0.25), group, glass);
  const rotor = holder([-0.55, 2.34, 0]);
  node(hub, rotor);
  const wing = node(blades, rotor, turning);
  const tail = holder([-7.55, 0.72, 0]);
  node(fan, tail);
  const eye = holder([5, -0.62, 0]);
  node((p) => p.add(new THREE.DodecahedronGeometry(0.34), 'dark').add(new THREE.OctahedronGeometry(0.15), 'lens', [0.27, 0, 0]), eye);
  const legs = LEGS.map((l) => {
    const upper = holder(l.at);
    const lower = holder([0, 0, 0], upper);
    node((p) => upperLeg(p, l), upper);
    node((p) => lowerLeg(p, l), lower);
    return { l, upper, lower };
  });
  const flaps = [-1, 1].map((s) => {
    const hinge = holder([0.45, -0.98, s * 0.9]);
    node((p) => p.box(1.7, 0.03, 0.4, 'skin', [0, 0, -s * 0.2]).box(1.5, 0.02, 0.03, 'trim', [0, -0.02, -s * 0.37]), hinge);
    return { hinge, s };
  });
  // The doors in its sides
  const doors = [-1, 1].map((s) => {
    const hinge = holder([0.1, -0.18, s * 1.14]);
    node((p) => {
      p.box(2.2, 0.62, 0.07, 'skin', [0, -0.31, 0]);
      for (let i = 0; i < 8; i++) p.add(plate([[-0.13, 0], [0.13, 0], [0, -0.13]], 0.06, 0.004), 'skin', [-0.96 + i * 0.27, -0.62, 0]);
      for (let i = 0; i < 9; i++) p.box(0.12, 0.08, 0.02, i % 2 ? 'dark' : 'trim', [-0.96 + i * 0.24, -0.5, -s * 0.045], [0, 0, 0.6]);
    }, hinge);
    return { hinge, s };
  });
  nodes.forEach(({ solid }) => (solid.castShadow = solid !== cover.solid));
  nodes.forEach(({ solid }) => (solid.receiveShadow = solid !== cover.solid));

  // The number on its side, and the blur of the turning blades
  const words = (text: string, w: number, h: number, x: number, y: number, z: number) => {
    const c = document.createElement('canvas');
    [c.width, c.height] = [512, 128];
    const draw = c.getContext('2d')!;
    draw.font = '700 84px "Hanken Grotesk Variable", system-ui, sans-serif';
    Object.assign(draw, { fillStyle: '#cfc9b6', textAlign: 'center', textBaseline: 'middle' });
    draw.fillText(text, 256, 68, 500);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.8, envMap: shine, envMapIntensity: 0.5, depthWrite: false }));
    sign.position.set(x, y, z);
    if (z < 0) sign.rotation.y = Math.PI;
    group.add(sign);
    junk.push(map, sign.geometry, sign.material);
    return sign;
  };
  const signs = [-1, 1].flatMap((s) => [words('NJ-07', 1.3, 0.33, -1.3, 0.6, s * 1.32), words('NIGHTJAR', 1.1, 0.27, -5.05, 0.44, s * 0.3)]);

  const smear = document.createElement('canvas');
  smear.width = smear.height = 256;
  {
    const draw = smear.getContext('2d')!;
    draw.translate(128, 128);
    for (let i = 0; i < 360; i += 2) {
      draw.strokeStyle = `rgba(190,200,210,${0.08 + 0.6 * Math.abs(Math.sin((i * Math.PI) / 72)) ** 6})`;
      draw.lineWidth = 3;
      draw.rotate(Math.PI / 90);
      draw.beginPath();
      draw.moveTo(18, 0);
      draw.lineTo(126, 0);
      draw.stroke();
    }
  }
  const smearMap = new THREE.CanvasTexture(smear);
  const disc = new THREE.Mesh(new THREE.RingGeometry(0.8, REACH + 0.1, 56).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: smearMap, color: 0x8f9aa5, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  disc.position.set(-0.55, 2.4, 0);
  group.add(disc);

  // Small lamps that shine for themselves
  const dot = softDot();
  const lamp = (colour: number, at: P3, size: number, on: (t: number) => boolean = () => true) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: colour, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
    sprite.position.set(...at);
    sprite.scale.setScalar(size);
    sprite.visible = false;
    group.add(sprite);
    junk.push(sprite.material);
    return { sprite, on };
  };
  const lamps = [
    lamp(0xff2030, [-1.1, -0.02, -3.14], 0.9), lamp(0x20ff70, [-1.1, -0.02, 3.14], 0.9),
    lamp(0xffffff, [-9.05, 2.46, 0], 1.6, (t) => t % 1.2 < 0.07 || (t % 1.2 > 0.18 && t % 1.2 < 0.25)),
    lamp(0xff2030, [-2.6, 1.12, 0], 1.2, (t) => t % 1 < 0.18), lamp(0xff2030, [-0.2, -1.08, 0], 1.2, (t) => (t + 0.5) % 1 < 0.18),
  ];
  junk.push(dot, smearMap, disc.geometry, disc.material);

  /* ---------- how it moves ---------- */

  const flat = [wing.solid, wing.lines].map((o) => ({ at: o.geometry.attributes.position as THREE.BufferAttribute, base: (o.geometry.attributes.position!.array as Float32Array).slice() }));
  let bent = 9;
  /** The blades hang down while they rest, and rise when they carry the weight. */
  const bend = (to: number) => {
    if (Math.abs(to - bent) < 0.01) return;
    bent = to;
    for (const { at, base } of flat) {
      for (let i = 0; i < at.count; i++) {
        const u = Math.max(0, Math.hypot(base[i * 3]!, base[i * 3 + 2]!) - 0.5) / 5.7;
        at.setY(i, base[i * 3 + 1]! + to * u * u);
      }
      at.needsUpdate = true;
    }
  };
  bend(-0.5);

  let view: View = 'render';
  const colours = [paint.c1, paint.c2, paint.c3, paint.belly];
  const wear = (i: number) => PAINTS[i]!.tones.forEach((c, k) => colours[k]!.value.set(c));
  wear(0);
  return {
    group, eye, lamps, nodes,
    /** Where the headlight sits, in its own measures. */
    nose: new THREE.Vector3(4.9, -0.74, 0),
    wear,
    show(next: View) {
      view = next;
      nodes.forEach(({ solid, lines, own }) => {
        solid.material = view === 'render' ? own : view === 'blueprint' ? blue : thermal;
        lines.visible = view === 'blueprint';
      });
      cover.solid.visible = view !== 'thermal';
      signs.forEach((s) => (s.visible = view === 'render'));
    },
    /** `power` is how fast the rotor turns, from 0 to 1, `gear` whether the wheels are out, and `lit` whether its lamps are on. */
    move(s: number, dt: number, { power, gear, lit }: { power: number; gear: number; lit: boolean }) {
      rotor.rotation.y += power * 15 * dt;
      tail.rotation.z += power * 24 * dt;
      disc.rotation.y -= power * 2.4 * dt;
      disc.material.opacity = view === 'render' ? power * power * 0.34 : 0;
      turning.opacity = 1 - 0.62 * power * power;
      bend(-0.5 + power * power * 0.95);
      lamps.forEach(({ sprite, on }) => (sprite.visible = lit && view === 'render' && on(s)));
      const open = clamp(gear * 3, 0, 1);
      const up = 1 - smoothstep(gear, 0.2, 1);
      flaps.forEach(({ hinge, s: side }) => (hinge.rotation.x = -side * open * 1.45));
      legs.forEach(({ l, upper, lower }) => {
        upper.visible = gear > 0.03;
        upper.rotation.z = -up * (l.side ? 1.83 : 1.4);
        upper.position.z = l.at[2] - up * (l.splay + l.side * 0.17);
        lower.position.y = up * l.slide;
      });
    },
    /** In the dark over the city it keeps a little light of its own, or it would be only a hole in the picture. */
    light(own: number, shining: number) {
      paint.uOwn.value = own;
      real.envMapIntensity = turning.envMapIntensity = shining;
      glass.envMapIntensity = shining * 2;
    },
    /** Hangs something on it. `make` gets the same tools the rest was built with. */
    carry<T>(make: (tools: { holder: typeof holder; node: (draw: (p: Parts) => void, into: THREE.Object3D) => unknown }) => T) {
      return make({ holder, node: (draw, into) => (node(draw, into).solid.castShadow = true) });
    },
    /** The doors in its sides, from 0 to 1. */
    bay: (open: number) => doors.forEach(({ hinge, s }) => (hinge.rotation.x = -s * open * 1.75)),
    dispose: () => junk.forEach((x) => x.dispose()),
  };
}
export type Nightjar = ReturnType<typeof buildNightjar>;
