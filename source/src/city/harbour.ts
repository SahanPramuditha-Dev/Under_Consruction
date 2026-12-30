import * as THREE from 'three';
import { person } from './airport';
import { clayPot, DARK_TEAK, INK, PAPER, palm, RED, STEEL, TEAK, TEAL, TILE, WHITE } from './furniture';
import type { Sign } from './home';
import { LIGHT, type Massing, type Point, type Shade } from './massing';
import type { Finish } from './surfaces';

/*
 * The harbour. It has a space of its own: x runs along the quay, z points out to sea, and y = 0 is the top of the quay.
 * On the map it is turned to face west, so +x is towards the viewer. What moves is in port.ts.
 */

/** How far the water lies below the quay. */
export const SEA = -1.82;
/** The wooden pier, and where the submarine and the destroyer lie beside it. */
export const PIER = { x: -15, wide: 2.6, to: 27 } as const;
export const SUB = { x: -11.9, z: 15 } as const;
export const DESTROYER = { x: -18.9, z: 16.5 } as const;
/** Where the cargo ship ties up, and the cranes that unload it. */
export const BERTH = { x: 8, z: 2.7 } as const;
export const CRANES = [2, 12.4] as const;
/** The lights at the two ends of the breakwaters: red to one side, green to the other. */
export const LIGHTS = [[-5, 45.4], [43, 25]] as const;
/** The corner of the map it takes up, in the city: nothing grows there. */
export const harbourGround = (x: number, z: number) => x > -66 && x < -48 && z > 17.5 && z < 66;

const CONCRETE = '#b7b0a2';
const KERB = '#d6cfbf';
const DARK_STONE = '#8b8578';
const ROCK = '#7f7b74';
const ROCK_2 = '#969187';
const YELLOW = '#e6b238';
const ORANGE = '#dc6a2c';
const TYRE = '#24272c';
const CREAM = '#f2e6cf';
const DECK = '#a87547';
const GREY = '#c9ced0';
const DARK_GREY = '#7d868c';
const HULL_RED = '#9a3529';
const HULL_BLUE = '#24425e';
const IRON = '#3a4148';
const GREEN = '#2da85c';
const BOXES = ['#b8433a', '#246f78', '#d9a441', '#3b5f8a', '#cfc8b8', '#5b8f54', '#dc6a2c', '#6d5a86'] as const;

export const harbourFinish: Finish = {
  bevel: 0.03,
  plain: 0.3,
  colours: {
    [CONCRETE]: 'stone', [KERB]: 'stone', [DARK_STONE]: 'stone', [ROCK]: 'stone', [ROCK_2]: 'stone', [TYRE]: 'stone',
    [CREAM]: 'plaster', [WHITE]: 'plaster', [TILE]: 'tiles', [DECK]: 'wood', [TEAK]: 'wood', [DARK_TEAK]: 'wood',
    [IRON]: 'metal', [STEEL]: 'metal',
  },
};

/** The outline of a ship at one point of its length: how wide it is and how high its deck lies. */
interface Hull {
  length: number;
  beam: number;
  /** Height of the deck over the water, from the stern (0) to the bow (1). */
  deck: (t: number) => number;
  /** How wide the stern is, next to the middle. */
  stern?: number;
  /** Where the bow starts to narrow, and how far it leans forward. */
  bow?: number;
  rake?: number;
  side: Shade;
  band?: Shade;
  top: Shade;
}

/** A ship's hull with its bow at +z and the water at y = 0. Gives back half its width at any point, for the railings. */
export function hull(m: Massing, { length, beam, deck, stern = 0.72, bow = 0.62, rake = 1.6, side, band = HULL_RED, top }: Hull) {
  const { smoothstep } = THREE.MathUtils;
  const half = (t: number) => {
    const back = stern + (1 - stern) * smoothstep(t, 0, 0.22);
    const front = t > bow ? Math.max(0.012, (1 - ((t - bow) / (1 - bow)) ** 2.1) ** 0.86) : 1;
    return (beam / 2) * back * front;
  };
  const along = (t: number, y: number) => -length / 2 + length * t + rake * smoothstep(t, 0.72, 1) * (y / deck(1));
  const steps = [0, 0.03, 0.09, 0.18, 0.3, 0.44, 0.56, 0.64, 0.72, 0.79, 0.85, 0.9, 0.94, 0.97, 0.99, 1];
  /** Cross-sections between two heights, from the bow to the stern; the sides come in towards the water, most at the bow. */
  const skin = (from: (t: number) => number, to: (t: number) => number, grow = 0) =>
    steps.map((t) => {
      const w = half(t) + grow;
      const lean = 0.08 + 0.42 * smoothstep(t, 0.6, 1);
      const at = (y: number): Point => [w * (1 - lean * (1 - Math.max(-0.6, y / deck(t)))), y, along(t, y)];
      const right = [0, 0.33, 0.66, 1].map((k) => at(THREE.MathUtils.lerp(from(t), to(t), k)));
      const left = right.map(([x, y, z]): Point => [-x, y, z]).reverse();
      // Both ends of a side are doubled, which keeps the edge of the deck sharp
      const [a, b, c, d] = [right[3]!, left[0]!, left[3]!, right[0]!];
      return [...right, [a[0] - 0.004, a[1], a[2]] as Point, [b[0] + 0.004, b[1], b[2]] as Point, ...left, [c[0] + 0.004, c[1], c[2]] as Point, [d[0] - 0.004, d[1], d[2]] as Point];
    }).reverse();
  m.of('paint').loft(skin(() => 0.16, deck), side).loft(skin(() => -0.7, () => 0.18, 0.012), band).of();
  // The deck lies a little lower than the edge
  m.of('paint').loft(steps.map((t) => {
    const [w, y, z] = [Math.max(0.01, half(t) - 0.09), deck(t) + 0.012, along(t, deck(t)) - 0.05];
    return [[w, y, z], [-w, y, z], [-w, y - 0.03, z], [w, y - 0.03, z]] as Point[];
  }).reverse(), top).of();
  /** The right side of the hull at a height over the water. */
  const edge = (t: number, y: number): Point => {
    const lean = 0.08 + 0.42 * smoothstep(t, 0.6, 1);
    return [half(t) * (1 - lean * (1 - Math.max(-0.6, y / deck(t)))), y, along(t, y)];
  };
  return { half, along, deck, edge };
}
type Hulled = ReturnType<typeof hull>;

/** A painted line or a rubbing strake along both sides of a ship. The height can follow the deck. */
function strake(m: Massing, h: Hulled, high: (t: number) => number, r: number, shade: Shade, from = 0.004, to = 0.985, n = LIGHT ? 12 : 22) {
  for (const s of [-1, 1]) {
    const at = (i: number): Point => {
      const t = from + (to - from) * (1 - (1 - i / n) ** 1.5);
      const [x, y, z] = h.edge(t, high(t));
      return [s * (x + r * 0.3), y, z];
    };
    for (let i = 0; i < n; i++) m.rod(at(i), at(i + 1), r, shade, r, 5);
  }
}
/** Puts something flat on both sides of a ship; what is drawn towards +x points outwards. */
function onSides(h: Hulled, t: number, y: number, put: (at: Point, turn: number, s: number) => void) {
  const [a, b] = [h.edge(t - 0.01, y), h.edge(t + 0.01, y)];
  const turn = THREE.MathUtils.radToDeg(Math.atan2(a[0] - b[0], b[2] - a[2]));
  for (const s of [-1, 1]) put([(s * (a[0] + b[0])) / 2, y, (a[2] + b[2]) / 2], s > 0 ? -turn : 180 + turn, s);
}
/** A pair of short posts for the ropes. */
const bitts = (m: Massing, x: number, y: number, z: number, size = 1) => {
  for (const d of [-0.11, 0.11]) m.cylinder(0.05 * size, 0.05 * size, 0.2 * size, x, y, z + d * size, IRON, 8).cylinder(0.065 * size, 0.065 * size, 0.03 * size, x, y + 0.18 * size, z + d * size, IRON, 8);
  m.box(0.16 * size, 0.03 * size, 0.42 * size, x, y, z, IRON);
};
const lifebuoy = (m: Massing, x: number, y: number, z: number, turn: number, r = 0.13) =>
  m.at(x, y, z, turn, (p) => {
    p.mesh(new THREE.TorusGeometry(r, r * 0.3, 7, 18), 0, 0, 0, ORANGE);
    for (let i = 0; i < 4; i++) p.mesh(new THREE.TorusGeometry(r, r * 0.33, 6, 3, 0.36).rotateZ(i * (Math.PI / 2) + 0.6), 0, 0, 0, WHITE);
  });
/** Stairs or a ladder: two sides and rungs. */
const ladder = (m: Massing, [x, y, z]: Point, h: number, turn: number, shade: Shade = GREY, wide = 0.2, lean = 0) =>
  m.at(x, y, z, turn, (p) => {
    for (const s of [-1, 1]) p.rod([(s * wide) / 2, 0, lean], [(s * wide) / 2, h, 0], 0.012, shade, 0.012, 4);
    const n = Math.max(2, Math.round(h / (LIGHT ? 0.28 : 0.13)));
    for (let i = 1; i < n; i++) p.box(wide, 0.014, 0.03, 0, (h * i) / n, lean * (1 - i / n), shade);
  });
const coil = (m: Massing, x: number, y: number, z: number, r: number, shade: Shade = '#c9a869') => {
  for (let i = 0; i < 3; i++) m.mesh(new THREE.TorusGeometry(r * (1 - i * 0.12), r * 0.16, 5, 14).rotateX(Math.PI / 2), x, y + r * 0.16 + i * r * 0.26, z, shade);
};

/** A railing along both sides of a ship. */
function railing(m: Massing, h: Hulled, from: number, to: number, shade: Shade, n = 14, high = 0.34) {
  for (const s of [-1, 1]) {
    const points = Array.from({ length: n + 1 }, (_, i): Point => {
      const t = from + ((to - from) * i) / n;
      return [s * (h.half(t) - 0.05), h.deck(t), h.along(t, h.deck(t))];
    });
    points.forEach(([x, y, z], i) => {
      m.rod([x, y, z], [x, y + high, z], 0.012, shade, 0.012, 4);
      const next = points[i + 1];
      if (next) for (const k of [0.5, 1]) m.rod([x, y + high * k, z], [next[0], next[1] + high * k, next[2]], 0.011, shade, 0.011, 4);
    });
  }
}

/** A container, 2.5 long. */
const box = (m: Massing, x: number, y: number, z: number, shade: Shade, turn = 0) =>
  m.at(x, y, z, turn, (p) => {
    p.of('paint').box(2.44, 0.98, 0.98, 0, 0, 0, shade);
    // Ribs down its long sides, and the bars of its doors
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) p.box(0.1, 0.84, 0.03, -1.02 + i * 0.34, 0.07, s * 0.5, shade);
    for (const s of LIGHT ? [-0.22, 0.22] : [-0.36, -0.14, 0.14, 0.36]) p.box(0.03, 0.86, 0.03, 1.235, 0.06, s, PAPER);
    if (!LIGHT) {
      // The frame with its corner blocks, the gap between the doors, and a plate with its number
      for (const x of [-1.18, 1.18]) for (const z of [-0.46, 0.46]) p.box(0.09, 0.99, 0.09, x, 0, z, shade).box(0.12, 0.07, 0.11, x, 0, z, DARK_GREY).box(0.12, 0.07, 0.11, x, 0.925, z, DARK_GREY);
      p.box(0.012, 0.86, 0.018, 1.222, 0.06, 0, IRON).box(0.012, 0.13, 0.26, 1.226, 0.72, 0.25, PAPER).box(0.5, 0.17, 0.012, 0.78, 0.68, 0.518, PAPER).box(0.5, 0.17, 0.012, -0.78, 0.68, -0.518, PAPER);
    }
    p.of();
  });

/** The cargo ship that comes and goes. */
export function cargoShip(m: Massing) {
  const deck = (t: number) => 1.35 + 0.55 * Math.max(0, (t - 0.75) / 0.25) ** 1.6 + 0.12 * Math.max(0, 1 - t * 6);
  const h = hull(m, { length: 25, beam: 4.3, deck, stern: 0.86, bow: 0.74, rake: 1.2, side: HULL_BLUE, top: '#7a5548' });
  railing(m, h, 0.8, 0.985, PAPER, 8);
  railing(m, h, 0.012, 0.79, PAPER, LIGHT ? 14 : 26, 0.28);
  m.of('paint');
  cargoDetails(m, h);
  for (let i = 0; i < 6; i++) m.box(3.9, 0.1, 0.12, 0, 1.36, -5.6 + i * 2.6 - 0.12, '#5e3f36');
  // Rows of containers, higher in the middle
  const rows = [1, 2, 2, 2, 1];
  rows.forEach((tall, i) => {
    const z = -4.4 + i * 2.6;
    for (let x = 0; x < 3; x++) for (let y = 0; y < tall; y++) box(m, -1.18 + x * 1.18, 1.46 + y, z, BOXES[(i * 5 + x * 3 + y * 7) % BOXES.length]!, 90);
  });
  // The bridge stands at the stern
  bridgeHouse(m);
  m.of();
}

/** What makes the cargo ship look at work: her marks, anchors, winches, pipes, and the lashings of the containers. */
function cargoDetails(m: Massing, h: Hulled) {
  strake(m, h, () => 0.24, 0.028, '#e9e4d4');
  strake(m, h, (t) => h.deck(t) - 0.03, 0.04, HULL_BLUE);
  strake(m, h, (t) => h.deck(t) - 0.34, 0.018, '#31536f', 0.02, 0.96);
  // Plates of the hull, cabins with round windows at the stern, marks for the draught, and the circle of the load line
  if (!LIGHT) for (let i = 1; i < 14; i++) onSides(h, i / 15, 0.7, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => p.box(0.012, 0.82, 0.014, 0.002, -0.4, 0, '#1d364e')));
  for (let i = 0; i < 6; i++) onSides(h, 0.075 + i * 0.03, 0.98, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => p.mesh(new THREE.TorusGeometry(0.085, 0.02, 6, 14).rotateY(Math.PI / 2), 0.02, 0, 0, STEEL).mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 14).rotateZ(Math.PI / 2), 0.015, 0, 0, 1, true)));
  for (const t of [0.03, 0.5, 0.93]) onSides(h, t, 0.32, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => {
    for (let i = 0; i < 5; i++) p.box(0.02, 0.03, i % 2 ? 0.08 : 0.15, 0.03 + (t > 0.9 ? i * 0.02 : 0), i * 0.09, 0, PAPER);
  }));
  onSides(h, 0.555, 0.62, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => p.mesh(new THREE.TorusGeometry(0.1, 0.014, 5, 18).rotateY(Math.PI / 2), 0.012, 0, 0, PAPER).box(0.02, 0.02, 0.32, 0.012, -0.01, 0, PAPER)));
  // Anchors in their pockets
  onSides(h, 0.925, 1.12, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => p.cylinder(0.15, 0.15, 0.04, 0, 0.2, 0, IRON, 12).box(0.09, 0.5, 0.07, 0.07, -0.26, 0, IRON).rod([0.09, -0.26, -0.21], [0.09, -0.08, -0.26], 0.05, IRON, 0.02, 6).rod([0.09, -0.26, 0.21], [0.09, -0.08, 0.26], 0.05, IRON, 0.02, 6).box(0.1, 0.09, 0.44, 0.09, -0.31, 0, IRON)));
  // The foredeck: two winches with their chains, bollards, a mast with its ladder, and a breakwater
  for (const s of [-1, 1]) {
    m.at(s * 0.62, h.deck(0.9) - 0.04, 9.45, 0, (p) => {
      p.box(0.62, 0.08, 0.5, 0, 0, 0, '#3f7a56').mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.42, 14).rotateZ(Math.PI / 2), 0, 0.24, 0, '#3f7a56');
      for (const x of [-0.22, 0, 0.22]) p.mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 14).rotateZ(Math.PI / 2), x, 0.24, 0, IRON);
      for (let i = 0; i < 6; i++) p.mesh(new THREE.TorusGeometry(0.045, 0.014, 4, 7).scale(1, 1, 1.5).rotateX(i % 2 ? 0 : Math.PI / 2), 0, 0.08 - i * 0.008, 0.3 + i * 0.09, IRON);
    });
    bitts(m, s * 1.35, h.deck(0.84), 8.3, 1.2);
    bitts(m, s * 0.82, h.deck(0.94), 10.8);
    bitts(m, s * 1.72, h.deck(0.02), -11.7, 1.2);
    coil(m, s * 1.1, h.deck(0.86), 9, 0.17);
    m.tilted(1.7, 0.42, 0.05, s * 0.8, 1.72, 7.95, 0.25, HULL_BLUE);
    // Pipes along the deck, with green valves
    m.rod([s * 1.93, 1.5, -6.8], [s * 1.93, 1.5, 7.4], 0.035, '#a8432f', 0.035, 6).rod([s * 1.84, 1.47, -6.8], [s * 1.84, 1.47, 7.4], 0.022, GREY, 0.022, 5);
    for (let z = -6; z < 7.4; z += 2.6) m.cylinder(0.05, 0.05, 0.1, s * 1.93, 1.5, z, '#3f7a56', 8).cylinder(0.14, 0.18, 0.05, s * 1.9, 1.36, z - 0.9, IRON, 10);
  }
  ladder(m, [0, 1.85, 10.95], 1.3, 0, GREY, 0.18);
  m.cylinder(0.2, 0.2, 0.03, 0, 3.1, 10.72, GREY, 10).ball(0.055, 0, 3.24, 10.78, '#fff3cf').cylinder(0.12, 0.14, 0.3, 0.9, 1.76, 8.6, KERB, 10).mesh(new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0.9, 2.06, 8.6, KERB);
  // Frames between the stacks, and rods that hold the containers down
  const stacks = [1, 2, 2, 2, 1];
  for (let i = 0; i <= 5; i++) {
    const z = -4.4 + i * 2.6 - 1.3;
    const high = 1.42 + Math.max(stacks[i - 1] ?? 1, stacks[i] ?? 1) * 0.92;
    for (const x of [-1.77, -0.59, 0.59, 1.77]) m.box(0.055, high - 1.36, 0.05, x, 1.36, z, '#b9583e');
    m.box(3.62, 0.05, 0.07, 0, high, z, '#b9583e').box(3.62, 0.03, 0.05, 0, 2.38, z, '#b9583e');
    if (LIGHT) continue;
    for (const x of [-1.18, 0, 1.18]) for (const s of [-1, 1]) m.rod([x - s * 0.42, 1.44, z + 0.035], [x + s * 0.42, 2.36, z + 0.035], 0.01, GREY, 0.01, 4);
  }
}

/** Where the crew of the cargo ship lives and steers, with the funnel behind it. */
function bridgeHouse(m: Massing) {
  m.box(3.7, 1, 3, 0, 1.38, -8.7, PAPER).box(3.4, 0.9, 2.5, 0, 2.38, -8.6, PAPER).box(3.2, 0.9, 2.2, 0, 3.28, -8.5, PAPER).box(4.5, 0.1, 1.5, 0, 4.16, -8, KERB).box(3, 0.82, 1.8, 0, 4.24, -8.4, PAPER).box(3.3, 0.09, 2.1, 0, 5.06, -8.4, DARK_GREY);
  // Every floor has a walk round it, with a railing
  const walk = (w: number, y: number, z: number, d: number) => {
    m.box(w, 0.05, d, 0, y, z, KERB);
    const corners: Point[] = [[w / 2 - 0.04, y, z + d / 2 - 0.04], [w / 2 - 0.04, y, z - d / 2 + 0.04], [-w / 2 + 0.04, y, z - d / 2 + 0.04], [-w / 2 + 0.04, y, z + d / 2 - 0.04]];
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 4]!;
      const n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / (LIGHT ? 0.9 : 0.45));
      for (let k = 0; k < n; k++) m.rod([a[0] + ((b[0] - a[0]) * k) / n, y, a[2] + ((b[2] - a[2]) * k) / n], [a[0] + ((b[0] - a[0]) * k) / n, y + 0.3, a[2] + ((b[2] - a[2]) * k) / n], 0.011, WHITE, 0.011, 4);
      for (const up of [0.16, 0.3]) m.rod([a[0], y + up, a[2]], [b[0], y + up, b[2]], 0.011, WHITE, 0.011, 4);
    });
  };
  walk(4, 2.36, -8.75, 3.3);
  walk(3.8, 3.26, -8.65, 2.9);
  // Windows with frames, and one row all round the bridge
  const pane = (x: number, y: number, z: number, w: number, h: number, side: number) => {
    if (side) m.box(0.03, h + 0.09, w + 0.09, x, y - 0.045, z, DARK_GREY).window(w, h, x + side * 0.012, y, z, 'side');
    else m.box(w + 0.09, h + 0.09, 0.03, x, y - 0.045, z, DARK_GREY).window(w, h, x, y, z + 0.012);
  };
  for (const [y, z] of [[1.75, -7.2], [2.68, -7.35], [3.58, -7.4]] as const) for (const x of [-1.05, -0.35, 0.35, 1.05]) pane(x, y, z, 0.36, 0.28, 0);
  for (let i = 0; i < 6; i++) pane(-1.2 + i * 0.48, 4.48, -7.5, 0.4, 0.4, 0);
  for (const s of [-1, 1]) {
    for (const [y, x, n] of [[1.75, 1.85, 4], [2.68, 1.7, 4], [3.58, 1.6, 3]] as const) for (let i = 0; i < n; i++) pane(s * x, y, -7.75 - i * 0.52, 0.28, 0.26, s);
    for (let i = 0; i < 3; i++) pane(s * 1.5, 4.48, -7.85 - i * 0.5, 0.42, 0.38, s);
    // The wings of the bridge: a solid rail in front, a compass, and the lamps ships carry
    m.box(0.72, 0.34, 0.04, s * 1.87, 4.26, -7.28, PAPER).box(0.04, 0.34, 1.4, s * 2.23, 4.26, -7.98, PAPER).cylinder(0.05, 0.06, 0.34, s * 1.9, 4.26, -7.6, IRON, 8).box(0.12, 0.16, 0.24, s * 2.28, 4.3, -7.5, s > 0 ? '#e8352a' : '#2bd17a').box(0.16, 0.03, 0.3, s * 2.28, 4.47, -7.5, IRON);
    m.rod([s * 2.05, 3.32, -8.6], [s * 2.05, 4.16, -8.4], 0.03, GREY, 0.03, 5);
    // Doors, stairs from floor to floor, boxes with rafts, and lifebuoys
    m.box(0.03, 0.72, 0.36, s * 1.86, 1.4, -10, '#8f5a3c').cylinder(0.018, 0.018, 0.03, s * 1.885, 1.74, -9.9, GREY, 6).box(0.03, 0.66, 0.34, s * 1.71, 2.41, -9.68, '#8f5a3c');
    ladder(m, [s * 1.2, 1.38, -10.42], 0.98, s * 90, GREY, 0.28, 0.62);
    ladder(m, [s * 1.0, 2.41, -10.06], 0.86, s * -90, GREY, 0.26, 0.5);
    ladder(m, [s * 1.1, 3.31, -9.62], 1.76, 180, GREY, 0.2);
    lifebuoy(m, s * 1.64, 3.62, -9.4, 90);
    lifebuoy(m, s * 0.7, 2.06, -7.17, 0, 0.11);
    for (const z of [-7.35, -7.75]) m.mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.32, 12).rotateX(Math.PI / 2), s * 1.8, 3.42, z - 0.4, WHITE);
    // The lifeboat hangs from two arms
    m.at(s * 2.0, 2.62, -9.75, 0, (p) => {
      p.mesh(new THREE.SphereGeometry(1, 16, 10).scale(0.23, 0.24, 0.72), 0, 0.12, 0, ORANGE).mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.17, 0.15, 0.3), 0, 0.3, -0.18, '#e8874a').mesh(new THREE.TorusGeometry(1, 0.03, 5, 26).scale(0.235, 0.73, 1).rotateX(Math.PI / 2), 0, 0.14, 0, WHITE).box(0.02, 0.07, 0.36, s * 0.165, 0.28, -0.16, IRON);
      for (const z of [-0.5, 0.5]) p.tube([[-s * 0.3, -0.2, z], [-s * 0.24, 0.5, z], [-s * 0.02, 0.62, z]], 0.026, WHITE, 8).rod([0, 0.62, z], [0, 0.26, z], 0.008, IRON, 0.008, 3);
    });
  }
  // On the roof: two radars on a mast, domes, aerials and the magnetic compass
  m.box(0.5, 0.05, 0.5, 0, 5.9, -8.5, DARK_GREY).rod([0, 5.1, -8.5], [0, 7, -8.5], 0.055, GREY, 0.025, 8).rod([-0.4, 5.1, -8.8], [0, 6, -8.5], 0.025, GREY, 0.025, 5).rod([0.4, 5.1, -8.8], [0, 6, -8.5], 0.025, GREY, 0.025, 5).rod([-0.62, 6.35, -8.5], [0.62, 6.35, -8.5], 0.018, DARK_GREY, 0.018, 5);
  m.cylinder(0.06, 0.06, 0.12, 0, 5.95, -8.3, IRON, 8).box(0.95, 0.09, 0.08, 0, 6.07, -8.3, PAPER).box(0.6, 0.07, 0.07, 0, 6.6, -8.42, PAPER).ball(0.05, 0, 7.02, -8.5, '#fff3cf');
  for (const [x, z, r] of [[-1.1, -8.9, 0.2], [1.1, -8.9, 0.15]] as const) m.cylinder(0.06, 0.08, 0.2, x, 5.15, z, GREY, 8).globe(r, x, 5.35 + r * 0.8, z, WHITE);
  m.cylinder(0.05, 0.07, 0.24, 0, 5.15, -7.7, '#c79a45', 8);
  for (const x of [-1.4, 1.4]) m.rod([x, 5.15, -7.6], [x, 6.3, -7.7], 0.01, GREY, 0.006, 4);
  // The funnel, with pipes at the top, a gold band with a star shape, openings for air, and a ladder
  m.box(1.5, 0.6, 1, 0, 1.38, -10.75, PAPER).rod([0, 1.9, -10.68], [0, 5.3, -10.7], 0.5, HULL_BLUE, 0.46, 24).rod([0, 4.3, -10.7], [0, 4.85, -10.7], 0.495, YELLOW, 0.49, 24).rod([0, 5.12, -10.7], [0, 5.36, -10.7], 0.49, IRON, 0.48, 24);
  for (const [x, z] of [[-0.17, -10.6], [0.17, -10.6], [0, -10.88]] as const) m.cylinder(0.08, 0.08, 0.3, x, 5.3, z, IRON, 10).cylinder(0.06, 0.06, 0.01, x, 5.6, z, '#0e1012', 10);
  for (const s of [-1, 1]) {
    m.mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 6).rotateZ(Math.PI / 2), s * 0.495, 4.58, -10.7, HULL_BLUE);
    for (let i = 0; i < 4; i++) m.box(0.02, 0.035, 0.34, s * 0.495, 2.6 + i * 0.08, -10.7, IRON);
  }
  ladder(m, [0, 1.98, -11.22], 3.1, 180, GREY, 0.2);
  // At the stern: a winch, ropes, vents, and people at work
  m.box(0.7, 0.07, 0.4, 0, 1.46, -11.85, IRON).mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 12).rotateZ(Math.PI / 2), 0, 1.66, -11.85, '#3f7a56');
  for (const s of [-1, 1]) {
    coil(m, s * 1.2, 1.46, -11.3, 0.19);
    m.cylinder(0.09, 0.1, 0.34, s * 1.5, 1.42, -10.6, PAPER, 10).mesh(new THREE.SphereGeometry(0.15, 10, 8), s * 1.5, 1.82, -10.56, PAPER).mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12).rotateX(Math.PI / 2), s * 1.5, 1.83, -10.42, IRON);
  }
  m.scaled(0.62, (p) => {
    person(p, 2.3 / 0.62, 1.42 / 0.62, 7.6 / 0.62 - 1, 60, ORANGE, '#2f4858');
    person(p, -1.95 / 0.62, 4.27 / 0.62, -7.7 / 0.62, 0, WHITE, '#26384f', true);
    person(p, 0.9 / 0.62, 1.42 / 0.62, -11.6 / 0.62, -120, ORANGE, '#2f4858');
  });
}
/** The places on its deck where the cranes put down and pick up containers. */
export const HOLD = [[0, 2.46, 6], [0, 2.46, -4.4]] as const;

/** A harbour tug. */
export function tug(m: Massing, colour: Shade) {
  const deck = (t: number) => 0.42 + 0.34 * t ** 2;
  const h = hull(m, { length: 4.4, beam: 1.75, deck, stern: 0.82, bow: 0.42, rake: 0.35, side: INK, band: HULL_RED, top: '#8a5b48' });
  m.of('paint');
  strake(m, h, (t) => h.deck(t) - 0.02, 0.045, TYRE);
  strake(m, h, () => 0.2, 0.014, PAPER);
  strake(m, h, (t) => h.deck(t) - 0.11, 0.016, colour, 0.02, 0.95);
  // The house, the bridge above it with windows all round, and the roof
  m.box(1.05, 0.62, 1.7, 0, 0.5, 0.35, PAPER).box(1.07, 0.07, 1.72, 0, 0.56, 0.35, colour).box(1.2, 0.045, 1.9, 0, 1.1, 0.36, KERB).box(0.86, 0.6, 0.9, 0, 1.12, 0.55, PAPER).box(1.04, 0.05, 1.1, 0, 1.72, 0.55, colour).box(0.94, 0.04, 1, 0, 1.77, 0.55, PAPER);
  for (const x of [-0.28, 0, 0.28]) m.box(0.27, 0.35, 0.03, x, 1.265, 1, DARK_GREY).window(0.22, 0.3, x, 1.29, 1.01).box(0.25, 0.3, 0.02, x, 1.27, 0.1, DARK_GREY);
  for (const s of [-1, 1]) {
    for (const z of [0.82, 0.52]) m.box(0.03, 0.35, 0.29, s * 0.43, 1.265, z, DARK_GREY).window(0.24, 0.3, s * 0.44, 1.29, z, 'side');
    m.box(0.03, 0.5, 0.2, s * 0.432, 1.14, 0.22, '#8f5a3c').box(0.03, 0.5, 0.26, s * 0.53, 0.55, -0.2, '#8f5a3c').cylinder(0.014, 0.014, 0.03, s * 0.55, 0.8, -0.12, GREY, 6);
    for (const z of [0.22, 0.6, 0.98]) m.mesh(new THREE.TorusGeometry(0.075, 0.016, 6, 14).rotateY(Math.PI / 2), s * 0.53, 0.85, z, STEEL).mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.02, 14).rotateZ(Math.PI / 2), s * 0.532, 0.85, z, 1, true);
    lifebuoy(m, s * 0.5, 1.33, -0.02, 0, 0.09);
    m.box(0.09, 0.09, 0.14, s * 0.52, 1.6, 0.92, s > 0 ? '#e8352a' : '#2bd17a');
    // A rail along the upper deck, and one round the bow
    for (let i = 0; i < 5; i++) m.rod([s * 0.58, 1.14, -0.55 + i * 0.4], [s * 0.58, 1.34, -0.55 + i * 0.4], 0.009, GREY, 0.009, 4);
    m.rod([s * 0.58, 1.34, -0.55], [s * 0.58, 1.34, 1.05], 0.009, GREY, 0.009, 4).rod([s * 0.58, 1.24, -0.55], [s * 0.58, 1.24, 1.05], 0.007, GREY, 0.007, 4);
    m.cylinder(0.12, 0.13, 0.75, s * 0.3, 1.14, -0.32, colour, 14).cylinder(0.125, 0.125, 0.1, s * 0.3, 1.72, -0.32, PAPER, 14).cylinder(0.13, 0.13, 0.12, s * 0.3, 1.86, -0.32, IRON, 14).cylinder(0.055, 0.055, 0.12, s * 0.3, 1.95, -0.32, IRON, 8);
    bitts(m, s * 0.62, h.deck(0.2) + 0.01, -1.2, 0.7);
    bitts(m, s * 0.36, h.deck(0.86) + 0.01, 1.62, 0.7);
  }
  railing(m, h, 0.55, 0.97, GREY, 7, 0.24);
  ladder(m, [0.38, 0.5, -0.5], 0.64, 180, GREY, 0.18, 0.2);
  // On the roof: the mast with its lamps, the radar, a searchlight, a horn, and a cannon that throws water
  m.rod([0, 1.78, 0.3], [0, 2.85, 0.24], 0.03, GREY, 0.015, 6).rod([-0.22, 2.42, 0.27], [0.22, 2.42, 0.27], 0.012, GREY, 0.012, 5).cylinder(0.05, 0.05, 0.08, 0, 2.08, 0.42, IRON, 8).box(0.44, 0.055, 0.05, 0, 2.16, 0.42, PAPER);
  for (const y of [2.5, 2.64, 2.78]) m.ball(0.03, 0, y, 0.29, '#fff3cf');
  m.cylinder(0.05, 0.06, 0.08, 0.32, 1.8, 0.9, IRON, 8).mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.12, 12).rotateX(Math.PI / 2), 0.32, 1.94, 0.94, IRON).mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.02, 12).rotateX(Math.PI / 2), 0.32, 1.94, 1.005, 1, true).cylinder(0.05, 0.06, 0.1, -0.3, 1.8, 0.8, '#a8432f', 8).rod([-0.3, 1.93, 0.78], [-0.3, 2.04, 1.12], 0.035, '#a8432f', 0.022, 8).rod([0.36, 1.8, 0.2], [0.36, 2.7, 0.14], 0.007, GREY, 0.004, 4);
  // The towing winch and its hook, hatches, and rope
  m.box(0.6, 0.06, 0.4, 0, 0.45, -1.02, IRON).mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.36, 14).rotateZ(Math.PI / 2), 0, 0.66, -1.02, '#c9a869');
  for (const s of [-1, 1]) m.mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 14).rotateZ(Math.PI / 2), s * 0.2, 0.66, -1.02, YELLOW);
  m.cylinder(0.07, 0.09, 0.32, 0, 0.43, -1.55, YELLOW, 10).mesh(new THREE.TorusGeometry(0.075, 0.024, 6, 12, 4.4).rotateX(Math.PI / 2), 0, 0.68, -1.68, IRON).box(0.3, 0.05, 0.3, 0.42, 0.44, -1.72, IRON);
  coil(m, -0.42, 0.43, -1.75, 0.13);
  // Old tyres on chains along the sides, and a thick fender round the bow
  for (const s of [-1, 1]) for (const t of [0.12, 0.26, 0.4, 0.54, 0.67]) {
    const [x, , z] = h.edge(t, 0.32);
    const top = h.deck(t);
    m.mesh(new THREE.TorusGeometry(0.16, 0.062, 7, 14).rotateY(Math.PI / 2), s * (x + 0.06), top - 0.16, z, TYRE).rod([s * (x + 0.03), top + 0.02, z - 0.05], [s * (x + 0.07), top - 0.02, z - 0.03], 0.012, STEEL, 0.012, 4).rod([s * (x + 0.03), top + 0.02, z + 0.05], [s * (x + 0.07), top - 0.02, z + 0.03], 0.012, STEEL, 0.012, 4);
  }
  const nose = [0.86, 0.93, 0.975].map((t) => h.edge(t, h.deck(t) - 0.12));
  const [, tipY, tipZ] = h.edge(0.995, h.deck(1) - 0.12);
  m.tube([...nose.map(([x, y, z]): Point => [-x, y, z]), [0, tipY, tipZ + 0.06], ...nose.reverse()], 0.13, TYRE, LIGHT ? 16 : 30);
  m.scaled(0.6, (p) => person(p, -0.42 / 0.6, 0.44 / 0.6, -0.72 / 0.6, 150, ORANGE, '#2f4858')).of();
}

/** A wooden fishing boat with an engine, in bright paint. */
export function fishingBoat(m: Massing, colour: Shade, trim: Shade) {
  const deck = (t: number) => 0.44 + 0.75 * Math.max(0, (t - 0.4) / 0.6) ** 2 + 0.12 * Math.max(0, 1 - t * 4);
  const h = hull(m, { length: 5.2, beam: 1.55, deck, stern: 0.8, bow: 0.5, rake: 0.7, side: colour, band: trim, top: TEAK });
  m.of('paint');
  // The planks end in a raised edge, with two painted lines below it
  strake(m, h, (t) => h.deck(t) + 0.03, 0.036, trim);
  strake(m, h, (t) => h.deck(t) - 0.14, 0.018, PAPER, 0.01, 0.97);
  strake(m, h, (t) => h.deck(t) - 0.21, 0.014, trim, 0.01, 0.96);
  // Eyes at the bow, so that the boat finds its way home
  onSides(h, 0.9, h.deck(0.9) - 0.3, ([x, y, z], turn) => m.at(x, y, z, turn, (p) => p.mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 16).rotateZ(Math.PI / 2).scale(1, 0.72, 1.25), 0.025, 0, 0, WHITE).mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12).rotateZ(Math.PI / 2), 0.03, 0, 0, INK)));
  // Beams across, and boards along the deck
  if (!LIGHT) for (let i = 0; i < 9; i++) m.box(Math.max(0.1, h.half(0.12 + i * 0.09) * 1.86), 0.012, 0.018, 0, h.deck(0.12 + i * 0.09) + 0.012, h.along(0.12 + i * 0.09, h.deck(0.12 + i * 0.09)), DARK_TEAK);
  // The cabin, with framed windows, a door, a rack on the roof and a chimney
  m.box(0.95, 0.72, 1.05, 0, 0.45, -1.05, PAPER).box(0.97, 0.12, 1.07, 0, 0.45, -1.05, colour).box(1.15, 0.05, 1.35, 0, 1.17, -1.02, trim).box(1.03, 0.04, 1.22, 0, 1.21, -1.02, colour);
  for (const x of [-0.23, 0.23]) m.box(0.38, 0.35, 0.03, x, 0.745, -0.52, DARK_TEAK).window(0.31, 0.28, x, 0.78, -0.512);
  for (const s of [-1, 1]) {
    for (const z of [-0.8, -1.22]) m.box(0.03, 0.33, 0.35, s * 0.475, 0.745, z, DARK_TEAK).window(0.28, 0.26, s * 0.482, 0.78, z, 'side');
    lifebuoy(m, s * 0.5, 0.62, -1.47, 90, 0.09);
    m.rod([s * 0.42, 1.25, -1.5], [s * 0.42, 1.25, -0.55], 0.014, DARK_TEAK, 0.014, 4);
  }
  m.box(0.34, 0.6, 0.03, 0, 0.47, -1.585, DARK_TEAK).cylinder(0.05, 0.05, 0.42, 0.34, 1.2, -1.42, IRON, 8).rod([-0.36, 1.24, -1.45], [-0.36, 2.15, -1.5], 0.01, GREY, 0.006, 4).mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 12).rotateX(Math.PI / 2), -0.05, 1.41, -1.05, '#3b7dd8').pillow(0.34, 0.14, 0.34, 0.1, 1.3, -0.62, '#d9a441');
  // The mast with its boom, its ropes, a lamp, and a string of bright flags
  m.rod([0, 0.6, 0.5], [0, 2.5, 0.4], 0.042, DARK_TEAK, 0.025, 7).rod([0, 2.4, 0.4], [0, 1.15, 2.7], 0.008, IRON, 0.008, 4).rod([0, 2.4, 0.4], [0, 1.24, -1.6], 0.008, IRON, 0.008, 4).rod([0, 1, 0.45], [0.2, 1.7, 1.6], 0.028, DARK_TEAK, 0.02, 6).rod([0, 2.3, 0.4], [0.2, 1.7, 1.6], 0.006, IRON, 0.006, 3).rod([0.2, 1.7, 1.6], [0.2, 1.02, 1.6], 0.006, IRON, 0.006, 3).mesh(new THREE.TorusGeometry(0.035, 0.011, 5, 10), 0.2, 0.99, 1.6, IRON);
  for (const s of [-1, 1]) m.rod([0, 2.35, 0.4], [s * 0.72, 0.52, 0.2], 0.006, IRON, 0.006, 3);
  m.ball(0.045, 0, 2.55, 0.4, '#fff3cf').cylinder(0.05, 0.06, 0.1, 0, 1.9, 0.5, '#c79a45', 8).of('fabric');
  for (let i = 1; i < 9; i++) {
    const k = i / 9;
    m.box(0.012, 0.13, 0.12, 0, 2.4 - 1.25 * k - 0.15, 0.4 + 2.3 * k, [RED, YELLOW, TEAL, PAPER][i % 4]!);
  }
  m.box(0.02, 0.24, 0.38, 0, 2.62, 0.2, colour).of('paint').rod([0, 2.5, 0.4], [0, 2.9, 0.4], 0.012, DARK_TEAK, 0.01, 4);
  // Nets with their floats, crates of fish, a drum, an anchor and rope
  m.of('fabric').pillow(0.85, 0.3, 0.8, -0.02, 0.66, 1.15, TEAL).pillow(0.6, 0.24, 0.5, 0.08, 0.84, 1.2, '#2c8a8f').of('paint');
  if (!LIGHT) for (let i = 0; i < 7; i++) m.tube([[-0.42 + i * 0.13, 0.74, 0.8], [-0.38 + i * 0.13, 0.9 + (i % 3) * 0.03, 1.12], [-0.42 + i * 0.13, 0.76, 1.5]], 0.009, '#1c5c60', 6);
  for (let i = 0; i < 8; i++) m.ball(0.062, -0.4 + i * 0.115, 0.86 + (i % 3) * 0.05, 0.86 + ((i * 0.37) % 1) * 0.62, i % 3 ? ORANGE : PAPER);
  for (const [x, z, shade] of [[-0.4, 0.05, '#3b7dd8'], [0.38, -0.1, '#e8b23c'], [0.4, 0.28, '#3b7dd8']] as const) {
    m.at(x, 0.46, z, 6, (p) => {
      p.box(0.34, 0.03, 0.26, 0, 0, 0, shade);
      for (const s of [-1, 1]) p.box(0.34, 0.14, 0.02, 0, 0, s * 0.13, shade).box(0.02, 0.14, 0.26, s * 0.17, 0, 0, shade);
      for (let i = 0; i < (LIGHT ? 4 : 8); i++) p.mesh(new THREE.SphereGeometry(1, 7, 5).scale(0.028, 0.02, 0.085), -0.12 + (i % 4) * 0.08, 0.12 + (i > 3 ? 0.02 : 0), i > 3 ? 0.05 : -0.05, i % 3 ? '#b9cdd6' : '#8fa9b5');
    });
  }
  m.cylinder(0.13, 0.13, 0.36, -0.46, 0.5, -1.98, '#2f6f9c', 12).mesh(new THREE.TorusGeometry(0.132, 0.01, 4, 14).rotateX(Math.PI / 2), -0.46, 0.68, -1.98, '#255a80');
  coil(m, 0.35, 0.52, -2.05, 0.13);
  m.rod([0, 0.98, 2.2], [0, 1.03, 1.86], 0.022, IRON, 0.022, 5).rod([-0.13, 1.03, 2.12], [0, 0.99, 2.24], 0.02, IRON, 0.024, 5).rod([0.13, 1.03, 2.12], [0, 0.99, 2.24], 0.02, IRON, 0.024, 5);
  m.rod([0, 0.5, -2.62], [0, 1.0, -2.45], 0.024, DARK_TEAK, 0.024, 5).box(0.05, 0.7, 0.3, 0, -0.4, -2.68, trim).of();
}

/** An oruwa: a narrow sailing canoe with an outrigger, as fishermen use on the coast of Sri Lanka. */
export function oruwa(m: Massing) {
  const deck = (t: number) => 0.4 + 0.3 * (2 * t - 1) ** 4;
  hull(m, { length: 5, beam: 0.62, deck, stern: 0.3, bow: 0.55, rake: 0.3, side: DARK_TEAK, band: DARK_TEAK, top: TEAK });
  m.of('wood').rod([1.9, 0.08, -1.7], [1.9, 0.1, 1.5], 0.11, TEAK, 0.07, 8).tube([[0, 0.45, 0.9], [1, 0.72, 0.85], [1.9, 0.14, 0.8]], 0.035, TEAK, 8).tube([[0, 0.45, -0.9], [1, 0.72, -0.95], [1.9, 0.14, -1]], 0.035, TEAK, 8)
    .rod([0, 0.4, 0.5], [0, 4, 0.2], 0.05, TEAK, 0.03, 6).rod([0, 0.7, 0.4], [0.2, 4.3, -1.7], 0.04, TEAK, 0.025, 6);
  // A square brown sail, full of wind
  const sail = new THREE.PlaneGeometry(1, 1, 8, 8);
  const p = sail.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const [u, v] = [p.getX(i) + 0.5, p.getY(i) + 0.5];
    p.setXYZ(i, 0.12 + 0.55 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI * 0.9 + 0.2), 0.95 + v * 2.95 + 0.25 * u * v, 0.35 - u * 2.1 - v * 0.05);
  }
  sail.computeVertexNormals();
  const back = sail.clone();
  back.index!.array.reverse();
  back.computeVertexNormals();
  m.of('fabric').mesh(sail, 0, 0, 0, '#b5623d').mesh(back, 0.012, 0, 0, '#a65735');
  // Seams and a patch in the sail, and the ropes that hold it
  const on = (u: number, v: number, out = 0.02): Point => [0.12 + 0.55 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI * 0.9 + 0.2) + out, 0.95 + v * 2.95 + 0.25 * u * v, 0.35 - u * 2.1 - v * 0.05];
  for (const v of [0.25, 0.5, 0.75]) for (const out of [0.014, -0.008]) m.tube([on(0.02, v, out), on(0.25, v, out), on(0.5, v, out), on(0.75, v, out), on(0.98, v, out)], 0.008, '#7d3f25', 12);
  m.of('wood').tube([on(0, 0), on(0.5, 0), on(1, 0)], 0.022, TEAK, 8).rod(on(1, 0), [0, 0.55, -2.1], 0.008, '#c9a869', 0.008, 3).rod([0, 3.9, 0.2], [0, 0.6, 2.3], 0.008, '#c9a869', 0.008, 3).rod([0, 3.9, 0.2], [1.8, 0.2, 0.2], 0.008, '#c9a869', 0.008, 3);
  // Ropes round the joints, seats, a paddle, a basket, a net, and two fishermen in sarongs
  for (const z of [0.82, -1]) for (let i = 0; i < 3; i++) m.mesh(new THREE.TorusGeometry(0.115, 0.014, 5, 10), 1.9, 0.1, z - 0.05 + i * 0.05, '#c9a869').mesh(new THREE.TorusGeometry(0.05, 0.012, 5, 8).rotateY(Math.PI / 2), 0.06 + i * 0.04, 0.47, z > 0 ? 0.9 : -0.9, '#c9a869');
  for (const z of [1.5, -1.5]) m.box(0.5, 0.035, 0.18, 0, 0.44, z, TEAK);
  m.rod([0.2, 0.5, -1.9], [0.34, 0.62, -0.6], 0.018, TEAK, 0.018, 5).mesh(new THREE.SphereGeometry(1, 8, 6).scale(0.02, 0.08, 0.22), 0.18, 0.49, -2.05, TEAK);
  m.turned([[0.1, 0], [0.15, 0.08], [0.14, 0.17], [0.12, 0.17], [0.11, 0.05]], 0, 0.43, 1.12, '#c9a869', 12).of('fabric').pillow(0.34, 0.16, 0.4, 0, 0.5, -0.45, TEAL).of();
  m.scaled(0.72, (p) => {
    person(p, 0, 0.44 / 0.72, -1.72 / 0.72, 10, PAPER, '#8a3b5c');
    person(p, 0, 0.46 / 0.72, 1.78 / 0.72, 160, '#5f8f6a', '#2f5b8a');
  });
}

/* ---------- the cranes ---------- */

/** A crane that lifts containers. Its rails run along the quay, and its long arm reaches over the ship. */
function crane(m: Massing, x: number, shade: Shade) {
  m.at(x, 0, 0, 0, (p) => {
    p.of('paint');
    for (const s of [-1.9, 1.9]) {
      for (const z of [-0.9, -5.1]) p.box(0.34, 7.6, 0.34, s, 0.45, z, shade).box(0.9, 0.42, 0.46, s, 0.05, z, IRON).cylinder(0.16, 0.16, 0.08, s, 0, z, TYRE, 10);
      p.box(0.28, 0.34, 4.4, s, 3.1, -3, shade).box(0.3, 0.4, 4.6, s, 7.7, -3, shade).rod([s, 3.4, -0.9], [s, 7.7, -5.1], 0.09, shade, 0.09, 6);
      // The arm: two beams from behind the crane to over the far side of the ship
      p.box(0.2, 0.42, 15.4, s * 0.42, 8.1, -0.2, shade);
      p.rod([s * 0.42, 8.3, -5], [s * 0.2, 11.2, -1.4], 0.11, shade, 0.08, 6).rod([s * 0.42, 8.3, -0.9], [s * 0.2, 11.2, -1.4], 0.11, shade, 0.08, 6);
      p.rod([s * 0.2, 11.1, -1.4], [s * 0.42, 8.5, 6.6], 0.035, IRON, 0.035, 5).rod([s * 0.2, 11.1, -1.4], [s * 0.42, 8.5, 3], 0.035, IRON, 0.035, 5).rod([s * 0.2, 11.1, -1.4], [s * 0.42, 8.5, -7.4], 0.035, IRON, 0.035, 5);
    }
    for (const z of [-0.9, -5.1]) p.box(4.1, 0.36, 0.32, 0, 7.72, z, shade).box(4.1, 0.24, 0.26, 0, 3.12, z, shade);
    for (const z of [-7.8, -4, -1.6, 1.4, 4.4, 7.4]) p.box(1.8, 0.16, 0.16, 0, 8.22, z, shade);
    p.box(1.7, 0.95, 2, 0, 8.56, -5.6, PAPER).box(1.8, 0.08, 2.1, 0, 9.5, -5.6, IRON).box(0.5, 0.18, 0.18, 0, 11.14, -1.4, RED).box(1.9, 0.24, 0.2, 0, 8.18, 7.5, RED).window(1.1, 0.34, 0, 8.86, -4.6);
    // Stairs up one leg
    for (let i = 0; i < 4; i++) p.rod([2.12, 0.5 + i * 1.8, i % 2 ? -4.6 : -5.6], [2.12, 2.3 + i * 1.8, i % 2 ? -5.6 : -4.6], 0.03, STEEL, 0.03, 4);
    p.of();
  });
}
/** The part that runs along the arm, with the driver's cabin. */
export const trolley = (m: Massing) => m.of('paint').box(1.7, 0.22, 1, 0, 7.72, 0, IRON).box(0.6, 0.66, 0.7, 0.6, 7.06, 0.7, PAPER).window(0.5, 0.36, 0.6, 7.2, 1.06).window(0.5, 0.36, 0.9, 7.2, 0.7, 'side').of();
/** The frame that holds a container, which hangs from the trolley. Its top is at y = 0. */
export const spreader = (m: Massing) => m.of('paint').box(2.4, 0.12, 0.14, 0, -0.14, -0.42, YELLOW).box(2.4, 0.12, 0.14, 0, -0.14, 0.42, YELLOW).box(0.5, 0.16, 1, 0, -0.1, 0, YELLOW).of();
export const container = (m: Massing, n: number) => box(m, 0, -1.12, 0, BOXES[n % BOXES.length]!);

export function truck(m: Massing) {
  m.of('paint').box(1.05, 0.12, 3, 0, 0.34, -0.3, IRON).box(1.05, 0.9, 0.8, 0, 0.34, 1.7, '#e9e2d2').box(1.07, 0.1, 0.82, 0, 1.24, 1.7, TEAL).window(0.86, 0.36, 0, 0.72, 2.1).window(0.44, 0.32, 0.53, 0.76, 1.76, 'side').window(0.44, 0.32, -0.53, 0.76, 1.76, 'side');
  for (const s of [-1, 1]) for (const z of [-1.4, -0.9, 1.6]) m.mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 12).rotateZ(Math.PI / 2), s * 0.46, 0.22, z, TYRE);
  m.of();
}

/* ---------- what stands still ---------- */

const flat = (outline: readonly (readonly [number, number])[], depth: number) =>
  new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z))), { depth, bevelEnabled: false }).rotateX(-Math.PI / 2);

function quay(m: Massing) {
  const outline = [[-22, 0], [21, 0], [21, -16.5], [7, -16.5], [1, -12.6], [-22, -12.2]] as const;
  m.mesh(flat(outline, 2.5), 0, -2.42, 0, CONCRETE);
  // The edge: pale stones, a yellow line, posts for the ropes, and old tyres against the wall
  m.box(43.2, 0.16, 0.7, -0.5, 0.02, -0.3, KERB).box(43, 0.02, 0.14, -0.5, 0.085, -1.5, YELLOW).box(0.7, 0.16, 12, -21.7, 0.02, -6.2, KERB).box(0.7, 0.16, 16, 20.7, 0.02, -8.4, KERB);
  for (let x = -20; x < 21; x += 2.9) {
    if (Math.abs(x - PIER.x) < 1.9) continue;
    m.of('paint').cylinder(0.13, 0.16, 0.34, x, 0.16, -0.36, IRON, 10).cylinder(0.2, 0.2, 0.08, x, 0.46, -0.36, IRON, 10);
    m.mesh(new THREE.TorusGeometry(0.34, 0.14, 6, 14), x + 1.3, -0.75, 0.12, TYRE).of();
  }
  // Rails for the cranes, and the lanes the trucks use
  for (const z of [-0.9, -5.1]) m.of('metal').box(26, 0.05, 0.1, 7.6, 0.08, z, STEEL).of();
  for (let x = -19; x < 20; x += 2.2) m.of('paint').box(1.1, 0.015, 0.09, x, 0.082, -6.6, PAPER).of();
  m.box(27, 0.05, 4.6, 7, 0.04, -10.2, '#a29c90');
}

function yard(m: Massing) {
  // Stacks of containers behind the cranes
  const stacks = [[-3, 1], [-0.4, 2], [2.2, 3], [4.8, 2], [7.4, 3], [10, 1], [12.6, 2], [15.2, 3], [17.8, 2]] as const;
  stacks.forEach(([x, tall], i) => {
    for (let row = 0; row < 3; row++) for (let y = 0; y < Math.max(1, tall - (row === 1 ? 0 : (i + row) % 2)); y++) box(m, x, 0.09 + y, -9 - row * 1.12, BOXES[(i * 3 + row * 5 + y * 2) % BOXES.length]!);
  });
  // A long shed for goods, with wide doors
  m.at(14, 0.04, -14.6, 0, (p) => {
    p.box(12.6, 2.9, 3, 0, 0, 0, CREAM).box(12.8, 0.4, 3.2, 0, 0, 0, '#8a5b48').roof(13.4, 1.2, 4, 0, 2.86, 0, TILE);
    for (const x of [-4.4, -1.5, 1.5, 4.4]) p.of('paint').box(1.9, 2.1, 0.08, x, 0.05, 1.52, TEAL).box(2.1, 0.12, 0.14, x, 2.16, 1.53, KERB).of();
    for (let x = -5.6; x < 6; x += 1.4) p.window(0.6, 0.26, x, 2.42, 1.5);
  });
}

/** The harbour master's house: a small old building with a porch and a lookout. */
function office(m: Massing) {
  m.at(-6.6, 0.04, -8.7, 0, (p) => {
    p.box(6.4, 0.26, 4.6, 0, 0, 0, KERB).box(5.4, 2.1, 3, 0, 0.26, -0.5, CREAM).box(5.6, 0.12, 3.2, 0, 2.3, -0.5, KERB).box(5.2, 1.9, 2.8, 0, 2.42, -0.5, CREAM).roof(6.4, 1.3, 4.2, 0, 4.3, -0.5, TILE);
    p.of('wood').box(6.2, 0.12, 1.5, 0, 2.2, 1.65, TEAK).of();
    for (const x of [-2.9, -1.45, 0, 1.45, 2.9]) p.of('wood').box(0.13, 1.96, 0.13, x, 0.26, 2.2, TEAK).box(0.09, 0.62, 0.09, x, 2.32, 2.2, WHITE).of();
    p.box(6, 0.06, 0.06, 0, 2.92, 2.2, WHITE).box(6, 0.04, 0.04, 0, 2.62, 2.2, WHITE);
    for (const x of [-1.9, 1.9]) p.window(1, 1.1, x, 0.85, 1).window(0.9, 1, x, 2.95, 0.9).of('wood').box(1.16, 0.09, 0.1, x, 1.98, 1.03, TEAK).of();
    p.of('wood').box(1, 1.7, 0.09, 0, 0.26, 1.02, DARK_TEAK).box(1, 1.4, 0.09, 0, 2.44, 0.92, DARK_TEAK).of();
    // The lookout on the roof
    p.box(1.8, 1.9, 1.8, 0, 4.4, -0.5, CREAM).box(2.1, 0.1, 2.1, 0, 6.2, -0.5, KERB).mesh(new THREE.ConeGeometry(1.6, 1.1, 4, 1).rotateY(Math.PI / 4).toNonIndexed(), 0, 6.84, -0.5, TILE).window(1.3, 0.62, 0, 5.4, 0.4).window(1.2, 0.62, 0.9, 5.4, -0.5, 'side').window(1.2, 0.62, -0.9, 5.4, -0.5, 'side');
    p.of('metal').rod([0, 7.3, -0.5], [0, 8.5, -0.5], 0.03, STEEL).of();
    clayPot(p, -2.5, 0.26, 1.7, 0.9);
    clayPot(p, 2.5, 0.26, 1.7, 0.9);
  });
}

/** Where the undersea tour starts: a round glass pavilion under a roof like a wave. */
function diveStation(m: Massing) {
  m.at(PIER.x, 0.04, -5, 0, (p) => {
    p.cylinder(3.4, 3.5, 0.24, 0, 0, 0, KERB, 36).of('paint');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      p.cylinder(0.08, 0.08, 2.35, Math.sin(a) * 2.5, 0.24, Math.cos(a) * 2.5, PAPER, 8);
      if (i !== 11 && i !== 0) p.at(Math.sin(a + 0.26) * 2.42, 0.3, Math.cos(a + 0.26) * 2.42, THREE.MathUtils.radToDeg(a + 0.26), (q) => q.window(1.14, 2.1, 0, 0, 0));
    }
    const roof = new THREE.CylinderGeometry(3.3, 3.3, 0.2, 48, 1).toNonIndexed();
    const at = roof.attributes.position!;
    for (let i = 0; i < at.count; i++) {
      const a = Math.atan2(at.getX(i), at.getZ(i));
      const far = Math.hypot(at.getX(i), at.getZ(i)) / 3.3;
      at.setY(i, at.getY(i) + far * (0.34 * Math.sin(a * 4) - 0.1));
    }
    roof.computeVertexNormals();
    p.mesh(roof, 0, 2.9, 0, TEAL).turned([[0, 0.9], [0.9, 0.72], [1.7, 0.3], [2.2, 0], [2.3, -0.12]], 0, 2.95, 0, '#2f8f97', 32).ball(0.16, 0, 3.95, 0, YELLOW);
    p.of('wood').box(1.6, 0.8, 0.5, 0, 0.24, -1.1, TEAK).of();
    // An old diving helmet by the door
    p.of('metal').globe(0.36, 2.9, 0.98, 1.5, '#b8863b').cylinder(0.3, 0.42, 0.24, 2.9, 0.52, 1.5, '#a87832', 18).of('stone').cylinder(0.4, 0.46, 0.5, 2.9, 0.1, 1.5, DARK_STONE, 14).of();
    p.mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 14).rotateX(Math.PI / 2), 2.9, 1.02, 1.84, '#2b3a44');
  });
  // A sign on two posts, over the start of the pier
  m.of('wood').box(0.2, 3.5, 0.2, PIER.x - 1.9, 0, -0.9, DARK_TEAK).box(0.2, 3.5, 0.2, PIER.x + 1.9, 0, -0.9, DARK_TEAK).box(5, 0.86, 0.14, PIER.x, 2.74, -0.9, DARK_TEAK).box(5.3, 0.12, 0.24, PIER.x, 3.6, -0.9, TEAK).of();
}

function pier(m: Massing) {
  const { x, wide, to } = PIER;
  m.of('wood');
  for (let z = 0.2; z < to; z += 0.42) m.box(wide, 0.09, 0.38, x, 0, z, (z * 10) % 3 < 1 ? '#9c6b40' : DECK);
  for (const s of [-1, 1]) m.box(0.16, 0.2, to, x + s * (wide / 2 - 0.12), -0.2, to / 2, DARK_TEAK);
  for (let z = 1.5; z < to + 0.5; z += 3.2) for (const s of [-1, 1]) m.cylinder(0.13, 0.15, 2.9, x + s * (wide / 2 - 0.05), -2.6, z, DARK_TEAK, 9).cylinder(0.15, 0.13, 0.08, x + s * (wide / 2 - 0.05), 0.3, z, KERB, 9);
  // Ropes from post to post, with a gap on both sides for the gangways
  for (let z = 1.5; z < to - 3; z += 3.2) for (const s of [-1, 1]) {
    if (z > 10 && z < 15) continue;
    const at = x + s * (wide / 2 - 0.05);
    m.of('fabric').tube([[at, 0.28, z], [at, 0.1, z + 1.6], [at, 0.28, z + 3.2]], 0.025, KERB, 6).of('wood');
  }
  // Two gangways: one to the submarine, one to the destroyer
  m.of('paint').tilted(0.7, 0.05, 1, x + 1.9, -0.02, 13.4, 0, STEEL).box(1.5, 0.05, 0.7, x + 2, -0.04, 13.4, STEEL).box(2.3, 0.05, 0.7, x - 2.2, -0.02, 13, STEEL);
  for (const [a, b, z] of [[1.3, 2.7, 13.4], [-3.3, -1.1, 13]] as const) for (const d of [-0.34, 0.34]) m.rod([x + a, 0.42, z + d], [x + b, 0.42, z + d], 0.018, PAPER).rod([x + a, 0, z + d], [x + a, 0.42, z + d], 0.018, PAPER).rod([x + b, 0, z + d], [x + b, 0.42, z + d], 0.018, PAPER);
  m.of();
  // Lamps, benches and lifebuoys
  for (const [z, s] of [[4.6, 1], [11, -1], [17.4, 1], [23.8, -1]] as const) {
    m.of('paint').cylinder(0.05, 0.07, 2.2, x + s * 1.06, 0.09, z, IRON, 8).cylinder(0.02, 0.16, 0.16, x + s * 1.06, 2.5, z, IRON, 8).of().window(0.15, 0.24, x + s * 1.06, 2.27, z);
    m.of('paint').mesh(new THREE.TorusGeometry(0.17, 0.05, 7, 16).rotateY(Math.PI / 2), x + s * 1, 0.95, z, ORANGE).of();
  }
  for (const [z, s] of [[7.8, -1], [20.4, 1]] as const) m.of('wood').box(0.34, 0.06, 1.3, x + s * 0.85, 0.44, z, TEAK).box(0.06, 0.4, 1.3, x + s * 1.04, 0.56, z, TEAK).box(0.3, 0.36, 0.08, x + s * 0.85, 0.09, z - 0.5, IRON).box(0.3, 0.36, 0.08, x + s * 0.85, 0.09, z + 0.5, IRON).of();
  // The round end, with a telescope for looking out to sea
  m.of('wood').cylinder(2.5, 2.5, 0.14, x, -0.05, to + 1, DECK, 28).cylinder(0.16, 0.18, 2.6, x, -2.6, to + 2.6, DARK_TEAK, 9).of('paint');
  for (let i = 0; i <= 10; i++) {
    const a = -1.9 + i * 0.38;
    m.cylinder(0.035, 0.035, 0.8, x + Math.sin(a) * 2.35, 0.08, to + 1 + Math.cos(a) * 2.35, PAPER, 6);
    if (i < 10) for (const y of [0.5, 0.86]) m.rod([x + Math.sin(a) * 2.35, y, to + 1 + Math.cos(a) * 2.35], [x + Math.sin(a + 0.38) * 2.35, y, to + 1 + Math.cos(a + 0.38) * 2.35], 0.02, PAPER, 0.02, 5);
  }
  m.cylinder(0.05, 0.08, 0.85, x + 0.6, 0.09, to + 2, IRON, 8).rod([x + 0.5, 0.94, to + 1.7], [x + 0.7, 1.1, to + 2.4], 0.07, '#b8863b', 0.1, 10).of();
}

/** Rocks piled along a line, with a flat path on top and a light at the end. */
function breakwater(m: Massing, points: readonly (readonly [number, number])[], shade: Shade) {
  const line = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const n = Math.round(line.getLength() / 1.25);
  const slabs = Math.round(line.getLength() / 1.9);
  for (let i = 0; i <= n; i++) {
    const p = line.getPointAt(i / n);
    const d = line.getTangentAt(i / n);
    for (const s of [-1, 0, 1, 1.9, -1.9]) {
      const size = 0.75 + m.random() * 0.55;
      const rock = new THREE.IcosahedronGeometry(size, 0).scale(1 + m.random() * 0.4, 0.75, 1).rotateY(m.random() * 6).rotateX(m.random());
      const off = s * 1.25 + (m.random() - 0.5) * 0.5;
      m.of('stone').mesh(rock, p.x + d.z * off, SEA + 0.72 - Math.abs(s) * 0.52 + m.random() * 0.2, p.z - d.x * off, m.random() > 0.5 ? ROCK : ROCK_2).of();
    }
  }
  for (let i = 0; i < slabs; i++) {
    const p = line.getPointAt((i + 0.5) / slabs);
    const d = line.getTangentAt((i + 0.5) / slabs);
    m.at(p.x, SEA + 1.2, p.z, THREE.MathUtils.radToDeg(Math.atan2(d.x, d.z)), (q) => q.box(1.3, 0.34, 1.86, 0, 0, 0, CONCRETE));
  }
  const [x, z] = points.at(-1)!;
  m.of('stone').cylinder(1.7, 2.2, 1.7, x, SEA, z, CONCRETE, 20).of('paint').cylinder(0.62, 0.85, 3.6, x, SEA + 1.7, z, WHITE, 20).cylinder(0.71, 0.77, 0.9, x, SEA + 3, z, shade, 20).cylinder(0.95, 0.95, 0.1, x, SEA + 5.3, z, IRON, 20)
    .cylinder(0.08, 0.6, 0.5, x, SEA + 6.2, z, shade, 16).of().window(0.6, 0.7, x, SEA + 5.45, z).window(0.6, 0.7, x, SEA + 5.45, z, 'side');
}

export function harbourOutside(m: Massing) {
  quay(m);
  yard(m);
  office(m);
  diveStation(m);
  pier(m);
  crane(m, CRANES[0], ORANGE);
  crane(m, CRANES[1], TEAL);
  breakwater(m, [[-30, 33], [-25, 40.6], [-15.5, 45.4], LIGHTS[0]], RED);
  breakwater(m, [[21, -4], [31, 2.6], [39, 12], LIGHTS[1]], GREEN);
  // Things a harbour collects
  for (const [x, z, s] of [[-20.3, -8.6, 1], [-19.4, -9.3, 0.8], [-20.4, -10, 0.9], [-1.6, -5.9, 0.8]] as const) m.of('wood').cylinder(0.32 * s, 0.32 * s, 0.86 * s, x, 0.04, z, TEAK, 14).of('metal').cylinder(0.335 * s, 0.335 * s, 0.05, x, 0.2, z, IRON, 14).cylinder(0.335 * s, 0.335 * s, 0.05, x, 0.62 * s, z, IRON, 14).of();
  for (const [x, y, z] of [[-19.2, 0.04, -3.4], [-19.8, 0.04, -2.6], [-19.4, 0.62, -3.1]] as const) m.of('wood').box(0.7, 0.56, 0.6, x, y, z, '#b98a54').of();
  m.of('fabric').turned([[0.14, 0], [0.42, 0.04], [0.44, 0.12], [0.36, 0.2], [0.4, 0.28], [0.18, 0.32]], -9.8, 0.1, -1.6, '#c9a869', 16).of();
  palm(m, -20.2, 0, -6.4, 1.5);
  palm(m, -10.4, 0, -5.2, 1.4);
  palm(m, -2.4, 0, -11.4, 1.5);
  const crew = '#d7e04a';
  person(m, PIER.x + 0.5, 0.09, 12.4, 80, TEAL, '#26384f', true);
  person(m, PIER.x - 0.3, 0.09, 21.5, 0, '#e08aa8', '#5b4a7a');
  person(m, PIER.x + 0.2, 0.09, 22, -160, '#3b7dd8', '#e8dcc6');
  person(m, PIER.x + 0.9, 0.09, 4, -40, '#e0a33a', '#39424f', true);
  person(m, 7.4, 0.06, -2.4, 0, crew, '#2f4858');
  person(m, 17, 0.06, -3, 30, crew, '#2f4858', true);
  person(m, -4.6, 0.3, -6.9, 10, WHITE, WHITE);
  person(m, -17.4, 0.04, -2.2, 60, '#7a5fb0', '#39424f');
}

export const harbourSigns: Sign[] = [
  { text: 'UNDERSEA TOUR', at: [PIER.x, 3.17, -0.81], size: [4.6, 0.62], colour: '#f7f1e2' },
  { text: 'HARBOUR MASTER', at: [-6.6, 2.62, 1.0 - 8.7 + 1.27], size: [3, 0.34], colour: '#623d24' },
];
export const cargoSigns: Sign[] = [-1, 1].map((s) => ({ text: 'SERENDIB', at: [s * 2.155, 0.92, -2], size: [6.4, 0.72], colour: '#f2efe6', turn: s * 90 }));
