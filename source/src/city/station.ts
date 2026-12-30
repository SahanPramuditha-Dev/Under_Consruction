import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface Station {
  group: THREE.Group;
  signs: THREE.Object3D[];
  update(hours: number, night: number): void;
}

const C = {
  cream: 0xf1e3c2, trim: 0xfff6df, tile: 0xb95a3a, tileDark: 0x96432c,
  steel: 0x2b333b, gold: 0xd2a84a, stone: 0xa59c8e, paving: 0xcfc4b0,
  joint: 0x9d9383, yellow: 0xffd21f, wood: 0x7a4a2b, leaf: 0x3f7d45,
  leafLight: 0x5c9a4c, teal: 0x2f6f6a, white: 0xfffdf5,
};

type Key = 'matte' | 'metal' | 'glass' | 'lamp' | 'pool';

/** Gives a geometry the attributes needed for merging, painted one colour. */
function paint(source: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const g = source.index ? source.toNonIndexed() : source;
  g.deleteAttribute('uv');
  const c = new THREE.Color(color);
  const n = g.getAttribute('position').count;
  const data = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(data, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return g;
}

const boxGeo = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cylGeo = (top: number, bottom: number, h: number, seg = 8) =>
  new THREE.CylinderGeometry(top, bottom, h, seg);

/** Flat-topped shape with a semicircular head; base at y = 0. */
function arch(w: number, spring: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(w / 2, spring);
  s.absarc(0, spring, w / 2, 0, Math.PI, false);
  s.lineTo(-w / 2, 0);
  return s;
}

export function buildStation(): Station {
  const group = new THREE.Group();
  const parts: Record<Key, THREE.BufferGeometry[]> = { matte: [], metal: [], glass: [], lamp: [], pool: [] };

  const add = (key: Key, color: number, g: THREE.BufferGeometry, x = 0, y = 0, z = 0, ry = 0) => {
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    parts[key].push(paint(g, color));
  };
  const box = (color: number, w: number, h: number, d: number, x: number, y: number, z: number, key: Key = 'matte') =>
    add(key, color, boxGeo(w, h, d), x, y, z);

  // ---- Main building ----
  box(C.stone, 11.1, 0.55, 4.1, 0, 0.275, -1.6);
  box(C.cream, 11, 3.3, 4, 0, 2.15, -1.6);
  box(C.trim, 11.2, 0.14, 4.2, 0, 3.73, -1.6);
  box(C.gold, 11.04, 0.04, 4.04, 0, 3.55, -1.6, 'metal');
  for (const x of [-5.46, -2.55, 2.55, 5.46]) {
    box(C.trim, 0.2, 3.05, 0.08, x, 2.08, 0.42);
    box(C.gold, 0.26, 0.06, 0.12, x, 3.4, 0.43, 'metal');
  }

  /** Arched opening on a wall. (x, y, z) is the sill centre; ry turns it to face outwards. */
  const opening = (x: number, y: number, z: number, ry: number, w: number, spring: number, door = false) => {
    const put = (key: Key, color: number, g: THREE.BufferGeometry, lx: number, ly: number, lz: number) => {
      g.translate(lx, ly, lz);
      add(key, color, g, x, y, z, ry);
    };
    put('matte', C.trim, new THREE.ExtrudeGeometry(arch(w + 0.16, spring), { depth: 0.05, bevelEnabled: false, curveSegments: 6 }), 0, -0.01, 0);
    put('glass', 0x35505c, new THREE.ShapeGeometry(arch(w, spring), 6), 0, 0.04, 0.056);
    put('metal', C.steel, boxGeo(0.035, spring + w / 2 - 0.05, 0.02), 0, (spring + w / 2) / 2, 0.062);
    put('metal', C.steel, boxGeo(w, 0.035, 0.02), 0, spring, 0.062);
    put('metal', C.gold, boxGeo(0.1, 0.16, 0.04), 0, spring + w / 2 + 0.07, 0.055);
    if (door) {
      put('matte', C.teal, boxGeo(w, 0.75, 0.03), 0, 0.4, 0.062);
      for (const s of [-1, 1]) {
        put('matte', C.wood, boxGeo(w / 2 - 0.12, 0.5, 0.02), (s * w) / 4, 0.4, 0.08);
        put('metal', C.gold, boxGeo(0.03, 0.14, 0.04), s * 0.07, 0.72, 0.09);
      }
    } else {
      put('matte', C.trim, boxGeo(w + 0.3, 0.09, 0.14), 0, -0.03, 0.02);
    }
  };

  for (const x of [-4.5, -3.3, 3.4, 4.6]) opening(x, 1.05, 0.4, 0, 0.7, 0.85);
  for (const x of [-1.6, 0]) opening(x, 0.55, 0.4, 0, x ? 0.85 : 1.1, 1.3, true);
  for (const z of [-2.8, -1.6, -0.4]) {
    opening(5.5, 1.05, z, Math.PI / 2, 0.65, 1.3);
    opening(-5.5, 1.05, z, -Math.PI / 2, 0.65, 1.3);
  }
  for (const x of [-4.2, -2.1, 0, 2.1, 4.2]) opening(x, 1.05, -3.6, Math.PI, 0.75, 1.3);

  // Ticket window: counter, grille and little tiled hood
  opening(1.65, 1.2, 0.4, 0, 0.7, 0.55);
  box(C.wood, 1, 0.08, 0.28, 1.65, 1.16, 0.55);
  for (let i = -2; i <= 2; i++) box(C.gold, 0.022, 0.55, 0.02, 1.65 + i * 0.12, 1.5, 0.48, 'metal');
  box(C.tile, 1.05, 0.08, 0.34, 1.65, 2.3, 0.55);

  // ---- Hip roof with tile ribs ----
  const A = [-5.9, 3.8, 0.65], B = [5.9, 3.8, 0.65], Cc = [5.9, 3.8, -3.7], D = [-5.9, 3.8, -3.7];
  const E = [-3.9, 5.5, -1.525], F = [3.9, 5.5, -1.525];
  const roof = new THREE.BufferGeometry();
  roof.setAttribute('position', new THREE.Float32BufferAttribute(
    [A, B, F, A, F, E, B, Cc, F, Cc, D, E, Cc, E, F, D, A, E, A, D, Cc, A, Cc, B].flat(), 3));
  roof.computeVertexNormals();
  add('matte', C.tile, roof);
  const pitch = Math.atan2(1.7, 2.175);
  for (let i = -18; i <= 18; i++) {
    const x = i * 0.31;
    const t = Math.min(1, (5.9 - Math.abs(x)) / 2);
    for (const side of [1, -1]) {
      const eave = side > 0 ? 0.65 : -3.68;
      const rib = boxGeo(0.07, 0.05, 2.76 * t).rotateX(side * pitch);
      add('matte', C.tileDark, rib, x, 3.82 + 0.85 * t, eave - side * 1.0875 * t);
    }
  }
  add('matte', C.tileDark, cylGeo(0.09, 0.09, 7.9, 6).rotateZ(Math.PI / 2), 0, 5.52, -1.525);
  for (const x of [-3.9, 3.9]) add('metal', C.gold, new THREE.ConeGeometry(0.1, 0.5, 6), x, 5.82, -1.525);
  for (const z of [0.64, -3.64]) box(C.steel, 11.85, 0.1, 0.11, 0, 3.81, z, 'metal');
  for (const x of [-5.89, 5.89]) box(C.steel, 0.11, 0.1, 4.35, x, 3.81, -1.525, 'metal');
  for (const x of [-5.57, 5.57]) for (const z of [-3.64, 0.45]) add('metal', C.steel, cylGeo(0.04, 0.04, 3.25, 6), x, 2.17, z);

  // ---- Central pediment, name board mount and clock ----
  box(C.cream, 4.7, 1.1, 0.5, 0, 4.1, 0.45);
  box(C.trim, 4.85, 0.1, 0.62, 0, 4.67, 0.45);
  box(C.gold, 4.72, 0.04, 0.54, 0, 3.6, 0.45, 'metal');
  add('matte', C.cream, new THREE.ExtrudeGeometry(arch(1.5, 0.55), { depth: 0.45, bevelEnabled: false, curveSegments: 8 }), 0, 4.7, 0.22);
  add('matte', C.tile, new THREE.TorusGeometry(0.78, 0.07, 5, 14, Math.PI), 0, 5.25, 0.55);
  add('metal', C.gold, new THREE.ConeGeometry(0.08, 0.4, 6), 0, 6.28, 0.5);
  for (const x of [-2.25, 2.25]) add('matte', C.tile, new THREE.ConeGeometry(0.22, 0.4, 4), x, 4.92, 0.45);
  const cy = 5.25;
  add('matte', C.white, cylGeo(0.48, 0.48, 0.05, 24).rotateX(Math.PI / 2), 0, cy, 0.695);
  add('metal', C.gold, new THREE.TorusGeometry(0.5, 0.04, 5, 24), 0, cy, 0.72);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const tick = boxGeo(0.025, i % 3 ? 0.06 : 0.11, 0.01).translate(0, 0.39, 0).rotateZ(-a);
    add('metal', C.steel, tick, 0, cy, 0.725);
  }

  // ---- Platform and end steps ----
  box(C.stone, 12, 0.48, 3.96, 0, 0.24, 2.98);
  box(C.paving, 12, 0.07, 4, 0, 0.515, 3);
  box(C.paving, 11.1, 0.55, 0.6, 0, 0.275, 0.7);
  for (let x = -5; x <= 5; x++) box(C.joint, 0.02, 0.004, 3.6, x, 0.552, 2.8);
  box(C.yellow, 12, 0.008, 0.14, 0, 0.554, 4.72);
  box(C.trim, 12, 0.08, 0.06, 0, 0.5, 4.97);
  box(C.gold, 12, 0.03, 0.02, 0, 0.4, 4.99, 'metal');
  for (const s of [-1, 1]) {
    box(C.stone, 0.15, 0.367, 2, s * 6.075, 0.1835, 3);
    box(C.stone, 0.15, 0.183, 2, s * 6.225, 0.0915, 3);
  }

  // ---- Platform canopy (front edge stays at z <= 4.2) ----
  const slope = Math.atan2(0.45, 3.8);
  const roofY = (z: number) => 3.5 - (0.45 * (z - 0.4)) / 3.8;
  const slab = (color: number, w: number, h: number, x: number, dy: number) =>
    add('matte', color, boxGeo(w, h, 3.8).rotateX(slope), x, roofY(2.28) + dy, 2.28);
  slab(C.tile, 11.6, 0.08, 0, 0);
  slab(C.trim, 11.5, 0.02, 0, -0.05);
  for (let i = -15; i <= 15; i++) slab(C.tileDark, 0.07, 0.04, i * 0.38, 0.06);
  box(C.steel, 11.65, 0.11, 0.09, 0, 3.04, 4.15, 'metal');
  box(C.gold, 11.65, 0.025, 0.02, 0, 2.975, 4.185, 'metal');
  for (let i = -23; i <= 23; i++) {
    add('matte', C.trim, new THREE.ConeGeometry(0.1, 0.17, 4, 1, true).rotateX(Math.PI).scale(1, 1, 0.2), i * 0.25, 2.9, 4.14);
  }
  box(C.steel, 11.4, 0.1, 0.1, 0, 2.99, 3.85, 'metal');
  for (const x of [-5.2, -2.6, 0, 2.6, 5.2]) {
    add('metal', C.steel, cylGeo(0.065, 0.08, 2.45), x, 1.775, 3.85);
    add('metal', C.steel, cylGeo(0.13, 0.17, 0.22), x, 0.66, 3.85);
    add('metal', C.gold, cylGeo(0.1, 0.1, 0.06), x, 0.82, 3.85);
    add('metal', C.gold, cylGeo(0.12, 0.08, 0.12), x, 2.88, 3.85);
    for (const s of [-1, 1]) {
      const brace = new THREE.TorusGeometry(0.4, 0.025, 4, 8, Math.PI / 2);
      if (s > 0) brace.rotateZ(Math.PI / 2);
      add('metal', C.steel, brace, x + s * 0.45, 2.55, 3.85);
    }
  }
  for (const z of [1.1, 3.98]) box(0xfff1cc, 11.3, 0.025, 0.05, 0, roofY(z) - 0.075, z, 'lamp');

  // Hanging lamps and the soft pools of light below them
  for (const x of [-3.9, -1.3, 1.3, 3.9]) {
    add('metal', C.steel, cylGeo(0.012, 0.012, 0.5, 4), x, 3.02, 2.1);
    add('metal', C.steel, cylGeo(0.05, 0.19, 0.16, 8), x, 2.72, 2.1);
    add('lamp', 0xffe7b0, new THREE.SphereGeometry(0.09, 8, 6), x, 2.63, 2.1);
    const pool = paint(new THREE.CircleGeometry(1.1, 16).rotateX(-Math.PI / 2), 0x000000);
    const p = pool.getAttribute('position');
    const col = pool.getAttribute('color');
    const warm = new THREE.Color(0xffb45a);
    for (let i = 0; i < p.count; i++) if (Math.hypot(p.getX(i), p.getZ(i)) < 0.01) col.setXYZ(i, warm.r, warm.g, warm.b);
    pool.translate(x, 0.562, 2.1);
    parts.pool.push(pool);
  }

  // ---- Furniture ----
  const bench = (x: number, z: number) => {
    for (let i = 0; i < 3; i++) box(C.wood, 1.2, 0.04, 0.11, x, 0.85, z - 0.12 + i * 0.13);
    for (const y of [1.02, 1.17]) box(C.wood, 1.2, 0.1, 0.04, x, y, z - 0.2);
    for (const s of [-0.52, 0.52]) {
      box(C.steel, 0.05, 0.3, 0.34, x + s, 0.69, z, 'metal');
      box(C.steel, 0.05, 0.45, 0.05, x + s, 1.02, z - 0.2, 'metal');
    }
  };
  bench(-3.9, 1.35);
  bench(3.9, 1.35);
  bench(3.9, 3.1);

  // Luggage trolley with three cases
  box(C.steel, 0.95, 0.07, 0.55, -1.5, 0.75, 3.1, 'metal');
  for (const x of [-1.85, -1.15]) for (const z of [2.84, 3.36]) add('metal', C.steel, cylGeo(0.09, 0.09, 0.06).rotateX(Math.PI / 2), x, 0.65, z);
  for (const z of [2.86, 3.34]) box(C.gold, 0.035, 0.7, 0.035, -1.96, 1.1, z, 'metal');
  box(C.gold, 0.035, 0.035, 0.52, -1.96, 1.45, 3.1, 'metal');
  const luggage: [number, number, number, number, number][] = [
    [-1.65, 0.93, 0.45, 0.3, C.wood], [-1.18, 0.98, 0.35, 0.4, C.teal], [-1.62, 1.19, 0.35, 0.22, C.tile],
  ];
  for (const [x, y, w, h, color] of luggage) {
    box(color, w, h, 0.42, x, y, 3.1);
    box(C.gold, 0.04, h + 0.01, 0.43, x, y, 3.1, 'metal');
  }

  for (const x of [-5.1, -0.75, 0.85, 5.1]) {
    add('matte', C.tileDark, cylGeo(0.19, 0.13, 0.32), x, 0.71, 1.2);
    add('matte', C.leaf, new THREE.IcosahedronGeometry(0.24, 0), x, 1.04, 1.2);
    add('matte', C.leafLight, new THREE.IcosahedronGeometry(0.16, 0), x + 0.05, 1.27, 1.22);
  }
  for (const x of [-5.55, 5.55]) { // potted palms
    add('matte', C.tile, cylGeo(0.3, 0.2, 0.4), x, 0.75, 2.2);
    add('matte', C.wood, cylGeo(0.05, 0.08, 1.1, 5), x, 1.45, 2.2);
    for (let i = 0; i < 7; i++) {
      const leaf = new THREE.ConeGeometry(0.13, 0.65, 4).scale(1, 1, 0.25).rotateX(Math.PI / 2).translate(0, 0, 0.3).rotateX(0.25);
      add('matte', i % 2 ? C.leaf : C.leafLight, leaf, x, 2.02, 2.2, (i * Math.PI * 2) / 7);
    }
  }
  for (const x of [-2.25, 2.95]) {
    add('metal', C.steel, cylGeo(0.17, 0.15, 0.46), x, 0.78, 3.7);
    add('metal', C.gold, cylGeo(0.19, 0.19, 0.05), x, 1.03, 3.7);
  }

  // ---- Finer details ----
  const rod = (color: number, a: number[], b: number[], r: number, key: Key = 'metal') => {
    const from = new THREE.Vector3().fromArray(a);
    const dir = new THREE.Vector3().fromArray(b).sub(from);
    const g = cylGeo(r, r, dir.length(), 5).translate(0, dir.length() / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
    add(key, color, g, from.x, from.y, from.z);
  };
  // Hip caps, corner finials and ribs on both roof ends
  for (const [eave, ridge] of [[A, E], [D, E], [B, F], [Cc, F]] as const) {
    rod(C.tileDark, [eave[0]!, 3.85, Math.max(eave[2]!, -3.6)], [ridge[0]!, 5.53, ridge[2]!], 0.07, 'matte');
    add('metal', C.gold, new THREE.OctahedronGeometry(0.09), eave[0]! * 0.99, 3.95, Math.max(eave[2]!, -3.6));
  }
  const endPitch = Math.atan2(1.7, 2);
  for (let i = -6; i <= 6; i++) {
    const t = 1 - Math.abs(i * 0.31) / 2.175;
    for (const s of [-1, 1]) {
      add('matte', C.tileDark, boxGeo(2.62 * t, 0.05, 0.07).rotateZ(-s * endPitch), s * (5.9 - t), 3.82 + 0.85 * t, -1.525 + i * 0.31);
    }
  }
  // Arched dormers
  for (const x of [-3.7, 3.7]) {
    box(C.cream, 0.8, 0.75, 0.8, x, 4.57, -0.3);
    opening(x, 4.38, 0.1, 0, 0.42, 0.22);
    for (const s of [-1, 1]) add('matte', C.tileDark, boxGeo(0.62, 0.07, 1).rotateZ(-s * 0.55), x + s * 0.25, 5.03, -0.27);
    add('metal', C.gold, new THREE.OctahedronGeometry(0.08), x, 5.24, 0.18);
  }
  // Louvred roof ventilators
  for (const x of [-2.2, 2.2]) {
    box(C.cream, 0.6, 0.45, 0.6, x, 5.62, -1.525);
    for (const y of [5.57, 5.67, 5.77]) box(C.steel, 0.46, 0.035, 0.64, x, y, -1.525, 'metal');
    add('matte', C.tile, new THREE.ConeGeometry(0.52, 0.36, 4).rotateY(Math.PI / 4), x, 6.02, -1.525);
    add('metal', C.gold, new THREE.OctahedronGeometry(0.08), x, 6.26, -1.525);
  }
  // Cornice dentils and a dado line on the side and back walls
  for (let x = -5.3; x <= 5.31; x += 0.2) if (Math.abs(x) > 2.5) box(C.trim, 0.09, 0.08, 0.08, x, 3.62, 0.44);
  for (const s of [-1, 1]) {
    for (let z = -3.45; z <= 0.3; z += 0.25) box(C.trim, 0.08, 0.08, 0.1, s * 5.53, 3.62, z);
    box(C.tile, 0.04, 0.09, 4, s * 5.51, 0.88, -1.6);
  }
  box(C.tile, 11, 0.09, 0.04, 0, 0.88, -3.61);
  // Window boxes with flowers
  for (const x of [-4.5, -3.3, 3.4, 4.6]) {
    box(C.wood, 0.82, 0.14, 0.18, x, 0.91, 0.55);
    for (let i = -3; i <= 3; i++) {
      add('matte', i % 2 ? 0xd9486b : C.leafLight, new THREE.OctahedronGeometry(0.075), x + i * 0.11, 1.02, 0.56);
    }
  }
  // Wall lanterns
  for (const x of [-2.3, -0.82, 0.82]) {
    box(C.steel, 0.06, 0.06, 0.16, x, 2.34, 0.48, 'metal');
    add('lamp', 0xffe7b0, cylGeo(0.07, 0.05, 0.18, 6), x, 2.2, 0.55);
    add('metal', C.gold, new THREE.ConeGeometry(0.11, 0.09, 6), x, 2.33, 0.55);
  }
  // Ticket machine
  box(C.teal, 0.42, 1.05, 0.28, 2.75, 1.075, 0.72);
  box(0x35505c, 0.3, 0.26, 0.02, 2.75, 1.32, 0.87, 'glass');
  box(C.gold, 0.44, 0.04, 0.3, 2.75, 1.62, 0.72, 'metal');
  box(C.steel, 0.22, 0.07, 0.03, 2.75, 0.98, 0.875, 'metal');
  // Canopy end fringes
  for (const x of [-5.79, 5.79]) for (let z = 0.6; z < 4.1; z += 0.25) {
    add('matte', C.trim, new THREE.ConeGeometry(0.1, 0.17, 4, 1, true).rotateX(Math.PI).scale(0.2, 1, 1), x, roofY(z) - 0.14, z);
  }
  // Tactile studs, cross joints and vents in the platform face
  for (let i = -29; i <= 29; i++) box(C.yellow, 0.08, 0.012, 0.08, i * 0.2, 0.556, 4.5);
  for (const z of [1.9, 3.1]) box(C.joint, 11.9, 0.004, 0.02, 0, 0.552, z);
  for (let x = -5; x <= 5; x += 2) {
    box(C.steel, 0.7, 0.18, 0.01, x, 0.22, 4.965, 'metal');
    for (const dx of [-0.2, 0, 0.2]) box(C.gold, 0.03, 0.18, 0.01, x + dx, 0.22, 4.975, 'metal');
  }
  // Step handrails and platform-end lamp posts
  for (const s of [-1, 1]) {
    for (const z of [2.06, 3.94]) {
      rod(C.steel, [s * 5.9, 0.55, z], [s * 5.9, 1.15, z], 0.025);
      rod(C.steel, [s * 6.26, 0, z], [s * 6.26, 0.62, z], 0.025);
      rod(C.gold, [s * 5.9, 1.15, z], [s * 6.26, 0.62, z], 0.03);
    }
    add('metal', C.steel, cylGeo(0.035, 0.07, 2, 8), s * 5.85, 1.55, 4.45);
    add('metal', C.gold, new THREE.ConeGeometry(0.19, 0.14, 8), s * 5.85, 2.78, 4.45);
    add('lamp', 0xffe7b0, new THREE.SphereGeometry(0.13, 8, 6), s * 5.85, 2.62, 4.45);
  }

  // ---- Signs (separate meshes, origin at the middle of the front face) ----
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.45 });
  const signs: THREE.Object3D[] = [];
  const sign = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(paint(boxGeo(w, h, d).translate(0, 0, -d / 2), 0x172129), metal);
    mesh.position.set(x, y, z);
    group.add(mesh);
    signs.push(mesh);
    box(C.gold, w + 0.1, h + 0.1, 0.02, x, y, z - d + 0.01, 'metal');
  };
  for (const x of [-3.9, -1.3, 1.3, 3.9]) {
    sign(1.6, 0.6, 0.07, x, 2.42, 3.6);
    for (const s of [-0.6, 0.6]) add('metal', C.steel, cylGeo(0.012, 0.012, 0.36, 4), x + s, 2.9, 3.56);
  }
  sign(4, 0.7, 0.08, 0, 4.12, 0.8);

  // ---- Materials and merged meshes ----
  const matte = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const glass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.3, emissive: 0xffb04d, emissiveIntensity: 0 });
  const lamp = new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xffd28a, emissiveIntensity: 0 });
  const pool = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const materials: Record<Key, THREE.Material> = { matte, metal, glass, lamp, pool };
  for (const key of Object.keys(parts) as Key[]) {
    const merged = mergeGeometries(parts[key]);
    group.add(new THREE.Mesh(merged, materials[key]));
    parts[key].forEach((g) => g.dispose());
  }
  const poolMesh = group.children[group.children.length - 1]!;

  // ---- Clock hands ----
  const hand = (w: number, len: number, z: number) => {
    const mesh = new THREE.Mesh(paint(boxGeo(w, len, 0.012).translate(0, len / 2 - 0.05, 0), C.steel), metal);
    mesh.position.set(0, cy, z);
    group.add(mesh);
    return mesh;
  };
  const hourHand = hand(0.05, 0.3, 0.74);
  const minuteHand = hand(0.032, 0.44, 0.756);

  function update(hours: number, night: number): void {
    const n = THREE.MathUtils.clamp(night, 0, 1);
    hourHand.rotation.z = -((hours % 12) / 12) * Math.PI * 2;
    minuteHand.rotation.z = -(hours % 1) * Math.PI * 2;
    glass.emissiveIntensity = n * 0.95;
    lamp.emissiveIntensity = n * 1.3;
    pool.opacity = n * 0.55;
    poolMesh.visible = n > 0.01;
  }
  update(12, 0);

  return { group, signs, update };
}
