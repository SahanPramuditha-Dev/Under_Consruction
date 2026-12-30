import type { Massing } from './massing';
import type { Finish } from './surfaces';

export const WHITE = '#f6efe0';
export const OCHRE = '#eab65a';
export const TILE = '#c4552f';
export const PLASTER = '#efe6d3';
export const TEAK = '#9a6236';
export const DARK_TEAK = '#623d24';
export const LEAF = '#5f8f3c';
export const LIGHT_LEAF = '#7fae4c';
export const STONE = '#c3b9a6';
export const TEAL = '#2f7f7c';
export const NAVY = '#26384f';
export const RED = '#c23a2c';
export const PINK = '#d8487f';
export const GOLD = '#dca83f';
export const INK = '#2b2f36';
export const PAPER = '#f7f1e2';
export const STEEL = '#aab2b7';
export const CLAY = '#b5623d';
export const GRASS = '#7fa353';

/** What each colour is made of at Home, unless a shape says otherwise. */
export const homeFinish: Finish = {
  bevel: 0.035,
  colours: {
    [TEAK]: 'wood', [DARK_TEAK]: 'wood', [WHITE]: 'plaster', [OCHRE]: 'plaster', [PLASTER]: 'plaster', [TILE]: 'tiles', [STONE]: 'stone', [LEAF]: 'leaf', [LIGHT_LEAF]: 'leaf', [STEEL]: 'metal', [CLAY]: 'stone', [GRASS]: 'grass',
  },
};

/** A clay pot with a rim and soil in it. */
export const clayPot = (m: Massing, x: number, y: number, z: number, size: number, shade = CLAY) =>
  m.of('stone').turned([[0, 0], [0.2, 0], [0.23, 0.05], [0.31, 0.42], [0.36, 0.42], [0.37, 0.52], [0.32, 0.53], [0.3, 0.46]].map(([r, h]) => [r! * size, h! * size] as const), x, y, z, shade)
    .cylinder(0.3 * size, 0.3 * size, 0.02 * size, x, y + 0.46 * size, z, '#4a3524', 16).turned([[0, 0], [0.33, 0], [0.38, 0.05]].map(([r, h]) => [r! * size, h! * size] as const), x, y - 0.005, z, shade).of();

/** A pot with a leafy plant, in flower if a colour is given. */
export const pot = (m: Massing, x: number, y: number, z: number, size = 1, flower?: string) => {
  clayPot(m, x, y, z, size);
  m.of('leaf').rod([x, y + 0.45 * size, z], [x + 0.03, y + 0.75 * size, z], 0.04 * size, DARK_TEAK)
    .bush(0.45 * size, x, y + 0.92 * size, z, LEAF, 190, flower).bush(0.28 * size, x + 0.24 * size, y + 1.2 * size, z + 0.08, LIGHT_LEAF, 100, flower).of();
};

/** A pot of long bending leaves. */
export const palm = (m: Massing, x: number, y: number, z: number, size = 1, leaves = 16) => {
  clayPot(m, x, y, z, size, '#e9e2d2');
  palmLeaves(m, x, y + 0.45 * size, z, size, leaves);
};

/** The leaves alone, for a plant that moves. */
export const palmLeaves = (m: Massing, x: number, y: number, z: number, size = 1, leaves = 16) =>
  m.of('leaf').fronds(leaves, 1.7 * size, 0.2 * size, x, y, z, LEAF).fronds(Math.round(leaves / 2), 1.2 * size, 0.17 * size, x, y, z, LIGHT_LEAF, 1.25).of();

/** A wooden dining chair that faces the front, with a cushion on it. */
export const chair = (m: Massing, x: number, y: number, z: number, colour = TEAL, turn = 0) =>
  m.at(x, y, z, turn, (c) => {
    for (const side of [-1, 1]) {
      c.rod([side * 0.33, 0, 0.32], [side * 0.31, 0.66, 0.3], 0.032, TEAK, 0.045).rod([side * 0.33, 0, -0.38], [side * 0.31, 0.66, -0.31], 0.032, TEAK, 0.042).rod([side * 0.31, 0.62, -0.31], [side * 0.29, 1.5, -0.46], 0.042, TEAK, 0.03);
      c.rod([side * 0.32, 0.26, 0.3], [side * 0.32, 0.26, -0.34], 0.02, TEAK);
    }
    c.box(0.76, 0.07, 0.74, 0, 0.64, 0, TEAK).tilted(0.62, 0.17, 0.05, 0, 1.4, -0.445, -0.16, TEAK).tilted(0.58, 0.1, 0.035, 0, 1.13, -0.4, -0.16, TEAK).tilted(0.58, 0.1, 0.035, 0, 0.93, -0.365, -0.16, TEAK);
    c.of('fabric').pillow(0.68, 0.13, 0.64, 0, 0.76, 0.02, colour).of();
  });

const covers = ['#a63a30', '#2f6f6d', '#c9973a', '#2f4258', '#c27a55', '#e6dcc5', '#5f7f45', '#6d5380', '#3f5f86', '#8a4a3a'];

/** A row of books of different sizes between two points of a shelf. The last ones lean. */
export function books(m: Massing, from: number, to: number, y: number, z: number, tall = 0.56) {
  let x = from;
  while (x < to - 0.12) {
    const w = 0.07 + m.random() * 0.075;
    const h = tall * (0.66 + m.random() * 0.34);
    const d = 0.3 + m.random() * 0.09;
    const cover = covers[Math.floor(m.random() * covers.length)]!;
    const front = z + 0.19;
    m.of('fabric').box(w, h, d, x + w / 2, y, front - d / 2, cover).of('paint').box(w * 0.72, h - 0.035, d - 0.02, x + w / 2, y + 0.025, front - d / 2 - 0.018, PAPER);
    // Title bands on the spine
    const band = m.random() > 0.5 ? '#e3c272' : PAPER;
    m.box(w * 0.7, 0.025, 0.006, x + w / 2, y + h * 0.78, front + 0.002, band).box(w * 0.7, 0.012, 0.006, x + w / 2, y + h * 0.16, front + 0.002, band).of();
    x += w + 0.006;
  }
}

/** Open shelves, with their back towards the wall. */
export function shelves(m: Massing, w: number, h: number, count: number) {
  m.box(w, h, 0.04, 0, 0, -0.28, DARK_TEAK);
  for (const side of [-1, 1]) m.box(0.07, h, 0.58, (side * (w - 0.07)) / 2, 0, 0, TEAK);
  const step = (h - 0.13) / (count - 1);
  for (let s = 0; s < count; s++) m.box(w - 0.14, 0.055, 0.55, 0, 0.07 + s * step, 0, TEAK);
  m.box(w - 0.14, 0.07, 0.03, 0, 0, 0.2, DARK_TEAK).box(w + 0.08, 0.05, 0.64, 0, h, 0, TEAK);
  return (s: number) => 0.125 + s * step;
}

/** A framed picture, lying against a wall with its middle at the bottom of the frame. */
export const frame = (m: Massing, w: number, h: number, x: number, y: number, z: number, wood = DARK_TEAK, edge = 0.09) =>
  m.of('wood').box(w, edge, 0.08, x, y, z, wood).box(w, edge, 0.08, x, y + h - edge, z, wood).box(edge, h - edge * 1.6, 0.08, x - w / 2 + edge / 2, y + edge * 0.8, z, wood).box(edge, h - edge * 1.6, 0.08, x + w / 2 - edge / 2, y + edge * 0.8, z, wood).of('paint').box(w - edge, h - edge, 0.03, x, y + edge / 2, z - 0.01, PAPER).of();

/** A cup and saucer with something hot in it. */
export const cup = (m: Massing, x: number, y: number, z: number, shade = PAPER, saucer: string | null = shade, turn = 1) => {
  m.of('gloss');
  if (saucer) m.turned([[0, 0], [0.08, 0], [0.17, 0.025], [0.18, 0.035], [0.1, 0.015]], x, y, z, saucer);
  const up = saucer ? 0.02 : 0;
  m.turned([[0.05, 0], [0.065, 0.01], [0.1, 0.07], [0.11, 0.15], [0.1, 0.15], [0.09, 0.075], [0, 0.03]], x, y + up, z, shade)
    .tube([[x + turn * 0.1, y + up + 0.125, z], [x + turn * 0.17, y + up + 0.115, z], [x + turn * 0.165, y + up + 0.055, z], [x + turn * 0.085, y + up + 0.045, z]], 0.013, shade)
    .cylinder(0.097, 0.097, 0.004, x, y + up + 0.125, z, '#7d4320', 16).of();
};

/** A football: white with dark patches. */
export const football = (m: Massing, x: number, y: number, z: number, r = 0.27) => {
  m.of('paint').globe(r, x, y, z, '#f2efe6');
  const g = (1 + Math.sqrt(5)) / 2;
  const l = Math.hypot(1, g);
  for (const a of [-1, 1]) for (const b of [-g, g]) for (const [dx, dy, dz] of [[0, a, b], [a, b, 0], [b, 0, a]] as const) m.globe(r * 0.34, x + (dx / l) * r * 0.71, y + (dy / l) * r * 0.71, z + (dz / l) * r * 0.71, INK);
  m.of();
};
