import names from '../../samples/screens/names.json';
import * as THREE from 'three';
import { sheet } from '../cinema/posters';
import { DARK_TEAK, GOLD, homeFinish, INK, LEAF, LIGHT_LEAF, NAVY, PAPER, TEAL, TILE, WHITE } from '../furniture';
import { Massing } from '../massing';
import { underLamps } from '../night';
import { type Finish, finished } from '../surfaces';

/** The shop on the street by the clock tower. Everything here is measured from the middle of its floor, with the street in front (+z). */
const GREEN = '#17423a';
const DEEP = '#0f2f29';
const FRAME = '#20282b';
const SHELL = '#eeeae0';
const OAK = '#c99d68';
const CONCRETE = '#b9bab4';
const BRASS = '#e0b04c';
export const shopFinish: Finish = { ...homeFinish, colours: { ...homeFinish.colours, [OAK]: 'wood', [SHELL]: 'plaster', [CONCRETE]: 'stone' } };

/** The inside of the glass front, the floor and the door. */
const FRONT = 3;
const FLOOR = 0.2;
const DOOR = { w: 1.9, h: 2.85 };
/** Lamps under the canopy, for the night. */
export const LAMPS = [-3.7, -1.25, 1.25, 3.7].map((x) => [x, 3.42, 4.05] as const);

/** Someone inside stands here and looks at the shelf. */
export const INSIDE = { eye: [0, 2.05, 2.3], look: [0, 2.3, -1.9], lookTall: [0, 2.3, -1.9] } as const;
export const SHOP_VIEW = { from: [0.3, 0.17, 1], target: [0, 3.55, 1.5], size: [12.5, 10.6] } as const;
/** Up to the door, through it and in. */
export const WAY_IN = [[0.9, 2.1, 9.4], [0.14, 1.95, 6.4], [0, 1.95, 4.2]] as const;

const WARM_WINDOW = new THREE.Color(0xffcf86);

type Draw = CanvasRenderingContext2D;
const FONT = '"Hanken Grotesk Variable", sans-serif';
/** The largest size at which the words fit. */
function fit(c: Draw, words: string, wide: number, size: number, weight = 700) {
  do c.font = `${weight} ${size}px ${FONT}`;
  while (c.measureText(words).width > wide && --size > 9);
  return size;
}

/* ---------- what stands on the street ---------- */

function outside(m: Massing) {
  // Paving in large slabs, with a light line where the shop begins
  m.box(10.8, 0.14, 8.4, 0, 0, 0.9, CONCRETE);
  for (let i = 0; i < 6; i++) m.box(0.025, 0.012, 2, -4.5 + i * 1.8, 0.14, 4.05, '#8f918b');
  m.box(10.8, 0.012, 0.025, 0, 0.14, 4.3, '#8f918b').box(2.2, 0.03, 0.8, 0, 0.14, 3.7, '#3a4245');
  // The ground floor: side and back walls, and corner posts round the glass
  m.box(0.3, 3.6, 6, -4.75, 0.1, 0, SHELL).box(0.3, 3.6, 6, 4.75, 0.1, 0, SHELL).box(9.8, 3.6, 0.3, 0, 0.1, -2.95, SHELL);
  for (const s of [-1, 1]) {
    // Dark ribs give the sides some depth
    for (let i = 0; i < 11; i++) m.box(0.07, 3.5, 0.13, s * 4.93, 0.12, -2.6 + i * 0.29, GREEN);
    m.box(0.22, 3.5, 0.26, s * 4.72, 0.1, FRONT, FRAME);
    m.of('metal').box(0.07, 3.36, 0.14, s * 2.86, 0.14, FRONT, FRAME).box(0.09, 3.36, 0.16, s * 1.0, 0.14, FRONT, FRAME).box(3.7, 0.09, 0.16, s * 2.82, 0.14, FRONT, FRAME).of();
  }
  m.box(9.6, 0.1, 0.2, 0, 3.42, FRONT, FRAME).box(DOOR.w + 0.1, 0.13, 0.24, 0, FLOOR + DOOR.h, FRONT, FRAME);
  // A thin canopy, oak underneath
  m.box(10.1, 0.13, 1.85, 0, 3.6, 3.78, FRAME).box(9.9, 0.045, 1.7, 0, 3.555, 3.76, OAK);
  for (const [x, y, z] of LAMPS) m.of('metal').cylinder(0.11, 0.11, 0.05, x, y + 0.1, z, FRAME, 20).of();
  // The band with the name, in fine upright ribs
  m.box(9.9, 1.05, 0.3, 0, 3.72, FRONT + 0.1, DEEP);
  for (let i = 0; i < 66; i++) m.box(0.07, 1.0, 0.05, -4.875 + i * 0.15, 3.74, FRONT + 0.27, GREEN);
  m.of('metal').box(9.96, 0.05, 0.42, 0, 4.77, FRONT + 0.1, BRASS).of();

  // The floor above, a light box that reaches out a little over the street
  m.box(9.9, 2.75, 6.35, 0, 4.82, 0.15, SHELL);
  m.box(5.7, 1.75, 0.1, -1.75, 5.3, 3.32, FRAME);
  for (let i = 0; i < 3; i++) m.window(1.78, 1.55, -3.6 + i * 1.85, 5.4, 3.33);
  m.box(5.9, 0.07, 0.26, -1.75, 5.23, 3.4, FRAME);
  // Oak slats in front of the study
  m.box(3.1, 2.3, 0.05, 3.1, 5.02, 3.33, '#7b5a35');
  for (let i = 0; i < 17; i++) m.box(0.085, 2.4, 0.15, 1.65 + i * 0.182, 4.97, 3.42, OAK);
  for (const s of [-1, 1]) m.window(1.9, 1.3, s * 4.97, 5.5, -0.6, 'side');
  // A flat roof with a dark edge, sun panels, green boxes and the cooling
  m.box(10.1, 0.24, 6.55, 0, 7.55, 0.15, FRAME).box(9.5, 0.06, 5.95, 0, 7.76, 0.15, '#8d918d');
  for (let i = 0; i < 4; i++) {
    m.of('gloss').tilted(1.35, 0.06, 1.75, -3.6 + i * 1.5, 8.02, -0.9, 0.3, '#1f3b5c').of();
    for (const k of [-1, 0, 1]) m.tilted(0.02, 0.07, 1.75, -3.6 + i * 1.5 + k * 0.42, 8.03, -0.9, 0.3, '#8fa6bd');
    m.box(1.2, 0.36, 0.05, -3.6 + i * 1.5, 7.8, -1.6, FRAME);
  }
  m.box(1.3, 0.75, 1, 3.4, 7.8, -1.4, '#d5d8d4').of('metal').cylinder(0.36, 0.36, 0.04, 3.4, 8.55, -1.4, FRAME, 24).of();
  m.box(4.6, 0.34, 0.5, 2.1, 7.78, 2.4, CONCRETE);
  for (let i = 0; i < 9; i++) m.bush(0.27, 0.1 + i * 0.5, 8.24, 2.4, i % 3 ? LEAF : LIGHT_LEAF, 34);

  // Long low boxes with grass, and a bench to wait on
  m.box(2.5, 0.42, 0.55, -3.35, 0.14, 4.55, CONCRETE);
  for (let i = 0; i < 6; i++) m.bush(0.24, -4.35 + i * 0.4, 0.68, 4.55, i % 2 ? LEAF : LIGHT_LEAF, 46, i % 3 ? undefined : '#f4f0e4');
  m.box(0.62, 0.62, 0.62, 4.6, 0.14, 4.45, CONCRETE).rod([4.6, 0.7, 4.45], [4.6, 1.7, 4.45], 0.045, DARK_TEAK).bush(0.52, 4.6, 2.05, 4.45, LEAF, 150);
  m.of('metal').box(0.16, 0.12, 0.2, -1.55, 3.28, 3.24, '#e9ebe8').cylinder(0.06, 0.06, 0.06, -1.55, 3.22, 3.24, INK, 16).of();
}

/** One half of the door. It slides to the side. */
function leaf(m: Massing) {
  const [w, h] = [DOOR.w / 2, DOOR.h];
  m.of('metal').box(0.05, h, 0.06, -w / 2 + 0.025, 0, 0, FRAME).box(0.05, h, 0.06, w / 2 - 0.025, 0, 0, FRAME).box(w, 0.09, 0.06, 0, 0, 0, FRAME).box(w, 0.07, 0.06, 0, h - 0.07, 0, FRAME).of();
}

/** A screen on a slim stand by the door asks what someone needs. */
function totem(m: Massing) {
  m.of('metal').box(1.16, 0.06, 0.62, 0, 0, 0, FRAME).box(1.06, 2.12, 0.13, 0, 0.06, 0, FRAME).box(1.1, 0.03, 0.15, 0, 2.18, 0, BRASS).of();
}

/* ---------- the room ---------- */

function room(m: Massing) {
  m.box(9.3, 0.06, 5.9, 0, FLOOR - 0.06, 0, OAK);
  for (let i = 0; i < 12; i++) m.box(9.3, 0.006, 0.012, 0, FLOOR, -2.7 + i * 0.48, '#a77f4f');
  m.box(9.3, 4.02, 0.06, 0, FLOOR, -2.78, SHELL).box(0.06, 4.02, 5.8, -4.6, FLOOR, 0, SHELL).box(0.06, 4.02, 5.8, 4.6, FLOOR, 0, SHELL);
  m.box(9.3, 0.1, 5.9, 0, 4.2, 0, '#2a3335');
  // Rails with small spots
  for (const z of [-0.7, 1.2]) {
    m.box(8.2, 0.05, 0.06, 0, 4.12, z, FRAME);
    for (let i = 0; i < 6; i++) m.of('metal').rod([-3.5 + i * 1.4, 4.12, z], [-3.5 + i * 1.4, 3.88, z - 0.14], 0.075, FRAME).of();
  }
  // Green ribs cover the back wall
  m.box(7.4, 3.86, 0.05, 0, FLOOR, -2.73, DEEP);
  for (let i = 0; i < 49; i++) m.box(0.085, 3.84, 0.06, -3.6 + i * 0.15, FLOOR, -2.7, GREEN);
  // Tall plants in the corners, and a low plinth in each window
  for (const x of [-3.98, 3.98]) {
    m.of('stone').cylinder(0.34, 0.26, 0.6, x, FLOOR, -2.25, '#f1eee6', 28).of();
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9;
      m.rod([x, 0.75, -2.25], [x + Math.cos(a) * 0.3, 1.5 + (i % 3) * 0.32, -2.2 + Math.sin(a) * 0.22], 0.016, LEAF).bush(0.23, x + Math.cos(a) * 0.32, 1.6 + (i % 3) * 0.33, -2.2 + Math.sin(a) * 0.22, i % 2 ? LEAF : LIGHT_LEAF, 30);
    }
  }
  m.box(1.9, 0.72, 1.1, -2.85, FLOOR, 2.1, SHELL).box(1.96, 0.05, 1.16, -2.85, 0.92, 2.1, OAK);
  m.box(2.7, 0.72, 1.0, 2.85, FLOOR, 2.15, SHELL).box(2.76, 0.05, 1.06, 2.85, 0.92, 2.15, OAK);
}

/** For wide screens: one long bench with the three products side by side, and the bell on a counter. */
const BENCH = { top: 0.98, z: -1.9, x: [-1.8, -0.02, 1.68], bell: [2.72, 1.05, -1.55] } as const;
function bench(m: Massing) {
  // The top floats on a darker foot
  m.box(4.9, 0.5, 0.95, -0.05, FLOOR, BENCH.z - 0.08, DEEP).box(5.3, 0.34, 1.35, -0.05, 0.58, BENCH.z, SHELL).box(5.34, 0.06, 1.39, -0.05, 0.92, BENCH.z, OAK);
  m.box(0.98, 0.73, 0.98, BENCH.bell[0] + 0.3, FLOOR, BENCH.bell[2], SHELL).box(1.02, 0.07, 1.02, BENCH.bell[0] + 0.3, 0.93, BENCH.bell[2], OAK);
  // A small reader for cards, beside the bell
  m.of('gloss').tilted(0.2, 0.035, 0.32, BENCH.bell[0] + 0.52, 1.07, BENCH.bell[2] + 0.12, 0.35, INK).tilted(0.15, 0.01, 0.14, BENCH.bell[0] + 0.52, 1.105, BENCH.bell[2] + 0.06, 0.35, '#7fd8c0').of();
}

/** For tall screens: a rack with two shelves under the big screen, so all of it still fits in one view. */
const RACK = { shelves: [1.72, 0.6], tops: [1.72, 1.72, 0.6], z: -2.05, x: [-0.68, 0.68, -0.5], bell: [0.82, 0.6, -1.85] } as const;
function rack(m: Massing) {
  for (const x of [-1.36, 1.36]) m.of('metal').box(0.05, 4.0, 0.06, x, FLOOR, RACK.z + 0.55, FRAME).box(0.05, 4.0, 0.06, x, FLOOR, RACK.z - 0.5, FRAME).of();
  for (const y of RACK.shelves) m.box(2.7, 0.07, 1.2, 0, y - 0.07, RACK.z, OAK).of('metal').box(2.76, 0.04, 1.24, 0, y - 0.11, RACK.z, FRAME).of();
  m.box(2.6, 0.28, 1.05, 0, FLOOR, RACK.z, DEEP);
}

function counterBell(m: Massing) {
  m.of('metal').cylinder(0.2, 0.22, 0.045, 0, 0, 0, FRAME, 36).mesh(new THREE.SphereGeometry(0.18, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.05, 0, BRASS).cylinder(0.028, 0.028, 0.07, 0, 0.225, 0, BRASS, 14).of();
}

/* ---------- the products ---------- */

const ALU = '#8d959b';
/** Business websites: the customer's own page on a laptop, and the same page on a phone. */
function laptop(m: Massing) {
  m.of('metal').box(1.72, 0.05, 1.08, -0.2, 0, 0.3, ALU).box(1.5, 0.008, 0.5, -0.2, 0.05, 0.12, '#23282d').box(0.56, 0.006, 0.34, -0.2, 0.05, 0.6, '#a4abb0').tilted(1.78, 1.16, 0.035, -0.2, 0.64, -0.34, -0.2, '#23282d').rod([-0.95, 0.06, -0.24], [0.55, 0.06, -0.24], 0.03, '#23282d').of();
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) m.box(0.1, 0.008, 0.085, -0.87 + k * 0.122, 0.058, -0.05 + r * 0.112, '#3c444b');
  m.of('metal').tilted(0.46, 0.93, 0.045, 0.98, 0.5, 0.3, -0.16, '#23282d').box(0.34, 0.03, 0.3, 0.98, 0, 0.22, ALU).rod([0.98, 0.02, 0.12], [0.98, 0.42, 0.24], 0.022, ALU).of();
}
/** 3D websites: a small city under glass. */
function globe(m: Massing) {
  m.of('metal').turned([[0, 0], [0.84, 0], [0.86, 0.03], [0.86, 0.25], [0.8, 0.3], [0, 0.3]], 0, 0, 0, FRAME, 64).turned([[0.76, 0.3], [0.8, 0.31], [0.8, 0.36], [0.74, 0.38]], 0, 0, 0, BRASS, 64).of();
}
function tinyCity(m: Massing) {
  m.of('gloss').cylinder(0.74, 0.74, 0.03, 0, 0.36, 0, '#3f86a0', 48).of('grass').cylinder(0.67, 0.6, 0.1, 0, 0.38, 0, '#86a866', 48).of();
  // A road round the middle, with cars on it
  m.of('paint').mesh(new THREE.RingGeometry(0.27, 0.34, 48).rotateX(-Math.PI / 2), 0, 0.485, 0, '#5d666a').of();
  for (const [a, c] of [[0.4, TILE], [2.4, PAPER], [4.3, GOLD]] as const) m.at(Math.cos(a) * 0.305, 0.487, Math.sin(a) * 0.305, 90 - (a * 180) / Math.PI, (o) => o.box(0.075, 0.025, 0.035, 0, 0, 0, c).box(0.04, 0.02, 0.031, 0, 0.025, 0, NAVY));
  // The clock tower
  m.box(0.15, 0.62, 0.15, 0, 0.48, 0, '#d8b98c').box(0.18, 0.03, 0.18, 0, 1.08, 0, WHITE).cylinder(0, 0.13, 0.19, 0, 1.11, 0, TILE, 4);
  for (const [x, z] of [[0, 0.077], [0, -0.077]] as const) m.box(0.09, 0.09, 0.006, x, 0.95, z, PAPER);
  // Offices with rows of windows, and houses with roofs
  for (const [x, z, w, h, c] of [[0.42, -0.24, 0.17, 0.5, '#cfe0e4'], [0.27, -0.45, 0.15, 0.36, SHELL], [-0.28, -0.44, 0.17, 0.42, '#e0a68d'], [-0.5, 0.02, 0.15, 0.31, '#eab65a']] as const) {
    m.box(w, h, w, x, 0.48, z, c).box(w + 0.02, 0.02, w + 0.02, x, 0.48 + h, z, FRAME);
    for (let y = 0.54; y < 0.44 + h; y += 0.07) m.box(w * 0.82, 0.032, w + 0.008, x, y, z, NAVY).box(w + 0.008, 0.032, w * 0.82, x, y, z, NAVY);
  }
  for (const [x, z, c] of [[-0.38, 0.32, WHITE], [-0.1, 0.5, '#7fb3c8'], [0.22, 0.46, '#eab65a'], [0.47, 0.14, WHITE], [0.4, 0.34, '#e3a08a']] as const) m.box(0.15, 0.11, 0.13, x, 0.48, z, c).roof(0.19, 0.075, 0.17, x, 0.59, z, TILE).box(0.03, 0.06, 0.006, x, 0.48, z + 0.066, DARK_TEAK).box(0.03, 0.03, 0.006, x + 0.045, 0.53, z + 0.066, NAVY);
  for (const [x, z] of [[-0.55, 0.2], [0.06, 0.6], [0.04, -0.55], [0.6, -0.05], [-0.24, 0.45], [-0.46, -0.22], [0.13, 0.16], [-0.14, -0.14], [0.55, -0.3], [-0.52, -0.33]] as const) m.rod([x, 0.47, z], [x, 0.54, z], 0.012, DARK_TEAK).bush(0.062, x, 0.58, z, LEAF, 22);
}
function tinyPlane(m: Massing) {
  m.of('gloss').rod([-0.11, 0, 0], [0.09, 0, 0], 0.02, WHITE).rod([0.09, 0, 0], [0.125, 0, 0], 0.02, WHITE, 0.006).of();
  m.box(0.05, 0.008, 0.26, 0.01, -0.004, 0, WHITE).box(0.03, 0.007, 0.1, -0.095, 0.008, 0, TILE).box(0.04, 0.05, 0.008, -0.095, 0.01, 0, TILE);
}
/** Shop systems: a touch screen, a scanner, a card reader and a receipt printer, among counted boxes. */
function till(m: Massing) {
  // The screen on its foot
  m.of('metal').box(0.62, 0.04, 0.5, -0.12, 0, -0.05, FRAME).tilted(0.12, 0.62, 0.05, -0.12, 0.33, -0.16, -0.12, ALU).tilted(1.16, 0.75, 0.05, -0.12, 0.78, -0.06, -0.22, '#1d2327').of();
  // The printer, with a receipt coming out
  m.of('gloss').box(0.38, 0.3, 0.42, -0.86, 0, 0.18, SHELL).box(0.3, 0.02, 0.05, -0.86, 0.29, 0.2, INK).of('paint').tilted(0.26, 0.34, 0.006, -0.86, 0.46, 0.2, -0.12, PAPER).of();
  for (let i = 0; i < 4; i++) m.tilted([0.18, 0.2, 0.14, 0.18][i]!, 0.014, 0.004, -0.86, 0.57 - i * 0.055, 0.19 + i * 0.007, -0.12, '#6d7478');
  // The card reader, and the scanner in its stand
  m.of('gloss').tilted(0.22, 0.04, 0.4, 0.18, 0.09, 0.55, 0.3, INK).tilted(0.17, 0.012, 0.13, 0.18, 0.155, 0.46, 0.3, '#7fd8c0').of();
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) m.tilted(0.04, 0.012, 0.035, 0.125 + k * 0.055, 0.11 - r * 0.017, 0.58 + r * 0.053, 0.3, '#dfe4e3');
  m.of('gloss').cylinder(0.1, 0.12, 0.03, -0.35, 0, 0.5, FRAME, 24).rod([-0.35, 0.03, 0.5], [-0.35, 0.3, 0.42], 0.028, INK).tilted(0.13, 0.09, 0.26, -0.35, 0.35, 0.47, 0.35, INK).tilted(0.1, 0.055, 0.012, -0.35, 0.305, 0.6, 0.35, TILE).of();
  // Boxes with a label and a bar code
  for (const [x, y, z, w, c] of [[0.76, 0, 0.12, 0.46, '#c99a62'], [0.78, 0.415, 0.08, 0.36, TEAL], [0.74, 0, -0.42, 0.44, '#d6ae78'], [0.42, 0, -0.5, 0.3, GOLD]] as const) {
    m.of('paint').box(w, w * 0.9, w, x, y, z, c).box(w * 0.14, w * 0.905, w * 1.01, x, y, z, '#efe0bd').box(w * 0.4, w * 0.3, 0.008, x + w * 0.24, y + w * 0.14, z + w / 2 + 0.006, PAPER).of();
    for (let i = 0; i < 6; i++) m.box(w * (i % 2 ? 0.018 : 0.034), w * 0.17, 0.004, x + w * (0.12 + i * 0.048), y + w * 0.21, z + w / 2 + 0.012, INK);
  }
}

/* ---------- what is written on things ---------- */

const EMPTY = 'Your business';
/** Pictures of the sample websites, made by scripts/sample-screens.mjs, and the place of the name in each. */
const SCREENS = import.meta.glob<string>('../../samples/screens/*.webp', { eager: true, query: '?url', import: 'default' });
const SPOTS = names as Record<string, { x: number; y: number; size: number; weight: string; type: string; colour: string; middle: boolean }>;

/** Draws the sample website for one kind of screen, with the name of whoever is in the shop on it. A picture is fetched when it is needed first. */
function sampleScreen(screen: 'wide' | 'phone', ready: () => void) {
  const pictures = new Map<string, HTMLImageElement>();
  let near = false;
  let last: [HTMLCanvasElement, string, string] | null = null;
  const draw = (el: HTMLCanvasElement, name: string, kind: string) => {
    last = [el, name, kind];
    const c = el.getContext('2d')!;
    const id = `${kind}-${screen}`;
    const at = SPOTS[id]!;
    let picture = pictures.get(id);
    if (!picture && near) {
      pictures.set(id, (picture = new Image()));
      const again = () => last && `${last[2]}-${screen}` === id && (draw(...last), ready());
      // The name uses the type of that website, which may still be on its way
      picture.onload = () => void document.fonts.load(`${at.weight} ${at.size}px "${at.type}"`).then(again, again);
      picture.src = SCREENS[`../../samples/screens/${id}.webp`]!;
    }
    if (!picture?.complete || !picture.naturalWidth) {
      c.fillStyle = '#d9d6cf';
      c.fillRect(0, 0, el.width, el.height);
      return;
    }
    c.drawImage(picture, 0, 0, el.width, el.height);
    c.textAlign = at.middle ? 'center' : 'left';
    c.textBaseline = 'alphabetic';
    c.fillStyle = at.colour;
    let size = at.size;
    const wide = screen === 'phone' ? 230 : 460;
    do c.font = `${at.weight} ${size}px "${at.type}"`;
    while (c.measureText(name).width > wide && --size > 12);
    c.fillText(name, at.x, at.y);
  };
  return {
    draw,
    /** Someone came near, so the pictures are worth fetching. */
    start() {
      if (near) return;
      near = true;
      if (last) draw(...last);
    },
  };
}
function paintPlaque(el: HTMLCanvasElement, name: string) {
  const c = el.getContext('2d')!;
  c.fillStyle = '#14191b';
  c.fillRect(0, 0, 640, 128);
  c.fillStyle = '#ffdf9a';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  fit(c, name, 580, 78, 600);
  c.fillText(name, 320, 68);
}
function paintTill(el: HTMLCanvasElement, name: string) {
  const c = el.getContext('2d')!;
  const box = (x: number, y: number, w: number, h: number, colour: string, r = 0) => { c.fillStyle = colour; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const write = (words: string, x: number, y: number, wide: number, size: number, colour: string, weight = 500) => { fit(c, words, wide, size, weight); c.fillStyle = colour; c.fillText(words, x, y); };
  c.textAlign = 'left';
  c.textBaseline = 'middle';
  box(0, 0, 896, 560, '#f3f5f2');
  box(0, 0, 896, 84, '#17423a');
  write(name, 32, 44, 560, 38, '#ffffff', 600);
  box(710, 24, 154, 38, '#2f7f6b', 19);
  write('New sale', 740, 44, 110, 23, '#ffffff', 600);
  // What is on the shelf. The last one is running low
  write('Stock', 32, 126, 300, 30, '#1c2a30', 600);
  ([['On the shelf', '#2f8f74', 0.86], ['In the store', '#2f8f74', 0.6], ['Running low', '#d8902c', 0.18]] as const).forEach(([words, colour, part], i) => {
    const y = 160 + i * 90;
    box(32, y, 500, 78, '#ffffff', 12);
    write(words, 52, y + 26, 300, 25, '#33413d');
    box(52, y + 50, 460, 13, '#e2e8e3', 7);
    box(52, y + 50, 460 * part, 13, colour, 7);
  });
  // The sale on the right, with plain lines instead of made-up prices
  box(556, 108, 308, 420, '#ffffff', 14);
  write('This sale', 580, 144, 240, 28, '#1c2a30', 600);
  for (let i = 0; i < 4; i++) {
    box(580, 182 + i * 50, 34, 34, ['#f0d9b0', '#dfe9e2', '#f2cdbf', '#cfe0ea'][i]!, 7);
    box(628, 188 + i * 50, [118, 90, 130, 100][i]!, 10, '#b9c4bf', 5);
    box(628, 205 + i * 50, 60, 7, '#dde3df', 4);
    box(794, 193 + i * 50, 46, 10, '#8b9994', 5);
  }
  box(580, 396, 260, 2, '#d5dcd7');
  box(580, 442, 260, 62, '#17423a', 12);
  write('Print receipt', 624, 474, 200, 27, '#ffffff', 600);
  box(32, 446, 240, 82, '#e3ece6', 12);
  box(292, 446, 240, 82, '#e3ece6', 12);
  write('Repairs', 60, 488, 180, 27, '#17423a', 600);
  write('Reports', 320, 488, 180, 27, '#17423a', 600);
}
/** The two lit panels beside the big screen. Their full words are on the page (src/shop.ts). */
const paintPanel = (title: string, lines: string[], numbered: boolean) => (el: HTMLCanvasElement) => {
  const c = el.getContext('2d')!;
  const back = c.createLinearGradient(0, 0, 0, 800);
  back.addColorStop(0, '#1a4e43');
  back.addColorStop(1, '#0d2822');
  c.fillStyle = back;
  c.fillRect(0, 0, 740, 800);
  c.textAlign = 'left';
  c.textBaseline = 'middle';
  c.fillStyle = '#fff6e0';
  fit(c, title, 640, 66, 600);
  c.fillText(title, 52, 86);
  c.fillStyle = '#e0b04c';
  c.fillRect(52, 142, 636, 4);
  lines.forEach((words, i) => {
    const y = 234 + i * 148;
    if (numbered && i) {
      c.fillStyle = '#e0b04c';
      c.fillRect(94, y - 104, 4, 60);
    }
    c.fillStyle = '#f4cf7e';
    c.beginPath();
    c.arc(96, y, 44, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle = '#12332c';
    if (numbered) {
      c.font = `700 52px ${FONT}`;
      c.textAlign = 'center';
      c.fillText(String(i + 1), 96, y + 4);
      c.textAlign = 'left';
    } else {
      c.lineWidth = 10;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(76, y + 2);
      c.lineTo(91, y + 17);
      c.lineTo(117, y - 14);
      c.stroke();
    }
    c.fillStyle = '#ffffff';
    fit(c, words, 510, numbered ? 66 : 52, 500);
    c.fillText(words, 172, y + 3);
  });
};
const letterOf = (glow: boolean) => (words: string) => (el: HTMLCanvasElement) => {
  const c = el.getContext('2d')!;
  fit(c, words, 1080, 124, 600);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  if (glow) {
    c.shadowColor = '#ffc45e';
    c.shadowBlur = 38;
  }
  const gold = c.createLinearGradient(0, 40, 0, 170);
  gold.addColorStop(0, '#fff3cf');
  gold.addColorStop(1, '#efc05c');
  c.fillStyle = gold;
  c.fillText(words, 640, 106);
};
/** The screen by the door. */
const paintNeeds = (el: HTMLCanvasElement) => {
  const c = el.getContext('2d')!;
  const back = c.createLinearGradient(0, 0, 0, 1000);
  back.addColorStop(0, '#17483d');
  back.addColorStop(1, '#0c211c');
  c.fillStyle = back;
  c.fillRect(0, 0, 512, 1000);
  c.textAlign = 'left';
  c.textBaseline = 'middle';
  c.fillStyle = '#fff6e0';
  c.font = `600 80px ${FONT}`;
  ['What do', 'you need?'].forEach((w, i) => c.fillText(w, 46, 122 + i * 88));
  ['A website', 'Something new', 'Stock control'].forEach((w, i) => {
    const y = 330 + i * 176;
    c.fillStyle = ['#e9bd5c', '#f4eee0', '#f4eee0'][i]!;
    c.beginPath();
    c.roundRect(40, y, 432, 146, 26);
    c.fill();
    c.fillStyle = '#17302a';
    c.font = `600 45px ${FONT}`;
    c.fillText(w, 72, y + 75);
  });
  c.fillStyle = '#9fd9c4';
  c.font = `500 36px ${FONT}`;
  c.fillText('Come in and have a look', 46, 922, 420);
};
const paintOpen = (open: boolean) => (el: HTMLCanvasElement) => {
  const c = el.getContext('2d')!;
  c.fillStyle = '#12191a';
  c.fillRect(0, 0, 512, 288);
  c.strokeStyle = open ? '#7be0b4' : '#f0b76a';
  c.lineWidth = 8;
  c.beginPath();
  c.roundRect(16, 16, 480, 256, 34);
  c.stroke();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = open ? '#a9f3d2' : '#ffd6a0';
  if (open) {
    c.font = `700 142px ${FONT}`;
    c.fillText('Open', 256, 150);
  } else {
    c.font = `700 96px ${FONT}`;
    c.fillText('Closed', 256, 96);
    c.font = `500 38px ${FONT}`;
    c.fillText('but you can still', 256, 176);
    c.fillText('leave a note', 256, 220);
  }
};

/** What hangs on the wall over the bench. */
export type Panel = 'demo' | 'steps' | 'always';
export type ShopHit = { product: string } | Panel | 'bell' | 'door' | 'needs';

export interface Shop {
  group: THREE.Group;
  /** Which arrangement fits the screen. */
  arrange(tall: boolean): void;
  /** Where the names of the products and of the bell hang, in the shop's own measures. */
  spots(): { id: string; at: THREE.Vector3 }[];
  near(ray: THREE.Raycaster, inside: boolean): ShopHit | null;
  /** How far the door is open, 0 to 1. */
  door(open: number): void;
  /** Takes a product off the shelf, to this spot, or puts it back. */
  lift(id: string | null, to?: THREE.Vector3, size?: number): void;
  /** Puts more light on one product. */
  suggest(id: string | null): void;
  name(words: string): void;
  /** Which kind of business the sample website is for. */
  kind(id: string): void;
  /** Where something on the wall hangs, and how large it is. */
  panel(id: Panel): { at: THREE.Vector3; w: number; h: number };
  ring(): void;
  /** `dark` turns the sign on the door, `glow` is how much the lamps outside shine, and `away` how far the camera is. Says whether something other than the snow globes is moving. */
  move(seconds: number, dark: boolean, glow: number, away: number, still: boolean): boolean;
}

export function buildShop(title: string, { ids, steps, always }: { ids: string[]; steps: string[]; always: string[] }, changed: () => void): Shop {
  const group = new THREE.Group();
  /** Lamps shine in here day and night, without a real light that every wall of the city would have to be worked out for. */
  const paints: { light: { value: number }; base: number }[] = [];
  const paint = (base: number, outdoors = false) => {
    const material = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }));
    if (outdoors) return { material: underLamps(material), light: { value: 0 } };
    const light = { value: base };
    const before = material.onBeforeCompile;
    material.onBeforeCompile = (shader, renderer) => {
      before.call(material, shader, renderer);
      shader.uniforms.uShopLight = light;
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uShopLight;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.92, 0.78) * uShopLight * (0.72 + 0.28 * inverseTransformDirection(normal, viewMatrix).y);');
    };
    material.customProgramCacheKey = () => 'in the shop';
    paints.push({ light, base });
    return { material, light };
  };
  const pane = new THREE.MeshStandardMaterial({ color: 0xcfe6e4, roughness: 0.06, transparent: true, opacity: 0.14, depthWrite: false });
  const make = (build: (m: Massing) => void, material: THREE.Material) => {
    const m = new Massing(shopFinish);
    build(m);
    return m.build(material, pane);
  };
  const board = (w: number, h: number, map: THREE.Texture, own: number) => {
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.6, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: own }));
    return o;
  };

  /* ---------- the street side ---------- */
  const street = paint(0, true).material;
  /** Lines of light. They have no shade of their own, by day or by night. */
  const led = (w: number, h: number, d: number, x: number, y: number, z: number, material: THREE.Material = warm) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    o.position.set(x, y, z);
    return o;
  };
  const warm = new THREE.MeshBasicMaterial({ color: 0xfff0cf });
  for (const s of [-1, 1]) {
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.2), pane);
    glass.position.set(s * 2.8, 1.82, FRONT + 0.02);
    glass.renderOrder = 3;
    group.add(glass);
  }
  group.add(led(10.0, 0.035, 0.02, 0, 3.615, 4.71), led(9.4, 0.02, 0.05, 0, 0.16, FRONT + 0.16));
  // The name stands a little in front of the ribs, with its light behind it
  const plate = (glow: boolean, z: number) => {
    const o = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.09), new THREE.MeshBasicMaterial({ map: sheet(1280, 212, letterOf(glow)(title), changed), transparent: true, depthWrite: false }));
    o.position.set(0, 4.25, FRONT + z);
    o.renderOrder = glow ? 1 : 2;
    group.add(o);
    return o;
  };
  const halo = plate(true, 0.305);
  halo.material.blending = THREE.AdditiveBlending;
  plate(false, 0.36);
  const sign = make(totem, street);
  sign.position.set(2.2, 0.14, 5.0);
  sign.rotation.y = -0.16;
  const needs = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.95), new THREE.MeshBasicMaterial({ map: sheet(512, 1000, paintNeeds, changed) }));
  needs.position.set(0, 1.12, 0.07);
  sign.add(needs);
  group.add(sign);

  /** The two halves of the door, left and right. */
  const halves = [-1, 1].map((side) => {
    const half = make(leaf, street);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(DOOR.w / 2 - 0.08, DOOR.h - 0.14), pane);
    glass.position.y = DOOR.h / 2;
    glass.renderOrder = 3;
    half.add(glass);
    half.position.set((side * DOOR.w) / 4, FLOOR, FRONT + 0.02);
    group.add(half);
    return { half, side };
  });
  /** One side says open, the other closed. */
  const flip = new THREE.Group();
  const face = (open: boolean) => new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.45), new THREE.MeshBasicMaterial({ map: sheet(512, 288, paintOpen(open), changed) }));
  const [openSide, shutSide] = [face(true), face(false)];
  shutSide.rotation.y = Math.PI;
  openSide.position.z = 0.012;
  shutSide.position.z = -0.012;
  flip.add(make((m) => m.of('metal').box(0.84, 0.49, 0.018, 0, -0.245, 0, FRAME).of(), street), openSide, shutSide);
  flip.position.set(-1.6, 1.95, FRONT + 0.16);
  group.add(flip);
  // The bell over the door
  const doorBell = new THREE.Group();
  doorBell.add(make((m) => m.of('metal').turned([[0.03, 0], [0.09, -0.04], [0.11, -0.13], [0.16, -0.2], [0.14, -0.2], [0.09, -0.12]], 0, 0, 0, BRASS, 24).of(), street));
  doorBell.position.set(0.5, 3.36, FRONT - 0.24);
  group.add(doorBell);

  /* ---------- the room ---------- */
  const walls = paint(0.66).material;
  const roomShape = make(room, walls);
  group.add(roomShape);
  const sets = [make(bench, walls), make(rack, walls)];
  group.add(...sets);
  const bell = make(counterBell, paint(0.5).material);
  group.add(bell);
  // Light in the ceiling, under the edge of the bench and behind the shelves
  roomShape.add(...[-2.4, 0, 2.4].map((x) => led(0.07, 0.03, 4.8, x, 4.18, -0.1)), led(7.3, 0.03, 0.05, 0, 4.13, -2.62));
  sets[0]!.add(led(5.2, 0.03, 0.03, -0.05, 0.57, BENCH.z + 0.62), led(1.0, 0.03, 0.03, BENCH.bell[0] + 0.3, 0.91, BENCH.bell[2] + 0.5));
  sets[1]!.add(...RACK.shelves.map((y) => led(2.6, 0.02, 0.03, 0, y - 0.125, RACK.z + 0.6)));

  /** From far above nobody can make out what is in the windows, so only their light is drawn. */
  const light = new THREE.MeshBasicMaterial({ color: 0xb99a63 });
  const far = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 3.3), light);
  far.position.set(0, 1.8, FRONT - 0.12);
  far.visible = false;
  const outsideOnly = new Set<THREE.Object3D>([...group.children.filter((o) => ![...sets, bell].includes(o as THREE.Group) && o !== roomShape), far]);
  group.add(far);

  /* ---------- the products ---------- */
  const shapes: Record<string, (m: Massing) => void> = { 'business-websites': laptop, '3d-websites': globe, 'shop-systems': till };
  const painted: { map: THREE.CanvasTexture; paint: (el: HTMLCanvasElement, name: string, kind: string) => void }[] = [];
  let [shown, kind] = [EMPTY, 'shop'];
  const named = (w: number, h: number, draw: (el: HTMLCanvasElement, name: string, kind: string) => void) => {
    const map = sheet(w, h, (el) => draw(el, shown, kind), changed);
    painted.push({ map, paint: draw });
    return map;
  };
  const websites = (['wide', 'phone'] as const).map((screen) => sampleScreen(screen, () => {
    painted.forEach((p) => p.map.needsUpdate = true);
    changed();
  }));
  const pageMap = named(1280, 800, websites[0]!.draw);
  const turning: { city: THREE.Object3D; plane: THREE.Object3D }[] = [];
  const dome = new THREE.MeshPhysicalMaterial({ color: 0xe2f4fa, transparent: true, opacity: 0.16, roughness: 0.03, clearcoat: 1, depthWrite: false });
  const products = ids.map((id, n) => {
    const { material, light } = paint(0.5);
    const g = make(shapes[id] ?? till, material);
    if (id === 'business-websites') {
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 1.05), new THREE.MeshBasicMaterial({ map: pageMap }));
      screen.position.set(-0.2, 0.64, -0.34).add(new THREE.Vector3(0, 0, 0.024).applyEuler(new THREE.Euler(-0.2, 0, 0)));
      screen.rotation.x = -0.2;
      const phone = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.868), new THREE.MeshBasicMaterial({ map: named(390, 806, websites[1]!.draw) }));
      phone.position.set(0.98, 0.5, 0.3).add(new THREE.Vector3(0, 0, 0.028).applyEuler(new THREE.Euler(-0.16, 0, 0)));
      phone.rotation.x = -0.16;
      g.add(screen, phone);
    } else if (id === '3d-websites') {
      const city = new THREE.Group();
      city.add(make(tinyCity, material));
      const plane = make(tinyPlane, material);
      g.add(city, plane);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.86, 40, 28), dome);
      glass.position.y = 0.94;
      glass.renderOrder = 2;
      // The sign bends round the foot, and light comes out from under it
      const plaque = new THREE.Mesh(new THREE.CylinderGeometry(0.868, 0.868, 0.19, 40, 1, true, -0.55, 1.1), new THREE.MeshBasicMaterial({ map: named(640, 128, paintPlaque) }));
      plaque.position.y = 0.145;
      const glow = new THREE.Mesh(new THREE.TorusGeometry(0.775, 0.014, 8, 80).rotateX(Math.PI / 2), warm);
      glow.position.y = 0.385;
      g.add(glass, plaque, glow);
      turning.push({ city, plane });
    } else if (id === 'shop-systems') {
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.6875), new THREE.MeshBasicMaterial({ map: named(896, 560, paintTill) }));
      screen.position.set(-0.12, 0.78, -0.06).add(new THREE.Vector3(0, 0, 0.03).applyEuler(new THREE.Euler(-0.22, 0, 0)));
      screen.rotation.x = -0.22;
      g.add(screen);
    }
    // A ring of light marks its place on the shelf
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.88, 0.94, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe2a6, transparent: true, opacity: 0.5, depthWrite: false }));
    group.add(g, ring);
    return { id, g, light, ring, n, home: new THREE.Vector3(), size: 0.92, up: 0, wants: 0, away: new THREE.Vector3(), near: 1 };
  });
  // While a product is held up, the shelf behind it steps back into the dark
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ color: 0x0c1512, transparent: true, opacity: 0, depthWrite: false }));
  veil.position.set(0, 1.8, -0.62);
  veil.visible = false;
  group.add(veil);

  // The same snow globe and laptop again in the windows, seen from the street
  const show = (id: string, x: number, y: number, z: number, size: number, turn = 0) => {
    const from = products.find((p) => p.id === id);
    if (!from) return;
    const g = from.g.clone();
    g.position.set(x, y, z);
    g.scale.setScalar(size);
    g.rotation.y = turn;
    group.add(g);
    return g;
  };
  const inWindow = show('3d-websites', -2.85, 0.97, 2.05, 1.12);
  if (inWindow) {
    const [city, plane] = inWindow.children.filter((o) => o.type === 'Group');
    turning.push({ city: city!, plane: plane! });
  }
  show('business-websites', 2.35, 0.97, 2.05, 0.78, 0.1);
  show('shop-systems', 3.65, 0.97, 2.05, 0.62, -0.12);
  // The big screen, and a lit panel on each side of it
  const hang = (w: number, h: number, map: THREE.Texture) => {
    const g = new THREE.Group();
    const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map }));
    front.position.z = 0.045;
    g.add(make((m) => m.of('metal').box(w + 0.07, h + 0.07, 0.07, 0, -h / 2 - 0.035, 0, FRAME).of(), walls), front, led(w + 0.12, 0.02, 0.02, 0, h / 2 + 0.06, -0.02), led(w + 0.12, 0.02, 0.02, 0, -h / 2 - 0.06, -0.02));
    group.add(g);
    return { g, w, h };
  };
  const panels: Record<Panel, ReturnType<typeof hang>> = {
    demo: hang(2.72, 1.7, pageMap),
    steps: hang(1.5, 1.62, sheet(740, 800, paintPanel('How it works', steps, true), changed)),
    always: hang(1.5, 1.62, sheet(740, 800, paintPanel('You always get', always, false), changed)),
  };

  let tall: boolean | null = null;
  let [lit, flipped, rang, last]: [string | null, number, number, number] = [null, -1, -9, 0];

  const repaint = () => {
    painted.forEach(({ map, paint: draw }) => {
      draw(map.image as HTMLCanvasElement, shown, kind);
      map.needsUpdate = true;
    });
    changed();
  };
  const shop: Shop = {
    group,
    arrange(is) {
      if (is === tall) return;
      tall = is;
      sets[0]!.visible = !is;
      sets[1]!.visible = is;
      products.forEach((p) => {
        if (is) p.home.set(RACK.x[p.n]!, RACK.tops[p.n]!, RACK.z);
        else p.home.set(BENCH.x[p.n]!, BENCH.top + 0.01, BENCH.z);
        p.size = is ? 0.56 : 0.72;
        p.ring.position.copy(p.home).setY(p.home.y + 0.012);
        p.ring.scale.setScalar(p.size);
      });
      panels.demo.g.position.set(0, is ? 3.42 : 3.2, is ? RACK.z + 0.3 : -2.6);
      panels.demo.g.scale.setScalar(is ? 0.76 : 1);
      // On a tall screen there is no room beside the rack, so they hang on the wall behind and are seen when someone asks for them
      panels.steps.g.position.set(is ? -2.35 : -2.3, is ? 2.4 : 3.2, -2.6);
      panels.always.g.position.set(is ? 2.35 : 2.3, is ? 2.4 : 3.2, -2.6);
      const [x, y, z] = is ? RACK.bell : BENCH.bell;
      bell.position.set(x, y, z);
    },
    spots: () => [
      // On the edge of the shelf, like the labels in any shop
      ...products.map((p) => ({ id: p.id, at: new THREE.Vector3(p.home.x, p.home.y - (tall ? 0.2 : 0.42), p.home.z + 0.68) })),
      ...(tall ? (['demo'] as const) : (['demo', 'steps', 'always'] as const)).map((id) => ({ id, at: panels[id].g.position.clone().add(new THREE.Vector3(0, (-panels[id].h / 2) * panels[id].g.scale.y - (tall ? 0.3 : 0.42), 0.1)) })),
      { id: 'bell', at: bell.position.clone().add(new THREE.Vector3(0, tall ? -0.2 : -0.36, 0.5)) },
    ],
    near(ray, inside) {
      const under = (o: THREE.Object3D) => !!ray.intersectObject(o, true)[0];
      if (!inside) return under(sign) ? 'needs' : under(group) ? 'door' : null;
      if (under(bell)) return 'bell';
      const things: { what: ShopHit; o: THREE.Object3D }[] = [...products.map((p) => ({ what: { product: p.id }, o: p.g })), ...(Object.keys(panels) as Panel[]).map((what) => ({ what, o: panels[what].g }))];
      const hit = things.map(({ what, o }) => ({ what, d: ray.intersectObject(o, true)[0]?.distance ?? Infinity })).sort((x, y) => x.d - y.d)[0]!;
      return hit.d < Infinity ? hit.what : null;
    },
    door(open) {
      // Each half slides behind the window beside it
      halves.forEach(({ half, side }) => (half.position.x = side * (DOOR.w / 4 + open * (DOOR.w / 2 - 0.08))));
    },
    lift(id, to, size = 1) {
      products.forEach((p) => {
        p.wants = p.id === id ? 1 : 0;
        if (p.id !== id || !to) return;
        p.away.copy(to);
        p.near = size;
      });
    },
    suggest: (id) => void (lit = id),
    name(words) {
      shown = words.trim() || EMPTY;
      repaint();
    },
    kind(id) {
      kind = id;
      repaint();
    },
    panel(id) {
      const { g, w, h } = panels[id];
      return { at: g.position.clone(), w: w * g.scale.x, h: h * g.scale.y };
    },
    ring: () => void (rang = last),
    move(s, dark, glow, away, still) {
      const step = Math.min(0.1, Math.max(0, s - last));
      last = s;
      let busy = false;
      const distant = away > 78;
      if (far.visible !== distant) {
        far.visible = distant;
        indoors.forEach((o) => (o.visible = !distant));
        sets.forEach((o, n) => (o.visible = !distant && tall === !!n));
      }
      if (distant) {
        light.color.setHex(0x8d7a56).lerp(WARM_WINDOW, glow);
        return false;
      }
      websites.forEach((w) => w.start());
      const towards = (from: number, to: number, pace: number) => {
        const next = still || Math.abs(to - from) < 0.002 ? to : from + (to - from) * (1 - Math.exp(-step * pace));
        if (next !== to) busy = true;
        return next;
      };
      const evening = 0.32 * glow;
      paints.forEach((p) => {
        const mine = products.find((x) => x.light === p.light);
        const extra = mine && (lit === mine.id || mine.wants) ? 0.34 : lit || products.some((x) => x.wants) ? -0.2 : 0;
        p.light.value = towards(p.light.value, Math.max(0.1, p.base + evening + extra), 4);
      });
      if (!still) turning.forEach(({ city, plane }) => {
        city.rotation.y = s * 0.22;
        const a = -s * 0.7;
        plane.position.set(Math.cos(a) * 0.5, 1.22 + Math.sin(s * 0.9) * 0.04, Math.sin(a) * 0.5);
        plane.rotation.y = -a - Math.PI / 2 + Math.PI;
      });
      else turning.forEach(({ plane }) => plane.position.set(0.4, 1.24, 0.3));
      let held = 0;
      products.forEach((p) => {
        p.up = towards(p.up, p.wants, 3.4);
        const k = p.up * p.up * (3 - 2 * p.up);
        // Up first, then towards whoever is looking
        p.g.position.lerpVectors(p.home, p.away, k).y += Math.sin(k * Math.PI) * 0.22;
        p.g.scale.setScalar(p.size + (p.near - p.size) * k);
        held = Math.max(held, k);
        p.ring.material.opacity += ((lit === p.id ? 1 : 0.42) - p.ring.material.opacity) * (still ? 1 : Math.min(1, step * 4));
        p.g.rotation.y = still ? 0 : Math.sin(s * 0.55) * 0.2 * k;
      });
      veil.visible = held > 0.01;
      veil.material.opacity = held * 0.8;
      flipped = flipped < 0 ? +dark : towards(flipped, +dark, 3);
      flip.rotation.y = flipped * Math.PI;
      const swing = Math.max(0, 1 - (s - rang) / 2.2);
      doorBell.rotation.z = still ? 0 : Math.sin((s - rang) * 15) * 0.5 * swing ** 2;
      bell.position.y = (tall ? RACK.bell : BENCH.bell)[1] - (s - rang < 0.12 ? 0.02 : 0);
      halo.material.opacity = 0.25 + glow * 0.75;
      return busy || swing > 0;
    },
  };
  const indoors = group.children.filter((o) => !outsideOnly.has(o) && o !== veil && !sets.includes(o as THREE.Group));
  shop.arrange(false);
  // Everything outside casts a shadow, but the room needs none of its own
  group.traverse((o) => o instanceof THREE.Mesh && (o.castShadow = false));
  return shop;
}

/** The house itself, built with the rest of the city. */
export const shopOutside = outside;
