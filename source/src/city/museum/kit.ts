import * as THREE from 'three';
import { Massing } from '../massing';
import type { FloorId } from './hall';

export type Spot = [x: number, y: number, z: number];

/** `ray` runs from the eyes of the visitor through the pointer. */
export interface Pointer { x: number; y: number; ray?: THREE.Ray }

/** What an exhibit is built with. It stands at its own 0, 0, 0 and faces +z, where people stand. */
export interface Kit {
  /** What never moves. */
  m: Massing;
  glow: Massing;
  pane: Massing;
  group: THREE.Group;
  /** Something that moves, around a point of its own. */
  part(at: Spot, build: (m: Massing, glow: Massing, pane: Massing) => void): THREE.Group;
  /** Something that shines as brightly as it is told to. */
  lamp(at: Spot, build: (m: Massing) => void, material?: Partial<THREE.MeshBasicMaterialParameters>): THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  /** A flat picture. */
  sheet(w: number, h: number, map: THREE.Texture | null, at: Spot, options?: Partial<THREE.MeshBasicMaterialParameters>): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  /** Where the pointer is on the screen, from -1 to 1. */
  pointer: Pointer;
  /** Lets the page breathe during long work. */
  rest(): Promise<void>;
}

/** Called for each picture while someone stands there. `on` goes from 0 to 1 once it is started, and `t` counts the seconds since then. */
export type Move = (on: number, t: number, s: number, step: number) => void;

export interface Piece {
  id: string;
  floor: FloorId;
  at: [x: number, z: number, turn: number];
  /** How far off people stand, how high their eyes are, and what they look at. `side` turns them a little round it. */
  view: { far: number; up: number; look: number; side?: number; shift?: number; /** On a phone: how far away, and how far along it to the right. */ tall?: { far?: number; part?: number } };
  /** The size of the box that answers to a click. */
  size: Spot;
  /** Where its name floats. */
  top: number;
  build(kit: Kit): Move | void | Promise<Move | void>;
}

export const STONE = '#d9d0bf';
export const STEEL = '#3b4147';
export const BRASS = '#b48a48';
export const OAK = '#a9794a';
export const TEAK = '#6e4527';
export const BLACK = '#1d1f21';

/** The round spot of the torch on the screen: x, y, its size, and 1 while it is on. Pictures shine by themselves, so they need to be told. */
export const beam = { value: new THREE.Vector4(0, 0, 1, 0) };
export const BEAM = 'gl_FragColor.rgb *= mix(1.0, 0.06 + 0.94 * smoothstep(beam.z, beam.z * 0.3, distance(gl_FragCoord.xy, beam.xy)), beam.w);';
export function darkens<T extends THREE.Material>(material: T): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.beam = beam;
    shader.fragmentShader = `uniform vec4 beam;\n${shader.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${BEAM}`)}`;
  };
  return material;
}

/** A stone stand with a dark top. */
export function plinth(m: Massing, w: number, h: number, d: number, shade = STONE) {
  return m.box(w, 0.1, d, 0, 0, 0, STEEL).box(w - 0.08, h - 0.14, d - 0.08, 0, 0.1, 0, shade).box(w, 0.05, d, 0, h - 0.05, 0, STEEL);
}

/** A picture drawn by hand, which can be drawn again. */
export function board(w: number, h: number, draw: (c: CanvasRenderingContext2D, n: number) => void) {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [w, h];
  const c = canvas.getContext('2d')!;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  draw(c, 0);
  return { map, draw(n: number) { draw(c, n); map.needsUpdate = true; } };
}
export const FONT = "'Hanken Grotesk Variable', system-ui, sans-serif";

/** A toothed wheel, flat against the viewer, with spokes. */
export function gear(r: number, teeth: number, thick: number, spokes = 4) {
  const shape = new THREE.Shape();
  const deep = Math.min(0.026, (r * 2.4) / teeth + 0.006);
  for (let i = 0; i < teeth; i++) for (const [k, out] of [[0, 0], [0.3, 1], [0.55, 1], [0.85, 0]] as const) {
    const a = ((i + k) / teeth) * Math.PI * 2;
    const l = r - deep / 2 + out * deep;
    if (i || k) shape.lineTo(Math.cos(a) * l, Math.sin(a) * l);
    else shape.moveTo(l, 0);
  }
  if (r > 0.08) for (let i = 0; i < spokes; i++) {
    const [a, b] = [((i + 0.13) / spokes) * Math.PI * 2, ((i + 0.87) / spokes) * Math.PI * 2];
    const hole = new THREE.Path();
    hole.absarc(0, 0, r * 0.76, a, b, false);
    hole.absarc(0, 0, r * 0.26, b - 0.1, a + 0.1, true);
    shape.holes.push(hole);
  }
  return new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -thick / 2);
}

/** A bar that gets thinner along a bent line, such as a horn. */
export function horn(m: Massing, points: Spot[], from: number, to: number, shade: string, steps = 14, sides = 14) {
  const line = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const g = new THREE.TubeGeometry(line, steps, 1, sides);
  const p = g.attributes.position!;
  const at = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const t = Math.floor(i / (sides + 1)) / steps;
    line.getPointAt(t, at);
    v.fromBufferAttribute(p, i).sub(at).multiplyScalar(from + (to - from) * t).add(at);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return m.mesh(g, 0, 0, 0, shade);
}

/** A ball with land and sea on it. */
export function world(r: number, seed = 1, land = '#6f8f55', sea = '#2f6f94', high = '#b29a6b') {
  const g = new THREE.IcosahedronGeometry(r, 5);
  const p = g.attributes.position!;
  const colours = new Float32Array(p.count * 3);
  const v = new THREE.Vector3();
  const [a, b, c, out] = [new THREE.Color(land), new THREE.Color(sea), new THREE.Color(high), new THREE.Color()];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const n = Math.sin(v.x * 3.1 + seed) * Math.cos(v.y * 2.7 - seed * 2) + 0.6 * Math.sin(v.z * 4.3 + v.x * 2 + seed) + 0.3 * Math.sin(v.y * 9 + v.z * 7) + 0.2 * Math.cos(v.x * 15 + v.y * 11);
    out.copy(n > 0.95 ? c : n > 0.32 ? a : b);
    if (Math.abs(v.y) > 0.93) out.set('#e8eef0');
    if (n > 0.32) v.multiplyScalar(1.012);
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
    colours.set([out.r, out.g, out.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  g.computeVertexNormals();
  return g;
}

export const ease = (x: number) => { const n = Math.min(1, Math.max(0, x)); return n * n * (3 - 2 * n); };
