import * as THREE from 'three';
import { person } from '../airport';
import { DARK_TEAK, homeFinish, INK, LEAF, LIGHT_LEAF, PAPER, STEEL, TEAK } from '../furniture';
import type { Massing } from '../massing';
import type { Finish } from '../surfaces';

/** The court runs left to right. Visitors shoot at the hoop on the right, with the clock tower behind it. Everything is measured from the centre spot. */
export const FLOOR = 0.14;
export const SLAB = { w: 17.4, d: 10.4 } as const;
export const COURT = { w: 14.6, d: 8.6 } as const;
/** The middle of the ring, for a hoop on the right. */
export const RIM = { x: 6.1, y: FLOOR + 3.05, r: 0.26 } as const;
export const BOARD = { x: RIM.x + 0.42, w: 1.8, h: 1.06, low: RIM.y - 0.16, thick: 0.05 } as const;
export const ARC = 4.85;
/** Around the arc from one corner to the other: where a shooting guard shoots from. */
export const SPOTS = [[5.55, 3.95], [2.55, 3.55], [1.05, 0], [2.55, -3.55], [5.55, -3.95]] as const;
export const MAROON = '#7a2233';
export const SUN = '#e0a548';
/** Lamps for the evening, one in each corner. */
export const POLES = [[-9.45, -4.95], [9.45, -4.95], [-9.45, 4.95], [9.45, 4.95]] as const;
export const POLE_TOP = 7.6;
export const SCORE = { x: 2.5, y: 4.35, z: -8.75, w: 3.3, h: 1.8, turn: 7 } as const;
export const COURT_VIEW = { from: [0.36, 0.6, 1], target: [0.5, 1.75, -0.9], size: [23, 16.4] } as const;

const CONCRETE = '#b9b5a8';
const FRAME = '#23313a';
export const courtFinish: Finish = { ...homeFinish, colours: { ...homeFinish.colours, [CONCRETE]: 'stone', [FRAME]: 'metal' } };

/** A post behind the line, with an arm that carries the board over the court. */
function stand(m: Massing) {
  m.at(0, 0, 0, 0, (p) => {
    const [post, back] = [7.75, BOARD.x + 0.08];
    p.box(0.9, 0.34, 1.1, post + 0.1, FLOOR, 0, FRAME);
    p.of('fabric').box(0.34, 1.75, 0.42, post, FLOOR + 0.34, 0, MAROON).of('metal');
    p.box(0.2, 3.1, 0.2, post, FLOOR + 0.2, 0, FRAME);
    for (const z of [-0.09, 0.09]) p.rod([post, FLOOR + 3.2, z], [back, BOARD.low + 0.62, z * 3], 0.03, FRAME).rod([post, FLOOR + 2.55, z], [back, BOARD.low + 0.2, z * 2], 0.028, FRAME);
    // The edge of the board, its frame at the back, and a pad along the bottom
    const { x, w, h, low } = BOARD;
    for (const s of [-1, 1]) p.box(0.07, h, 0.05, x + 0.03, low, s * (w / 2), PAPER);
    p.box(0.07, 0.05, w + 0.05, x + 0.03, low + h, 0, PAPER).of('fabric').box(0.1, 0.08, w + 0.06, x + 0.03, low - 0.06, 0, MAROON).of('metal');
    p.box(0.03, 0.035, w * 0.98, x + 0.07, low + 0.2, 0, STEEL).box(0.03, 0.035, w * 0.98, x + 0.07, low + 0.62, 0, STEEL);
    // The ring is held by a plate
    for (const z of [-0.3, 0.3]) p.box(0.03, 0.46, 0.035, x + 0.07, low + 0.18, z, STEEL);
    p.box(0.13, 0.12, 0.2, x - 0.07, RIM.y - 0.1, 0, '#e2572b').of();
  });
}

export function courtOutside(m: Massing) {
  m.box(SLAB.w + 0.5, FLOOR - 0.02, SLAB.d + 0.5, 0, 0, 0, CONCRETE);
  stand(m);
  m.at(0, 0, 0, 180, stand);

  // Three steps to sit on, with wooden seats
  for (let i = 0; i < 3; i++) {
    const [z, y] = [-6.15 - i * 0.85, 0.42 + i * 0.42];
    m.box(11.6, y, 0.85, -0.6, 0, z, CONCRETE);
    for (const s of [-0.13, 0.13]) m.box(11.4, 0.05, 0.22, -0.6, y, z + 0.06 + s, i === 1 ? TEAK : DARK_TEAK);
  }
  for (const x of [-6.55, 5.35]) m.box(0.22, 1.5, 2.65, x, 0, -6.98, MAROON);

  for (const [x, z] of POLES) {
    const s = Math.sign(z);
    m.box(0.5, 0.3, 0.5, x, 0, z, CONCRETE).of('metal').rod([x, 0.2, z], [x, POLE_TOP, z], 0.09, FRAME, 0.06, 12);
    m.box(1.5, 0.08, 0.1, x, POLE_TOP - 0.02, z, FRAME).of();
    for (const k of [-0.42, 0.42]) m.of('metal').tilted(0.66, 0.42, 0.16, x + k, POLE_TOP + 0.24, z, s * -0.5, FRAME).of().window(0.56, 0.32, x + k, POLE_TOP + 0.03, z - s * 0.09);
  }

  // The scoreboard hangs between two posts
  m.at(SCORE.x, 0, SCORE.z, SCORE.turn, (p) => {
    p.of('metal');
    for (const s of [-1, 1]) p.box(0.1, SCORE.y + SCORE.h / 2, 0.1, s * (SCORE.w / 2 - 0.2), 0, -0.12, FRAME);
    p.of().box(SCORE.w + 0.16, SCORE.h + 0.16, 0.12, 0, SCORE.y - SCORE.h / 2 - 0.08, -0.07, MAROON);
  });

  // The fence at the far end: its posts and rails. The wire is drawn by court.ts
  m.of('metal');
  for (let i = 0; i < 6; i++) m.rod([-9, 0, -4.6 + i * 1.84], [-9, 2.9, -4.6 + i * 1.84], 0.045, FRAME, 0.045, 8);
  for (const y of [0.25, 2.88]) m.rod([-9, y, -4.6], [-9, y, 4.6], 0.03, FRAME, 0.03, 8);
  m.of();

  // A bench with a kit bag, a towel and water, and a rack of balls (the balls come with court.ts)
  m.at(-5.9, FLOOR, 4.75, 180, (p) => {
    for (const s of [-0.8, 0.8]) p.box(0.09, 0.42, 0.4, s, 0, 0, FRAME);
    for (const z of [-0.14, 0.06, 0.26]) p.box(2, 0.05, 0.16, 0, 0.42, z - 0.06, TEAK);
    p.soft(0.72, 0.34, 0.36, -0.45, 0.47, 0, MAROON, 0.45).box(0.74, 0.03, 0.05, -0.45, 0.66, 0.1, SUN).tube([[-0.62, 0.74, 0], [-0.45, 0.96, 0], [-0.28, 0.74, 0]], 0.018, INK, 8);
    p.of('fabric').box(0.5, 0.025, 0.42, 0.45, 0.47, 0.02, PAPER).box(0.5, 0.26, 0.02, 0.45, 0.22, 0.24, PAPER).box(0.5, 0.035, 0.024, 0.45, 0.27, 0.245, MAROON);
    p.of('gloss').cylinder(0.045, 0.05, 0.24, 0.86, 0.47, 0, '#5bb6d6', 14).cylinder(0.025, 0.025, 0.05, 0.86, 0.71, 0, PAPER, 10).of();
  });
  rack(m);

  // Green round the edges, clear of everyone's view
  for (const [x, z, r] of [[-7.3, -6.6, 0.62], [-7.5, -7.7, 0.8], [6.4, -7.4, 0.7], [7.3, -6.9, 0.5], [9.4, 1.9, 0.42], [9.5, 2.8, 0.5]] as const) m.bush(r, x, r * 0.7, z, r > 0.6 ? LEAF : LIGHT_LEAF, 90, r < 0.55 ? '#e8743b' : undefined);
}

export const RACK = { x: -3.4, z: 4.85 } as const;
function rack(m: Massing) {
  m.at(RACK.x, FLOOR, RACK.z, 0, (p) => {
    p.of('metal');
    for (const s of [-0.78, 0.78]) {
      p.rod([s, 0, -0.16], [s, 1.12, -0.16], 0.022, STEEL).rod([s, 0, 0.16], [s, 1.12, 0.16], 0.022, STEEL);
      for (const y of [0.36, 0.86]) p.rod([s, y, -0.16], [s, y, 0.16], 0.018, STEEL);
    }
    for (const y of [0.36, 0.86]) for (const z of [-0.1, 0.1]) p.rod([-0.78, y, z], [0.78, y, z], 0.018, STEEL);
    p.of();
  });
}

/** The city's people are small. On the court they are as tall as real players, next to a hoop of the real height. */
export const TALL = 1.9;
/** Someone who watches, standing beside the court. */
export const watcher = (m: Massing, top: string, legs: string) => m.scaled(TALL, (p) => person(p, 0, 0, 0, 0, top, legs));

export const SKIN = '#8a5a3c';
/** A player in a vest and wide shorts. The arms are a part of their own, because they move. */
export function player(m: Massing) {
  for (const s of [-1, 1]) {
    m.of('paint').rod([s * 0.13, 0.12, 0], [s * 0.115, 0.5, 0.01], 0.05, SKIN, 0.062, 10).rod([s * 0.115, 0.48, 0.01], [s * 0.1, 0.8, 0], 0.066, SKIN, 0.08, 10);
    m.of('fabric').rod([s * 0.115, 0.5, 0.01], [s * 0.09, 0.92, 0], 0.115, MAROON, 0.1, 12).rod([s * 0.13, 0.06, 0], [s * 0.128, 0.2, 0], 0.054, PAPER, 0.056, 10);
    m.of('paint').soft(0.12, 0.1, 0.27, s * 0.13, 0, 0.05, PAPER, 0.4).box(0.122, 0.025, 0.272, s * 0.13, 0, 0.05, SUN);
  }
  m.of('fabric').turned([[0, 0.86], [0.17, 0.87], [0.19, 1], [0.2, 1.2], [0.185, 1.34], [0.09, 1.42], [0, 1.42]], 0, 0, 0, MAROON, 18);
  m.turned([[0.172, 0.93], [0.192, 0.935], [0.196, 0.97], [0.18, 0.97]], 0, 0, 0, SUN, 18);
  m.of('paint').cylinder(0.055, 0.06, 0.12, 0, 1.38, 0, SKIN, 12).globe(0.13, 0, 1.6, 0.01, SKIN).mesh(new THREE.SphereGeometry(0.138, 20, 12, 0, Math.PI * 2, 0, 1.4), 0, 1.612, -0.018, '#1d1512').of();
}
export function arms(m: Massing) {
  m.of('paint');
  for (const s of [-1, 1]) m.rod([s * 0.21, 0, 0], [s * 0.24, -0.03, 0.27], 0.05, SKIN, 0.043, 10).rod([s * 0.24, -0.03, 0.27], [s * 0.12, 0.05, 0.5], 0.043, SKIN, 0.034, 10).globe(0.052, s * 0.21, 0, 0, SKIN).globe(0.045, s * 0.115, 0.055, 0.52, SKIN);
  m.of();
}
