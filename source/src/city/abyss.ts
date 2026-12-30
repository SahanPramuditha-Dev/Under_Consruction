import * as THREE from 'three';
import type { Sign } from './home';
import { LIGHT, type Massing, type Point, type Shade } from './massing';

/*
 * The ABYSS, the submarine from Sahan's own game, and its small yellow companion. One model for both places:
 * small at the pier, and full size on the undersea tour. Drawn here at full size: 40 long, 3.2 round, the bow at +z.
 */

export const HULL = 3.2;
export const SAIL = 5.5;
export const SAIL_TOP = 6.9;
/** Where the large lamps are, and where the small one rests. */
export const BOW_LAMPS: Point = [2.05, 0.8, 17.96];
export const CRADLE: Point = [0, 4.55, -10];
export const COMPANION = 1.12;
/** How it is made smaller for the pier, and how high its middle lies above the water there. */
export const PIER_SCALE = 0.3;
export const FLOATS = 0.42;

const [DARK, SLATE, FIN, METAL, BRASS, PALE, GOLD, RED] = ['#22292f', '#39434c', '#46525c', '#a9b4ba', '#c79a45', '#e9e4d4', '#e3b23c', '#c8402f'];
const [YELLOW, ORANGE] = ['#f2bd1d', '#e0561d'];
const TAU = Math.PI * 2;

/** How thick the hull is along its length, from the tail at -1 to the bow at 1. */
export function subRadius(k: number) {
  const z = k * 20;
  if (z > 14) return Math.sqrt(Math.max(0, 1 - Math.min(1, (z - 14) / 6) ** 2.2));
  if (z > -6) return 1;
  return 0.12 + 0.88 * Math.max(0, 1 - Math.min(1, (-6 - z) / 14) ** 1.9) ** 0.75;
}
const radius = (z: number) => HULL * subRadius(z / 20);

/** The skin, in plates that differ a little, with a pale line where the dark top meets the red below. */
function hull(top: string, low: string) {
  const [n, sides] = [80, 48];
  // The rings lie closer together towards the tip of the bow, so that it stays round
  const rings = [...Array.from({ length: n - 11 }, (_, i) => -20 + (40 * i) / n), ...Array.from({ length: 16 }, (_, i) => 14 + 6 * Math.sin(((i + 1) / 16) * (Math.PI / 2)))];
  const g = new THREE.LatheGeometry(rings.map((z) => new THREE.Vector2(Math.max(0.004, radius(z)), z)), sides).rotateX(Math.PI / 2).toNonIndexed();
  const p = g.attributes.position!;
  const colours = new Float32Array(p.count * 3);
  const [above, below, line, c] = [new THREE.Color(top), new THREE.Color(low), new THREE.Color(PALE), new THREE.Color()];
  const some = (a: number, b: number) => (((Math.sin(a * 12.9898 + b * 78.233) * 43758.5453) % 1) + 1) % 1;
  for (let i = 0; i < p.count; i += 3) {
    const [x, y, z] = [0, 1, 2].map((k) => (p.getComponent(i, k) + p.getComponent(i + 1, k) + p.getComponent(i + 2, k)) / 3) as [number, number, number];
    const step = Math.round((Math.atan2(y, x) / TAU) * sides - 0.5);
    const row = Math.floor((z + 20) / 2.5);
    const down = Math.asin(Math.max(-1, Math.min(1, y / Math.hypot(x, y)))) / (TAU / sides);
    const plate = 0.94 + 0.12 * some(row, Math.floor((step + (row % 2) * 3) / 6));
    if (down > -2) c.copy(above).multiplyScalar(plate * (down < 2 ? 0.93 : 1) * (0.985 + 0.03 * some(step, 3)));
    else if (down > -3) c.copy(line).multiplyScalar(0.94 + 0.06 * some(row, step));
    else c.copy(below).multiplyScalar(plate * (0.92 + 0.16 * some(Math.floor(z * 1.4), step)));
    for (let v = 0; v < 3; v++) c.toArray(colours, (i + v) * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  return g;
}

/** Puts something on the hull: `side` is 1 or -1, `angle` runs from the top down, and what is drawn upwards points outwards. */
const onHull = (g: THREE.BufferGeometry, z: number, side: number, angle: number, lift = 0) => {
  const slope = Math.atan2(radius(z - 0.05) - radius(z + 0.05), 0.1);
  return g.rotateX(slope).translate(0, radius(z) + lift, 0).rotateZ(-side * angle);
};
const ring = (r: number, thick: number, sides = LIGHT ? 24 : 44, round = 6) => new THREE.TorusGeometry(r, thick, round, sides);
const lying = (r: number, thick: number, sides = 18, round = 6) => ring(r, thick, sides, round).rotateX(Math.PI / 2);
const disc = (r: number, h: number, sides = 18, end = r) => new THREE.CylinderGeometry(r, end, h, sides);
const slab = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

/** A round window: a brass frame with bolts, and glass that lights up. */
function porthole(m: Massing, z: number, side: number, angle: number, r: number, bolts: number) {
  m.of('metal');
  m.mesh(onHull(lying(r, r * 0.2, bolts > 9 ? 30 : 20, 7), z, side, angle, 0.03), 0, 0, z, BRASS);
  m.mesh(onHull(lying(r * 1.32, r * 0.07, bolts > 9 ? 30 : 20, 5), z, side, angle, 0.01), 0, 0, z, DARK);
  if (!LIGHT) for (let i = 0; i < bolts; i++) {
    const a = ((i + 0.5) / bolts) * TAU;
    m.mesh(onHull(disc(r * 0.075, r * 0.12, 6).translate(Math.cos(a) * r * 1.03, r * 0.2, Math.sin(a) * r * 1.03), z, side, angle, 0.03), 0, 0, z, '#8d6a2b');
  }
  m.of('paint').mesh(onHull(disc(r * 0.9, 0.06, 20), z, side, angle, 0.02), 0, 0, z, 1, true);
}

const wing = (span: number, wide: number, tip: number, sweep: number, thick = 0.16) =>
  new THREE.ExtrudeGeometry(new THREE.Shape([[0, -wide / 2], [0, wide / 2], [span, tip / 2 - sweep], [span, -tip / 2 - sweep]].map(([x, z]) => new THREE.Vector2(x, z))), { depth: thick * 0.4, bevelEnabled: true, bevelSize: 0.1, bevelThickness: thick * 0.3, bevelSegments: 2 }).rotateX(Math.PI / 2).translate(0, thick * 0.2, 0);

/** Everything of the large one that stands still. */
export function abyss(m: Massing, top = '#5d6b77', low = '#8d3227') {
  m.of('paint').mesh(hull(top, low), 0, 0, 0, top);
  // Seams between the plates, and the two bands at the bow
  for (let z = -15; z <= 15; z += LIGHT ? 5 : 2.5) m.mesh(ring(radius(z) + 0.002, 0.018, LIGHT ? 26 : 48, 4), 0, 0, z, SLATE);
  m.mesh(ring(radius(17.05), 0.055), 0, 0, 17.05, DARK).of('metal').mesh(ring(radius(17.3) + 0.01, 0.035), 0, 0, 17.3, BRASS).of('paint');

  /* ---------- the bow ---------- */
  for (const s of [-1, 1]) {
    // Doors of the torpedo tubes, the lamps in their cages, the anchor, and marks for how deep it lies
    for (const a of [1.5, 1.95]) m.mesh(onHull(lying(0.36, 0.03, 18, 4).scale(0.8, 1, 1.35), 18.35, s, a, 0.005), 0, 0, 18.35, DARK);
    const [x, y, z] = [s * BOW_LAMPS[0], BOW_LAMPS[1], BOW_LAMPS[2]];
    m.mesh(disc(0.44, 0.8, 20, 0.5).rotateX(Math.PI / 2), x, y, z - 0.4, DARK).rod([x * 0.86, y * 0.8, z - 1.2], [x, y, z - 0.6], 0.22, SLATE, 0.3, 10);
    m.of('metal').mesh(ring(0.44, 0.06, 22), x, y, z, BRASS);
    for (const t of [0, Math.PI / 2]) m.mesh(slab(0.88, 0.035, 0.035).rotateZ(t), x, y, z + 0.09, BRASS);
    m.of('paint').mesh(disc(0.38, 0.06, 20).rotateX(Math.PI / 2), x, y, z, 1, true);
    m.mesh(onHull(slab(0.95, 0.03, 1.15), 13.2, s, 1.98, 0), 0, 0, 13.2, DARK).of('metal').mesh(onHull(slab(0.13, 0.12, 0.95), 13.2, s, 1.98, 0.05), 0, 0, 13.2, METAL).mesh(onHull(new THREE.TorusGeometry(0.36, 0.08, 6, 14, Math.PI).rotateX(-Math.PI / 2), 12.95, s, 1.98, 0.07), 0, 0, 12.95, METAL).of('paint');
    for (const at of [15.7, -13]) for (let i = 0; i < 5; i++) m.mesh(onHull(slab(0.07, 0.02, i % 2 ? 0.24 : 0.4), at, s, 1.52 + i * 0.13, 0.005), 0, 0, at, PALE);
    // The large round window of the front cabin, and the row for the passengers
    porthole(m, 15.35, s, 1.1, 0.82, 12);
    m.of('metal');
    for (const t of [0, Math.PI / 2]) m.mesh(onHull(slab(1.6, 0.07, 0.07).rotateY(t), 15.35, s, 1.1, 0.07), 0, 0, 15.35, BRASS);
    m.of('paint');
    for (let i = 0; i < 9; i++) porthole(m, -7.6 + i * 1.9, s, 1.18, 0.42, 8);
    // Long dark panels of the sonar, a keel against rolling, blocks that take the rust, and rungs up the side
    for (const z of [-3.4, 1.2, 5.8]) m.mesh(onHull(slab(0.62, 0.05, 4.2), z, s, 1.52, 0.012), 0, 0, z, SLATE);
    m.mesh(new THREE.BoxGeometry(0.1, 0.62, 15).translate(0, HULL + 0.22, 0).rotateZ(-s * 2.36), 0, 0, 0, low);
    for (let z = -12; z <= 11; z += 3.8) m.mesh(onHull(slab(0.2, 0.09, 0.62), z, s, 2.02, 0.03), 0, 0, z, '#bcc3c4');
    if (!LIGHT) for (let i = 0; i < 6; i++) m.of('metal').mesh(onHull(slab(0.05, 0.05, 0.55).translate(0, 0.08, 0), -8.6, s, 0.34 + i * 0.16, 0.03), 0, 0, -8.6, METAL);
    m.of('paint');
    // Openings along the back, which let the water in when it dives
    for (let z = -13.4; z <= 13.6; z += LIGHT ? 1.8 : 0.9) m.mesh(onHull(slab(0.5, 0.04, 0.2), z, s, 0.46, 0.012), 0, 0, z, DARK);
  }

  /* ---------- the deck ---------- */
  const deck = HULL + 0.09;
  m.box(1.42, 0.12, 25.4, 0, HULL - 0.03, 0.4, SLATE);
  for (let z = -12; z <= 13; z += LIGHT ? 1.2 : 0.6) if (z < 0.6 || z > 10.4) m.box(1.3, 0.025, 0.1, 0, deck, z, '#56626b');
  for (const s of [-1, 1]) m.box(0.05, 0.035, 25.2, s * 0.68, deck, 0.4, GOLD);
  // Round hatches with a wheel on top
  for (const z of [12.4, -1.6, -14]) {
    const y = z < -13 ? radius(z) - 0.05 : deck;
    m.cylinder(0.56, 0.62, 0.2, 0, y, z, FIN, 20).mesh(lying(0.56, 0.035, 20), 0, y + 0.2, z, DARK).of('metal').mesh(lying(0.26, 0.032, 14, 5), 0, y + 0.34, z, BRASS).cylinder(0.04, 0.04, 0.16, 0, y + 0.2, z, METAL, 6);
    if (!LIGHT) m.rod([-0.26, y + 0.34, z], [0.26, y + 0.34, z], 0.024, BRASS, 0.024, 5).rod([0, y + 0.34, z - 0.26], [0, y + 0.34, z + 0.26], 0.024, BRASS, 0.024, 5);
    m.of('paint');
  }
  // Railings before and behind the tower, posts for the ropes, and a buoy that can be let go
  m.of('metal');
  for (const [from, to] of [[-6.2, -0.2], [10.9, 14.3]] as const) for (const s of [-1, 1]) {
    const posts = Math.round((to - from) / 1.2);
    for (let i = 0; i <= posts; i++) {
      const z = from + ((to - from) * i) / posts;
      m.rod([s * 0.66, Math.min(deck, radius(z)), z], [s * 0.72, deck + 1.02, z], 0.026, METAL, 0.022, 5);
    }
    for (const y of [0.55, 1.02]) m.rod([s * 0.71, deck + y, from], [s * 0.71, deck + y, to], 0.018, METAL, 0.018, 4);
  }
  for (const z of [14.9, 9.9, -6.9, -13]) for (const s of [-1, 1]) m.mesh(onHull(disc(0.09, 0.3, 8), z, s, 0.3, 0.13), 0, 0, z, METAL).mesh(onHull(slab(0.12, 0.08, 0.5), z, s, 0.3, 0.28), 0, 0, z, METAL);
  m.of('paint').mesh(onHull(disc(0.52, 0.16, 20, 0.6), -15.6, 1, 0, 0.04), 0, 0, -15.6, ORANGE).mesh(onHull(lying(0.56, 0.05, 20), -15.6, 1, 0, 0.06), 0, 0, -15.6, PALE);
  // The cradle under the small one
  for (const z of [-11.9, -10.5, -9]) for (const s of [-1, 1]) m.box(0.2, 0.36, 0.3, s * 0.7, radius(z) - 0.12, z, DARK);

  /* ---------- the tower ---------- */
  const oval = (w: number, l: number) => {
    const o = new THREE.Shape();
    o.absellipse(0, 0, w, l, 0, TAU);
    return o;
  };
  const curve = LIGHT ? 18 : 32;
  const slice = (w: number, l: number, h: number) => new THREE.ExtrudeGeometry(oval(w, l), { depth: h, bevelEnabled: false, curveSegments: curve }).rotateX(-Math.PI / 2);
  m.mesh(new THREE.ExtrudeGeometry(oval(1.05, 4.6), { depth: 4, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.25, bevelSegments: 3, curveSegments: curve }).rotateX(-Math.PI / 2), 0, HULL - 0.55, SAIL, top);
  const band = (h: number, grow: number) => new THREE.ExtrudeGeometry(oval(1.05, 4.6), { depth: h, bevelEnabled: true, bevelSize: 0.22 + grow, bevelThickness: 0.001, bevelSegments: 1, curveSegments: curve }).rotateX(-Math.PI / 2);
  m.mesh(slice(1.62, 5.35, 0.12), 0, HULL - 0.12, SAIL, SLATE).mesh(slice(1.44, 5.08, 0.12), 0, HULL, SAIL, top);
  m.mesh(band(0.24, 0.025), 0, SAIL_TOP - 0.62, SAIL, GOLD).mesh(band(0.05, 0.014), 0, SAIL_TOP - 1.86, SAIL, SLATE);
  // The open bridge, with a windscreen, a rail and a searchlight
  m.mesh(slice(0.86, 1.5, 0.05), 0, SAIL_TOP - 0.02, SAIL + 2, DARK).mesh(ring(1, 0.09, 30).scale(0.88, 1.52, 1).rotateX(Math.PI / 2), 0, SAIL_TOP + 0.08, SAIL + 2, top);
  m.mesh(new THREE.CylinderGeometry(0.92, 0.98, 0.52, 16, 1, true, -1.1, 2.2).scale(0.86, 1, 1.5), 0, SAIL_TOP + 0.34, SAIL + 2.05, '#9fd6e2').of('metal');
  for (const a of [-1.1, -0.37, 0.37, 1.1]) m.rod([Math.sin(a) * 0.84, SAIL_TOP + 0.08, SAIL + 2.05 + Math.cos(a) * 1.47], [Math.sin(a) * 0.79, SAIL_TOP + 0.62, SAIL + 2.05 + Math.cos(a) * 1.38], 0.028, METAL, 0.028, 5);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) m.rod([s * 0.62, SAIL_TOP, SAIL - 0.2 - i * 1.05], [s * 0.62, SAIL_TOP + 0.72, SAIL - 0.2 - i * 1.05], 0.024, METAL, 0.024, 5);
    m.rod([s * 0.62, SAIL_TOP + 0.72, SAIL - 0.2], [s * 0.62, SAIL_TOP + 0.72, SAIL - 3.35], 0.022, METAL, 0.022, 5).rod([s * 0.62, SAIL_TOP + 0.38, SAIL - 0.2], [s * 0.62, SAIL_TOP + 0.38, SAIL - 3.35], 0.016, METAL, 0.016, 4);
  }
  m.of('paint').mesh(disc(0.2, 0.34, 14, 0.24).rotateX(Math.PI / 2), 0, SAIL_TOP + 0.62, SAIL + 3.62, DARK).mesh(disc(0.17, 0.04, 14).rotateX(Math.PI / 2), 0, SAIL_TOP + 0.62, SAIL + 3.8, 1, true).rod([0, SAIL_TOP, SAIL + 3.55], [0, SAIL_TOP + 0.5, SAIL + 3.6], 0.05, DARK, 0.05, 6);
  const beside = (z: number) => 1.27 * Math.sqrt(Math.max(0, 1 - (z / 4.82) ** 2));
  for (const s of [-1, 1]) {
    // Windows, the lamps that ships carry (red to port, green to starboard), a door with its wheel, and rungs
    for (const dz of [-1.2, 0.1, 1.4, 2.7]) {
      const lean = Math.atan2(beside(dz - 0.1) - beside(dz + 0.1), 0.2);
      const put = (g: THREE.BufferGeometry, out: number, shade: Shade, glass = false) => m.mesh(g.rotateY(-s * lean), s * (beside(dz) + out), SAIL_TOP - 1.18, SAIL + dz, shade, glass);
      put(slab(0.08, 0.66, 0.94), 0, DARK);
      put(slab(0.08, 0.46, 0.74), 0.03, 1, true);
    }
    m.box(0.2, 0.22, 0.36, s * (beside(3.6) + 0.08), SAIL_TOP - 1.15, SAIL + 3.6, s > 0 ? '#e8352a' : '#2bd17a').box(0.3, 0.05, 0.44, s * (beside(3.6) + 0.08), SAIL_TOP - 0.93, SAIL + 3.6, DARK);
    m.box(0.06, 1.7, 0.92, s * (beside(-2.6) + 0.015), HULL + 0.36, SAIL - 2.6, SLATE).box(0.06, 1.52, 0.74, s * (beside(-2.6) + 0.045), HULL + 0.45, SAIL - 2.6, top);
    m.of('metal').mesh(ring(0.19, 0.03, 14, 5).rotateY(Math.PI / 2), s * (beside(-2.6) + 0.17), HULL + 1.22, SAIL - 2.6, BRASS);
    for (let i = 0; i < 8; i++) m.box(0.09, 0.045, 0.46, s * (beside(-3.65) + 0.07), HULL + 0.4 + i * 0.4, SAIL - 3.65, METAL);
    // Its wings turn on a round plate
    m.of('paint').mesh(disc(0.52, 0.1, 20).rotateZ(Math.PI / 2), s * beside(2.9), SAIL_TOP - 2.1, SAIL + 2.9, SLATE);
    const [span, wide, tip] = [2.05, 1.5, 0.85];
    m.mesh(s > 0 ? wing(span, wide, tip, 0.4) : wing(span, wide, tip, -0.4).rotateY(Math.PI), s * (beside(2.9) - 0.05), SAIL_TOP - 2.1, SAIL + 2.9, FIN);
    m.box(0.1, 0.24, 0.95, s * (beside(2.9) + span - 0.02), SAIL_TOP - 2.22, SAIL + 2.5, GOLD);
  }
  // What stands on top: two periscopes, the radar, the snorkel, aerials and a small dome
  m.of('metal');
  const mast = (x: number, z: number, r: number, h: number, shade: Shade = METAL) => m.cylinder(r * 1.7, r * 1.9, 0.5, x, SAIL_TOP - 0.05, z, SLATE, 10).cylinder(r, r * 1.2, h, x, SAIL_TOP, z, shade, 10);
  mast(0.36, SAIL + 0.1, 0.11, 3.5).of('paint').box(0.3, 0.42, 0.42, 0.36, SAIL_TOP + 3.4, SAIL + 0.14, DARK).box(0.18, 0.2, 0.03, 0.36, SAIL_TOP + 3.54, SAIL + 0.36, '#7fc8dc').of('metal');
  mast(-0.34, SAIL - 0.35, 0.085, 2.9).of('paint').mesh(new THREE.CapsuleGeometry(0.15, 0.26, 4, 10), -0.34, SAIL_TOP + 3, SAIL - 0.35, DARK).mesh(disc(0.09, 0.05, 10).rotateX(Math.PI / 2), -0.34, SAIL_TOP + 3.04, SAIL - 0.2, '#7fc8dc').of('metal');
  mast(0.3, SAIL - 1.5, 0.09, 2.1).of('paint').box(1.7, 0.2, 0.14, 0.3, SAIL_TOP + 2.2, SAIL - 1.42, PALE).box(1.5, 0.1, 0.03, 0.3, SAIL_TOP + 2.25, SAIL - 1.34, SLATE).box(0.24, 0.2, 0.3, 0.3, SAIL_TOP + 2.05, SAIL - 1.5, DARK);
  mast(-0.3, SAIL - 2.2, 0.17, 1.9, FIN).cylinder(0.27, 0.27, 0.5, -0.3, SAIL_TOP + 1.85, SAIL - 2.2, DARK, 14).mesh(new THREE.SphereGeometry(0.29, 14, 6, 0, TAU, 0, Math.PI / 2), -0.3, SAIL_TOP + 2.33, SAIL - 2.2, GOLD);
  if (!LIGHT) for (let i = 0; i < 4; i++) m.mesh(lying(0.275, 0.018, 14, 4), -0.3, SAIL_TOP + 1.94 + i * 0.11, SAIL - 2.2, METAL);
  m.cylinder(0.025, 0.035, 3.8, 0, SAIL_TOP, SAIL - 1.5, DARK, 6).cylinder(0.02, 0.03, 2.7, 0.2, SAIL_TOP, SAIL - 3, DARK, 6).cylinder(0.12, 0.14, 0.3, 0.1, SAIL_TOP, SAIL - 2.5, METAL, 10).globe(0.24, 0.1, SAIL_TOP + 0.46, SAIL - 2.5, PALE);

  /* ---------- the stern ---------- */
  m.of('paint');
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    m.mesh(wing(3.3, 2.3, 1.15, 0.5, 0.24).translate(0.8, 0, -17.7).rotateZ(a), 0, 0, 0, FIN);
    // The part that steers, its hinge, and a pale tip
    m.mesh(slab(2.7, 0.27, 0.05).translate(2.5, 0, -18.5).rotateZ(a), 0, 0, 0, DARK);
    m.mesh(slab(0.12, 0.34, 1.3).translate(4.2, 0, -18.2).rotateZ(a), 0, 0, 0, i % 2 ? RED : GOLD);
    m.mesh(slab(0.16, 2.9, 0.7).translate(0, 1.7, -19.85).rotateZ(a + Math.PI / 4), 0, 0, 0, DARK);
  }
  // The tunnel round the propeller, shaped like a wing all the way round
  const tunnel = ([[3.02, -0.95], [3.14, -0.3], [3.34, 0.35], [3.36, 0.7], [3.22, 0.9], [3.04, 0.75], [2.98, 0.2], [3.02, -0.95]] as const).map(([r, z]) => new THREE.Vector2(r, z));
  m.mesh(new THREE.LatheGeometry(tunnel, LIGHT ? 30 : 52).rotateX(Math.PI / 2), 0, 0, -20.3, SLATE).of('metal').mesh(ring(3.23, 0.07, 52), 0, 0, -19.4, BRASS).mesh(ring(3.03, 0.05, 52), 0, 0, -21.24, METAL);
  m.mesh(ring(radius(-19) + 0.02, 0.06, 26), 0, 0, -19, BRASS).of();
}

/** The propeller, turning round z. */
export function abyssScrew(m: Massing) {
  m.of('metal').mesh(new THREE.LatheGeometry(([[0.5, 0.9], [0.52, 0.35], [0.46, -0.3], [0.28, -0.9], [0.05, -1.2], [0.001, -1.22]] as const).map(([r, y]) => new THREE.Vector2(r, y)).reverse(), 18).rotateX(Math.PI / 2), 0, 0, 0.1, BRASS);
  for (let i = 0; i < 7; i++) {
    // Each blade twists on its way out, and its tip bends back
    const g = new THREE.PlaneGeometry(1, 1, 6, 9);
    const p = g.attributes.position!;
    for (let v = 0; v < p.count; v++) {
      const [u, k] = [p.getX(v), p.getY(v) + 0.5];
      const [r, wide, turn] = [0.36 + k * 2.52, 0.55 + 0.95 * Math.sin(Math.min(1, k * 1.12) * Math.PI * 0.86), 0.95 - 0.55 * k];
      const across = u * wide;
      const back = 0.5 * k * k;
      const x = across * Math.cos(turn) + back;
      const a = x / Math.max(0.7, r);
      p.setXYZ(v, Math.sin(a) * r, Math.cos(a) * r, across * Math.sin(turn) - 0.1 * k);
    }
    g.computeVertexNormals();
    const other = g.clone();
    other.index!.array.reverse();
    other.computeVertexNormals();
    m.mesh(g.rotateZ((i / 7) * TAU), 0, 0, 0, BRASS).mesh(other.rotateZ((i / 7) * TAU), 0, 0, -0.03, '#a87f35');
  }
  m.of();
}

/** The small one, about 5 long. `solid` closes its glass bubble, for where it is seen from far. */
export function companion(m: Massing) {
  m.of('paint').mesh(new THREE.SphereGeometry(1, 28, 18).scale(0.98, 0.8, 1.9), 0, 0, -0.5, YELLOW).mesh(new THREE.SphereGeometry(1, 28, 8, 0, TAU, Math.PI * 0.62, Math.PI * 0.38).scale(1, 0.83, 1.93), 0, 0, -0.5, ORANGE);
  for (const z of [-1.55, -0.6]) {
    const k = Math.sqrt(1 - ((z + 0.5) / 1.9) ** 2);
    m.mesh(ring(1, 0.02, 30, 4).scale(0.985 * k, 0.805 * k, 1), 0, 0, z, '#a87c10');
  }
  // The seat, the levers and whoever drives it
  m.box(0.62, 0.12, 0.55, 0, -0.18, 0.95, DARK).box(0.56, 0.72, 0.12, 0, -0.1, 0.68, DARK).box(0.56, 0.3, 0.16, 0, -0.12, 1.62, SLATE).box(0.4, 0.03, 0.12, 0, 0.18, 1.6, 1).cylinder(0.17, 0.2, 0.5, 0, -0.09, 1, ORANGE, 10).ball(0.14, 0, 0.55, 1.03, '#8a5a3c').mesh(new THREE.SphereGeometry(0.15, 12, 6, 0, TAU, 0, Math.PI / 2), 0, 0.57, 1.02, PALE).rod([-0.18, 0.28, 1.04], [-0.16, 0.12, 1.5], 0.045, ORANGE, 0.04, 6).rod([0.18, 0.28, 1.04], [0.16, 0.12, 1.5], 0.045, ORANGE, 0.04, 6);
  m.mesh(ring(0.845, 0.036, 30), 0, 0.28, 1.15, DARK).mesh(ring(0.845, 0.03, 30).rotateY(Math.PI / 2), 0, 0.28, 1.15, DARK).mesh(disc(0.24, 0.06, 16), 0, 1.12, 1.1, DARK).of('metal').mesh(lying(0.13, 0.02, 12, 4), 0, 1.2, 1.1, BRASS).of('paint');
  for (const s of [-1, 1]) {
    // Tanks held by straps, skids on springs, lamps, and an engine in a ring on each side
    m.mesh(new THREE.CapsuleGeometry(0.22, 2.3, 5, 12).rotateX(Math.PI / 2), s, -0.35, -0.6, ORANGE);
    for (const z of [-1.4, -0.6, 0.2]) m.mesh(ring(0.232, 0.025, 14, 4), s, -0.35, z, DARK);
    m.rod([s * 0.62, -1, -2.1], [s * 0.62, -1, 1.3], 0.07, DARK, 0.07, 8).rod([s * 0.62, -1, 1.3], [s * 0.62, -0.84, 1.62], 0.07, DARK, 0.05, 8);
    for (const z of [-1.6, -0.4, 0.8]) m.rod([s * 0.62, -1, z], [s * 0.7, -0.5, z], 0.045, DARK, 0.05, 6);
    for (const [x, y] of [[0.3, -0.5], [0.66, -0.46]] as const) m.mesh(disc(0.14, 0.18, 12, 0.17).rotateX(Math.PI / 2), s * x, y, 1.84, DARK).mesh(disc(0.115, 0.03, 12).rotateX(Math.PI / 2), s * x, y, 1.94, 1, true);
    m.mesh(new THREE.CylinderGeometry(0.36, 0.33, 0.34, 18, 1, true).rotateX(Math.PI / 2), s * 1.32, 0.22, -1.2, DARK).mesh(ring(0.36, 0.035, 18, 5), s * 1.32, 0.22, -1.03, YELLOW).rod([s * 0.9, 0.16, -1.2], [s * 1.3, 0.22, -1.2], 0.07, DARK, 0.07, 6);
    for (let i = 0; i < 3; i++) m.of('metal').mesh(slab(0.09, 0.6, 0.03).rotateY(0.5).rotateZ((i * Math.PI) / 3), s * 1.32, 0.22, -1.2, BRASS);
    m.of('paint').box(0.62, 0.05, 0.55, s * 0.62, 0.1, -2.05, YELLOW).box(0.05, 0.42, 0.5, s * 0.92, -0.06, -2.05, ORANGE).box(0.06, 0.16, 0.16, s * 0.93, 0.14, -0.1, s > 0 ? '#e8352a' : '#2bd17a');
    m.mesh(disc(0.2, 0.05, 14).rotateZ(Math.PI / 2), s * 0.94, 0.12, -0.62, DARK).mesh(disc(0.15, 0.06, 14).rotateZ(Math.PI / 2), s * 0.95, 0.12, -0.62, 1, true);
    // An arm with a claw
    m.rod([s * 0.45, -0.62, 1.4], [s * 0.6, -0.92, 2], 0.055, ORANGE, 0.05, 7).ball(0.075, s * 0.6, -0.92, 2, DARK).rod([s * 0.6, -0.92, 2], [s * 0.36, -0.78, 2.6], 0.045, METAL, 0.04, 7);
    for (const t of [-1, 1]) m.rod([s * 0.36, -0.78, 2.6], [s * 0.32 + t * 0.09, -0.76, 2.76], 0.025, DARK, 0.02, 5).rod([s * 0.32 + t * 0.09, -0.76, 2.76], [s * 0.3 + t * 0.03, -0.75, 2.9], 0.02, DARK, 0.012, 5);
  }
  m.box(1.75, 0.06, 0.09, 0, -0.38, 1.76, DARK).box(0.05, 0.95, 0.7, 0, 0.05, -2, YELLOW).box(0.06, 0.95, 0.12, 0, 0.05, -2.36, ORANGE).box(0.9, 0.24, 0.42, 0, -1.02, 1.05, SLATE);
  m.mesh(new THREE.CylinderGeometry(0.44, 0.4, 0.34, 20, 1, true).rotateX(Math.PI / 2), 0, 0, -2.6, DARK).mesh(ring(0.44, 0.03, 20, 5), 0, 0, -2.44, YELLOW).rod([0, 0, -2.2], [0, 0, -2.62], 0.12, DARK, 0.07, 8);
  for (let i = 0; i < 2; i++) m.of('metal').mesh(slab(0.11, 0.74, 0.03).rotateY(0.5).rotateZ((i * Math.PI) / 2), 0, 0, -2.6, BRASS);
  m.of('metal').rod([0.3, 0.7, -0.6], [0.3, 1.35, -0.8], 0.018, METAL, 0.012, 4).of();
}

/** All of it, small and otherwise the same as undersea, as it lies at the pier with the water at y = 0. */
export const abyssAtPier = (m: Massing) => {
  m.at(0, FLOATS, 0, 0, (at) => at.scaled(PIER_SCALE, (p) => {
    abyss(p);
    p.at(0, 0, -20.4, 0, abyssScrew);
    p.at(...CRADLE, 0, (c) => c.scaled(COMPANION, (small) => companion(small)));
  }));
};
export const abyssSigns: Sign[] = [-1, 1].map((s) => ({ text: 'ABYSS', at: [s * (HULL + 0.05) * PIER_SCALE, FLOATS + 0.35 * PIER_SCALE, 10.9 * PIER_SCALE], size: [5.4 * PIER_SCALE, 1.15 * PIER_SCALE], colour: '#eef3f4', turn: s * 90 }));
