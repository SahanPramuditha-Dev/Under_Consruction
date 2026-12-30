import * as THREE from 'three';
import { books, clayPot, cup, DARK_TEAK, INK, LEAF, LIGHT_LEAF, PAPER, pot } from '../furniture';
import type { Massing } from '../massing';
import { BOARD_SIZE } from './board';
import { BOARD, BRASS, CEILING, DEEP, DOOR, FLOOR, FLOORING, FRAME, GREEN, LEATHER, MARBLE, OAK, PANE, SAGE, TABLE, TILED } from './plan';

/** Everything in the room that stands still. */
export function room(m: Massing) {
  // The floor. Its pattern, short boards laid in a zigzag, is drawn on the graphics card
  m.box(9.0, 0.06, 5.8, 0, FLOOR - 0.06, 0, FLOORING);
  // Plaster above, wooden panels below
  const lining = (w: number, d: number, x: number, z: number) => {
    const long = Math.max(w, d);
    const [out, side] = d > w ? [x > 0 ? -1 : 1, 0] : [0, z > 0 ? -1 : 1];
    m.box(w, CEILING - FLOOR, d, x, FLOOR, z, GREEN);
    m.box(w + (d > w ? 0.05 : 0), 0.95, d + (w > d ? 0.05 : 0), x, FLOOR, z, DEEP).box(w + (d > w ? 0.12 : 0), 0.045, d + (w > d ? 0.12 : 0), x, FLOOR + 0.95, z, OAK).box(w + (d > w ? 0.09 : 0), 0.12, d + (w > d ? 0.09 : 0), x, FLOOR, z, DEEP);
    const n = Math.max(1, Math.round(long / 0.72));
    const one = long / n;
    if (one < 0.3) return;
    for (let i = 0; i < n; i++) {
      const at = -long / 2 + one * (i + 0.5);
      for (const [a, y, b, h] of [[0, 0.17, one - 0.13, 0.022], [0, 0.85, one - 0.13, 0.022], [-(one - 0.15) / 2, 0.17, 0.022, 0.7], [(one - 0.15) / 2, 0.17, 0.022, 0.7]] as const) {
        if (d > w) m.box(0.022, h, b, x + out * 0.056, FLOOR + y, z + at + a, GREEN);
        else m.box(b, h, 0.022, x + at + a, FLOOR + y, z + side * 0.056, GREEN);
      }
    }
    // A narrow moulding under the ceiling
    m.box(w + (d > w ? 0.08 : 0), 0.07, d + (w > d ? 0.08 : 0), x, CEILING - 0.07, z, DEEP);
  };
  lining(9.0, 0.05, 0, -2.86);
  lining(0.05, 5.76, -4.45, 0);
  const [near, far] = [DOOR.z + DOOR.w / 2 + 0.06, DOOR.z - DOOR.w / 2 - 0.06];
  lining(0.05, 2.88 - near, 4.45, (2.88 + near) / 2);
  lining(0.05, far + 2.88, 4.45, (far - 2.88) / 2);
  m.box(0.05, CEILING - FLOOR - DOOR.h, DOOR.w + 0.12, 4.45, FLOOR + DOOR.h, DOOR.z, GREEN);
  const side = 4.45 - PANE.x - 0.1;
  for (const s of [-1, 1]) lining(side, 0.05, s * (PANE.x + 0.1 + side / 2), 2.85);
  m.box(PANE.x * 2 + 0.2, PANE.low - FLOOR - 0.02, 0.05, 0, FLOOR, 2.85, DEEP).box(PANE.x * 2 + 0.2, CEILING - PANE.high, 0.05, 0, PANE.high, 2.85, GREEN);
  for (let i = 0; i < 7; i++) for (const [a, y, b, h] of [[0, 0.17, 0.58, 0.022], [0, 0.62, 0.58, 0.022], [-0.29, 0.17, 0.022, 0.47], [0.29, 0.17, 0.022, 0.47]] as const) m.box(b, h, 0.022, -2.16 + i * 0.72 + a, FLOOR + y, 2.815, GREEN);
  // A deep sill
  m.box(PANE.x * 2 + 0.3, 0.07, 0.46, 0, PANE.low - 0.05, 2.7, OAK);
  for (const s of [-1, 1]) m.box(0.11, PANE.high - PANE.low + 0.1, 0.14, s * (PANE.x + 0.05), PANE.low, 2.8, FRAME);
  m.box(PANE.x * 2 + 0.3, 0.12, 0.14, 0, PANE.high, 2.8, FRAME);
  // Curtains of heavy linen on a brass pole
  m.of('metal').rod([-3.5, 3.24, 2.6], [3.5, 3.24, 2.6], 0.02, BRASS).of();
  for (const s of [-1, 1]) {
    m.of('metal').globe(0.045, s * 3.52, 3.24, 2.6, BRASS).of();
    m.of('fabric').hanging(0.82, 2.86, s * 3.02, 3.24, 2.6, '#c98e52', 7, 0.075).of();
  }
  m.box(9.0, 0.08, 5.8, 0, CEILING, 0, '#4a3425');
  for (let i = 0; i < 6; i++) m.box(0.16, 0.18, 5.76, -3.75 + i * 1.5, CEILING - 0.18, 0, DARK_TEAK);

  counter(m);

  // The table by the window, on a round rug, with a deep chair on each side
  m.of('fabric').cylinder(1.74, 1.74, 0.016, 0, FLOOR, 1.35, '#7c3f32', 56).cylinder(1.56, 1.56, 0.018, 0, FLOOR, 1.35, '#c79a63', 56).cylinder(1.49, 1.49, 0.02, 0, FLOOR, 1.35, '#6d3329', 56).cylinder(0.98, 0.98, 0.0215, 0, FLOOR, 1.35, '#c79a63', 56).cylinder(0.93, 0.93, 0.023, 0, FLOOR, 1.35, '#7c3f32', 56).of();
  const { x: tx, y: ty, z: tz, r } = TABLE;
  m.of('wood').turned([[0, -0.052], [r - 0.09, -0.052], [r - 0.02, -0.034], [r, -0.014], [r - 0.012, 0], [0, 0]], tx, ty, tz, OAK, 72);
  m.turned([[0.4, 0], [0.38, 0.035], [0.16, 0.075], [0.075, 0.15], [0.055, 0.3], [0.085, 0.4], [0.05, 0.5], [0.07, 0.68], [0.2, 0.775], [0.2, 0.79]], tx, FLOOR, tz, DARK_TEAK, 36).of();
  armchair(m, -1.86, 1.2, 62, SAGE);
  armchair(m, 1.88, 1.2, -62, LEATHER);
  // A small vase with flowers
  const [vx, vz] = [0.12, tz + 0.42];
  m.of('stone').turned([[0, 0], [0.05, 0], [0.078, 0.08], [0.036, 0.17], [0.047, 0.19], [0.04, 0.19], [0.03, 0.17]], vx, ty, vz, '#f1e6d2', 28).of();
  for (let i = 0; i < 6; i++) {
    const [a, out, up] = [i * 1.05, 0.07 + (i % 3) * 0.028, 0.36 + (i % 2) * 0.08];
    m.of('leaf').tube([[vx, ty + 0.14, vz], [vx + Math.cos(a) * out * 0.4, ty + up * 0.66, vz + Math.sin(a) * out * 0.35], [vx + Math.cos(a) * out, ty + up, vz + Math.sin(a) * out * 0.8]], 0.0042, LEAF, 10);
    for (let k = 0; k < 6; k++) m.pillow(0.05, 0.016, 0.034, vx + Math.cos(a) * out + Math.cos(k * 1.05) * 0.024, ty + up + 0.006, vz + Math.sin(a) * out * 0.8 + Math.sin(k * 1.05) * 0.024, i % 2 ? '#f6f1e6' : '#eab29a', 0.2, 0.8);
    m.globe(0.013, vx + Math.cos(a) * out, ty + up + 0.014, vz + Math.sin(a) * out * 0.8, '#e0a83c').of();
  }
  // On the sill, in the corners and from the ceiling: plants and books
  m.at(2.08, PANE.low + 0.02, 2.7, 0, (b) => pot(b, 0, 0, 0, 0.34, '#f3efe2'));
  m.at(-2.1, PANE.low + 0.02, 2.7, 0, (b) => pot(b, 0, 0, 0, 0.36));
  m.at(1.5, PANE.low + 0.02, 2.66, 0, (b) => books(b, -0.3, 0.2, 0, -0.05, 0.3));
  m.of('metal').cylinder(0.07, 0.075, 0.02, -1.56, PANE.low + 0.02, 2.66, BRASS, 28).cylinder(0.052, 0.052, 0.12, -1.56, PANE.low + 0.04, 2.66, '#f0e2c2', 28).of();
  tall(m, -3.85, -2.3, 1);
  tall(m, 3.92, -2.4, 0.95);
  tall(m, -3.9, 2.25, 0.8);
  for (const [x, z, long] of [[-2.1, 2.32, 0.55], [2.35, 2.36, 0.72], [-3.2, -1.2, 0.5]] as const) {
    m.rod([x, CEILING, z], [x, CEILING - long, z], 0.006, INK);
    clayPot(m, x, CEILING - long - 0.26, z, 0.5, '#e6dcc5');
    m.of('leaf').fronds(17, 0.66, 0.1, x, CEILING - long - 0.03, z, LEAF, 0.3).fronds(11, 0.42, 0.09, x, CEILING - long, z, LIGHT_LEAF, 1).of();
  }
  // The board's frame, and the small lamp over it
  const { x, y, z } = BOARD;
  const [w, h] = BOARD_SIZE;
  for (const s of [-1, 1]) m.box(0.11, h + 0.2, 0.1, x + 0.01, y - h / 2 - 0.1, z + s * (w / 2 + 0.05), FRAME).box(0.11, 0.1, w + 0.02, x + 0.01, y + (s > 0 ? h / 2 : -h / 2 - 0.1), z, FRAME);
  m.box(0.05, h + 0.1, w + 0.1, x - 0.06, y - h / 2 - 0.05, z, DARK_TEAK);
  m.of('metal').rod([x, y + h / 2 + 0.12, z], [x + 0.34, y + h / 2 + 0.24, z], 0.016, BRASS).rod([x + 0.34, y + h / 2 + 0.22, z - 0.75], [x + 0.34, y + h / 2 + 0.22, z + 0.75], 0.045, BRASS).of();
}

/** The long counter with a stone top, tiles on the wall behind it, shelves, and something to eat. */
function counter(m: Massing) {
  m.box(5.7, 0.98, 0.7, 0.25, FLOOR, -2.09, DEEP).box(5.86, 0.09, 0.03, 0.25, FLOOR, -1.75, INK);
  for (let i = 0; i < 56; i++) m.of('wood').mesh(new HalfRound(0.043, 0.82), -2.5 + i * 0.1, FLOOR + 0.13 + 0.41, -1.738, OAK);
  m.of('gloss').box(5.92, 0.055, 0.92, 0.25, FLOOR + 1.015, -2.08, MARBLE).of('metal').box(5.88, 0.016, 0.88, 0.25, FLOOR + 1.0, -2.08, BRASS);
  m.rod([-2.55, FLOOR + 0.22, -1.6], [3.05, FLOOR + 0.22, -1.6], 0.02, BRASS);
  for (const x of [-2.4, -1.05, 0.25, 1.55, 2.9]) m.rod([x, FLOOR + 0.22, -1.6], [x, FLOOR + 0.22, -1.74], 0.012, BRASS);
  m.of();
  m.box(4.86, 0.73, 0.03, 0.82, FLOOR + 1.07, -2.83, TILED);
  for (const y of [2.03, 2.52]) {
    m.box(4.5, 0.042, 0.3, 0.95, y, -2.67, OAK);
    for (const x of [-1.05, 0.28, 1.6, 2.94]) m.of('metal').rod([x, y - 0.005, -2.8], [x, y - 0.005, -2.55], 0.009, BRASS).rod([x, y - 0.16, -2.805], [x, y - 0.005, -2.6], 0.009, BRASS).of();
  }
  // Cups in small groups, jars of beans, and bags
  const jar = (x: number, y: number, what: string, r = 0.082, h = 0.23) => m.of('gloss').cylinder(r, r, h * 0.78, x, y, -2.66, what, 28).cylinder(r + 0.003, r + 0.003, h * 0.22, x, y + h * 0.78, -2.66, '#dfe8e4', 28).of('wood').cylinder(r + 0.006, r + 0.006, 0.032, x, y + h, -2.66, OAK, 28).of();
  const bag = (x: number, y: number, shade: string) => m.of('paint').soft(0.17, 0.26, 0.11, x, y, -2.66, shade, 0.16).box(0.17, 0.022, 0.035, x, y + 0.25, -2.66, shade).box(0.105, 0.1, 0.006, x, y + 0.07, -2.603, PAPER).of();
  const low = 2.072;
  const high = 2.562;
  for (const [x, turn] of [[-1.0, 1], [-0.72, 1], [-0.44, 1], [1.5, -1], [1.78, -1], [2.06, -1]] as const) cup(m, x, low, -2.65, turn > 0 ? PAPER : '#cfdcd2', null, turn);
  jar(0, low, '#4a2814');
  jar(0.24, low, '#7a4a26', 0.072, 0.19);
  jar(0.98, low, '#33543b', 0.07, 0.18);
  jar(1.18, low, '#8c5a2a');
  for (const [i, c] of ['#b5452f', '#2f5f58', '#d9a648'].entries()) bag(2.42 + i * 0.21, low, c);
  for (const [i, c] of ['#2f5f58', '#e8dcc0', '#b5452f', '#31486a'].entries()) bag(-0.98 + i * 0.21, high, c);
  for (let i = 0; i < 4; i++) m.of('gloss').turned([[0.05, 0], [0.066, 0.006], [0.14, 0.05], [0.145, 0.06], [0.13, 0.05], [0, 0.015]], 0.18 + (i % 2) * 0.33, high + Math.floor(i / 2) * 0.03, -2.66, i % 2 ? '#cfdcd2' : PAPER, 32).of();
  for (const [x, turn] of [[0.95, 1], [1.23, 1], [1.51, 1]] as const) cup(m, x, high, -2.65, PAPER, null, turn);
  jar(2.0, high, '#c99a55', 0.09, 0.2);
  m.of('leaf').fronds(14, 0.42, 0.07, 2.62, high + 0.14, -2.66, LEAF, 0.5).of();
  clayPot(m, 2.62, high, -2.66, 0.32, '#e6dcc5');

  // A glass case with things from the oven
  const [cx, cz] = [-1.72, -2.06];
  m.of('wood').box(1.0, 0.05, 0.52, cx, 1.27, cz, DARK_TEAK).of('metal');
  for (const [a, b] of [[-0.49, -0.25], [0.49, -0.25], [-0.49, 0.25], [0.49, 0.25]] as const) m.rod([cx + a, 1.32, cz + b], [cx + a, 1.73, cz + b], 0.009, BRASS);
  for (const y of [1.525, 1.735]) for (const s of [-1, 1]) m.rod([cx - 0.49, y, cz + s * 0.25], [cx + 0.49, y, cz + s * 0.25], 0.007, BRASS).rod([cx + s * 0.49, y, cz - 0.25], [cx + s * 0.49, y, cz + 0.25], 0.007, BRASS);
  m.of('gloss').box(0.96, 0.012, 0.46, cx, 1.522, cz, '#dfe9e6').of('wood').box(1.02, 0.02, 0.54, cx, 1.738, cz, DARK_TEAK).of();
  const croissant = (x: number, y: number, z: number, turn: number) => m.at(x, y, z, turn, (b) => {
    for (let i = -2; i <= 2; i++) b.of('fabric').pillow(0.062 - Math.abs(i) * 0.008, 0.078 - Math.abs(i) * 0.017, 0.088 - Math.abs(i) * 0.018, i * 0.04, 0.035 - Math.abs(i) * 0.006, Math.abs(i) * Math.abs(i) * 0.011, i % 2 ? '#c47f35' : '#d69a4c', 0, 0.85);
    b.of();
  });
  for (let i = 0; i < 4; i++) croissant(cx - 0.34 + i * 0.225, 1.32, cz + 0.09, 14 - i * 9);
  for (let i = 0; i < 3; i++) croissant(cx - 0.24 + i * 0.24, 1.32, cz - 0.11, -8 + i * 12);
  for (let i = 0; i < 4; i++) m.of('fabric').pillow(0.13, 0.1, 0.13, cx - 0.34 + i * 0.16, 1.585, cz + 0.08, i % 2 ? '#b9722f' : '#c98a45', 0, 0.85).of('paint').pillow(0.1, 0.03, 0.1, cx - 0.34 + i * 0.16, 1.63, cz + 0.08, '#f6ecdc', 0, 0.8).of();
  // A round cake with a slice gone
  m.of('gloss').cylinder(0.17, 0.17, 0.012, cx + 0.31, 1.535, cz, PAPER, 40).of('fabric').mesh(new CakeShape(0.135, 0.105), cx + 0.31, 1.6, cz, '#5a2d17').mesh(new CakeShape(0.139, 0.022), cx + 0.31, 1.664, cz, '#f3e6d2').of();
  for (let i = 0; i < 6; i++) m.of('gloss').globe(0.014, cx + 0.31 + Math.cos(i * 0.9 + 0.7) * 0.1, 1.684, cz + Math.sin(i * 0.9 + 0.7) * -0.1, '#b22c33').of();
  // Napkins and a bell stay near the case
  m.of('paint').box(0.15, 0.07, 0.15, -0.98, 1.27, -1.84, PAPER).of('metal').turned([[0, 0.075], [0.03, 0.07], [0.05, 0.04], [0.058, 0.015], [0.058, 0.012]], -0.98, 1.34, -1.84, BRASS, 28).globe(0.009, -0.98, 1.42, -1.84, BRASS).of();
  for (let i = 0; i < 4; i++) m.of('gloss').cylinder(0.05, 0.036, 0.075, 2.74 + (i % 2) * 0.13, 1.27 + Math.floor(i / 2) * 0.03, -2.4, '#cfdcd2', 24).of();
}

/** Half a round bar, for the ribs along the counter. */
class HalfRound extends THREE.CylinderGeometry {
  constructor(r: number, h: number) {
    super(r, r, h, 10, 1, true, -Math.PI / 2, Math.PI);
  }
}
/** A round cake without one slice. */
class CakeShape extends THREE.CylinderGeometry {
  constructor(r: number, h: number) {
    super(r, r, h, 40, 1, false, 0.9, Math.PI * 2 - 0.75);
  }
}

/** The chair at the table: bent wood with arms and a soft seat. Someone in it looks the way it looks, to +z. */
export function chair(m: Massing) {
  const W = '#7a4a2a';
  m.of('wood');
  for (const s of [-1, 1]) {
    m.rod([s * 0.31, 0, 0.27], [s * 0.285, 0.5, 0.25], 0.019, W, 0.026, 14).rod([s * 0.29, 0, -0.31], [s * 0.26, 0.5, -0.24], 0.018, W, 0.025, 14);
    m.rod([s * 0.292, 0.2, 0.255], [s * 0.272, 0.2, -0.27], 0.012, W);
    m.rod([s * 0.285, 0.5, 0.2], [s * 0.405, 0.71, 0.24], 0.018, W, 0.016, 14);
  }
  m.rod([-0.28, 0.24, -0.02], [0.28, 0.24, -0.02], 0.012, W);
  // One bent piece is both the back and the arms
  m.tube([[-0.405, 0.722, 0.43], [-0.412, 0.73, 0.2], [-0.372, 0.737, -0.08], [-0.26, 0.79, -0.29], [0, 0.83, -0.37], [0.26, 0.79, -0.29], [0.372, 0.737, -0.08], [0.412, 0.73, 0.2], [0.405, 0.722, 0.43]], 0.026, W, 72);
  for (const s of [-1, 1]) m.pillow(0.1, 0.044, 0.42, s * 0.41, 0.742, 0.24, W, 0, 0.7);
  for (let i = -3; i <= 3; i++) m.rod([i * 0.062, 0.52, -0.255 - 0.006 * (3 - Math.abs(i))], [i * 0.073, 0.815 - Math.abs(i) * 0.012, -0.365 + Math.abs(i) ** 2 * 0.008], 0.0095, W, 0.0085, 10);
  m.soft(0.64, 0.055, 0.6, 0, 0.475, 0, W, 0.35).of('fabric').pillow(0.57, 0.105, 0.54, 0, 0.55, 0.005, '#b0603c', 0, 0.42).of();
}

/** A deep chair with arms. It looks the way it is turned. */
const armchair = (m: Massing, x: number, z: number, turn: number, colour: string) =>
  m.at(x, FLOOR, z, turn, (c) => {
    c.of('fabric').soft(0.98, 0.32, 0.94, 0, 0.2, 0, colour, 0.3).pillow(0.72, 0.21, 0.74, 0, 0.6, 0.07, colour, 0, 0.42);
    // The back in three upright rolls
    for (const i of [-1, 0, 1]) c.pillow(0.36, 0.86, 0.26, i * 0.3, 0.86, -0.36 + Math.abs(i) * 0.015, colour, -0.14, 0.5);
    for (const s of [-1, 1]) c.soft(0.2, 0.42, 0.88, s * 0.47, 0.36, 0.02, colour, 0.48);
    c.pillow(0.44, 0.38, 0.16, 0.06, 0.88, -0.16, '#e2c48d', -0.25).of();
    for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]] as const) c.of('wood').rod([a * 0.4, 0, b * 0.38], [a * 0.36, 0.22, b * 0.34], 0.018, DARK_TEAK, 0.03).of();
  });
const tall = (m: Massing, x: number, z: number, size: number) => {
  m.of('stone').turned([[0, 0], [0.2, 0], [0.24, 0.05], [0.3, 0.44], [0.31, 0.5], [0.28, 0.5], [0.26, 0.44], [0, 0.44]].map(([r, h]) => [r! * size, h! * size] as const), x, FLOOR, z, '#e6dcc5', 36).of();
  m.of('leaf').fronds(12, 1.15 * size, 0.2, x, FLOOR + 0.45 * size, z, LEAF, 1.7).fronds(8, 0.8 * size, 0.18, x, FLOOR + 0.45 * size, z, LIGHT_LEAF, 2.3).of();
};
