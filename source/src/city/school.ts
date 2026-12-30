import * as THREE from 'three';
import { books, clayPot, cup, DARK_TEAK, GOLD, INK, LEAF, LIGHT_LEAF, NAVY, PAPER, PINK, pot, RED, STEEL, STONE, TEAK, TEAL } from './furniture';
import type { Moving, Sign } from './home';
import type { Massing, Point, Pieces } from './massing';
import type { Act, Interior, Kit, Way } from './room';
import type { Finish } from './surfaces';

/*
 * The plan of a real school, made smaller: a sandy ground in the middle, a long three-storey block and a shaded
 * road on its right, a tiled row of classrooms with a white porch at the back, and a hall with a court on the left.
 * Sahan chose to show its name (2026-12-23). The town and the crest stay off. The front faces +z.
 */
const WALL = '#e79a56';
const FOOT = '#7f3527';
const CREAM = '#f4ead4';
const BLOCK = '#ecdcb9';
const SHADE = '#cf8f63';
const OLD_TILE = '#a5563a';
const RED_ROOF = '#9c3b36';
const SAND = '#c99b69';
const ROAD = '#85837e';
const FLOOR = '#9c4a3a';
const MAROON = '#7a2238';
const CHALK = '#eef0ea';
const GREY = '#8d969b';
const MACHINE = '#4f8274';

export const schoolFinish: Finish = {
  bevel: 0.035,
  plain: 0.09,
  colours: {
    [TEAK]: 'wood', [DARK_TEAK]: 'wood', [WALL]: 'plaster', [CREAM]: 'plaster', [BLOCK]: 'plaster', [OLD_TILE]: 'tiles', [SAND]: 'stone', [ROAD]: 'stone',
    [STONE]: 'stone', [FLOOR]: 'gloss', [LEAF]: 'leaf', [LIGHT_LEAF]: 'leaf', [STEEL]: 'metal', [GREY]: 'metal',
  },
};

/** The row of rooms at the back: the middle of each one, and the walls between them. */
const ROOMS = { classroom: -7.9, hall: -2.7, workshop: 2.5, computers: 7.7 } as const;
const BACK = -7.3;
const FRONT = -4.7;
const FLOOR_Y = 0.35;
const SCALE = 0.64;
const H = 4.5;
const DOORWAY = { z: -8.13, w: 1.09, h: 2.15 };

/* ---------- outside ---------- */

/** A large shade tree. Its branches start low, and hanging roots reach for the ground. */
function shadeTree(m: Massing, x: number, z: number, size: number, roots = 0) {
  m.at(x, 0.1, z, x * 37, (t) => {
    t.of('wood').tube([[0, 0, 0], [0.06, 1 * size, 0.04], [-0.05, 2.1 * size, 0], [0.08, 3.3 * size, 0]], 0.3 * size, DARK_TEAK, 16);
    for (const [a, b, c] of [[1.35, 3.1, 0.5], [-1.4, 3, 0.35], [0.3, 3.2, -1.3], [-0.3, 3.05, 1.3]] as const) t.tube([[0, 1.5 * size, 0], [a * 0.45 * size, 2.3 * size, c * 0.45 * size], [a * size, b * size, c * size]], 0.13 * size, DARK_TEAK);
    for (let i = 0; i < 6; i++) t.tube([[0, 0.55 * size, 0], [Math.cos(i * 1.05) * 0.38 * size, 0.14, Math.sin(i * 1.05) * 0.38 * size], [Math.cos(i * 1.05) * 0.8 * size, -0.02, Math.sin(i * 1.05) * 0.8 * size]], 0.1 * size, DARK_TEAK);
    for (let i = 0; i < roots; i++) {
      const [a, r] = [i * 2.4, (0.45 + 0.1 * (i % 5)) * size];
      t.tube([[Math.cos(a) * r, 2.9 * size, Math.sin(a) * r], [Math.cos(a) * r * 1.05, 1.6 * size, Math.sin(a) * r * 1.05], [Math.cos(a) * r, i % 3 ? 0.8 * size : 0, Math.sin(a) * r]], 0.022 + 0.012 * (i % 3), '#7a5a3e', 8);
    }
    t.of();
    for (const [a, b, c, r, s] of [[0, 4, 0, 1.45, LEAF], [1.5, 3.5, 0.5, 1.1, LIGHT_LEAF], [-1.5, 3.45, 0.4, 1.15, LEAF], [0.3, 3.55, -1.4, 1.1, LEAF], [-0.3, 3.4, 1.4, 1.05, LIGHT_LEAF], [0.8, 4.4, -0.6, 0.9, LIGHT_LEAF]] as const) t.bush(r * size, a * size, b * size, c * size, s, 230, undefined, 0.78);
  });
}

/** A white line on the ground that follows an oval. */
function oval(m: Massing, x: number, z: number, rx: number, straight: number, w = 0.045) {
  const line: [number, number][] = [];
  for (let i = 0; i <= 14; i++) line.push([Math.cos((i / 14) * Math.PI) * rx, straight + Math.sin((i / 14) * Math.PI) * rx]);
  for (let i = 0; i <= 14; i++) line.push([-Math.cos((i / 14) * Math.PI) * rx, -straight - Math.sin((i / 14) * Math.PI) * rx]);
  line.forEach(([ax, az], i) => {
    const [bx, bz] = line[(i + 1) % line.length]!;
    const long = Math.hypot(bx - ax, bz - az);
    m.at(x + (ax + bx) / 2, 0.15, z + (az + bz) / 2, THREE.MathUtils.radToDeg(Math.atan2(bx - ax, bz - az)), (s) => s.of('paint').box(w, 0.012, long + 0.03, 0, 0, 0, CREAM));
  });
}

/** Everything that stays put whichever room someone is in. */
export function* schoolOutside(m: Massing): Pieces {
  m.box(21.8, 0.12, 21.8, 0, 0, 0, '#93a35e');
  // The sandy ground with its running track, and the road under the trees
  m.box(10.2, 0.03, 13.6, -1.2, 0.115, 3.3, SAND).box(16, 0.028, 2.2, -2.7, 0.115, -3.3, SAND).box(2.2, 0.05, 13.2, 5.4, 0.115, 4.2, ROAD);
  for (const r of [2.05, 2.35, 2.65, 2.95]) oval(m, -1.2, 5.1, r, 1.5);
  for (let i = 0; i < 5; i++) m.of('paint').box(0.05, 0.012, 1.5, -4.15 + i * 0.3, 0.151, 5.1, CREAM);
  for (let i = 0; i < 10; i++) for (const x of [4.22, 6.58]) m.of('plaster').cylinder(0.07, 0.085, 0.32, x, 0.12, -1.6 + i * 1.24, CREAM, 10).of('paint').cylinder(0.075, 0.075, 0.06, x, 0.3, -1.6 + i * 1.24, INK, 10);
  for (let i = 0; i < 7; i++) m.box(0.08, 0.01, 0.7, 5.4, 0.166, -1.2 + i * 1.7, CREAM);
  m.of();
  for (let i = 0; i < 90; i++) {
    const [x, z] = [(m.random() - 0.5) * 21, (m.random() - 0.5) * 21];
    if ((x > -6.4 && x < 10.4 && z > -4.4) || z < -4.4 || x < -4.6 && z < 4) continue;
    m.of('leaf').fronds(4, 0.2 + m.random() * 0.12, 0.03, x, 0.12, z, i % 3 ? '#6d9443' : '#8aae54', 1.3).of();
  }

  yield;
  classroomRow(m);
  yield;
  yield* boundary(m);
}

/** What stands around the ground. It is left out of the picture while someone stands in a room, because the camera may be among it. */
function* grounds(m: Massing): Pieces {
  longBlock(m);
  yield;
  hallAndCourt(m);
  yield;

  // Old trees between the ground and the road
  shadeTree(m, 3.45, 2.2, 0.98, 16);
  shadeTree(m, 3.5, 5.6, 0.9);
  yield;
  shadeTree(m, 3.4, 8.6, 0.82, 8);
  shadeTree(m, -9.2, -3.1, 0.62);
  // Round benches at their feet
  for (const z of [2.2, 8.6]) m.of('stone').cylinder(0.72, 0.76, 0.32, 3.45, 0.12, z, STONE, 24).of('gloss').cylinder(0.78, 0.78, 0.07, 3.45, 0.42, z, FLOOR, 24).of();

  yield;
  scoreboard(m);
  yield;
  grotto(m);
  yield;
  flagBase(m);

  // A small tiled canteen in the front corner
  m.box(3.9, 1.7, 1.9, -8.5, 0.1, 9.2, WALL).box(3.92, 0.3, 1.92, -8.5, 0.1, 9.2, FOOT).roof(4.5, 0.75, 2.7, -8.5, 1.8, 9.2, OLD_TILE);
  m.of('wood').box(1.5, 0.09, 0.4, -9, 0.95, 8.1, TEAK).of('paint').box(1.4, 0.62, 0.06, -9, 1.04, 8.24, '#3d2a22').box(0.62, 1.35, 0.06, -7.35, 0.1, 8.23, TEAL).of();
  for (const [x, c] of [[-9.4, GOLD], [-9.1, RED], [-8.8, LEAF]] as const) m.of('gloss').turned([[0, 0], [0.07, 0], [0.075, 0.13], [0.04, 0.17]], x, 1.04, 8.06, c, 14).of();
}

/** The rooms at the back, without their front wall. */
function classroomRow(m: Massing) {
  m.box(21.2, FLOOR_Y, 5.5, -0.1, 0, -7.35, STONE).box(21, 2.9, 0.16, -0.1, FLOOR_Y, -9.95, WALL);
  for (const x of [-10.55, 10.35]) m.box(0.16, 2.9, 5.2, x, FLOOR_Y, BACK, WALL).box(0.18, 0.5, 5.22, x, FLOOR_Y, BACK, FOOT);
  // Walls between the rooms, each with a doorway
  const [near, far] = [DOORWAY.z + DOORWAY.w / 2, DOORWAY.z - DOORWAY.w / 2];
  for (const x of [-5.3, -0.1, 5.1]) {
    m.box(0.07, 2.9, far + 9.9, x, FLOOR_Y, (far - 9.9) / 2, CREAM).box(0.07, 2.9, FRONT - near, x, FLOOR_Y, (FRONT + near) / 2, CREAM).box(0.07, 2.9 - DOORWAY.h, DOORWAY.w, x, FLOOR_Y + DOORWAY.h, DOORWAY.z, CREAM);
    m.box(0.4, 0.1, DOORWAY.w + 0.2, x, FLOOR_Y + DOORWAY.h - 0.02, DOORWAY.z, TEAK).box(0.34, 0.03, DOORWAY.w, x, FLOOR_Y, DOORWAY.z, DARK_TEAK);
    for (const z of [near + 0.04, far - 0.04]) m.box(0.38, DOORWAY.h - 0.02, 0.09, x, FLOOR_Y, z, TEAK);
  }
  m.box(21, 0.1, 5.3, -0.1, 3.25, -7.32, CREAM);
  // Old round tiles over the classrooms, and a newer red roof over the end building
  const roof = (w: number, x: number, y: number, h: number, colour: string, cap: string) => {
    m.roof(w, h, 6.1, x, y, BACK, colour).of('paint').box(w, 0.16, 0.06, x, y - 0.1, BACK + 3.02, CREAM).box(w, 0.16, 0.06, x, y - 0.1, BACK - 3.02, CREAM);
    for (let i = 0; i < Math.round(w / 0.42); i++) m.of('stone').rod([x - w / 2 + i * 0.42, y + h - 0.02, BACK], [x - w / 2 + 0.38 + i * 0.42, y + h, BACK], 0.11, cap, 0.125, 12);
    m.of();
  };
  roof(16.1, -2.95, 3.34, 1.45, OLD_TILE, '#8f4830');
  roof(6, 7.75, 3.62, 1.6, RED_ROOF, '#8a322e');
  m.box(5.5, 0.4, 5.3, 7.7, 3.3, BACK, WALL);
  // Windows at the back and the ends
  for (const x of [-10.65, 10.45]) for (const z of [-8.6, -6.4]) m.window(1, 1.2, x, 1.35, z, 'side').of('paint').box(0.2, 0.07, 1.2, x, 1.24, z, CREAM).box(0.2, 0.07, 1.2, x, 2.56, z, CREAM).of();
  for (let i = 0; i < 8; i++) m.window(1.1, 1, -9.2 + i * 2.6, 1.5, -10.05);
}

/** Three long floors, each with a sloping sunshade over a line of windows. The windows look at the ground. */
function longBlock(m: Massing) {
  const [x, z, long] = [8.75, 3.5, 11.6];
  m.box(3.7, 0.3, long + 0.3, x, 0, z, STONE).box(3.3, 7.1, long, x, 0.3, z, BLOCK).box(3.32, 0.5, long + 0.02, x, 0.3, z, FOOT);
  for (const [floor, y] of [0.3, 2.65, 5].entries()) {
    // Deep shades that keep the sun and the rain out
    for (const side of [-1, 1]) m.at(x + side * 1.95, y + 2.2, z, side * 90, (s) => {
      s.of('paint').tilted(long + 0.2, 0.07, 0.85, 0, 0, 0, 0.42, SHADE);
      for (let i = 0; i < 9; i++) s.of('plaster').box(0.1, 0.36, 0.5, -long / 2 + 0.1 + i * ((long - 0.2) / 8), -0.24, -0.15, BLOCK);
      s.of();
    });
    m.box(3.44, 0.12, long + 0.1, x, y + 2.26, z, CREAM);
    for (let i = 0; i < 8; i++) {
      const at = z - long / 2 + 0.75 + i * 1.44;
      for (const side of [-1, 1]) {
        m.window(1.16, 1, x + side * 1.64, y + 0.92, at, 'side').of('paint').box(0.1, 0.06, 1.28, x + side * 1.7, y + 0.86, at, CREAM);
        for (const d of [-0.29, 0, 0.29]) m.box(0.05, 1, 0.035, x + side * 1.72, y + 0.92, at + d, '#5b4a40');
        m.box(0.05, 0.035, 1.16, x + side * 1.72, y + 1.55, at, '#5b4a40').of();
      }
    }
    // Stairs behind a grille at the near end
    m.box(1.1, 1.5, 0.05, x, y + 0.6, z + long / 2 + 0.005, '#4a3a34');
    for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) m.of('plaster').box(0.13, 0.16, 0.08, x - 0.44 + i * 0.22, y + 0.66 + k * 0.24, z + long / 2 + 0.03, floor % 2 ? SHADE : CREAM).of();
  }
  m.at(x, 7.45, z, 90, (r) => r.of('metal').roof(long + 0.9, 0.95, 4.6, 0, 0, 0, '#c8b89a').of());
}

/** The hall with a grey sheet roof, and the court beside it. */
function hallAndCourt(m: Massing) {
  m.box(3.1, 0.25, 6.5, -9.05, 0, 1.2, STONE).box(2.8, 3, 6.2, -9.05, 0.25, 1.2, '#8fc0c4').box(2.82, 0.45, 6.22, -9.05, 0.25, 1.2, '#4f7f8c');
  m.at(-9.05, 3.25, 1.2, 90, (h) => {
    h.of('metal').roof(6.8, 0.85, 3.6, 0, 0, 0, '#9aa3a6');
    for (let i = 0; i < 23; i++) for (const s of [-1, 1]) h.tilted(0.04, 0.03, 1.98, -3.3 + i * 0.3, 0.44, s * 0.9, s * 0.44, '#b4bcbe');
    h.of();
  });
  for (let i = 0; i < 4; i++) {
    const z = -1.1 + i * 1.5;
    m.window(0.85, 1.1, -7.63, 1.3, z, 'side').of('paint').box(0.08, 0.07, 1.05, -7.58, 1.22, z, CREAM).box(0.05, 1.1, 0.04, -7.55, 1.3, z, CREAM).of();
  }
  // Pink wall with square holes at the front end, as people remember it
  m.box(2.2, 2.5, 0.14, -9.2, 0.25, 4.42, '#d98aa6');
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) m.of('paint').box(0.2, 0.2, 0.05, -9.95 + i * 0.5, 0.75 + k * 0.5, 4.49, '#7f4a60').of();
  // Court
  const [cx, cz] = [-6.45, 1.2];
  m.of('stone').box(1.95, 0.035, 5.2, cx, 0.12, cz, '#74807d').of('paint');
  for (const side of [-1, 1]) m.box(0.05, 0.01, 4.9, cx + side * 0.88, 0.156, cz, CREAM).box(1.8, 0.01, 0.05, cx, 0.156, cz + side * 2.45, CREAM).box(0.62, 0.012, 0.9, cx, 0.154, cz + side * 2, '#b4553c');
  m.box(1.76, 0.01, 0.05, cx, 0.156, cz, CREAM).of();
  for (const side of [-1, 1]) m.at(cx, 0.12, cz + side * 2.6, side > 0 ? 180 : 0, (h) => {
    h.of('metal').rod([0, 0, -0.1], [0, 1.75, -0.1], 0.045, GREY).rod([0, 1.7, -0.1], [0, 1.85, 0.25], 0.03, GREY).of('paint').box(0.95, 0.6, 0.04, 0, 1.68, 0.28, CREAM).box(0.32, 0.03, 0.015, 0, 1.95, 0.305, RED).box(0.32, 0.03, 0.015, 0, 1.78, 0.305, RED);
    h.of('metal').tube(Array.from({ length: 13 }, (_, i) => [Math.cos(i * 0.5236) * 0.15, 1.78, 0.46 + Math.sin(i * 0.5236) * 0.15] as const), 0.013, '#e0702c', 28);
    for (let i = 0; i < 8; i++) h.of('fabric').rod([Math.cos(i * 0.785) * 0.145, 1.77, 0.46 + Math.sin(i * 0.785) * 0.145], [Math.cos(i * 0.785 + 0.3) * 0.09, 1.52, 0.46 + Math.sin(i * 0.785 + 0.3) * 0.09], 0.006, PAPER, 0.006, 4);
    h.of();
  });
}

/** The cricket scoreboard by the ground. */
function scoreboard(m: Massing) {
  m.at(-6.5, 0.1, 6.3, 48, (s) => {
    s.box(2.6, 0.3, 0.4, 0, 0, 0, FOOT).of('wood').box(2.4, 1.6, 0.1, 0, 0.42, 0, INK).box(2.56, 0.1, 0.16, 0, 1.98, 0, TEAK).box(2.56, 0.1, 0.16, 0, 0.34, 0, TEAK);
    for (const x of [-1.24, 1.24]) s.box(0.1, 2.05, 0.16, x, 0, 0, TEAK);
    s.of('paint');
    for (const [i, w] of [0.62, 0.78, 0.6].entries()) {
      s.box(w, 0.09, 0.02, -1.06 + w / 2, 1.56 - i * 0.42, 0.055, CREAM);
      for (let k = 0; k < 3; k++) if (k || i !== 1) s.box(0.24, 0.32, 0.03, 0.2 + k * 0.32, 1.44 - i * 0.42, 0.055, '#e9e2d0').box(0.05, 0.2, 0.012, 0.2 + k * 0.32 + (k - 1) * 0.03, 1.5 - i * 0.42, 0.074, INK);
    }
    s.of();
  });
}

/** A small rock shelter with a figure in white and blue, inside a low wall. */
function grotto(m: Massing) {
  m.at(1.9, 0.1, -2.75, 0, (g) => {
    for (const [i, c] of ['#f2f4f3', '#5fb7d4'].entries()) g.of('plaster').box(2.5, 0.2 - i * 0.12, 0.16 + i * 0.05, 0, i * 0.2, 0.85, c).box(0.16 + i * 0.05, 0.2 - i * 0.12, 1.3, -1.2, i * 0.2, 0.2, c).box(0.16 + i * 0.05, 0.2 - i * 0.12, 1.3, 1.2, i * 0.2, 0.2, c);
    g.of('stone');
    for (let i = 0; i < 26; i++) {
      const a = (i / 25) * Math.PI;
      g.pillow(0.44 + g.random() * 0.2, 0.36, 0.55, Math.cos(a) * 0.52, 0.2 + Math.sin(a) * 1.35, -0.2 + g.random() * 0.14, i % 2 ? '#4a4744' : '#5a5651', 0, 0.75);
    }
    g.box(0.9, 1.2, 0.16, 0, 0.1, -0.4, '#35322f').pillow(0.6, 0.4, 0.5, 0, 0.18, -0.1, '#5a5651', 0, 0.75);
    g.of('plaster').turned([[0, 0], [0.13, 0], [0.1, 0.25], [0.075, 0.42], [0.09, 0.52], [0.03, 0.6]], 0, 0.36, -0.06, '#f7f6f0', 18).globe(0.055, 0, 1.0, -0.06, '#e9c9a6').turned([[0.13, 0], [0.105, 0.3], [0.085, 0.55], [0.07, 0.66], [0, 0.71]], 0, 0.38, -0.09, '#6fb6dc', 18).of();
    for (const [x, c] of [[-0.85, PINK], [0.85, GOLD], [-0.45, '#f0e3c4'], [0.45, PINK]] as const) g.bush(0.2, x, 0.16, 0.45, LEAF, 60, c);
    g.of('leaf').fronds(9, 0.95, 0.09, -0.85, 0.1, -0.25, LEAF).fronds(9, 0.95, 0.09, 0.85, 0.1, -0.25, LIGHT_LEAF).of();
  });
}

/** Where the flagpoles stand. */
const POLES: readonly [x: number, colour: string, edge: string, high: number][] = [[-0.95, '#2f5f9a', PAPER, 4.3], [0, MAROON, GOLD, 5], [0.95, '#2f7a4c', PAPER, 4.3]];
const FLAGS = [-2.7, 0.1, 0.75] as const;

function flagBase(m: Massing) {
  m.at(...FLAGS, 0, (f) => {
    f.of('paint').box(2.9, 0.16, 1.1, 0, 0, 0, '#a82f2a').box(2.5, 0.2, 0.8, 0, 0.16, 0, '#c43a33').box(1.1, 0.5, 0.5, 0, 0.36, 0, '#c43a33').box(1.16, 0.06, 0.56, 0, 0.86, 0, CREAM);
    for (const [x, , , high] of POLES) f.of('metal').rod([x, 0.3, 0], [x, high, 0], 0.04, '#dfe3e4', 0.028, 12).globe(0.07, x, high + 0.04, 0, GOLD).rod([x + 0.05, 0.7, 0.03], [x + 0.03, high - 0.05, 0.03], 0.006, PAPER, 0.006, 4);
    f.of();
  });
}

/** Stone walls and a tall iron gate with an arched sign. */
function* boundary(m: Massing): Pieces {
  const z = 10.6;
  for (const [w, x] of [[14.6, -3.35], [3.2, 8.95]] as const) {
    m.of('stone').box(w, 1.05, 0.3, x, 0, z, '#8f8a80');
    for (let i = 0; i < w * 13; i++) m.pillow(0.3 + m.random() * 0.16, 0.2 + m.random() * 0.1, 0.1, x - w / 2 + 0.2 + m.random() * (w - 0.4), 0.14 + m.random() * 0.78, z + 0.14, ['#6f6b64', '#a49c8d', '#857a69', '#5f5d59'][i % 4]!, 0, 0.7);
    yield;
    m.of('tiles').tilted(w + 0.1, 0.05, 0.34, x, 1.12, z + 0.13, 0.4, OLD_TILE).tilted(w + 0.1, 0.05, 0.34, x, 1.12, z - 0.13, -0.4, OLD_TILE).of();
  }
  for (const x of [-10.75, 10.75]) m.box(0.2, 0.95, 21.3, x, 0, 0, CREAM).box(0.28, 0.08, 21.3, x, 0.95, 0, FOOT);
  m.box(21.5, 0.95, 0.2, 0, 0, -10.75, CREAM).box(21.5, 0.08, 0.28, 0, 0.95, -10.75, FOOT);
  for (const x of [4.1, 6.95]) {
    m.of('stone').box(0.6, 1.95, 0.6, x, 0, z, '#8f8a80').box(0.74, 0.12, 0.74, x, 1.95, z, STONE);
    for (let i = 0; i < 16; i++) m.pillow(0.26, 0.2, 0.08, x - 0.17 + (i % 2) * 0.34, 0.2 + Math.floor(i / 2) * 0.225, z + 0.31, ['#6f6b64', '#a49c8d', '#857a69'][i % 3]!, 0, 0.7);
    m.of('metal').rod([x, 2.05, z], [x, 3.05, z], 0.04, INK).of();
  }
  yield;
  // The arch
  const arch = (y: number): Point[] => Array.from({ length: 9 }, (_, i) => [4.1 + i * 0.356, y + Math.sin((i / 8) * Math.PI) * 0.34, z] as const);
  m.of('metal').tube(arch(3), 0.035, INK, 30).tube(arch(2.4), 0.03, INK, 30).of('paint');
  for (let i = 1; i < 60; i++) m.box(0.052, 0.46, 0.05, 4.1 + (i / 60) * 2.85, 2.46 + Math.sin((i / 60) * Math.PI) * 0.34, z + 0.01, MAROON);
  m.of('metal').tube(arch(2.94).map(([x, y]) => [x, y, z + 0.05] as const), 0.014, GOLD, 30).tube(arch(2.5).map(([x, y]) => [x, y, z + 0.05] as const), 0.014, GOLD, 30);
  // Two wings, standing open
  for (const [x, turn] of [[4.42, 80], [6.63, 100]] as const) m.at(x, 0.14, z - 0.1, turn, (g) => {
    g.of('metal').box(1.1, 0.05, 0.05, 0.55, 0.06, 0, NAVY).box(1.1, 0.05, 0.05, 0.55, 0.8, 0, NAVY).box(1.1, 0.7, 0.025, 0.55, 0.08, 0, '#35506e').box(0.05, 1.5, 0.05, 0.02, 0, 0, NAVY).box(0.05, 1.72, 0.05, 1.08, 0, 0, NAVY);
    for (let i = 1; i < 8; i++) g.rod([0.02 + i * 0.133, 0.8, 0], [0.02 + i * 0.133, 1.45 + i * 0.03, 0], 0.014, NAVY).globe(0.026, 0.02 + i * 0.133, 1.47 + i * 0.03, 0, GOLD);
    g.of();
  });
}

/** One room's share of the front wall and the veranda. */
function front(m: Massing, room: keyof typeof ROOMS) {
  const [from, to] = { classroom: [-10.7, -5.3], hall: [-5.3, -0.1], workshop: [-0.1, 5.1], computers: [5.1, 10.5] }[room] as [number, number];
  // A little longer than the room, so no light shows between two parts
  const [w, x] = [to - from + 0.06, (from + to) / 2];
  const middle = ROOMS.hall;
  m.box(w, 0.3, 1.5, x, 0, 0.75, STONE).of('gloss').box(w, 0.04, 1.42, x, 0.3, 0.74, FLOOR).of();
  const wall = (a: number, b: number) => m.box(b - a + 0.08, 2.9, 0.16, (a + b) / 2, FLOOR_Y, 0, WALL).box(b - a + 0.08, 0.6, 0.18, (a + b) / 2, FLOOR_Y, 0.01, FOOT).box(b - a, 2.8, 0.03, (a + b) / 2, FLOOR_Y, -0.1, CREAM);
  if (room === 'hall') {
    const door = 1.5;
    wall(from, middle - door / 2);
    wall(middle + door / 2, to);
    m.box(door, 2.9 - 2.36, 0.16, middle, FLOOR_Y + 2.36, 0, WALL).box(door + 0.26, 0.12, 0.26, middle, FLOOR_Y + 2.34, 0, TEAK);
    for (const s of [-1, 1]) m.box(0.12, 2.36, 0.26, middle + s * (door / 2 + 0.05), FLOOR_Y, 0, TEAK);
    porch(m, middle);
  } else {
    wall(from, to);
    // Two wide windows with bars and wooden shutters
    for (const d of [-1.25, 1.25]) {
      const at = ROOMS[room] + d;
      m.window(1.3, 1.15, at, 1.35, 0.06).box(1.5, 0.08, 0.22, at, 1.26, 0.1, CREAM).box(1.5, 0.08, 0.16, at, 2.5, 0.1, CREAM).box(1.4, 1.2, 0.03, at, 1.32, -0.13, '#a9c4d4');
      for (let i = 0; i < 7; i++) m.of('metal').rod([at - 0.57 + i * 0.19, 1.35, 0.15], [at - 0.57 + i * 0.19, 2.5, 0.15], 0.012, INK);
      for (const s of [-1, 1]) {
        m.of('paint').box(0.36, 1.2, 0.05, at + s * 0.86, 1.32, 0.11, '#3f7f78');
        for (let i = 0; i < 9; i++) m.tilted(0.3, 0.012, 0.06, at + s * 0.86, 1.4 + i * 0.13, 0.15, 0.7, '#4f938b');
      }
      m.of();
    }
    for (const [d, c] of [[-1.2, PINK], [1.45, room === 'workshop' ? GOLD : '#f0e3c4']] as const) pot(m, ROOMS[room] + d, 0.33, 1.02, 0.5, c);
  }
  // Posts, a low wall between them, and the lean-to roof
  for (let i = 0; i < 9; i++) {
    const at = -10.4 + i * 2.6;
    if (at < from || at >= to || Math.abs(at - middle) < 1.2) continue;
    m.box(0.24, 2.3, 0.24, at, 0.3, 1.4, WALL).box(0.3, 0.5, 0.3, at, 0.3, 1.4, FOOT).box(0.32, 0.1, 0.32, at, 2.5, 1.4, CREAM);
  }
  for (const [a, b] of room === 'hall' ? [[from, middle - 1.75], [middle + 1.75, to]] : room === 'workshop' ? [[from, 1.45], [3.2, to]] : [[from, to]]) m.box(b! - a!, 0.42, 0.13, (a! + b!) / 2, 0.3, 1.4, WALL).of('gloss').box(b! - a!, 0.06, 0.24, (a! + b!) / 2, 0.72, 1.4, FLOOR).of();
  m.box(w, 0.14, 0.14, x, 2.6, 1.4, DARK_TEAK).tilted(w, 0.09, 2.1, x, 2.93, 0.86, 0.29, OLD_TILE);
  for (let i = 0; i < 7; i++) m.tilted(0.06, 0.08, 1.95, from + 0.38 + i * 0.74, 2.85, 0.82, 0.29, DARK_TEAK);
  if (room === 'classroom') m.of('wood').box(1.5, 0.06, 0.34, x, 0.72, 0.36, TEAK).box(0.07, 0.4, 0.3, x - 0.62, 0.33, 0.36, DARK_TEAK).box(0.07, 0.4, 0.3, x + 0.62, 0.33, 0.36, DARK_TEAK).of();
}

/** The front, room by room. Only the part of the room someone stands in is left out of the picture, while the camera is in front of it. */
export const schoolMoving: Moving[] = [
  ...(['hall', 'classroom', 'workshop', 'computers'] as const).map((room): Moving => ({ at: [0, 0, FRONT], room, build: (m) => front(m, room) })),
  ...([-1, 1] as const).map((s): Moving => ({
    at: [ROOMS.hall + (s * 1.5) / 2, FLOOR_Y, 0.03],
    swing: s < 0 ? 100 : -100,
    door: { on: 0 },
    build(m) {
      // Each half has panels below and a small pane above
      m.box(0.74, 2.32, 0.07, -s * 0.375, 0, 0, '#7a4326');
      for (const [y, h] of [[0.12, 0.6], [0.84, 0.5]] as const) m.box(0.54, h, 0.1, -s * 0.375, y, 0, '#8d5230').box(0.42, h - 0.12, 0.125, -s * 0.375, y + 0.06, 0, '#9a5d38');
      m.window(0.44, 0.7, -s * 0.375, 1.46, 0).box(0.04, 0.7, 0.13, -s * 0.375, 1.46, 0, '#7a4326').box(0.46, 0.04, 0.13, -s * 0.375, 1.79, 0, '#7a4326');
      m.of('metal').rod([-s * 0.66, 0.95, 0.09], [-s * 0.66, 1.3, 0.09], 0.02, GOLD).rod([-s * 0.66, 0.95, -0.09], [-s * 0.66, 1.3, -0.09], 0.02, GOLD).of();
    },
  })),
  { at: [0, 0, 0], build: grounds },
];

const NAME = 'CHRIST KING COLLEGE';
export const schoolSigns: Sign[] = [
  { text: NAME, at: [5.525, 2.86, 10.66], size: [2.6, 0.62], colour: '#f7ecc9', arch: 0.3 },
  { text: NAME, at: [ROOMS.hall, 3.19, 2.972], size: [2.02, 0.22], colour: '#f7ecc9', on: 0 },
];

/** The white porch in the middle, with a gable, four posts and red steps. */
function porch(m: Massing, x: number) {
  m.at(x, 0, 0, 0, (p) => {
    p.box(3.7, 0.32, 1.5, 0, 0, 2.1, STONE).of('gloss').box(3.6, 0.04, 2.8, 0, 0.32, 1.45, FLOOR);
    for (let i = 0; i < 3; i++) p.box(3.2 + i * 0.3, 0.12, 0.34, 0, 0.22 - i * 0.1, 3 + i * 0.3, i % 2 ? '#a33a30' : '#8c3028');
    p.of();
    for (const px of [-1.6, -0.86, 0.86, 1.6]) for (const pz of [1.6, 2.6]) p.box(0.22, 2.35, 0.22, px, 0.34, pz, '#f8f3e6').box(0.3, 0.2, 0.3, px, 0.34, pz, FOOT).box(0.3, 0.1, 0.3, px, 2.6, pz, CREAM);
    p.box(3.7, 0.26, 0.24, 0, 2.7, 2.6, '#f8f3e6').box(0.24, 0.26, 2.5, -1.73, 2.7, 1.4, '#f8f3e6').box(0.24, 0.26, 2.5, 1.73, 2.7, 1.4, '#f8f3e6');
    // White lattice between the outer posts
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) p.box(0.03, 0.75, 0.04, s * (0.98 + i * 0.17), 0.36, 2.6, '#f8f3e6');
      p.box(0.56, 0.06, 0.08, s * 1.23, 1.1, 2.6, FLOOR);
    }
    p.at(0, 2.94, 1.32, 90, (r) => r.roof(3.1, 1.15, 4.3, 0, 0, 0, OLD_TILE));
    p.at(0, 2.95, 2.8, 90, (r) => r.of('paint').roof(0.2, 1.12, 4.16, 0, 0, 0, '#f8f3e6').of());
    // The gable, with boards along its edges and a name board
    for (const s of [-1, 1]) p.of('paint').rod([s * 2.12, 2.98, 2.92], [0, 4.13, 2.92], 0.055, '#f8f3e6', 0.055, 4).of();
    p.box(2.3, 0.34, 0.08, 0, 3.02, 2.9, '#f8f3e6').box(2.1, 0.24, 0.03, 0, 3.07, 2.95, MAROON).of('metal').cylinder(0.17, 0.17, 0.05, 0, 3.55, 2.9, GOLD, 24).of();
    // A lamp under the roof
    p.of('metal').rod([0, 2.95, 1.6], [0, 2.6, 1.6], 0.012, INK).turned([[0.02, 0.16], [0.13, 0.02], [0.12, 0], [0.02, 0.14]], 0, 2.42, 1.6, INK, 18).of();
    p.window(0.09, 0.09, 0, 2.38, 1.6);
    for (const s of [-1, 1]) pot(p, s * 2.15, 0.1, 3.1, 0.62, s > 0 ? PINK : GOLD);
  });
}

/* ---------- the rooms ---------- */

const EYE = 1.85;
const between = (x: number, left: [string, string], right: [string, string]): Way => ({
  rooms: [right[0], left[0]],
  names: [left[1], right[1]],
  gap: { at: [x, 1.4, DOORWAY.z], size: [0.6, 2.1, DOORWAY.w] },
  path: [[x + 1.4, EYE, -7.6, 80, -75], [x, EYE, DOORWAY.z, 90, -90], [x - 1.4, EYE, -7.6, 75, -80]],
});
const ways: Way[] = [
  between(-5.3, ['classroom', 'To my classroom'], ['hall', 'To the entrance']),
  between(-0.1, ['hall', 'To the entrance'], ['workshop', 'To the workshop']),
  between(5.1, ['workshop', 'To the workshop'], ['computers', 'To the computer room']),
];

/** Three painted walls, with a darker lower half as in most schools. `doors` are the sides with a doorway. */
function room(m: Massing, wall: string, lower: string, trim: string, doors: readonly ('left' | 'right')[]) {
  m.of('plaster').box(8, H, 0.1, 0, 0, -4, wall).of('paint').box(7.9, 1.45, 0.02, 0, 0.06, -3.94, lower).box(7.9, 0.06, 0.05, 0, 1.5, -3.93, trim).box(7.9, 0.2, 0.05, 0, 0, -3.92, trim).box(7.9, 0.1, 0.1, 0, H - 0.1, -3.92, trim);
  for (const [name, s] of [['left', -1], ['right', 1]] as const) {
    const parts: [d: number, z: number][] = doors.includes(name) ? [[1.85, -3.075], [4.45, 1.775]] : [[8, 0]];
    for (const [d, z] of parts) m.of('plaster').box(0.1, H, d, s * 3.98, 0, z, wall).of('paint').box(0.02, 1.45, d - 0.1, s * 3.92, 0.06, z, lower).box(0.05, 0.06, d - 0.1, s * 3.91, 1.5, z, trim).box(0.05, 0.2, d - 0.1, s * 3.9, 0, z, trim);
    if (doors.includes(name)) m.of('plaster').box(0.1, H - 3.36, 1.7, s * 3.98, 3.36, -1.3, wall);
    m.of('paint').box(0.1, 0.1, 7.9, s * 3.9, H - 0.1, 0, trim);
  }
  m.of('gloss').box(0.16, 0.22, 0.03, 3.4, 2.1, -3.93, '#fbf8ef').box(0.05, 0.09, 0.03, 3.4, 2.16, -3.91, '#e6dfce').of();
}

/** Square floor tiles in two colours. */
const tiled = (m: Massing, a: string, b: string, count = 8) => {
  const s = 8 / count;
  for (let i = 0; i < count; i++) for (let j = 0; j < count; j++) m.of('gloss').box(s - 0.015, 0.06, s - 0.015, -4 + s * (i + 0.5), 0, -4 + s * (j + 0.5), (i + j) % 2 ? a : b);
  m.of('stone').box(8, 0.045, 8, 0, 0, 0, '#a89a82').of();
};

/** A window in the back wall, with bars and wooden shutters folded back. */
function backWindow(m: Massing, x: number, y = 1.9, w = 1.4, h = 1.45) {
  m.window(w, h, x, y, -3.95).of('paint').box(w + 0.2, 0.08, 0.2, x, y - 0.08, -3.86, CREAM).box(w + 0.2, 0.09, 0.12, x, y + h, -3.89, CREAM);
  for (const s of [-1, 1]) m.box(0.09, h, 0.12, x + s * (w / 2 + 0.04), y, -3.89, CREAM);
  for (let i = 1; i < 6; i++) m.of('metal').rod([x - w / 2 + (w * i) / 6, y, -3.87], [x - w / 2 + (w * i) / 6, y + h, -3.87], 0.014, INK);
  m.of('metal').rod([x - w / 2, y + h / 2, -3.87], [x + w / 2, y + h / 2, -3.87], 0.012, INK).of();
}

/** A ceiling fan that keeps turning. */
function fan({ part, every }: Kit, x = 0, z = 0.4) {
  part([x, 0, z], (m) => m.of('metal').rod([0, 4.05, 0], [0, 4.5, 0], 0.025, CREAM).turned([[0, 0], [0.16, 0.02], [0.19, 0.09], [0.14, 0.17], [0, 0.18]], 0, 3.94, 0, CREAM, 24).of());
  const blades = part([x, 4.0, z], (m) => {
    for (let i = 0; i < 3; i++) m.at(0, 0, 0, i * 120, (b) => b.of('metal').box(0.36, 0.015, 0.07, 0.3, 0, 0, GREY).of('paint').box(1.05, 0.014, 0.2, 0.92, 0.004, 0, CREAM));
    m.of();
  });
  every((s) => (blades.rotation.y = -s * 3.4));
}

/** A round wall clock that shows ten past ten, as clocks in shops do. */
const clock = (m: Massing, x: number, y: number) => {
  m.of('wood').rod([x, y, -3.95], [x, y, -3.86], 0.36, DARK_TEAK, 0.36, 32).of('paint').rod([x, y, -3.86], [x, y, -3.85], 0.31, PAPER, 0.31, 32);
  for (let i = 0; i < 12; i++) m.box(0.022, 0.05, 0.01, x + Math.sin(i * 0.5236) * 0.265, y - 0.025 + Math.cos(i * 0.5236) * 0.265, -3.845, INK);
  m.of('metal').rod([x, y, -3.84], [x - 0.13, y + 0.09, -3.84], 0.013, INK).rod([x, y, -3.835], [x + 0.18, y + 0.12, -3.835], 0.009, INK).of();
};

/** A two-seat wooden desk facing the blackboard, with its bench behind. */
const pupilDesk = (m: Massing, x: number, z: number, turn = 0) =>
  m.at(x, 0.06, z, turn, (d) => {
    d.of('wood').tilted(1.7, 0.055, 0.72, 0, 1.08, 0, 0.12, TEAK).box(1.7, 0.05, 0.16, 0, 1.105, -0.42, TEAK).box(1.55, 0.04, 0.5, 0, 0.78, -0.05, DARK_TEAK).box(1.55, 0.3, 0.03, 0, 0.72, -0.44, DARK_TEAK);
    for (const s of [-1, 1]) d.box(0.06, 1.06, 0.08, s * 0.76, 0, -0.4, DARK_TEAK).box(0.06, 0.98, 0.08, s * 0.76, 0, 0.28, DARK_TEAK).box(0.06, 0.07, 1.4, s * 0.76, 0.1, 0.25, DARK_TEAK).box(0.06, 0.62, 0.08, s * 0.76, 0, 0.9, DARK_TEAK);
    d.box(1.7, 0.05, 0.36, 0, 0.62, 0.86, TEAK);
    // Ink wells, and lines that many pens have left
    for (const s of [-1, 1]) d.of('gloss').cylinder(0.045, 0.045, 0.012, s * 0.5, 1.152, -0.42, INK, 14).of('wood');
    d.of();
  });

const book = (m: Massing, x: number, y: number, z: number, w: number, d: number, turn: number, cover: string) =>
  m.at(x, y, z, turn, (b) => b.of('paint').box(w, 0.012, d, 0, 0, 0, cover).box(w - 0.02, 0.04, d - 0.02, 0.005, 0.012, 0, PAPER).box(w, 0.012, d, 0, 0.05, 0, cover).of());

/** A toothed wheel. */
const gear = (m: Massing, r: number, teeth: number, shade: string) => {
  m.of('metal').rod([0, 0, -0.05], [0, 0, 0.05], r, shade, r, 40).rod([0, 0, -0.07], [0, 0, 0.09], r * 0.24, GOLD, r * 0.24, 20);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    m.rod([Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 0], [Math.cos(a) * (r + 0.085), Math.sin(a) * (r + 0.085), 0], 0.05, shade, 0.034, 4);
  }
  for (let i = 0; i < 5; i++) m.rod([Math.cos(i * 1.2566) * r * 0.6, Math.sin(i * 1.2566) * r * 0.6, 0.045], [Math.cos(i * 1.2566) * r * 0.6, Math.sin(i * 1.2566) * r * 0.6, 0.056], r * 0.17, INK, r * 0.17, 16);
  m.of();
};

/** A desk computer with a flat screen. The picture on the screen is added by the room. */
const workstation = (m: Massing, x: number, z: number, turn = 0) =>
  m.at(x, 1.18, z, turn, (c) => {
    c.of('gloss').box(0.86, 0.54, 0.05, 0, 0.2, -0.12, '#22262c').box(0.78, 0.46, 0.012, 0, 0.245, -0.09, '#101722').of('metal').box(0.08, 0.22, 0.05, 0, 0, -0.16, '#3b4149').box(0.34, 0.02, 0.2, 0, 0, -0.14, '#3b4149');
    c.of('paint').box(0.62, 0.025, 0.2, -0.02, 0, 0.2, '#2f343b');
    for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) c.box(0.04, 0.012, 0.03, -0.29 + k * 0.054, 0.025, 0.13 + r * 0.043, '#59616b');
    c.of('gloss').pillow(0.07, 0.04, 0.12, 0.42, 0.02, 0.2, '#2f343b', 0, 0.9).of();
  });

const stool = (m: Massing, x: number, z: number, colour: string) => {
  m.of('metal');
  for (let i = 0; i < 4; i++) m.at(x, 0.06, z, 45 + i * 90, (l) => l.rod([0, 0, 0.27], [0, 0.66, 0.18], 0.022, GREY));
  m.of('fabric').cylinder(0.25, 0.25, 0.07, x, 0.7, z, colour, 26).of();
};

const plain = (options: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ vertexColors: true, ...options });
const flat = (g: THREE.Group) => {
  g.children.forEach((c) => (c.castShadow = c.receiveShadow = false));
  return g;
};

/** Turning wheels that speed up, run and slow down again. */
function wheels({ part, every, sound }: Kit): Act {
  const set = ([[0, 0, 0.52, 16, STEEL], [0.98, 0.32, 0.35, 11, '#c98a3a'], [0.62, -0.72, 0.3, 9, '#7f9aa6']] as const).map(([x, y, r, teeth, c]) => ({ g: part([x - 0.4, y + 2.35, 0.14], (m) => gear(m, r, teeth, c)), teeth }));
  let on = true;
  let speed = 0.4;
  let turned = 0;
  let last = 0;
  every((s) => {
    const passed = Math.min(0.1, Math.max(0, s - last));
    last = s;
    speed += ((on ? 1 : 0) - speed) * Math.min(1, passed * 1.6);
    turned += speed * passed * 0.8;
    set.forEach(({ g, teeth }, i) => (g.rotation.z = ((i ? -1 : 1) * turned * 16) / teeth + i * 0.17));
  });
  return { press: () => { on = !on; sound.step(); }, say: () => (on ? 'Stop the wheels' : 'Set them turning') };
}

/** The drill: a turning chuck that comes down when it is used. */
function drill({ part, every, sound }: Kit): Act {
  const head = part([0, 1.74, 0.22], (m) => {
    m.of('metal').rod([0, 0.18, 0], [0, -0.02, 0], 0.05, STEEL).rod([0, 0, 0], [0, -0.14, 0], 0.075, GREY, 0.045, 18).rod([0, -0.13, 0], [0, -0.42, 0], 0.017, STEEL, 0.012);
    for (let i = 0; i < 6; i++) m.box(0.04, 0.012, 0.018, 0, -0.38 + i * 0.045, 0, INK);
    m.of();
  });
  const handle = part([0.24, 1.86, 0.12], (m) => {
    for (let i = 0; i < 3; i++) m.of('metal').rod([0, 0, 0], [0.05, Math.cos(i * 2.094) * 0.3, Math.sin(i * 2.094) * 0.3], 0.014, STEEL).of('gloss').globe(0.035, 0.05, Math.cos(i * 2.094) * 0.3, Math.sin(i * 2.094) * 0.3, INK);
    m.of();
  });
  let fast = 0;
  let last = 0;
  every((s) => {
    head.rotation.y += fast * Math.min(0.1, Math.max(0, s - last)) * 30;
    last = s;
  });
  return {
    press() {
      sound.purr();
      return (s) => {
        const down = THREE.MathUtils.smoothstep(s, 0.4, 1.5) * (1 - THREE.MathUtils.smoothstep(s, 2.4, 3.4));
        fast = s < 3.6 ? THREE.MathUtils.smoothstep(s, 0, 0.5) * (1 - THREE.MathUtils.smoothstep(s, 3, 3.6)) : 0;
        head.position.y = 1.74 - 0.24 * down;
        handle.rotation.x = down * 1.9;
        return s < 3.7;
      };
    },
    say: () => 'Drill again',
  };
}

/** Small lights on the network box that blink as messages pass. */
function blinking({ part, every }: Kit) {
  const lamps = Array.from({ length: 12 }, (_, i) => flat(part([-0.36 + (i % 6) * 0.13, 1.13 + Math.floor(i / 6) * 0.42, 0.262], (m) => m.box(0.045, 0.03, 0.012, 0, 0, 0, i % 5 ? '#6fe08a' : '#ffc14d'), plain())));
  every((s) => lamps.forEach((l, i) => (l.visible = Math.sin(s * (3.1 + (i % 4) * 1.7) + i * 2.3) > -0.25)));
}

/** A little program that types itself, line by line. */
function typing({ part, every }: Kit) {
  const inks = ['#7ee29a', '#cfe8d6', '#f2c14e', '#7ee29a', '#cfe8d6'];
  const lines = ([[0, 0.36], [0.05, 0.44], [0.1, 0.3], [0.05, 0.4], [0, 0.2]] as const).map(([step, w], i) => flat(part([-0.3 + step, 2.02 - i * 0.085, 0.292], (m) => m.box(w, 0.03, 0.006, w / 2, 0, 0, inks[i]!), plain())));
  every((s) => {
    const at = (s * 0.8) % (lines.length + 4);
    lines.forEach((line, i) => (line.scale.x = THREE.MathUtils.clamp(at - i, 0.001, 1)));
  });
}

/** Flags in strips, so a wave can run along them. */
function flags({ part, every, sound }: Kit): Act {
  const strips = 7;
  const cloth = POLES.map(([x, colour, edge, high]) => {
    const pieces = Array.from({ length: strips }, (_, i) => part([0, 0, 0], (m) => m.of('fabric').box(0.17, 0.66, 0.012, 0.08, 0, 0, colour).box(0.17, 0.07, 0.016, 0.08, 0, 0, edge).box(0.17, 0.07, 0.016, 0.08, 0.59, 0, edge).box(i === strips - 1 ? 0.06 : 0.001, 0.66, 0.016, 0.135, 0, 0, edge).of()));
    return { x, high: high - 0.78, pieces, up: 1 };
  });
  const lay = (s: number) => cloth.forEach((f, n) => {
    let [x, z] = [f.x + 0.04, 0];
    f.pieces.forEach((p, i) => {
      const turn = Math.sin(s * 2.6 - i * 0.85 + n * 1.3) * (0.12 + i * 0.075);
      p.position.set(x, -2.3 + 0.9 + (f.high - 0.9) * f.up - i * 0.012, z);
      p.rotation.y = turn;
      x += Math.cos(turn) * 0.158;
      z -= Math.sin(turn) * 0.158;
    });
  });
  lay(0.6);
  every(lay);
  return {
    press() {
      sound.ping();
      // Down, a short wait, then up again, one after the other
      return (s) => {
        cloth.forEach((f, n) => (f.up = s === Infinity ? 1 : 1 - THREE.MathUtils.smoothstep(s, 0, 1.4) + THREE.MathUtils.smoothstep(s, 1.8 + n * 0.5, 4.6 + n * 0.5)));
        return s < 5.8;
      };
    },
    say: () => 'Raise them again',
  };
}

const placed = (id: keyof typeof ROOMS) => ({ id, at: [ROOMS[id], FLOOR_Y, BACK] as [number, number, number], scale: SCALE });

export const schoolInside: Interior = {
  wall: '#ffffff',
  finish: schoolFinish,
  ways,
  entry: {
    gate: { at: [6.6, 3.4, 18.4], look: [5.3, 1.9, 6], over: [-22, 26] },
    in: [[5.45, 2.1, 12.4, 4], [5.45, 2, 6.5, 4], [5.3, 1.95, 1.6, 12], [4.1, 1.9, -0.55, 50], [1.6, 1.9, -1, 66], [-0.9, 2, -0.95, 42], [-2.5, 2.1, -2.1, 6], [-2.7, 1.95, -4.3, 0], [-2.7, EYE, -5.7, 0]],
    out: [[-2.4, EYE, -6.4, 100], [-2.7, EYE, -5.6, 178], [-2.7, 2, -3.4, 180], [-2.4, 2.1, -1.1, 205], [-0.2, 2.5, 1.6, 215], [-1.6, 5, 9, 330]],
    front: -4.95,
    door: [-2.7, 2.6, -1.7],
    view: { target: [1.1, 0.6, 0.4], size: [25.5, 18], from: [-0.36, 0.62, 1], room: [4.2, 2.6] },
  },
  yard: {
    flags: {
      at: [FLAGS[0], 2.4, FLAGS[2]],
      size: [3.4, 5.2, 1.2],
      alive: flags,
    },
  },
  rooms: [
    {
      ...placed('hall'),
      shell(m) {
        room(m, '#f6e7c8', '#d98d57', MAROON, ['left', 'right']);
        tiled(m, '#eadfc8', '#8c3a3c');
        // A glass cabinet of cups
        m.of('wood').box(2.7, 0.75, 0.62, -1.55, 0.06, -3.58, TEAK).box(2.8, 0.07, 0.7, -1.55, 0.81, -3.56, DARK_TEAK).box(2.7, 2, 0.05, -1.55, 0.88, -3.88, '#7f2c3c').box(2.8, 0.09, 0.7, -1.55, 2.88, -3.56, DARK_TEAK);
        for (const x of [-2.87, -1.55, -0.23]) m.box(0.07, 2, 0.07, x, 0.88, -3.28, TEAK);
        for (const x of [-2.2, -0.9]) for (const y of [0.18]) m.box(1.18, 0.5, 0.03, x, y, -3.26, '#a8703f').of('metal').globe(0.03, x + 0.45, 0.45, -3.22, GOLD).of('wood');
        m.box(2.62, 0.05, 0.5, -1.55, 1.86, -3.6, TEAK);
        for (const [i, x] of [-2.6, -2.05, -1.55, -1, -0.5].entries()) for (const y of [0.88, 1.91]) {
          const s = 0.62 + ((i * 7 + (y > 1 ? 3 : 0)) % 4) * 0.13;
          const c = (i + (y > 1 ? 1 : 0)) % 3 ? GOLD : STEEL;
          m.of('wood').cylinder(0.13 * s, 0.16 * s, 0.13 * s, x, y, -3.6, INK, 20).of('metal').turned([[0.1, 0], [0.05, 0.05], [0.028, 0.2], [0.06, 0.28], [0.15, 0.42], [0.2, 0.72], [0.19, 0.72], [0.13, 0.42], [0, 0.32]].map(([r, h]) => [r! * s, h! * s] as const), x, y + 0.13 * s, -3.6, c, 26);
          for (const side of [-1, 1]) m.tube([[x + side * 0.17 * s, y + 0.76 * s, -3.6], [x + side * 0.31 * s, y + 0.72 * s, -3.6], [x + side * 0.27 * s, y + 0.56 * s, -3.6], [x + side * 0.13 * s, y + 0.52 * s, -3.6]], 0.016 * s, c);
        }
        m.of();
        clock(m, 0.45, 3.4);
        // A long bench, umbrellas and a tall plant
        m.of('wood').box(0.5, 0.07, 2.4, -3.45, 0.72, 2, TEAK);
        for (const z of [1, 3]) m.box(0.44, 0.68, 0.08, -3.45, 0.06, z, DARK_TEAK);
        m.box(0.06, 0.12, 2.4, -3.72, 1.15, 2, TEAK).of();
        pot(m, 3.4, 0.06, 2.9, 1.05);
        m.of('fabric').box(1.9, 0.03, 0.8, 0, 0.06, 2.7, '#6b4630').box(1.7, 0.036, 0.6, 0, 0.06, 2.7, '#a8855a').of();
        // A row of framed class pictures, drawn small
        for (let i = 0; i < 3; i++) {
          const y = 3.12;
          m.of('wood').box(0.86, 0.62, 0.05, -2.6 + i * 1.02, y, -3.92, DARK_TEAK).of('paint').box(0.74, 0.5, 0.02, -2.6 + i * 1.02, y + 0.06, -3.89, '#dcd3bd').box(0.66, 0.2, 0.01, -2.6 + i * 1.02, y + 0.3, -3.875, '#a9c4cc').box(0.66, 0.12, 0.01, -2.6 + i * 1.02, y + 0.08, -3.875, '#9a8a62');
          for (let k = 0; k < 7; k++) m.box(0.055, 0.13, 0.01, -2.86 + i * 1.02 + k * 0.087, y + 0.16, -3.87, CREAM).globe(0.022, -2.86 + i * 1.02 + k * 0.087, y + 0.32, -3.87, '#8a5b3e');
          m.of();
        }
      },
      alive: (kit) => fan(kit),
      things: {
        notices: {
          at: [2.15, 1.6, -3.9],
          build(m) {
            m.of('wood').box(2.2, 1.5, 0.06, 0, 0, 0, DARK_TEAK).of('fabric').box(2.04, 1.34, 0.03, 0, 0.08, 0.03, '#3f6b52').of('paint');
            ([[-0.72, 0.72, 0.46, 0.58, PAPER, -2], [-0.14, 0.62, 0.5, 0.66, '#f2dd9a', 1], [0.46, 0.76, 0.42, 0.5, '#cfe3ea', 2], [0.82, 0.24, 0.32, 0.42, PAPER, -3], [-0.62, 0.18, 0.56, 0.38, '#f0c3c9', 2], [0.24, 0.16, 0.62, 0.4, PAPER, -1]] as const).forEach(([x, y, w, h, c, turn], i) => {
              m.box(w, h, 0.008, x, y, 0.066 + i * 0.001, c).of('gloss').globe(0.03, x + turn * 0.01, y + h - 0.05, 0.085, [RED, TEAL, GOLD][i % 3]!).of('paint').box(w * 0.7, 0.03, 0.004, x, y + h - 0.15, 0.074 + i * 0.001, MAROON);
              for (let l = 0; l < Math.floor((h - 0.2) / 0.06); l++) m.box(w * (l % 3 === 2 ? 0.5 : 0.78), 0.012, 0.004, x - (l % 3 === 2 ? w * 0.14 : 0), y + h - 0.22 - l * 0.055, 0.074 + i * 0.001, '#8a877e');
            });
            m.of();
          },
        },
        bell: {
          at: [2.95, 0.06, 0.55],
          build(m) {
            for (const x of [-0.55, 0.55]) m.of('wood').box(0.13, 2.5, 0.13, x, 0, 0, DARK_TEAK).box(0.16, 0.12, 0.9, x, 0, 0, DARK_TEAK).tilted(0.08, 0.75, 0.08, x, 0.36, 0.24, -0.62, TEAK).tilted(0.08, 0.75, 0.08, x, 0.36, -0.24, 0.62, TEAK);
            m.box(1.4, 0.15, 0.17, 0, 2.5, 0, TEAK).of('metal').box(0.18, 0.1, 0.22, 0, 2.42, 0, INK).of();
          },
          swing: {
            at: [0, 2.44, 0],
            build(m) {
              m.cylinder(0.035, 0.035, 0.22, 0, -0.22, 0, INK, 12).turned([[0.44, 0], [0.46, 0.03], [0.36, 0.16], [0.29, 0.4], [0.27, 0.55], [0.17, 0.66], [0, 0.69]], 0, -0.88, 0, '#c08a2e', 36).turned([[0.375, 0], [0.38, 0.02], [0.35, 0.05]], 0, -0.72, 0, '#e3b04a', 36).globe(0.09, 0, -0.9, 0, INK).rod([0, -0.9, 0], [0.02, -1.55, 0.02], 0.016, '#e9dcc0').globe(0.045, 0.02, -1.56, 0.02, RED);
            },
          },
        },
        bat: {
          at: [-3.45, 0.06, 0.1],
          turn: 70,
          look: 40,
          build(m) {
            m.at(0, 0, 0, 0, (b) => {
              b.of('wood').tilted(0.3, 1.12, 0.09, 0, 0.6, 0, -0.17, '#e0c48f').tilted(0.05, 1.05, 0.05, 0, 0.62, -0.055, -0.17, '#d2b27a').of('fabric').rod([0, 1.13, -0.09], [0, 1.68, -0.185], 0.036, '#2f5f9a', 0.034, 14);
              for (let i = 0; i < 9; i++) b.rod([0, 1.18 + i * 0.055, -0.098 - i * 0.0095], [0, 1.195 + i * 0.055, -0.1 - i * 0.0095], 0.041, '#264d7d', 0.041, 14);
              b.of('paint').tilted(0.2, 0.26, 0.004, 0, 0.82, 0.015, -0.17, RED);
              for (const x of [0.36, 0.5, 0.64]) b.of('wood').rod([x, 0, -0.1], [x, 1.42, -0.16], 0.03, '#d9b67c', 0.026, 14);
              b.rod([0.36, 1.44, -0.16], [0.49, 1.44, -0.16], 0.018, TEAK).rod([0.51, 1.44, -0.16], [0.64, 1.44, -0.16], 0.018, TEAK);
              b.of('gloss').globe(0.1, -0.32, 0.1, 0.22, '#a32a26').of('fabric').tube(Array.from({ length: 13 }, (_, i) => [-0.32 + Math.cos(i * 0.5236) * 0.101, 0.1 + Math.sin(i * 0.5236) * 0.101, 0.22] as const), 0.006, PAPER, 30).of();
            });
          },
        },
      },
    },
    {
      ...placed('classroom'),
      shell(m) {
        room(m, '#f3ecd8', '#8fb3a6', '#4f7f74', ['right']);
        // Red cement floor in large squares, polished by many shoes
        tiled(m, '#9c4a3a', '#a4513f', 4);
        for (const x of [-3, 3.02]) if (x < 0) backWindow(m, x, 1.9, 1.15);
        // Teacher's table, with papers, a lamp of its own and flowers
        m.of('wood').box(1.7, 0.07, 0.86, 2.45, 1.16, -2.75, TEAK).box(1.55, 0.6, 0.05, 2.45, 0.56, -2.4, DARK_TEAK);
        for (const x of [1.7, 3.2]) for (const z of [-3.08, -2.42]) m.box(0.09, 1.1, 0.09, x, 0.06, z, DARK_TEAK);
        ['#b8322a', '#4f7472', '#d9a441', '#3a5a80', '#7a2238'].forEach((c, i) => book(m, 2.95 + (i % 2) * 0.03, 1.23 + i * 0.062, -2.85, 0.4, 0.52, i * 4 - 8, c));
        cup(m, 1.92, 1.23, -2.6, PAPER, null);
        for (let i = 0; i < 4; i++) m.of('wood').rod([1.92 + (i - 1.5) * 0.03, 1.25, -2.6], [1.9 + (i - 1.5) * 0.07, 1.6, -2.62], 0.012, [RED, GOLD, NAVY, TEAL][i]!).of();
        // Desks
        for (const [x, z] of [[-2.35, 0], [-2.35, 2.3], [0.1, 0], [2.5, 2.3]] as const) pupilDesk(m, x, z);
        book(m, -2.7, 1.2, 0, 0.36, 0.48, 6, '#3a5a80');
        book(m, 0.4, 1.2, 0, 0.36, 0.48, -5, '#4f7472');
        book(m, -2, 1.2, 2.3, 0.36, 0.48, 4, MAROON);
        book(m, 2.7, 1.2, 2.32, 0.36, 0.48, -8, '#d9a441');
        clock(m, 2.9, 3.75);
        // Letters over the board, shapes on the left wall
        for (let i = 0; i < 12; i++) m.of('paint').box(0.26, 0.3, 0.01, -2.05 + i * 0.33, 3.86, -3.93, ['#f2dd9a', '#cfe3ea', '#f0c3c9', '#d5e4c3'][i % 4]!).box(0.13, 0.03, 0.006, -2.05 + i * 0.33, 3.9 + (i % 3) * 0.07, -3.92, NAVY).box(0.03, 0.17, 0.006, -2.09 + i * 0.33 + (i % 4) * 0.025, 3.92, -3.92, NAVY).of();
        m.of('paint').box(0.02, 1.25, 1.7, -3.9, 2.1, 0.6, PAPER).of('wood').rod([-3.88, 3.36, -0.3], [-3.88, 3.36, 1.5], 0.03, DARK_TEAK).rod([-3.88, 2.08, -0.3], [-3.88, 2.08, 1.5], 0.03, DARK_TEAK).of('paint');
        m.box(0.01, 1.1, 1.55, -3.885, 2.18, 0.6, '#9fcfe0').pillow(0.02, 0.62, 0.36, -3.88, 2.7, 0.62, '#9dc27a', 0, 0.95).pillow(0.024, 0.26, 0.2, -3.876, 2.58, 0.62, '#d9b86a', 0, 0.95).of();
        // A shelf of exercise books
        m.of('wood').box(0.5, 0.06, 1.7, -3.66, 0.62, 3.05, TEAK).box(0.5, 0.06, 1.7, -3.66, 1.16, 3.05, TEAK).box(0.5, 1.2, 0.06, -3.66, 0.06, 2.2, TEAK).box(0.5, 1.2, 0.06, -3.66, 0.06, 3.9, TEAK).of();
        for (let i = 0; i < 9; i++) m.of('paint').box(0.34, 0.3 + (i % 3) * 0.05, 0.1, -3.64, 0.68, 2.36 + i * 0.13, ['#3a5a80', '#b8322a', '#4f7472', '#d9a441'][i % 4]!).of();
      },
      alive: (kit) => fan(kit, 0, 0.8),
      sun: [{ at: [-3, 1.9, -3.82], size: [1.15, 1.45], reach: [1.7, -2.2, 3.4] }],
      things: {
        board: {
          at: [-0.2, 1.75, -3.9],
          build(m) {
            m.of('wood').box(3.9, 1.95, 0.07, 0, 0, 0, TEAK).of('paint').box(3.7, 1.75, 0.03, 0, 0.1, 0.035, '#2c473e').of('wood').box(3.8, 0.06, 0.2, 0, -0.05, 0.1, TEAK).of();
            m.of('fabric').box(0.32, 0.1, 0.12, 1.45, 0.01, 0.12, '#c9bda4').of('paint');
            for (const [x, c] of [[-1.2, CHALK], [-0.95, '#f2dd9a'], [-0.74, '#f0c3c9']] as const) m.rod([x, 0.03, 0.12], [x + 0.14, 0.03, 0.13], 0.018, c, 0.018, 10);
            // What is left of the last lesson
            for (let i = 0; i < 4; i++) m.box(0.75 - (i % 3) * 0.16, 0.022, 0.006, -1.35 - (i % 3) * 0.08, 1.62 - i * 0.13, 0.067, '#8fa89d');
            m.of();
          },
          /** The first sketch of the city, in chalk. */
          sketch(m) {
            const line = (x: number, y: number, w: number, h: number, c = CHALK) => m.box(w, h, 0.008, x, y, 0.07, c);
            line(0.1, 0.4, 3.2, 0.028);
            for (const [x, w, h] of [[-1.05, 0.46, 0.38], [-0.38, 0.34, 0.78], [0.12, 0.38, 0.5], [0.72, 0.46, 0.3]] as const) {
              line(x - w / 2, 0.4, 0.024, h);
              line(x + w / 2, 0.4, 0.024, h);
              line(x, 0.4 + h, w + 0.024, 0.024);
              for (let k = 0; k < Math.floor(h / 0.2); k++) for (const s of [-1, 1]) line(x + s * w * 0.22, 0.47 + k * 0.18, 0.07, 0.08, '#f2dd9a');
            }
            line(1.4, 0.4, 0.024, 0.85);
            line(1.52, 0.4, 0.024, 0.85);
            line(1.46, 1.25, 0.2, 0.12, '#f2dd9a');
            for (let i = 0; i < 5; i++) line(-1.2 + i * 0.64, 0.22 + (i % 2) * 0.06, 0.36, 0.02, '#8fc3cf');
            m.rod([0.72, 1.5, 0.066], [0.72, 1.5, 0.076], 0.13, '#f2dd9a', 0.13, 20);
            for (let i = 0; i < 8; i++) m.rod([0.72 + Math.cos(i * 0.785) * 0.18, 1.5 + Math.sin(i * 0.785) * 0.18, 0.072], [0.72 + Math.cos(i * 0.785) * 0.25, 1.5 + Math.sin(i * 0.785) * 0.25, 0.072], 0.01, '#f2dd9a', 0.01, 4);
          },
        },
        desk: {
          at: [0.1, 0, 2.3],
          build(m) {
            pupilDesk(m, 0, 0);
            // An open book, a pencil box, a set square and a school bag
            m.at(-0.35, 1.2, 0, 4, (b) => {
              for (const s of [-1, 1]) b.of('paint').pillow(0.34, 0.05, 0.46, s * 0.165, 0, 0, PAPER, 0.12, 0.35);
              for (let i = 0; i < 6; i++) for (const s of [-1, 1]) b.box(0.22, 0.004, 0.012, s * 0.17, 0.028 - (i - 2.5) * 0.007, -0.15 + i * 0.055, '#8a94a5');
              b.of('wood').rod([0.2, 0.05, -0.1], [0.34, 0.04, 0.16], 0.012, GOLD).of();
            });
            m.of('metal').soft(0.42, 0.06, 0.16, 0.38, 1.18, -0.2, '#3f86a0', 0.3).of('paint').tilted(0.3, 0.012, 0.03, 0.4, 1.165, 0.1, 0.12, '#e08a4f').tilted(0.03, 0.012, 0.24, 0.27, 1.165, 0.0, 0.12, '#e08a4f').of();
            m.of('fabric').soft(0.56, 0.68, 0.32, 0.42, 0.72, 0.86, '#2d5378', 0.35).soft(0.44, 0.3, 0.13, 0.42, 0.76, 1.06, '#254563', 0.35).tube([[0.3, 1.36, 0.86], [0.36, 1.48, 0.86], [0.48, 1.48, 0.86], [0.54, 1.36, 0.86]], 0.022, INK).of('metal').box(0.05, 0.05, 0.02, 0.42, 0.96, 1.13, GOLD).of();
          },
        },
        globe: {
          at: [2.2, 1.23, -2.95],
          build(m) {
            m.of('wood').turned([[0, 0], [0.17, 0], [0.18, 0.03], [0.05, 0.06], [0.03, 0.12]], 0, 0, 0, DARK_TEAK, 24).of('metal').tube(Array.from({ length: 11 }, (_, i) => [Math.sin(0.41 + i * 0.314) * 0.31, 0.44 + Math.cos(0.41 + i * 0.314) * 0.31, 0] as const), 0.014, GOLD, 30).of();
          },
          alive({ part, every }) {
            const ball = part([0, 0.44, 0], (m) => {
              m.of('gloss').globe(0.27, 0, 0, 0, '#4f93ad').of('paint');
              for (const [a, b, w, h, c] of [[0.3, 0.45, 0.24, 0.2, '#8aa858'], [1, 0.05, 0.2, 0.28, '#c2a35c'], [1.5, 0.75, 0.42, 0.2, '#8aa858'], [2.25, 0.2, 0.17, 0.17, '#a9b463'], [2.9, -0.45, 0.2, 0.13, '#c98a4f'], [4.2, 0.6, 0.3, 0.22, '#8aa858'], [4.75, -0.3, 0.2, 0.3, '#7f9f50'], [0, 1.4, 0.2, 0.2, PAPER], [0, -1.45, 0.26, 0.26, PAPER]] as const) {
                m.pillow(w, h, w * 0.7, Math.cos(a) * Math.cos(b) * 0.205, Math.sin(b) * 0.215, Math.sin(a) * Math.cos(b) * 0.205, c, 0, 0.95);
              }
              m.of();
            });
            ball.rotation.z = -0.41;
            let turned = 0;
            let push = 0;
            let last = 0;
            every((s) => {
              const passed = Math.min(0.1, Math.max(0, s - last));
              last = s;
              push *= Math.exp(-passed * 0.7);
              turned += passed * (0.15 + push);
              ball.rotation.y = turned;
            });
            return { press: () => { push = 7; }, say: () => 'Spin it again' };
          },
        },
      },
    },
    {
      ...placed('workshop'),
      shell(m) {
        room(m, '#e7ecea', '#6f97a8', '#33566a', ['left', 'right']);
        tiled(m, '#8d9290', '#959a97', 4);
        // Yellow lines that keep people away from machines
        m.of('paint').box(2.7, 0.012, 0.08, 2.4, 0.06, -1.35, '#e8b52c').box(0.08, 0.012, 2.5, 1.05, 0.06, -2.6, '#e8b52c');
        backWindow(m, 0.35, 2.3, 1.1, 1.2);
        // A bench with a vice in the middle of the room
        m.of('wood').box(3.1, 0.14, 1.3, -1.3, 1.08, 1.5, TEAK).box(2.9, 0.08, 1.05, -1.3, 0.32, 1.5, DARK_TEAK);
        for (const x of [-2.7, 0.1]) for (const z of [0.98, 2.02]) m.box(0.15, 1.05, 0.15, x, 0.06, z, DARK_TEAK);
        m.of('metal').box(0.3, 0.16, 0.34, -2.45, 1.22, 1.75, MACHINE).box(0.34, 0.24, 0.1, -2.45, 1.32, 1.92, MACHINE).box(0.34, 0.24, 0.1, -2.45, 1.32, 2.12, MACHINE).rod([-2.45, 1.38, 2.1], [-2.45, 1.38, 2.36], 0.03, STEEL).rod([-2.6, 1.38, 2.34], [-2.3, 1.38, 2.34], 0.014, STEEL);
        // A half-made wooden bridge, a plane and shavings
        m.of('wood');
        for (const z of [1.25, 1.6]) {
          m.box(1.35, 0.035, 0.035, -0.8, 1.25, z, '#d9b67c').box(1, 0.035, 0.035, -0.8, 1.6, z, '#d9b67c');
          for (let i = 0; i < 6; i++) m.rod([-1.45 + i * 0.26, i % 2 ? 1.6 : 1.26, z], [-1.19 + i * 0.26, i % 2 ? 1.26 : 1.6, z], 0.014, '#cfa669');
        }
        for (let i = 0; i < 7; i++) m.box(0.05, 0.02, 0.38, -1.4 + i * 0.2, 1.285, 1.425, '#e2c48d');
        m.soft(0.42, 0.1, 0.12, -1.75, 1.22, 1.25, '#8a5430', 0.3).of('metal').box(0.4, 0.02, 0.11, -1.75, 1.22, 1.25, STEEL).of('wood');
        for (let i = 0; i < 12; i++) m.tube([[0, 0, 0], [0.03, 0.03, 0.01], [0.05, 0.01, 0.03], [0.03, 0, 0.05]].map(([a, b, c]) => [-2.1 + (i % 4) * 0.13 + a!, 1.225 + b!, 1.08 + (i % 3) * 0.13 + c!] as const), 0.006, '#e6cf9f', 8);
        m.of();
        stool(m, -0.6, 2.75, RED);
        stool(m, -2, 2.8, NAVY);
        // Safety signs, helmets on hooks and an extinguisher
        for (const [x, c] of [[-0.75, '#2f6fae'], [-0.4, '#e8b52c']] as const) m.of('paint').rod([x, 3.55, -3.94], [x, 3.55, -3.92], 0.15, c, 0.15, 28).box(0.13, 0.05, 0.01, x, 3.52, -3.915, PAPER).of();
        for (const [z, c] of [[1.3, '#e8b52c'], [1.85, PAPER], [2.4, '#e8b52c']] as const) m.of('metal').rod([3.93, 2.7, z], [3.78, 2.7, z], 0.014, INK).of('gloss').turned([[0.24, 0], [0.2, 0.02], [0.18, 0.12], [0.1, 0.2], [0, 0.22]], 3.72, 2.46, z, c, 24).of();
        m.of('gloss').cylinder(0.13, 0.13, 0.62, 3.6, 0.5, 3.1, RED, 22).turned([[0.13, 0], [0.09, 0.08], [0.04, 0.12]], 3.6, 1.12, 3.1, RED, 22).of('metal').box(0.05, 0.08, 0.2, 3.6, 1.24, 3.1, INK).tube([[3.6, 1.26, 3.18], [3.6, 1.2, 3.34], [3.6, 0.8, 3.32]], 0.018, INK).box(0.3, 0.44, 0.3, 3.6, 0.06, 3.1, '#59616b').of();
        // A drawing on a stand
        m.at(-3.35, 0.06, 2.6, 65, (d) => {
          d.of('wood').tilted(1.3, 0.9, 0.04, 0, 1.55, 0, -0.35, '#d9b67c').of('paint').tilted(1.12, 0.74, 0.006, 0, 1.558, 0.026, -0.35, '#2e5f91').of('wood');
          for (const s of [-1, 1]) d.rod([s * 0.5, 0, 0.3], [s * 0.45, 1.5, 0], 0.03, DARK_TEAK).rod([s * 0.5, 0, -0.4], [s * 0.45, 1.5, -0.02], 0.03, DARK_TEAK);
          d.of('paint').tilted(0.7, 0.012, 0.004, -0.05, 1.66, -0.006, -0.35, PAPER).tilted(0.7, 0.012, 0.004, -0.05, 1.46, 0.067, -0.35, PAPER).tilted(0.012, 0.21, 0.004, -0.4, 1.56, 0.03, -0.35, PAPER).tilted(0.012, 0.21, 0.004, 0.3, 1.56, 0.03, -0.35, PAPER).of();
        });
      },
      alive: (kit) => fan(kit, 0, 0.8),
      things: {
        wheels: {
          at: [-2.35, 0, -3.84],
          build(m) {
            m.of('wood').box(2.6, 2, 0.07, 0, 1.35, 0, '#b98a55').box(2.7, 0.07, 0.12, 0, 1.3, 0.02, DARK_TEAK).box(2.7, 0.07, 0.12, 0, 3.35, 0.02, DARK_TEAK).of('metal');
            for (const [x, y] of [[-0.4, 2.35], [0.58, 2.67], [0.22, 1.63]] as const) m.rod([x, y, 0], [x, y, 0.1], 0.06, INK, 0.06, 16);
            // Spanners by size
            for (let i = 0; i < 4; i++) m.rod([-1.12 + i * 0.13, 1.55, 0.06], [-1.12 + i * 0.13, 1.8 + i * 0.04, 0.06], 0.02, STEEL).rod([-1.12 + i * 0.13, 1.83 + i * 0.04, 0.045], [-1.12 + i * 0.13, 1.83 + i * 0.04, 0.075], 0.05, STEEL, 0.05, 6);
            m.of();
          },
          alive: wheels,
        },
        drill: {
          at: [2.3, 0.06, -3],
          build(m) {
            m.of('metal').box(1.1, 0.7, 0.8, 0, 0, 0, '#59616b').box(1.2, 0.07, 0.9, 0, 0.7, 0, GREY).box(0.62, 0.07, 0.62, 0, 0.77, 0.08, MACHINE).rod([0, 0.8, -0.18], [0, 2.3, -0.18], 0.075, STEEL, 0.075, 22).box(0.5, 0.05, 0.42, 0, 1.18, 0.16, MACHINE).rod([0, 1.2, -0.18], [0, 1.3, -0.18], 0.13, MACHINE, 0.13, 20);
            m.of('gloss').soft(0.44, 0.42, 0.78, 0, 1.84, 0.02, MACHINE, 0.25).soft(0.5, 0.17, 0.86, 0, 2.24, 0, '#3f6a5f', 0.3).of('metal').cylinder(0.16, 0.16, 0.34, 0, 2.02, -0.52, GREY, 20);
            m.of('gloss').rod([0.12, 1.98, 0.41], [0.12, 1.98, 0.44], 0.035, '#3fae5a', 0.035, 14).rod([-0.12, 1.98, 0.41], [-0.12, 1.98, 0.45], 0.045, RED, 0.045, 16);
            m.of('wood').box(0.34, 0.09, 0.2, 0, 1.23, 0.2, '#d9b67c').of();
          },
          alive: drill,
        },
        tools: {
          at: [3.86, 1.75, 1.75],
          turn: -90,
          look: -60,
          build(m) {
            m.of('wood').box(0.001, 0.001, 0.001, 0, 0, 0, TEAK);
            m.box(1.9, 0.62, 0.34, 0, -1.1, 0.12, RED).of('metal');
            for (let i = 0; i < 3; i++) m.box(1.8, 0.16, 0.02, 0, -1.07 + i * 0.2, 0.3, '#a82f2a').box(0.5, 0.025, 0.04, 0, -0.95 + i * 0.2, 0.32, STEEL);
            // An electric motor, opened up to show its copper
            m.of('gloss').rod([-0.5, -0.26, 0.12], [0.16, -0.26, 0.12], 0.2, '#3f6a8a', 0.2, 28).of('metal');
            for (let i = 0; i < 9; i++) m.rod([-0.46 + i * 0.07, -0.26, 0.12], [-0.43 + i * 0.07, -0.26, 0.12], 0.215, '#355c79', 0.215, 28);
            m.rod([0.16, -0.26, 0.12], [0.3, -0.26, 0.12], 0.15, '#c0703a', 0.13, 24).rod([0.28, -0.26, 0.12], [0.56, -0.26, 0.12], 0.035, STEEL, 0.035, 16).box(0.6, 0.06, 0.3, -0.17, -0.48, 0.12, INK).of();
          },
        },
      },
    },
    {
      ...placed('computers'),
      shell(m) {
        room(m, '#eef3f4', '#9db9d3', '#3f5f86', ['left']);
        tiled(m, '#dfe3e2', '#cfd6d8');
        backWindow(m, 2.95, 2.1, 1.2, 1.3);
        // Long desks along the back and the right, and one in the middle
        const table = (x: number, z: number, w: number, d: number) => {
          m.of('wood').box(w, 0.06, d, x, 1.12, z, '#c99a62').of('metal');
          for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(0.06, 1.08, 0.06, x + a * (w / 2 - 0.08), 0.06, z + b * (d / 2 - 0.08), '#59616b');
          m.of('paint').box(w - 0.2, 0.3, 0.02, x, 0.8, z - d / 2 + 0.06, '#8fa3b3').of();
        };
        table(1.4, -3.3, 4.6, 0.95);
        table(-1.1, 1.5, 3.4, 0.95);
        for (const x of [1.5, 2.9]) workstation(m, x, -3.35);
        for (const x of [-1.95, -0.3]) workstation(m, x, 1.45);
        for (const [x, z, c] of [[0.2, -2.35, NAVY], [1.5, -2.3, TEAL], [2.9, -2.35, NAVY], [-1.95, 2.55, TEAL], [-0.3, 2.5, NAVY]] as const) stool(m, x, z, c);
        // A whiteboard with a flow chart
        m.of('metal').box(2, 1.25, 0.05, -2.4, 1.95, -3.92, STEEL).of('gloss').box(1.88, 1.13, 0.02, -2.4, 2.01, -3.885, '#fbfcfa').of('paint');
        for (const [x, y, w, h, c] of [[-2.4, 2.84, 0.46, 0.18, '#2f6fae'], [-2.4, 2.46, 0.5, 0.2, '#c43a33'], [-2.95, 2.12, 0.4, 0.18, '#2f7a4c'], [-1.85, 2.12, 0.4, 0.18, '#2f7a4c']] as const) m.box(w, 0.02, 0.006, x, y, -3.87, c).box(w, 0.02, 0.006, x, y + h, -3.87, c).box(0.02, h, 0.006, x - w / 2, y, -3.87, c).box(0.02, h, 0.006, x + w / 2, y, -3.87, c).box(w * 0.5, 0.02, 0.006, x, y + h / 2, -3.87, INK);
        m.box(0.018, 0.18, 0.006, -2.4, 2.66, -3.87, INK);
        for (const s of [-1, 1]) m.box(0.3, 0.018, 0.006, -2.4 + s * 0.4, 2.55, -3.87, INK).box(0.018, 0.25, 0.006, -2.4 + s * 0.55, 2.3, -3.87, INK);
        for (const [i, c] of [INK, RED, '#2f6fae'].entries()) m.rod([-2.9 + i * 0.2, 1.97, -3.84], [-2.76 + i * 0.2, 1.97, -3.84], 0.018, c, 0.018, 10);
        m.of();
        // A low bookcase under the board, and an air conditioner
        m.of('wood').box(1.7, 0.05, 0.42, -2.4, 1.1, -3.68, '#c99a62').box(1.7, 0.05, 0.42, -2.4, 0.3, -3.68, '#c99a62');
        for (const x of [-3.23, -1.57]) m.box(0.05, 1.06, 0.42, x, 0.06, -3.68, '#c99a62');
        m.of();
        books(m, -3.16, -1.64, 0.35, -3.72, 0.6);
        m.of('gloss').soft(1.5, 0.42, 0.34, 0.9, 3.75, -3.76, '#f7f8f7', 0.25).of('paint').box(1.3, 0.03, 0.02, 0.9, 3.82, -3.585, '#b9c1c6').box(0.05, 0.02, 0.01, 1.5, 3.98, -3.585, '#6fe08a').of();
        clock(m, 2.95, 3.85);
        clayPot(m, 3.4, 0.06, 2.9, 1.0, '#e9e2d2');
        m.of('leaf').fronds(14, 1.5, 0.18, 3.4, 0.5, 2.9, LEAF).of();
      },
      alive(kit) {
        fan(kit, 0, 1);
        const { part } = kit;
        // What the screens show
        const glow = plain();
        for (const [x, z, n] of [[1.5, -3.35, 0], [2.9, -3.35, 1], [-1.95, 1.45, 2], [-0.3, 1.45, 3]] as const) flat(part([x, 1.18, z], (m) => {
          m.box(0.76, 0.44, 0.004, 0, 0.255, -0.078, ['#24507c', '#1b2230', '#2f6d5f', '#24507c'][n]!);
          if (n === 1) for (let i = 0; i < 6; i++) m.box(0.2 + ((i * 5) % 4) * 0.08, 0.025, 0.004, -0.3 + ((i * 5) % 4) * 0.04 + 0.1, 0.62 - i * 0.055, -0.074, ['#58d0c8', '#f2c14e', '#d8487f'][i % 3]!);
          else for (let i = 0; i < 4; i++) m.box(0.12, 0.1, 0.004, -0.25 + i * 0.165, 0.32 + ((i * n) % 3) * 0.09, -0.074, ['#f2c14e', '#f7f1e2', '#7fd0c4', '#e08a4f'][i]!);
        }, glow));
      },
      sun: [{ at: [2.95, 2.1, -3.82], size: [1.2, 1.3], reach: [-1.6, -2.3, 3.4] }],
      things: {
        computer: {
          at: [0.05, 0, -3.4],
          build(m) {
            // An older computer than the rest, with a deep screen and a disk drive
            m.of('gloss').soft(0.92, 0.24, 0.72, 0, 1.18, 0, '#d8d0bb', 0.12).soft(0.84, 0.7, 0.42, 0, 1.44, 0.06, '#e0d8c4', 0.12).soft(0.6, 0.5, 0.4, 0, 1.52, -0.26, '#cdc5af', 0.2).box(0.68, 0.52, 0.02, 0, 1.55, 0.27, '#3a3f3c').box(0.62, 0.46, 0.012, 0, 1.6, 0.279, '#10231a');
            m.of('paint').box(0.26, 0.02, 0.012, 0.2, 1.3, 0.362, INK).box(0.26, 0.06, 0.008, 0.2, 1.24, 0.362, '#bdb49d').box(0.03, 0.03, 0.01, -0.34, 1.25, 0.363, '#6fe08a').tilted(0.86, 0.045, 0.28, 0, 1.2, 0.52, 0.1, '#d8d0bb');
            for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) m.box(0.046, 0.022, 0.044, -0.36 + k * 0.06, 1.222 - r * 0.006, 0.42 + r * 0.06, (k * r) % 5 === 4 ? '#b9b09a' : '#f3edde');
            m.of();
          },
          alive: typing,
        },
        network: {
          at: [3.55, 0.06, 0.4],
          turn: -90,
          look: -55,
          build(m) {
            // A small rack with coloured cables
            m.of('metal').box(1, 1.9, 0.5, 0, 0, 0, '#2b3036').box(0.88, 1.74, 0.03, 0, 0.08, 0.24, '#3b4149');
            for (let i = 0; i < 4; i++) m.box(0.84, 0.24, 0.03, 0, 0.2 + i * 0.42, 0.25, '#1d2126').box(0.3, 0.02, 0.01, 0.2, 0.4 + i * 0.42, 0.268, GREY);
            for (let i = 0; i < 6; i++) m.of('fabric').tube([[-0.36 + i * 0.13, 1.08, 0.27], [-0.32 + i * 0.13, 0.98, 0.38], [-0.3 + i * 0.12, 0.8, 0.36], [-0.36 + i * 0.13, 0.68, 0.27]], 0.016, [RED, '#2f6fae', GOLD, '#2f7a4c', RED, '#2f6fae'][i]!, 16).of('metal');
            m.of();
          },
          alive: blinking,
        },
      },
    },
  ],
};
