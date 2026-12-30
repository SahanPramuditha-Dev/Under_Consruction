import * as THREE from 'three';
import { IDEAS, LETTER } from '../../lair';
import { massingFor } from '../buildings';
import { COAST, RAIL, RING, STREETS } from '../land';
import { LIGHT, Massing } from '../massing';
import { buildRocket, towerShape } from '../rocket';
import { MISSION } from '../../mission';
import { addLift, inLiftDoor, RACK, rackAt } from '../blackbird/lift';
import { buildDroneDesk, deskShape } from './dronedesk';
import { finished, type Finish } from '../surfaces';
import { plates } from '../plates';
import type { Place } from '../types';
import { letterPicture, notePicture, plate, Screens } from './pictures';

/*
 * The room under the city: a round bunker cut into the rock. Angles are in degrees round the table in the
 * middle: 0 is the wall of screens, positive numbers go to the right, and the ladder is behind you at 180.
 */

const { clamp, degToRad, lerp } = THREE.MathUtils;
const WALL = 6.6;
export const SHAFT = { z: 4.9, r: 0.95, top: 15 };

const IRON = '#343a48';
const PALE = '#5d6679';
const INK = '#171a24';
const WOOD = '#6f4a2f';
const BENCH = '#8a5f3b';
const BRASS = '#c4913f';
const CLOTH = '#4a3f6b';
const RUBBER = '#1d1f29';
const WHITE = '#c9ced8';
const YELLOW = '#d8a73a';
const RED = '#b03328';
const PAPER = '#efe6cf';

const finish: Finish = {
  bevel: 0.018,
  colours: { [IRON]: 'metal', [PALE]: 'metal', [INK]: 'paint', [WOOD]: 'wood', [BENCH]: 'wood', [BRASS]: 'metal', [CLOTH]: 'fabric', [RUBBER]: 'paint', [WHITE]: 'gloss', [YELLOW]: 'paint', [RED]: 'gloss', [PAPER]: 'plaster' },
};

export type ThingId = 'drone' | 'lift' | 'terminal' | 'ideas' | 'bench' | 'letter' | 'button' | 'map';
interface Spot {
  id: ThingId;
  name: string;
  /** Where its name stands, and where the camera goes to look at it. */
  label: THREE.Vector3;
  eye: THREE.Vector3;
  look: THREE.Vector3;
  angle: number;
}

/** The parts that come on one after another. */
export const LAMPS = ['floor', 'ribs0', 'ribs1', 'ribs2', 'ribs3', 'map', 'screens', 'bench', 'letter', 'button'] as const;
export type Lamp = (typeof LAMPS)[number];

/** A spot on the way round: an angle, how far from the middle, and how high. */
export const round = (angle: number, r: number, y: number) => new THREE.Vector3(Math.sin(degToRad(angle)) * r, y, -Math.cos(degToRad(angle)) * r);

/** The wall from the floor (0) up to the middle of the ceiling (1): how far out and how high. */
function wall(u: number): [r: number, y: number] {
  if (u < 0.4) return [WALL, (u / 0.4) * 2.6];
  const a = ((u - 0.4) / 0.6) * (Math.PI / 2);
  return [WALL * Math.cos(a) ** 0.77, 2.6 + 2.2 * Math.sin(a)];
}

function rock() {
  const [around, up] = LIGHT ? [84, 26] : [132, 40];
  const at: number[] = [];
  const index: number[] = [];
  const bump = (x: number, y: number, z: number) => {
    let v = 0;
    for (const [k, a] of [[0.9, 0.2], [2.1, 0.13], [4.7, 0.06], [9.5, 0.025]] as const) v += a * Math.sin(x * k + 1.3 * Math.sin(z * k * 0.8 + k)) * Math.sin(y * k * 1.2 + 1.1 * Math.sin(x * k * 0.7)) + a * 0.6 * Math.sin(z * k * 1.1 + y * k * 0.6 + k * 2);
    return v;
  };
  for (let j = 0; j <= up; j++)
    for (let i = 0; i < around; i++) {
      const [r, y] = wall(j / up);
      const a = (i / around) * Math.PI * 2;
      const [x, z] = [Math.sin(a), -Math.cos(a)];
      const out = 1 + (bump(x * r, y, z * r) + 0.12) / Math.max(3, r);
      at.push(x * r * out, y + (j > up * 0.4 ? bump(x * r, y, z * r) * 0.5 : 0), z * r * out);
    }
  const way = (n: number) => (Math.atan2(at[n * 3]!, -at[n * 3 + 2]!) * 180) / Math.PI;
  const hole = (n: number) => (at[n * 3 + 1]! > 3 && Math.hypot(at[n * 3]!, at[n * 3 + 2]! - SHAFT.z) < SHAFT.r + 0.04) || (at[n * 3 + 1]! > 0.95 && at[n * 3 + 1]! < 2.98 && Math.abs(way(n) - PORT.angle) < 11.5) || inLiftDoor(way(n), at[n * 3 + 1]!);
  for (let j = 0; j < up; j++)
    for (let i = 0; i < around; i++) {
      const [a, b, c, d] = [j * around + i, j * around + ((i + 1) % around), (j + 1) * around + i, (j + 1) * around + ((i + 1) % around)];
      if ([a, b, c, d].some(hole)) continue;
      index.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  const n = at.length / 3;
  const [colour, surface] = [new Float32Array(n * 3), new Float32Array(n * 3)];
  const tone = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const v = 0.5 + 0.5 * Math.sin(at[i * 3]! * 1.1 + at[i * 3 + 1]! * 2.3 + Math.sin(at[i * 3 + 2]! * 1.7));
    tone.set('#57536a').lerp(new THREE.Color('#77718c'), v).toArray(colour, i * 3);
    surface.set([5, 1, 1], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  g.setAttribute('surface', new THREE.BufferAttribute(surface, 3));
  return g;
}

function gradient(across: boolean) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const draw = c.getContext('2d')!;
  const g = across ? draw.createLinearGradient(0, 0, 64, 0) : draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  (across ? [[0, 0], [0.3, 0.12], [0.44, 0.45], [0.5, 1], [0.56, 0.45], [0.7, 0.12], [1, 0]] : [[0, 1], [0.25, 0.5], [0.6, 0.12], [1, 0]]).forEach(([at, a]) => g.addColorStop(at!, `rgba(255,255,255,${a})`));
  draw.fillStyle = g;
  draw.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Bars of a floor with light under it. */
function grating() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0.35)');
  draw.fillStyle = g;
  draw.fillRect(0, 0, 256, 256);
  draw.fillStyle = 'rgba(0,0,0,0.75)';
  for (let i = 0; i < 11; i++) {
    draw.fillRect(i * 25.6 - 4, 0, 9, 256);
    draw.fillRect(0, i * 25.6 - 4, 256, 9);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

/** A ribbon along the wall that faces the middle, for the light round a neon tube. */
function ribbon(line: THREE.Vector3[], side: THREE.Vector3, wide: number) {
  const at: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  line.forEach((p, i) => {
    for (const s of [-1, 1]) {
      at.push(p.x + side.x * s * wide, p.y + side.y * s * wide, p.z + side.z * s * wide);
      uv.push((s + 1) / 2, i / (line.length - 1));
    }
    if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

/** Where the drone's desk stands, between the workbench and the idea wall. */
const DESK = -84;
/** The window behind the red button, with the rocket on the other side of it. */
const PORT = { angle: 111.2, wide: 2.3, low: 1.15, high: 2.75 };

/* ---------- furniture ---------- */

/** Puts something against the wall, facing the middle. */
const facing = (m: Massing, angle: number, r: number, draw: (p: Massing) => void) => {
  const at = round(angle, r, 0);
  m.at(at.x, 0, at.z, -angle, draw);
};

/** What makes a cave a bunker: steel on the walls, ducts, cables, lamps and stripes. */
function fittings(m: Massing) {
  // Steel plates along the foot of the wall, some with a vent
  for (let a = -174; a < 180; a += 12) {
    if (a > 168 || a < -168 || Math.abs(a + 144) < 8) continue;
    facing(m, a, 6.22, (p) => {
      p.box(1.24, 0.82, 0.07, 0, 0.34, 0, a % 24 ? IRON : INK).box(1.28, 0.05, 0.11, 0, 1.16, 0, PALE);
      for (const x of [-0.56, 0.56]) for (const y of [0.4, 1.06]) p.box(0.045, 0.045, 0.03, x, y, 0.04, PALE);
      if (a % 36 === 6) for (let k = 0; k < 6; k++) p.box(0.6, 0.03, 0.05, 0, 0.5 + k * 0.09, 0.045, RUBBER);
    });
  }
  // A duct under the ceiling, with straps and grilles
  m.mesh(new THREE.TorusGeometry(4.45, 0.19, 10, 90, degToRad(296)).rotateX(Math.PI / 2).rotateY(degToRad(-58)), 0, 4.02, 0, IRON);
  for (let a = -140; a <= 140; a += 20) {
    facing(m, a, 4.45, (p) => {
      p.mesh(new THREE.TorusGeometry(0.21, 0.025, 6, 20).rotateY(Math.PI / 2), 0, 4.02, 0, PALE).rod([0, 4.2, 0], [0, 4.6, 0], 0.012, PALE, 0.012, 5);
      if (a % 40 === 0) {
        p.tilted(0.42, 0.05, 0.24, 0, 3.86, 0.1, 0.5, PALE);
        for (let k = -2; k <= 2; k++) p.tilted(0.36, 0.055, 0.018, 0, 3.84 - k * 0.022, 0.1 + k * 0.042, 0.5, RUBBER);
      }
    });
  }
  // A tray full of cables, just above the pipes
  for (let a = -156; a <= 156; a += 4) facing(m, a, 6.0, (p) => p.box(0.03, 0.02, 0.26, 0, 3.4, 0, PALE));
  for (const [r, c, y] of [[5.92, RED, 3.43], [5.98, RUBBER, 3.44], [6.03, YELLOW, 3.43], [6.08, RUBBER, 3.44]] as const) {
    m.mesh(new THREE.TorusGeometry(r, 0.022, 5, 100, degToRad(316)).rotateX(Math.PI / 2).rotateY(degToRad(-68)), 0, y, 0, c);
  }
  // Yellow and black round the table, and plates with a tread on the way to the ladder
  for (let i = 0; i < 40; i++) m.at(0, 0, 0, i * 9, (p) => p.box(0.17, 0.014, 0.1, 0, 0, 2.06, i % 2 ? INK : YELLOW));
  for (let i = 0; i < 4; i++) {
    m.box(1.1, 0.03, 0.58, 0, 0, 2.6 + i * 0.62, IRON);
    for (let k = -4; k <= 4; k++) m.box(0.07, 0.012, 0.44, k * 0.115, 0.03, 2.6 + i * 0.62, PALE);
  }
  // Boxes and a barrel at the foot of the ladder, and boots that came down it
  facing(m, -161, 5.45, (p) => {
    p.box(0.7, 0.5, 0.52, 0, 0, 0, WOOD).box(0.54, 0.38, 0.44, 0.04, 0.5, 0.02, PALE).box(0.56, 0.05, 0.1, 0.04, 0.7, 0.2, YELLOW);
    for (const x of [-0.28, 0.28]) p.box(0.06, 0.52, 0.55, x, 0, 0, IRON);
  });
  facing(m, 163, 5.4, (p) => {
    p.turned([[0, 0], [0.29, 0], [0.3, 0.05], [0.28, 0.08], [0.28, 0.4], [0.3, 0.44], [0.28, 0.48], [0.28, 0.8], [0.3, 0.84], [0.27, 0.86], [0, 0.84]], 0, 0, 0, RED, 28).cylinder(0.04, 0.04, 0.03, 0.14, 0.85, 0.05, PALE, 10);
    for (const x of [-0.5, -0.38]) p.soft(0.1, 0.09, 0.27, x, 0, 0.12, INK).cylinder(0.055, 0.05, 0.22, x, 0.05, 0.04, INK, 12);
  });
  // On the desk: headphones, a lamp, books and papers
  facing(m, -22, 4.95, (p) => {
    p.cylinder(0.08, 0.1, 0.03, 0.2, 0.85, -0.18, INK, 18).rod([0.2, 0.86, -0.18], [0.1, 1.2, -0.22], 0.013, PALE).rod([0.1, 1.2, -0.22], [0.02, 1.32, 0.04], 0.013, PALE).mesh(new THREE.ConeGeometry(0.09, 0.12, 20, 1, true).rotateX(-0.5), 0.02, 1.29, 0.07, RED);
    for (const [k, c] of [RED, CLOTH, BRASS, WHITE].entries()) p.at(-0.26, 0.85 + k * 0.045, 0.02, k * 7 - 9, (q) => q.box(0.3, 0.042, 0.22, 0, 0, 0, c));
  });
  facing(m, 24, 4.95, (p) => {
    p.mesh(new THREE.TorusGeometry(0.11, 0.014, 6, 24, Math.PI).rotateX(-1.2), 0.06, 0.88, 0.1, INK);
    for (const x of [-0.05, 0.17]) p.mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 16).rotateZ(Math.PI / 2), x, 0.9, 0.12, INK);
    for (let k = 0; k < 4; k++) p.at(-0.26, 0.85 + k * 0.006, 0.04, k * 9 - 12, (q) => q.box(0.2, 0.005, 0.28, 0, 0, 0, PAPER));
  });
  // Cables from the machines to the floor
  for (const [a, s] of [[-36.5, 1], [36.5, -1]] as const) facing(m, a, 5.6, (p) => {
    for (const [k, c] of [RUBBER, RED, RUBBER].entries()) p.tube([[s * 0.44, 1.9 - k * 0.3, 0.26], [s * (0.62 + k * 0.05), 1.3 - k * 0.2, 0.3], [s * (0.56 + k * 0.06), 0.4, 0.28], [s * (0.8 + k * 0.1), 0.03, 0.36]], 0.018, c, 18);
    for (let k = 0; k < 3; k++) p.box(0.6, 0.03, 0.035, 0, 1.94 + k * 0.05, 0.31, RUBBER);
  });
  // The thick frame of the window behind the button
  facing(m, PORT.angle, 6.12, (p) => {
    const { wide, low, high } = PORT;
    const [mid, tall] = [(low + high) / 2, high - low];
    for (const s of [-1, 1]) p.box(0.34, tall + 0.62, 0.24, s * (wide / 2 + 0.16), low - 0.31, 0, IRON).box(wide + 0.1, 0.32, 0.24, 0, s > 0 ? high : low - 0.32, 0, IRON).box(0.05, tall, 0.1, s * wide * 0.17, low, 0.0, PALE);
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) p.mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 6).rotateX(Math.PI / 2), s * (wide / 2 + 0.18), low + (k * tall) / 4, 0.13, PALE);
    for (let k = 0; k < 13; k++) p.box(0.18, 0.09, 0.012, -1.08 + k * 0.18, mid - tall / 2 - 0.2, 0.125, k % 2 ? INK : YELLOW);
  });
}

function furniture(m: Massing) {
  // Steel plates on the floor, with a step up to the screens
  m.cylinder(6.9, 6.9, 0.1, 0, -0.1, 0, INK, 72);
  for (let i = 0; i < 24; i++) m.at(0, 0, 0, i * 15, (p) => p.box(0.025, 0.012, 3.9, 0, 0, 4.4, RUBBER));
  for (const r of [2.4, 4.4]) for (let i = 0; i < 48; i++) m.at(0, 0, 0, i * 7.5, (p) => p.box(r * 0.132, 0.012, 0.025, 0, 0, r, RUBBER));

  // The table in the middle
  m.turned([[0, 0], [0.78, 0], [0.8, 0.08], [0.55, 0.16], [0.46, 0.5], [0.62, 0.72], [1.16, 0.8], [1.2, 0.9], [1.12, 0.94], [1.06, 0.9], [0, 0.9]], 0, 0, 0, IRON, 48);
  for (let i = 0; i < 6; i++) m.at(0, 0, 0, i * 60 + 30, (p) => p.tilted(0.16, 0.62, 0.09, 0, 0.44, 0.62, 0.32, PALE).box(0.3, 0.05, 0.12, 0, 0.9, 1.1, INK));

  // The ring over it, held by four cables, with thick wires running off to the walls
  m.mesh(new THREE.TorusGeometry(1.45, 0.1, 10, 56).rotateX(Math.PI / 2), 0, 3.55, 0, IRON);
  for (let i = 0; i < 4; i++) m.at(0, 0, 0, i * 90 + 45, (p) => p.rod([0, 3.6, 1.45], [0, 4.7, 0.9], 0.018, PALE).box(0.3, 0.2, 0.26, 0, 3.45, 1.45, PALE));
  for (const [a, r] of [[-20, 0.05], [70, 0.04], [150, 0.06], [-110, 0.045]] as const) {
    const [p, q, s] = [round(a, 1.4, 3.6), round(a + 8, 3.6, 3.35), round(a + 12, 5.9, 3.2)];
    m.tube([[p.x, p.y, p.z], [q.x, q.y, q.z], [s.x, s.y, s.z]], r, RUBBER, 20);
  }
  // Pipes round the wall
  for (const [y, r, c] of [[2.98, 0.075, BRASS], [3.18, 0.05, PALE]] as const) {
    m.mesh(new THREE.TorusGeometry(WALL - 0.32, r, 8, 90, Math.PI * 1.79).rotateX(Math.PI / 2).rotateY(degToRad(-71.5)), 0, y, 0, c);
  }

  // The lowest one stops at the lift
  for (const [from, long] of [[161.5, 43.5], [221, 262.7]] as const) m.mesh(new THREE.TorusGeometry(WALL - 0.32, 0.06, 8, Math.ceil(long / 4), degToRad(long)).rotateX(Math.PI / 2).rotateY(degToRad(90 - from)), 0, 0.24, 0, IRON);

  // The desk under the screens, and the console on it
  for (const a of [-24, -12, 0, 12, 24]) facing(m, a, 4.98, (p) => p.box(1.09, 0.07, 0.74, 0, 0.78, 0, IRON).box(1.0, 0.7, 0.42, 0, 0.06, -0.12, INK).box(0.7, 0.4, 0.03, 0, 0.24, 0.1, PALE));
  facing(m, 0, 4.86, (p) => {
    p.box(0.88, 0.62, 0.46, 0, 0.93, -0.12, PALE).box(0.3, 0.09, 0.3, 0, 0.85, -0.12, INK).box(0.8, 0.54, 0.02, 0, 0.97, 0.11, INK);
    p.box(0.78, 0.035, 0.26, 0, 0.85, 0.33, INK);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) p.box(0.048, 0.02, 0.044, -0.32 + i * 0.058, 0.885, 0.25 + r * 0.055, WHITE);
    p.box(0.07, 0.025, 0.11, 0.55, 0.85, 0.34, WHITE);
  });
  facing(m, -13, 4.86, (p) => p.turned([[0, 0], [0.048, 0], [0.055, 0.12], [0.048, 0.12], [0.042, 0.02], [0, 0.02]], 0.1, 0.85, 0.2, YELLOW).tube([[0.155, 0.95, 0.2], [0.2, 0.92, 0.2], [0.15, 0.88, 0.2]], 0.01, YELLOW));
  facing(m, 13, 4.86, (p) => p.box(0.3, 0.03, 0.4, -0.1, 0.85, 0.06, CLOTH).box(0.28, 0.03, 0.38, -0.08, 0.88, 0.07, RED).box(0.26, 0.03, 0.36, -0.12, 0.91, 0.05, WHITE));
  // The chair
  m.at(0.95, 0, -3.55, 28, (p) => {
    for (let i = 0; i < 5; i++) p.at(0, 0, 0, i * 72, (q) => q.rod([0, 0.1, 0], [0, 0.05, 0.3], 0.022, IRON).ball(0.036, 0, 0.036, 0.3, INK));
    p.cylinder(0.03, 0.03, 0.36, 0, 0.1, 0, PALE, 10).soft(0.5, 0.1, 0.48, 0, 0.45, 0, CLOTH).soft(0.46, 0.62, 0.09, 0, 0.62, 0.24, CLOTH);
  });
  // Frames of the big screens
  for (const a of [-27, -8.4, 8.9, 27]) facing(m, a, 5.88, (p) => p.box(0.07, 2.1, 0.12, 0, 1.2, 0, IRON));

  // Shelves with machines on both sides of the ladder
  for (const [angle, seed] of [[-36.5, 2], [36.5, 3]] as const) facing(m, angle, 5.75, (p) => {
    p.box(0.92, 2.1, 0.62, 0, 0, 0, INK).box(0.98, 0.07, 0.68, 0, 2.1, 0, IRON);
    for (let i = 0; i < 8; i++) p.box(0.8, 0.19, 0.04, 0, 0.16 + i * 0.235, 0.31, (i * seed) % 3 ? IRON : PALE).box(0.02, 0.11, 0.05, -0.36, 0.2 + i * 0.235, 0.33, WHITE);
  });
  // The coffee corner
  facing(m, 146, 5.6, (p) => {
    p.box(1.25, 0.05, 0.56, 0, 0.86, 0, BENCH).box(1.15, 0.05, 0.48, 0, 0.3, 0, BENCH);
    for (const x of [-0.56, 0.56]) for (const z of [-0.22, 0.22]) p.box(0.05, 0.86, 0.05, x, 0, z, IRON);
    p.box(0.36, 0.42, 0.34, -0.26, 0.91, -0.04, RED).box(0.28, 0.1, 0.06, -0.26, 1.2, 0.15, INK).cylinder(0.03, 0.03, 0.07, -0.26, 1.12, 0.13, WHITE, 10).box(0.3, 0.03, 0.2, -0.26, 0.91, 0.18, PALE);
    for (const [x, c] of [[0.16, YELLOW], [0.33, WHITE], [0.48, CLOTH]] as const) p.turned([[0, 0], [0.046, 0], [0.052, 0.11], [0.044, 0.11], [0.04, 0.02], [0, 0.02]], x, 0.91, 0.06, c);
    p.box(0.4, 0.26, 0.32, -0.25, 0.35, 0, WOOD).box(0.34, 0.2, 0.3, 0.26, 0.35, 0, PALE);
  });

  // The ladder and the collar of the shaft
  m.mesh(new THREE.CylinderGeometry(SHAFT.r + 0.24, SHAFT.r + 0.16, 0.5, 36, 1, true), 0, 4.15, SHAFT.z, IRON);
  m.mesh(new THREE.TorusGeometry(SHAFT.r + 0.1, 0.12, 10, 40).rotateX(Math.PI / 2), 0, 3.9, SHAFT.z, PALE);
  for (const x of [-0.24, 0.24]) m.rod([x, 0, SHAFT.z + 0.82], [x, SHAFT.top, SHAFT.z + 0.82], 0.028, BRASS);
  for (let y = 0.3; y < SHAFT.top; y += 0.3) m.rod([-0.24, y, SHAFT.z + 0.82], [0.24, y, SHAFT.z + 0.82], 0.017, BRASS, 0.017, 6);
  m.cylinder(0.98, 0.98, 0.03, 0, 0, SHAFT.z, RUBBER, 32);

  // The idea wall: a sheet of steel with paper on it
  facing(m, -60, 6.02, (p) => {
    p.box(3.5, 2.0, 0.06, 0, 0.92, 0, IRON).box(3.62, 0.08, 0.12, 0, 2.9, 0, PALE).box(3.62, 0.08, 0.16, 0, 0.86, 0.02, PALE);
    for (const x of [-1.6, 1.6]) p.box(0.09, 0.9, 0.09, x, 0, 0, PALE);
    p.box(0.28, 0.02, 0.2, -1.2, 0.94, 0.06, YELLOW);
  });

  // The workbench
  facing(m, -108, 5.5, (p) => {
    p.box(2.7, 0.09, 0.86, 0, 0.84, 0, BENCH).box(2.5, 0.06, 0.7, 0, 0.24, 0, WOOD);
    for (const x of [-1.24, 1.24]) for (const z of [-0.34, 0.34]) p.box(0.1, 0.84, 0.1, x, 0, z, WOOD);
    p.box(2.7, 0.95, 0.05, 0, 1.0, -0.42, IRON);
    // Tools on the back board
    for (const [x, l] of [[-1.1, 0.42], [-0.95, 0.34], [-0.8, 0.38], [0.92, 0.3], [1.06, 0.4]] as const) p.box(0.035, l, 0.025, x, 1.78 - l, -0.38, PALE).box(0.055, 0.14, 0.04, x, 1.66 - l, -0.38, RED);
    p.mesh(new THREE.TorusGeometry(0.13, 0.022, 8, 24), 1.18, 1.3, -0.37, PALE);
    // A meter with a small screen, spools of wire, a vice and boxes of parts
    p.box(0.5, 0.36, 0.3, -0.98, 0.93, -0.14, PALE).cylinder(0.025, 0.025, 0.03, -0.82, 1.0, 0.0, INK, 10);
    for (const [x, c] of [[0.72, BRASS], [0.86, RED], [1.0, YELLOW]] as const) p.at(x, 0.93, 0.18, 0, (q) => q.cylinder(0.055, 0.055, 0.09, 0, 0, 0, c, 16).cylinder(0.075, 0.075, 0.012, 0, 0, 0, INK, 16).cylinder(0.075, 0.075, 0.012, 0, 0.09, 0, INK, 16));
    p.box(0.2, 0.13, 0.14, 1.12, 0.93, 0.26, IRON).box(0.05, 0.12, 0.16, 1.05, 1.04, 0.26, PALE).box(0.05, 0.12, 0.16, 1.19, 1.04, 0.26, PALE).rod([1.24, 0.99, 0.26], [1.38, 0.99, 0.26], 0.014, PALE);
    for (const [x, c] of [[-0.8, YELLOW], [-0.2, PALE], [0.5, RED]] as const) p.box(0.46, 0.3, 0.42, x, 0.3, 0, c).box(0.3, 0.05, 0.02, x, 0.44, 0.22, INK);
    // The soldering iron on its stand
    p.box(0.16, 0.03, 0.12, 0.5, 0.93, 0.26, IRON).rod([0.44, 0.98, 0.3], [0.62, 1.1, 0.2], 0.013, INK).rod([0.44, 0.98, 0.3], [0.36, 0.93, 0.35], 0.006, PALE);
    // The lamp over it
    p.cylinder(0.09, 0.1, 0.03, 0.36, 0.93, -0.3, IRON, 18).rod([0.36, 0.95, -0.3], [0.5, 1.5, -0.28], 0.016, IRON).rod([0.5, 1.5, -0.28], [0.12, 1.86, -0.02], 0.016, IRON).mesh(new THREE.ConeGeometry(0.15, 0.19, 24, 1, true).rotateZ(-0.35), 0.09, 1.82, 0, YELLOW);
    // Feet for the robot, and a circuit board with its wires
    p.box(0.44, 0.05, 0.34, -0.22, 0.93, 0, INK).cylinder(0.06, 0.08, 0.16, -0.22, 0.98, -0.02, PALE, 16);
    p.box(0.34, 0.015, 0.24, 0.22, 0.93, 0.22, '#1f6b4c');
    for (const [x, z, w] of [[0.14, 0.18, 0.07], [0.26, 0.24, 0.09], [0.32, 0.16, 0.04]] as const) p.box(w, 0.025, 0.05, x, 0.945, z, INK);
    p.tube([[0.08, 0.95, 0.2], [-0.02, 1.0, 0.18], [-0.12, 1.0, 0.08]], 0.007, RED, 12).tube([[0.08, 0.95, 0.25], [-0.04, 0.96, 0.27], [-0.14, 1.0, 0.1]], 0.007, YELLOW, 12);
  });

  facing(m, DESK, 4.85, deskShape);

  // The stand of the sealed letter, in front of a curtain
  facing(m, 60, 5.15, (p) => {
    p.turned([[0, 0], [0.42, 0], [0.42, 0.06], [0.2, 0.12], [0.13, 0.5], [0.15, 0.86], [0.34, 1.0], [0.34, 1.05], [0, 1.05]], 0, 0, 0, BRASS, 32);
    p.hanging(2.9, 2.5, 0, 2.85, -1.05, CLOTH, 9, 0.08).rod([-1.55, 2.88, -1.05], [1.55, 2.88, -1.05], 0.03, BRASS);
  });

  // The post with the red button
  facing(m, 108, 5.0, (p) => {
    p.box(0.62, 0.12, 0.62, 0, 0, 0, IRON).box(0.46, 0.9, 0.46, 0, 0.12, 0, IRON).box(0.6, 0.07, 0.6, 0, 1.0, 0, PALE);
    for (let i = 0; i < 5; i++) p.box(0.6 / 5, 0.071, 0.012, -0.24 + i * 0.12, 1.0, 0.302, i % 2 ? INK : YELLOW);
    p.cylinder(0.2, 0.22, 0.05, 0, 1.07, 0, YELLOW, 32);
    p.tube([[0, 0.5, -0.24], [0.3, 0.1, -0.6], [0.6, 0.05, -1.1]], 0.04, RUBBER, 16);
    p.box(0.98, 0.32, 0.05, -0.6, 2.32, -0.72, YELLOW);
    for (const x of [-0.95, -0.25]) p.rod([x, 2.62, -0.72], [x, 3.7, -0.72], 0.012, PALE);
    // Dials beside the button
    for (const x of [-0.24, 0.24]) p.mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 16), x, 1.08, 0.2, INK);
  });
}

/** The unfinished robot on the workbench. Its head can lift and look. */
function robotHead(m: Massing) {
  m.soft(0.34, 0.26, 0.28, 0, 0.02, 0, WHITE, 0.3).box(0.26, 0.15, 0.02, 0, 0.075, 0.135, INK);
  // One side is still open
  m.box(0.02, 0.15, 0.17, 0.168, 0.075, 0, INK).box(0.03, 0.03, 0.06, 0.17, 0.12, 0.02, BRASS).box(0.03, 0.03, 0.05, 0.17, 0.17, -0.03, RED).tube([[0.17, 0.1, -0.04], [0.23, 0.06, -0.02], [0.18, 0.02, 0.05]], 0.006, RED, 10);
  m.rod([-0.08, 0.28, 0], [-0.1, 0.42, 0], 0.008, PALE).ball(0.018, -0.1, 0.43, 0, RED);
  m.cylinder(0.045, 0.045, 0.03, -0.18, 0.13, 0, PALE, 16);
}

/* ---------- the map on the table ---------- */

const MAP = { scale: 0.0112, x: 24, z: 16, y: 0.97 };

const holoVertex = /* glsl */ `
  varying vec3 vSpot; varying vec3 vN; varying vec3 vEye;
  void main() { vSpot = position; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vEye = normalize(-v.xyz); gl_Position = projectionMatrix * v; }`;
const holoFragment = /* glsl */ `
  varying vec3 vSpot; varying vec3 vN; varying vec3 vEye;
  uniform vec3 uTint; uniform float uPower; uniform float uTime; uniform float uHot;
  void main() {
    float edge = pow(1.0 - abs(dot(normalize(vN), normalize(vEye))), 1.6);
    float lines = 0.72 + 0.28 * sin(vSpot.y * 6.0 - uTime * 3.0);
    float sweep = smoothstep(3.0, 0.0, abs(vSpot.y - mod(uTime * 5.0, 40.0)));
    gl_FragColor = vec4(uTint * (0.16 + 0.8 * edge + 0.5 * sweep + uHot * 0.5) * lines * uPower, 1.0);
  }`;

function islandMap(places: Place[]) {
  const group = new THREE.Group();
  group.position.y = MAP.y;
  const city = new THREE.Group();
  city.scale.setScalar(MAP.scale);
  city.position.set(-MAP.x * MAP.scale, 0, -MAP.z * MAP.scale);
  const turning = new THREE.Group();
  turning.add(city);
  group.add(turning);
  const tint = { cool: { value: new THREE.Color(0x35c8ff) }, warm: { value: new THREE.Color(0xffc070) }, dim: { value: new THREE.Color(0x5a63d8) } };
  const [uPower, uTime] = [{ value: 0 }, { value: 0 }];
  const glow = (uTint: { value: THREE.Color }) => new THREE.ShaderMaterial({ uniforms: { uTint, uPower, uTime, uHot: { value: 0 } }, vertexShader: holoVertex, fragmentShader: holoFragment, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const line = (points: readonly (readonly [number, number])[], closed: boolean, y: number, material: THREE.LineBasicMaterial, scale = 1) => {
    const mid = [30, 18] as const;
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(mid[0] + (x - mid[0]) * scale, y, mid[1] + (z - mid[1]) * scale)), closed, 'centripetal');
    city.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getSpacedPoints(points.length * 7)), material));
    return curve;
  };
  const ink = (colour: number, opacity: number) => new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const inks = [ink(0x7fe6ff, 1), ink(0x3aa0e8, 0.55), ink(0xb08cff, 0.7), ink(0x2b6fd0, 0.35)];
  const strong = inks.map((m) => m.opacity);
  const coast = line(COAST, true, 0, inks[0]!);
  // The sea round it gets deeper in steps
  line(COAST, true, -1.6, inks[3]!, 1.06);
  line(COAST, true, -3, inks[3]!, 1.13);
  const ring = line(RING, true, 0.4, inks[1]!);
  STREETS.forEach((s) => line(s, false, 0.4, inks[1]!));
  const rail = line(RAIL.slice(1, -1), false, 0.4, inks[2]!);
  const land = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(coast.getSpacedPoints(180).map((p) => new THREE.Vector2(p.x, p.z)))).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0c3a63, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  land.position.y = -0.2;
  city.add(land);

  // Simple shapes stand in for the most detailed places
  const simple: Record<string, (m: Massing) => void> = {
    home: (m) => m.box(8, 5.5, 7).roof(9, 3, 8, 0, 5.5, 0),
    school: (m) => m.box(19, 4.2, 6, 0, 0, 0).roof(20, 2.4, 7.4, 0, 4.2, 0).box(5, 6, 3, 0, 0, 3),
    airport: (m) => m.box(110, 0.6, 8, 20, 0, 19).box(34, 5, 10, -15, 0, -11).cylinder(2.6, 1.6, 15, 12, 0, -12).box(12, 7, 11, 24, 0, -13).box(14, 1.4, 2, 4, 1.4, 6).box(2, 0.6, 13, 4, 1.8, 6),
    harbour: (m) => m.box(44, 1.6, 6, 0, 0, -6).box(3, 1, 22, -13, 0, 8).box(26, 2.6, 4, 6, 0, 4).box(8, 3.4, 3, 3, 2.6, 4).box(1, 7, 1, 3, 6, 4).box(1.4, 13, 1.4, 14, 0, -6).box(13, 1.2, 1.4, 18, 12, -6),
    'secret-lair': (m) => m.cylinder(2.6, 2.6, 1, 0, 0, 0, 0.8, 20),
  };
  const marks = places.map((place) => {
    const m = simple[place.id] ? new Massing() : massingFor(place.id, false);
    simple[place.id]?.(m);
    const material = glow(place.open ? tint.warm : tint.dim);
    const model = m.build(material, material);
    const [x, z] = place.position;
    model.position.set(x, 0, z);
    model.rotation.y = degToRad(place.turn);
    model.scale.y = 1.25;
    model.traverse((o) => (o.castShadow = o.receiveShadow = false));
    city.add(model);
    const top = new THREE.Object3D();
    top.position.set(x, m.height * 1.25 + 4, z);
    city.add(top);
    return { place, top, material };
  });
  const dots = [0xffe0a0, 0xffffff].map((colour) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), new THREE.MeshBasicMaterial({ color: colour }));
    city.add(dot);
    return dot;
  });
  // The light it is made of comes up from the table
  const cone = new THREE.CylinderGeometry(1.34, 0.95, 0.62, 48, 1, true).translate(0, 0.24, 0);
  const p = cone.attributes.position!;
  cone.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: p.count }, (_, i) => Array(3).fill(clamp(0.55 - p.getY(i), 0, 1) ** 1.5)).flat()), 3));
  const rays = new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ color: 0x3fb4ff, vertexColors: true, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  group.add(rays);
  return {
    group, marks, turning, tint,
    move(s: number, power: number) {
      uPower.value = power;
      uTime.value = s;
      inks.forEach((m, i) => (m.opacity = strong[i]! * power));
      (land.material as THREE.MeshBasicMaterial).opacity = 0.5 * power;
      (rays.material as THREE.MeshBasicMaterial).opacity = (0.2 + 0.02 * Math.sin(s * 7)) * power;
      city.scale.y = MAP.scale * (0.02 + 0.98 * power);
      dots.forEach((d) => (d.visible = power > 0.6));
      ring.getPointAt((s / 40) % 1, dots[0]!.position).setY(1.4);
      rail.getPointAt((s / 26) % 1, dots[1]!.position).setY(1.4);
    },
  };
}

/* ---------- the room ---------- */

export function buildBunker(places: Place[]) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05040a);
  const junk: { dispose(): void }[] = [];
  const paint = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
  const made = (draw: (m: Massing) => void) => {
    const m = new Massing(finish);
    draw(m);
    const g = m.build(paint, paint);
    g.traverse((o) => (o.castShadow = o.receiveShadow = false));
    return g;
  };
  scene.add(new THREE.Mesh(rock(), paint), made(fittings), made(furniture));
  const [bar, soft] = [gradient(true), gradient(false)];
  junk.push(bar, soft, paint);

  /* What shines. Every lamp has a level, and what belongs to it follows. */
  const level: Record<Lamp, number> = Object.fromEntries(LAMPS.map((l) => [l, 0])) as Record<Lamp, number>;
  const hue = { a: new THREE.Color(0x9a4dff), b: new THREE.Color(0x27d3ff) };
  const aim = { a: hue.a.clone(), b: hue.b.clone() };
  const alarm = { on: 0, to: 0, pulse: 0 };
  const DANGER = new THREE.Color(0xff2a1f);
  const follow: ((s: number) => void)[] = [];
  const mix = new THREE.Color();
  const shade = (which: 'a' | 'b') => mix.copy(hue[which]).lerp(DANGER, alarm.on);
  const beat = () => 1 - alarm.on * 0.62 * alarm.pulse;
  const light = (map: THREE.Texture | null) => new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });

  const neon = (line: THREE.Vector3[], side: THREE.Vector3, which: 'a' | 'b', lamp: Lamp) => {
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), line.length * 3, 0.026, 7), new THREE.MeshBasicMaterial());
    const back = new THREE.Mesh(ribbon(line, side, 0.62), light(bar));
    scene.add(tube, back);
    follow.push(() => {
      const on = level[lamp] * beat();
      back.material.color.copy(shade(which)).multiplyScalar(0.62 * on);
      tube.material.color.copy(mix).lerp(WHITISH, 0.45).multiplyScalar(0.06 + 1.15 * on);
    });
  };
  const WHITISH = new THREE.Color(0xffffff);
  const ribs = [[-43.5, 1], [43.5, 1], [-84, 2], [84, 2], [-131, 3], [131, 3], [-161, 0], [161, 0]] as const;
  const bones = new Massing(finish);
  ribs.forEach(([angle, n], i) => {
    const line: THREE.Vector3[] = [];
    for (let k = 0; k <= 20; k++) {
      const [r, y] = wall(0.02 + (k / 20) * 0.84);
      line.push(round(angle, r - 0.36, y - (k > 10 ? 0.16 : 0)));
    }
    bones.tube(line.map((p) => { const q = p.clone().multiply(new THREE.Vector3(1.025, 1.02, 1.025)); return [q.x, q.y, q.z] as const; }), 0.1, IRON, 40);
    neon(line, new THREE.Vector3(Math.cos(degToRad(angle)), 0, Math.sin(degToRad(angle))), i % 4 < 2 ? 'a' : 'b', `ribs${n}` as Lamp);
  });
  const bone = bones.build(paint, paint);
  scene.add(bone);

  // Rings of light in the floor, under the table's edge and in the ring above it
  const ring = (r: number, y: number, wide: number, which: 'a' | 'b', lamp: Lamp, strong: number, up = true) => {
    const g = new THREE.RingGeometry(r - wide, r + wide, 72, 1);
    const [p, uv] = [g.attributes.position!, g.attributes.uv!];
    for (let i = 0; i < p.count; i++) uv.setXY(i, Math.hypot(p.getX(i), p.getY(i)) > r ? 1 : 0, 0.5);
    const mesh = new THREE.Mesh(g.rotateX(up ? -Math.PI / 2 : Math.PI / 2), light(bar));
    mesh.position.y = y;
    scene.add(mesh);
    follow.push(() => mesh.material.color.copy(shade(which)).multiplyScalar(strong * level[lamp] * beat()));
  };
  ring(1.75, 0.02, 0.7, 'a', 'floor', 0.75);
  ring(1.75, 0.025, 0.09, 'a', 'floor', 1.5);
  ring(5.35, 0.02, 0.5, 'b', 'floor', 0.4);
  ring(1.45, 3.43, 0.3, 'b', 'ribs0', 1.2, false);
  ring(1.13, 0.955, 0.12, 'b', 'map', 1.4);

  // Pools of light on the floor and the walls
  const pool = (at: THREE.Vector3, size: number, colour: number | 'a' | 'b', lamp: Lamp, strong: number, flat = true) => {
    const material = flat ? light(soft) : null;
    const thing = material ? new THREE.Mesh(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2), material) : new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    if (!flat) thing.scale.setScalar(size);
    thing.position.copy(at);
    scene.add(thing);
    follow.push(() => thing.material.color.copy(typeof colour === 'number' ? mix.set(colour).lerp(DANGER, alarm.on * 0.5) : shade(colour)).multiplyScalar(strong * level[lamp] * beat()));
    return thing;
  };
  pool(round(-108, 4.7, 0.03), 4.2, 0xffb060, 'bench', 0.32);
  pool(round(60, 4.9, 0.03), 3.6, 0xffcf80, 'letter', 0.5);
  pool(round(108, 4.8, 0.03), 3, 0xff3b2e, 'button', 0.5);
  pool(round(0, 4.2, 0.03), 5, 'b', 'screens', 0.36);
  pool(round(60, 5.35, 1.35), 1.9, 0xffcf80, 'letter', 0.3, false);
  pool(round(108, 4.9, 1.2), 1.5, 0xff3b2e, 'button', 0.45, false);

  // Real lights: few, because every one costs time
  const fill = new THREE.HemisphereLight(0x8f86d8, 0x2a2140, 0);
  scene.add(fill);
  const bulb = (at: THREE.Vector3, power: number, reach: number, colour: number | 'a' | 'b', lamp: Lamp) => {
    const l = new THREE.PointLight(0xffffff, 0, reach, 1.5);
    l.position.copy(at);
    scene.add(l);
    follow.push(() => {
      l.color.copy(typeof colour === 'number' ? mix.set(colour).lerp(DANGER, alarm.on * 0.6) : shade(colour));
      l.intensity = power * level[lamp] * beat();
    });
  };
  bulb(round(-72, 3.6, 3.1), 17, 10, 'a', 'ribs2');
  bulb(round(72, 3.6, 3.1), 15, 10, 'a', 'ribs1');
  bulb(round(0, 3.7, 1.9), 13, 8, 'b', 'screens');
  bulb(round(-107, 4.95, 1.85), 5.5, 4.4, 0xffb468, 'bench');
  if (!LIGHT) {
    bulb(round(180, 3.4, 2.9), 12, 9, 'b', 'ribs0');
    bulb(round(60, 4.3, 2.7), 2.1, 4, 0xffd08a, 'letter');
  }
  follow.push(() => (fill.intensity = 0.05 + 0.95 * (level.ribs1 * 0.3 + level.ribs2 * 0.3 + level.ribs3 * 0.4) * (1 - alarm.on * 0.35)));

  /* The shaft */
  const lining = plates();
  lining.repeat.set(5, (SHAFT.top - 4) / 1.75);
  lining.offset.y = 0.043;
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(SHAFT.r, SHAFT.r, SHAFT.top - 4, 64, 1, true).translate(0, 4 + (SHAFT.top - 4) / 2, SHAFT.z), new THREE.MeshBasicMaterial({ map: lining, side: THREE.BackSide }));
  // Rungs that catch the light of the rings, and two cables that go all the way up
  const rungs = new Massing(finish);
  for (const x of [-0.24, 0.24]) rungs.rod([x, 4.2, SHAFT.z + 0.8], [x, SHAFT.top, SHAFT.z + 0.8], 0.03, BRASS);
  for (let y = 4.2; y < SHAFT.top; y += 0.3) rungs.rod([-0.24, y, SHAFT.z + 0.8], [0.24, y, SHAFT.z + 0.8], 0.019, YELLOW, 0.019, 6);
  for (const [a, r] of [[62, 0.05], [71, 0.03]] as const) rungs.rod([Math.sin(degToRad(a)) * 0.89, 4.2, SHAFT.z - Math.cos(degToRad(a)) * 0.89], [Math.sin(degToRad(a)) * 0.89, SHAFT.top, SHAFT.z - Math.cos(degToRad(a)) * 0.89], r, INK);
  const caught = new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x8f7fa8 });
  scene.add(pipe, rungs.build(caught, caught));
  junk.push(lining, caught);
  follow.push(() => pipe.material.color.copy(shade('a')).lerp(WHITISH, 0.12).multiplyScalar(0.95));
  // A lit grating at the bottom, the first thing someone sees of the room
  const grate = new THREE.Mesh(new THREE.CircleGeometry(0.93, 48).rotateX(-Math.PI / 2), light(grating()));
  grate.position.set(0, 0.045, SHAFT.z);
  const edge = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.016, 8, 64).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial());
  edge.position.copy(grate.position);
  scene.add(grate, edge);
  junk.push(grate.material.map!);
  follow.push(() => {
    grate.material.color.copy(shade('b')).multiplyScalar(0.55 * level.floor);
    edge.material.color.copy(mix).multiplyScalar(1.1 * level.floor);
  });
  const hoops: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
  for (let i = 0; i < 6; i++) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(SHAFT.r - 0.03, 0.018, 8, 96).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9a4dff }));
    hoop.position.set(0, 4.8 + i * 1.75, SHAFT.z);
    scene.add(hoop);
    hoops.push(hoop);
  }

  /* The screens */
  const screens = new Screens(places);
  const wide = degToRad(54);
  const big = new THREE.Mesh(new THREE.CylinderGeometry(5.86, 5.86, 1.9, 40, 1, true, Math.PI - wide / 2, wide), new THREE.MeshBasicMaterial({ map: screens.map, side: THREE.BackSide }));
  // Seen from the inside, a picture would read from right to left
  screens.map.wrapS = THREE.RepeatWrapping;
  screens.map.repeat.x = -1;
  big.position.y = 2.24;
  scene.add(big);
  follow.push(() => big.material.color.setScalar(0.95 * level.screens));
  const small = plate('_', '#8ff5d0', '#071a18', 256, 176);
  const crt = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.46), new THREE.MeshBasicMaterial({ map: small }));
  crt.position.copy(round(0, 4.735, 1.24));
  scene.add(crt);
  follow.push(() => crt.material.color.setScalar(level.screens));
  const meter = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), new THREE.MeshBasicMaterial({ map: plate('~~~', '#7dffb0', '#06180f', 192, 128) }));
  const benchAt = round(-108, 5.5, 0);
  const onBench = new THREE.Group();
  onBench.position.copy(benchAt);
  onBench.rotation.y = degToRad(108);
  scene.add(onBench);
  meter.position.set(-1.04, 1.15, 0.018);
  onBench.add(meter);
  follow.push(() => meter.material.color.setScalar(level.bench));

  // Small lamps on the machines
  const many = 96;
  const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.02, 0.01), new THREE.MeshBasicMaterial(), many);
  const spot = new THREE.Object3D();
  const placeLed = (i: number, open: number) => {
    const a = [rackAt(open), -36.5, 36.5][i % 3]!;
    const n = Math.floor(i / 3);
    spot.position.copy(round(a, 5.41, 0.26 + (n >> 2) * 0.235));
    spot.rotation.y = -degToRad(a);
    spot.translateX(-0.22 + (n % 4) * 0.12);
    spot.updateMatrix();
    leds.setMatrixAt(i, spot.matrix);
  };
  for (let i = 0; i < many; i++) {
    placeLed(i, 0);
    leds.setColorAt(i, mix.set(0));
  }
  scene.add(leds);
  let blinked = -1;
  follow.push((s) => {
    const tick = Math.floor(s * 5);
    if (tick === blinked && !alarm.on) return;
    blinked = tick;
    for (let i = 0; i < many; i++) {
      const lit = Math.sin(i * 12.9 + Math.floor(tick / (2 + (i % 5))) * 78.2) > -0.1;
      leds.setColorAt(i, mix.set(i % 7 === 0 ? 0xffb13d : i % 5 === 0 ? 0x54f09a : 0x39c9ff).lerp(DANGER, alarm.on).multiplyScalar((lit ? 1.1 : 0.08) * level.ribs3));
    }
    leds.instanceColor!.needsUpdate = true;
  });

  /* The ideas */
  const board = new THREE.Group();
  board.position.copy(round(-60, 5.98, 0));
  board.rotation.y = degToRad(60);
  scene.add(board);
  const places5 = [[-1.22, 2.2, -4], [-0.42, 1.68, 3], [0.42, 2.28, -2], [1.2, 1.72, 5], [-1.18, 1.36, 2], [0.52, 1.36, -4]] as const;
  const notes = IDEAS.slice(0, 6).map((_, i) => {
    const [x, y, tilt] = places5[i]!;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.7), new THREE.MeshStandardMaterial({ map: notePicture(i), roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.0 }));
    mesh.material.emissiveMap = mesh.material.map;
    mesh.position.set(x, y, 0.05);
    mesh.rotation.z = degToRad(tilt);
    mesh.userData = { thing: 'ideas', note: i };
    board.add(mesh);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), new THREE.MeshStandardMaterial({ color: 0xd8382e, roughness: 0.3 }));
    pin.position.set(x, y + 0.31, 0.075);
    board.add(pin);
    follow.push(() => (mesh.material.emissiveIntensity = 0.26 * level.ribs2));
    return mesh;
  });
  const thread = new THREE.MeshStandardMaterial({ color: 0xc23a30, roughness: 0.9 });
  for (let i = 1; i < notes.length; i++) {
    const [a, b] = [notes[i - 1]!.position, notes[i]!.position].map((p) => p.clone().add(new THREE.Vector3(0, 0.31, 0.04)));
    const sag = a!.clone().lerp(b!, 0.5).add(new THREE.Vector3(0, -0.06, 0.01));
    board.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, sag, b), 10, 0.006, 5), thread));
  }

  /* The robot */
  const head = made(robotHead);
  head.position.set(-0.22, 1.13, -0.02);
  onBench.add(head);
  const eyes = [-0.062, 0.062].map((x) => {
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), new THREE.MeshBasicMaterial({ color: 0 }));
    eye.position.set(x, 0.15, 0.147);
    head.add(eye);
    return eye;
  });
  const wake = { from: -100 };
  const sparks = LIGHT ? 50 : 90;
  const fly = Array.from({ length: sparks }, (_, i) => ({ v: new THREE.Vector3(Math.sin(i * 7.1) * 1.2, 1 + ((i * 0.618) % 1) * 2, 0.4 + Math.cos(i * 3.3) * 0.9), late: ((i * 0.37) % 1) * 0.9 }));
  const dust = new THREE.BufferGeometry();
  dust.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sparks * 3), 3));
  const shower = new THREE.Points(dust, new THREE.PointsMaterial({ map: soft, color: 0xffd28a, size: 0.055, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  shower.frustumCulled = false;
  onBench.add(shower);
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xaad8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flash.position.set(-0.02, 1.02, 0.12);
  flash.scale.setScalar(0.8);
  onBench.add(flash);
  follow.push((s) => {
    const t = s - wake.from;
    // It lifts its head, looks around, and falls asleep again
    const up = THREE.MathUtils.smootherstep(t, 0.7, 1.7) * (1 - THREE.MathUtils.smootherstep(t, 6.2, 7.6));
    head.rotation.set(0.42 * (1 - up) - 0.06 * up, 0.35 * (1 - up) + up * Math.sin(Math.max(0, t - 1.6) * 1.15) * 0.5, 0.16 * (1 - up));
    const blink = Math.abs(t - 3.9) < 0.09 ? 0.1 : 1;
    eyes.forEach((e) => {
      e.material.color.set(0x5fe6ff).multiplyScalar((0.05 + 1.1 * up) * level.bench);
      e.scale.y = blink;
    });
    const live = t >= 0 && t < 2.4;
    shower.visible = live;
    flash.material.opacity = live && t < 1 ? Math.max(0, 0.75 - t * 0.75) * (0.7 + 0.3 * Math.sin(t * 23)) : 0;
    if (!live) return;
    const at = dust.attributes.position as THREE.BufferAttribute;
    fly.forEach((f, i) => {
      const u = t - f.late;
      if (u < 0 || u > 1.3) return at.setXYZ(i, 0, -9, 0);
      const y = 1.0 + f.v.y * u * 0.55 - 2.6 * u * u;
      at.setXYZ(i, -0.02 + f.v.x * u * 0.6, y < 0.95 && u < 0.7 ? 0.95 + (0.95 - y) * 0.3 : y, 0.12 + f.v.z * u * 0.6);
    });
    at.needsUpdate = true;
  });

  /* The letter */
  const post = new THREE.Group();
  post.position.copy(round(60, 5.15, 1.4));
  post.rotation.set(-0.22, -degToRad(60), 0, 'YXZ');
  scene.add(post);
  const cover = new THREE.MeshStandardMaterial({ color: 0xcdb98c, roughness: 0.85, side: THREE.DoubleSide, emissive: 0xe9dbb8, emissiveIntensity: 0 });
  const [w, h] = [0.62, 0.42];
  const shape = (points: [number, number][]) => new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))));
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), cover);
  const front = new THREE.Mesh(shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [0, -0.03], [-w / 2, h / 2]]), cover.clone());
  front.material.color.multiplyScalar(0.93);
  front.position.z = 0.014;
  const flap = new THREE.Group();
  flap.position.set(0, h / 2, 0.018);
  const tongue = new THREE.Mesh(shape([[-w / 2, 0], [w / 2, 0], [0, -0.27]]), cover.clone());
  tongue.material.color.multiplyScalar(0.86);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.02, 24).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x7a2bd0, roughness: 0.35 }));
  seal.position.set(0, -0.25, 0.012);
  flap.add(tongue, seal);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.67), new THREE.MeshStandardMaterial({ map: letterPicture(LETTER), roughness: 0.95, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0 }));
  paper.material.emissiveMap = paper.material.map;
  paper.position.z = 0.007;
  post.add(back, paper, front, flap);
  const letter = { open: 0, to: 0 };
  follow.push(() => {
    const k = letter.open;
    flap.rotation.x = -THREE.MathUtils.smootherstep(k, 0, 0.4) * 2.9;
    flap.position.z = k > 0.2 ? 0.002 : 0.018;
    const out = THREE.MathUtils.smootherstep(k, 0.35, 0.8);
    const near = THREE.MathUtils.smootherstep(k, 0.72, 1);
    paper.position.set(0, -0.11 + out * 0.62 - near * 0.22, 0.007 + near * 0.14);
    paper.scale.set(1, lerp(0.56, 1, out), 1);
    paper.visible = k > 0.3;
    for (const m of [back, front, tongue]) m.material.emissiveIntensity = 0.16 * level.letter;
    paper.material.emissiveIntensity = 0.26 * level.letter;
  });

  /* The button */
  const pillar = new THREE.Group();
  pillar.position.copy(round(108, 5.0, 1.12));
  pillar.rotation.y = -degToRad(108);
  scene.add(pillar);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.09, 36), new THREE.MeshStandardMaterial({ color: 0xe0281c, roughness: 0.25, emissive: 0xff2a1a }));
  pillar.add(knob);
  const hood = new THREE.Group();
  hood.position.set(0, 0, -0.21);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.21, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide }));
  dome.position.z = 0.21;
  const rimmed = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.013, 8, 36).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8f98ab, roughness: 0.3, metalness: 0.6 }));
  rimmed.position.z = 0.21;
  hood.add(dome, rimmed);
  pillar.add(hood);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.26), new THREE.MeshStandardMaterial({ map: plate('DO NOT PRESS', '#14151c', '#d8a73a', 768, 218), roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0 }));
  sign.material.emissiveMap = sign.material.map;
  sign.position.set(-0.47, 1.38, -0.69);
  pillar.add(sign);
  const button = { lid: 0, lidTo: 0, down: 0, downTo: 0 };
  follow.push((s) => {
    hood.rotation.x = -THREE.MathUtils.smootherstep(button.lid, 0, 1) * 1.8;
    knob.position.y = 0.045 - button.down * 0.05;
    knob.material.emissiveIntensity = level.button * (0.45 + 0.25 * Math.sin(s * 2.2));
    sign.material.emissiveIntensity = 0.4 * level.button;
  });
  // The lamp that turns when the alarm goes
  const beacon = new THREE.Group();
  beacon.position.y = 3.35;
  for (const turn of [0, Math.PI]) {
    const cone = new THREE.ConeGeometry(1.5, 6, 24, 1, true).translate(0, -3, 0).rotateZ(Math.PI / 2).rotateY(turn);
    const p = cone.attributes.position!;
    cone.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: p.count }, (_, i) => Array(3).fill(clamp(1 - Math.hypot(p.getX(i), p.getZ(i)) / 6, 0, 1))).flat()), 3));
    beacon.add(new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ color: 0xff3a2a, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })));
  }
  scene.add(beacon);
  follow.push((s) => {
    beacon.visible = alarm.on > 0.02;
    beacon.rotation.y = s * 2.4;
    beacon.children.forEach((c) => ((c as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material.opacity = 0.34 * alarm.on));
  });

  /* The rocket behind the glass, waiting under the clock tower */
  const silo = new THREE.Group();
  silo.position.copy(round(PORT.angle, 8.75, 0.45));
  silo.rotation.y = -degToRad(PORT.angle);
  scene.add(silo);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 5, 40, 1, true, degToRad(38), degToRad(284)).translate(0, 1.6, 0), new THREE.MeshStandardMaterial({ color: 0x4b4f66, roughness: 0.8, side: THREE.BackSide }));
  const base = new THREE.Mesh(new THREE.CircleGeometry(1.95, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x22242f, roughness: 0.9 }));
  silo.add(shell, base);
  const small2 = buildRocket(paint, new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), MISSION.name);
  const model = new THREE.Group();
  model.add(small2.group, small2.made(towerShape));
  model.scale.setScalar(0.172);
  model.position.set(0.06, 0.08, 0.1);
  model.rotation.y = 0.42;
  silo.add(model);
  junk.push(small2);
  const halos = [0.5, 1.35, 2.2, 3.05].map((y) => {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.022, 6, 48, degToRad(290)).rotateX(Math.PI / 2).rotateY(degToRad(-55)), new THREE.MeshBasicMaterial());
    hoop.position.y = y;
    silo.add(hoop);
    return hoop;
  });
  const pane2 = new THREE.Mesh(new THREE.PlaneGeometry(PORT.wide + 0.1, PORT.high - PORT.low + 0.1), new THREE.MeshBasicMaterial({ color: 0x9fc8ff, transparent: true, opacity: 0.05, depthWrite: false }));
  pane2.position.copy(round(PORT.angle, 6.12, (PORT.high + PORT.low) / 2));
  pane2.rotation.y = -degToRad(PORT.angle);
  scene.add(pane2);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.17), new THREE.MeshBasicMaterial({ map: plate(MISSION.name.toUpperCase(), '#ffb648', '#120d08', 1024, 116) }));
  label.position.copy(round(PORT.angle, 5.985, PORT.high + 0.16));
  label.rotation.y = -degToRad(PORT.angle);
  scene.add(label);
  bulb(round(PORT.angle - 4, 7.3, 2.6), 9, 5, 0xfff0d8, 'button');
  follow.push((s) => {
    halos.forEach((h, i) => h.material.color.set(0xffc58a).lerp(DANGER, alarm.on).multiplyScalar(level.button * (0.75 + 0.25 * Math.sin(s * 1.6 - i * 1.2))));
    label.material.color.setScalar(0.1 + 0.95 * level.button);
    // Steam from the tank, seen as a slow glow on the glass
    pane2.material.opacity = 0.035 + 0.02 * Math.sin(s * 0.7);
  });

  /* Lamps in cages, and dust in the light */
  const cages = new Massing(finish);
  const lampsAt = [-60, 20, 84, -132].map((a) => round(a, 3.35, 3.72));
  lampsAt.forEach(({ x, y, z }) => {
    cages.rod([x, y + 0.12, z], [x, 4.7, z], 0.014, RUBBER, 0.014, 6).cylinder(0.05, 0.13, 0.12, x, y + 0.02, z, IRON, 18);
    for (const t of [0, 60, 120]) cages.at(x, y, z, t, (p) => p.mesh(new THREE.TorusGeometry(0.105, 0.008, 5, 18, Math.PI).rotateZ(Math.PI), 0, 0.02, 0, PALE));
  });
  scene.add(cages.build(paint, paint));
  const globes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.062, 14, 10), new THREE.MeshBasicMaterial(), lampsAt.length);
  lampsAt.forEach((p, i) => globes.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y - 0.02, p.z)));
  scene.add(globes);
  follow.push(() => globes.material.color.set(0xffd9a0).lerp(DANGER, alarm.on).multiplyScalar(0.05 + 1.1 * level.ribs3 * beat()));
  lampsAt.forEach((p) => pool(new THREE.Vector3(p.x, p.y - 0.05, p.z), 0.9, 0xffc98a, 'ribs3', 0.55, false));
  const motes = LIGHT ? 70 : 160;
  const float = new Float32Array(motes * 3);
  for (let i = 0; i < motes; i++) round((i * 137.5) % 360, 0.8 + ((i * 0.618) % 1) * 4.6, 0.5 + ((i * 0.377) % 1) * 3.1).toArray(float, i * 3);
  const air = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(float, 3)), new THREE.PointsMaterial({ map: soft, color: 0xbfd0ff, size: 0.028, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(air);
  follow.push((s) => {
    air.rotation.y = s * 0.012;
    air.position.y = Math.sin(s * 0.21) * 0.12;
    air.material.opacity = 0.55 * level.ribs3;
  });

  /* The rack that hides a lift to the level below */
  const lift = addLift({ scene, finish, paint, glow: soft, tone: (into) => into.set(0xffb648).lerp(DANGER, alarm.on) });
  follow.push((s) => lift.show(s, level.ribs3));
  let slid = 0;

  /* The desk of the drone */
  const desk = buildDroneDesk();
  desk.group.position.copy(round(DESK, 4.85, 0));
  desk.group.rotation.y = -degToRad(DESK);
  scene.add(desk.group);
  follow.push((s) => desk.show(s, level.screens));

  const map = islandMap(places);
  scene.add(map.group);
  const mapTint = { cool: map.tint.cool.value.clone(), warm: map.tint.warm.value.clone(), dim: map.tint.dim.value.clone() };
  let spin = 1;
  const state = { mapHeld: false };

  /* What can be clicked */
  const hits: THREE.Mesh[] = [];
  const hit = (thing: ThingId, w: number, h: number, d: number, at: THREE.Vector3, angle: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false }));
    mesh.position.copy(at);
    mesh.rotation.y = -degToRad(angle);
    mesh.userData.thing = thing;
    scene.add(mesh);
    hits.push(mesh);
  };
  hit('terminal', 5.4, 2.6, 1, round(0, 5.2, 1.9), 0);
  hit('ideas', 3.6, 2.1, 0.12, round(-60, 6.1, 1.92), -60);
  hit('bench', 2.8, 1.5, 1, round(-108, 5.5, 1.3), -108);
  hit('drone', 1.1, 1.8, 0.7, round(DESK, 4.85, 1.0), DESK);
  hit('letter', 1.1, 1.3, 0.8, round(60, 5.15, 1.4), 60);
  hit('button', 1.3, 2.2, 1.1, round(108, 5.1, 1.3), 108);
  hit('lift', 1.3, 2.3, 0.9, round(-146, 5.8, 1.15), -146);
  hit('map', 2.4, 0.9, 2.4, new THREE.Vector3(0, 1.1, 0), 0);

  const thing = (id: ThingId, name: string, angle: number, label: THREE.Vector3, eye: THREE.Vector3, look: THREE.Vector3): Spot => ({ id, name, angle, label, eye, look });
  const things: Spot[] = [
    thing('terminal', 'Terminal', 0, round(0, 4.7, 1.62), round(0, 3.78, 1.31), round(0, 4.8, 1.21)),
    thing('letter', 'Sealed letter', 60, round(60, 5.0, 1.78), round(60, 3.75, 1.78), round(60, 5.1, 1.5)),
    thing('button', 'Do not press', 108, round(108, 5.0, 1.42), round(108, 3.25, 1.95), round(108, 5.1, 1.42)),
    thing('lift', 'Humming rack', -146, round(-146, 5.5, 2.32), round(-146, 2.9, 1.72), round(-146, 5.8, 1.3)),
    thing('bench', 'Workbench', -108, round(-108, 5.3, 1.72), round(-108, 3.55, 1.72), round(-108, 5.5, 1.2)),
    thing('drone', 'Drone control', DESK, round(DESK, 4.85, 1.9), round(DESK, 2.9, 1.72), round(DESK, 4.85, 1.52)),
    thing('ideas', 'Idea wall', -60, round(-60, 5.9, 2.72), round(-60, 2.55, 1.92), round(-60, 6, 1.84)),
    thing('map', 'The city', 0, new THREE.Vector3(0, 1.08, 0), new THREE.Vector3(0, 2.45, 2.15), new THREE.Vector3(0, 1.02, 0.05)),
  ];

  let painted = -1;
  const approach = (from: number, to: number, seconds: number, dt: number) => (from < to ? Math.min(to, from + dt / seconds) : Math.max(to, from - dt / seconds));
  const lit: Partial<Record<Lamp, number>> = {};
  return {
    scene, things, hits, notes, level, state, letter, button, alarm, lift, crt,
    marks: map.marks,
    /** Switches a lamp on, as an old tube does: a blink first, then steady. */
    light(lamp: Lamp, s: number) {
      lit[lamp] ??= s;
    },
    colours(a: number, b: number) {
      aim.a.set(a);
      aim.b.set(b);
    },
    wakeRobot: (s: number) => (wake.from = s),
    /** Where the camera stands for one note. */
    noteView(i: number) {
      const at = notes[i]!.getWorldPosition(new THREE.Vector3());
      const out = new THREE.Vector3(0, 0, 1).applyQuaternion(board.quaternion);
      return { eye: at.clone().addScaledVector(out, 1.35), look: at };
    },
    step(s: number, dt: number, count: number | null, still = false) {
      for (const lamp of LAMPS) {
        const t = lit[lamp] === undefined ? -1 : s - lit[lamp]!;
        level[lamp] = t < 0 ? 0 : still ? 1 : t < 0.07 ? 0.7 : t < 0.18 ? 0.16 : Math.min(1, 0.55 + (t - 0.18) * 1.1);
      }
      const k = still ? 1 : 1 - Math.exp(-dt * 2.4);
      hue.a.lerp(aim.a, k);
      hue.b.lerp(aim.b, k);
      const quick = (seconds: number) => (still ? 0.0001 : seconds);
      alarm.on = approach(alarm.on, alarm.to, quick(0.5), dt || 1);
      alarm.pulse = still ? 0 : 0.5 + 0.5 * Math.sin(s * 4.6);
      letter.open = approach(letter.open, letter.to, quick(letter.to ? 2.6 : 1.3), dt || 1);
      button.lid = approach(button.lid, button.lidTo, quick(0.7), dt || 1);
      button.down = approach(button.down, button.downTo, quick(0.16), dt || 1);
      lift.open = approach(lift.open, lift.to, quick(RACK[2]), dt || 1);
      if (lift.open !== slid) {
        slid = lift.open;
        for (let i = 0; i < many; i += 3) placeLed(i, slid);
        leds.instanceMatrix.needsUpdate = true;
      }
      follow.forEach((f) => f(s));
      hoops.forEach((hoop) => hoop.material.color.copy(shade('a')).multiplyScalar(0.55 + 0.5 * alarm.pulse * alarm.on));
      spin += ((state.mapHeld ? 0 : 1) - spin) * Math.min(1, dt * 2);
      // Close by it stands still, the way the city lies above
      map.turning.rotation.y = state.mapHeld ? map.turning.rotation.y * Math.exp(-dt * 2.4) : Math.sin(s * 0.08) * 0.6 * spin;
      if (still) map.turning.rotation.y = 0;
      map.tint.cool.value.copy(mapTint.cool).lerp(DANGER, alarm.on);
      map.tint.warm.value.copy(mapTint.warm).lerp(DANGER, alarm.on);
      map.tint.dim.value.copy(mapTint.dim).lerp(DANGER, alarm.on);
      map.move(s, level.map);
      const now = count === null ? Math.floor(s * (LIGHT ? 3 : 6)) : 100000 + count;
      if (now !== painted && level.screens > 0) {
        painted = now;
        screens.paint(s, count, `#${hue.b.getHexString()}`);
      }
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        for (const x of [m.material].flat() as (THREE.Material & { map?: THREE.Texture | null })[]) {
          x?.map?.dispose();
          x?.dispose?.();
        }
      });
      lift.dispose();
      desk.dispose();
      junk.forEach((x) => x.dispose());
    },
  };
}
export type Bunker = ReturnType<typeof buildBunker>;
