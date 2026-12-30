import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIGHT, Massing, type Point, type Shade } from './massing';
import type { Finish } from './surfaces';

/*
 * The rocket under the clock tower: an orbiter with wings on the back of a large tank, with a booster on
 * each side, the way the Space Shuttle flew. Every stage is a piece of its own, so it can fall away.
 * Up is y, the orbiter's back looks towards z, and the boosters stand at both ends of x.
 */

const WHITE = '#eceef0';
const TILE = '#23252c';
const GREY = '#9aa1ad';
const DARK = '#2c303a';
const STEEL = '#8a8f9b';
const RUST = '#a4512b';
const TAN = '#bd7b45';
const YELLOW = '#d8a73a';
const FRAME = '#a89c86';
const RED = '#c9382c';

export const rocketFinish: Finish = { bevel: 0.02, colours: { [WHITE]: 'gloss', [TILE]: 'paint', [GREY]: 'metal', [DARK]: 'metal', [STEEL]: 'metal', [RUST]: 'paint', [TAN]: 'paint', [YELLOW]: 'paint', [FRAME]: 'metal', [RED]: 'gloss' } };

const { clamp, degToRad, lerp } = THREE.MathUtils;
/** Where the parts are in the stack. */
export const TANK = { r: 1.15, foot: 2, top: 13.65 };
export const BOOSTER = { x: 1.68, r: 0.48, top: 10.7 };
export const ORBITER = { y: 2.35, z: 1.42, long: 9 };

/* ---------- the orbiter ---------- */

/** Its body, cut in slices from the engines (0) to the nose (9): half as wide, belly, back. */
const SLICES = [[0, 0.68, 0.02, 1.2], [0.4, 0.69, 0, 1.26], [2, 0.66, 0, 1.24], [6, 0.66, 0, 1.24], [6.7, 0.67, 0.01, 1.32], [7.25, 0.64, 0.03, 1.3], [7.75, 0.57, 0.07, 1.08], [8.15, 0.47, 0.13, 0.88], [8.5, 0.34, 0.2, 0.74], [8.78, 0.2, 0.28, 0.62], [8.95, 0.09, 0.36, 0.53], [9, 0.015, 0.43, 0.46]] as const;

function slice(y: number) {
  let i = 0;
  while (i < SLICES.length - 2 && y > SLICES[i + 1]![0]) i++;
  const at = (k: number) => SLICES[clamp(k, 0, SLICES.length - 1)]!;
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const t = clamp((y - b[0]) / (c[0] - b[0]), 0, 1);
  // Smooth through the slices, without swinging past them
  const mix = (n: 1 | 2 | 3) => {
    const [m1, m2] = [((c[n] - a[n]) / Math.max(0.01, c[0] - a[0])) * (c[0] - b[0]), ((d[n] - b[n]) / Math.max(0.01, d[0] - b[0])) * (c[0] - b[0])];
    const [t2, t3] = [t * t, t * t * t];
    return clamp((2 * t3 - 3 * t2 + 1) * b[n] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * c[n] + (t3 - t2) * m2, Math.min(b[n], c[n]), Math.max(b[n], c[n]));
  };
  return [mix(1), mix(2), mix(3)] as const;
}

/** A spot on its skin: how far along, and the angle round it. 90 degrees is the middle of the back. */
function skin(y: number, angle: number, out = 0): Point {
  const [w, belly, back] = slice(y);
  const [c, s] = [Math.cos(degToRad(angle)), Math.sin(degToRad(angle))];
  const mid = lerp(belly, back, 0.42);
  const bend = (v: number, power: number) => Math.sign(v) * Math.abs(v) ** power;
  return [bend(c, 0.72) * (w + out), y, mid + bend(s, s > 0 ? 0.86 : 0.4) * ((s > 0 ? back - mid : mid - belly) + out)];
}

/** Triangles in one smooth skin, where each may have a colour of its own. */
function painted(positions: number[], colourAt: (x: number, y: number, z: number) => string) {
  const raw = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const smooth = mergeVertices(raw, 1e-4);
  smooth.computeVertexNormals();
  const g = smooth.toNonIndexed();
  const p = g.attributes.position!;
  const colours = new Float32Array(p.count * 3);
  const tone = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) {
    const mid = (get: (k: number) => number) => (get(i) + get(i + 1) + get(i + 2)) / 3;
    tone.set(colourAt(mid((k) => p.getX(k)), mid((k) => p.getY(k)), mid((k) => p.getZ(k))));
    for (let k = 0; k < 3; k++) tone.toArray(colours, (i + k) * 3);
  }
  return g.setAttribute('color', new THREE.BufferAttribute(colours, 3));
}

/** Part of the skin, lifted a little: a window, a seam or a door. */
function patch(m: Massing, y: readonly [number, number], angle: readonly [number, number], shade: Shade, out = 0.012, glass = false) {
  const [rows, across] = [Math.max(1, Math.round((y[1] - y[0]) / 0.3)), Math.max(1, Math.round(Math.abs(angle[1] - angle[0]) / 12))];
  const at: number[] = [];
  const spot = (r: number, a: number) => skin(lerp(y[0], y[1], r / rows), lerp(angle[0], angle[1], a / across), out);
  for (let r = 0; r < rows; r++)
    for (let a = 0; a < across; a++) {
      const [p, q, s, t] = [spot(r, a), spot(r + 1, a), spot(r + 1, a + 1), spot(r, a + 1)];
      at.push(...p, ...q, ...s, ...p, ...s, ...t);
    }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.computeVertexNormals();
  m.mesh(g, 0, 0, 0, shade, glass);
}

const WING: [number, number][] = [[0.5, 5.7], [0.72, 5.3], [1.12, 3.75], [2.55, 1.5], [2.62, 1.3], [2.62, 0.62], [0.5, 0.4]];
function wing(m: Massing, side: 1 | -1) {
  const flat = (grow: number, thick: number) => {
    const shape = new THREE.Shape(WING.map(([x, y], i) => new THREE.Vector2((x + (i > 0 && i < 6 ? grow : 0)) * side, y + (i < 5 ? grow : -grow * 0.3))));
    const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false });
    return g;
  };
  m.mesh(flat(0, 0.1), 0, 0, 0.1, WHITE);
  // The dark tiles underneath show along the front edge
  m.mesh(flat(0.075, 0.09), 0, 0, 0.015, TILE);
  // The flaps at the back, with the gaps round them
  m.box(1.9, 0.022, 0.012, side * 1.62, 0.95, 0.202, TILE);
  for (const x of [0.76, 1.62, 2.55]) m.box(0.02, 0.4, 0.012, side * x, 0.56, 0.202, TILE);
  for (const [x, y] of [[1.0, 2.1], [1.55, 1.75]] as const) m.box(0.7, 0.012, 0.008, side * x, y, 0.201, GREY);
}

export function orbiterShape(m: Massing) {
  const [long, around] = LIGHT ? [36, 28] : [54, 40];
  const at: number[] = [];
  const spot = (j: number, i: number) => skin(9 * (1 - (1 - j / long) ** 1.35), (i / around) * 360);
  for (let j = 0; j < long; j++)
    for (let i = 0; i < around; i++) {
      const [a, b, c, d] = [spot(j, i), spot(j + 1, i), spot(j + 1, i + 1), spot(j, i + 1)];
      at.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  // White above, dark tiles below and round the nose
  m.mesh(painted(at, (_x, y, z) => (z < 0.2 + Math.max(0, y - 7.6) * 0.26 || y > 8.62 ? TILE : WHITE)), 0, 0, 0, WHITE);
  // The wall behind the engines
  m.box(1.24, 0.06, 1.1, 0, -0.01, 0.62, TILE);
  wing(m, 1);
  wing(m, -1);

  // Six windows in front and two on top, as in the real one
  for (const [a, b] of [[48, 61], [63, 75.5], [77.5, 89], [91, 102.5], [104.5, 117], [119, 132]] as const) {
    patch(m, [7.32, 7.74], [a - 1.3, b + 1.3], TILE, 0.01);
    patch(m, [7.37, 7.69], [a, b], 1, 0.018, true);
  }
  for (const [a, b] of [[76, 87], [93, 104]] as const) patch(m, [6.78, 7.02], [a, b], TILE, 0.012);
  // The hatch, and the small jets on the nose
  patch(m, [6.55, 6.95], [150, 172], GREY, 0.008);
  patch(m, [6.6, 6.9], [153, 169], WHITE, 0.014);
  for (const y of [8.18, 8.34]) for (const a of [62, 78, 102, 118]) patch(m, [y, y + 0.09], [a - 4, a + 4], TILE, 0.01);
  // The two long doors over the hold
  patch(m, [1.9, 6.35], [89.2, 90.8], GREY, 0.012);
  for (const a of [22, 158]) patch(m, [1.9, 6.35], [a - 0.9, a + 0.9], GREY, 0.012);
  for (const y of [1.9, 2.8, 3.7, 4.6, 5.5, 6.35]) patch(m, [y, y + 0.022], [22, 158], GREY, 0.012);

  // The tail, with its dark edge and the split rudder
  m.board([[1.16, 2.7], [1.4, 2.35], [2.95, 0.72], [3.05, 0.55], [3.02, -0.1], [2.85, -0.14], [1.2, 0.5]], 0.13, 0, WHITE);
  m.tube([[0, 2.72, 1.18], [0, 2.33, 1.44], [0, 0.7, 2.98]], 0.075, TILE, 14);
  m.rod([0, 0.98, 1.5], [0, 0.18, 2.94], 0.072, TILE, 0.072, 4);
  // The pods beside it, and three large engines
  for (const x of [-0.42, 0.42]) {
    m.mesh(new THREE.SphereGeometry(1, 22, 16).scale(0.31, 1.0, 0.34), x, 0.72, 1.1, WHITE);
    m.turned([[0.07, 0.24], [0.15, -0.02], [0.13, -0.02], [0.05, 0.24]], x, -0.2, 1.16, DARK, 16);
  }
  for (const [x, z] of ENGINES) {
    m.turned([[0.12, 0.3], [0.17, 0.12], [0.25, -0.12], [0.31, -0.42], [0.285, -0.42], [0.2, -0.1], [0.08, 0.1], [0, 0.1]], x, -0.12, z, DARK, 24);
    for (const [y, r] of [[-0.36, 0.312], [-0.24, 0.285], [-0.12, 0.257]] as const) m.mesh(new THREE.TorusGeometry(r, 0.012, 5, 24).rotateX(Math.PI / 2), x, y - 0.1, z, STEEL);
  }
  m.tilted(1.0, 0.5, 0.07, 0, -0.25, 0.1, 0.12, TILE);
}
export const ENGINES = [[0, 0.92], [-0.33, 0.42], [0.33, 0.42]] as const;

/* ---------- the tank and the boosters ---------- */

export function tankShape(m: Massing) {
  const { r } = TANK;
  m.turned([[0, 2], [0.45, 2.06], [0.82, 2.24], [1.04, 2.5], [r, 2.85], [r, 8.5]], 0, 0, 0, RUST, 44);
  m.turned([[r, 8.5], [r + 0.02, 8.52], [r + 0.02, 9.9], [r, 9.92]], 0, 0, 0, TAN, 44);
  m.turned([[r, 9.92], [r - 0.01, 10.4], [1.08, 11.05], [0.93, 11.8], [0.7, 12.5], [0.43, 13.1], [0.2, 13.45], [0.09, 13.6], [0, 13.62]], 0, 0, 0, RUST, 44);
  m.cylinder(0.02, 0.05, 0.42, 0, 13.55, 0, STEEL, 8);
  // Ribs round the part between its two halves
  for (let i = 0; i < 44; i++) m.at(0, 0, 0, (i * 360) / 44, (p) => p.box(0.05, 1.24, 0.04, 0, 8.6, r + 0.02, TAN));
  for (const y of [3.0, 4.35, 5.7, 7.05, 8.5, 9.9]) m.mesh(new THREE.TorusGeometry(r + 0.012, 0.02, 5, 48).rotateX(Math.PI / 2), 0, y, 0, y > 8 ? TAN : RUST);
  // The thick pipe down its side, and the tray with cables
  for (const side of [1]) m.tube([[side * 0.5, 9.7, 1.1], [side * 0.62, 9.3, 1.16], [side * 0.62, 6, 1.16], [side * 0.62, 3.4, 1.16], [side * 0.5, 2.7, 1.24]], 0.085, TAN, 26);
  for (let y = 3.6; y < 9.3; y += 0.7) m.box(0.26, 0.07, 0.12, 0.62, y, 1.12, YELLOW);
  m.at(0, 0, 0, -38, (p) => p.box(0.1, 6.9, 0.07, 0, 2.95, r + 0.01, TAN));
  m.tube([[0.18, 9.9, 1.12], [0.17, 11.05, 1.07], [0.14, 12.5, 0.7], [0.05, 13.45, 0.2]], 0.03, YELLOW, 20);
  // What holds the orbiter
  for (const x of [-0.42, 0.42]) m.rod([x, 3.4, 1.0], [x * 1.2, 3.55, 1.5], 0.05, DARK).rod([x, 8.75, 1.05], [0, 9.05, 1.46], 0.045, DARK);
}

export function boosterShape(m: Massing, side: 1 | -1) {
  const { r } = BOOSTER;
  m.turned([[0.62, 0.1], [0.72, 0.12], [0.71, 0.24], [0.52, 1.0], [r, 1.12], [r, 9.2], [r + 0.02, 9.22], [r + 0.02, 9.5], [r, 9.52], [0.38, 9.95], [0.2, 10.42], [0.09, 10.64], [0, 10.7]], 0, 0, 0, WHITE, 32);
  m.turned([[0.26, 0.3], [0.44, -0.16], [0.4, -0.16], [0.18, 0.3]], 0, 0, 0, DARK, 24);
  for (const y of [1.12, 2.55, 4.15, 5.8, 7.45, 8.95]) m.mesh(new THREE.TorusGeometry(r + 0.006, 0.028, 5, 36).rotateX(Math.PI / 2), 0, y, 0, y === 8.95 || y === 1.12 ? DARK : GREY);
  for (const y of [0.42, 0.62, 0.82]) m.mesh(new THREE.TorusGeometry(lerp(0.67, 0.55, (y - 0.42) / 0.4), 0.02, 5, 32).rotateX(Math.PI / 2), 0, y, 0, STEEL);
  // The cable tray, the parachute's cover, and four small rockets that push it away
  m.at(0, 0, 0, side * 118, (p) => p.box(0.09, 8.2, 0.05, 0, 1.1, r, WHITE));
  m.at(0, 0, 0, side * 25, (p) => p.box(0.22, 0.26, 0.02, 0, 9.24, r + 0.012, STEEL));
  for (const [a, y] of [[10, 9.75], [32, 9.75], [10, 9.92], [32, 9.92]] as const) m.at(0, 0, 0, side * a, (p) => p.cylinder(0.03, 0.03, 0.08, 0, y - 0.06, 0.4 - (y - 9.75) * 0.35, DARK, 8));
  // To the tank
  for (const [y, z] of [[2.45, 0.22], [2.45, -0.22], [9.35, 0]] as const) m.rod([-side * (r - 0.05), y, z * 0.6], [-side * (BOOSTER.x - TANK.r + 0.1), y + 0.05, z], 0.045, DARK);
}

/* ---------- the tower beside it ---------- */

const T = { x: -3.45, w: 0.62, high: 14.2, step: 1.42 };
export function towerShape(m: Massing) {
  // The table everything stands on, with a dark pit under each booster
  m.box(5.5, 0.32, 2.9, 0.1, -0.2, 0.35, GREY).box(5.6, 0.06, 3.0, 0.1, 0.06, 0.35, DARK);
  for (const x of [-1, 1]) m.box(1.75, 0.03, 1.9, x * BOOSTER.x, 0.115, 0.3, '#101218');
  for (let i = 0; i < 9; i++) m.box(0.34, 0.034, 0.12, -2.4 + i * 0.62, 0.1, 1.78, i % 2 ? DARK : YELLOW);
  const { x, w, high, step } = T;
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(0.11, high, 0.11, x + a * w, 0, b * w, FRAME);
  const levels = Math.round(high / step);
  for (let i = 0; i <= levels; i++) {
    const y = i * step;
    for (const s of [-1, 1]) m.box(w * 2, 0.08, 0.08, x, y - 0.08, s * w, FRAME).box(0.08, 0.08, w * 2, x + s * w, y - 0.08, 0, FRAME);
    if (i < 1) continue;
    m.box(1.62, 0.04, 1.62, x, y, 0, DARK);
    // Rails and a lamp on every floor
    for (const s of [-1, 1]) m.rod([x - 0.8, y + 0.32, s * 0.8], [x + 0.8, y + 0.32, s * 0.8], 0.014, FRAME, 0.014, 4).rod([x + s * 0.8, y + 0.32, -0.8], [x + s * 0.8, y + 0.32, 0.8], 0.014, FRAME, 0.014, 4);
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.rod([x + a * 0.8, y, b * 0.8], [x + a * 0.8, y + 0.32, b * 0.8], 0.014, FRAME, 0.014, 4);
    if (!(i % 2)) m.mesh(new THREE.BoxGeometry(0.2, 0.07, 0.05), x + 0.35, y - 0.16, w + 0.09, 1, true);
  }
  for (let i = 0; i < levels; i++) {
    const [a, b] = [i * step, (i + 1) * step - 0.08];
    const turn = i % 2 ? 1 : -1;
    for (const s of [-1, 1]) m.rod([x - w * turn, a, s * w], [x + w * turn, b, s * w], 0.032, FRAME, 0.032, 5).rod([x + s * w, a, -w * turn], [x + s * w, b, w * turn], 0.032, FRAME, 0.032, 5);
    // Stairs inside, one flight for each floor
    m.tilted(0.34, 0.035, 1.8, x - 0.25 * turn, a + step / 2, 0, -0.82 * turn, GREY);
  }
  m.box(0.42, high - 1, 0.42, x - 0.1, 0, -0.1, GREY);
  // The room on top, the crane, and a white mast against lightning
  m.box(1.2, 0.62, 1.2, x, high + 0.02, 0, GREY).box(1.32, 0.06, 1.32, x, high + 0.64, 0, DARK);
  m.rod([x, high + 0.9, 0], [x + 2.2, high + 1.05, 0.5], 0.05, YELLOW, 0.035, 6).rod([x, high + 1.45, 0], [x + 2.2, high + 1.05, 0.5], 0.014, DARK, 0.014, 4).rod([x + 2.1, high + 1.03, 0.48], [x + 2.1, high + 0.35, 0.48], 0.01, DARK, 0.01, 4);
  m.cylinder(0.12, 0.14, 2.9, x, high + 0.66, 0, WHITE, 14).cylinder(0.015, 0.02, 0.7, x, high + 3.5, 0, DARK, 6);
  m.mesh(new THREE.SphereGeometry(0.075, 10, 8), x + 0.6, high + 0.8, 0.6, 1, true);
}
export const ARMS = { walk: { at: [T.x + 0.7, 8.95, 0.55], long: 2.35, turn: 0.42 }, cap: { at: [T.x + 0.7, 13.62, -0.35], long: 2.6, turn: 0.12 } } as const;
/** The bridge to the hatch, with its white room at the end. It points along x. */
export function walkShape(m: Massing) {
  const { long } = ARMS.walk;
  m.box(long, 0.05, 0.42, long / 2, 0, 0, DARK);
  for (const s of [-1, 1]) {
    m.rod([0, 0.42, s * 0.2], [long, 0.42, s * 0.2], 0.022, FRAME, 0.022, 5).rod([0, 0.02, s * 0.2], [long, 0.02, s * 0.2], 0.022, FRAME, 0.022, 5);
    for (let i = 0; i < 5; i++) m.rod([(i * long) / 5, i % 2 ? 0.42 : 0.02, s * 0.2], [((i + 1) * long) / 5, i % 2 ? 0.02 : 0.42, s * 0.2], 0.016, FRAME, 0.016, 4);
  }
  m.box(0.5, 0.55, 0.55, long - 0.1, 0, 0, WHITE).mesh(new THREE.BoxGeometry(0.2, 0.16, 0.02), long - 0.1, 0.33, 0.285, 1, true);
}
/** The hood that sits on the tip of the tank while it is being filled. */
export function capShape(m: Massing) {
  const { long } = ARMS.cap;
  for (const s of [-1, 1]) m.rod([0, 0.05, s * 0.14], [long, 0.28, s * 0.06], 0.028, FRAME, 0.028, 5);
  for (let i = 0; i < 5; i++) m.rod([(i * long) / 5, 0.07, i % 2 ? 0.13 : -0.13], [((i + 1) * long) / 5, 0.24, i % 2 ? -0.09 : 0.09], 0.016, FRAME, 0.016, 4);
  m.turned([[0.36, 0], [0.34, 0.12], [0.2, 0.26], [0.05, 0.31], [0, 0.31]], long, 0, 0.0, WHITE, 20);
}

/* ---------- put together ---------- */

/** The mission's name, painted from the top of a booster down. */
function lettering(text: string) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [1024, 96];
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const paint = () => {
    const draw = c.getContext('2d')!;
    draw.clearRect(0, 0, 1024, 96);
    draw.fillStyle = '#1d2027';
    draw.textBaseline = 'middle';
    draw.textAlign = 'center';
    draw.letterSpacing = '10px';
    draw.font = '700 74px "Hanken Grotesk Variable", system-ui, sans-serif';
    draw.fillText(text.toUpperCase(), 512, 52, 1000);
    map.needsUpdate = true;
  };
  paint();
  void document.fonts.load('700 74px "Hanken Grotesk Variable"').then(paint, () => null);
  return map;
}

export function buildRocket(paint: THREE.Material, pane: THREE.Material, name = '') {
  const made = (draw: (m: Massing) => void) => {
    const m = new Massing(rocketFinish);
    draw(m);
    return m.build(paint, pane);
  };
  const [orbiter, tank, left, right] = [made(orbiterShape), made(tankShape), made((m) => boosterShape(m, -1)), made((m) => boosterShape(m, 1))];
  orbiter.position.set(0, ORBITER.y, ORBITER.z);
  left.position.x = -BOOSTER.x;
  right.position.x = BOOSTER.x;
  let map: THREE.CanvasTexture | null = null;
  if (name) {
    map = lettering(name);
    // A strip of the booster's round side
    const wide = 1.35;
    const strip = new THREE.CylinderGeometry(BOOSTER.r + 0.012, BOOSTER.r + 0.012, 4.7, 14, 1, true, -wide / 2, wide);
    const [p, uv] = [strip.attributes.position!, strip.attributes.uv!];
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getY(i) / 4.7 + 0.5, 1 - uv.getX(i));
    const ink = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const [b, turn] of [[left, 0.2], [right, 0.55]] as const) {
      const words = new THREE.Mesh(strip, ink);
      words.position.y = 6.75;
      words.rotation.y = turn;
      b.add(words);
    }
  }
  const group = new THREE.Group();
  group.add(orbiter, tank, left, right);
  return { group, orbiter, tank, left, right, made, dispose: () => map?.dispose() };
}
export type Rocket = ReturnType<typeof buildRocket>;

/** The orbiter's hold with its doors open, for when it is in space. */
export function bayShape(m: Massing) {
  patch(m, [1.95, 6.3], [28, 152], TILE, 0.02);
  for (const y of [1.95, 2.8, 3.7, 4.6, 5.5, 6.25]) patch(m, [y, y + 0.05], [30, 150], STEEL, 0.035);
  // A cradle at each end
  for (const y of [2.55, 5.55]) for (const x of [-0.34, 0.34]) m.box(0.12, 0.16, 0.16, x, y, 1.2, YELLOW);
}

/** Where a door hangs, and how far it swings. */
export const DOOR = { side: (side: number) => new THREE.Vector3(...skin(4, side > 0 ? 22 : 158)).setY(0), swing: 2.35 };

/** One door of the hold, shut. Its hinge is where x and z are 0. */
export function doorShape(m: Massing, side: number) {
  const [a, b] = side > 0 ? [22, 90] : [158, 90];
  const [rows, across] = [6, 9];
  const hinge = DOOR.side(side);
  const spot = (r: number, k: number, out: number) => {
    const p = new THREE.Vector3(...skin(lerp(1.95, 6.3, r / rows), lerp(a, b, k / across)));
    // A little outside the skin, and thick enough to be seen from the edge
    return p.addScaledVector(new THREE.Vector3(p.x, 0, p.z - 0.6).normalize(), out).sub(hinge);
  };
  const at: number[] = [];
  const quad = (p: THREE.Vector3, q: THREE.Vector3, s: THREE.Vector3, t: THREE.Vector3, turn: boolean) => (turn ? [p, s, q, p, t, s] : [p, q, s, p, s, t]).forEach((v) => at.push(v.x, v.y, v.z));
  for (let r = 0; r < rows; r++)
    for (let k = 0; k < across; k++) {
      quad(spot(r, k, 0.075), spot(r + 1, k, 0.075), spot(r + 1, k + 1, 0.075), spot(r, k + 1, 0.075), side < 0);
      quad(spot(r, k, 0.045), spot(r + 1, k, 0.045), spot(r + 1, k + 1, 0.045), spot(r, k + 1, 0.045), side > 0);
    }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.computeVertexNormals();
  m.mesh(g, 0, 0, 0, '#dfe5ea');
}
