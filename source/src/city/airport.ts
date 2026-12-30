import * as THREE from 'three';
import { clayPot, DARK_TEAK, GOLD, INK, LEAF, LIGHT_LEAF, palm, PAPER, PINK, pot, STEEL, TEAK, WHITE } from './furniture';
import { LIGHT, type Massing, type Point, type Shade, type Pieces } from './massing';
import type { Finish } from './surfaces';
import { isChristmas } from './season';
import type { Sign } from './home';

/*
 * The island's coastal international airport, crafted to the same miniature density and warm Sri Lankan
 * architectural palette as Home, School, and the Clock Tower:
 * - Warm cream plaster, dressed sandstone courses & quoins, teak rafters & louvers, terracotta/slate roofs
 *   with standing seams, fascia boards, gutters, downpipes, and cell-gridded solar panels.
 * - Upper-deck waving gallery with fine iron railings, benches, and potted palms & bougainvillea.
 * - Slender fluted ATC tower with rusticated base, sunshaded windows, comms gallery, lattice radar & spire.
 * - Ribbed barrel-vault hangar with corrugated sliding doors, workshop interior, and valved fuel depot.
 * - Aircraft built with 32-segment LatheGeometry fuselages, flush concentric livery bands, 16-blade turbofans,
 *   oleo scissor-link landing gear, and sharp-creased airfoil wings.
 */

const CREAM = '#f2e6cf';
const PLASTER = '#efe5d2';
const STONE = '#cbb592';
const DEEP_STONE = '#b29870';
const FOOT = '#7d4634';
const ROOF = '#525d68';
const ROOF_CAP = '#3d4650';
const TILE = '#b85233';
const IRON = '#363c44';
const PIPE = '#8d969b';
const BRASS = '#d9a441';
const ASPHALT = '#33373e';
const SHOULDER = '#4b5058';
const APRON = '#9d988e';
const ROAD = '#787774';
const PLANE_WHITE = '#f5f2ea';
const TEAL = '#246f78';
const CRIMSON = '#a83338';
const ORANGE = '#dc5a2c';
const RED = '#c43a2e';
const YELLOW = '#e6b238';
const TYRE = '#23262b';
const DARK_GLASS = '#233342';
const SOLAR = '#1c2d49';
const GREEN = '#2da85c';
/** Unpainted wings, and the lines between plates. */
const WING = '#d8dde2';
const SEAM = '#aeb4b6';

export const airportFinish: Finish = {
  bevel: 0.03,
  // Only the larger blocks get soft edges, which keeps the whole airport light enough for a phone
  plain: 0.24,
  colours: {
    [CREAM]: 'plaster',
    [PLASTER]: 'plaster',
    [WHITE]: 'plaster',
    [PAPER]: 'paint',
    [PLANE_WHITE]: 'paint',
    [STONE]: 'stone',
    [DEEP_STONE]: 'stone',
    [FOOT]: 'plaster',
    [TEAK]: 'wood',
    [DARK_TEAK]: 'wood',
    [ROOF]: 'paint',
    [ROOF_CAP]: 'metal',
    [TILE]: 'tiles',
    [IRON]: 'metal',
    [STEEL]: 'metal',
    [PIPE]: 'metal',
    [BRASS]: 'metal',
    [ASPHALT]: 'stone',
    [SHOULDER]: 'stone',
    [APRON]: 'stone',
    [ROAD]: 'stone',
    [TYRE]: 'stone',
    [TEAL]: 'paint',
    [CRIMSON]: 'paint',
    [ORANGE]: 'paint',
    [RED]: 'paint',
    [YELLOW]: 'paint',
    [GOLD]: 'paint',
    [INK]: 'paint',
    [DARK_GLASS]: 'gloss',
    [SOLAR]: 'gloss',
    [LEAF]: 'leaf',
    [LIGHT_LEAF]: 'leaf',
    [PINK]: 'leaf',
    [GREEN]: 'gloss',
  },
};

/* ---------- Fine-Craft 3D Geometry Helpers ---------- */

/** High-resolution horizontal LatheGeometry along the X axis (nose at -x, tail at +x). */
export function xLathe(m: Massing, profile: readonly (readonly [r: number, x: number])[], cx: number, cy: number, cz: number, shade: Shade, sides = 28) {
  const g = new THREE.LatheGeometry(profile.map(([r, x]) => new THREE.Vector2(Math.max(0.001, r), x)), sides);
  g.rotateZ(-Math.PI / 2);
  g.computeVertexNormals();
  m.mesh(g, cx, cy, cz, shade);
}

/**
 * A fuselage, from nose to tail: its half width at each x. The rest is optional: how far its middle is lifted there,
 * how tall it is for its width, and how square (2 is round).
 */
export type Hull = readonly (readonly [r: number, x: number, lift?: number, tall?: number, square?: number])[];

/** The hull at one place. The curve through the given places never swings past them. */
function hullAt(hull: Hull, x: number) {
  const last = hull.length - 1;
  const i = Math.min(Math.max(hull.findIndex((p) => p[1] >= x) - 1, x >= hull[last]![1] ? last - 1 : 0), last - 1);
  const value = (n: number, k: number) => (k === 0 ? hull[n]![0] : (hull[n]![k + 1] ?? [0, 0, 1, 2][k]!));
  const rise = (n: number, k: number) => (n < 0 || n >= last ? 0 : (value(n + 1, k) - value(n, k)) / (hull[n + 1]![1] - hull[n]![1]));
  const lean = (n: number, k: number) => {
    if (n === 0) return rise(0, k);
    if (n === last) return rise(last - 1, k);
    const [a, b] = [rise(n - 1, k), rise(n, k)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const [from, to] = [hull[i]![1], hull[i + 1]![1]];
  const w = to - from;
  const t = THREE.MathUtils.clamp((x - from) / w, 0, 1);
  const [r, lift, tall, square] = [0, 1, 2, 3].map((k) => (1 + 2 * t) * (1 - t) ** 2 * value(i, k) + t * (1 - t) ** 2 * w * lean(i, k) + t * t * (3 - 2 * t) * value(i + 1, k) + t * t * (t - 1) * w * lean(i + 1, k)) as [number, number, number, number];
  /** A point on the skin, or a little above it. The angle counts from the top. */
  return (angle: number, over = 0): Point => {
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const bend = (v: number) => Math.sign(v) * Math.abs(v) ** (2 / square);
    return [x, lift + (r * tall + over) * bend(c), (r + over) * bend(s)];
  };
}

/** The skin of a fuselage or of an engine. */
export function hullBody(m: Massing, hull: Hull, cx: number, cy: number, cz: number, shade: Shade, sides = 32, [from, to]: readonly [number, number] = [hull[0]![1], hull[hull.length - 1]![1]], over = 0) {
  // Close together where it bends, far apart where it is straight
  const xs: number[] = [from];
  for (let i = 1; i < hull.length; i++) {
    const [a, b] = [hull[i - 1]!, hull[i]!];
    const plain = [0, 2, 3, 4].every((k) => Math.abs((a[k] ?? 0) - (b[k] ?? 0)) < 1e-6);
    const n = plain ? 1 : LIGHT ? 2 : 4;
    for (let k = 1; k <= n; k++) xs.push(a[1] + ((b[1] - a[1]) * k) / n);
  }
  const rings = [...new Set([...xs.filter((x) => x > from + 1e-3 && x < to - 1e-3), from, to])].sort((a, b) => a - b);
  m.at(cx, cy, cz, 0, (p) => p.loft(rings.map((x) => Array.from({ length: sides }, (_, i) => hullAt(hull, x)(((-i + 0.5) / sides) * Math.PI * 2, over))), shade));
}

/** Paint or glass that lies on a fuselage and follows its curve. The angles count down from the top of the hull. */
export function onHull(m: Massing, hull: Hull, cy: number, side: 1 | -1, [x0, x1]: readonly [number, number], [a0, a1]: readonly [number, number], shade: Shade, lean = 0, over = 0.012, glass = false) {
  const long = Math.ceil((x1 - x0) / 0.3 - 0.01);
  const round = Math.ceil((a1 - a0) / 14);
  const at = (i: number, j: number) => {
    // The lower edge can reach further back, as a windscreen does
    const [x, y, z] = hullAt(hull, x0 + ((x1 - x0) * i) / long + (lean * j) / round)(THREE.MathUtils.degToRad(a0 + ((a1 - a0) * j) / round), over);
    return [x, cy + y, side * z] as const;
  };
  const position: number[] = [];
  for (let i = 0; i < long; i++)
    for (let j = 0; j < round; j++) {
      const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      position.push(...(side > 0 ? [a, c, b, a, d, c] : [a, b, c, a, c, d]).flat());
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.computeVertexNormals();
  m.mesh(g, 0, 0, 0, shade, glass);
}

/** The thin lines where the plates of a fuselage meet. */
function plateLines(m: Massing, hull: Hull, cy: number, places: readonly number[]) {
  for (const x of places) for (const side of [-1, 1] as const) onHull(m, hull, cy, side, [x - 0.007, x + 0.007], [0, 180], SEAM, 0, 0.006);
}

/** Metal along the front edge of a wing. */
function frontEdge(m: Massing, rings: readonly (readonly Point[])[], shade: Shade) {
  const front = rings.map((r) => r.reduce((a, b) => (b[0] < a[0] ? b : a)));
  const thick = rings.map((r) => Math.max(...r.map((q) => q[1])) - Math.min(...r.map((q) => q[1])));
  for (let i = 0; i < rings.length - 1; i++) {
    const [a, b] = [front[i]!, front[i + 1]!].map(([x, y, z], k) => [x + thick[i + k]! * 0.2, y, z] as Point) as [Point, Point];
    m.rod(a, b, thick[i]! * 0.21, shade, thick[i + 1]! * 0.21, 8);
  }
}

/** The little wires at the back of a wing that let go of static electricity. */
function wicks(m: Massing, rings: readonly (readonly Point[])[], places: readonly number[]) {
  const back = rings.map((r) => new THREE.Vector3(...r.reduce((a, b) => (b[0] > a[0] ? b : a))));
  for (const t of places) {
    const i = Math.min(back.length - 2, Math.floor(t * (back.length - 1)));
    const { x, y, z } = back[i]!.clone().lerp(back[i + 1]!, t * (back.length - 1) - i);
    m.rod([x - 0.02, y, z], [x + 0.15, y - 0.012, z], 0.006, IRON, 0.004, 4);
  }
}

/** One propeller or fan blade that points up from the middle, twisted as real ones are. */
export function blade(m: Massing, turn: number, [from, to]: readonly [number, number], wide: number, shade: Shade, tip?: Shade, twist = 1) {
  const ring = (t: number): Point[] => {
    const r = from + (to - from) * t;
    const w = wide * (0.55 + 1.1 * t - 1.25 * t ** 3) * 0.5;
    const lean = (1.05 - 0.75 * t) * twist;
    return [[-1, 0], [0, 0.16], [1, 0], [0, -0.16]].map(([u, v]) => {
      const [x, z] = [u! * w * Math.sin(lean) + v! * w * Math.cos(lean), u! * w * Math.cos(lean) - v! * w * Math.sin(lean)];
      return [x, r * Math.cos(turn) - z * Math.sin(turn), r * Math.sin(turn) + z * Math.cos(turn)];
    });
  };
  const steps = [0, 0.3, 0.6, 0.86];
  crispLoft(m, steps.map(ring), shade);
  crispLoft(m, [ring(0.86), ring(1)], tip ?? shade);
}

/** A row of windows set flat into the fuselage, each in a thin frame. */
function portholes(m: Massing, hull: Hull, cy: number, side: 1 | -1, places: readonly number[], w: number, [top, foot]: readonly [number, number]) {
  for (const x of places) {
    onHull(m, hull, cy, side, [x - w / 2 - 0.018, x + w / 2 + 0.018], [top - 1.6, foot + 1.6], STEEL, 0, 0.016);
    onHull(m, hull, cy, side, [x - w / 2, x + w / 2], [top, foot], 1, 0, 0.022, true);
  }
}

/** A cabin door: its outline, the door, its handle and a small window. */
function cabinDoor(m: Massing, hull: Hull, cy: number, side: 1 | -1, x: number, w: number, [top, foot]: readonly [number, number]) {
  const deep = foot - top;
  onHull(m, hull, cy, side, [x - w / 2 - 0.022, x + w / 2 + 0.022], [top - 1.6, foot + 1.6], IRON, 0, 0.018);
  onHull(m, hull, cy, side, [x - w / 2, x + w / 2], [top, foot], PLANE_WHITE, 0, 0.026);
  onHull(m, hull, cy, side, [x - w * 0.22, x + w * 0.22], [top + deep * 0.2, top + deep * 0.42], 1, 0, 0.032, true);
  onHull(m, hull, cy, side, [x + w * 0.16, x + w * 0.36], [top + deep * 0.55, top + deep * 0.6], IRON, 0, 0.032);
}

/** Thin seams on the top of a wing: where the flaps and ailerons begin, and between them. `across` says where along the wing, from 0 to 1. */
function wingSeams(m: Massing, rings: readonly (readonly Point[])[], side: 1 | -1, across: readonly number[]) {
  // The upper side of the ring, from the edge at the back to the one in front
  const top = rings.map((r) => (side === 1 ? [...r].reverse() : r).slice(6).concat([side === 1 ? r[r.length - 1]! : r[0]!]).map((p) => new THREE.Vector3(...p)));
  const chord = [1, 0.78, 0.54, 0.32, 0.15, 0.05, 0];
  /** `u` goes from the front edge to the back one, `t` from the body to the tip. */
  const at = (t: number, u: number) => {
    const r = Math.min(top.length - 2, Math.floor(t * (top.length - 1)));
    const k = t * (top.length - 1) - r;
    const i = Math.max(0, chord.findIndex((c, n) => n < 6 && u <= c && u >= chord[n + 1]!));
    const f = (chord[i]! - u) / (chord[i]! - chord[i + 1]!);
    const on = (ring: THREE.Vector3[]) => ring[i]!.clone().lerp(ring[i + 1]!, f);
    return on(top[r]!).lerp(on(top[r + 1]!), k).add(new THREE.Vector3(0, 0.012, 0));
  };
  const position: number[] = [];
  const strip = (a: THREE.Vector3, b: THREE.Vector3, wide: THREE.Vector3) => {
    const [p, q, r, s] = [a.clone().sub(wide), a.clone().add(wide), b.clone().add(wide), b.clone().sub(wide)];
    // Whichever way round looks up
    const up = q.clone().sub(p).cross(r.clone().sub(p)).y > 0;
    for (const v of up ? [p, q, r, p, r, s] : [p, r, q, p, s, r]) position.push(v.x, v.y, v.z);
  };
  const n = (rings.length - 1) * 2;
  for (const u of [0.16, 0.74]) for (let i = 0; i < n; i++) strip(at((i + 0.02) / n, u), at((i + 1) / n - 0.001, u), new THREE.Vector3(0.011, 0, 0));
  for (const t of across) strip(at(t, 0.74), at(t, 0.985), new THREE.Vector3(0, 0, 0.011));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.computeVertexNormals();
  m.mesh(g, 0, 0, 0, '#8f989e');
}

/** Crisp, flat-shaded quad/ring loft (NO vertex merging across sharp architectural or trailing edges!). */
export function crispLoft(m: Massing, rings: readonly (readonly Point[])[], shade: Shade, capStart = true, capEnd = true) {
  const n = rings[0]!.length;
  const pos: number[] = [];
  const tri = (a: Point, b: Point, c: Point) => pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  for (let r = 0; r < rings.length - 1; r++) {
    const a = rings[r]!;
    const b = rings[r + 1]!;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      tri(a[i]!, b[i]!, b[j]!);
      tri(a[i]!, b[j]!, a[j]!);
    }
  }
  const cap = (ring: readonly Point[], flip: boolean) => {
    const c: Point = [
      ring.reduce((s, p) => s + p[0], 0) / n,
      ring.reduce((s, p) => s + p[1], 0) / n,
      ring.reduce((s, p) => s + p[2], 0) / n,
    ];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      if (flip) tri(c, ring[j]!, ring[i]!);
      else tri(c, ring[i]!, ring[j]!);
    }
  };
  if (capStart) cap(rings[0]!, true);
  if (capEnd) cap(rings[rings.length - 1]!, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  m.mesh(g, 0, 0, 0, shade);
}

/** Cambered airfoil cross-section ring in XY at a given Z, with crisp trailing & leading edges. */
function airfoil(xLead: number, chord: number, yCenter: number, thick: number, z: number, side: 1 | -1): Point[] {
  const u = [0, 0.05, 0.15, 0.32, 0.54, 0.78, 1.0, 0.78, 0.54, 0.32, 0.15, 0.05];
  const v = [0, -0.3, -0.42, -0.4, -0.3, -0.15, 0, 0.22, 0.46, 0.6, 0.54, 0.34];
  const pts: Point[] = u.map((t, i) => [xLead + t * chord, yCenter + v[i]! * thick, z]);
  return side === 1 ? pts.reverse() : pts;
}

/** Symmetric airfoil cross-section ring in XZ at a given Y (for vertical tail fins). */
function finAirfoil(xLead: number, chord: number, y: number, thick: number): Point[] {
  const u = [1.0, 0.72, 0.44, 0.18, 0.05, 0.0, 0.05, 0.18, 0.44, 0.72];
  const w = [0, 0.25, 0.45, 0.5, 0.34, 0.0, -0.34, -0.5, -0.45, -0.25];
  return u.map((t, i) => [xLead + t * chord, y, w[i]! * thick]);
}

/** Smooth horizontal rounded pad extruded vertically from y to y+h. */
function roundedPad(m: Massing, w: number, d: number, r: number, h: number, x: number, y: number, z: number, shade: Shade) {
  const [hw, hd] = [w / 2, d / 2];
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hd)
    .lineTo(hw - r, -hd)
    .quadraticCurveTo(hw, -hd, hw, -hd + r)
    .lineTo(hw, hd - r)
    .quadraticCurveTo(hw, hd, hw - r, hd)
    .lineTo(-hw + r, hd)
    .quadraticCurveTo(-hw, hd, -hw, hd - r)
    .lineTo(-hw, -hd + r)
    .quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 10 });
  g.rotateX(Math.PI / 2);
  g.computeVertexNormals();
  m.mesh(g, x, y + h, z, shade);
}

/** Curved-fillet taxiway connector between apron and runway. */
function curvedTaxiway(m: Massing, x: number, zApron: number, zRunway: number, width: number, y: number, h: number, shade: Shade) {
  const hw = width / 2;
  const f = 1.6;
  const len = zRunway - zApron;
  const s = new THREE.Shape();
  s.moveTo(-hw - f, 0)
    .quadraticCurveTo(-hw, 0, -hw, f)
    .lineTo(-hw, len - f)
    .quadraticCurveTo(-hw, len, -hw - f, len)
    .lineTo(hw + f, len)
    .quadraticCurveTo(hw, len, hw, len - f)
    .lineTo(hw, f)
    .quadraticCurveTo(hw, 0, hw + f, 0)
    .closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 8 });
  g.rotateX(Math.PI / 2);
  g.computeVertexNormals();
  m.mesh(g, x, y + h, zApron, shade);
}

/** Home-style detailed photovoltaic solar panel with aluminum rails, silver frame, dark cells & 6x4 cell grid! */
function solarBank(m: Massing, x: number, y: number, z: number, count: number, pitch: number) {
  const span = count * 1.56;
  for (const d of [-0.32, 0.32]) {
    m.of('metal').rod([x - span / 2, y + 0.02 - d * Math.sin(pitch), z + d], [x + span / 2, y + 0.02 - d * Math.sin(pitch), z + d], 0.022, STEEL).of();
  }
  for (let i = 0; i < count; i++) {
    const px = x - span / 2 + 0.78 + i * 1.56;
    m.of('metal')
      .tilted(1.46, 0.045, 1.06, px, y + 0.07, z, pitch, '#b9c1c6')
      .of('gloss')
      .tilted(1.38, 0.02, 0.98, px, y + 0.096, z + 0.012, pitch, SOLAR);
    for (let c = 1; c < 6; c++) m.tilted(0.012, 0.004, 0.98, px - 0.69 + c * 0.23, y + 0.11, z + 0.018, pitch, '#7d8ea3');
    for (let r = 1; r < 4; r++) m.tilted(1.38, 0.004, 0.012, px, y + 0.11 - (r - 2) * 0.11, z + 0.018 + (r - 2) * 0.23, pitch, '#7d8ea3');
    m.of();
  }
}

/** Framed architectural window with stone sill, lintel, and fine muntin bars (matching Home & Clock Tower). */
function framedWindow(m: Massing, w: number, h: number, x: number, y: number, z: number, out: 1 | -1, cols = 2) {
  m.window(w, h, x, y, z + out * 0.02);
  m.box(w + 0.24, 0.09, 0.22, x, y - 0.09, z + out * 0.05, STONE);
  m.box(w + 0.2, 0.1, 0.18, x, y + h, z + out * 0.04, STONE);
  for (const sx of [-w / 2 - 0.05, w / 2 + 0.05]) m.box(0.1, h, 0.14, x + sx, y, z + out * 0.03, PAPER);
  for (let c = 1; c < cols; c++) m.box(0.04, h, 0.05, x - w / 2 + (w * c) / cols, y, z + out * 0.05, IRON);
  m.box(w, 0.04, 0.05, x, y + h * 0.58, z + out * 0.05, IRON);
}

/** Fine wrought-iron balustrade run between two points with balusters every ~0.28m and teak/iron top rail. */
function ironRailing(m: Massing, x1: number, z1: number, x2: number, z2: number, y: number, h = 0.68, topShade: Shade = TEAK) {
  const dist = Math.hypot(x2 - x1, z2 - z1);
  const steps = Math.max(2, Math.round(dist / 0.28));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    m.cylinder(0.02, 0.022, h - 0.05, x1 + (x2 - x1) * t, y, z1 + (z2 - z1) * t, IRON, 6);
  }
  m.rod([x1, y + h - 0.04, z1], [x2, y + h - 0.04, z2], 0.035, topShade, 0.035, 8);
  m.rod([x1, y + 0.12, z1], [x2, y + 0.12, z2], 0.02, IRON, 0.02, 6);
}

/** Outdoor wooden airport bench with iron legs. */
function bench(m: Massing, x: number, y: number, z: number, turn = 0) {
  m.at(x, y, z, turn, (b) => {
    for (const sx of [-0.52, 0.52]) {
      b.box(0.06, 0.34, 0.38, sx, 0, 0, IRON);
      b.rod([sx, 0.32, -0.16], [sx, 0.68, -0.22], 0.028, IRON);
    }
    for (const sz of [-0.12, 0, 0.12]) b.box(1.3, 0.04, 0.09, 0, 0.34, sz, TEAK);
    for (const sy of [0.48, 0.62]) b.tilted(1.3, 0.08, 0.035, 0, sy, -0.19, -0.16, TEAK);
  });
}

/** Alternating black-and-white / yellow-and-white painted airport kerbstones along a line. */
function kerbLine(m: Massing, x1: number, x2: number, y: number, z: number, accent: Shade = INK) {
  const seg = 0.85;
  const n = Math.floor((x2 - x1) / seg);
  for (let i = 0; i < n; i++) {
    m.box(seg - 0.02, 0.1, 0.16, x1 + (i + 0.5) * seg, y, z, i % 2 ? PAPER : accent);
  }
}

/* ---------- Fine-Tuned Tropical-Modern Terminal Building (Zero Internal or Aircraft Overlap!) ---------- */

function terminal(m: Massing) {
  const [cx, cz] = [-14.8, -11.5];

  // Stepped stone podium & alternating painted airport kerbstones along airside & landside curbs
  roundedPad(m, 32.4, 10.6, 1.0, 0.24, cx, 0, cz, STONE);
  kerbLine(m, cx - 15.2, cx + 15.2, 0.18, cz + 5.22, YELLOW);
  kerbLine(m, cx - 15.2, cx + 15.2, 0.18, cz - 5.22, INK);

  // 1. East & West Concourse Wings (abutting Central Hall cleanly at cx ± 4.6 with ZERO overlap!)
  for (const side of [-1, 1] as const) {
    const wx = cx + side * 9.85; // spans [cx + 4.6, cx + 15.1]
    m.box(10.5, 4.05, 6.4, wx, 0.24, cz, CREAM);
    m.box(10.58, 0.34, 6.52, wx, 0.24, cz, FOOT);
    m.box(10.62, 0.18, 6.56, wx, 4.15, cz, STONE);

    // Rusticated corner stone quoins ONLY on the outer wing corners
    for (const sz of [-1, 1] as const) {
      for (let q = 0; q < 7; q++) {
        m.box(q % 2 ? 0.5 : 0.34, 0.44, q % 2 ? 0.34 : 0.5, wx + side * 5.08, 0.62 + q * 0.5, cz + sz * 3.08, STONE);
      }
    }

    // Airside & landside multi-pane curtain-wall bays separated by dressed stone pilasters
    for (let b = 0; b < 4; b++) {
      const bx = wx - 3.6 + b * 2.4;
      for (const fz of [1, -1] as const) {
        m.window(1.86, 2.75, bx, 0.76, cz + fz * 3.21);
        m.box(1.96, 0.1, 0.2, bx, 0.66, cz + fz * 3.24, STONE);
        for (const mx of [-0.46, 0.46]) m.box(0.045, 2.75, 0.06, bx + mx, 0.76, cz + fz * 3.25, IRON);
        for (const my of [1.68, 2.62]) m.box(1.86, 0.045, 0.06, bx, my, cz + fz * 3.25, IRON);
        if (b < 3) m.box(0.34, 3.55, 0.26, bx + 1.2, 0.58, cz + fz * 3.18, STONE);
      }
    }

    // Upper Waving Gallery / Observation Terrace (stops cleanly at cx ± 4.65 against Central Hall wall!)
    m.box(10.55, 0.16, 6.7, wx + side * 0.05, 4.28, cz, '#c89b6e');
    const rInner = cx + side * 4.85;
    const rOuter = wx + side * 5.18;
    ironRailing(m, Math.min(rInner, rOuter), cz + 3.22, Math.max(rInner, rOuter), cz + 3.22, 4.44, 0.68, TEAK);
    ironRailing(m, rOuter, cz - 3.1, rOuter, cz + 3.22, 4.44, 0.68, TEAK);
    for (const px of [wx, rOuter]) {
      m.box(0.28, 0.82, 0.28, px, 4.44, cz + 3.22, PAPER).box(0.36, 0.07, 0.36, px, 5.26, cz + 3.22, STONE).globe(0.13, px, 5.44, cz + 3.22, PAPER);
    }
    bench(m, wx - side * 1.4, 4.44, cz + 2.35, 0);
    pot(m, wx + side * 3.8, 4.44, cz + 2.6, 0.9, PINK);
    palm(m, wx - side * 3.2, 4.44, cz + 2.6, 0.82, 12);

    // Pitched pavilion canopy over rear half of each wing (stops cleanly before Central Hall wall — ZERO roof overlap!)
    const ry = 4.44;
    const rz = cz - 0.7;
    const rw = 10.1;
    const rxCenter = cx + side * (4.72 + rw / 2); // starts at cx ± 4.72, completely outside Central Hall (cx ± 4.6)!
    m.box(rw - 0.2, 1.15, 4.1, rxCenter, ry, rz, CREAM);
    for (let w = 0; w < 4; w++) framedWindow(m, 1.32, 0.68, rxCenter - 3.45 + w * 2.3, ry + 0.28, rz + 2.06, 1, 2);
    m.roof(rw, 1.5, 5.2, rxCenter, ry + 1.15, rz, TILE);
    for (let t = 0; t < 22; t++) {
      m.rod([rxCenter - rw / 2 + 0.2 + t * 0.44, ry + 2.63, rz], [rxCenter - rw / 2 + 0.58 + t * 0.44, ry + 2.65, rz], 0.12, '#9e4124', 0.135, 10);
    }
    for (const ez of [rz + 2.58, rz - 2.58]) {
      m.box(rw, 0.16, 0.06, rxCenter, ry + 1.04, ez, PAPER);
      m.rod([rxCenter - rw / 2, ry + 1.12, ez + Math.sign(ez - rz) * 0.08], [rxCenter + rw / 2, ry + 1.12, ez + Math.sign(ez - rz) * 0.08], 0.065, PIPE);
      for (let r = 0; r < 10; r++) m.box(0.08, 0.1, 0.42, rxCenter - 4.3 + r * 0.95, ry + 1.02, ez - Math.sign(ez - rz) * 0.18, DARK_TEAK);
    }
    const pitch = Math.atan2(1.5, 2.6);
    // Crisp white gable bargeboard on the outer wing end
    const outerGableX = rxCenter + side * (rw / 2 - 0.03);
    for (const gs of [-1, 1] as const) {
      m.tilted(0.07, 0.18, 3.0, outerGableX, ry + 1.88, rz + gs * 1.3, gs * pitch, PAPER);
    }
    const dx = wx + side * 5.18;
    m.tube([[dx, ry + 1.08, rz - 2.65], [dx, ry + 0.8, rz - 2.35], [dx, 0.3, rz - 2.2]], 0.048, PIPE, 20);
    solarBank(m, rxCenter, ry + 1.94, rz + 1.2, 4, pitch);
  }

  // 2. Grand Central Departure Hall (x ∈ [cx - 4.6, cx + 4.6], taller than wings so its eaves overhang cleanly above!)
  m.box(9.2, 6.25, 7.6, cx, 0.24, cz, CREAM);
  m.box(9.36, 0.38, 7.8, cx, 0.24, cz, FOOT);
  m.box(9.44, 0.22, 7.9, cx, 3.55, cz, STONE);
  m.box(9.52, 0.26, 8.0, cx, 6.36, cz, STONE);

  for (const fz of [1, -1] as const) {
    for (const bx of [-2.75, 0, 2.75]) {
      m.window(2.05, 2.55, cx + bx, 0.78, cz + fz * 3.81);
      m.box(2.2, 0.12, 0.24, cx + bx, 0.68, cz + fz * 3.84, STONE);
      for (const mx of [-0.66, 0, 0.66]) m.box(0.045, 2.55, 0.06, cx + bx + mx, 0.78, cz + fz * 3.85, IRON);
      m.box(2.05, 0.05, 0.06, cx + bx, 2.1, cz + fz * 3.85, IRON);

      const wy = 4.08;
      const wr = 0.88;
      m.window(wr * 2, 1.15, cx + bx, wy, cz + fz * 3.81);
      m.window(wr * 1.45, wr * 0.68, cx + bx, wy + 1.15, cz + fz * 3.81);
      m.box(wr * 2 + 0.3, 0.12, 0.24, cx + bx, wy - 0.12, cz + fz * 3.84, STONE);
      for (const sx of [-wr - 0.08, wr + 0.08]) m.box(0.16, 1.15, 0.18, cx + bx + sx, wy, cz + fz * 3.84, STONE);
      for (let v = 0; v < 7; v++) {
        const a = (Math.PI * (v + 0.5)) / 7;
        m.box(0.22, 0.22, 0.2 + (v === 3 ? 0.07 : 0), cx + bx + Math.cos(a) * (wr + 0.08), wy + 1.05 + Math.sin(a) * (wr + 0.08), cz + fz * 3.84, STONE);
      }
      m.box(0.045, 1.15 + wr * 0.6, 0.06, cx + bx, wy, cz + fz * 3.86, IRON);
      m.box(wr * 2, 0.045, 0.06, cx + bx, wy + 0.72, cz + fz * 3.86, IRON);
    }
    for (const px of [-4.25, -1.38, 1.38, 4.25]) m.box(0.42, 5.8, 0.32, cx + px, 0.6, cz + fz * 3.78, STONE);
  }

  // The central roof is 9.42 wide, so it stays clear of the wing roofs on both sides
  m.roof(9.42, 2.35, 9.4, cx, 6.62, cz, TILE);
  const centralPitch = Math.atan2(2.35, 4.7);
  for (const gx of [cx - 4.68, cx + 4.68]) {
    for (const gs of [-1, 1] as const) {
      m.tilted(0.08, 0.2, 5.26, gx, 7.76, cz + gs * 2.35, gs * centralPitch, PAPER);
    }
  }
  for (let t = 0; t < 21; t++) {
    m.rod([cx - 4.5 + t * 0.43, 8.95, cz], [cx - 4.12 + t * 0.43, 8.97, cz], 0.14, '#9e4124', 0.155, 12);
  }
  for (const ez of [cz + 4.68, cz - 4.68]) {
    m.box(9.42, 0.2, 0.07, cx, 6.48, ez, PAPER);
    m.rod([cx - 4.74, 6.58, ez + Math.sign(ez - cz) * 0.09], [cx + 4.74, 6.58, ez + Math.sign(ez - cz) * 0.09], 0.075, PIPE);
    for (let r = 0; r < 11; r++) m.box(0.09, 0.12, 0.55, cx - 4.5 + r * 0.9, 6.44, ez - Math.sign(ez - cz) * 0.22, DARK_TEAK);
  }
  // Rooftop ventilation cupola sitting ABOVE the central ridge (base starts at y = 8.55, walls outside roof slope)
  m.box(2.5, 0.72, 1.8, cx, 8.62, cz, CREAM).box(2.7, 0.12, 2.0, cx, 8.6, cz, STONE);
  m.window(1.8, 0.4, cx, 8.78, cz + 0.91).window(1.8, 0.4, cx, 8.78, cz - 0.91);
  m.roof(3.0, 0.65, 2.3, cx, 9.34, cz, TILE);
  m.turned([[0.12, 0], [0.15, 0.1], [0.06, 0.28], [0.02, 0.55]], cx, 9.96, cz, BRASS, 10).ball(0.08, cx, 10.54, cz, BRASS);

  // Airside & Landside Projecting Portico Canopies
  for (const fz of [1, -1] as const) {
    const pz = cz + fz * 4.75;
    m.box(8.8, 0.14, 1.9, cx, 3.32, pz, ROOF_CAP);
    m.box(8.5, 0.08, 1.7, cx, 3.24, pz, TEAK);
    m.box(8.9, 0.12, 0.08, cx, 3.34, pz + fz * 0.95, PAPER);
    m.box(6.7, 0.74, 0.1, cx, 3.48, pz + fz * 0.97, TEAL).box(6.8, 0.06, 0.14, cx, 4.22, pz + fz * 0.97, BRASS);
    for (const kx of [-3.8, -1.35, 1.35, 3.8]) {
      m.cylinder(0.1, 0.12, 3.0, cx + kx, 0.24, pz + fz * 0.72, IRON, 10);
      m.cylinder(0.16, 0.18, 0.35, cx + kx, 0.24, pz + fz * 0.72, STONE, 10);
      m.rod([cx + kx, 3.44, pz + fz * 0.78], [cx + kx, 4.35, cz + fz * 3.85], 0.028, IRON);
    }
    for (const dx of [-0.58, 0.58]) {
      m.box(1.05, 2.25, 0.12, cx + dx, 0.24, cz + fz * 3.88, TEAK);
      m.window(0.76, 1.65, cx + dx, 0.62, cz + fz * 3.93);
      m.ball(0.045, cx + dx - Math.sign(dx) * 0.38, 1.25, cz + fz * 3.98, BRASS);
    }
    for (const lx of [-2.55, 2.55]) {
      m.rod([cx + lx, 2.35, cz + fz * 3.86], [cx + lx, 2.45, cz + fz * 4.12], 0.025, IRON);
      m.box(0.18, 0.28, 0.18, cx + lx, 2.12, cz + fz * 4.12, IRON).window(0.12, 0.18, cx + lx, 2.17, cz + fz * 4.22);
    }
  }

  // Potted palms, flowering pots & benches placed cleanly on the sidewalk clear of jet bridges & aircraft
  for (const px of [cx - 14.8, cx - 5.2, cx + 5.2, cx + 14.8]) {
    palm(m, px, 0.24, cz + 4.35, 1.0, 14);
    pot(m, px + (px < cx ? 0.85 : -0.85), 0.24, cz + 4.55, 0.82, GOLD);
  }
  bench(m, cx - 11.4, 0.24, cz + 4.2, 0);
  bench(m, cx + 11.4, 0.24, cz + 4.2, 0);

  // TWO Telescopic Jet Bridges connected to the wing concourses (z = cz + 3.95 = -7.55)
  const jetBridge = (jx: number) => {
    const jz = cz + 3.95; // cleanly attached to the wing airside facade (cz + 3.2), well inside podium (cz + 5.3)
    m.box(1.1, 2.6, 0.9, jx, 0.8, cz + 3.45, CREAM); // short link corridor from concourse wall into rotunda
    m.cylinder(0.92, 0.98, 3.55, jx, 0.24, jz, CREAM, 16);
    m.cylinder(1.0, 1.0, 0.32, jx, 0.24, jz, FOOT, 16);
    for (let a = 0; a < 5; a++) {
      m.at(jx, 2.0, jz, -60 + a * 30, (r) => r.window(0.4, 0.8, 0, 0, 0.94));
    }
    m.cylinder(1.08, 1.04, 0.18, jx, 3.78, jz, ROOF_CAP, 16);
    m.turned([[1.08, 0], [0.2, 0.32], [0, 0.35]], jx, 3.96, jz, ROOF, 16);

  };
  jetBridge(BRIDGES.jet.at[0]);
  jetBridge(BRIDGES.prop.at[0]);
  // The door people from the large plane walk to
  m.box(1.25, 2.3, 0.1, -1.7, 0.24, cz + 3.28, TEAK).window(0.85, 1.5, -1.7, 0.6, cz + 3.35);
  m.box(1.9, 0.09, 0.95, -1.7, 2.66, cz + 3.66, TEAL).box(1.9, 0.04, 0.97, -1.7, 2.75, cz + 3.66, PAPER);
}

/** Where each walkway hangs on the terminal, and how far it turns (degrees) and reaches to meet its plane. */
export const BRIDGES = { jet: { at: [-7.75, -7.2], turn: 31, reach: 3.55 }, prop: { at: [-21.85, -7.2], turn: -35, reach: 3.6 } } as const;

/** The part of a walkway that swings, drawn along +z. */
export function bridgeArm(jb: Massing, length: number) {
  jb.box(1.12, 1.32, length * 0.55, 0, 1.15, length * 0.28, PLANE_WHITE);
  jb.box(1.22, 1.4, length * 0.52, 0, 1.11, length * 0.74, STEEL);
  jb.box(1.28, 0.09, length + 0.08, 0, 2.49, length * 0.5, ROOF_CAP);
  for (let rz = 0.35; rz < length - 0.15; rz += 0.42) {
    jb.box(1.27, 1.42, 0.045, 0, 1.1, rz, IRON);
  }
  for (const wz of [length * 0.3, length * 0.62, length * 0.84]) {
    jb.window(0.3, 0.48, 0.62, 1.52, wz, 'side');
    jb.window(0.3, 0.48, -0.62, 1.52, wz, 'side');
  }
  // Service stairs on the outer (-x) side, clear of the aircraft nose
  for (let s = 0; s < 6; s++) {
    jb.box(0.28, 0.05, 0.2, -0.8, 0.22 + s * 0.18, length - 1.45 + s * 0.18, IRON);
  }
  jb.rod([-0.93, 0.22, length - 1.5], [-0.93, 1.28, length - 0.38], 0.024, IRON);
  jb.rod([-0.93, 0.68, length - 1.5], [-0.93, 1.76, length - 0.38], 0.024, YELLOW);

  // Rubber accordion docking collar
  for (const dz of [0.04, 0.14, 0.24]) jb.box(1.28, 1.44, 0.07, 0, 1.09, length + dz, TYRE);

  for (const sx of [-0.32, 0.32]) jb.cylinder(0.085, 0.1, 1.02, sx, 0.16, length - 0.45, IRON, 10);
  jb.box(1.1, 0.12, 0.4, 0, 0.14, length - 0.45, YELLOW);
  for (const wx of [-0.44, 0.44]) {
    for (const [r, w, c] of [[0.17, 0.13, TYRE], [0.085, 0.15, STEEL]] as const) jb.mesh(new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2), wx, 0.18, length - 0.45, c);
  }
}

/* ---------- Fine-Tuned ATC Control Tower (Matching Clock Tower Craft!) ---------- */

const [TX, TZ] = [6.8, -11.3] as const;

function controlTower(m: Massing) {
  const [tx, tz] = [TX, TZ];

  // Stepped dressed-stone plinth (like Clock Tower!)
  for (const [w, d, y] of [[7.6, 6.4, 0], [7.0, 5.8, 0.18]] as const) m.box(w, 0.18, d, tx, y, tz, STONE);

  // Operations Base Building with rusticated masonry courses, corner quoins & sloping sunshades
  m.box(6.2, 2.85, 5.0, tx, 0.36, tz, CREAM);
  m.box(6.26, 0.34, 5.06, tx, 0.36, tz, FOOT);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    for (let i = 0; i < 5; i++) {
      m.box(i % 2 ? 0.48 : 0.34, 0.42, i % 2 ? 0.34 : 0.48, tx + sx * 2.94, 0.74 + i * 0.48, tz + sz * 2.34, STONE);
    }
  }
  m.box(6.55, 0.2, 5.35, tx, 3.2, tz, STONE).box(6.35, 0.14, 5.15, tx, 3.4, tz, CREAM);

  // Framed windows with tropical sloping sunshades on stone brackets (airside & landside)
  for (const wx of [-1.85, 0, 1.85]) {
    framedWindow(m, 1.15, 1.25, tx + wx, 1.22, tz + 2.5, 1, 2);
    m.tilted(1.45, 0.06, 0.55, tx + wx, 2.66, tz + 2.74, 0.38, TILE);
    for (const bx of [-0.58, 0.58]) m.box(0.08, 0.24, 0.34, tx + wx + bx, 2.42, tz + 2.62, STONE);
  }
  for (const wx of [-1.6, 1.6]) framedWindow(m, 1.15, 1.25, tx + wx, 1.22, tz - 2.5, -1, 2);
  // Teak operations door on landside with brass handles & lantern
  m.box(1.15, 2.0, 0.16, tx, 0.36, tz - 2.52, TEAK).box(1.36, 0.16, 0.32, tx, 2.36, tz - 2.56, STONE);
  m.ball(0.045, tx + 0.12, 1.3, tz - 2.62, BRASS).ball(0.045, tx - 0.12, 1.3, tz - 2.62, BRASS);

  // Rooftop balustrade around base building + detailed AC condenser units with fan grilles!
  ironRailing(m, tx - 3.0, tz + 2.45, tx + 3.0, tz + 2.45, 3.54, 0.58, IRON);
  for (const az of [-1.2, 0.2]) {
    m.box(0.75, 0.58, 0.52, tx + 2.35, 3.54, tz + az, PAPER);
    m.cylinder(0.2, 0.2, 0.04, tx + 2.35, 4.12, tz + az, IRON, 12);
  }

  // Slender, graceful octagonal/fluted concrete shaft (1.35m waist — delicate Clock-Tower proportions!)
  m.turned(
    [
      [1.75, 0],
      [1.52, 0.8],
      [1.36, 2.6],
      [1.28, 4.8],
      [1.34, 6.8],
      [1.62, 8.2],
      [2.05, 8.85],
    ],
    tx,
    3.54,
    tz,
    CREAM,
    16,
  );
  // 8 crisp architectural stone ribs & narrow framed stairwell windows up the shaft
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const [ca, sa] = [Math.cos(a), Math.sin(a)];
    m.tube(
      [
        [tx + ca * 1.72, 3.6, tz + sa * 1.72],
        [tx + ca * 1.32, 8.3, tz + sa * 1.32],
        [tx + ca * 1.98, 12.3, tz + sa * 1.98],
      ],
      0.075,
      STONE,
      16,
    );
  }
  for (const wy of [4.8, 6.5, 8.2, 10.4]) {
    framedWindow(m, 0.44, 0.95, tx, wy, tz + 1.36, 1, 1);
  }

  // Mid-level Microwave Comms Gallery at y = 9.6 with fine iron railing & 2 microwave drum dishes!
  m.cylinder(2.08, 1.48, 0.24, tx, 9.45, tz, STONE, 16);
  m.cylinder(2.14, 2.14, 0.12, tx, 9.69, tz, CREAM, 16);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const b = ((i + 1) * Math.PI) / 8;
    ironRailing(m, tx + Math.cos(a) * 2.04, tz + Math.sin(a) * 2.04, tx + Math.cos(b) * 2.04, tz + Math.sin(b) * 2.04, 9.81, 0.56, IRON);
  }
  for (const turn of [35, -55]) {
    m.at(tx, 10.1, tz, turn, (d) => {
      d.at(0, 0, 2.18, 0, (drum) => {
        drum.tilted(0.52, 0.52, 0.18, 0, 0, 0, 0, PAPER);
        drum.cylinder(0.28, 0.28, 0.14, 0, -0.07, 0.08, PAPER, 14);
      });
    });
  }

  // Stepped stone brackets carrying the Main Observation Catwalk at y = 12.4 (just like Clock Tower's balcony!)
  for (let i = 0; i < 8; i++) {
    m.at(tx, 12.0, tz, i * 45, (b) => b.box(0.22, 0.36, 0.72, 0, 0, 2.05, STONE).box(0.22, 0.28, 0.42, 0, -0.26, 1.85, STONE));
  }
  m.cylinder(2.85, 2.1, 0.24, tx, 12.32, tz, STONE, 16);
  m.cylinder(2.94, 2.94, 0.14, tx, 12.56, tz, CREAM, 16);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const b = ((i + 1) * Math.PI) / 8;
    ironRailing(m, tx + Math.cos(a) * 2.82, tz + Math.sin(a) * 2.82, tx + Math.cos(b) * 2.82, tz + Math.sin(b) * 2.82, 12.7, 0.62, IRON);
  }

  // Crisp 8-Sided Outward-Sloped ATC Glass Cab (y = 12.7 to 14.75) with fine 0.045m dark iron mullions & horizontal visor
  m.cylinder(1.94, 1.94, 0.1, tx, 12.7, tz, '#4a4f57', 8).cylinder(0.32, 0.32, 1.95, tx, 12.7, tz, '#5d646d', 8);
  // Desks with screens all round, two controllers, and a lamp over them
  for (let i = 0; i < 8; i++) {
    m.at(tx, 12.8, tz, i * 45 + 22.5, (c) => {
      c.box(1.2, 0.46, 0.5, 0, 0, 1.44, '#6b4a33').box(1.26, 0.05, 0.56, 0, 0.46, 1.44, '#cfc6b4');
      if (i % 2 === 0) for (const sx of [-0.32, 0.26]) c.box(0.44, 0.32, 0.04, sx, 0.54, 1.5, INK).window(0.38, 0.26, sx, 0.57, 1.47);
      c.rod([0, 0.1, 1.84], [0, 1.8, 2.24], 0.022, IRON, 0.022, 5).rod([0.78, -0.06, 1.8], [0.98, 1.94, 2.28], 0.05, IRON, 0.05, 6);
      c.box(1.6, 0.06, 0.2, 0, 1.6, 2.2, IRON);
    });
  }
  m.window(1.5, 0.06, tx, 14.5, tz + 0.5).window(1.5, 0.06, tx, 14.5, tz - 0.5);
  person(m, tx + 0.62, 12.8, tz + 0.72, 20, PAPER);
  person(m, tx - 0.7, 12.8, tz + 0.62, -40, '#3b7dd8', '#39424f', true);

  // Overhanging standing-seam octagonal roof with white eave fascia, teak soffit & upper equipment deck
  m.cylinder(3.18, 3.12, 0.12, tx, 14.72, tz, PAPER, 8);
  m.cylinder(3.05, 3.05, 0.08, tx, 14.66, tz, TEAK, 8);
  m.cylinder(1.55, 3.22, 0.68, tx, 14.84, tz, ROOF, 8);
  for (let i = 0; i < 8; i++) {
    m.at(tx, 14.84, tz, i * 45, (r) => r.rod([0, 0.04, 3.18], [0, 0.7, 1.52], 0.035, ROOF_CAP));
  }
  m.cylinder(1.62, 1.62, 0.16, tx, 15.5, tz, STONE, 8);

  // Open-Lattice Steel Radar Pedestal + Curved Ribbed ASR Parabolic Radar Dish + Geodesic Radome + Spire!
  const rx = tx - 0.55;
  const rz = tz + 0.15;
  for (const [lx, lz] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]] as const) {
    m.rod([rx + lx, 15.66, rz + lz], [rx + lx * 0.7, 16.55, rz + lz * 0.7], 0.025, IRON);
  }
  m.box(0.42, 0.12, 0.42, rx, 16.55, rz, IRON);
  // White weather radome sphere on stone collar
  m.cylinder(0.38, 0.42, 0.26, tx + 0.58, 15.66, tz + 0.48, STONE, 14);
  m.globe(0.48, tx + 0.58, 16.28, tz + 0.48, PLANE_WHITE);

  // Delicate red-and-white striped communications spire + VHF dipole crossbars + anemometer reaching y = 19.6
  const mx = tx + 0.55;
  const mz = tz - 0.52;
  for (let s = 0; s < 6; s++) {
    m.cylinder(0.055 - s * 0.006, 0.062 - s * 0.006, 0.62, mx, 15.66 + s * 0.62, mz, s % 2 ? RED : PLANE_WHITE, 8);
  }
  for (const cy of [16.9, 18.1]) {
    m.rod([mx - 0.38, cy, mz], [mx + 0.38, cy, mz], 0.016, IRON);
    m.rod([mx, cy - 0.14, mz - 0.38], [mx, cy + 0.14, mz - 0.38], 0.014, IRON);
    m.rod([mx, cy - 0.14, mz + 0.38], [mx, cy + 0.14, mz + 0.38], 0.014, IRON);
  }
  m.globe(0.1, mx, 19.44, mz, RED);
}

/* ---------- Fine-Tuned Ribbed Steel-Arch Hangar & Valved Fuel Depot ---------- */

function hangarAndFuel(m: Massing) {
  const [hx, hz] = [21.6, -11.3];

  roundedPad(m, 15.6, 9.8, 0.7, 0.2, hx, 0, hz, STONE);

  // Lower masonry dado wall (FOOT) + corrugated cream/steel walls + arched barrel-vault roof with standing seams!
  const archW = 14.0;
  const wallH = 3.7;
  const archRise = 2.3;
  // Hollow, so visitors can look in past the open doors
  const arch = (half: number, wall: number, rise: number) =>
    new THREE.Shape().moveTo(-half, 0).lineTo(-half, wall).quadraticCurveTo(0, wall + rise * 2, half, wall).lineTo(half, 0).closePath();
  const push = (shape: THREE.Shape, depth: number, z: number, shade: Shade) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 24 });
    g.computeVertexNormals();
    m.mesh(g, hx, 0.2, z, shade);
  };
  const shell = arch(archW / 2, wallH, archRise);
  shell.holes.push(new THREE.Path(arch(archW / 2 - 0.2, wallH, archRise - 0.12).getPoints(24)));
  push(shell, 8.3, hz - 4.15, CREAM);
  push(arch(archW / 2 - 0.1, wallH, archRise - 0.06), 0.15, hz - 4.15, CREAM);
  // The front above the doors
  const gable = new THREE.Shape().moveTo(-archW / 2 + 0.1, wallH).quadraticCurveTo(0, wallH + archRise * 2 - 0.12, archW / 2 - 0.1, wallH).closePath();
  push(gable, 0.15, hz + 4, CREAM);
  for (const side of [-1, 1] as const) {
    m.box(0.12, 0.55, 8.36, hx + side * (archW / 2 + 0.02), 0.2, hz, FOOT);
    m.box(0.9, 0.55, 0.12, hx + side * (archW / 2 - 0.4), 0.2, hz + 4.12, FOOT);
  }
  m.box(archW - 0.4, 0.04, 8.1, hx, 0.2, hz, APRON);

  // Dark standing-seam arched roof overhang + 9 crisp standing-seam ribs + side gutters & downpipes!
  const cap = new THREE.Shape();
  cap.moveTo(-archW / 2 - 0.28, wallH - 0.12)
    .quadraticCurveTo(0, wallH + archRise * 2 + 0.34, archW / 2 + 0.28, wallH - 0.12)
    .lineTo(archW / 2 + 0.06, wallH - 0.26)
    .quadraticCurveTo(0, wallH + archRise * 2 + 0.04, -archW / 2 - 0.06, wallH - 0.26)
    .closePath();
  const roofSkin = new THREE.ExtrudeGeometry(cap, { depth: 8.8, bevelEnabled: false, curveSegments: 24 });
  roofSkin.translate(0, 0, -4.4);
  roofSkin.computeVertexNormals();
  m.mesh(roofSkin, hx, 0.2, hz, ROOF);

  for (let i = 0; i < 9; i++) {
    const rz = hz - 4.2 + (i / 8) * 8.4;
    const rib = new THREE.ExtrudeGeometry(cap, { depth: 0.12, bevelEnabled: false, curveSegments: 20 });
    rib.translate(0, 0, -0.06);
    rib.computeVertexNormals();
    m.mesh(rib, hx, 0.25, rz, ROOF_CAP);
  }
  for (const side of [-1, 1] as const) {
    const gx = hx + side * (archW / 2 + 0.26);
    m.rod([gx, wallH + 0.08, hz - 4.4], [gx, wallH + 0.08, hz + 4.4], 0.07, PIPE);
    m.tube([[gx, wallH + 0.04, hz - 4.1], [gx - side * 0.18, wallH - 0.3, hz - 4.1], [gx - side * 0.2, 0.25, hz - 4.1]], 0.048, PIPE, 16);
    // Framed side workshop windows
    for (const wz of [-2.4, 0, 2.4]) framedWindow(m, 1.35, 1.15, hx + side * (archW / 2 + 0.01), 1.45, hz + wz, 1, 2);
  }

  // Multi-leaf corrugated steel sliding doors with viewing portholes, guide rail & hazard stripe
  m.box(archW + 0.4, 0.18, 0.32, hx, 3.92, hz + 4.26, IRON);
  for (const side of [-1, 1] as const) {
    for (const leaf of [0, 1]) {
      const dx = hx + side * (4.55 + leaf * 1.35);
      const dz = hz + 4.24 + leaf * 0.17;
      m.box(2.1, 3.68, 0.1, dx, 0.2, dz, TEAL);
      m.box(2.12, 0.28, 0.12, dx, 1.72, dz, ORANGE);
      m.window(0.55, 0.42, dx, 2.45, dz + 0.06);
      for (const c of [-0.8, -0.4, 0, 0.4, 0.8]) m.box(0.05, 3.62, 0.14, dx + c, 0.22, dz, '#2f818a');
    }
  }

  // The open bay: a small red and white trainer, lamps under the roof, a workbench and shelves
  for (const wx of [-4.2, 0, 4.2]) m.window(2.4, 1.1, hx + wx, 2.5, hz - 3.98);
  for (const lx of [-3, 0, 3]) for (const lz of [-1.8, 1.6]) m.box(1.5, 0.08, 0.3, hx + lx, 4.5, hz + lz, IRON).window(1.4, 0.26, hx + lx, 4.3, hz + lz + 0.16);
  m.box(4.4, 0.1, 0.8, hx - 4, 1.06, hz - 3.4, TEAK).box(0.1, 0.86, 0.7, hx - 6, 0.2, hz - 3.4, IRON).box(0.1, 0.86, 0.7, hx - 2, 0.2, hz - 3.4, IRON);
  for (const y of [0.5, 1.15, 1.8]) m.box(2.6, 0.07, 0.6, hx + 4.6, y, hz - 3.5, STEEL);
  for (const [bx, by, c] of [[3.7, 0.57, ORANGE], [4.5, 0.57, YELLOW], [5.3, 0.57, TEAL], [4, 1.22, RED], [5, 1.22, ORANGE]] as const) m.box(0.6, 0.45, 0.45, hx + bx, by, hz - 3.5, c);
  m.box(0.85, 0.68, 0.42, hx - 2.7, 0.24, hz + 2.7, RED).box(0.87, 0.06, 0.44, hx - 2.7, 0.92, hz + 2.7, STEEL);

  // Valved & Catwalked Aviation Fuel Depot (east of hangar, 1.2m clear gap!)
  const fx = 33.4;
  roundedPad(m, 5.8, 5.6, 0.5, 0.18, fx, 0, -11.3, STONE);
  // Dressed stone containment bund wall
  for (const bz of [-8.6, -14.0]) m.box(5.8, 0.48, 0.2, fx, 0.18, bz, DEEP_STONE).box(5.86, 0.07, 0.26, fx, 0.66, bz, STONE);
  for (const bx of [fx - 2.8, fx + 2.8]) m.box(0.2, 0.48, 5.6, bx, 0.18, -11.3, DEEP_STONE).box(0.26, 0.07, 5.66, bx, 0.66, -11.3, STONE);

  for (const fz of [-12.4, -10.2]) {
    for (const cx of [-1.25, 1.25]) m.box(0.36, 0.64, 1.32, fx + cx, 0.18, fz, STONE);
    xLathe(m, [[0.02, -2.18], [0.46, -1.96], [0.68, -1.62], [0.68, 1.62], [0.46, 1.96], [0.02, 2.18]], fx, 1.38, fz, PLANE_WHITE, 22);
    xLathe(m, [[0.695, -0.26], [0.695, 0.26]], fx, 1.38, fz, ORANGE, 22);
    for (const rx of [-1.55, 1.55]) xLathe(m, [[0.692, rx - 0.04], [0.692, rx + 0.04]], fx, 1.38, fz, PIPE, 22);
    m.cylinder(0.2, 0.2, 0.18, fx + 0.65, 2.04, fz, IRON, 10).cylinder(0.24, 0.24, 0.05, fx + 0.65, 2.22, fz, RED, 10);
  }
  m.box(0.46, 0.05, 2.8, fx - 0.65, 2.12, -11.3, IRON);
  ironRailing(m, fx - 0.86, -12.7, fx - 0.86, -9.9, 2.17, 0.45, YELLOW);
  for (const lx of [-0.82, -0.48]) m.rod([fx + lx, 0.66, -8.55], [fx + lx, 2.18, -9.85], 0.022, IRON);
  for (let r = 0; r < 6; r++) {
    const t = (r + 0.5) / 6;
    m.rod([fx - 0.82, 0.66 + t * 1.52, -8.55 - t * 1.3], [fx - 0.48, 0.66 + t * 1.52, -8.55 - t * 1.3], 0.016, IRON);
  }
  m.tube([[fx + 0.2, 2.05, -12.4], [fx + 0.2, 2.38, -12.4], [fx + 0.2, 2.38, -10.2], [fx + 0.2, 2.05, -10.2]], 0.055, PIPE, 16);
}

/** The body of the light plane: a boxy cabin behind a round engine, and a slim tail. */
const LIGHT_HULL: Hull = [[0.17, -2.14, 0, 1, 2], [0.29, -2.02, -0.01, 1.02, 2.2], [0.37, -1.7, -0.02, 1.06, 2.5], [0.42, -1.2, -0.01, 1.1, 2.9], [0.445, -0.98, 0.03, 1.17, 3.1], [0.46, -0.6, 0.15, 1.4, 3.4], [0.46, 0.5, 0.15, 1.4, 3.4], [0.4, 1.0, 0.13, 1.3, 3], [0.24, 1.85, 0.14, 1.22, 2.5], [0.08, 2.72, 0.19, 1.25, 2.2]];

/** The light plane without its propeller, on wheels or on floats. Its nose points to -x. */
export function lightPlane(m: Massing) {
  const [cy, hull] = [1, LIGHT_HULL];
  hullBody(m, hull, 0, cy, 0, PLANE_WHITE, 28);
  // Red cowling with a thin gold edge, slots for the air, and the two exhausts of its turbine
  hullBody(m, hull, 0, cy, 0, RED, 28, [-2.14, -1.32], 0.007);
  hullBody(m, hull, 0, cy, 0, GOLD, 28, [-1.32, -1.26], 0.008);
  xLathe(m, [[0.02, -2.15], [0.15, -2.15]], 0, cy, 0, IRON, 16);
  m.box(0.05, 0.1, 0.3, -2.06, cy - 0.31, 0, INK).box(0.34, 0.1, 0.26, -1.86, cy - 0.43, 0, RED);
  plateLines(m, hull, cy, [-1.05, 0.98, 1.62]);
  for (const side of [-1, 1] as const) {
    m.tube([[-1.74, cy - 0.06, side * 0.33], [-1.7, cy - 0.08, side * 0.47], [-1.48, cy - 0.1, side * 0.51]], 0.052, STEEL, 8);
    for (let i = 0; i < 4; i++) onHull(m, hull, cy, side, [-1.62 + i * 0.07, -1.59 + i * 0.07], [58, 78], INK, 0.03, 0.012);
    // A red sweep along the side, gold under it
    onHull(m, hull, cy, side, [-1.26, 2.45], [101, 113], RED, 0, 0.007);
    onHull(m, hull, cy, side, [-1.26, 2.3], [115, 118], GOLD, 0, 0.007);

    // The windscreen in two halves, and the windows with their frames
    onHull(m, hull, cy, side, [-1.0, -0.62], [0, 50], STEEL, 0.02, 0.01);
    onHull(m, hull, cy, side, [-0.97, -0.65], [3, 47], DARK_GLASS, 0.02, 0.018);
    for (const [a, b, lean] of [[-0.6, -0.2, -0.1], [-0.08, 0.3, 0], [0.38, 0.72, 0]] as const) {
      onHull(m, hull, cy, side, [a - 0.02, b + 0.02], [47, 74.5], STEEL, lean, 0.01);
      onHull(m, hull, cy, side, [a, b], [49, 72.5], 1, lean, 0.018, true);
    }
    // The pilot's door and the cabin door, each with a handle and a step
    for (const [a, b] of [[-0.7, -0.15], [-0.12, 0.34]] as const) {
      for (const x of [a, b]) onHull(m, hull, cy, side, [x - 0.007, x + 0.007], [46, 128], IRON, 0, 0.012);
      onHull(m, hull, cy, side, [a, b], [127.4, 128.6], IRON, 0, 0.012);
      onHull(m, hull, cy, side, [b - 0.13, b - 0.04], [82, 84.5], STEEL, 0, 0.022);
    }
  }

  // The high wing: metal in front, red tips, flaps and ailerons, held by a strut on each side
  for (const side of [-1, 1] as const) {
    const rings = [airfoil(-0.92, 1.12, 1.82, 0.19, 0, side), airfoil(-0.92, 1.12, 1.83, 0.19, side * 1.75, side), airfoil(-0.85, 0.92, 1.9, 0.14, side * 2.62, side), airfoil(-0.78, 0.76, 1.93, 0.1, side * 3.02, side), airfoil(-0.6, 0.42, 1.96, 0.05, side * 3.14, side)];
    crispLoft(m, rings.slice(0, 3), PLANE_WHITE, false);
    crispLoft(m, rings.slice(2), RED);
    wingSeams(m, rings.slice(0, 4), side, [0.14, 0.52, 0.94]);
    frontEdge(m, rings.slice(1, 4), STEEL);
    wicks(m, rings.slice(1, 4), [0.35, 0.6, 0.85]);
    m.rod([-0.42, cy - 0.32, side * 0.44], [-0.5, 1.79, side * 1.76], 0.036, PLANE_WHITE, 0.03, 8).rod([-0.46, 1.42, side * 1.19], [-0.52, 1.79, side * 1.12], 0.016, STEEL, 0.016, 6);
    m.ball(0.055, -0.42, cy - 0.32, side * 0.45, STEEL).ball(0.05, -0.6, 1.95, side * 3.12, side > 0 ? GREEN : RED);
    // Fuel cap, landing light and the hinges of the flaps
    m.cylinder(0.05, 0.05, 0.02, -0.52, 1.93, side * 1.05, STEEL, 10).box(0.05, 0.07, 0.17, -0.93, 1.79, side * 1.42, '#fff3cf');
    for (const z of [0.72, 1.4, 2.1]) m.box(0.2, 0.06, 0.025, 0.02, 1.74, side * z, STEEL);
  }
  m.rod([-0.62, 1.74, -2.2], [-0.62, 1.66, -2.2], 0.012, IRON).rod([-0.62, 1.66, -2.2], [-0.98, 1.66, -2.2], 0.012, STEEL, 0.008, 6);

  // The tail: a red fin with a ridge before it, a rudder, and the level tail with its trim tabs
  crispLoft(m, [finAirfoil(1.1, 1.55, 1.3, 0.05), finAirfoil(1.72, 0.92, 1.5, 0.07)], RED, false);
  crispLoft(m, [finAirfoil(1.72, 1.02, 1.24, 0.12), finAirfoil(1.98, 0.86, 1.85, 0.1), finAirfoil(2.22, 0.64, 2.36, 0.06)], RED);
  for (const side of [-1, 1] as const) {
    m.rod([2.4, 1.34, side * 0.045], [2.64, 2.33, side * 0.018], 0.009, GOLD, 0.007, 4);
    const rings = [airfoil(1.86, 0.78, 1.24, 0.1, side * 0.05, side), airfoil(2.0, 0.56, 1.26, 0.06, side * 1.12, side)];
    crispLoft(m, rings, PLANE_WHITE);
    wingSeams(m, rings, side, [0.3, 0.9]);
    wicks(m, rings, [0.5, 0.92]);
  }
  // On the roof: beacon, two aerials, and the long wire to the fin
  m.cylinder(0.05, 0.06, 0.05, 0.42, 1.76, 0, STEEL, 10).ball(0.05, 0.42, 1.83, 0, RED);
  m.box(0.14, 0.2, 0.02, 0.72, 1.68, 0, PLANE_WHITE).rod([0.95, 1.6, 0], [2.24, 2.34, 0], 0.007, IRON, 0.007, 4).ball(0.04, 2.84, 1.2, 0, '#fff3cf');
}

/** Its propeller with three blades, around its own middle. */
export function lightProp(m: Massing) {
  xLathe(m, [[0.005, -0.3], [0.09, -0.2], [0.155, -0.02], [0.16, 0.04]], 0, 0, 0, STEEL, 18);
  for (let i = 0; i < 3; i++) blade(m, (i * Math.PI * 2) / 3, [0.1, 0.8], 0.17, INK, YELLOW);
}

/** The wheels it has on land, in smooth red covers. */
export function lightWheels(m: Massing) {
  for (const side of [-1, 1] as const) {
    m.tube([[-0.62, 0.62, side * 0.3], [-0.62, 0.44, side * 0.62], [-0.62, 0.24, side * 0.88]], 0.04, STEEL, 8);
    hubWheel(m, -0.62, 0.21, side * 0.92, 0.21, 0.12);
    hullBody(m, [[0.02, -0.4, 0], [0.1, -0.24, 0, 1.45], [0.115, 0, 0, 1.4], [0.07, 0.36, 0.03, 1.2], [0.01, 0.6, 0.06]], -0.62, 0.29, side * 0.92, RED, 12);
  }
  hubWheel(m, 2.42, 0.1, 0, 0.1, 0.06);
  m.rod([2.42, 0.12, 0], [2.2, 0.94, 0], 0.026, STEEL);
}

/** How much higher the plane sits on its floats. */
export const ON_FLOATS = 0.6;

/** The seaplane: the light plane on two floats that also have wheels, so it can use the runway. */
export function seaplane(m: Massing) {
  m.at(0, ON_FLOATS, 0, 0, lightPlane);
  const deck = 0.63;
  for (const side of [-1, 1] as const) {
    m.at(0, 0, side * 0.84, 0, (f) => {
      // A flat deck, sharp sides and a keel, with the step that lets it come free of the water
      const ring = ([x, wide, top, chine, keel]: readonly [number, number, number, number, number]): Point[] => [[x, top, -wide * 0.8], [x, top - 0.05, -wide], [x, chine, -wide], [x, keel, 0], [x, chine, wide], [x, top - 0.05, wide], [x, top, wide * 0.8]];
      const front = ([[-2.42, 0.03, deck - 0.02, 0.56, 0.52], [-2.2, 0.12, deck, 0.47, 0.38], [-1.8, 0.19, deck, 0.39, 0.25], [-1.1, 0.22, deck, 0.34, 0.17], [0.12, 0.22, deck, 0.34, 0.16]] as const).map(ring);
      const rear = ([[0.12, 0.21, deck, 0.38, 0.26], [0.95, 0.18, deck - 0.01, 0.42, 0.33], [1.85, 0.08, deck - 0.05, 0.5, 0.46]] as const).map(ring);
      crispLoft(f, front.slice(0, 3), RED);
      crispLoft(f, front.slice(2), PLANE_WHITE);
      crispLoft(f, rear, PLANE_WHITE);
      // Rubber on the bow, a dark walkway, hatches, a cleat at each end and a water rudder
      f.ball(0.05, -2.43, deck - 0.06, 0, TYRE).box(2.5, 0.012, 0.22, -0.55, deck, 0, IRON);
      for (const x of [-1.95, 1.05]) f.box(0.16, 0.03, 0.035, x, deck + 0.015, 0, STEEL);
      for (const x of [-1.55, -0.9, 0.35, 0.8]) f.cylinder(0.045, 0.045, 0.016, x, deck + 0.008, 0.12, STEEL, 8);
      f.box(0.24, 0.3, 0.025, 1.98, 0.34, 0, IRON).rod([1.86, 0.64, 0], [2.02, 0.64, 0], 0.014, STEEL, 0.014, 6);
      f.box(3.7, 0.02, 0.012, -0.2, deck - 0.12, side * 0.215, GOLD);
    });
    // Struts to the body, with a step up to the door
    const [low, high] = [side * 0.76, side * 0.36];
    for (const [a, b] of [[-1.45, -1.12], [0.55, 0.42], [-1.4, 0.36]] as const) m.rod([a, deck, low], [b, ON_FLOATS + 0.6, high], 0.03, PLANE_WHITE, 0.026, 8);
    for (const x of [-1.45, 0.55]) m.ball(0.05, x, deck + 0.02, low, STEEL);
    for (const [y, k] of [[0.84, 0.28], [1.03, 0.56]] as const) m.box(0.26, 0.02, 0.09, 0.12, y, side * (0.8 - k * 0.42), IRON);
    for (const x of [0.01, 0.23]) m.rod([x, deck, side * 0.82], [x, ON_FLOATS + 0.62, side * 0.44], 0.012, STEEL, 0.012, 6);
  }
  // Bars and crossed wires between the floats
  for (const x of [-1.45, 0.55]) m.rod([x, deck - 0.05, -0.8], [x, deck - 0.05, 0.8], 0.03, STEEL, 0.03, 8);
  for (const side of [-1, 1]) m.rod([-1.45, deck, side * 0.7], [0.55, deck, -side * 0.7], 0.008, IRON, 0.008, 4);
}

/** The wheels that fold into its floats. */
export function seaplaneGear(m: Massing) {
  for (const side of [-1, 1] as const) {
    m.rod([0.28, 0.4, side * 0.84], [0.34, 0.17, side * 0.84], 0.045, STEEL, 0.04, 8);
    hubWheel(m, 0.34, 0.16, side * 0.73, 0.16, 0.075);
    hubWheel(m, 0.34, 0.16, side * 0.95, 0.16, 0.075);
    m.rod([0.34, 0.16, side * 0.73], [0.34, 0.16, side * 0.95], 0.028, IRON);
    m.rod([-1.98, 0.42, side * 0.84], [-2.1, 0.12, side * 0.84], 0.028, STEEL);
    hubWheel(m, -2.1, 0.1, side * 0.84, 0.1, 0.07);
  }
}

/* ---------- Razor-Sharp Aircraft (Flush Lathe Liveries, 16-Blade Turbofans & Scissor Gear) ---------- */

function wheelPair(m: Massing, x: number, y: number, z: number, r: number, gap: number) {
  m.rod([x, y, z - gap], [x, y, z + gap], 0.04, IRON);
  for (const dz of [-gap, gap]) {
    hubWheel(m, x, y, z + dz, r, 0.11);
  }
}

/** The large twin-engine airliner without its wheels and fans, which move. Its nose points to -x. */
export function linerBody(p: Massing) {
  // The nose hangs a little, and the tail sweeps up
  const bodyProfile: Hull = [
    [0.03, -7.2, -0.33],
    [0.19, -7.1, -0.32],
    [0.4, -6.78, -0.26],
    [0.63, -6.25, -0.15],
    [0.81, -5.6, -0.06],
    [0.91, -4.95, -0.01],
    [0.95, -4.3],
    [0.95, 2.6],
    [0.9, 3.6, 0.05],
    [0.74, 4.9, 0.21],
    [0.5, 6.0, 0.42],
    [0.27, 6.9, 0.6],
    [0.1, 7.42, 0.69],
  ];
  hullBody(p, bodyProfile, 0, 1.92, 0, PLANE_WHITE, LIGHT ? 26 : 36);
  plateLines(p, bodyProfile, 1.92, [-6.62, -4.72, -1.95, 2.4, 4.3, 5.7]);

  // Metal exhaust at the end of the tail
  xLathe(p, [[0.11, 7.38], [0.085, 7.6], [0.055, 7.67], [0.01, 7.6]], 0, 2.61, 0, IRON, 16);

  // A teal and gold line along the whole fuselage
  for (const side of [-1, 1] as const) {
    onHull(p, bodyProfile, 1.92, side, [-6.95, 6.6], [94, 104], TEAL);
    onHull(p, bodyProfile, 1.92, side, [-6.9, 6.6], [89, 93], GOLD);
  }
  // The smooth belly where the wings meet, with the two openings that let the cooling air in
  hullBody(p, [[0.1, -3.0, 0.12], [0.5, -2.3, 0.02, 0.9], [0.78, -1.4, 0, 0.78, 2.4], [0.8, 1.5, 0, 0.78, 2.4], [0.5, 2.5, 0.04, 0.85], [0.08, 3.3, 0.2]], 0, 1.34, 0, TEAL, 24);
  for (const side of [-1, 1]) p.box(0.3, 0.1, 0.14, -2.2, 1.06, side * 0.3, INK);

  // Cockpit windows, three on each side
  for (const side of [-1, 1] as const) {
    onHull(p, bodyProfile, 1.92, side, [-6.12, -5.62], [3, 27], DARK_GLASS, 0.04);
    onHull(p, bodyProfile, 1.92, side, [-6.06, -5.56], [31, 53], DARK_GLASS, 0.12);
    onHull(p, bodyProfile, 1.92, side, [-5.88, -5.34], [57, 75], DARK_GLASS, 0.14);
  }

  // Dorsal satcom pod, red anti-collision beacon & VHF blade antennas
  xLathe(p, [[0.02, -1.35], [0.22, -0.95], [0.24, 0.15], [0.02, 0.55]], 0, 2.86, 0, PLANE_WHITE, 14);
  p.ball(0.065, -2.4, 2.9, 0, RED);
  for (const ax of [-3.4, 2.1]) p.box(0.24, 0.24, 0.03, ax, 2.86, 0, PLANE_WHITE);
  p.box(0.2, 0.16, 0.03, -3.9, 0.83, 0, PLANE_WHITE).ball(0.06, 0.9, 0.7, 0, RED);
  // Wipers, the little tubes that measure the speed, and the doors of the cargo hold
  for (const side of [-1, 1] as const) {
    onHull(p, bodyProfile, 1.92, side, [-6.2, -6.16], [4, 24], INK, 0.03, 0.05);
    p.rod([-6.28, 1.62, side * 0.6], [-6.44, 1.6, side * 0.66], 0.014, STEEL, 0.008, 6);
    onHull(p, bodyProfile, 1.92, side, [-6.36, -6.3], [84, 88], STEEL, 0, 0.018);
  }
  for (const [a, b] of [[-3.9, -3.0], [2.5, 3.2]] as const) {
    for (const x of [a, b]) onHull(p, bodyProfile, 1.92, 1, [x - 0.009, x + 0.009], [106, 134], SEAM, 0, 0.018);
    for (const q of [106, 134]) onHull(p, bodyProfile, 1.92, 1, [a, b], [q - 0.4, q + 0.4], SEAM, 0, 0.018);
    onHull(p, bodyProfile, 1.92, 1, [b - 0.2, b - 0.08], [118, 120], IRON, 0, 0.022);
  }

  // Framed passenger doors (with tiny port windows & silver handles) + crisp cabin window line
  for (const side of [-1, 1] as const) {
    for (const dx of [-4.25, 0.35, 3.15]) cabinDoor(p, bodyProfile, 1.92, side, dx, 0.36, [54, 98]);
    portholes(p, bodyProfile, 1.92, side, Array.from({ length: 17 }, (_, i) => -3.65 + i * 0.38).filter((x) => Math.abs(x - 0.35) > 0.36), 0.14, [69, 79.5]);
  }

  // Sharp-creased Cambered Airfoil Swept Wings with Dihedral, Control-Surface Seams, Winglets & 16-Blade Turbofans!
  for (const side of [-1, 1] as const) {
    const wingRings: Point[][] = [
      airfoil(-1.65, 3.35, 1.42, 0.42, side * 0.75, side),
      airfoil(-0.92, 2.68, 1.56, 0.32, side * 2.45, side),
      airfoil(0.08, 1.96, 1.78, 0.23, side * 4.55, side),
      airfoil(1.22, 1.14, 2.02, 0.14, side * 6.85, side),
      airfoil(1.52, 0.9, 2.24, 0.11, side * 7.22, side),
      airfoil(1.82, 0.66, 2.74, 0.08, side * 7.46, side),
      airfoil(2.08, 0.44, 3.22, 0.055, side * 7.56, side),
    ];
    crispLoft(p, wingRings.slice(0, 5), '#d8dde2');
    wingSeams(p, wingRings.slice(0, 4), side, [0.3, 0.62, 0.95]);
    frontEdge(p, wingRings.slice(0, 5), STEEL);
    wicks(p, wingRings.slice(1, 5), [0.55, 0.66, 0.78, 0.9]);
    // The plates on top that brake it after landing
    for (const [t, y] of [[2.55, 1.655], [3.15, 1.71], [3.75, 1.765]] as const) p.at(1.02 + (t - 2.5) * 0.28, y, side * t, 0, (q) => q.box(0.34, 0.02, 0.5, 0, 0, 0, '#c6cdd3').box(0.03, 0.026, 0.5, -0.17, 0, 0, SEAM));
    crispLoft(p, wingRings.slice(4, 6), TEAL);
    crispLoft(p, wingRings.slice(5), GOLD);

    // Wingtip navigation light & trailing strobe
    p.ball(0.075, 1.35, 2.08, side * 7.05, side > 0 ? RED : GREEN);

    // Underwing aerodynamic flap-track canoes
    for (const [fx, fy, fz] of [[-0.15, 1.5, 2.85], [0.58, 1.68, 4.15], [1.24, 1.85, 5.45]] as const) {
      xLathe(p, [[0.02, -0.58], [0.095, -0.15], [0.085, 0.28], [0.02, 0.66]], fx + 0.88, fy - 0.1, side * fz, PLANE_WHITE, 10);
    }

    // Sculpted Pylon + 24-segment Turbofan Nacelle with 16 INDIVIDUAL RADIAL FAN BLADES!
    const [ex, ey, ez] = [-1.48, 0.98, side * 2.68];
    crispLoft(
      p,
      [
        finAirfoil(-1.55, 1.85, 1.15, 0.2).map(([x, y, z]) => [x, y, z + ez] as Point),
        finAirfoil(-1.12, 1.92, 1.42, 0.16).map(([x, y, z]) => [x, y, z + ez] as Point),
      ],
      STEEL,
    );
    // Nacelle cowling + teal accent band + polished silver intake lip
    xLathe(p, [[0.45, -1.06], [0.53, -0.9], [0.56, -0.42], [0.52, 0.28], [0.42, 0.7]], ex, ey, ez, PLANE_WHITE, 24);
    xLathe(p, [[0.564, -0.55], [0.552, -0.18]], ex, ey, ez, TEAL, 24);
    xLathe(p, [[0.43, -1.11], [0.49, -1.04], [0.45, -0.94]], ex, ey, ez, STEEL, 24);
    // Dark intake throat + 16 radial titanium fan blades + central spinner cone!
    xLathe(p, [[0.02, -0.84], [0.42, -0.84]], ex, ey, ez, IRON, 20);
    // A small fin on the inside, the line of the brake doors, a latch, and the notched edge of the exhaust
    p.at(ex - 0.45, ey + 0.4, ez - side * 0.4, 0, (q) => q.box(0.5, 0.2, 0.025, 0, 0, 0, PLANE_WHITE));
    xLathe(p, [[0.545, 0.04], [0.54, 0.075]], ex, ey, ez, SEAM, 24);
    xLathe(p, [[0.42, 0.68], [0.35, 0.66]], ex, ey, ez, IRON, 24);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      p.rod([ex + 0.66, ey + Math.sin(a) * 0.415, ez + Math.cos(a) * 0.415], [ex + 0.84, ey + Math.sin(a) * 0.375, ez + Math.cos(a) * 0.375], 0.075, STEEL, 0.01, 4);
    }
    // Primary & core metallic exhaust cones
    xLathe(p, [[0.35, 0.66], [0.27, 1.02], [0.15, 1.24]], ex, ey, ez, IRON, 18);
  }

  // Sharp-creased Swept Airfoil Vertical Tail Fin (Teal & Gold Sri Lankan coastal livery) + rudder seam!
  crispLoft(
    p,
    [
      finAirfoil(3.45, 3.3, 2.35, 0.26),
      finAirfoil(4.55, 2.58, 3.45, 0.2),
      finAirfoil(5.45, 2.02, 4.35, 0.16),
    ],
    TEAL,
  );
  crispLoft(
    p,
    [
      finAirfoil(5.45, 2.02, 4.35, 0.16),
      finAirfoil(6.18, 1.5, 5.15, 0.11),
    ],
    GOLD,
  );
  // The rudder's edge, and a golden sun on the fin
  for (const side of [-1, 1] as const) {
    p.rod([5.93, 2.62, side * 0.075], [7.18, 5.05, side * 0.028], 0.011, SEAM, 0.008, 4);
    p.mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.02, 26).rotateX(Math.PI / 2), 5.78, 3.72, side * 0.098, GOLD);
  }
  // Crisp swept horizontal stabilizers
  for (const side of [-1, 1] as const) {
    crispLoft(
      p,
      [
        airfoil(4.85, 1.85, 2.06, 0.2, side * 0.25, side),
        airfoil(5.78, 1.25, 2.22, 0.13, side * 1.65, side),
        airfoil(6.62, 0.72, 2.38, 0.075, side * 2.92, side),
      ],
      '#d8dde2',
    );
  }
}

/** Its wheels, which fold away in the air. */
export function linerGear(p: Massing) {
  // Nose landing gear with oleo shock, torque scissor links, twin hubbed wheels & open doors
  p.cylinder(0.075, 0.085, 0.88, -4.65, 0.24, 0, STEEL, 10);
  p.rod([-4.65, 0.58, 0], [-4.82, 0.44, 0], 0.025, IRON).rod([-4.82, 0.44, 0], [-4.65, 0.3, 0], 0.025, IRON);
  wheelPair(p, -4.65, 0.21, 0, 0.2, 0.14);
  for (const side of [-1, 1] as const) p.box(0.56, 0.32, 0.04, -4.65, 0.78, side * 0.24, PLANE_WHITE);

  // Main 4-wheel bogie landing gear with diagonal drag brace & hubbed wheels
  for (const side of [-1, 1] as const) {
    const gz = side * 1.48;
    p.cylinder(0.095, 0.11, 1.04, 0.42, 0.26, gz, STEEL, 10);
    p.rod([0.42, 0.82, gz], [0.42, 1.22, side * 0.88], 0.05, IRON);
    p.rod([0.42, 0.65, gz], [0.12, 1.18, gz], 0.04, IRON);
    p.box(0.76, 0.08, 0.14, 0.42, 0.22, gz, IRON);
    wheelPair(p, 0.16, 0.23, gz, 0.23, 0.17);
    wheelPair(p, 0.68, 0.23, gz, 0.23, 0.17);
    p.box(0.85, 0.52, 0.045, 0.42, 0.86, side * 1.72, PLANE_WHITE);
  }
}

/** The front of one engine, around its own middle, because it turns. */
export function linerFan(p: Massing) {
  for (let b = 0; b < 16; b++) {
    const a = (b * Math.PI * 2) / 16;
    p.rod([-0.01, Math.sin(a) * 0.11, Math.cos(a) * 0.11], [0.01, Math.sin(a + 0.18) * 0.41, Math.cos(a + 0.18) * 0.41], 0.02, STEEL, 0.026, 4);
  }
  xLathe(p, [[0.01, -0.16], [0.13, 0.02]], 0, 0, 0, PLANE_WHITE, 14);
  // One mark on the cone shows that it turns
  p.box(0.05, 0.11, 0.035, -0.07, 0.02, 0, TEAL);
}

/** The part of the wing that bends down for take-off and landing. */
export function linerFlap(p: Massing) {
  p.box(0.72, 0.05, 3.3, 0.2, -0.04, 0, '#c9d0d6').box(0.05, 0.055, 3.3, 0.54, -0.042, 0, STEEL);
}

const JET_HULL: Hull = [[0.05, -4.93, -0.2], [0.13, -4.85, -0.19], [0.28, -4.5, -0.13], [0.42, -4.0, -0.05], [0.52, -3.5, -0.01], [0.55, -3.0], [0.55, 1.9], [0.48, 2.8, 0.05], [0.31, 3.9, 0.19], [0.09, 4.98, 0.34]];
/** Fine-tuned Regional Twin-Jet docked at Gate 1 (Lathe fuselage, flush crimson cheatline, rear turbofans & T-tail). */
export function jetBody(m: Massing) {
  const hull = JET_HULL;
  hullBody(m, hull, 0, 1.24, 0, PLANE_WHITE, LIGHT ? 24 : 32);
  plateLines(m, hull, 1.24, [-4.42, -2.72, 0.2, 2.15, 3.4]);
  // The keel under the wings, aerials, a beacon, and the exhaust of the small engine in the tail
  hullBody(m, [[0.05, -1.7, 0.08], [0.36, -1.1, 0, 0.7, 2.4], [0.38, 1.1, 0, 0.7, 2.4], [0.05, 1.9, 0.12]], 0, 0.86, 0, CRIMSON, 18);
  m.box(0.17, 0.17, 0.022, -2.2, 1.77, 0, PLANE_WHITE).box(0.17, 0.17, 0.022, 0.7, 1.77, 0, PLANE_WHITE).ball(0.045, -1, 1.81, 0, RED).ball(0.045, 0.5, 0.56, 0, RED);
  xLathe(m, [[0.1, 4.94], [0.075, 5.1], [0.01, 5.04]], 0, 1.58, 0, IRON, 14);

  for (const side of [-1, 1] as const) {
    // Flush crimson cheatline & framed cabin windows
    onHull(m, hull, 1.24, side, [-4.4, 4.3], [98, 109], CRIMSON);
    onHull(m, hull, 1.24, side, [-4.3, 4.2], [111, 114], GOLD);
    onHull(m, hull, 1.24, side, [-4.2, -3.86], [2, 33], DARK_GLASS, 0.05, 0.012);
    onHull(m, hull, 1.24, side, [-4.14, -3.76], [37, 70], DARK_GLASS, 0.1, 0.012);
    onHull(m, hull, 1.24, side, [-4.25, -4.22], [5, 26], INK, 0.03, 0.04);
    m.rod([-4.36, 1.02, side * 0.32], [-4.5, 1.0, side * 0.36], 0.011, STEEL, 0.006, 6);
    portholes(m, hull, 1.24, side, Array.from({ length: 13 }, (_, i) => -2.55 + i * 0.34), 0.13, [68, 82]);
    cabinDoor(m, hull, 1.24, side, -3.05, 0.3, [46, 104]);

    // Sharp airfoil swept wings + crimson winglets
    const rings: Point[][] = [
      airfoil(-1.05, 1.98, 0.92, 0.22, side * 0.45, side),
      airfoil(-0.2, 1.34, 1.04, 0.15, side * 2.2, side),
      airfoil(0.75, 0.72, 1.18, 0.085, side * 4.2, side),
      airfoil(1.05, 0.45, 1.56, 0.055, side * 4.45, side),
    ];
    crispLoft(m, rings.slice(0, 3), '#d8dde2');
    wingSeams(m, rings.slice(0, 3), side, [0.36, 0.72, 0.96]);
    crispLoft(m, rings.slice(2), CRIMSON);
    frontEdge(m, rings.slice(0, 3), STEEL);
    wicks(m, rings.slice(0, 3), [0.75, 0.85, 0.95]);
    for (const z of [1.35, 2.35]) xLathe(m, [[0.01, -0.3], [0.05, -0.08], [0.045, 0.14], [0.01, 0.34]], 0.78 + (z - 1.35) * 0.18, 0.95 + (z - 1.35) * 0.06, side * z, PLANE_WHITE, 8);
    m.at(0.5, 1.045, side * 1.55, 0, (q) => q.box(0.24, 0.018, 0.75, 0, 0, 0, '#c6cdd3').box(0.024, 0.022, 0.75, -0.12, 0, 0, SEAM));

    // The engines beside the tail, on short wings of their own. Their fans turn, so they are drawn elsewhere
    const [ex, ey, ez] = JET_ENGINE;
    crispLoft(m, [airfoil(ex - 0.5, 1.15, ey - 0.02, 0.15, side * 0.34, side), airfoil(ex - 0.42, 1.0, ey, 0.13, side * (ez - 0.24), side)], PLANE_WHITE);
    xLathe(m, [[0.27, -0.72], [0.325, -0.5], [0.33, -0.05], [0.29, 0.38], [0.22, 0.68]], ex, ey, side * ez, PLANE_WHITE, 24);
    xLathe(m, [[0.338, -0.36], [0.338, -0.16]], ex, ey, side * ez, CRIMSON, 24);
    xLathe(m, [[0.24, -0.66], [0.255, -0.75], [0.285, -0.75], [0.312, -0.6]], ex, ey, side * ez, STEEL, 24);
    xLathe(m, [[0.02, -0.5], [0.25, -0.5], [0.245, -0.7]], ex, ey, side * ez, INK, 20);
    xLathe(m, [[0.313, 0.18], [0.308, 0.21]], ex, ey, side * ez, SEAM, 24);
    xLathe(m, [[0.215, 0.66], [0.17, 0.88], [0.13, 0.86], [0.12, 0.62]], ex, ey, side * ez, IRON, 18);
    xLathe(m, [[0.1, 0.7], [0.01, 1.0]], ex, ey, side * ez, STEEL, 12);
  }

  // The fin with a ridge before it, a pod on top, and the level tail
  crispLoft(m, [finAirfoil(1.3, 2.4, 1.66, 0.05), finAirfoil(2.72, 1.4, 1.98, 0.08)], CRIMSON, false);
  crispLoft(m, [finAirfoil(2.45, 1.95, 1.5, 0.15), finAirfoil(3.35, 1.45, 2.45, 0.11), finAirfoil(3.95, 1.1, 3.14, 0.08)], CRIMSON);
  xLathe(m, [[0.01, -0.75], [0.07, -0.4], [0.08, 0.3], [0.01, 0.85]], 4.45, 3.15, 0, PLANE_WHITE, 12);
  for (const side of [-1, 1] as const) {
    m.rod([4.0, 1.75, side * 0.05], [4.82, 3.08, side * 0.022], 0.009, GOLD, 0.007, 4);
    m.mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.016, 22).rotateX(Math.PI / 2), 3.92, 2.45, side * 0.056, GOLD);
    const rings = [airfoil(3.85, 1.1, 3.14, 0.1, side * 0.05, side), airfoil(4.5, 0.62, 3.1, 0.055, side * 1.7, side)];
    crispLoft(m, rings, PLANE_WHITE);
    wingSeams(m, rings, side, [0.94]);
    frontEdge(m, rings, STEEL);
    wicks(m, rings, [0.6, 0.92]);
  }
}
/** Where its engines are. */
export const JET_ENGINE = [2.62, 1.5, 0.92] as const;

/** One of its fans, around its own middle. */
export function jetFan(m: Massing) {
  for (let i = 0; i < 14; i++) blade(m, (i * Math.PI * 2) / 14, [0.06, 0.238], 0.075, STEEL, STEEL, 0.9);
  xLathe(m, [[0.005, -0.13], [0.075, 0.01]], 0, 0, 0, PLANE_WHITE, 14);
  m.box(0.03, 0.06, 0.02, -0.055, 0.01, 0, CRIMSON);
}

/** The hatch in its roof, for special deliveries: where it is, and how far round the roof it reaches, in degrees. */
export const JET_HATCH = { from: -0.95, to: 0.45, round: 42, y: 1.24 + 0.55 * Math.cos(0.733), z: 0.55 * Math.sin(0.733) } as const;
export function jetHatch(m: Massing, part: 'hole' | 'rim' | 1 | -1) {
  const { from, to, round } = JET_HATCH;
  if (part === 1 || part === -1) {
    // A door, in one piece with the roof while it is shut
    onHull(m, JET_HULL, 1.24, part, [from, to], [0, round], PLANE_WHITE, 0, 0.03);
    for (const x of [from + 0.2, to - 0.26]) onHull(m, JET_HULL, 1.24, part, [x, x + 0.06], [3, round - 3], STEEL, 0, 0.038);
  } else for (const side of [-1, 1] as const) {
    if (part === 'hole') onHull(m, JET_HULL, 1.24, side, [from, to], [0, round], INK, 0, 0.012);
    else {
      onHull(m, JET_HULL, 1.24, side, [from, to], [round, round + 3], 1, 0, 0.016);
      for (const x of [from - 0.035, to]) onHull(m, JET_HULL, 1.24, side, [x, x + 0.035], [0, round + 3], 1, 0, 0.016);
    }
  }
}

/** The flap on one of its wings, which hangs from its front edge. */
export function jetFlap(m: Massing) {
  m.box(0.4, 0.03, 1.5, 0.12, -0.02, 0, '#c9d0d6').box(0.03, 0.034, 1.5, 0.31, -0.022, 0, STEEL);
}

export function jetGear(m: Massing) {
  m.cylinder(0.05, 0.06, 0.62, -3.15, 0.16, 0, STEEL, 10).rod([-3.15, 0.62, 0], [-3.5, 0.78, 0], 0.022, IRON).ball(0.055, -3.22, 0.5, 0, '#fff3cf');
  m.rod([-3.15, 0.42, 0], [-3.02, 0.32, 0], 0.016, IRON).rod([-3.02, 0.32, 0], [-3.15, 0.2, 0], 0.016, IRON);
  wheelPair(m, -3.15, 0.15, 0, 0.15, 0.09);
  for (const side of [-1, 1] as const) {
    m.box(0.42, 0.24, 0.022, -3.12, 0.56, side * 0.17, PLANE_WHITE);
    m.cylinder(0.058, 0.07, 0.74, 0.25, 0.18, side * 0.88, STEEL, 10).rod([0.25, 0.5, side * 0.88], [0.25, 0.8, side * 0.42], 0.026, IRON);
    m.box(0.4, 0.42, 0.022, 0.25, 0.46, side * 1.0, PLANE_WHITE);
    m.rod([0.25, 0.46, side * 0.88], [0.4, 0.34, side * 0.88], 0.018, IRON).rod([0.4, 0.34, side * 0.88], [0.25, 0.22, side * 0.88], 0.018, IRON);
    wheelPair(m, 0.25, 0.16, side * 0.88, 0.17, 0.11);
  }
}

/** Fine-tuned Commuter Twin-Turboprop on the west apron stand (six-blade props, high airfoil wing, orange cheatline). */
export function propBody(m: Massing) {
  const hull: Hull = [[0.055, -3.2, -0.13], [0.13, -3.13, -0.12], [0.26, -2.88, -0.08], [0.37, -2.5, -0.02], [0.42, -2.1], [0.42, 1.25], [0.37, 1.95, 0.05], [0.23, 2.75, 0.17], [0.07, 3.4, 0.28]];
  hullBody(m, hull, 0, 1, 0, PLANE_WHITE, LIGHT ? 22 : 30);
  plateLines(m, hull, 1, [-2.84, -1.86, 0.92, 1.6]);
  // The wing rests on a smooth saddle. Aerials and a beacon behind it
  hullBody(m, [[0.03, -1.15, -0.06], [0.24, -0.75, 0, 0.55], [0.28, 0.3, 0, 0.55], [0.03, 1.05, -0.08]], 0, 1.39, 0, PLANE_WHITE, 16);
  m.box(0.14, 0.15, 0.02, -1.45, 1.4, 0, PLANE_WHITE).box(0.14, 0.15, 0.02, 1.15, 1.4, 0, PLANE_WHITE).ball(0.04, 0.4, 1.56, 0, RED).ball(0.04, 0.2, 0.57, 0, RED);
  for (const side of [-1, 1] as const) {
    onHull(m, hull, 1, side, [-2.75, 2.9], [94, 106], ORANGE);
    onHull(m, hull, 1, side, [-2.65, 2.8], [108, 111], TEAL);
    onHull(m, hull, 1, side, [-2.66, -2.38], [2, 33], DARK_GLASS, 0.05, 0.012);
    onHull(m, hull, 1, side, [-2.6, -2.27], [37, 70], DARK_GLASS, 0.09, 0.012);
    m.rod([-2.78, 0.84, side * 0.28], [-2.92, 0.82, side * 0.33], 0.01, STEEL, 0.006, 6);
    // Pods on the body hold the wheels
    hullBody(m, [[0.02, -0.75, 0.05], [0.17, -0.35, 0, 1.05], [0.19, 0.3, 0, 1.05], [0.02, 0.95, 0.08]], 0.14, 0.72, side * 0.33, PLANE_WHITE, 14);
    onHull(m, [[0.17, -0.35, 0, 1.05], [0.19, 0.3, 0, 1.05]], 0.72, side, [-0.3, 0.3], [84, 92], ORANGE, 0, 0.01);
    portholes(m, hull, 1, side, Array.from({ length: 7 }, (_, i) => -1.62 + i * 0.38), 0.14, [63, 81]);
    cabinDoor(m, hull, 1, side, 1.18, 0.28, [44, 106]);

    const wing = [airfoil(-0.65, 1.22, 1.38, 0.15, side * 0.12, side), airfoil(-0.48, 0.8, 1.42, 0.09, side * 3.55, side)];
    crispLoft(m, wing, PLANE_WHITE);
    wingSeams(m, wing, side, [0.4, 0.7, 0.96]);
    // Black rubber along the front keeps the ice off
    frontEdge(m, wing, INK);
    wicks(m, wing, [0.7, 0.82, 0.94]);
    for (const z of [0.75, 2.05]) xLathe(m, [[0.01, -0.2], [0.035, 0], [0.01, 0.24]], 0.42, 1.31, side * z, PLANE_WHITE, 8);
    m.box(0.05, 0.05, 0.14, -0.54, 1.38, side * 2.3, '#fff3cf').ball(0.045, -0.3, 1.43, side * 3.55, side > 0 ? RED : GREEN);
    // The engine under the wing: its air scoop, a teal band, and the exhaust on the outside
    m.at(-0.38, 1.26, side * 1.35, 0, (e) => {
      hullBody(e, [[0.115, -0.74, 0, 1], [0.17, -0.6, -0.01, 1.08], [0.2, -0.25, -0.02, 1.12, 2.3], [0.18, 0.5, 0.01, 1.05, 2.3], [0.04, 1.12, 0.08, 1]], 0, 0, 0, PLANE_WHITE, 18);
      hullBody(e, [[0.17, -0.6, -0.01, 1.08], [0.2, -0.25, -0.02, 1.12, 2.3]], 0, 0, 0, ORANGE, 18, [-0.44, -0.3], 0.007);
      e.box(0.3, 0.09, 0.2, -0.5, -0.24, 0, PLANE_WHITE).box(0.02, 0.06, 0.15, -0.655, -0.225, 0, INK);
      e.tube([[-0.1, -0.02, side * 0.17], [0.06, -0.03, side * 0.24], [0.26, -0.02, side * 0.25]], 0.055, IRON, 8);
      for (const x of [-0.12, 0.2]) xLathe(e, [[0.206, x - 0.006], [0.206, x + 0.006]], 0, 0, 0, SEAM, 18);
    });
  }
  crispLoft(m, [finAirfoil(1.05, 1.7, 1.34, 0.04), finAirfoil(2.05, 0.95, 1.62, 0.06)], ORANGE, false);
  crispLoft(m, [finAirfoil(1.9, 1.25, 1.18, 0.12), finAirfoil(2.65, 0.88, 2.55, 0.08)], ORANGE);
  xLathe(m, [[0.01, -0.5], [0.055, -0.25], [0.06, 0.25], [0.01, 0.6]], 3.0, 2.55, 0, PLANE_WHITE, 10);
  for (const side of [-1, 1] as const) {
    m.rod([2.83, 1.36, side * 0.04], [3.3, 2.5, side * 0.02], 0.008, TEAL, 0.006, 4);
    m.mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.014, 20).rotateX(Math.PI / 2), 2.72, 1.98, side * 0.052, GOLD);
    const rings = [airfoil(2.6, 0.86, 2.55, 0.085, side * 0.04, side), airfoil(2.85, 0.55, 2.55, 0.05, side * 1.28, side)];
    crispLoft(m, rings, PLANE_WHITE);
    wingSeams(m, rings, side, [0.92]);
    frontEdge(m, rings, INK);
    wicks(m, rings, [0.6, 0.92]);
  }
}

export function propGear(m: Massing) {
  m.cylinder(0.042, 0.05, 0.56, -2.15, 0.14, 0, STEEL, 8).rod([-2.15, 0.5, 0], [-2.4, 0.66, 0], 0.018, IRON);
  for (const side of [-1, 1]) m.box(0.34, 0.18, 0.02, -2.12, 0.5, side * 0.14, PLANE_WHITE);
  wheelPair(m, -2.15, 0.13, 0, 0.13, 0.07);
  for (const side of [-1, 1] as const) {
    // Short legs out of the pods
    m.rod([0.14, 0.62, side * 0.4], [0.18, 0.2, side * 0.62], 0.05, STEEL, 0.045, 8).rod([0.4, 0.62, side * 0.38], [0.18, 0.24, side * 0.6], 0.022, IRON);
    wheelPair(m, 0.18, 0.16, side * 0.66, 0.16, 0.075);
  }
}

/** Six curved blades around their own middle. */
export function propBlades(m: Massing) {
  xLathe(m, [[0.005, -0.2], [0.07, -0.12], [0.108, 0.02], [0.108, 0.06]], 0, 0, 0, ORANGE, 16);
  for (let i = 0; i < 6; i++) blade(m, (i * Math.PI) / 3, [0.07, 0.54], 0.11, INK, YELLOW);
}

/* ---------- Fine-Tuned Ground Support Vehicles ---------- */

/** An upright wheel that rolls along x. */
function hubWheel(m: Massing, x: number, y: number, z: number, r: number, w = 0.14) {
  const disc = (radius: number, wide: number, shade: Shade, sides: number) => m.mesh(new THREE.CylinderGeometry(radius, radius, wide, sides).rotateX(Math.PI / 2), x, y, z, shade);
  disc(r, w, TYRE, 16);
  disc(r * 0.55, w + 0.02, STEEL, 10);
}

const SKIN = ['#8a5a3c', '#a06a47', '#6f452d'];

/** Someone about as tall as a plane's door, seen from above: enough shape to read as a person. `wave` lifts an arm. */
export function person(m: Massing, x: number, y: number, z: number, turn: number, top: Shade, legs: Shade = '#39424f', wave = false, extra?: (p: Massing) => void) {
  const skin = SKIN[Math.abs(Math.round(x * 7 + z * 3)) % 3]!;
  m.at(x, y, z, turn, (p) => {
    for (const s of [-1, 1]) p.box(0.09, 0.36, 0.1, s * 0.06, 0, 0, legs).box(0.1, 0.05, 0.16, s * 0.06, 0, 0.03, INK);
    p.of('fabric').turned([[0.11, 0], [0.13, 0.16], [0.14, 0.27], [0.05, 0.34]], 0, 0.34, 0, top, 9);
    p.rod([-0.14, 0.62, 0], [-0.18, 0.36, 0.03], 0.035, top, 0.03, 5);
    if (wave) p.rod([0.14, 0.62, 0], [0.26, 0.88, 0.04], 0.035, top, 0.03, 5).of('paint').box(0.06, 0.06, 0.06, 0.27, 0.88, 0.04, skin);
    else p.rod([0.14, 0.62, 0], [0.18, 0.36, 0.03], 0.035, top, 0.03, 5);
    p.of('paint').mesh(new THREE.IcosahedronGeometry(0.1, 2), 0, 0.79, 0, skin).mesh(new THREE.SphereGeometry(0.108, 9, 6, 0, Math.PI * 2, 0, 1.45), 0, 0.805, -0.012, '#1d1512');
    p.of();
    extra?.(p);
  });
}

export const suitcase = (colour: string) => (p: Massing) => p.box(0.12, 0.26, 0.2, 0.27, 0.04, 0, colour).rod([0.27, 0.3, 0.07], [0.22, 0.42, 0.04], 0.01, STEEL);
const HIVIS = '#d7e04a';

function people(m: Massing) {
  // Ground crew in yellow
  person(m, -9.4, 0.09, 1.8, 120, HIVIS, '#2f4858');
  person(m, 4.4, 0.09, 3.4, 40, HIVIS, '#2f4858');
  person(m, 24.4, 0.29, -8.4, 10, '#3f6f8f', '#2f4858');
  person(m, 28.6, 0.09, 0.8, -60, HIVIS, '#2f4858');
  // Travellers walking from the terminal
  person(m, -13.2, 0.24, -6.9, 30, CRIMSON, '#39424f', false, suitcase(TEAL));
  person(m, -16.6, 0.24, -7, -20, '#3b7dd8', '#e8dcc6', false, suitcase(ORANGE));
  person(m, -17.3, 0.24, -6.8, -30, '#e08aa8', '#5b4a7a');
  // Families wave from the terrace
  for (const [x, c, w] of [[-27.4, ORANGE, true], [-26.7, '#5b8f54', false], [-23.2, '#3b7dd8', true], [-7.4, '#e0a33a', true], [-6.6, CRIMSON, false], [-3.2, '#7a5fb0', true]] as const) person(m, x, 4.35, -8.75, x * 9, c, '#39424f', w);
  // At the back, where cars stop
  person(m, -11.6, 0.24, -16.4, 160, '#5b8f54', '#39424f', false, suitcase(CRIMSON));
  person(m, -19.4, 0.24, -16.5, 200, '#e0a33a', '#39424f', true);
}

function car(m: Massing, x: number, z: number, turn: number, colour: string, taxi = false) {
  m.at(x, 0.07, z, turn, (c) => {
    c.soft(1.9, 0.36, 0.86, 0, 0.14, 0, colour, 0.3).soft(1.05, 0.34, 0.76, 0.08, 0.44, 0, DARK_GLASS, 0.35).soft(0.8, 0.06, 0.7, 0.08, 0.75, 0, colour, 0.4);
    for (const wx of [-0.58, 0.58]) for (const wz of [-0.4, 0.4]) hubWheel(c, wx, 0.15, wz, 0.15, 0.1);
    for (const lz of [-0.28, 0.28]) c.window(0.05, 0.08, -0.95, 0.3, lz, 'side').box(0.04, 0.08, 0.14, 0.94, 0.3, lz, RED);
    if (taxi) c.box(0.16, 0.12, 0.36, 0.08, 0.81, 0, PAPER);
  });
}

/** Pushes planes back from the terminal: low, heavy, with a bar in front. */
export function pushTug(m: Massing) {
  m.soft(1.7, 0.42, 1, 0, 0.16, 0, YELLOW, 0.2).box(1.74, 0.09, 1.04, 0, 0.26, 0, INK);
  m.box(0.6, 0.06, 0.8, 0.34, 0.98, 0, YELLOW);
  for (const px of [0.1, 0.58]) for (const pz of [-0.34, 0.34]) m.rod([px, 0.56, pz], [px, 0.98, pz], 0.025, IRON, 0.025, 5);
  person(m, 0.34, 0.3, 0, -90, ORANGE);
  m.box(0.05, 0.3, 0.66, 0.02, 0.56, 0, DARK_GLASS);
  m.rod([-0.85, 0.24, 0], [-1.7, 0.2, 0], 0.045, RED).box(0.08, 0.12, 0.4, -1.72, 0.14, 0, IRON);
  for (const wx of [-0.52, 0.52]) for (const wz of [-0.48, 0.48]) hubWheel(m, wx, 0.22, wz, 0.22, 0.16);
  for (const lz of [-0.32, 0.32]) m.window(0.05, 0.1, -0.86, 0.4, lz, 'side');
  m.ball(0.06, 0.34, 1.07, 0, ORANGE);
}

function fireTruck(m: Massing) {
  m.box(3.15, 0.14, 1.16, 0, 0.24, 0, IRON);
  m.soft(3.1, 0.82, 1.16, 0, 0.34, 0, RED, 0.16);
  m.box(3.14, 0.14, 1.19, 0, 0.64, 0, YELLOW);
  // Silver equipment roll-up shutters along both flanks
  for (const side of [-1, 1] as const) {
    for (const sx of [0.05, 0.88]) m.box(0.68, 0.48, 0.03, sx, 0.44, side * 0.58, STEEL);
    m.window(0.56, 0.34, -1.02, 0.94, side * 0.58);
    // Wing mirrors
    m.rod([-1.46, 1.05, side * 0.58], [-1.52, 1.05, side * 0.68], 0.015, IRON).box(0.04, 0.18, 0.08, -1.52, 0.96, side * 0.68, IRON);
  }
  m.soft(1.06, 0.58, 1.12, -0.96, 0.82, 0, RED, 0.18);
  m.tilted(0.08, 0.42, 0.98, -1.49, 1.06, 0, 0.18, DARK_GLASS);
  // Roof lightbar, aluminum ladder & water cannon turret
  m.box(0.22, 0.1, 0.76, -0.92, 1.4, 0, ORANGE);
  for (const lz of [0.28, 0.44]) m.rod([0.0, 1.2, lz], [1.45, 1.2, lz], 0.018, STEEL);
  for (let r = 0; r < 6; r++) m.rod([0.12 + r * 0.24, 1.2, 0.28], [0.12 + r * 0.24, 1.2, 0.44], 0.014, STEEL);
  m.cylinder(0.14, 0.16, 0.2, -0.15, 1.16, -0.1, IRON, 10).rod([-0.15, 1.34, -0.1], [-0.82, 1.52, -0.1], 0.048, STEEL);
  for (const wx of [-0.96, 0.18, 1.0]) {
    for (const wz of [-0.58, 0.58]) hubWheel(m, wx, 0.26, wz, 0.25, 0.15);
  }
}

export function fuelTanker(m: Massing) {
  // Windows, mirrors, lamps, a reel of hose and a ladder
  for (const side of [-1, 1] as const) {
    m.window(0.5, 0.3, -1.6, 0.76, side * 0.5).box(0.06, 0.2, 0.05, -2.02, 0.7, side * 0.6, INK).window(0.05, 0.11, -2.07, 0.42, side * 0.36, 'side');
    m.box(2.5, 0.05, 0.07, 0.45, 0.42, side * 0.48, YELLOW);
    m.box(0.04, 0.1, 0.12, 1.64, 0.34, side * 0.36, RED);
  }
  m.of('metal').tube([[1.3, 0.55, 0.52], [1.45, 0.7, 0.52], [1.3, 0.85, 0.52], [1.15, 0.7, 0.52], [1.3, 0.56, 0.52]], 0.045, INK).of();
  for (const lz of [-0.16, 0.16]) m.rod([1.78, 0.35, lz], [1.78, 1.45, lz], 0.02, STEEL, 0.02, 5);
  for (let i = 0; i < 5; i++) m.rod([1.78, 0.5 + i * 0.2, -0.16], [1.78, 0.5 + i * 0.2, 0.16], 0.015, STEEL, 0.015, 5);
  m.box(3.8, 0.14, 0.94, -0.25, 0.22, 0, IRON);
  m.soft(1.12, 0.88, 1.0, -1.5, 0.28, 0, PLANE_WHITE, 0.2);
  m.box(0.08, 0.34, 0.88, -2.06, 0.74, 0, DARK_GLASS);
  m.box(0.18, 0.08, 0.46, -1.5, 1.16, 0, ORANGE);
  xLathe(m, [[0.04, -1.26], [0.45, -1.08], [0.48, 1.08], [0.04, 1.26]], 0.48, 0.94, 0, PLANE_WHITE, 20);
  xLathe(m, [[0.492, -0.24], [0.492, 0.24]], 0.48, 0.94, 0, RED, 20);
  m.box(2.1, 0.04, 0.24, 0.48, 1.43, 0, IRON);
  for (const wx of [-1.5, 0.08, 1.18]) {
    for (const wz of [-0.5, 0.5]) hubWheel(m, wx, 0.23, wz, 0.22, 0.13);
  }
}

function shuttleBus(m: Massing) {
  for (const side of [-1, 1] as const) m.box(0.05, 0.24, 0.08, -1.82, 0.86, side * 0.64, INK).window(0.05, 0.12, -1.77, 0.52, side * 0.4, 'side').box(0.04, 0.12, 0.12, 1.76, 0.5, side * 0.42, RED);
  m.box(0.56, 0.86, 0.02, 1.22, 0.3, 0.575, DARK_GLASS).box(0.03, 0.86, 0.03, 1.22, 0.3, 0.585, STEEL);
  m.soft(3.5, 1.14, 1.14, 0, 0.24, 0, PLANE_WHITE, 0.18);
  m.box(3.53, 0.22, 1.16, 0, 0.46, 0, TEAL);
  for (const side of [-1, 1] as const) {
    for (let w = 0; w < 4; w++) m.window(0.62, 0.42, -1.05 + w * 0.72, 0.78, side * 0.57);
  }
  m.box(0.08, 0.46, 0.98, -1.75, 0.76, 0, DARK_GLASS);
  m.box(1.1, 0.12, 0.68, 0.3, 1.38, 0, PAPER);
  for (const wx of [-1.08, 1.08]) {
    for (const wz of [-0.56, 0.56]) hubWheel(m, wx, 0.23, wz, 0.22, 0.13);
  }
}

export function boardingStairs(m: Massing) {
  m.box(1.58, 0.12, 0.74, 0, 0.14, 0, PLANE_WHITE);
  for (const [wx, wz] of [[-0.55, 0.35], [0.55, 0.35], [-0.55, -0.35], [0.55, -0.35]] as const) hubWheel(m, wx, 0.14, wz, 0.13, 0.08);
  for (let i = 0; i < 8; i++) m.box(0.18, 0.05, 0.58, 0.62 - i * 0.17, 0.24 + i * 0.125, 0, STEEL);
  m.box(0.42, 0.08, 0.64, -0.72, 1.18, 0, STEEL);
  for (const z of [-0.31, 0.31]) {
    m.box(0.04, 0.24, 0.04, -0.9, 1.24, z, YELLOW);
    m.rod([0.66, 0.26, z], [0.66, 0.58, z], 0.025, YELLOW);
    m.rod([-0.72, 1.24, z], [-0.72, 1.58, z], 0.025, YELLOW);
    m.rod([0.66, 0.56, z], [-0.72, 1.56, z], 0.025, YELLOW);
  }
}

export function baggageTrain(m: Massing) {
  person(m, 0.3, 0.32, 0, -90, HIVIS);
  for (const lz of [-0.22, 0.22]) m.window(0.05, 0.09, -0.585, 0.32, lz, 'side');
  m.soft(1.14, 0.44, 0.68, 0, 0.14, 0, YELLOW, 0.18);
  m.box(0.56, 0.44, 0.6, -0.12, 0.56, 0, IRON);
  m.window(0.42, 0.28, -0.12, 0.62, 0.31);
  m.ball(0.065, -0.12, 1.04, 0, ORANGE);
  for (const [wx, wz] of [[-0.36, 0.34], [0.36, 0.34], [-0.36, -0.34], [0.36, -0.34]] as const) hubWheel(m, wx, 0.14, wz, 0.14, 0.08);

  for (const cx of [1.46, 2.86, 4.26]) {
    m.rod([cx - 0.72, 0.2, 0], [cx - 0.48, 0.2, 0], 0.025, IRON);
    m.box(0.98, 0.08, 0.62, cx, 0.16, 0, STEEL);
    for (const [px, pz] of [[-0.46, 0.28], [0.46, 0.28], [-0.46, -0.28], [0.46, -0.28]] as const) m.rod([cx + px, 0.24, pz], [cx + px, 0.74, pz], 0.02, IRON);
    m.box(1.02, 0.05, 0.64, cx, 0.74, 0, IRON);
    // Detailed suitcases with brass straps & handles!
    m.box(0.32, 0.24, 0.44, cx - 0.22, 0.24, 0.02, TEAL).box(0.33, 0.25, 0.04, cx - 0.22, 0.24, 0.12, BRASS);
    m.box(0.28, 0.22, 0.4, cx + 0.16, 0.24, -0.02, CRIMSON).box(0.29, 0.23, 0.04, cx + 0.16, 0.24, -0.1, PAPER);
    m.box(0.26, 0.16, 0.34, cx - 0.04, 0.48, 0, GOLD);
    for (const [wx, wz] of [[-0.32, 0.28], [0.32, 0.28], [-0.32, -0.28], [0.32, -0.28]] as const) hubWheel(m, cx + wx, 0.11, wz, 0.11, 0.06);
  }
}

function floodlightMast(m: Massing, x: number, z: number) {
  m.box(0.56, 0.22, 0.56, x, 0, z, STONE).cylinder(0.22, 0.26, 0.28, x, 0.22, z, IRON, 10);
  m.cylinder(0.07, 0.14, 7.1, x, 0.5, z, PIPE, 10);
  // Crossarm with 3 individual angled floodlight projector housings
  m.rod([x - 0.75, 7.55, z], [x + 0.75, 7.55, z], 0.045, IRON);
  for (const lx of [-0.55, 0, 0.55]) {
    m.box(0.36, 0.22, 0.24, x + lx, 7.58, z + 0.14, IRON);
    m.window(0.3, 0.16, x + lx, 7.6, z + 0.27);
  }
}

function windsock(m: Massing, x: number, z: number) {
  // Segmented white & orange aviation marker ring around the windsock mast!
  for (let i = 0; i < 12; i++) {
    m.at(x, 0.06, z, i * 30, (s) => s.box(0.42, 0.05, 0.22, 0, 0, 1.05, i % 2 ? ORANGE : PAPER));
  }
  m.cylinder(0.18, 0.22, 0.18, x, 0.04, z, STONE, 10);
  m.cylinder(0.038, 0.065, 3.3, x, 0.22, z, PAPER, 10);
}

/* ---------- Airfield: Runway, Curved Taxiways, Markings, Edge Lights & Grass Tufts ---------- */

function runwayDigit(m: Massing, digit: '0' | '9' | '2' | '7', x: number, y: number, z: number, facing: 1 | -1) {
  const segs: Record<typeof digit, readonly (readonly [number, number, number, number])[]> = {
    '0': [[-0.85, 0, 0.24, 0.96], [0.85, 0, 0.24, 0.96], [0, -0.38, 1.88, 0.22], [0, 0.38, 1.88, 0.22]],
    '9': [[-0.85, 0, 0.24, 0.96], [0.02, 0, 0.22, 0.96], [0.85, 0, 0.24, 0.96], [0.42, -0.38, 1.04, 0.22], [0, 0.38, 1.88, 0.22]],
    '2': [[-0.85, 0, 0.24, 0.96], [0, 0, 0.22, 0.96], [0.85, 0, 0.24, 0.96], [0.42, 0.38, 1.02, 0.22], [-0.42, -0.38, 1.02, 0.22]],
    '7': [[0.85, 0, 0.24, 0.96], [0, 0.38, 1.88, 0.22]],
  };
  for (const [u, v, lu, lv] of segs[digit]) {
    m.box(lu, 0.025, lv, x + u * facing, y, z + v * facing, PAPER);
  }
}

/** The runway, from its west end to its east end. Planes land and leave towards the west. */
export const RUNWAY = { from: -41, to: 83, z: 19.2 } as const;
/** Where the middle of each plane stands when it is parked. */
export const STANDS = { prop: [-24.6, -1.5], jet: [-5.2, -0.7], liner: [11, 3.4] } as const;
/** The front edge of the apron. */
const EDGE = 11.4;
const LIT = { z0: RUNWAY.z - 5.05, z1: RUNWAY.z + 5.05 };

function runway(m: Massing) {
  const { from, to, z } = RUNWAY;
  const [mid, long] = [(from + to) / 2, to - from];
  roundedPad(m, long + 2.4, 11.4, 0.9, 0.09, mid, 0, z, SHOULDER);
  m.box(long, 0.12, 9, mid, 0, z, ASPHALT);
  // A round end, where planes turn
  m.cylinder(8.2, 8.2, 0.1, to - 6, 0, z, SHOULDER, 40).cylinder(7.4, 7.4, 0.122, to - 6, 0, z, ASPHALT, 40);

  for (const dz of [-4.1, 4.1]) m.box(long - 18, 0.025, 0.2, mid - 6.5, 0.12, z + dz, PAPER);
  for (const ex of [from + 4, to - 18]) for (const dz of [-3.1, -2.25, -1.4, -0.55, 0.55, 1.4, 2.25, 3.1]) m.box(3.2, 0.025, 0.44, ex, 0.12, z + dz, PAPER);
  runwayDigit(m, '0', from + 8.4, 0.12, z - 0.82, 1);
  runwayDigit(m, '9', from + 8.4, 0.12, z + 0.82, 1);
  runwayDigit(m, '2', to - 22.4, 0.12, z + 0.82, -1);
  runwayDigit(m, '7', to - 22.4, 0.12, z - 0.82, -1);
  for (const ax of [from + 16, to - 30]) for (const dz of [-2.05, 2.05]) m.box(4.4, 0.025, 0.76, ax, 0.12, z + dz, PAPER);
  for (let x = from + 13; x < to - 26; x += 5.76) m.box(3, 0.025, 0.32, x, 0.12, z, PAPER);
  // The yellow line planes follow when they turn round
  for (let a = 0; a < 20; a++) {
    const t = (a / 20) * Math.PI * 2;
    m.at(to - 6 + Math.cos(t) * 3.6, 0.122, z + Math.sin(t) * 3.2, (-t * 180) / Math.PI + 90, (p) => p.box(0.8, 0.02, 0.16, 0, 0, 0, YELLOW));
  }
  // Rubber left behind by the wheels
  for (let i = 0; i < 34; i++) {
    const side = i % 2 ? 1 : -1;
    m.box(2.5 + m.random() * 6, 0.004, 0.1 + m.random() * 0.1, to - 24 - m.random() * 16, 0.1225 + i * 0.0002, z + side * (0.95 + m.random() * 0.7), '#22252b');
  }

  // Lights along both edges, in the middle, and four that show pilots whether they are too high or too low
  for (let x = from + 2; x <= to - 14; x += 6) for (const lz of [LIT.z0, LIT.z1]) {
    m.cylinder(0.09, 0.11, 0.1, x, 0.08, lz, IRON, 6).cylinder(0.035, 0.04, 0.22, x, 0.18, lz, YELLOW, 6).box(0.11, 0.11, 0.11, x, 0.38, lz, PAPER);
  }
  for (let i = 0; i < 4; i++) m.box(0.42, 0.22, 0.34, to - 32 + i * 0.85, 0.2, z + 6.6, ORANGE).box(0.05, 0.14, 0.05, to - 32 + i * 0.85, 0.08, z + 6.6, IRON);
  // Rows of lamps over the beach lead them in
  for (let i = 0; i < 5; i++) {
    const x = to + 3 + i * 3.2;
    m.box(0.1, 0.5, 3.4 - i * 0.2, x, 0.02, z, IRON);
    for (const dz of [-1.4, -0.7, 0, 0.7, 1.4]) m.box(0.14, 0.12, 0.14, x, 0.5, z + dz * (1 - i * 0.06), PAPER);
  }
}

function airfield(m: Massing) {
  const rz = RUNWAY.z;
  roundedPad(m, 70.4, 29, 2.2, 0.09, 1.8, 0, -3.1, APRON);
  // Joints between the slabs of concrete
  for (let x = -28; x <= 34; x += 6.2) m.box(0.06, 0.004, 17.4, x, 0.09, 2.4, '#8b867c');
  for (const z of [-1.4, 4.4]) m.box(68, 0.004, 0.06, 1.8, 0.09, z, '#8b867c');
  // Drop-off road and car park behind the terminal
  roundedPad(m, 38, 3.6, 1.4, 0.07, -14, 0, -19.2, ROAD);
  for (let x = -30; x <= 2; x += 3.4) m.box(1.5, 0.02, 0.14, x, 0.075, -19.2, PAPER);
  roundedPad(m, 15, 7.4, 0.9, 0.07, 12.4, 0, -20.4, ROAD);
  for (let i = 0; i < 6; i++) m.box(0.09, 0.02, 2.5, 6.9 + i * 2.2, 0.075, -22.2, PAPER);
  runway(m);

  // A way from each stand straight to the runway
  for (const [tx] of Object.values(STANDS)) {
    curvedTaxiway(m, tx, EDGE - 0.3, rz - 4.4, 5, 0, 0.1, ASPHALT);
    m.box(0.22, 0.025, rz - EDGE - 1, tx, 0.105, (EDGE + rz) / 2 - 1.6, YELLOW);
    m.box(4.2, 0.025, 0.16, tx, 0.105, rz - 5.9, YELLOW);
    for (let d = -1.8; d <= 1.81; d += 0.72) m.box(0.42, 0.025, 0.12, tx + d, 0.105, rz - 6.2, YELLOW);
    for (const lx of [-0.36, 0.36]) m.cylinder(0.03, 0.03, 0.22, tx - 3.7 + lx, 0.09, 13.2, IRON, 6);
    m.box(1.02, 0.38, 0.14, tx - 3.7, 0.26, 13.2, RED).box(0.84, 0.18, 0.16, tx - 3.7, 0.36, 13.2, PAPER);
  }
  m.box(62, 0.025, 0.2, -1, 0.1, 9.4, YELLOW);
  for (const [sx, stop, wide] of [[STANDS.prop[0], -4.8, 7.6], [STANDS.jet[0], -5.8, 9.6], [STANDS.liner[0], -4.2, 16]] as const) {
    m.box(0.18, 0.025, EDGE - stop, sx, 0.1, (EDGE + stop) / 2, YELLOW).box(1.8, 0.025, 0.18, sx, 0.1, stop, YELLOW);
    // Red lines that everything else stays behind
    for (const side of [-1, 1]) m.box(0.1, 0.02, 10.4, sx + (side * wide) / 2, 0.095, 1.6, RED);
    for (const [cx, cz] of [[-wide / 2 + 0.4, 6.4], [wide / 2 - 0.4, 6.4]] as const) m.turned([[0.2, 0], [0.2, 0.05], [0.13, 0.05], [0.09, 0.22]], sx + cx, 0.09, cz, ORANGE, 8).turned([[0.092, 0], [0.07, 0.1]], sx + cx, 0.31, cz, PAPER, 8).turned([[0.07, 0], [0.02, 0.16]], sx + cx, 0.41, cz, ORANGE, 8);
  }
  // Oil and wear
  for (let i = 0; i < 26; i++) {
    const [sx, sz] = Object.values(STANDS)[i % 3]!;
    const r = 0.16 + m.random() * 0.42;
    m.cylinder(r, r, 0.004, sx + (m.random() - 0.5) * 5, 0.0905 + i * 0.0003, sz + (m.random() - 0.4) * 7, i % 2 ? '#87827a' : '#7b766e', 11);
  }

  // Grass between the ways and in front of the runway
  for (let i = 0; i < 95; i++) {
    const front = m.random() > 0.4;
    const gx = front ? RUNWAY.from + m.random() * (RUNWAY.to - RUNWAY.from) : -32 + m.random() * 66;
    const gz = front ? rz + 6.6 + m.random() * 2.2 : EDGE + 0.6 + m.random() * 1.4;
    if (!front && Object.values(STANDS).some(([x]) => Math.abs(gx - x) < 5)) continue;
    m.of('leaf').fronds(4, 0.22 + m.random() * 0.14, 0.032, gx, 0.08, gz, i % 3 ? '#6d9443' : '#8aae54', 1.3).of();
  }
  // A light fence between the runway and the beach
  for (let x = RUNWAY.from; x <= RUNWAY.to - 14; x += 4) m.cylinder(0.035, 0.035, 0.95, x, 0.02, rz + 9.6, PIPE, 5);
  for (const y of [0.35, 0.65, 0.92]) m.rod([RUNWAY.from, y, rz + 9.6], [RUNWAY.to - 15, y, rz + 9.6], 0.014, PIPE, 0.014, 4);
  for (const px of [-27.5, -2.5]) clayPot(m, px, 0.08, -17.1, 0.95);

  // Landside arrival plaza shade trees & flowering bougainvillea bushes flanking the terminal drop-off lane
  const plazaTree = (tx: number, tz: number, size: number, bloom?: string) => {
    m.at(tx, 0.06, tz, tx * 29, (t) => {
      t.of('wood').tube([[0, -0.1, 0], [0.05, 0.8 * size, 0.03], [-0.04, 1.6 * size, 0]], 0.22 * size, DARK_TEAK, 10);
      for (let r = 0; r < 4; r++) {
        const a = r * 1.57 + 0.3;
        t.rod([0, 0.35 * size, 0], [Math.cos(a) * 0.5 * size, -0.05, Math.sin(a) * 0.5 * size], 0.08 * size, DARK_TEAK, 0.04 * size, 6);
      }
      for (const [bx, by, bz] of [[0.9, 2.3, 0.35], [-0.88, 2.25, 0.28], [0.1, 2.4, -0.85]] as const) {
        t.rod([0, 1.3 * size, 0], [bx * size, by * size, bz * size], 0.11 * size, DARK_TEAK, 0.06 * size, 6);
      }
      t.of();
      t.bush(1.15 * size, 0, 2.8 * size, 0, LEAF, 110, bloom, 0.76, 1)
        .bush(0.92 * size, 0.88 * size, 2.45 * size, 0.35 * size, LIGHT_LEAF, 85, bloom, 0.76, 1)
        .bush(0.9 * size, -0.86 * size, 2.4 * size, 0.3 * size, LEAF, 82, bloom, 0.76, 1)
        .bush(0.88 * size, 0.1 * size, 2.5 * size, -0.85 * size, LIGHT_LEAF, 80, bloom, 0.78, 1);
    });
  };
  plazaTree(-33.8, -16.8, 0.95, GOLD);
  plazaTree(1.8, -16.2, 0.92, PINK);
}

/** Where the radar turns, on top of the control tower. */
export const RADAR: Point = [TX - 0.55, 16.95, TZ + 0.15];

/** The dish alone, around its own middle, because it turns. */
export function airportRadar(m: Massing) {
  // Curved 5-segment parabolic reflector screen with horizontal & vertical lattice ribs + feed horn!
  for (const seg of [-2, -1, 0, 1, 2]) {
    const sx = seg * 0.42;
    const sz = (seg * seg) * 0.045;
    m.at(sx, 0, sz, -seg * 11, (p) => {
      p.box(0.44, 0.68, 0.05, 0, -0.34, 0, PLANE_WHITE);
      p.box(0.45, 0.08, 0.07, 0, 0.28, 0, ORANGE);
      p.box(0.45, 0.08, 0.07, 0, -0.34, 0, ORANGE);
    });
  }
  m.rod([-0.38, -0.1, 0.04], [0, -0.05, 0.72], 0.022, IRON);
  m.rod([0.38, -0.1, 0.04], [0, -0.05, 0.72], 0.022, IRON);
  m.box(0.14, 0.14, 0.16, 0, -0.12, 0.72, ORANGE);
}

const HALL = [-14.8, -11.5] as const;
/** Lettering over both entrances and on the hangar. */
export const airportSigns: Sign[] = [
  { text: 'SAHAN INTERNATIONAL', at: [HALL[0], 3.86, HALL[1] + 5.79], size: [6.4, 0.6], colour: '#fff3d8' },
  { text: 'SAHAN INTERNATIONAL', at: [HALL[0], 3.86, HALL[1] - 5.79], size: [6.4, 0.6], colour: '#fff3d8', turn: 180 },
  ...(Object.values(STANDS).map(([x, z], i) => ({ text: String(i + 1), at: [x - 1.7, 0.125, z + 5.4], size: [1.5, 1.7], colour: '#e6b238', lying: true })) satisfies Sign[]),
  { text: 'HANGAR 1', at: [21.6, 4.85, -7.13], size: [4.2, 0.86], colour: '#246f78' },
];

export function* airportOutside(m: Massing): Pieces {
  airfield(m);
  yield;
  terminal(m);
  yield;
  controlTower(m);
  yield;
  hangarAndFuel(m);
  yield;
  windsock(m, SOCK[0], SOCK[2]);
  // Three tall lamps over the apron
  floodlightMast(m, -32.2, -6.5);
  floodlightMast(m, 1.8, -6.5);
  floodlightMast(m, 16.4, -6.2);

  m.at(33.4, 0.09, 4.6, 180, (f) => fireTruck(f));
  m.at(-23.5, 0.07, -19.2, 0, (bus) => shuttleBus(bus));
  car(m, -14.6, -18.6, 0, '#e6b238', true);
  car(m, -11.9, -18.6, 0, '#e6b238', true);
  (['#c4d2dc', '#3b6ea5', '#b8433a', '#f0ece2', '#4b5a52'] as const).forEach((colour, i) => i !== 3 && car(m, 8 + i * 2.2, -22.1, i % 2 ? 90 : -90, colour));
  yield;
  people(m);
  yield;
  if (isChristmas()) christmasTree(m);
}

/** A small tree by the entrance, only in the season. */
function christmasTree(m: Massing) {
  const [x, z] = [-9.2, -5.4];
  m.cylinder(0.34, 0.28, 0.42, x, 0.09, z, CRIMSON, 12);
  for (const [r, y, h] of [[0.95, 0.5, 0.95], [0.75, 1.05, 0.9], [0.54, 1.6, 0.8], [0.32, 2.1, 0.62]] as const) m.of('leaf').cylinder(0.04, r, h, x, y, z, '#2f6f45', 11).of();
  for (let i = 0; i < 22; i++) {
    const [t, a] = [i / 22, i * 2.4];
    m.of('gloss').mesh(new THREE.IcosahedronGeometry(0.075, 1), x + Math.cos(a) * 0.82 * (1 - t), 0.72 + t * 1.85, z + Math.sin(a) * 0.82 * (1 - t), [GOLD, CRIMSON, '#3b7dd8', PAPER][i % 4]!).of();
  }
  m.of('gloss').mesh(new THREE.OctahedronGeometry(0.17), x, 2.85, z, GOLD).of();
}

/** Where the windsock hangs. It turns with the wind. */
export const SOCK: Point = [37.6, 3.35, 7.6];
export function windsockCloth(m: Massing) {
  m.rod([0, 0.1, 0], [0.22, 0.1, 0], 0.02, IRON);
  for (const [a, b, from, to, c] of [[0.23, 0.19, 0, 0.56, ORANGE], [0.19, 0.14, 0.56, 1.1, PAPER], [0.14, 0.09, 1.1, 1.62, ORANGE]] as const) xLathe(m, [[a, from], [b, to]], 0.2, 0.02 - from * 0.07, 0, c, 14);
}
