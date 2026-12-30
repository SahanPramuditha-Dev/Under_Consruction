import * as THREE from 'three';
import type { Sign } from './home';
import { person } from './airport';
import { LIGHT, type Massing, type Point, type Shade } from './massing';

/*
 * The Sentinel, number 57, and its helicopter. Both are Sahan's own designs from the Armageddon simulation,
 * rebuilt from the same measurements in fewer pieces, so that the city stays quick on a phone.
 * Inside this file one unit is a metre of the simulation, with the bow at +z and the water at y = 0.
 */

/** From the simulation's metres to the city. */
export const SHIP_SCALE = 0.33;
const HELICOPTER_SCALE = 0.42 * SHIP_SCALE;
const [STERN, BOW, HB] = [-44, 30, 4.6];
/** The simulation measures from a point nearer the bow; here the middle of the ship is at 0. */
const MIDDLE = 7;

const HULL = '#8d969d';
const HOUSE = '#a4adb3';
const EDGE = '#6d767d';
const DARK = '#343b42';
const BLACK = '#20252a';
const DECK = '#6b757c';
const RAIL = '#c3c9ce';
const BELOW = '#7c241c';
const BAND = '#b8382e';
const ORANGE = '#db5d24';
const WHITE = '#e9edef';
const YELLOW = '#e3bd3c';
const OLIVE = '#56664b';
const STEEL = '#767d7f';

const { clamp, lerp } = THREE.MathUtils;
const width = (t: number) => {
  if (t < 0.22) return 0.82 + 0.18 * Math.sin((t / 0.22) * (Math.PI / 2));
  return t < 0.69 ? 1 : Math.max(1 - ((t - 0.69) / 0.31) ** 1.7, 0) ** 0.62;
};
const deckOf = (t: number) => 2.6 + 1.6 * clamp(t, 0, 1) ** 3.2;
const keelOf = (t: number) => -2 * (1 - t ** 5) * (0.72 + 0.28 * Math.min(t / 0.15, 1));
const along = (z: number) => clamp((z - STERN) / (BOW - STERN), 0, 1);
export const deckAt = (z: number) => deckOf(along(z));
/** The right side of the hull at one height. */
function side(t: number, y: number): Point {
  const [deck, keel] = [deckOf(t), keelOf(t)];
  const s = clamp((deck - y) / Math.max(0.01, deck - keel), 0, 1) ** 1.25;
  return [Math.max(0.03, HB * width(t) * Math.sqrt(1 - s * s) * (1 + 0.14 * t ** 2.5 * (1 - s))), y, lerp(STERN, BOW, t) - 3.2 * t ** 7 * s ** 1.2];
}

function hull(m: Massing) {
  const steps = [0, 0.04, 0.1, 0.18, 0.3, 0.45, 0.6, 0.69, 0.75, 0.8, 0.85, 0.89, 0.925, 0.955, 0.978, 0.992, 1];
  const skin = (from: number, to: (t: number) => number, grow: number) =>
    steps.map((t) => {
      const right = [0, 0.3, 0.62, 1].map((k): Point => {
        const [x, y, z] = side(t, lerp(Math.max(from, keelOf(t) + 0.02), to(t), k));
        return [x + grow, y, z];
      });
      const left = right.map(([x, y, z]): Point => [-x, y, z]).reverse();
      // The corners are doubled, which keeps the edge of the deck sharp
      const near = ([x, y, z]: Point): Point => [x - Math.sign(x) * 0.012, y, z];
      return [...right, near(right[3]!), near(left[0]!), ...left, near(left[3]!), near(right[0]!)];
    }).reverse();
  m.loft(skin(0.12, deckOf, 0), HULL).loft(skin(-1.9, () => 0.16, 0.02), BELOW);
  m.loft(steps.map((t) => {
    const [x, y, z] = side(t, deckOf(t));
    return [[x * 0.985, y + 0.03, z], [-x * 0.985, y + 0.03, z], [-x * 0.98, y - 0.05, z], [x * 0.98, y - 0.05, z]] as Point[];
  }).reverse(), DECK);
}

function rails(m: Massing) {
  const post = (a: Point, b: Point | undefined) => {
    m.rod(a, [a[0], a[1] + 1, a[2]], 0.05, RAIL, 0.05, 4);
    if (b) for (const h of [0.5, 1]) m.rod([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.04, RAIL, 0.04, 3);
  };
  for (const s of [-1, 1]) {
    const points = Array.from({ length: 27 }, (_, i): Point => {
      const [x, , z] = side(lerp(0.006, 0.985, i / 26), 99);
      return [s * x * 0.97, deckAt(z), z];
    });
    points.forEach((p, i) => post(p, points[i + 1]));
  }
  const back = [-3.6, -1.8, 0, 1.8, 3.6].map((x): Point => [x, deckAt(STERN), STERN + 0.35]);
  back.forEach((p, i) => post(p, back[i + 1]));
}

/** Puts something flat on both sides of the hull; what is drawn towards +x points outwards. */
function onSides(m: Massing, z: number, y: number, put: (p: Massing, s: number) => void) {
  const [a, b] = [side(along(z - 0.5), y), side(along(z + 0.5), y)];
  const turn = THREE.MathUtils.radToDeg(Math.atan2(a[0] - b[0], b[2] - a[2]));
  for (const s of [-1, 1]) m.at((s * (a[0] + b[0])) / 2, y, (a[2] + b[2]) / 2, s > 0 ? -turn : 180 + turn, (p) => put(p, s));
}
/** A ladder against a wall that faces +z before it is turned. */
const rungs = (m: Massing, [x, y, z]: Point, high: number, turn: number, lean = 0) => m.at(x, y, z, turn, (p) => {
  for (const s of [-0.3, 0.3]) p.rod([s, 0, 0.12 + lean], [s, high, 0.12], 0.045, RAIL, 0.045, 4);
  const n = Math.round(high / (LIGHT ? 0.8 : 0.4));
  for (let i = 1; i < n; i++) p.box(0.6, 0.05, 0.09, 0, (high * i) / n, 0.12 + lean * (1 - i / n), RAIL);
});
/** A steel door with round corners, a frame and a wheel. */
const door = (m: Massing, x: number, y: number, z: number, turn: number) => m.at(x, y, z, turn, (p) => {
  p.box(1.02, 1.9, 0.07, 0, 0.1, 0.02, EDGE).box(0.82, 1.7, 0.09, 0, 0.2, 0.04, HOUSE).mesh(new THREE.TorusGeometry(0.17, 0.03, 5, 12), 0, 1.05, 0.13, DARK);
  if (!LIGHT) for (const [a, b] of [[-0.44, 0.45], [-0.44, 1.55], [0.44, 0.45], [0.44, 1.55]] as const) p.box(0.16, 0.06, 0.06, a, b, 0.08, DARK);
});
/** A railing along a line of points. */
function rail(m: Massing, points: Point[], every = 1.3) {
  points.slice(1).forEach((b, i) => {
    const a = points[i]!;
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / (LIGHT ? every * 2 : every)));
    for (let k = 0; k <= n; k++) m.rod([lerp(a[0], b[0], k / n), a[1], lerp(a[2], b[2], k / n)], [lerp(a[0], b[0], k / n), a[1] + 0.95, lerp(a[2], b[2], k / n)], 0.035, RAIL, 0.035, 4);
    for (const h of [0.5, 0.95]) m.rod([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.03, RAIL, 0.03, 3);
  });
}

/** Everything that makes the ship look lived in: marks on the hull, doors, ladders, rafts, launchers, masts with their wires. */
function fittings(p: Massing) {
  /* The hull: a black line at the water, seams between the plates, round windows, and marks for the draught */
  const steps = LIGHT ? 14 : 30;
  for (const s of [-1, 1]) for (const [y, r, shade] of [[0.32, 0.13, BLACK], [0.52, 0.04, WHITE]] as const) {
    const at = (i: number): Point => {
      const [x, h, z] = side(0.004 + 0.985 * (i / steps) ** 0.8, y);
      return [s * (x + 0.02), h, z];
    };
    for (let i = 0; i < steps; i++) p.rod(at(i), at(i + 1), r, shade, r, 5);
  }
  for (const s of [-1, 1]) {
    // A heavy edge where the deck meets the side
    const at = (i: number): Point => {
      const [x, y, z] = side(0.004 + (0.985 * i) / steps, 99);
      return [s * x, Math.min(y, deckAt(z)) - 0.04, z];
    };
    for (let i = 0; i < steps; i++) p.rod(at(i), at(i + 1), 0.085, EDGE, 0.085, 5);
  }
  if (!LIGHT) for (let z = -41; z < 24; z += 4.6) onSides(p, z, 1.5, (q) => q.box(0.03, 1.75, 0.05, 0.01, -0.85, 0, '#7f888f'));
  for (let i = 0; i < 17; i++) {
    const z = -36.5 + i * 2.75;
    if (z > 9.5) continue;
    onSides(p, z, 1.72, (q) => q.mesh(new THREE.TorusGeometry(0.21, 0.05, 6, 14).rotateY(Math.PI / 2), 0.04, 0, 0, EDGE).mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 14).rotateZ(Math.PI / 2), 0.03, 0, 0, 1, true));
  }
  for (const z of [-41.6, 25]) onSides(p, z, 0.75, (q) => {
    for (let i = 0; i < 6; i++) q.box(0.04, 0.09, i % 2 ? 0.2 : 0.4, 0.06, i * 0.27, 0, WHITE);
  });
  // Anchors in their pockets, and the chains from the capstan
  onSides(p, 25.8, 2.15, (q) => q.cylinder(0.42, 0.42, 0.12, 0, 0.5, 0, BLACK, 12).box(0.24, 1.3, 0.2, 0.22, -0.62, 0, BLACK).box(0.26, 0.24, 1.2, 0.26, -0.78, 0, BLACK).rod([0.28, -0.7, -0.55], [0.26, -0.2, -0.72], 0.13, BLACK, 0.05, 6).rod([0.28, -0.7, 0.55], [0.26, -0.2, 0.72], 0.13, BLACK, 0.05, 6));
  for (const s of [-1, 1]) {
    for (let i = 0; i < (LIGHT ? 6 : 13); i++) {
      const k = i / (LIGHT ? 6 : 13);
      p.mesh(new THREE.TorusGeometry(0.13, 0.045, 4, 7).scale(1, 1, 1.5).rotateX(i % 2 ? Math.PI / 2 : 0.2), s * lerp(0.6, 1.5, k), deckAt(26) + 0.1, 24.8 + k * 2.3, DARK);
    }
    p.cylinder(0.3, 0.34, 0.14, s * 1.55, deckAt(27.2), 27.2, EDGE, 10);
  }
  // A breakwater on the foredeck, bollards, vents and small hatches
  for (const s of [-1, 1]) {
    p.at(s * 1.45, deckAt(18.4), 18.4, s * 22, (q) => q.box(2.9, 0.75, 0.1, 0, 0, 0, HOUSE).box(0.08, 0.5, 0.5, 0.8, 0, -0.26, HOUSE).box(0.08, 0.5, 0.5, -0.8, 0, -0.26, HOUSE));
    for (const z of [27.8, 17.4, 11.7, -20.2, -31.6, -42.4]) {
      const x = s * (side(along(z), 99)[0] * 0.97 - 0.55);
      p.box(0.4, 0.07, 1.15, x, deckAt(z) + 0.02, z, DARK);
      for (const d of [-0.32, 0.32]) p.cylinder(0.13, 0.13, 0.46, x, deckAt(z) + 0.02, z + d, DARK, 8).cylinder(0.18, 0.18, 0.07, x, deckAt(z) + 0.44, z + d, DARK, 8);
    }
    for (const [x, z] of [[2.7, 12.2], [1.7, 25.2], [2.7, -27.6], [1.2, -32.6]] as const) p.cylinder(0.15, 0.17, 0.5, s * x, deckAt(z), z, HOUSE, 8).mesh(new THREE.SphereGeometry(0.32, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), s * x, deckAt(z) + 0.46, z, HOUSE);
  }
  for (const [x, z] of [[1.5, 19.8], [-1.5, 19.8], [1.6, -30.4], [-2.4, -31.2]] as const) p.box(1, 0.16, 1, x, deckAt(z), z, EDGE).mesh(new THREE.TorusGeometry(0.2, 0.04, 5, 12).rotateX(Math.PI / 2), x, deckAt(z) + 0.24, z, DARK);

  /* The bridge: doors, stairs, railings round each floor, and the wings with a searchlight and a signal lamp */
  for (const s of [-1, 1]) {
    door(p, s * 3.41, 2.58, -4.4, s * 90);
    door(p, s * 2.81, 5.08, -1.9, s * 90);
    door(p, s * 2.51, 7.28, 0.75, s * 90);
    rungs(p, [s * 2.4, 5.05, -5.75], 0.1, 180);
    rungs(p, [s * 1.9, 2.6, -5.75], 2.45, 180, 1.1);
    rungs(p, [s * 1.6, 5.1, -2.8], 2.15, 180, 0.9);
    rail(p, [[s * 2.9, 5.1, 5.8], [s * 3.3, 5.1, 5.6], [s * 3.3, 5.1, -5.6], [s * 2.5, 5.1, -5.6]]);
    rail(p, [[s * 2.7, 7.28, -0.2], [s * 2.7, 7.28, -2.6], [s * 0.6, 7.28, -2.6]]);
    rail(p, [[s * 2.6, 9.33, 0.4], [s * 2.6, 9.33, 5.3], [0, 9.33, 5.3]]);
    p.box(0.1, 0.55, 1.7, s * 4.55, 8.1, 3.3, EDGE).rod([s * 3.1, 7.2, 3.2], [s * 4.3, 7.9, 3.2], 0.07, EDGE, 0.07, 5);
    p.cylinder(0.1, 0.14, 0.75, s * 4, 8.1, 3.6, DARK, 8).mesh(lying(0.3, 0.36, 0.5, 14), s * 4, 9.05, 3.7, DARK).mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.04, 14).rotateX(Math.PI / 2), s * 4, 9.05, 3.97, 1, true);
    p.cylinder(0.08, 0.1, 0.6, s * 3.2, 8.1, 3.8, '#a98a4a', 8).ball(0.16, s * 3.2, 8.8, 3.8, '#a98a4a').box(0.25, 0.3, 0.5, s * 4.68, 8.2, 3, s > 0 ? '#e8352a' : '#2bd17a');
    // Lifebuoys and red hose boxes on the walls
    p.mesh(new THREE.TorusGeometry(0.34, 0.1, 6, 16).rotateY(Math.PI / 2), s * 3.47, 4, 6.2, ORANGE).box(0.14, 0.62, 0.55, s * 3.46, 3.1, -1.6, BAND).box(0.14, 0.62, 0.55, s * 2.36, 3.1, -15.4, BAND);
    // White canisters with rafts, in their racks
    for (const z of [-15.1, -16.5, -17.9]) p.mesh(lying(0.36, 0.36, 1.15, 14), s * 3.75, deckAt(z) + 0.62, z, WHITE).mesh(lying(0.375, 0.375, 0.07, 14), s * 3.75, deckAt(z) + 0.62, z, DARK).box(0.75, 0.24, 0.12, s * 3.75, deckAt(z), z - 0.35, DARK).box(0.75, 0.24, 0.12, s * 3.75, deckAt(z), z + 0.35, DARK);
    // Four tubes that point outwards, between the funnels and the stern house
    p.at(s * 2.55, deckAt(-20), -20.1, s * 62, (q) => {
      q.box(1.5, 0.3, 1.6, 0, 0, 0, EDGE);
      for (const x of [-0.36, 0.36]) for (const y of [0.55, 1.22]) q.mesh(lying(0.31, 0.31, 2.7, 14).rotateX(-0.2), x, y + 0.2, 0.1, HOUSE).mesh(lying(0.325, 0.325, 0.09, 14).rotateX(-0.2), x, y + 0.2 + 0.27, 1.42, DARK).mesh(lying(0.25, 0.25, 0.04, 14).rotateX(-0.2), x, y + 0.2 + 0.285, 1.48, BAND);
      q.box(1.45, 0.1, 0.12, 0, 0.98, 0.7, EDGE).box(1.45, 0.1, 0.12, 0, 0.85, -0.6, EDGE);
    });
    // The boats hang from bent arms, with a cover, seats and a rope along the side
    for (const dz of [-1.7, 1.7]) p.tube([[s * 2.8, deckAt(-9.6), dz - 9.6], [s * 2.9, deckAt(-9.6) + 2.2, dz - 9.6], [s * 3.55, deckAt(-9.6) + 2.5, dz - 9.6]], 0.09, RAIL, 9).rod([s * 3.55, deckAt(-9.6) + 2.5, dz - 9.6], [s * 3.6, deckAt(-9.6) + 1.5, dz - 9.6], 0.03, DARK, 0.03, 4);
    p.box(1.1, 0.16, 0.24, s * 3.65, deckAt(-9.6) + 1.48, -8.7, DARK).box(0.5, 0.4, 0.36, s * 3.65, deckAt(-9.6) + 1.1, -11.9, DARK);
  }
  door(p, 0, 2.58, 6.76, 0);
  rungs(p, [1.6, 2.55, -18.62], 2, 180);
  rail(p, [[-2.2, 4.72, -14.5], [2.2, 4.72, -14.5], [2.2, 4.72, -18.5], [-2.2, 4.72, -18.5], [-2.2, 4.72, -14.5]]);
  if (!LIGHT) for (let i = -2; i <= 2; i++) p.box(0.05, 0.05, 0.6, i * 0.85, 8.2, 5.45, DARK);
  p.box(0.5, 0.3, 0.6, 0, 9.35, 4.7, DARK).cylinder(0.24, 0.3, 0.9, 0, 9.35, 3.9, '#a98a4a', 10);

  /* The funnels: gratings, a walk round the top, steam pipes, a ladder and a badge */
  for (const z of [-8.3, -13]) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) p.box(0.08, 0.1, 1.5, s * 1.72, 3.9 + i * 0.26, z - 0.2, DARK);
      p.mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 20).rotateZ(Math.PI / 2), s * 1.63, 6.6, z - 0.4, '#26415c').mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 5).rotateZ(Math.PI / 2), s * 1.64, 6.6, z - 0.4, YELLOW);
      p.rod([s * 0.75, 2.6, z + 2.25], [s * 0.7, 10.9, z + 1.45], 0.11, HOUSE, 0.11, 7).rod([s * 0.7, 10.7, z + 1.45], [s * 0.7, 11, z + 1.42], 0.15, DARK, 0.15, 7);
      p.mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 14).scale(1, 1, 1.3).rotateX(-0.09), s * 0.62, 10.35, z - 0.7, BLACK);
    }
    p.mesh(new THREE.TorusGeometry(1, 0.05, 5, 28).scale(1.95, 2.75, 1).rotateX(Math.PI / 2 - 0.09), 0, 8.95, z - 0.6, RAIL).mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.07, 28).scale(1.72, 1, 2.45).rotateX(-0.09), 0, 8.1, z - 0.55, EDGE);
    if (!LIGHT) for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      p.rod([Math.cos(a) * 1.87, 8.12 - Math.sin(a) * 0.2, z - 0.55 + Math.sin(a) * 2.62], [Math.cos(a) * 1.93, 8.95 - Math.sin(a) * 0.2, z - 0.62 + Math.sin(a) * 2.72], 0.035, RAIL, 0.035, 4);
    }
  }

  /* The masts: crossed struts, a platform with a rail, wires, lamps and domes */
  const { y, z } = FOREMAST;
  if (!LIGHT) for (const s of [-1, 1]) p.rod([s * 1.45, y + 1.3, z + 1.15], [0, y + 3, z - 0.8], 0.06, HOUSE, 0.06, 5).rod([s * 1.45, y + 1.3, z + 1.15], [-s * 0.95, y + 2.7, z + 0.75], 0.06, HOUSE, 0.06, 5);
  p.mesh(new THREE.TorusGeometry(1.24, 0.04, 5, 20).rotateX(Math.PI / 2), 0, y + 6.15, z, RAIL);
  for (let i = 0; i < 8; i++) p.rod([Math.cos(i * 0.785) * 1.2, y + 5.45, z + Math.sin(i * 0.785) * 1.2], [Math.cos(i * 0.785) * 1.24, y + 6.15, z + Math.sin(i * 0.785) * 1.24], 0.03, RAIL, 0.03, 4);
  for (const s of [-1, 1]) {
    p.rod([s * 2.4, y + 7, z], [s * 2.2, 9.35, z - 0.9], 0.015, DARK, 0.015, 3).rod([s * 1.5, y + 7, z], [s * 1.6, 9.35, z - 0.9], 0.015, DARK, 0.015, 3).cylinder(0.07, 0.07, 0.5, s * 2.4, y + 7, z, WHITE, 6).ball(0.14, s * 1.2, y + 7.15, z, '#fff3cf');
    p.cylinder(0.16, 0.2, 0.4, s * 1.7, 9.8, 1, EDGE, 8).globe(0.48, s * 1.7, 10.5, 1, WHITE);
    p.rod([s * 2.35, 9.35, 0.4], [s * 2.6, 14.2, 0.1], 0.03, RAIL, 0.012, 4).rod([s * 2.1, 4.6, -18.3], [s * 2.5, 9.6, -18.8], 0.03, RAIL, 0.012, 4);
    p.rod([s * 1.7, 4.6, -15.2], [0, 9.4, -16.4], 0.08, HOUSE, 0.07, 5);
  }
  p.rod([0, y + 8.6, z - 0.1], [0, 13.2, -16.4], 0.02, DARK, 0.02, 3).box(0.8, 0.5, 0.35, 0, y + 6.1, z + 0.4, DARK);

  /* The flight deck: nets round it, lamps, tie-downs, a wind sock, and lines painted on the deck */
  const pad = deckAt(PAD) + 0.05;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const at = -41.6 + i * 2.7;
      const x = side(along(at), 99)[0] * 0.97;
      p.box(0.7, 0.05, 2.4, s * (x + 0.35), deckAt(at) - 0.02, at, DARK);
      if (!LIGHT) for (const d of [-1.1, -0.55, 0, 0.55, 1.1]) p.box(0.72, 0.03, 0.04, s * (x + 0.35), deckAt(at) + 0.03, at + d, RAIL);
    }
    p.box(0.12, 0.02, 12, s * 1.9, deckAt(-29) + 0.055, -29.6, YELLOW);
  }
  for (let i = 0; i < 12; i++) p.cylinder(0.08, 0.1, 0.07, Math.cos(i * 0.5236) * 3.75, pad, PAD + Math.sin(i * 0.5236) * 3.75, i % 3 ? '#fff3cf' : '#7fe0a0', 8);
  p.rod([3.7, pad, -33], [3.7, pad + 2, -33], 0.04, RAIL, 0.04, 4).mesh(new THREE.CylinderGeometry(0.12, 0.24, 1, 10).rotateZ(Math.PI / 2), 3.2, pad + 1.9, -33, ORANGE);
}

/** A deckhouse with rows of windows. `band` gives one long window, as on the bridge. */
function house(m: Massing, w: number, h: number, d: number, y: number, z: number, band = false) {
  m.box(w, h, d, 0, y, z, HOUSE).box(w + 0.2, 0.16, d + 0.2, 0, y + h - 0.02, z, EDGE);
  if (band) {
    m.window(w - 0.3, 0.8, 0, y + h * 0.46, z + d / 2).window(d - 0.4, 0.8, w / 2, y + h * 0.46, z, 'side').window(d - 0.4, 0.8, -w / 2, y + h * 0.46, z, 'side');
    for (let x = -w / 2 + 0.9; x < w / 2 - 0.3; x += 0.85) m.box(0.09, 0.84, 0.08, x, y + h * 0.45, z + d / 2 + 0.06, HOUSE);
    return;
  }
  const n = Math.round(d / 2.1);
  if (!LIGHT) {
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) m.box(0.06, 0.72, 1.3, (s * w) / 2, y + h * 0.46 - 0.08, z - d / 2 + (d * (i + 0.5)) / n, EDGE).box(0.16, 0.05, 1.4, s * (w / 2 + 0.06), y + h * 0.46 + 0.62, z - d / 2 + (d * (i + 0.5)) / n, EDGE);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) m.box(1.25, 0.72, 0.06, (i - 1) * (w / 3.2), y + h * 0.46 - 0.08, z + (s * d) / 2, EDGE);
  }
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) m.window(1.15, 0.56, s * (w / 2), y + h * 0.46, z - d / 2 + (d * (i + 0.5)) / n, 'side');
  for (let i = 0; i < 3; i++) m.window(1.1, 0.56, (i - 1) * (w / 3.2), y + h * 0.46, z + d / 2).window(1.1, 0.56, (i - 1) * (w / 3.2), y + h * 0.46, z - d / 2);
}

const lying = (r: number, end: number, h: number, sides = 10) => new THREE.CylinderGeometry(end, r, h, sides).rotateX(Math.PI / 2);

/** A gun house with its barrels at +z, turning on y = 0. */
function gunHouse(m: Massing, barrels: number, size: number, small = false) {
  m.scaled(size, (p) => {
    const shape = new THREE.Shape([[-1.5, 2], [1.5, 2], [1.85, 1.3], [1.85, -1.5], [1.15, -2.15], [-1.15, -2.15], [-1.85, -1.5], [-1.85, 1.3]].map(([x, z]) => new THREE.Vector2(x, z)));
    p.mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.2, bevelEnabled: !small, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 1 }).rotateX(-Math.PI / 2), 0, 0.12, 0, HOUSE).box(3.2, 1, 0.5, 0, 0.25, 2.05, EDGE);
    if (!small) p.box(0.9, 0.12, 0.9, 0.7, 1.4, -0.4, DARK).box(0.9, 0.12, 0.9, -0.7, 1.4, -0.4, DARK).rod([-1.9, 1.62, -1.5], [1.9, 1.62, -1.5], 0.16, EDGE, 0.16, 6).ball(0.24, 1.9, 1.62, -1.5, DARK).ball(0.24, -1.9, 1.62, -1.5, DARK);
    if (!small && !LIGHT) {
      // Hatches, a ladder, ventilators, rivets and canvas covers where the barrels leave the house
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) p.box(0.07, 0.05, 0.42, s * 1.95, 0.35 + i * 0.27, -0.6, RAIL);
        p.cylinder(0.12, 0.12, 0.2, s * 1.25, 1.42, 0.9, DARK, 8).mesh(new THREE.SphereGeometry(0.2, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), s * 1.25, 1.6, 0.9, HOUSE).box(0.05, 0.75, 0.6, s * 1.98, 0.4, 0.5, EDGE);
        p.rod([s * 1.7, 1.45, 1.6], [s * 1.7, 1.75, 1.6], 0.025, RAIL, 0.025, 4).rod([s * 1.7, 1.45, 0], [s * 1.7, 1.75, 0], 0.025, RAIL, 0.025, 4).rod([s * 1.7, 1.75, 1.6], [s * 1.7, 1.75, 0], 0.025, RAIL, 0.025, 4);
      }
      p.box(0.5, 0.22, 0.4, 0, 1.4, 1.3, EDGE).box(0.34, 0.12, 0.04, 0, 1.46, 1.51, '#7fc8dc').box(0.8, 0.95, 0.06, 0, 0.3, -2.3, EDGE);
    }
    if (!small) for (const x of [-1, 0, 1]) p.mesh(new THREE.SphereGeometry(0.42, 12, 8).scale(1, 1, 0.8), x, 0.82, 2.28, '#4c4a42').rod([x, 1.02, 4.55], [x, 1.05, 4.95], 0.225, EDGE, 0.215, 10);
    const xs = barrels === 3 ? [-1, 0, 1] : [-0.65, 0.65];
    // The barrels point up a little, as they do in port
    for (const x of xs) p.rod([x, 0.8, 2.1], [x, 1.35, 8.4], 0.2, EDGE, 0.14, small ? 6 : 10).rod([x, 0.8, 2.1], [x, 0.95, 3.8], 0.32, DARK, 0.32, small ? 6 : 10).rod([x, 1.31, 7.95], [x, 1.36, 8.5], 0.24, DARK, 0.24, small ? 6 : 10);
  });
}
const TURRETS = [[22, 0, 0], [14.5, 1.25, 0], [-23.5, 0.6, 180]] as const;

/** The three large gun houses, which turn. */
export const turret = (m: Massing) => m.scaled(SHIP_SCALE, (p) => gunHouse(p.of('paint'), 3, 0.95)).of();
export const turretsAt: { at: Point; turn: number }[] = TURRETS.map(([z, up, turn]) => ({ at: [0, (deckAt(z) + up + 0.95) * SHIP_SCALE, (z + MIDDLE) * SHIP_SCALE], turn }));

const FOREMAST = { y: 9.35, z: 2 };
const MAINMAST = { y: 4.55, z: -16.5 };
/** The two aerials that turn: where they are, and how wide. */
export const radarsAt: { at: Point; wide: number }[] = [
  { at: [0, (FOREMAST.y + 8.3) * SHIP_SCALE, (FOREMAST.z + MIDDLE) * SHIP_SCALE], wide: 3.4 },
  { at: [0, (MAINMAST.y + 8.9) * SHIP_SCALE, (MAINMAST.z + MIDDLE) * SHIP_SCALE], wide: 2.8 },
];
export const shipRadar = (m: Massing, wide: number) => m.scaled(SHIP_SCALE, (p) => p.of('paint').cylinder(0.2, 0.28, 0.5, 0, -0.25, 0, DARK, 8).box(wide, 0.6, 0.2, 0, 0.25, 0, WHITE).box(0.24, 0.7, 0.32, wide / 2, 0.2, 0, DARK)).of();
/** The tops of the two funnels, where smoke comes out. */
export const funnelsAt: Point[] = [-8.3, -13].map((z) => [0, 10.2 * SHIP_SCALE, (z - 0.7 + MIDDLE) * SHIP_SCALE]);
const PAD = -37.5;
/** Where the helicopter stands. */
export const padAt: Point = [0, (deckAt(PAD) + 0.05) * SHIP_SCALE, (PAD + MIDDLE) * SHIP_SCALE];

/** Everything of the ship that stands still. `dressed` hangs signal flags on it. */
export function sentinel(m: Massing, dressed = true) {
  m.scaled(SHIP_SCALE, (ship) => ship.at(0, 0, MIDDLE, 0, (p) => {
    p.of('paint');
    hull(p);
    rails(p);
    for (const [z, up] of TURRETS) p.cylinder(2.1, 2.4, up + 0.95, 0, deckAt(z), z, EDGE, 20);
    for (const [z, s] of [[6, 1], [1, 1], [-4, 1], [6, -1], [1, -1], [-4, -1]] as const) p.at(s * 3.85, deckAt(z) + 0.26, z, s * 90, (q) => gunHouse(q.cylinder(0.55, 0.6, 0.3, 0, -0.26, 0, EDGE, 10), 2, 0.26, true));

    // The bridge, floor by floor
    house(p, 6.8, 2.5, 12.5, 2.55, 0.5);
    house(p, 5.6, 2.2, 8.6, 5.05, 1.5);
    house(p, 5, 1.9, 5, 7.25, 2.8, true);
    p.box(9.2, 0.22, 1.7, 0, 7.89, 3.3, EDGE).box(9.2, 0.5, 0.1, 0, 8.1, 4.15, EDGE).box(5.5, 0.18, 5.5, 0, 9.16, 2.8, EDGE).box(1.4, 0.5, 1.4, -1.6, 9.35, 1, DARK).box(1.4, 0.5, 1.4, 1.6, 9.35, 1, DARK);
    for (const [x, z, h] of [[-2, -4.4, 0.6], [-1, -3.6, 0.4], [0.2, -4.2, 0.55], [2.2, -3.4, 0.5]] as const) p.box(0.7, h, 0.7, x, 5.05, z, DARK);

    // Two funnels that lean back, each with a red band
    for (const z of [-8.3, -13]) {
      const oval = (r0: number, r1: number, h: number, y: number, shade: Shade, wide = 1) => p.mesh(new THREE.CylinderGeometry(r0, r1, h, 22).scale(1.55 * wide, 1, 2.3 * wide).translate(0, y, 0).rotateX(-0.09), 0, 2.55, z, shade);
      oval(1, 1.12, 6.8, 3.4, HOUSE);
      oval(1.03, 1.03, 0.5, 5.5, BAND, 1.015);
      oval(1.02, 1, 0.9, 7, BLACK, 0.985);
    }

    // The foremast on its four legs, and the mast further back
    const { y, z } = FOREMAST;
    for (const [x, dz] of [[1.9, 1.5], [-1.9, 1.5], [0, -1.8]] as const) p.rod([x, y, z + dz], [0, y + 5.4, z], 0.12, HOUSE, 0.1, 6);
    p.rod([0, y, z], [0, y + 9.2, z], 0.2, HOUSE, 0.16, 8).cylinder(1.25, 1.25, 0.14, 0, y + 5.33, z, DARK, 18).rod([-2.5, y + 7, z], [2.5, y + 7, z], 0.08, HOUSE, 0.08, 5).ball(0.7, 0, y + 4.2, z + 0.2, WHITE).rod([0, y + 9.2, z], [0, y + 12.2, z], 0.06, RAIL, 0.04, 5);
    house(p, 4.6, 2, 4.2, 2.55, MAINMAST.z);
    p.rod([0, 4.55, -16.5], [0, 13.35, -16.5], 0.18, HOUSE, 0.14, 8).ball(0.9, 0, 10.35, -16.5, WHITE).rod([-2.2, 11.95, -16.5], [2.2, 11.95, -16.5], 0.08, HOUSE, 0.08, 5).rod([0, 13.4, -16.5], [0, 16, -16.5], 0.05, RAIL, 0.04, 5);

    // The hatches in the deck, the two small round guns, the anchors
    p.box(5.5, 0.16, 3, 0, deckAt(9.5) - 0.02, 9.5, EDGE);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) p.box(0.7, 0.07, 0.7, (i - 2.5) * 0.86, deckAt(9.5) + 0.13, 9.5 + (j - 1) * 0.86, DARK);
    for (const [x, up, dz] of [[1.9, 5.07, -4.1], [0, deckAt(26), 26]] as const) p.cylinder(0.6, 0.72, 0.5, x, up, dz, EDGE, 12).ball(0.52, x, up + 0.78, dz, WHITE).rod([x, up + 0.9, dz], [x, up + 1, dz + 1.05], 0.08, DARK, 0.07, 6);
    p.cylinder(0.5, 0.55, 0.7, 0, deckAt(24.6), 24.6, DARK, 12).cylinder(0.1, 0.12, 1.9, 0, deckAt(29.2), 29.2, RAIL, 6);
    for (const s of [-1, 1]) {
      const [x, , at] = side(0.93, 2.6);
      p.box(0.2, 0.9, 0.5, s * (x + 0.05), 2.2, at, BLACK);
      // Boats along the funnels
      p.pillow(1.6, 1, 4.5, s * 3.65, deckAt(-9.6) + 1, -9.6, ORANGE, 0, 0.8).box(0.9, 0.12, 3, s * 3.65, deckAt(-9.6) + 1.36, -9.6, WHITE);
      for (const dz of [-1.2, 1.2]) p.rod([s * 3.65, deckAt(-9.6), dz - 9.6], [s * 3.65, deckAt(-9.6) + 0.7, dz - 9.6], 0.07, DARK, 0.07, 5);
      p.cylinder(0.08, 0.08, 1.2, s * 3.4, deckAt(-32), -32, RAIL, 5).box(0.34, 0.24, 0.34, s * 3.4, deckAt(-32) + 1.15, -32, DARK);
    }

    // The flight deck, with its rings and an H
    const pad = deckAt(PAD) + 0.03;
    p.cylinder(3.5, 3.5, 0.04, 0, pad, PAD, BLACK, 36);
    for (const [r, wide, shade] of [[3.25, 0.2, YELLOW], [2.55, 0.12, WHITE]] as const) p.mesh(new THREE.RingGeometry(r - wide, r, 40).rotateX(-Math.PI / 2), 0, pad + 0.06, PAD, shade);
    for (const s of [-0.62, 0.62]) p.box(0.34, 0.02, 2, s, pad + 0.05, PAD, WHITE);
    p.box(1.2, 0.02, 0.34, 0, pad + 0.05, PAD, WHITE);

    fittings(p);

    if (!dressed) return;
    // Sailors in white along the rail, one on the wing of the bridge, and one who guides the helicopter
    p.scaled(1.95, (q) => {
      for (const [x, z, turn, wave] of [[-3.7, 9.2, -90, false], [-3.65, 11, -90, false], [-3.5, 12.8, -90, true], [3.75, -26.4, 90, false], [3.75, -28.2, 90, true]] as const) person(q, x / 1.95, deckAt(z) / 1.95, z / 1.95, turn, WHITE, WHITE, wave);
      person(q, -3.6 / 1.95, 8.12 / 1.95, 3 / 1.95, -60, WHITE, '#26384f');
      person(q, 2.6 / 1.95, deckAt(-32.4) / 1.95, -32.4 / 1.95, 200, ORANGE, '#2f4858', true);
    });
    p.of('paint');
    // Signal flags from the bow over both masts to the stern, as ships in harbour wear on a holiday
    const flags = ['#c23a2c', '#f2c744', '#2c5fa8', '#f4f0e4', '#2d8a5b', '#e67a35'];
    const line = (a: Point, b: Point, n: number, first: number) => {
      const on = (t: number): Point => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * 0.9, lerp(a[2], b[2], t)];
      for (let i = 0; i < 6; i++) p.rod(on(i / 6), on((i + 1) / 6), 0.035, RAIL, 0.035, 3);
      for (let i = 1; i < n; i++) {
        const [x, up, at] = on(i / n);
        p.of('fabric').box(0.06, 0.95, 0.8, x, up - 1, at, flags[(i + first) % flags.length]!).of('paint');
      }
    };
    line([0, deckAt(29.2) + 1.8, 29.2], [0, y + 11.8, z], 19, 0);
    line([0, y + 11.8, z], [0, 15.8, -16.5], 13, 2);
    line([0, 15.8, -16.5], [0, deckAt(STERN) + 3.6, STERN + 0.6], 19, 3);
    p.rod([0, deckAt(STERN), STERN + 0.6], [0, deckAt(STERN) + 3.8, STERN + 0.6], 0.07, RAIL, 0.05, 5);
  }));
  m.of();
}

const numberAt = (() => {
  const [z, y] = [13, 1.75];
  const [a, b] = [side(along(z - 1.6), y), side(along(z + 1.6), y)];
  return { x: (a[0] + b[0]) / 2 + 0.14, y, z, turn: 90 - THREE.MathUtils.radToDeg(Math.atan2(a[0] - b[0], 3.2)) };
})();
export const sentinelSigns: Sign[] = [
  ...[-1, 1].map((s): Sign => ({ text: '57', at: [s * numberAt.x * SHIP_SCALE, numberAt.y * SHIP_SCALE, (numberAt.z + MIDDLE) * SHIP_SCALE], size: [3.4 * SHIP_SCALE, 1.7 * SHIP_SCALE], colour: '#f6f7f7', turn: s * numberAt.turn })),
  { text: 'SENTINEL', at: [0, 1.6 * SHIP_SCALE, (STERN + MIDDLE - 0.08) * SHIP_SCALE], size: [5.4 * SHIP_SCALE, 1 * SHIP_SCALE], colour: '#f6f7f7', turn: 180 },
];

/** The helicopter, standing on its wheels at y = 0 with its nose at +z. */
export function sentinelHelicopter(m: Massing) {
  m.scaled(HELICOPTER_SCALE, (h) => h.at(0, 1.32, 0, 0, (p) => {
    const body = (w: number, tall: number, d: number, x: number, y: number, z: number, shade: Shade) => p.mesh(new THREE.SphereGeometry(1, 16, 12).scale(w, tall, d), x, y, z, shade);
    p.of('paint');
    body(1.05, 1.15, 3.6, 0, 0, 0.6, OLIVE);
    body(0.85, 0.8, 1.7, 0, -0.15, 3.9, OLIVE);
    p.of('gloss');
    body(0.72, 0.5, 1.1, 0, 0.62, 3.6, '#2b4c5e');
    body(0.82, 0.62, 1.25, 0, 1.08, 1.7, '#2b4c5e');
    p.of('paint').mesh(lying(0.22, 0.6, 7, 12), 0, 0.55, -6, OLIVE).tilted(0.16, 2.6, 1.7, 0, 1.6, -9.1, -0.45, OLIVE).box(3.4, 0.1, 0.75, 0, 0.25, -8.5, OLIVE);
    p.box(7.4, 0.16, 1.3, 0, 0.27, 0.8, OLIVE).cylinder(0.38, 0.5, 0.9, 0, 1.55, 0.1, STEEL, 12).cylinder(0.14, 0.14, 1.2, 0, 2.1, 0.1, STEEL, 8).ball(0.32, 0, -0.2, 5.15, STEEL);
    for (const s of [-1, 1]) {
      p.box(0.12, 0.95, 2.5, s * 0.98, -0.38, 2.6, DARK).mesh(lying(0.5, 0.5, 3.4, 14), s * 0.95, 1.3, -0.3, OLIVE).mesh(lying(0.42, 0.42, 0.1, 12), s * 0.95, 1.3, 1.45, DARK).mesh(lying(0.45, 0.3, 0.8, 12), s * 0.95, 1.25, -2.4, STEEL);
      p.rod([s * 0.8, -0.3, 1], [s * 1.35, -0.95, 1], 0.09, STEEL, 0.09, 6).mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14).rotateZ(Math.PI / 2), s * 1.4, -1, 1, DARK).rod([s * 0.35, 0.45, 4.6], [s * 0.35, 0.45, 5.7], 0.05, STEEL, 0.05, 5);
      p.mesh(lying(0.38, 0.38, 2.2, 14), s * 3.3, -0.4, 0.9, '#4a5240').mesh(lying(0.2, 0.38, 0.4, 14), s * 3.3, -0.4, -0.4, STEEL).box(0.8, 0.8, 2, s * 2, -0.75, 0.85, STEEL).box(0.15, 0.6, 0.9, s * 3.3, -0.2, 0.9, STEEL);
    }
    // Frames of the cockpit, doors with windows, a band and a badge on the tail, and what sticks out
    for (const x of [-0.42, 0, 0.42]) p.tube([[x, 0.42, 4.75], [x * 1.05, 0.98, 4.15], [x * 1.1, 1.18, 3.4]], 0.035, OLIVE, 8);
    p.mesh(new THREE.TorusGeometry(1, 0.035, 5, 22).scale(0.85, 0.65, 1), 0, 1.08, 1.55, OLIVE).mesh(new THREE.TorusGeometry(1.03, 0.03, 5, 24).scale(1, 1.1, 1), 0, 0, 0.2, '#465440').mesh(new THREE.TorusGeometry(0.98, 0.03, 5, 24).scale(1, 1.08, 1), 0, 0, -1, '#465440');
    p.mesh(lying(0.375, 0.41, 0.6, 14), 0, 0.55, -5.4, YELLOW).mesh(lying(0.33, 0.345, 0.2, 14), 0, 0.55, -6.2, WHITE).box(0.19, 0.5, 1.15, 0, 2.4, -9.65, YELLOW);
    for (const s of [-1, 1]) {
      p.box(0.05, 1.15, 1.3, s * 1.02, -0.52, 0.35, '#4b5941').box(0.07, 0.42, 0.44, s * 1.03, 0.05, 0.02, '#2b4c5e').box(0.07, 0.42, 0.44, s * 1.03, 0.05, 0.66, '#2b4c5e').box(0.07, 0.05, 2.9, s * 1.02, -0.6, 0.3, STEEL).box(0.06, 0.08, 0.26, s * 1.05, -0.2, 0.84, STEEL);
      p.mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 18).rotateZ(Math.PI / 2), s * 0.86, 0.12, -1.75, WHITE).mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 18).rotateZ(Math.PI / 2), s * 0.86, 0.12, -1.75, BAND);
      p.box(0.5, 0.08, 0.3, s * 1.3, -0.72, 1.6, STEEL).rod([s * 1.2, -0.35, 0.4], [s * 1.35, -0.95, 0.95], 0.06, STEEL, 0.06, 5).mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.27, 10).rotateZ(Math.PI / 2), s * 1.4, -1, 1, STEEL);
      for (let i = 0; i < 6; i++) p.mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 6).rotateX(Math.PI / 2), s * 3.3 + Math.cos(i * 1.047) * 0.22, -0.4 + Math.sin(i * 1.047) * 0.22, 2.02, BLACK);
      p.box(0.5, 0.1, 0.42, s * 1.95, 0.24, -8.5, OLIVE);
    }
    p.rod([0, 0.95, -3], [0, 1.6, -3.3], 0.03, STEEL, 0.015, 4).rod([0.3, -0.9, 2.6], [0.3, -1.25, 2.3], 0.03, STEEL, 0.02, 4).box(0.3, 0.16, 0.34, 0, -0.75, 4.2, DARK).mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 10), 0, -0.98, 3.4, '#fff3cf').rod([1, 1.25, 1.1], [1.55, 1.3, 1.1], 0.07, STEEL, 0.07, 6).mesh(lying(0.13, 0.13, 0.3, 8), 1.5, 1.28, 1.1, DARK);
    p.rod([0, -0.1, -8.2], [0, -0.95, -8.2], 0.06, STEEL, 0.06, 5).mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 10).rotateZ(Math.PI / 2), 0, -1.1, -8.2, DARK);
  }));
  m.of();
}
const up = (x: number, y: number, z: number): Point => [x * HELICOPTER_SCALE, (y + 1.32) * HELICOPTER_SCALE, z * HELICOPTER_SCALE];
export const rotorAt = up(0, 3.3, 0.1);
export const tailRotorAt = up(0.34, 1.1, -9.6);
/** Its lights: red to the left, green to the right, and a white one on the tail that flashes. */
export const lampsAt = { red: up(-3.75, 0.35, 0.8), green: up(3.75, 0.35, 0.8), flash: up(0, 3, -9.7) };
export const ROTOR = 8.8 * HELICOPTER_SCALE;

/** Five blades with red tips, and the round radar above them. */
export const rotor = (m: Massing) => m.scaled(HELICOPTER_SCALE, (h) => {
  h.of('paint').cylinder(0.26, 0.26, 0.34, 0, -0.17, 0, DARK, 10).mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.5, 0.34, 0.5), 0, 0.65, 0, '#3a403c').cylinder(0.1, 0.1, 0.5, 0, 0.1, 0, STEEL, 6);
  for (let i = 0; i < 5; i++) h.at(0, 0, 0, i * 72, (p) => p.box(0.9, 0.16, 0.24, 0.55, -0.08, 0, STEEL).rod([0.6, -0.35, 0.3], [0.8, -0.02, 0.28], 0.035, STEEL, 0.035, 4).box(7.8, 0.08, 0.6, 4.3, -0.04, 0, BLACK).box(0.5, 0.09, 0.62, 8.4, -0.045, 0, BAND));
}).of();
export const tailRotor = (m: Massing) => m.scaled(HELICOPTER_SCALE, (h) => {
  h.of('paint').mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 8).rotateZ(Math.PI / 2), 0, 0, 0, DARK);
  for (const a of [0.6, 2.54, 3.74, 5.68]) h.rod([0.1, 0, 0], [0.1, Math.cos(a) * 1.5, Math.sin(a) * 1.5], 0.13, BLACK, 0.09, 4);
}).of();
