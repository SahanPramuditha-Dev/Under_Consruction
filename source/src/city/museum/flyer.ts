import * as THREE from 'three';
import { Massing, type Point } from '../massing';
import type { Finish } from '../surfaces';

/*
 * The Wright brothers' plane of 1903, in metres. It looks towards +z, and y = 0 is where its skids stand.
 * Span 12.3 m, length 6.4 m, height 2.8 m, after the original in the National Air and Space Museum.
 */
const CLOTH = '#efe6cf';
const SPRUCE = '#b98d57';
const RIB = '#d8c9a4';
const IRON = '#4a4d50';
const DARK = '#2b2d30';
const BRASS = '#b08a45';

export const flyerFinish: Finish = { bevel: 0, colours: { [CLOTH]: 'fabric', [SPRUCE]: 'wood', [RIB]: 'wood', [IRON]: 'metal', [DARK]: 'metal', [BRASS]: 'metal' } };

const HALF = 6.15;
const CHORD = 1.98;
const LOW = 0.56;
const GAP = 1.85;
/** The wing tips hang a little lower than the middle. */
const sag = (x: number) => -0.24 * (x / HALF) ** 2;
/** How far the wing arches from its front edge (0) to its back edge (1). */
const arch = (t: number) => 0.1 * Math.sin(Math.PI * t ** 0.72) - 0.02 * t;

/** A cloth surface with rounded back corners, thin but with two sides. */
function sheet(m: Massing, half: number, chord: number, y: number, z: number, curve: (t: number) => number, droop: (x: number) => number, across: number, deep = 10) {
  const rings: Point[][] = [];
  for (let i = 0; i <= across; i++) {
    const x = lerp(-half, half, i / across);
    const tip = Math.max(0, (Math.abs(x) - (half - 0.42)) / 0.42);
    const c = chord * (1 - 0.3 * tip ** 2.6);
    const line = (lift: number): Point[] => Array.from({ length: deep + 1 }, (_, k) => {
      const t = k / deep;
      return [x, y + droop(x) + curve(t) + lift, z + chord / 2 - t * c] as Point;
    });
    rings.push([...line(0.012), ...line(-0.012).toReversed()]);
  }
  m.of('fabric').loft(rings, CLOTH).of();
}
const { lerp } = THREE.MathUtils;

/** Where the uprights between the wings stand. */
const POSTS = [0.78, 2.35, 3.9, 5.5];

function wings(m: Massing, wires: number[]) {
  for (const y of [LOW, LOW + GAP]) {
    sheet(m, HALF, CHORD, y, 0, arch, sag, 34);
    for (let i = -20; i <= 20; i++) {
      const x = i * 0.3;
      const points = Array.from({ length: 6 }, (_, k) => [x, y + sag(x) + arch(k / 5) + 0.017, CHORD / 2 - (k / 5) * CHORD * (Math.abs(i) > 19 ? 0.84 : 1)] as Point);
      m.tube(points, 0.011, RIB, 7);
    }
    for (const [z, t] of [[CHORD / 2, 0], [-CHORD * 0.22, 0.72]] as const) m.tube(Array.from({ length: 13 }, (_, k) => {
      const end = HALF - (t ? 0.55 : 0.05);
      const x = lerp(-end, end, k / 12);
      return [x, y + sag(x) + arch(t) - 0.012, z] as Point;
    }), 0.024, SPRUCE, 24);
  }
  const at = [...POSTS.map((x) => -x).toReversed(), ...POSTS];
  for (const z of [CHORD / 2 - 0.03, -CHORD * 0.22]) {
    const t = z > 0 ? 0 : 0.72;
    at.forEach((x, i) => {
      m.rod([x, LOW + sag(x) + arch(t), z], [x, LOW + GAP + sag(x) + arch(t), z], 0.019, SPRUCE, 0.019, 8);
      const next = at[i + 1];
      if (next === undefined) return;
      const [a, b] = [sag(x) + arch(t), sag(next) + arch(t)];
      wires.push(x, LOW + a, z, next, LOW + GAP + b, z, x, LOW + GAP + a, z, next, LOW + b, z);
    });
  }
  for (const x of at) wires.push(x, LOW + sag(x), CHORD / 2 - 0.03, x, LOW + GAP + sag(x) + 0.08, -CHORD * 0.22, x, LOW + GAP + sag(x), CHORD / 2 - 0.03, x, LOW + sag(x) + 0.08, -CHORD * 0.22);
}

/** The two small wings in front, which the pilot tilted to climb or dive. */
function elevator(m: Massing, wires: number[]) {
  const z = 3.0;
  for (const y of [0.72, 1.5]) {
    sheet(m, 1.85, 0.76, y, z, (t) => 0.03 * Math.sin(Math.PI * t), () => 0, 12, 6);
    for (let i = -5; i <= 5; i++) m.tube([[i * 0.34, y + 0.016, z + 0.37], [i * 0.34, y + 0.046, z], [i * 0.34, y + 0.014, z - 0.36]], 0.009, RIB, 5);
    m.rod([-1.8, y, z + 0.1], [1.8, y, z + 0.1], 0.02, SPRUCE);
  }
  const posts = [-1.5, -0.6, 0.6, 1.5];
  posts.forEach((x, i) => {
    m.rod([x, 0.72, z + 0.1], [x, 1.5, z + 0.1], 0.014, SPRUCE);
    const next = posts[i + 1];
    if (next) wires.push(x, 0.72, z + 0.1, next, 1.5, z + 0.1, x, 1.5, z + 0.1, next, 0.72, z + 0.1);
  });
}

function skids(m: Massing, wires: number[]) {
  for (const x of [-0.7, 0.7]) {
    // Each runner curves up in front to carry the elevator
    m.tube([[x, 0.05, -1.05], [x, 0.03, 0], [x, 0.04, 1.2], [x, 0.14, 1.95], [x, 0.48, 2.6], [x, 1.02, 3.05]], 0.03, SPRUCE, 28);
    m.rod([x, 0.04, 0.9], [x, LOW, CHORD / 2 - 0.03], 0.02, SPRUCE).rod([x, 0.04, -0.5], [x, LOW + 0.07, -CHORD * 0.22], 0.02, SPRUCE);
    m.rod([x, LOW + GAP, CHORD / 2], [x, 1.02, 3.05], 0.017, SPRUCE).rod([x, 0.16, 2], [x, 1.1, 1.02], 0.014, SPRUCE);
    wires.push(x, 0.04, 0.9, x, LOW + GAP, CHORD / 2, x, 0.48, 2.6, x, LOW, CHORD / 2);
  }
  for (const [y, z] of [[0.04, -0.9], [0.05, 1.3], [0.48, 2.6]] as const) m.rod([-0.7, y, z], [0.7, y, z], 0.018, SPRUCE);
}

function rudders(m: Massing, wires: number[]) {
  const z = -2.95;
  for (const x of [-0.3, 0.3]) {
    const g = new THREE.BoxGeometry(0.018, 1.9, 0.52, 1, 4, 3);
    m.of('fabric').mesh(g, x, LOW + 0.97, z, CLOTH).of();
    for (const e of [-0.26, 0.26]) m.rod([x, LOW + 0.02, z + e], [x, LOW + 1.92, z + e], 0.014, SPRUCE);
    for (let i = 0; i <= 5; i++) m.rod([x, LOW + 0.03 + i * 0.376, z - 0.26], [x, LOW + 0.03 + i * 0.376, z + 0.26], 0.012, RIB, 0.012, 6);
    for (const y of [LOW + 0.1, LOW + GAP]) {
      m.rod([x * 1.6, y, -CHORD * 0.22], [x, y, z + 0.26], 0.017, SPRUCE);
      wires.push(x * 1.6, y, -CHORD * 0.22, x, LOW + GAP + LOW + 0.1 - y, z + 0.26);
    }
  }
}

/** The engine stands right of the middle and the pilot lay left of it, so the two balanced. Chains turned the propellers. */
function engine(m: Massing) {
  const y = LOW + 0.12;
  m.of('metal').box(0.42, 0.24, 0.72, -0.42, y, 0.05, IRON);
  for (let i = 0; i < 4; i++) m.rod([-0.2, y + 0.16, -0.2 + i * 0.17], [0.02, y + 0.16, -0.2 + i * 0.17], 0.058, '#6d7174', 0.058, 14).rod([-0.62, y + 0.12, -0.2 + i * 0.17], [-0.74, y + 0.16, -0.2 + i * 0.17], 0.018, BRASS);
  m.mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 28).rotateX(Math.PI / 2), -0.42, y + 0.14, -0.4, DARK);
  // A tall flat radiator, and the fuel tank under the upper wing
  m.box(0.09, 1.2, 0.05, -0.78, LOW + 0.34, 0.86, BRASS).rod([-0.78, LOW + 0.45, 0.84], [-0.5, y + 0.2, 0.42], 0.016, DARK);
  m.cylinder(0.075, 0.075, 0.52, -0.78, LOW + GAP - 0.72, 0.62, '#a9a49a', 18).rod([-0.78, LOW + GAP - 0.72, 0.62], [-0.46, y + 0.26, 0.2], 0.008, BRASS);
  // The padded cradle the pilot lay on, and the lever for the elevator
  m.of('fabric').soft(0.44, 0.09, 0.36, 0.3, LOW + 0.13, -0.24, '#8b6b45').of('wood').box(0.5, 0.03, 0.42, 0.3, LOW + 0.1, -0.24, SPRUCE).rod([0.62, LOW + 0.1, 0.62], [0.6, LOW + 0.46, 0.68], 0.014, SPRUCE).of('metal');
  for (const s of [-1, 1]) {
    m.rod([s * 1.55, LOW + GAP / 2 + 0.04, 0.1], [s * 1.55, LOW + GAP / 2 + 0.04, -1.24], 0.022, IRON);
    m.rod([-0.42, y + 0.2, -0.4], [s * 1.55, LOW + GAP / 2 + 0.12, -0.38], 0.02, DARK, 0.02, 8).rod([-0.42, y + 0.08, -0.4], [s * 1.55, LOW + GAP / 2 - 0.04, -0.38], 0.02, DARK, 0.02, 8);
    m.mesh(new THREE.TorusGeometry(0.1, 0.016, 6, 22), s * 1.55, LOW + GAP / 2 + 0.04, -0.4, IRON);
    for (const e of [-0.34, 0.34]) m.rod([s * 1.55 + e, LOW + 0.07, -CHORD * 0.22], [s * 1.55, LOW + GAP / 2 + 0.04, -1.02], 0.014, IRON).rod([s * 1.55 + e, LOW + GAP + 0.04, -CHORD * 0.22], [s * 1.55, LOW + GAP / 2 + 0.04, -1.02], 0.014, IRON);
  }
  m.of();
}

/** One twisted wooden propeller of 2.6 m, turning around z. */
function propeller(m: Massing) {
  for (const s of [-1, 1]) {
    const rings: Point[][] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const out = s * (0.05 + t * 1.25);
      const w = lerp(0.06, 0.2, t ** 0.8) * (t > 0.94 ? 0.82 : 1);
      const twist = lerp(1.15, 0.36, t) * s;
      rings.push(([[-1, 0], [-0.4, 0.024], [0.4, 0.024], [1, 0], [0.4, -0.012], [-0.4, -0.012]] as const).map(([a, b]) => [a * w * Math.cos(twist) - b * Math.sin(twist), out, a * w * Math.sin(twist) + b * Math.cos(twist)] as Point));
    }
    m.of('wood').loft(s > 0 ? rings : rings.toReversed(), '#a9793f').of();
  }
  m.of('metal').mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14).rotateX(Math.PI / 2), 0, 0, 0, IRON).of();
}

export interface Flyer {
  group: THREE.Group;
  /** They turn against each other, so the plane does not twist. */
  propellers: [THREE.Group, THREE.Group];
}

export function buildFlyer(material: THREE.Material): Flyer {
  const group = new THREE.Group();
  const m = new Massing(flyerFinish);
  const wires: number[] = [];
  wings(m, wires);
  elevator(m, wires);
  skids(m, wires);
  rudders(m, wires);
  engine(m);
  group.add(m.build(material, material));
  const thin = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(wires, 3));
  group.add(new THREE.LineSegments(thin, new THREE.LineBasicMaterial({ color: 0x3f3a33, transparent: true, opacity: 0.5 })));
  const propellers = [-1, 1].map((s) => {
    const p = new Massing(flyerFinish);
    propeller(p);
    const made = p.build(material, material);
    made.position.set(s * 1.55, LOW + GAP / 2 + 0.04, -1.28);
    made.rotation.z = 0.35 * s;
    group.add(made);
    return made;
  }) as [THREE.Group, THREE.Group];
  return { group, propellers };
}
