import { fir } from './christmas';
import { isChristmas } from './season';
import type { Massing, Pieces } from './massing';
import { cat, computerScreens, kettle, radio } from './living';
import type { Interior, Way } from './room';
import { books, chair, clayPot, cup, DARK_TEAK, football, frame, GOLD, GRASS, homeFinish, INK, LEAF, LIGHT_LEAF, NAVY, OCHRE, palm, palmLeaves, PAPER, PINK, PLASTER, pot, RED, shelves, STEEL, STONE, TEAK, TEAL, TILE, WHITE } from './furniture';

const FRONT = 1.8;
/** The doorways between the two halves of the house, one above the other. */
const DOORWAY = { z: -1.68, w: 1.09, h: 2.15 };

/** Everything that stays put whichever room someone is in: floors, side walls, roof and terrace. The front faces +z. */
export function* homeOutside(m: Massing): Pieces {
  m.box(12.6, 0.12, 12.6, 0, 0, 0, GRASS);
  // Stepping stones, none quite the same
  for (const [i, z] of [5.6, 4.78, 3.95].entries()) m.at(2.1 + (i % 2 ? 0.1 : -0.06), 0.09, z, [4, -7, 3][i]!, (s) => s.of('stone').soft(1.3 - i * 0.07, 0.09, 0.66, 0, 0, 0, STONE, 0.5).of());
  // Tufts of grass
  for (let i = 0; i < 46; i++) {
    const [x, z] = [(m.random() - 0.5) * 11.6, 3.4 + m.random() * 2.4];
    if (Math.abs(x - 2.1) > 0.95) m.of('leaf').fronds(5, 0.2 + m.random() * 0.14, 0.03, x, 0.1, z, i % 3 ? '#6d9443' : '#8aae54', 1.3).of();
  }

  yield;
  // Two floors on the left
  m.box(5.6, 0.35, 7, -2.8, 0, -1.6, STONE).box(5.4, 6, 0.16, -2.8, 0.35, -4.95, WHITE).box(0.16, 6, 6.7, -5.4, 0.35, -1.55, WHITE);
  // The wall between the two halves, with a doorway on each floor
  const [near, far] = [DOORWAY.z + DOORWAY.w / 2, DOORWAY.z - DOORWAY.w / 2];
  m.box(0.16, 6, far + 4.9, -0.12, 0.35, (far - 4.9) / 2, WHITE).box(0.16, 6, FRONT - near, -0.12, 0.35, (FRONT + near) / 2, WHITE);
  for (const [floor, top] of [[0.35, 3.44], [3.44, 6.35]] as const) {
    m.box(0.16, top - floor - DOORWAY.h, DOORWAY.w, -0.12, floor + DOORWAY.h, DOORWAY.z, WHITE).box(0.49, 0.12, DOORWAY.w + 0.22, -0.07, floor + DOORWAY.h - 0.02, DOORWAY.z, TEAK).box(0.42, 0.03, DOORWAY.w, -0.07, floor, DOORWAY.z, DARK_TEAK);
    for (const z of [near + 0.04, far - 0.04]) m.box(0.47, DOORWAY.h - 0.02, 0.1, -0.065, floor, z, TEAK);
  }
  // The upper floor leaves a hole for the stairs at the front left
  m.box(5.4, 0.12, 4.47, -2.8, 3.23, -2.665, PLASTER).box(5.4, 0.12, 0.525, -2.8, 3.23, 1.54, PLASTER).box(4.29, 0.12, 1.705, -2.245, 3.23, 0.4225, PLASTER);
  m.box(5.4, 0.12, 6.7, -2.8, 6.25, -1.55, PLASTER);
  m.roof(6.4, 2.3, 8.4, -2.8, 6.35, -1.6, TILE);
  const pitch = Math.atan2(2.3, 4.2);
  // Round tiles along the ridge, boards under the eaves, and gutters with a pipe down to the ground
  for (let i = 0; i < 17; i++) m.of('stone').rod([-5.98 + i * 0.385, 8.6, -1.6], [-5.62 + i * 0.385, 8.62, -1.6], 0.15, '#a94726', 0.165, 14).of();
  for (const z of [2.56, -5.76]) m.of('paint').box(6.4, 0.2, 0.06, -2.8, 6.2, z, PAPER).of('metal').rod([-6.02, 6.3, z + Math.sign(z) * 0.09], [0.42, 6.3, z + Math.sign(z) * 0.09], 0.075, '#8d969b').of();
  for (const x of [-6.01, 0.41]) for (const side of [-1, 1]) m.of('paint').tilted(0.06, 0.2, 4.72, x, 7.42, -1.6 + side * 2.1, side * pitch, PAPER).of();
  m.of('metal').tube([[0.3, 6.25, -5.8], [0.3, 6.05, -5.5], [0.02, 5.9, -5.1], [0.02, 5.6, -5.08], [0.02, 0.3, -5.08]], 0.05, '#8d969b', 40).of();
  yield;
  // Six solar panels on rails, each with its cells
  for (const up of [0.3, 0.62]) {
    const [y, z] = [8.65 - 2.3 * (1 - up), -1.6 + 4.2 * (1 - up)];
    for (const d of [-0.3, 0.3]) m.of('metal').rod([-5.2, y + 0.02 - d * 0.548, z + d], [-0.45, y + 0.02 - d * 0.548, z + d], 0.02, STEEL).of();
    for (let i = 0; i < 3; i++) {
      const x = -4.4 + i * 1.6;
      m.of('metal').tilted(1.47, 0.05, 1.07, x, y + 0.08, z, pitch, '#b9c1c6').of('gloss').tilted(1.4, 0.02, 1, x, y + 0.108, z + 0.015, pitch, '#1c2d49');
      for (let c = 1; c < 6; c++) m.tilted(0.012, 0.004, 1, x - 0.7 + c * 0.2333, y + 0.121, z + 0.021, pitch, '#7d8ea3');
      for (let r = 1; r < 4; r++) m.tilted(1.4, 0.004, 0.012, x, y + 0.121 - (r - 2) * 0.13, z + 0.021 + (r - 2) * 0.238, pitch, '#7d8ea3');
      m.of();
    }
  }
  // Side windows in deep frames
  sideWindow(m, -5.48, 1.3, -2, -1);
  sideWindow(m, -0.04, 4.5, -3, 1);

  yield;
  // One floor on the right, with a terrace
  m.box(5.6, 0.35, 7, 2.7, 0, -1.6, STONE).box(5.4, 2.9, 0.16, 2.7, 0.35, -4.95, OCHRE).box(0.16, 2.9, 6.7, 5.4, 0.35, -1.55, OCHRE).box(5.7, 0.2, 7.1, 2.7, 3.25, -1.6, '#d59a68');
  for (let i = 0; i < 6; i++) m.box(5.4, 0.01, 0.04, 2.7, 3.45, -4.6 + i * 1.1, '#b87f50');
  // Turned balusters under a rounded rail
  const baluster = (x: number, z: number) => m.of('paint').turned([[0.045, 0], [0.045, 0.05], [0.026, 0.08], [0.05, 0.22], [0.05, 0.3], [0.024, 0.44], [0.026, 0.53], [0.045, 0.56], [0.045, 0.62]], x, 3.47, z, WHITE, 10).of();
  for (let x = 0.3; x <= 5.2; x += 0.27) baluster(x, 1.85);
  for (let z = -4.8; z <= 1.7; z += 0.27) baluster(5.4, z);
  for (const [x, z] of [[0.05, 1.85], [5.4, 1.85], [5.4, -4.95]] as const) m.of('plaster').box(0.22, 0.86, 0.22, x, 3.45, z, WHITE).box(0.3, 0.06, 0.3, x, 4.31, z, WHITE).globe(0.11, x, 4.46, z, WHITE).of();
  m.box(5.3, 0.08, 0.16, 2.72, 4.09, 1.85, TEAK).box(0.16, 0.08, 6.7, 5.4, 4.09, -1.55, TEAK);
  pot(m, 4.8, 3.45, 1.1, 0.9, PINK);
  pot(m, 0.6, 3.45, 1.1, 0.75, GOLD);
  pot(m, 4.8, 3.45, -4.4, 1.2);
  yield;
  // Washing drying at the back of the terrace
  for (const x of [0.7, 4]) m.rod([x, 3.45, -4.2], [x, 5.15, -4.2], 0.045, TEAK).box(0.06, 0.05, 0.5, x, 5.06, -4.2, TEAK);
  m.of('fabric').tube([[0.7, 5.1, -4.2], [1.8, 5.0, -4.2], [2.9, 5.0, -4.2], [4, 5.1, -4.2]], 0.01, PAPER);
  ([[1.2, 0.56, 0.84, '#b5372a', 2], [1.92, 0.62, 0.62, PAPER, 3], [2.66, 0.52, 0.92, TEAL, 2], [3.38, 0.62, 0.68, GOLD, 3]] as const).forEach(([x, w, h, c, folds]) => {
    m.hanging(w, h, x, 5.03, -4.18, c, folds, 0.035);
    for (const side of [-1, 1]) m.of('wood').box(0.025, 0.1, 0.05, x + side * w * 0.36, 4.98, -4.18, '#d8b483').of('fabric');
  });
  m.of();
  for (const z of [-3.6, -0.6]) sideWindow(m, 5.46, 1.25, z, 1);
}

/** A window in a side wall. `out` says which way the outside is. */
function sideWindow(m: Massing, x: number, y: number, z: number, out: 1 | -1) {
  m.window(1.2, 1.2, x - out * 0.01, y, z, 'side').of('paint');
  for (const d of [-0.64, 0.64]) m.box(0.16, 1.4, 0.1, x + out * 0.03, y - 0.08, z + d, WHITE);
  m.box(0.16, 0.1, 1.38, x + out * 0.03, y + 1.2, z, WHITE).box(0.24, 0.08, 1.5, x + out * 0.06, y - 0.1, z, WHITE).box(0.05, 1.2, 0.05, x + out * 0.06, y, z, WHITE).box(0.05, 0.05, 1.2, x + out * 0.06, y + 0.72, z, WHITE).of();
}

/** A framed window with louvred shutters folded back on both sides. */
function shutters(m: Massing, x: number, y: number) {
  m.window(1.1, 1.32, x, y, 0.05).of('paint');
  for (const side of [-1, 1]) {
    m.box(0.09, 1.5, 0.14, x + side * 0.58, y - 0.08, 0.12, WHITE);
    const s = x + side * 0.86;
    m.box(0.06, 1.46, 0.06, s - 0.19, y - 0.05, 0.13, TEAL).box(0.06, 1.46, 0.06, s + 0.19, y - 0.05, 0.13, TEAL);
    for (const h of [0, 0.7, 1.39]) m.box(0.36, 0.07, 0.05, s, y - 0.05 + h, 0.13, TEAL);
    for (let i = 0; i < 18; i++) if (i !== 8 && i !== 9) m.tilted(0.33, 0.012, 0.055, s, y + 0.05 + i * 0.073, 0.125, 0.7, '#3a918d');
  }
  m.box(1.25, 0.1, 0.14, x, y + 1.31, 0.12, WHITE).box(1.4, 0.08, 0.28, x, y - 0.12, 0.17, WHITE).box(0.05, 1.32, 0.05, x, y, 0.13, WHITE).box(1.1, 0.045, 0.05, x, y + 0.86, 0.13, WHITE).of();
}

export interface Moving {
  /** Where it is fixed. For the front door this is its hinge. */
  at: [x: number, y: number, z: number];
  build(m: Massing): Pieces | void;
  /** Degrees it swings open. */
  swing?: number;
  /** The front door hangs on another part. */
  door?: { on: number };
  /** Left out of the picture only for someone in this room. */
  room?: string;
}

/** Painted letters. They hang on a moving part, or on the building itself. */
export interface Sign {
  text: string;
  at: [x: number, y: number, z: number];
  size: [w: number, h: number];
  colour: string;
  /** How far the middle of the line rises above its ends. */
  arch?: number;
  on?: number;
  /** Degrees, for a sign that does not face the front. */
  turn?: number;
  /** Painted on the ground. */
  lying?: boolean;
}

/** The front of the house and its garden. They stay shut, and are only left out of the picture while someone stands in a room with them behind the camera. */
export const homeMoving: Moving[] = [
  {
    at: [-5.4, 0, FRONT],
    build(m) {
      m.box(5.4, 6, 0.16, 2.6, 0.35, 0, WHITE).box(5.1, 2.8, 0.04, 2.6, 3.4, -0.1, '#4a6a86').box(5.1, 2.8, 0.04, 2.6, 0.4, -0.1, '#8dbcb0').box(5.42, 0.55, 0.18, 2.6, 0.35, 0.01, TEAL).box(5.44, 0.16, 0.2, 2.6, 3.25, 0.01, PLASTER);
      for (const x of [1.3, 3.9]) for (const y of [1.25, 4.35]) shutters(m, x, y);
      // The same windows seen from indoors
      for (const x of [1.3, 3.9]) for (const y of [1.25, 4.35]) m.box(1.35, 1.55, 0.04, x, y - 0.1, -0.13, WHITE).box(1.15, 1.35, 0.04, x, y, -0.15, '#a9c4d4').box(0.06, 1.35, 0.04, x, y, -0.17, WHITE);
      // Flower boxes under the upstairs windows
      for (const x of [1.3, 3.9]) {
        m.box(1.4, 0.24, 0.3, x, 3.93, 0.32, TEAK);
        for (let i = 0; i < 5; i++) m.bush(0.18, x - 0.52 + i * 0.26, 4.24 + (i % 2) * 0.05, 0.34, i % 2 ? LIGHT_LEAF : LEAF, 48, i % 2 ? PINK : '#f0e3c4');
        for (let i = 0; i < 4; i++) m.of('leaf').fronds(3, 0.42, 0.06, x - 0.45 + i * 0.3, 4.12, 0.44, LEAF, 0.35).of();
      }
    },
  },
  {
    at: [5.4, 0, FRONT],
    build(m) {
      // The wall leaves a gap for the door, so visitors can walk in
      for (const [w, x] of [[1.48, -4.66], [2.68, -1.34]] as const) m.box(w, 2.9, 0.16, x, 0.35, 0, OCHRE).box(w + 0.01, 0.55, 0.18, x, 0.35, 0.01, TEAL).box(w - 0.1, 2.8, 0.04, x, 0.4, -0.1, '#e9c98b');
      m.box(1.24, 0.65, 0.16, -3.3, 2.6, 0, OCHRE).box(1.44, 0.12, 0.24, -3.3, 2.56, 0, WHITE).box(0.1, 2.25, 0.24, -3.95, 0.35, 0, WHITE).box(0.1, 2.25, 0.24, -2.65, 0.35, 0, WHITE);
      m.box(5.6, 0.3, 1.9, -2.7, 0, 1, STONE).box(1.6, 0.15, 0.5, -3.3, 0, 2.15, STONE).tilted(6, 0.14, 2.3, -2.7, 2.85, 1.05, 0.24, TILE);
      // Turned posts on stone feet, a beam and rafters
      for (const x of [-5.2, -2, -0.2]) m.of('stone').box(0.32, 0.22, 0.32, x, 0.3, 1.75, STONE).of('wood').turned([[0.12, 0], [0.12, 0.12], [0.085, 0.2], [0.105, 0.6], [0.085, 1.5], [0.12, 1.62], [0.12, 1.9], [0.15, 2.0]], x, 0.52, 1.75, TEAK, 16).of();
      m.box(5.4, 0.13, 0.13, -2.7, 2.5, 1.75, TEAK);
      for (let i = 0; i < 9; i++) m.tilted(0.07, 0.09, 2.2, -5.2 + i * 0.63, 2.74, 1.05, 0.24, DARK_TEAK);
      m.of('metal').rod([-5.7, 2.6, 2.22], [0.3, 2.6, 2.22], 0.06, '#8d969b').of();
      shutters(m, -1.1, 1.25);
      chair(m, -0.95, 0.3, 0.75, RED, -14);
      // A small table with tea and a lamp by the door
      m.of('wood').cylinder(0.26, 0.26, 0.04, -1.72, 0.86, 0.8, TEAK, 24).rod([-1.72, 0.3, 0.8], [-1.72, 0.86, 0.8], 0.03, DARK_TEAK, 0.03).cylinder(0.12, 0.17, 0.05, -1.72, 0.3, 0.8, DARK_TEAK, 18).of();
      cup(m, -1.72, 0.9, 0.82, PAPER, TEAL);
      m.of('metal').box(0.1, 0.16, 0.04, -2.36, 2.05, 0.1, INK).tube([[-2.36, 2.13, 0.12], [-2.36, 2.26, 0.2], [-2.36, 2.2, 0.28]], 0.014, INK).turned([[0.03, 0.12], [0.12, 0.02], [0.11, 0.02], [0.03, 0.1]], -2.36, 2.09, 0.28, INK, 18).of();
      m.window(0.1, 0.12, -2.36, 1.99, 0.28);
      // Door mat and an umbrella in a stand
      m.of('fabric').box(1.05, 0.03, 0.55, -3.3, 0.3, 0.55, '#8a6a45').box(0.92, 0.035, 0.42, -3.3, 0.3, 0.55, '#a8855a').of('stone').turned([[0, 0], [0.12, 0], [0.14, 0.45], [0.12, 0.45], [0.1, 0.03]], -2.35, 0.3, 0.32, '#3f86a0', 20).of('fabric').rod([-2.37, 0.34, 0.32], [-2.31, 1.05, 0.26], 0.045, RED, 0.02).of('wood').tube([[-2.31, 1.03, 0.26], [-2.3, 1.16, 0.25], [-2.24, 1.2, 0.25], [-2.21, 1.13, 0.25]], 0.014, DARK_TEAK).of();
      pot(m, -4.65, 0.3, 0.8, 0.8, GOLD);
      palm(m, -0.35, 0.3, 0.55, 0.6, 12);
      // Bougainvillea climbing the corner post and spilling over the roof
      m.of('wood').tube([[-5.45, 0, 1.95], [-5.3, 0.9, 1.88], [-5.42, 1.7, 1.92], [-5.2, 2.6, 1.95], [-4.7, 2.85, 1.7]], 0.045, DARK_TEAK).of();
      for (const [x, y, z, r] of [[-5.35, 2.55, 1.95, 0.42], [-4.9, 2.82, 1.8, 0.38], [-5.42, 1.95, 1.92, 0.32], [-4.4, 2.88, 1.62, 0.3], [-5.3, 3.02, 1.4, 0.36], [-5.5, 1.4, 1.92, 0.22], [-3.95, 2.92, 1.5, 0.2]] as const) m.bush(r, x, y, z, LEAF, 170, PINK, 0.9);
    },
  },
  {
    at: [-3.9, 0.35, 0.03],
    swing: 104,
    door: { on: 1 },
    build(m) {
      // Six raised panels, a round knob, a letter slot and a small ring to knock with
      m.of('paint').box(1.2, 2.2, 0.07, 0.6, 0, 0, TEAL);
      for (const x of [0.34, 0.86]) for (const [y, h] of [[0.16, 0.62], [0.96, 0.72], [1.8, 0.28]] as const) m.box(0.38, h, 0.11, x, y, 0, '#276a68').box(0.29, h - 0.1, 0.135, x, y + 0.05, 0, '#348a86');
      m.of('metal').rod([1.09, 1.04, -0.12], [1.09, 1.04, 0.12], 0.025, GOLD).globe(0.055, 1.09, 1.04, 0.13, GOLD).globe(0.055, 1.09, 1.04, -0.13, GOLD).box(0.1, 0.24, 0.085, 1.09, 0.92, 0, GOLD).box(0.26, 0.06, 0.09, 0.6, 0.85, 0, GOLD).tube([[0.54, 1.5, 0.06], [0.55, 1.4, 0.075], [0.6, 1.37, 0.08], [0.65, 1.4, 0.075], [0.66, 1.5, 0.06]], 0.014, GOLD).of();
    },
  },
  {
    at: [0, 0, 0],
    build(m) {
      // Garden wall with a tiled top and capped piers
      for (const [w, x] of [[7.2, -2.7], [3, 4.8]] as const) m.box(w, 0.85, 0.24, x, 0, 6.15, WHITE).box(w, 0.2, 0.3, x, 0, 6.15, STONE).of('tiles').tilted(w, 0.05, 0.26, x, 0.9, 6.26, 0.45, TILE).tilted(w, 0.05, 0.26, x, 0.9, 6.04, -0.45, TILE).of();
      for (const x of [-6.15, 6.15]) m.box(0.24, 0.85, 12.3, x, 0, 0, WHITE).box(0.3, 0.2, 12.3, x, 0, 0, STONE).of('stone').box(0.4, 0.09, 12.3, x, 0.85, 0, '#b5532f').of();
      for (const x of [1.05, 3.15]) m.box(0.45, 1.35, 0.45, x, 0, 6.15, WHITE).box(0.52, 0.22, 0.52, x, 0, 6.15, STONE).box(0.58, 0.09, 0.58, x, 1.35, 6.15, WHITE).of('stone').globe(0.17, x, 1.58, 6.15, '#b5532f').of();
      // An iron gate, standing open
      for (const [x, turn] of [[1.27, 82], [2.93, 98]] as const) m.at(x, 0.12, 6.1, turn, (g) => {
        g.of('metal').box(0.8, 0.035, 0.035, 0.4, 0.08, 0, INK).box(0.8, 0.035, 0.035, 0.4, 0.78, 0, INK);
        for (let i = 0; i < 8; i++) g.rod([0.02 + i * 0.109, 0, 0], [0.02 + i * 0.109, 0.88 + Math.sin((i / 7) * Math.PI) * 0.16, 0], 0.012, INK).globe(0.024, 0.02 + i * 0.109, 0.9 + Math.sin((i / 7) * Math.PI) * 0.16, 0, GOLD);
        g.of();
      });
      // The red post box
      m.of('gloss').cylinder(0.27, 0.29, 0.14, 4.1, 0.08, 5.4, INK, 26).cylinder(0.235, 0.235, 0.95, 4.1, 0.22, 5.4, RED, 28).turned([[0.235, 0], [0.29, 0.02], [0.29, 0.07], [0.24, 0.12], [0.13, 0.2], [0, 0.23]], 4.1, 1.17, 5.4, RED, 28).cylinder(0.25, 0.25, 0.03, 4.1, 0.3, 5.4, '#a52e22', 28).box(0.24, 0.03, 0.03, 4.1, 1.03, 5.63, INK).box(0.16, 0.12, 0.012, 4.1, 0.8, 5.636, PAPER).box(0.11, 0.012, 0.004, 4.1, 0.87, 5.644, INK).box(0.08, 0.012, 0.004, 4.1, 0.84, 5.644, INK).of();
      // An orange tree with a bent trunk and roots
      m.of('wood').tube([[-4.75, 0, 4.7], [-4.6, 0.7, 4.6], [-4.66, 1.5, 4.55], [-4.55, 2.5, 4.6]], 0.2, DARK_TEAK, 14).tube([[-4.62, 1.4, 4.56], [-4.2, 2.0, 4.8], [-3.85, 2.6, 4.9]], 0.1, DARK_TEAK).tube([[-4.64, 1.5, 4.56], [-4.95, 2.3, 4.35], [-5.1, 3.2, 4.2]], 0.1, DARK_TEAK);
      for (const [x, z] of [[-5.15, 4.85], [-4.4, 5.05], [-4.55, 4.25]] as const) m.tube([[-4.7, 0.35, 4.65], [(x - 4.7) / 2, 0.16, (z + 4.65) / 2], [x, 0.08, z]], 0.07, DARK_TEAK);
      m.of();
      for (const [x, y, z, r, c] of [[-4.6, 3.05, 4.6, 1.1, LEAF], [-3.75, 2.75, 4.95, 0.78, LIGHT_LEAF], [-5.2, 3.55, 4.2, 0.78, LIGHT_LEAF], [-5.35, 2.7, 4.8, 0.62, LEAF], [-4.3, 3.75, 4.5, 0.7, LEAF]] as const) m.bush(r, x, y, z, c, 300, undefined, 0.88);
      for (const [x, y, z] of [[-3.55, 2.3, 5.55], [-4.7, 2.5, 5.55], [-5.35, 3.1, 5.0], [-4.05, 3.35, 5.45], [-3.15, 2.9, 5.35], [-4.95, 3.5, 5.0], [-4.3, 2.85, 5.6]] as const) m.of('leaf').globe(0.12, x, y, z, '#e59a2e').of();
      // A flower bed along the wall
      m.of('stone').box(6.4, 0.08, 0.6, -2.9, 0.1, 5.62, '#5a4030').of();
      for (let i = 0; i < 14; i++) m.bush(0.24 + (i % 3) * 0.05, -5.8 + i * 0.45, 0.36, 5.6 + (i % 2) * 0.1, i % 2 ? LEAF : LIGHT_LEAF, 70, [PINK, '#f0e3c4', GOLD, undefined][i % 4], 0.9);
    },
  },
];

/* ---------- the rooms ---------- */

// Where people walk between rooms. Points are in the house's own measurements, 1.5 m above the floor.
const ways: Way[] = [
  {
    rooms: ['living-room', 'kitchen'],
    names: ['To the kitchen', 'To the living room'],
    gap: { at: [-0.07, 1.4, DOORWAY.z], size: [0.7, 2.1, DOORWAY.w] },
    path: [[1.5, 1.85, -1.3, 75, -65], [-0.07, 1.85, DOORWAY.z, 90, -90], [-1.4, 1.85, -1.75, 80, -80]],
  },
  {
    rooms: ['kitchen', 'my-room'],
    names: ['Upstairs to my room', 'Down to the kitchen'],
    gap: { at: [-4.87, 1.5, -0.9], size: [0.85, 2, 2.8] },
    back: { at: [-4.87, 3.8, 0.45], size: [0.95, 1.1, 1.9] },
    path: [[-3.45, 1.85, -1.9, 55, -125], [-4.08, 1.85, -2.6, 70, -110], [-4.76, 1.88, -2.85, 140, -50], [-4.87, 2.02, -2.2, 180, 0], [-4.87, 2.35, -1.6, 180, 0], [-4.87, 3.1, -0.4, 180, 0], [-4.87, 4.35, 0.85, 195, 0], [-4.45, 4.86, 1.3, 260, 25], [-3.5, 4.86, 1.1, 320, 45]],
  },
  {
    rooms: ['my-room', 'terrace'],
    names: ['To the terrace', 'To my room'],
    gap: { at: [-0.07, 4.5, DOORWAY.z], size: [0.7, 2.1, DOORWAY.w] },
    path: [[-1.6, 4.86, -1.6, -75, 75], [-0.07, 4.9, DOORWAY.z, -90, 90], [1.1, 4.96, -1.6, -70, 80]],
  },
];

// Each room is drawn 8 wide, 8 deep and 4.5 high, with its floor at 0, then scaled to fit the house.
const SCALE = 0.64;
const H = 4.5;

/** Four walls without the front. One side wall has a gap for the doorway. */
function room(m: Massing, back: string, side: string, trim: string, door: 'left' | 'right') {
  const x = door === 'left' ? -1 : 1;
  m.of('plaster').box(8, H, 0.1, 0, 0, -4, back).box(0.1, H, 8, -3.98 * x, 0, 0, side);
  m.box(0.1, H, 1.85, 3.98 * x, 0, -3.075, side).box(0.1, H, 4.45, 3.98 * x, 0, 1.775, side).box(0.1, H - 3.36, 1.7, 3.98 * x, 3.36, -1.3, side);
  m.of('paint').box(7.9, 0.24, 0.05, 0, 0, -3.93, trim).box(7.9, 0.04, 0.08, 0, 0.22, -3.92, trim).box(0.05, 0.24, 7.9, -3.91 * x, 0, 0, trim).box(0.05, 0.24, 1.75, 3.91 * x, 0, -3.025, trim).box(0.05, 0.24, 4.35, 3.91 * x, 0, 1.725, trim);
  m.box(7.9, 0.1, 0.1, 0, H - 0.1, -3.92, trim).box(7.9, 0.05, 0.16, 0, H - 0.05, -3.9, trim).box(0.1, 0.1, 7.9, -3.9 * x, H - 0.1, 0, trim);
  // Light switch and a socket
  m.of('gloss').box(0.03, 0.22, 0.16, 3.92 * x, 2, -0.12, '#fbf8ef').box(0.03, 0.09, 0.06, 3.9 * x, 2.07, -0.12, '#e6dfce').box(0.2, 0.14, 0.03, 0.2 * x, 0.42, -3.93, '#fbf8ef').of();
}

/** The staircase up the kitchen's left wall: steps held between two sloping side boards, with a cupboard built in underneath. */
function stairs(m: Massing) {
  const [rise, going, first] = [0.427, 0.511, -2.05];
  const slope = rise / going;
  /** The height of the line that touches the front of every step. */
  const line = (z: number) => rise + (z - first + 0.3) * slope;
  const [foot, head, top] = [-2.42, 3.4, 4.68];
  const reach = (y: number) => first - 0.3 + (y - rise) / slope;

  for (let i = 0; i < 11; i++) {
    const [y, z] = [(i + 1) * rise, first + i * going];
    // The tread, the board that closes the gap below it, and a woven runner over both
    m.of('wood').box(1.2, 0.07, 0.62, -3.31, y - 0.07, z, TEAK).of('paint').box(1.2, 0.37, 0.04, -3.31, y - rise, z - 0.23, PAPER);
    m.of('fabric').box(0.72, 0.014, 0.6, -3.31, y, z, '#e9d7b0').box(0.6, 0.018, 0.61, -3.31, y, z, TEAL).box(0.72, 0.36, 0.014, -3.31, y - rise, z - 0.257, '#e9d7b0').box(0.6, 0.36, 0.018, -3.31, y - rise, z - 0.26, TEAL).of();
  }

  const [upper, lower] = [0.1, -0.56];
  const side = [[foot, 0], [foot, line(foot) + upper], [reach(top - upper), top], [head, top], [head, line(head) + lower], [reach(-lower), 0]] as const;
  m.of('paint').board(side, 0.08, -3.94, PAPER).board(side, 0.09, -2.68, PAPER);
  // The cupboard under the stairs, with its door, frame and knob
  m.board([[reach(-lower), 0], [head, line(head) + lower], [head, 0]], 0.05, -2.7, '#d9e6dc');
  m.box(0.05, 0.16, head - reach(-lower) - 0.35, -2.66, 0.06, (head + reach(-lower) + 0.35) / 2, PAPER);
  // The end that faces the front of the house
  m.box(1.3, 4.5, 0.05, -3.31, 0, head, '#d9e6dc').box(1.3, 0.16, 0.05, -3.31, 0.06, head + 0.03, PAPER);
  m.box(0.05, 2.16, 1.16, -2.665, 0.06, 1.95, PAPER).box(0.05, 2.04, 0.98, -2.64, 0.08, 1.95, '#8dbcb0');
  for (const [y, h] of [[0.24, 0.78], [1.16, 0.8]] as const) m.box(0.03, h, 0.72, -2.615, y, 1.95, '#7fafa3').box(0.03, h - 0.1, 0.62, -2.608, y + 0.05, 1.95, '#9ac7bb');
  m.of('metal').globe(0.045, -2.57, 1.08, 1.55, GOLD).of('wood');

  // A cap on the side board, posts at both ends, and a rail with evenly spaced balusters
  const along = (from: number, to: number, up: number, w: number, h: number) => m.tilted(w, h, Math.hypot(to - from, (to - from) * slope), -2.68, line((from + to) / 2) + up, (from + to) / 2, -Math.atan(slope), TEAK);
  const end = 1.52;
  along(foot, reach(top - upper), upper + 0.02, 0.15, 0.05);
  along(foot, end, 1.08, 0.11, 0.09);
  for (let i = 1; i < 16; i++) {
    const z = foot + ((end - foot) * i) / 16;
    m.of('paint').rod([-2.68, line(z) + upper, z], [-2.68, line(z) + 1.06, z], 0.026, PAPER).globe(0.042, -2.68, line(z) + 0.58, z, PAPER);
  }
  m.of('wood').box(0.18, 1.62, 0.18, -2.68, 0, foot - 0.04, TEAK).box(0.24, 0.06, 0.24, -2.68, 1.62, foot - 0.04, DARK_TEAK).box(0.22, 0.2, 0.22, -2.68, 0, foot - 0.04, DARK_TEAK).globe(0.11, -2.68, 1.78, foot - 0.04, TEAK);
  m.box(0.15, 1.25, 0.15, -2.68, line(end) + upper - 0.1, end + 0.05, TEAK).of();
}

/** Floorboards in staggered lengths. With stairs, they stop short of the opening. */
const boards = (m: Massing, colours: string[], stairs = false) => {
  m.of('wood');
  for (let i = 0; i < 24; i++) {
    const z = -3.83 + i * 0.333;
    const from = stairs && z > 0.66 && z < 3.32 ? -2.55 : -4;
    let x = from;
    let n = i;
    while (x < 4) {
      const long = Math.min(4 - x, n === i ? 0.9 + ((i * 5) % 7) * 0.3 : 2.6);
      m.box(long - 0.012, 0.06, 0.322, x + long / 2, 0, z, colours[(n * 7 + i) % colours.length]!);
      x += long;
      n++;
    }
  }
  m.of();
};

type At = readonly [x: number, y: number, z: number];
/** A wire that hangs between two points, as in a string of lights. */
const strung = (from: At, to: At, count: number, sag: number): At[] =>
  Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const at = (k: 0 | 1 | 2) => from[k] + (to[k] - from[k]) * t;
    return [at(0), at(1) - 4 * t * (1 - t) * sag, at(2)] as const;
  });
const swag = (x: number): At => [x, 4.12, -3.8];
const bedroomLights = [strung(swag(-3.6), swag(-1.2), 7, 0.24), strung(swag(-1.2), swag(1.2), 7, 0.24), strung(swag(1.2), swag(3.6), 7, 0.24)];
/** On the terrace they run from the house to a post behind the plant, then along the side to another one. That is above the washing. */
const [HOOK, BACK_POST, SIDE_POST]: At[] = [[-4.18, 4.1, -5.85], [4.02, 4.3, -6.02], [4.02, 4.3, 3.7]] as const;
const terraceLights = [strung(HOOK!, BACK_POST!, 15, 0.42), strung(BACK_POST!, SIDE_POST!, 17, 0.5)];
/** The wires, and the caps that the bulbs screw into. The two ends have no bulb. */
const wires = (m: Massing, strings: At[][], size: number) => {
  for (const line of strings) {
    m.of().tube(line, 0.013 * size, INK, 60);
    for (const [x, y, z] of line.slice(1, -1)) m.of('metal').cylinder(0.022 * size, 0.026 * size, 0.07 * size, x, y - 0.075 * size, z, INK, 12);
  }
  m.of();
};
const bulbs = (m: Massing, strings: At[][], size: number) => {
  const glass = [[0, 0], [0.03, 0.008], [0.052, 0.035], [0.056, 0.065], [0.044, 0.1], [0.024, 0.13], [0.022, 0.145]].map(([r, h]) => [r! * size, h! * size] as const);
  for (const line of strings) for (const [x, y, z] of line.slice(1, -1)) m.turned(glass, x, y - 0.215 * size, z, '#ffffff', 16);
};

/** White border around a photo, frame included. */
const MOUNT = 0.075;

/** The photo wall. Each frame has the shape of its photo, so nothing is cut off. `x` is the middle and `y` the bottom. */
const GALLERY = [
  { name: 'wall-1', x: -0.25, y: 0, w: 1.12, h: 1.4933, wood: TEAK, colours: ['#9ccbd6', '#5f8f7a', '#f7e2a0'] },
  { name: 'wall-2', x: -1.49, y: 0.8667, w: 0.8356, h: 0.6267, wood: GOLD, colours: ['#e6d3a8', '#4f8f8b', '#e08a4f'] },
  { name: 'wall-3', x: -1.49, y: 0, w: 0.8356, h: 0.6267, wood: TEAK, colours: ['#f0c79a', '#8a4a3a', '#cf5c48'] },
  { name: 'wall-4', x: 0.8883, y: 0.8667, w: 0.6267, h: 0.6267, wood: GOLD, colours: ['#cfe0dc', '#3c5d8a', '#e6dcc5'] },
  { name: 'wall-5', x: 1.255, y: 0, w: 1.36, h: 0.6267, wood: TEAK, colours: ['#f3b98a', '#2f6f7d', '#fff0c4'] },
  { name: 'wall-6', x: 1.6883, y: 0.8667, w: 0.4933, h: 0.6267, wood: DARK_TEAK, colours: ['#e8dcc0', '#5c7f4c', '#d98b4a'] },
] as const;

const smooth = (t: number) => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t);

export const homeInside: Interior = {
  wall: '#ffffff',
  finish: homeFinish,
  ways,
  entry: {
    gate: { at: [4.2, 3.4, 17], look: [1.6, 2.4, 1.8] },
    in: { at: [2.1, 1.85, 1.5], look: [2.3, 1.55, -3.5] },
    // Turn round by the sofa, go out over the doormat, then look back at the house from the gate
    out: [[2.4, 1.85, -0.5, 100], [2.1, 1.85, 0.7, 178], [2.1, 1.85, 2.4, 180], [2.4, 1.95, 5.4, 190], [3.8, 2.8, 9, 290]],
    front: 1.45,
    door: [2.1, 2.5, 2],
    view: { target: [0, 4.1, 0], size: [15.5, 11.5], from: [0.24, 0.24, 1] },
  },
  yard: {
    // The red post box by the gate. A letter drops in when someone sends one.
    letterbox: {
      at: [4.1, 0.75, 5.4],
      size: [0.75, 1.45, 0.75],
      alive({ part, sound }) {
        const letter = part([0, 0, 0], (m) => m.box(0.21, 0.14, 0.008, 0, -0.07, 0, PAPER).tilted(0.004, 0.12, 0.004, 0, 0, 0.006, 0, '#cbb98c').box(0.036, 0.036, 0.004, 0, -0.018, 0.006, RED));
        letter.visible = false;
        return {
          press() {
            sound.post();
            return (s) => {
              const near = smooth(s / 1.1);
              const drop = smooth((s - 1.25) / 0.45);
              letter.visible = s < 1.7;
              letter.position.set(0.5 * (1 - near), 0.295 + 0.55 * (1 - near) + 0.04 * Math.sin(near * Math.PI * 2), 0.27 + 0.75 * (1 - near) - 0.24 * drop);
              letter.rotation.set(-1.45 * near, 0.5 * (1 - near), -0.35 * (1 - near));
              return s < 1.7;
            };
          },
        };
      },
    },
  },
  rooms: [
    {
      id: 'my-room',
      at: [-2.76, 3.36, -0.85],
      scale: SCALE,
      sun: [{ at: [-2.6, 2.12, -3.82], size: [1.65, 1.5], reach: [1.9, -2.1, 3.6] }],
      shell(m) {
        room(m, '#35506b', '#4a6a86', PAPER, 'right');
        boards(m, ['#b98553', '#ad7a4a', '#c08d5c'], true);
        // Railing around the stairs
        for (let i = 0; i < 9; i++) m.rod([-2.48, 0, 0.62 + i * 0.32], [-2.48, 1.12, 0.62 + i * 0.32], 0.028, PAPER);
        for (let i = 1; i < 5; i++) m.rod([-2.48 - i * 0.3, 0, 0.62], [-2.48 - i * 0.3, 1.12, 0.62], 0.028, PAPER);
        for (const z of [0.62, 3.24]) m.box(0.14, 1.24, 0.14, -2.48, 0, z, TEAK).globe(0.09, -2.48, 1.3, z, TEAK);
        m.box(0.13, 0.08, 2.7, -2.48, 1.12, 1.93, TEAK).box(1.42, 0.08, 0.13, -3.2, 1.12, 0.62, TEAK);
        // A lighter block of colour behind the bed
        m.of('plaster').box(3.1, 2.9, 0.04, -2.35, 0.26, -3.93, '#e08a4f').of();
        // Bed: frame, slatted headboard, mattress, sheet, pillows and a duvet
        for (const x of [-3.72, -1.48]) m.box(0.12, 0.34, 4, x, 0.3, -1.75, TEAK).box(0.15, 0.36, 0.15, x, 0, 0.2, TEAK).box(0.15, 1.85, 0.13, x, 0, -3.78, TEAK);
        m.box(2.3, 0.34, 0.12, -2.6, 0.3, 0.22, TEAK).box(2.36, 0.12, 0.17, -2.6, 1.8, -3.78, TEAK).box(2.2, 0.1, 0.09, -2.6, 0.95, -3.78, TEAK);
        for (let i = 0; i < 9; i++) m.box(0.09, 0.78, 0.05, -3.48 + i * 0.22, 1.03, -3.78, TEAK);
        m.of('fabric').soft(2.16, 0.46, 3.9, -2.6, 0.52, -1.75, PAPER, 0.3);
        m.draped(2.2, 2.55, 0.42, -2.6, 0.99, -1.08, TEAL, 0.055, false).soft(2.34, 0.13, 0.5, -2.6, 0.99, -2.25, '#f0d9a6', 0.5);
        // A folded blanket across the foot of the bed
        m.draped(2.3, 0.7, 0.36, -2.6, 1.07, -0.35, '#8fc0b8', 0.02).draped(2.32, 0.1, 0.05, -2.6, 1.1, -0.35, '#f0d9a6', 0.01);
        for (const [x, tip] of [[-3.12, 0.42], [-2.08, 0.36]] as const) m.pillow(0.96, 0.62, 0.3, x, 1.24, -3.3, '#fbf6ea', -tip - 0.55);
        m.pillow(0.62, 0.5, 0.24, -2.56, 1.22, -2.92, '#e08a4f', -0.85).of();
        // Bedside table, alarm clock, a glass of water and a book left open
        for (const x of [-1.24, -0.66]) for (const z of [-3.76, -3.24]) m.rod([x, 0, z], [x, 0.4, z], 0.03, DARK_TEAK, 0.045);
        m.box(0.76, 0.52, 0.72, -0.95, 0.36, -3.5, TEAK).box(0.64, 0.19, 0.03, -0.95, 0.63, -3.13, '#a86d3f').box(0.64, 0.19, 0.03, -0.95, 0.4, -3.13, '#a86d3f').globe(0.032, -0.95, 0.73, -3.1, GOLD).globe(0.032, -0.95, 0.5, -3.1, GOLD);
        m.of('gloss').at(-1.08, 0.88, -3.42, 14, (c) => c.cylinder(0.13, 0.13, 0.1, 0, 0, 0, RED, 6).at(0, 0.17, 0, 0, (d) => d.rod([0, 0, -0.05], [0, 0, 0.05], 0.15, RED, 0.15, 24).rod([0, 0, 0.045], [0, 0, 0.06], 0.125, PAPER, 0.125, 24).box(0.015, 0.09, 0.01, 0, 0, 0.062, INK).box(0.06, 0.015, 0.01, 0.03, 0, 0.062, INK).globe(0.05, -0.1, 0.15, 0, STEEL).globe(0.05, 0.1, 0.15, 0, STEEL)));
        m.turned([[0, 0], [0.055, 0], [0.07, 0.2], [0.062, 0.2], [0.05, 0.02]], -0.72, 0.88, -3.32, '#bfdbe2').of();
        // Woven rug with a fringe, slippers and a beanbag
        m.of('fabric');
        for (const [r, h, c] of [[1.75, 0.02, '#e9d7b0'], [1.42, 0.026, '#c9633f'], [1.36, 0.028, '#d8724c'], [0.98, 0.034, '#e9d7b0'], [0.54, 0.04, TEAL], [0.3, 0.044, '#3f938f']] as const) m.cylinder(r, r, h, 0.7, 0.06, 0.6, c, 48);
        for (let i = 0; i < 72; i++) m.box(0.022, 0.012, 0.13, 0.7 + Math.cos(i * 0.08727) * 1.79, 0.06, 0.6 + Math.sin(i * 0.08727) * 1.79, '#d9c69c');
        for (const [x, z, turn] of [[-1.12, -0.35, 8], [-0.84, -0.22, -14]] as const) m.at(x, 0.06, z, turn, (s) => s.pillow(0.21, 0.05, 0.5, 0, 0.03, 0, '#8d2f26').sling([[0.02, 0.05], [0.08, 0.15], [0.2, 0.16], [0.25, 0.05]], 0.2, 0, RED));
        m.at(2.62, 0.05, 0.05, 0, (b) => b.turned([[0, 0], [0.42, 0], [0.62, 0.1], [0.68, 0.3], [0.6, 0.52], [0.44, 0.74], [0.3, 0.94], [0.17, 1.06], [0.07, 1.1], [0, 1.1]], 0, 0, 0, '#d99a2b', 30).pillow(0.86, 0.2, 0.7, 0, 0.62, 0.3, '#e0a437', 0.75, 0.9).tube([[-0.05, 1.08, 0], [-0.05, 1.2, 0], [0.05, 1.2, 0], [0.05, 1.08, 0]], 0.018, '#b87f1f')).of();
        // Backpack leaning on the bed
        m.of('fabric').at(-1.08, 0.06, 0.78, 8, (b) => {
          b.soft(0.72, 0.92, 0.36, 0, 0, 0, '#3c5d8a', 0.42).soft(0.54, 0.42, 0.2, 0, 0.08, 0.2, '#34517a', 0.45).pillow(0.66, 0.16, 0.34, 0, 0.84, 0.03, '#2d476b').tube([[-0.1, 0.9, -0.05], [-0.07, 1.04, -0.04], [0.07, 1.04, -0.04], [0.1, 0.9, -0.05]], 0.022, INK);
          for (const x of [-0.2, 0.2]) b.box(0.05, 0.4, 0.03, x, 0.5, 0.19, INK);
          b.of('metal').box(0.36, 0.02, 0.02, 0, 0.42, 0.3, GOLD).box(0.03, 0.07, 0.02, 0.15, 0.36, 0.305, GOLD).of('fabric');
        }).of();
        football(m, -1.75, 0.33, 1.7);
        // Desk chair with a round base on castors
        m.at(0.72, 0.06, -1.82, 24, (c) => {
          for (let i = 0; i < 5; i++) {
            const [x, z] = [Math.sin(i * 1.2566) * 0.48, Math.cos(i * 1.2566) * 0.48];
            c.of('metal').rod([0, 0.16, 0], [x, 0.1, z], 0.045, '#3a4048', 0.028).of('gloss').globe(0.055, x, 0.055, z, INK);
          }
          c.of('metal').rod([0, 0.12, 0], [0, 0.66, 0], 0.045, STEEL).of('fabric').pillow(0.92, 0.2, 0.88, 0, 0.74, 0, '#30363f', 0, 0.55).pillow(0.86, 0.98, 0.17, 0, 1.42, 0.42, '#30363f', 0.14, 0.55).pillow(0.56, 0.32, 0.14, 0, 1.18, 0.35, RED, 0.12);
          c.of('gloss').tube([[0, 0.68, 0.2], [0, 0.72, 0.46], [0, 1.05, 0.5]], 0.035, INK);
          for (const x of [-0.5, 0.5]) c.tube([[x * 0.8, 0.7, 0.05], [x, 0.78, 0.05], [x, 1.02, 0.05], [x, 1.06, -0.2]], 0.026, INK).soft(0.1, 0.05, 0.42, x, 1.05, -0.06, INK);
          c.of();
        });
        // Wire for the string lights, a wall clock and a guitar in the corner
        wires(m, bedroomLights, 0.85);
        m.at(3.72, 0.06, -2.28, -76, (g) => {
          g.of('wood').at(0, 0.02, 0, 0, (b) => b.pillow(0.72, 0.68, 0.2, 0, 0.36, 0, '#c98440', -0.13, 0.85).pillow(0.54, 0.52, 0.19, 0, 0.82, -0.06, '#c98440', -0.13, 0.9).rod([0, 0.62, 0.075], [0, 0.625, 0.085], 0.11, INK, 0.11, 20).tilted(0.09, 1.15, 0.05, 0, 1.45, -0.11, -0.13, DARK_TEAK).tilted(0.15, 0.26, 0.05, 0, 2.12, -0.2, -0.13, DARK_TEAK).tilted(0.24, 0.05, 0.03, 0, 0.3, 0.115, -0.13, DARK_TEAK));
          g.of();
        });
      },
      lights(m) {
        bulbs(m, bedroomLights, 0.85);
        // A light strip under the desk
        m.box(2.9, 0.025, 0.03, 2.1, 1.22, -2.54, '#ffffff');
      },
      things: {
        window: {
          at: [-2.6, 2, -3.9],
          changesTime: true,
          build(m) {
            m.window(1.65, 1.5, 0, 0.12, 0.0);
            for (const x of [-0.9, 0.9]) m.box(0.13, 1.72, 0.14, x, 0, 0.03, PAPER);
            m.box(1.93, 0.13, 0.14, 0, 1.62, 0.03, PAPER).box(1.93, 0.12, 0.14, 0, 0, 0.03, PAPER).box(0.07, 1.5, 0.08, 0, 0.12, 0.05, PAPER).box(1.7, 0.05, 0.07, 0, 0.85, 0.05, PAPER).box(2.15, 0.07, 0.34, 0, -0.06, 0.13, PAPER);
            m.of('metal').rod([-1.45, 1.98, 0.2], [1.45, 1.98, 0.2], 0.03, GOLD).globe(0.06, -1.47, 1.98, 0.2, GOLD).globe(0.06, 1.47, 1.98, 0.2, GOLD);
            for (const side of [-1, 1]) for (let i = 0; i < 6; i++) m.rod([side * (0.85 + i * 0.1), 1.98, 0.18], [side * (0.85 + i * 0.1), 1.98, 0.22], 0.045, GOLD);
            m.of();
            pot(m, 0.6, 0.02, 0.18, 0.3);
          },
          alive({ part, every }) {
            // Each curtain hangs from its rail and moves in the breeze
            for (const side of [-1, 1]) {
              const curtain = part([side * 1.1, 1.95, 0.2], (m) => m.of('fabric').hanging(0.62, 2.12, 0, 0, 0, '#e3ad38', 5, 0.06).soft(0.6, 0.09, 0.2, side * 0.02, -1.29, 0, '#c98f22').of());
              every((s) => {
                const gust = 0.5 + 0.5 * Math.sin(s * 0.23);
                curtain.rotation.x = -(0.02 + 0.055 * gust * (0.5 + 0.5 * Math.sin(s * 1.1 + side)));
                curtain.rotation.z = 0.012 * Math.sin(s * 0.8 + side * 2);
              });
            }
          },
        },
        poster: {
          at: [-0.05, 2.15, -3.9],
          pictures: { poster: { at: [0, 0.8, 0.04], size: [1.2, 1.2] } },
          build(m, has) {
            // A planet seen past a black hole
            if (has('poster')) return void frame(m, 1.36, 1.36, 0, 0.12, 0.02, INK, 0.05);
            m.box(1.13, 1.58, 0.02, 0, 0.06, 0.02, '#12172a');
            m.of('wood').box(1.25, 0.06, 0.07, 0, 0, 0.02, INK).box(1.25, 0.06, 0.07, 0, 1.64, 0.02, INK).box(0.06, 1.68, 0.07, -0.6, 0.01, 0.02, INK).box(0.06, 1.68, 0.07, 0.6, 0.01, 0.02, INK).of();
            const disc = (r: number, z: number, c: string) => m.rod([0, 0.94, z], [0, 0.94, z + 0.004], r, c, r, 40);
            disc(0.33, 0.032, '#8a4a22');
            disc(0.29, 0.036, '#e39a3c');
            disc(0.255, 0.04, '#f6d58c');
            disc(0.225, 0.044, '#07090f');
            for (const [w, h, y, c] of [[0.98, 0.022, 0.905, '#8a4a22'], [0.92, 0.03, 0.92, '#e39a3c'], [0.8, 0.018, 0.93, '#fbe6b0']] as const) m.pillow(w, h, 0.006, 0, y, 0.052, c, 0, 0.9);
            for (let i = 0; i < 34; i++) {
              const [x, y] = [(m.random() - 0.5) * 1.05, 0.12 + m.random() * 1.46];
              if (Math.hypot(x, y - 0.94) > 0.4) m.globe(0.005 + m.random() * 0.007, x, y, 0.032, PAPER);
            }
            m.box(0.6, 0.045, 0.006, 0, 0.24, 0.032, PAPER).box(0.36, 0.02, 0.006, 0, 0.17, 0.032, '#e39a3c');
          },
        },
        computer: {
          at: [2.1, 0.06, -3.2],
          build(m) {
            m.box(3.35, 0.09, 1.42, 0, 1.23, 0, TEAK);
            for (const z of [-0.6, 0.6]) m.rod([-1.55, 0, z], [-1.5, 1.23, z * 0.95], 0.04, DARK_TEAK, 0.06);
            m.box(0.72, 1.1, 1.24, 1.25, 0.1, 0, TEAK).box(0.8, 0.1, 1.2, 1.25, 0, 0, DARK_TEAK);
            // Two screens on stands
            for (const [x, w] of [[-0.55, 1.5], [0.95, 1.05]] as const) {
              m.of('gloss').box(w, 0.93, 0.045, x, 1.56, -0.235, INK).soft(w * 0.6, 0.5, 0.09, x, 1.72, -0.28, INK).of('metal').rod([x, 1.33, -0.34], [x, 1.8, -0.31], 0.035, STEEL).soft(0.5, 0.025, 0.3, x, 1.32, -0.3, STEEL, 0.5).of();
              m.window(w - 0.08, 0.82, x, 1.61, -0.27);
            }
            // Mat, keyboard with rows of keys, and a mouse
            m.of('fabric').box(1.75, 0.012, 0.52, -0.38, 1.32, 0.36, '#3a424e').of('gloss').box(1.08, 0.035, 0.34, -0.55, 1.33, 0.35, '#e8e2d3');
            for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) m.box(0.064, 0.022, 0.06, -1.02 + k * 0.078, 1.363, 0.235 + r * 0.072, k === 12 && r === 2 ? '#e08a4f' : k === 0 && r === 0 ? TEAL : '#fbf8ef');
            m.box(0.42, 0.022, 0.05, -0.58, 1.363, 0.508, '#fbf8ef').pillow(0.13, 0.08, 0.21, 0.27, 1.36, 0.37, '#fbf8ef', 0, 0.8).box(0.012, 0.02, 0.05, 0.27, 1.392, 0.32, INK);
            // Headphones, mug, notebook and pen
            m.tube([[1.03, 1.42, 0.42], [1.02, 1.42, 0.2], [1.18, 1.42, 0.06], [1.36, 1.42, 0.18], [1.36, 1.42, 0.42]], 0.022, INK).pillow(0.09, 0.2, 0.2, 1.04, 1.42, 0.46, RED, 0, 0.8).pillow(0.09, 0.2, 0.2, 1.35, 1.42, 0.46, RED, 0, 0.8).of();
            cup(m, 0.62, 1.32, 0.38, TEAL, null);
            m.at(-1.36, 1.32, 0.34, 12, (n) => n.of('fabric').box(0.34, 0.03, 0.46, 0, 0, 0, '#8a3a2f').of('paint').box(0.31, 0.012, 0.43, 0, 0.03, 0, PAPER).rod([-0.08, 0.055, 0.14], [0.1, 0.055, -0.12], 0.012, NAVY));
            // Desk lamp
            m.of('metal').cylinder(0.13, 0.15, 0.035, -1.4, 1.32, -0.42, '#e0a437', 20).rod([-1.4, 1.34, -0.42], [-1.55, 1.85, -0.42], 0.018, '#e0a437').rod([-1.55, 1.85, -0.42], [-1.22, 2.18, -0.3], 0.018, '#e0a437').at(-1.14, 2.06, -0.26, 0, (l) => l.turned([[0.04, 0.16], [0.06, 0.14], [0.15, 0], [0.14, 0], [0.05, 0.13]], 0, 0, 0, '#e0a437')).of();
            // The computer itself, with its cables
            m.of('gloss').box(0.42, 0.86, 0.9, 0.62, 0.04, -0.05, INK).box(0.34, 0.74, 0.01, 0.62, 0.1, 0.405, '#1a1e26').of();
            for (const [y, c] of [[0.26, '#58d0c8'], [0.52, PINK]] as const) m.tube(Array.from({ length: 9 }, (_, i) => [0.62 + Math.cos(i * 0.7854) * 0.1, y + Math.sin(i * 0.7854) * 0.1, 0.415] as const), 0.012, c);
            m.tube([[-0.55, 1.4, -0.4], [-0.5, 1.1, -0.62], [0.1, 0.85, -0.6], [0.6, 0.8, -0.52]], 0.014, INK).tube([[0.95, 1.4, -0.4], [0.9, 1.1, -0.64], [0.7, 0.8, -0.52]], 0.014, INK);
          },
          eyepiece: [[-0.55, 2.03, 1.25], [-0.55, 2.03, -0.2]],
          alive: computerScreens,
        },
        notes: {
          at: [2.1, 2.78, -3.9],
          build(m) {
            m.of('stone').box(2.16, 1, 0.03, 0, 0.075, 0.01, '#c4925c').of('wood').box(2.3, 0.08, 0.08, 0, 0, 0.02, TEAK).box(2.3, 0.08, 0.08, 0, 1.07, 0.02, TEAK).box(0.08, 1.1, 0.08, -1.11, 0.02, 0.02, TEAK).box(0.08, 1.1, 0.08, 1.11, 0.02, 0.02, TEAK).of();
            ([[-0.8, 0.86, '#f2c14e', 0.05], [-0.34, 0.9, PAPER, -0.03], [0.12, 0.84, '#f0a3b8', 0.04], [0.64, 0.88, '#9fd0c8', -0.05], [-0.7, 0.42, PAPER, -0.04], [-0.2, 0.4, '#9fd0c8', 0.03], [0.35, 0.42, '#f2c14e', -0.03], [0.84, 0.43, PAPER, 0.05]] as const).forEach(([x, y, c, lean], i) => {
              // Notes curl away from the board at the bottom
              m.sling([[0.035, y], [0.04, y - 0.16], [0.075 + (i % 3) * 0.012, y - 0.34]], 0.34 + lean, x, c).globe(0.028, x, y - 0.02, 0.06, i % 2 ? RED : NAVY);
              for (let l = 0; l < 3; l++) m.box(0.22 - l * 0.05, 0.012, 0.006, x - l * 0.02, y - 0.12 - l * 0.055, 0.05, '#6c6a66');
            });
            m.tube([[-0.78, 0.86, 0.07], [-0.3, 0.72, 0.09], [0.12, 0.82, 0.07], [0.4, 0.62, 0.09], [0.84, 0.41, 0.07]], 0.007, RED, 40);
          },
        },
        shelf: {
          at: [3.6, 0.06, 1.65],
          turn: -86,
          look: -62,
          build(m) {
            const top = shelves(m, 1.8, 3, 5);
            books(m, -0.8, 0.12, top(0), 0);
            books(m, -0.8, -0.05, top(1), 0);
            books(m, 0.05, 0.8, top(2), 0, 0.5);
            // A small house, an aircraft carrier, a globe, a trophy and a plant
            m.at(0.45, top(0), 0.05, -14, (h) => h.box(0.34, 0.24, 0.28, 0, 0, 0, PAPER).roof(0.42, 0.18, 0.38, 0, 0.24, 0, '#b8492a').box(0.07, 0.13, 0.02, 0.05, 0, 0.14, TEAL).box(0.06, 0.06, 0.02, -0.08, 0.09, 0.14, NAVY).box(0.05, 0.14, 0.05, 0.1, 0.3, -0.04, '#a8664a'));
            m.at(0.37, top(1), 0.06, 82, (c) => {
              const [hull, deck] = ['#7d8a94', '#3f474f'];
              c.of('wood').box(0.1, 0.035, 0.07, 0, 0, -0.17, DARK_TEAK).box(0.1, 0.035, 0.07, 0, 0, 0.17, DARK_TEAK).of('paint');
              c.board([[-0.3, 0.035], [0.22, 0.035], [0.31, 0.13], [-0.32, 0.13]], 0.11, 0, hull).box(0.19, 0.014, 0.66, 0, 0.13, 0, deck).at(-0.04, 0.131, 0.02, 9, (d) => d.box(0.14, 0.014, 0.42, 0, 0, 0, deck).box(0.006, 0.003, 0.38, 0, 0.014, 0, PAPER));
              // The tower, its mast, and a few planes on deck
              c.box(0.045, 0.075, 0.13, 0.068, 0.144, -0.03, hull).box(0.05, 0.02, 0.07, 0.066, 0.219, -0.02, PAPER).of('metal').rod([0.068, 0.235, -0.03], [0.068, 0.34, -0.03], 0.006, STEEL).rod([0.04, 0.3, -0.03], [0.096, 0.3, -0.03], 0.004, STEEL).of('paint');
              for (const [x, z, turn] of [[-0.02, 0.24, 0], [0.05, 0.14, -30], [0.05, -0.2, -35], [-0.05, -0.24, 10]] as const) c.at(x, 0.147, z, turn, (p) => p.box(0.014, 0.014, 0.07, 0, 0, 0, STEEL).box(0.06, 0.005, 0.022, 0, 0.006, -0.008, STEEL).box(0.005, 0.02, 0.014, 0, 0.012, -0.028, STEEL));
            });
            m.of('gloss');
            m.globe(0.19, -0.42, top(2) + 0.29, 0.02, '#3f86a0').of('leaf').pillow(0.2, 0.17, 0.05, -0.46, top(2) + 0.33, 0.19, LEAF, -0.2).pillow(0.12, 0.13, 0.04, -0.31, top(2) + 0.21, 0.17, LEAF, 0.2).of('metal').cylinder(0.1, 0.13, 0.04, -0.42, top(2), 0.02, GOLD, 18).rod([-0.42, top(2) + 0.03, 0.02], [-0.42, top(2) + 0.12, 0.02], 0.016, GOLD).tube([[-0.42, top(2) + 0.08, 0.02], [-0.2, top(2) + 0.2, 0.02], [-0.21, top(2) + 0.4, 0.02], [-0.42, top(2) + 0.5, 0.02]], 0.012, GOLD);
            m.turned([[0.09, 0.05], [0.03, 0.08], [0.02, 0.15], [0.07, 0.2], [0.13, 0.28], [0.15, 0.42], [0.135, 0.42], [0.11, 0.28], [0, 0.22]], -0.5, top(3), 0.05, GOLD).tube([[-0.36, top(3) + 0.4, 0.05], [-0.28, top(3) + 0.38, 0.05], [-0.3, top(3) + 0.28, 0.05], [-0.39, top(3) + 0.25, 0.05]], 0.013, GOLD).tube([[-0.64, top(3) + 0.4, 0.05], [-0.72, top(3) + 0.38, 0.05], [-0.7, top(3) + 0.28, 0.05], [-0.61, top(3) + 0.25, 0.05]], 0.013, GOLD).of('wood').box(0.2, 0.06, 0.2, -0.5, top(3), 0.05, INK).of();
            books(m, -0.15, 0.3, top(3), 0, 0.46);
            pot(m, 0.56, top(3), 0.02, 0.36);
          },
        },
      },
    },
    {
      id: 'living-room',
      at: [2.66, 0.35, -0.85],
      scale: SCALE,
      shell(m) {
        room(m, '#e9c98b', '#dcb873', PAPER, 'left');
        boards(m, ['#9a5f36', '#8d552f', '#a4683d']);
        // Woven rug with a border and a fringe
        m.of('fabric').box(4.6, 0.02, 3.2, 0.2, 0.06, 0.9, '#a03a2f').box(4.3, 0.024, 2.9, 0.2, 0.06, 0.9, '#e0b070').box(4.1, 0.028, 2.7, 0.2, 0.06, 0.9, '#a84436').box(3.5, 0.032, 2.1, 0.2, 0.06, 0.9, '#2f6f6d');
        for (let i = 0; i < 5; i++) m.at(-1.1 + i * 0.65, 0.06, 0.9, 45, (d) => d.box(0.62, 0.036, 0.62, 0, 0, 0, '#e0b070').box(0.44, 0.04, 0.44, 0, 0, 0, '#a84436').box(0.2, 0.044, 0.2, 0, 0, 0, '#2f6f6d'));
        for (let i = 0; i < 46; i++) for (const x of [-2.18, 2.58]) m.box(0.15, 0.012, 0.022, x, 0.06, -0.66 + i * 0.0694, '#dccba6');
        // Sofa: round arms, seat and back cushions, small wooden feet and a throw over one arm
        for (const x of [-1.3, 1.9]) for (const z of [-3.15, -2.2]) m.rod([x, 0, z], [x, 0.24, z], 0.04, DARK_TEAK, 0.06);
        m.of('fabric').soft(3.3, 0.36, 1.2, 0.3, 0.2, -2.7, '#2b7472', 0.25).soft(3.2, 1.12, 0.4, 0.3, 0.3, -3.22, '#2b7472', 0.4);
        for (const x of [-1.42, 2.02]) m.soft(0.36, 0.86, 1.28, x, 0.2, -2.68, '#2b7472', 0.48);
        for (const x of [-0.46, 1.06]) m.pillow(1.52, 0.36, 1.06, x, 0.7, -2.6, '#36908c', 0, 0.36).pillow(1.48, 0.78, 0.34, x, 1.16, -3.0, '#36908c', -0.16, 0.42);
        for (const [x, c, tip, turn] of [[-0.98, GOLD, 0.34, 14], [0.34, RED, 0.42, -6], [1.56, '#f0d9a6', 0.36, -16]] as const) m.at(x, 1.12, -2.68, turn, (p) => p.pillow(0.6, 0.58, 0.24, 0, 0, 0, c, -tip, 0.55));
        m.draped(0.4, 0.5, 0.5, 2.02, 1.06, -2.55, '#efe3c8', 0.01).of();
        // A planter's chair with a cane seat and long arms
        m.of('fabric').sling([[2.18, 0.86], [1.8, 0.78], [1.3, 0.62], [0.95, 0.66], [0.5, 1.2], [0.12, 1.85]], 0.98, -2.6, '#e2c78d').of();
        for (const x of [-3.16, -2.04]) {
          m.rod([x, 0.06, 2.3], [x, 0.94, 2.16], 0.035, TEAK, 0.05).rod([x, 0.06, 0.55], [x, 1.08, 0.85], 0.035, TEAK, 0.05).tube([[x, 0.84, 2.2], [x, 0.66, 1.35], [x, 0.68, 0.95], [x, 1.25, 0.48], [x, 1.92, 0.08]], 0.045, TEAK, 24);
          m.at(x, 1.05, 1.5, 0, (a) => a.box(0.17, 0.055, 1.95, 0, 0, 0, TEAK));
        }
        for (const [y, z] of [[0.86, 2.2], [1.9, 0.1], [0.56, 1.25]] as const) m.rod([-3.16, y, z], [-2.04, y, z], 0.035, TEAK);
        m.of('fabric').pillow(0.78, 0.34, 0.2, -2.6, 1.68, 0.36, '#c9633f', -0.6).of();
        // In December the palm makes room for a small Christmas tree
        if (isChristmas()) m.at(3.15, 0.06, -3.1, 0, (t) => {
          t.of('fabric').cylinder(0.5, 0.56, 0.05, 0, 0, 0, RED, 20).of();
          fir(t, 3.1, 0.86, 9);
          t.of('gloss').globe(0.13, 0, 3.2, 0, GOLD).of('paint').box(0.42, 0.3, 0.34, -0.62, 0, 0.62, '#2f7a4b').box(0.07, 0.31, 0.35, -0.62, 0, 0.62, PAPER).box(0.3, 0.36, 0.3, -0.1, 0, 0.86, RED).box(0.06, 0.37, 0.31, -0.1, 0, 0.86, GOLD).of();
        });
        else clayPot(m, 3.25, 0.06, -3.2, 1.15, '#e9e2d2');
        // Ceiling fan
        m.of('gloss').cylinder(0.1, 0.14, 0.1, 0.2, 4.4, 0.4, PAPER).cylinder(0.03, 0.03, 0.4, 0.2, 4.05, 0.4, PAPER, 10).turned([[0, 0], [0.12, 0.01], [0.17, 0.07], [0.16, 0.15], [0.05, 0.19]], 0.2, 3.9, 0.4, PAPER).of();
        // A newspaper on the rug and a pair of sandals by the door
        m.at(1.05, 0.1, 1.55, 24, (n) => n.box(0.62, 0.018, 0.44, 0, 0, 0, '#ece7da').box(0.5, 0.004, 0.05, 0, 0.018, -0.15, INK).box(0.22, 0.004, 0.2, -0.14, 0.018, 0.04, '#8f9296').box(0.2, 0.004, 0.012, 0.13, 0.018, -0.04, '#9a9a96').box(0.2, 0.004, 0.012, 0.13, 0.018, 0.01, '#9a9a96').box(0.2, 0.004, 0.012, 0.13, 0.018, 0.06, '#9a9a96').box(0.2, 0.004, 0.012, 0.13, 0.018, 0.11, '#9a9a96'));
        for (const [z, turn] of [[-0.12, 82], [0.14, 96]] as const) m.at(-3.62, 0.06, z, turn, (s) => s.of('fabric').pillow(0.2, 0.05, 0.5, 0, 0.03, 0, '#7a4a2b').sling([[0.03, 0.05], [0.1, 0.13], [0.18, 0.05]], 0.19, 0, DARK_TEAK).of());
      },
      alive({ part, every }) {
        const fan = part([0.2, 3.98, 0.4], (m) => {
          for (let i = 0; i < 4; i++) m.at(0, 0, 0, 22 + i * 90, (f) => f.of('metal').box(0.05, 0.02, 0.3, 0, 0, 0.25, GOLD).of().box(0.24, 0.02, 1.05, 0, 0.01, 0.88, TEAK));
        });
        every((s) => (fan.rotation.y = -s * 1.9));
        if (isChristmas()) return;
        const leaves = part([3.25, 0.5775, -3.2], (m) => palmLeaves(m, 0, 0, 0, 1.15, 18));
        every((s) => leaves.rotation.set(0.018 * Math.sin(s * 0.9), 0.02 * Math.sin(s * 0.5), 0.014 * Math.sin(s * 1.2 + 1)));
      },
      things: {
        photo: {
          at: [0, 2.12, -3.9],
          pictures: Object.fromEntries(GALLERY.map(({ name, x, y, w, h }) => [name, { at: [x, y + MOUNT + h / 2, 0.038], size: [w, h] }])),
          build(m, has) {
            for (const { name, x, y, w, h, wood, colours: [far, near, dot] } of GALLERY) {
              frame(m, w + MOUNT * 2, h + MOUNT * 2, x, y, 0.02, wood, 0.05);
              if (has(name)) continue;
              // Hills and a low sun, until there is a photo
              const foot = y + MOUNT;
              m.box(w, h, 0.006, x, foot, 0.028, far).rod([x + w * 0.2, foot + h * 0.66, 0.034], [x + w * 0.2, foot + h * 0.66, 0.037], h * 0.11, dot, h * 0.11, 24);
              m.box(w, h * 0.24, 0.006, x, foot, 0.036, near).pillow(w * 0.62, h * 0.36, 0.006, x - w * 0.17, foot + h * 0.24, 0.036, near, 0, 0.9);
            }
          },
        },
        books: {
          at: [-2.95, 0.06, -3.45],
          build(m) {
            const top = shelves(m, 1.6, 3, 5);
            books(m, -0.7, 0.68, top(0), 0);
            books(m, -0.7, 0.3, top(1), 0);
            books(m, -0.25, 0.68, top(2), 0);
            books(m, -0.7, 0.15, top(3), 0, 0.5);
            // A vase, a stack lying flat, an elephant and a candle
            m.of('gloss').turned([[0, 0], [0.09, 0], [0.13, 0.12], [0.1, 0.27], [0.05, 0.34], [0.07, 0.4], [0.055, 0.4], [0.03, 0.33]], 0.5, top(1), 0.05, '#3f86a0').of();
            for (const [i, c] of ['#8a4a3a', '#e6dcc5', '#3f5f86'].entries()) m.of('fabric').at(-0.48, top(2) + i * 0.075, 0, i * 9 - 8, (b) => b.box(0.42, 0.07, 0.3, 0, 0, 0, c));
            m.of('wood').pillow(0.32, 0.2, 0.16, 0.44, top(3) + 0.2, 0.05, DARK_TEAK, 0, 0.8).globe(0.09, 0.27, top(3) + 0.25, 0.05, DARK_TEAK).tube([[0.2, top(3) + 0.25, 0.05], [0.15, top(3) + 0.16, 0.05], [0.16, top(3) + 0.05, 0.05], [0.12, top(3) + 0.03, 0.05]], 0.026, DARK_TEAK);
            for (const x of [0.35, 0.53]) for (const z of [0, 0.1]) m.rod([x, top(3), z], [x, top(3) + 0.16, z], 0.033, DARK_TEAK);
          },
        },
        radio: { at: [-2.8, 3.11, -3.43], ...radio },
        cat: { at: [-0.34, 0.86, -2.36], turn: -8, ...cat },
        model: {
          at: [2.75, 0.06, 0.3],
          build(m) {
            // The holding page's building site, small enough to stand on a table
            m.of('wood').turned([[0, 0.8], [0.83, 0.8], [0.86, 0.83], [0.85, 0.87], [0, 0.88]], 0, 0, 0, TEAK, 40).turned([[0.42, 0], [0.4, 0.05], [0.12, 0.12], [0.07, 0.22], [0.1, 0.4], [0.06, 0.62], [0.12, 0.78], [0.3, 0.8]], 0, 0, 0, DARK_TEAK, 24).of();
            m.of('stone').box(1.05, 0.04, 0.75, 0, 0.88, 0, '#9c8a6a').of('plaster').box(0.42, 0.46, 0.48, -0.2, 0.92, 0, '#d8b98a').of('tiles').roof(0.5, 0.2, 0.58, -0.2, 1.38, 0, TILE).of('plaster').box(0.42, 0.24, 0.48, 0.23, 0.92, 0, '#d8b98a').of();
            for (const y of [1, 1.21]) for (const x of [-0.31, -0.1]) m.box(0.08, 0.1, 0.012, x, y, 0.243, NAVY);
            // Scaffolding and a crane
            m.of('metal');
            for (const x of [0.04, 0.23, 0.42]) m.rod([x, 0.92, 0.3], [x, 1.34, 0.3], 0.009, STEEL);
            for (const y of [1.06, 1.2, 1.32]) m.rod([0.02, y, 0.3], [0.44, y, 0.3], 0.008, STEEL);
            const yellow = '#e0a92e';
            for (const x of [0.42, 0.47]) for (const z of [-0.32, -0.27]) m.rod([x, 0.92, z], [x, 1.86, z], 0.007, yellow);
            for (let i = 0; i < 8; i++) m.rod([0.42, 0.95 + i * 0.11, -0.27], [0.47, 1.06 + i * 0.11, -0.27], 0.005, yellow);
            for (const [y, z] of [[1.86, -0.295], [1.93, -0.295]] as const) m.rod([-0.3, y, z], [0.62, y, z], 0.008, yellow);
            for (let i = 0; i < 11; i++) m.rod([-0.3 + i * 0.084, 1.86, -0.295], [-0.258 + i * 0.084, 1.93, -0.295], 0.005, yellow);
            m.box(0.09, 0.09, 0.07, 0.58, 1.78, -0.295, '#777b80').rod([-0.12, 1.86, -0.295], [-0.12, 1.58, -0.295], 0.004, INK).box(0.1, 0.03, 0.05, -0.12, 1.55, -0.295, '#b8653c').of();
            for (const [x, z] of [[-0.45, 0.28], [0.45, 0.32], [-0.42, -0.3]] as const) m.of('leaf').bush(0.055, x, 0.97, z, LEAF, 24).of();
          },
        },
        lamp: {
          at: [2.75, 0.06, -2.3],
          light: [0, 2.6, 0],
          build(m) {
            m.of('wood').turned([[0, 0], [0.34, 0], [0.35, 0.04], [0.3, 0.07], [0.08, 0.1], [0.05, 0.16]], 0, 0, 0, DARK_TEAK, 28).of('metal').rod([0, 0.1, 0], [0, 2.5, 0], 0.028, GOLD).globe(0.055, 0, 1.25, 0, GOLD).tube([[0.02, 2.24, 0.12], [0.03, 2.0, 0.14], [0.02, 1.85, 0.14]], 0.006, GOLD).globe(0.02, 0.02, 1.84, 0.14, GOLD).of('fabric').tube([[0, 0.02, -0.3], [-0.2, 0.012, -0.6], [0.05, 0.012, -0.9], [0.1, 0.3, -1.56]], 0.012, INK).of();
          },
          glow(m) {
            m.turned([[0.54, 0], [0.545, 0.02], [0.31, 0.66], [0.3, 0.66]], 0, 2.25, 0, '#ffffff', 32);
          },
        },
      },
    },
    {
      id: 'kitchen',
      at: [-2.76, 0.35, -0.85],
      scale: SCALE,
      sun: [{ at: [-2.9, 2.62, -3.82], size: [1.3, 1.1], reach: [1.7, -2.2, 3.4] }],
      shell(m) {
        room(m, '#9fcabf', '#8dbcb0', PAPER, 'right');
        stairs(m);
        // Cement tiles in two colours
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) m.of('gloss').box(0.985, 0.06, 0.985, -3.5 + i, 0, -3.5 + j, (i + j) % 2 ? '#e9ddc3' : '#bd6245');
        m.of('stone').box(8, 0.045, 8, 0, 0, 0, '#a89a82').of();
        // Cupboards with panelled doors, and a stone counter. They stop well short of the stairs, so there is room to walk round to the first step
        m.of('paint').box(3.84, 1.12, 1, 0.44, 0.18, -3.4, OCHRE).box(3.84, 0.14, 0.86, 0.44, 0.06, -3.44, '#6b4a2c');
        m.of('stone').box(3.94, 0.09, 1.12, 0.44, 1.33, -3.35, '#d9d2c4').box(3.94, 0.1, 0.03, 0.44, 1.42, -3.9, '#d9d2c4').of('paint');
        for (let i = 0; i < 4; i++) {
          const x = -0.98 + i * 0.947;
          m.box(0.87, 0.98, 0.04, x, 0.24, -2.88, '#e8b458').box(0.63, 0.7, 0.02, x, 0.38, -2.862, '#d9a248').box(0.55, 0.62, 0.02, x, 0.42, -2.852, '#eec072');
          m.of('metal').rod([x + 0.36, 0.72, -2.8], [x + 0.36, 0.92, -2.8], 0.018, STEEL).rod([x + 0.36, 0.74, -2.86], [x + 0.36, 0.74, -2.8], 0.013, STEEL).rod([x + 0.36, 0.9, -2.86], [x + 0.36, 0.9, -2.8], 0.013, STEEL).of('paint');
        }
        m.of('gloss');
        for (let i = 0; i < 20; i++) for (let j = 0; j < 4; j++) m.box(0.192, 0.192, 0.02, -1.43 + i * 0.2, 1.53 + j * 0.2, -3.935, (i * 7 + j * 5) % 9 === 0 ? '#3f86a0' : (i * 3 + j * 11) % 13 === 0 ? '#7fb3b5' : '#f4eddc');
        // Sink with a bent tap
        m.of('metal').at(-0.96, 0, 0, 0, (k) => k.box(0.94, 0.03, 0.66, 0, 1.41, -3.35, STEEL).box(0.78, 0.012, 0.5, 0, 1.436, -3.35, '#6d757a').tube([[0, 1.42, -3.74], [0, 1.78, -3.74], [0, 1.92, -3.64], [0, 1.86, -3.5], [0, 1.76, -3.48]], 0.028, STEEL).rod([0.16, 1.42, -3.74], [0.16, 1.54, -3.74], 0.025, STEEL).rod([0.16, 1.53, -3.74], [0.28, 1.56, -3.7], 0.014, STEEL)).of();
        // A mat at the foot of the stairs, under the window
        m.of('fabric').box(1.15, 0.02, 0.95, -3.1, 0.06, -3.15, '#e9d7b0').box(1.0, 0.024, 0.8, -3.1, 0.06, -3.15, TEAL).box(0.8, 0.028, 0.6, -3.1, 0.06, -3.15, '#e9d7b0').of();
        m.window(1.3, 1.15, -2.9, 2.6, -3.95);
        for (const x of [-3.6, -2.2]) m.box(0.1, 1.35, 0.12, x, 2.5, -3.9, PAPER);
        m.box(1.5, 0.1, 0.12, -2.9, 3.75, -3.9, PAPER).box(1.7, 0.07, 0.26, -2.9, 2.46, -3.84, PAPER).box(0.05, 1.2, 0.07, -2.9, 2.58, -3.89, PAPER).box(1.32, 0.04, 0.06, -2.9, 3.15, -3.89, PAPER);
        m.of('fabric').hanging(1.6, 0.36, -2.9, 3.86, -3.78, '#e08a4f', 9, 0.03).of();
        for (const [x, s] of [[-3.3, 0.24], [-3.0, 0.2]] as const) pot(m, x, 2.53, -3.82, s);
        // Shelf of spice jars, with copper pans on hooks below
        m.box(2.9, 0.07, 0.42, 0.5, 3.3, -3.72, TEAK);
        for (const x of [-0.7, 1.7]) m.of('metal').tube([[x, 3.3, -3.55], [x, 3.15, -3.72], [x, 3.02, -3.9]], 0.016, INK).of();
        ['#a8341f', '#d9a02f', '#7a4d24', '#6f8f3a', '#c9662a', '#efe6d0', '#5d2418'].forEach((c, i) => m.of('gloss').turned([[0, 0], [0.12, 0], [0.13, 0.03], [0.13, 0.24], [0.1, 0.29]], -0.75 + i * 0.41, 3.37, -3.7, c, 18).of('wood').cylinder(0.105, 0.105, 0.07, -0.75 + i * 0.41, 3.65, -3.7, DARK_TEAK, 18).of('paint').box(0.13, 0.09, 0.012, -0.75 + i * 0.41, 3.46, -3.565, PAPER).of());
        m.of('metal');
        for (const [x, r] of [[-0.35, 0.25], [0.4, 0.31], [1.15, 0.22]] as const) m.rod([x, 3.24, -3.8], [x, 2.55 + r, -3.82], 0.02, INK).rod([x, 2.55, -3.86], [x, 2.55, -3.78], r * 0.88, '#b9683a', r, 28).rod([x, 2.55, -3.785], [x, 2.55, -3.775], r * 0.9, '#8f4a26', r * 0.9, 28);
        m.of();
        // A clay curry pot, a coconut, bananas and a chopping board
        m.of('stone').turned([[0, 0], [0.16, 0.01], [0.3, 0.14], [0.31, 0.24], [0.24, 0.33], [0.29, 0.38], [0.27, 0.38], [0.2, 0.32]], -0.2, 1.42, -3.35, '#9c4728', 26).turned([[0.27, 0], [0.12, 0.08], [0.05, 0.1], [0.05, 0.14], [0, 0.15]], -0.2, 1.79, -3.35, '#87391f', 26).of();
        m.of('wood').at(1.85, 1.42, -3.2, -8, (b) => b.soft(0.74, 0.045, 0.46, 0, 0, 0, '#b67d49', 0.4)).of('gloss').globe(0.1, 1.68, 1.55, -3.24, RED).globe(0.09, 1.85, 1.545, -3.3, '#d8512f').of('metal').at(1.97, 1.47, -3.12, 24, (k) => k.box(0.05, 0.008, 0.3, 0, 0, -0.08, STEEL)).of();
        for (let i = 0; i < 4; i++) m.of('leaf').tube([[1.98 + i * 0.05, 1.62, -3.7], [1.92 + i * 0.08, 1.5, -3.66], [1.9 + i * 0.09, 1.47, -3.56], [1.92 + i * 0.09, 1.53, -3.48]], 0.045, '#e6bd3a').of();
        // Lamp over the table
        m.of('fabric').rod([0.3, 3.7, 0.8], [0.3, 4.5, 0.8], 0.012, INK).of('gloss').turned([[0.06, 0.4], [0.12, 0.36], [0.44, 0.02], [0.45, 0], [0.42, 0.01], [0.1, 0.34]], 0.3, 3.34, 0.8, TEAL, 30).of();
      },
      lights(m) {
        m.globe(0.12, 0.3, 3.42, 0.8, '#ffffff');
      },
      things: {
        kettle: {
          at: [0.82, 1.42, -3.3],
          build(m) {
            // A two-ring gas cooker
            m.of('gloss').soft(1.35, 0.12, 0.78, 0, 0, 0, '#23272d', 0.25).of('metal');
            for (const x of [-0.34, 0.34]) {
              m.cylinder(0.1, 0.12, 0.04, x, 0.12, 0, '#777b80', 18);
              for (let i = 0; i < 4; i++) m.at(x, 0.17, 0, i * 45, (g) => g.box(0.52, 0.018, 0.02, 0, 0, 0, INK));
              m.rod([x, 0.06, 0.37], [x, 0.06, 0.43], 0.05, STEEL, 0.045, 18);
            }
            // Red kettle
            m.of('gloss').turned([[0, 0], [0.3, 0], [0.34, 0.05], [0.33, 0.16], [0.24, 0.32], [0.13, 0.38], [0.12, 0.4], [0.05, 0.43], [0, 0.435]], -0.34, 0.19, 0, RED, 30).rod([-0.34, 0.32, 0.26], [-0.34, 0.52, 0.52], 0.06, RED, 0.03).tube([[-0.34, 0.5, -0.24], [-0.34, 0.76, -0.22], [-0.34, 0.86, 0], [-0.34, 0.76, 0.2], [-0.34, 0.5, 0.22]], 0.024, INK).globe(0.045, -0.34, 0.66, 0, INK);
            // Steel pot with a lid
            m.of('metal').turned([[0, 0], [0.28, 0], [0.3, 0.03], [0.3, 0.27], [0.32, 0.29]], 0.34, 0.19, 0, STEEL, 30).turned([[0.31, 0], [0.24, 0.05], [0.05, 0.085], [0, 0.085]], 0.34, 0.48, 0, '#c3cace', 30).of('gloss').globe(0.04, 0.34, 0.6, 0, INK);
            for (const x of [0.02, 0.66]) m.tube([[x, 0.4, -0.08], [x + (x > 0.3 ? 0.07 : -0.07), 0.4, -0.05], [x + (x > 0.3 ? 0.07 : -0.07), 0.4, 0.05], [x, 0.4, 0.08]], 0.018, INK);
            m.of();
          },
          alive: kettle,
        },
        fridge: {
          at: [3.17, 0.06, -3.2],
          pictures: { fridge: { at: [0.3, 2.42, 0.632], size: [0.36, 0.48] } },
          build(m, has) {
            const cool = '#cfe6e0';
            m.of('gloss').soft(1.4, 0.98, 1.24, 0, 2.02, 0, cool, 0.09).soft(1.4, 1.92, 1.24, 0, 0.08, 0, cool, 0.05).box(1.3, 0.08, 1.1, 0, 0, 0, INK).box(1.34, 0.03, 1.2, 0, 1.995, 0, '#5f7d77').of('metal');
            for (const [y, h] of [[1.2, 0.62], [2.2, 0.4]] as const) m.tube([[-0.52, y, 0.62], [-0.52, y + 0.02, 0.7], [-0.52, y + h / 2, 0.71], [-0.52, y + h - 0.02, 0.7], [-0.52, y + h, 0.62]], 0.026, STEEL);
            m.box(0.26, 0.06, 0.012, 0.42, 2.78, 0.625, STEEL).of();
            // Notes under magnets, and a drawing
            ([[0.1, 1.82, PAPER, 0.3], [0.44, 1.5, '#f2c14e', 0.28], [0.02, 1.36, '#f0a3b8', 0.28]] as const).forEach(([x, y, c, w], i) => {
              m.sling([[0.632, y], [0.637, y - 0.18], [0.66, y - 0.36]], w, x, c).globe(0.035, x, y - 0.05, 0.645, [RED, TEAL, GOLD][i]!);
              for (let l = 0; l < 3; l++) m.box(w * 0.65 - l * 0.03, 0.012, 0.004, x, y - 0.14 - l * 0.055, 0.65, '#6c6a66');
            });
            if (!has('fridge')) m.box(0.36, 0.28, 0.006, 0.3, 2.28, 0.628, PAPER).box(0.12, 0.09, 0.006, 0.26, 2.33, 0.634, '#e08a4f').rod([0.4, 2.48, 0.63], [0.4, 2.48, 0.638], 0.035, GOLD, 0.035, 14);
            // A tea towel through the handle, and a cane basket of fruit on top
            m.of('fabric').hanging(0.3, 0.62, -0.5, 1.72, 0.76, '#e8dcc0', 2, 0.02).box(0.29, 0.03, 0.012, -0.5, 1.2, 0.78, RED);
            for (let i = 0; i < 5; i++) m.tube(Array.from({ length: 13 }, (_, k) => [Math.cos(k * 0.5236) * (0.3 + i * 0.022), 3.03 + i * 0.05, Math.sin(k * 0.5236) * (0.3 + i * 0.022)] as const), 0.032, i % 2 ? '#c08a50' : '#d3a066', 26);
            m.of('leaf').globe(0.15, -0.14, 3.32, 0.06, '#e0962c').globe(0.14, 0.15, 3.32, 0.1, '#c8402c').globe(0.14, 0.03, 3.33, -0.16, '#8fae3c').pillow(0.34, 0.2, 0.18, 0.04, 3.46, 0.0, '#e8b23a', 0, 0.9).of();
          },
        },
        table: {
          at: [0.3, 0.06, 0.9],
          build(m) {
            m.soft(3, 0.09, 1.6, 0, 1.13, 0, TEAK, 0.3).box(2.7, 0.12, 0.05, 0, 1.02, 0.68, DARK_TEAK).box(2.7, 0.12, 0.05, 0, 1.02, -0.68, DARK_TEAK);
            for (const x of [-1.34, 1.34]) for (const z of [-0.65, 0.65]) m.rod([x * 1.03, 0, z * 1.04], [x, 1.14, z], 0.045, DARK_TEAK, 0.075);
            // Runner across the table, then rice and curry on a banana leaf
            m.of('fabric').draped(0.86, 1.6, 0.34, 0, 1.225, 0, '#b8452f', 0.004).of('leaf').pillow(1.05, 0.02, 0.6, 0, 1.25, 0.12, '#4f8a3a', 0, 0.8).box(1.0, 0.008, 0.02, 0, 1.26, 0.12, '#86b257');
            m.of('gloss').turned([[0, 0], [0.18, 0], [0.31, 0.035], [0.32, 0.045], [0.18, 0.015], [0, 0.012]], 0, 1.26, 0.12, PAPER, 32).of('stone').pillow(0.36, 0.2, 0.34, 0, 1.31, 0.12, '#fbf8ee', 0, 0.95);
            for (let i = 0; i < 40; i++) m.pillow(0.028, 0.012, 0.012, (m.random() - 0.5) * 0.32, 1.33 + m.random() * 0.06, 0.12 + (m.random() - 0.5) * 0.3, '#ffffff', 0, 1);
            m.of('stone').pillow(0.15, 0.05, 0.12, 0.2, 1.3, 0.2, '#c77a24', 0, 0.9).pillow(0.13, 0.05, 0.11, -0.2, 1.3, 0.2, '#6b8f34', 0, 0.9).pillow(0.12, 0.04, 0.1, 0, 1.3, 0.33, '#a8341f', 0, 0.9);
            for (const [x, z, c] of [[-0.75, 0.28, '#c9662a'], [-0.88, -0.3, '#d9a02f'], [0.78, 0.28, '#6e2718'], [0.88, -0.32, '#5f7f35'], [0, -0.46, '#b5371f']] as const) {
              m.of('stone').turned([[0, 0], [0.09, 0], [0.18, 0.07], [0.195, 0.14], [0.18, 0.14], [0.16, 0.075], [0, 0.03]], x, 1.22, z, '#9c4728', 24).turned([[0.172, 0], [0.1, 0.018], [0, 0.022]], x, 1.325, z, c, 20);
              for (let i = 0; i < 5; i++) m.pillow(0.05, 0.035, 0.04, x + (m.random() - 0.5) * 0.2, 1.345, z + (m.random() - 0.5) * 0.2, c, 0, 0.9);
            }
            // A jug of water and two glasses
            m.of('gloss').turned([[0, 0], [0.1, 0], [0.13, 0.12], [0.09, 0.3], [0.11, 0.38], [0.1, 0.38], [0.08, 0.3]], 0.42, 1.22, -0.42, '#bcd9de', 24).tube([[0.52, 1.56, -0.42], [0.62, 1.52, -0.42], [0.6, 1.36, -0.42], [0.54, 1.33, -0.42]], 0.016, '#bcd9de');
            for (const [x, z] of [[-0.5, 0.42], [0.52, 0.45]] as const) m.turned([[0, 0], [0.05, 0], [0.065, 0.17], [0.058, 0.17], [0.045, 0.02]], x, 1.22, z, '#cfe4e8', 18);
            m.of();
            for (const [x, turn] of [[-0.85, 10], [0.85, -20]] as const) m.at(x, 0, 1.5, turn, (s) => {
              for (let i = 0; i < 4; i++) s.at(0, 0, 0, 45 + i * 90, (l) => l.rod([0, 0, 0.34], [0, 0.74, 0.2], 0.03, DARK_TEAK, 0.045).rod([-0.19, 0.26, 0.22], [0.19, 0.26, 0.22], 0.018, DARK_TEAK));
              s.of('wood').cylinder(0.33, 0.31, 0.06, 0, 0.73, 0, TEAK, 28).of('fabric').pillow(0.66, 0.14, 0.66, 0, 0.83, 0, TEAL, 0, 0.95).of();
            });
          },
        },
      },
    },
    {
      id: 'terrace',
      at: [2.66, 3.46, -0.85],
      scale: SCALE,
      shell(m) {
        m.of('fabric').box(3.4, 0.02, 2.6, -0.6, 0, 0.6, '#c97a52').box(3.1, 0.024, 2.3, -0.6, 0, 0.6, PAPER).box(2.9, 0.028, 2.1, -0.6, 0, 0.6, TEAL);
        for (let i = 0; i < 7; i++) m.box(2.9, 0.032, 0.05, -0.6, 0, -0.3 + i * 0.3, i % 2 ? '#3f938f' : '#e0c890');
        for (let i = 0; i < 38; i++) for (const x of [-2.36, 1.16]) m.box(0.13, 0.012, 0.02, x, 0, -0.67 + i * 0.0686, '#dccba6');
        wires(m, terraceLights, 1.25);
        for (const [x, y, z] of [BACK_POST!, SIDE_POST!]) m.of('wood').rod([x, 0, z], [x, y + 0.1, z], 0.06, TEAK).of('metal').globe(0.085, x, y + 0.14, z, GOLD);
        m.of('metal').rod([HOOK![0] - 0.1, HOOK![1], HOOK![2]], HOOK!, 0.03, INK).of();
        // A watering can by the wall, and herbs in a wooden box
        m.of('metal').at(-3.3, 0, 1.6, 30, (c) => c.turned([[0, 0], [0.2, 0], [0.21, 0.02], [0.19, 0.36], [0.14, 0.4]], 0, 0, 0, '#5f8f8a', 24).rod([0.16, 0.12, 0], [0.52, 0.46, 0], 0.04, '#5f8f8a', 0.028).cylinder(0.09, 0.04, 0.06, 0.55, 0.46, 0, '#5f8f8a', 16).tube([[-0.18, 0.1, 0], [-0.36, 0.22, 0], [-0.3, 0.44, 0], [-0.1, 0.4, 0]], 0.02, '#5f8f8a')).of();
        m.box(1.5, 0.32, 0.4, 0.9, 0, -2.9, TEAK);
      },
      alive({ part, every }) {
        [LEAF, LIGHT_LEAF, LEAF, LIGHT_LEAF].forEach((colour, i) => {
          const herb = part([0.4 + i * 0.35, 0.3, -2.9], (m) => m.bush(0.21, 0, 0.15, 0, colour, 50));
          every((s) => herb.rotation.set(0.05 * Math.sin(s * 1.3 + i), 0, 0.07 * Math.sin(s * 1.6 + i * 1.7)));
        });
      },
      lights(m) {
        bulbs(m, terraceLights, 1.25);
      },
      things: {
        telescope: {
          at: [2.4, 0, 0.4],
          turn: -24,
          eyepiece: [[0, 1.42, 0.92], [0, 2.32, -0.72]],
          build(m) {
            // Tripod with a brace, a mount, and a tube that points at the sky
            for (let i = 0; i < 3; i++) m.at(0, 0, 0, 60 + i * 120, (l) => l.rod([0, 0, 0.52], [0, 1.45, 0.07], 0.032, TEAK, 0.045).of('metal').rod([0, 0.5, 0], [0, 0.52, 0.35], 0.012, GOLD).globe(0.035, 0, 0.02, 0.52, INK).of());
            m.of('metal').cylinder(0.11, 0.14, 0.14, 0, 1.42, 0, INK, 18).tube([[-0.13, 1.55, 0], [-0.17, 1.75, 0], [-0.13, 1.92, 0]], 0.03, INK).tube([[0.13, 1.55, 0], [0.17, 1.75, 0], [0.13, 1.92, 0]], 0.03, INK);
            m.of('gloss').rod([0, 1.5, 0.75], [0, 2.32, -0.72], 0.13, '#f3ecdb', 0.15, 28).of('metal').rod([0, 2.3, -0.68], [0, 2.44, -0.93], 0.175, GOLD, 0.18, 28).rod([0, 2.436, -0.925], [0, 2.442, -0.935], 0.15, '#24344a', 0.15, 28).rod([0, 1.53, 0.7], [0, 1.42, 0.9], 0.085, GOLD, 0.075, 20).rod([0, 1.42, 0.9], [0, 1.36, 1.0], 0.05, INK, 0.06, 18).rod([0, 1.86, 0.1], [0, 1.91, 0.02], 0.155, GOLD, 0.155, 28);
            m.rod([0.17, 1.95, 0.32], [0.17, 2.2, -0.14], 0.03, INK, 0.035, 14).rod([0.16, 1.72, 0.25], [0.24, 1.72, 0.25], 0.035, GOLD, 0.035, 14).of();
          },
        },
        tea: {
          at: [-0.7, 0.04, 0.5],
          build(m) {
            m.of('wood').turned([[0, 0.94], [0.84, 0.94], [0.87, 0.97], [0.86, 1.01], [0, 1.02]], 0, 0, 0, TEAK, 40).turned([[0.4, 0], [0.38, 0.05], [0.1, 0.12], [0.07, 0.3], [0.1, 0.5], [0.06, 0.7], [0.12, 0.9], [0.3, 0.94]], 0, 0, 0, DARK_TEAK, 24).of();
            chair(m, -1.45, 0, -0.05, GOLD, 74);
            chair(m, 1.45, 0, -0.1, GOLD, -68);
            // Lace cloth, teapot, cups, biscuits and a spoon
            m.of('fabric').cylinder(0.5, 0.5, 0.008, 0, 1.02, 0, '#f4ecd8', 36).of('gloss');
            m.turned([[0, 0], [0.12, 0], [0.2, 0.07], [0.215, 0.15], [0.17, 0.25], [0.1, 0.285], [0.1, 0.3], [0.03, 0.33], [0, 0.33]], 0, 1.03, -0.12, '#f4ecd8', 30).globe(0.032, 0, 1.38, -0.12, TEAL).tube([[0.18, 1.12, -0.12], [0.28, 1.16, -0.12], [0.31, 1.27, -0.12], [0.37, 1.32, -0.12]], 0.032, '#f4ecd8').tube([[-0.17, 1.24, -0.12], [-0.31, 1.27, -0.12], [-0.31, 1.12, -0.12], [-0.19, 1.1, -0.12]], 0.02, '#f4ecd8');
            for (let i = 0; i < 9; i++) m.globe(0.022, Math.cos(i * 0.698) * 0.208, 1.18, -0.12 + Math.sin(i * 0.698) * 0.208, TEAL);
            m.of();
            cup(m, -0.46, 1.025, 0.14, '#f4ecd8', TEAL, 1);
            cup(m, 0.46, 1.025, 0.12, '#f4ecd8', TEAL, -1);
            m.of('gloss').turned([[0, 0], [0.12, 0], [0.21, 0.03], [0.2, 0.035], [0.11, 0.01]], 0, 1.03, 0.42, PAPER, 28).of('stone');
            for (const [x, z, y] of [[-0.07, 0.4, 0], [0.06, 0.38, 0], [0.02, 0.48, 0], [0, 0.42, 0.028]] as const) m.cylinder(0.065, 0.065, 0.025, x, 1.045 + y, z, '#c98f4d', 16);
            m.of('metal').pillow(0.05, 0.012, 0.07, 0.28, 1.04, 0.32, STEEL, 0, 1).rod([0.28, 1.04, 0.32], [0.38, 1.04, 0.5], 0.007, STEEL).of();
          },
        },
      },
    },
  ],
};
