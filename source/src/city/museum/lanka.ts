import * as THREE from 'three';
import type { Massing, Point } from '../massing';
import { board, BRASS, ease, OAK, type Piece, plinth, STEEL, TEAK } from './kit';
import { carve, egg, limb, melt, mirror, press } from './sculpt';

/*
 * Made in Sri Lanka.
 * Oruwa: https://amazinglanka.com/wp/sri-lankan-fishing-craft/
 * Mask: https://collection.sciencemuseumgroup.org.uk/objects/co124050/large-painted-wooden-mask-representing-naga-rassa
 * Moonstone: https://en.wikipedia.org/wiki/Sandakada_pahana
 * Palm leaf books: https://collections.vam.ac.uk/item/O24991/, https://www.pdn.ac.lk/mahawa%E1%B9%83sa_to_unesco/
 * Jetavanaramaya: https://en.wikipedia.org/wiki/Jetavanaramaya
 */
const { sin, cos, PI, abs } = Math;
const [HULL, PLANK, COIR, SAIL, GRANITE, LIME] = ['#6b4a30', '#8a6340', '#c9a874', '#a8573a', '#a9a498', '#f2ece0'];

const oruwa: Piece = {
  id: 'oruwa', floor: 'l3', at: [-19.9, 0, 90], view: { far: 6.2, up: 1.75, look: 1.7, side: 0.3, shift: 0.14 }, size: [8.4, 4.2, 3.6], top: 4.15,
  build({ m, part }) {
    m.box(9, 0.12, 4.3, 0, 0, 0.2, '#d8b87c');
    for (let i = 0; i < 40; i++) m.of('stone').ball(0.03 + m.random() * 0.05, (m.random() - 0.5) * 8.6, 0.12, 0.2 + (m.random() - 0.5) * 4, i % 3 ? '#e9dcc0' : '#b89a72').of();
    const boat = part([0, 0.36, -0.7], (b) => {
      // One hollowed log below, and planks sewn on above
      const ring = (x: number): Point[] => {
        const k = 1 - (abs(x) / 3.9) ** 2.6;
        const rise = 0.42 * (abs(x) / 3.9) ** 2.4;
        return [[x, rise + 0.42, 0.13 * k + 0.02], [x, rise + 0.2, 0.25 * k + 0.02], [x, rise, 0.13 * k + 0.02], [x, rise, -0.13 * k - 0.02], [x, rise + 0.2, -0.25 * k - 0.02], [x, rise + 0.42, -0.13 * k - 0.02]];
      };
      const xs = Array.from({ length: 33 }, (_, i) => -3.9 + (i / 32) * 7.8);
      b.of('wood').loft(xs.map(ring).map((r) => r.toReversed()), HULL);
      for (const s of [-1, 1]) b.loft(xs.slice(2, -2).map((x) => { const k = 1 - (abs(x) / 3.9) ** 2.6; const y = 0.42 * (abs(x) / 3.9) ** 2.4 + 0.4; const z = s * (0.13 * k + 0.02); return [[x, y, z - 0.014], [x, y + 0.44, z - 0.014 + s * 0.02], [x, y + 0.44, z + 0.014 + s * 0.02], [x, y, z + 0.014]] as Point[]; }), PLANK);
      b.of('fabric');
      for (let i = 0; i < 58; i++) { const x = -3.35 + i * 0.1175; const k = 1 - (abs(x) / 3.9) ** 2.6; const y = 0.42 * (abs(x) / 3.9) ** 2.4 + 0.42; for (const s of [-1, 1]) b.rod([x - 0.035, y - 0.06, s * (0.16 * k + 0.03)], [x + 0.035, y + 0.07, s * (0.13 * k + 0.045)], 0.009, COIR, 0.009, 5).rod([x + 0.035, y - 0.06, s * (0.16 * k + 0.03)], [x - 0.035, y + 0.07, s * (0.13 * k + 0.045)], 0.009, COIR, 0.009, 5); }
      // Two bent booms carry the float, tied on with rope
      b.of('wood');
      for (const x of [-1.35, 1.35]) { b.tube([[x, 0.9, -0.3], [x, 0.95, 0.2], [x, 1.02, 1.1], [x, 0.74, 1.9], [x, 0.28, 2.3]], 0.052, '#7a5636', 30); b.of('fabric'); for (let i = 0; i < 6; i++) b.mesh(new THREE.TorusGeometry(0.062, 0.012, 6, 16).rotateY(0.2), x, 0.93, -0.14 + i * 0.05, COIR).mesh(new THREE.TorusGeometry(0.13, 0.013, 6, 18).rotateY(PI / 2), x - 0.07 + i * 0.028, 0.2, 2.33, COIR); b.of('wood'); }
      b.loft(Array.from({ length: 17 }, (_, i) => { const x = -2.6 + (i / 16) * 5.2; const r = 0.115 * (1 - (abs(x) / 2.75) ** 5) + 0.008; const y = 0.2 + 0.16 * (abs(x) / 2.6) ** 3; return Array.from({ length: 12 }, (_, n) => { const a = (n / 12) * PI * 2; return [x, y + sin(a) * r, 2.33 + cos(a) * r] as Point; }); }).map((r) => r.toReversed()), HULL);
      // Two masts hold a square sail between them
      b.rod([-0.55, 0.3, 0], [-1.25, 3.72, -0.05], 0.05, '#b08a4e', 0.034, 12).rod([0.55, 0.3, 0], [1.3, 3.72, -0.05], 0.05, '#b08a4e', 0.034, 12).rod([-1.5, 3.62, -0.02], [1.55, 3.62, -0.02], 0.026, '#b08a4e');
      b.rod([2.9, 0.98, 0.14], [3.9, 0.25, 0.42], 0.03, PLANK).mesh(new THREE.BoxGeometry(0.62, 0.02, 0.24).rotateZ(-0.63), 3.95, 0.22, 0.43, PLANK);
      b.of('fabric').tube([[-1.25, 3.7, -0.05], [-2.4, 2.4, 0], [-3.4, 1.15, 0]], 0.01, COIR, 14).tube([[1.3, 3.7, -0.05], [2.4, 2.4, 0], [3.4, 1.15, 0]], 0.01, COIR, 14);
      b.cylinder(0.17, 0.2, 0.18, -2.2, 0.78, 0, '#b08a4e', 18).tube([[-2.6, 0.95, 0.1], [-2.3, 1.02, 0.18], [-2.0, 0.98, 0.1]], 0.02, '#4f7a6a', 12).of();
    });
    for (const x of [-2.2, 2.2]) m.of('wood').box(0.16, 0.42, 0.8, x, 0.12, -0.7, OAK).of();
    const g = new THREE.PlaneGeometry(1, 1, 22, 16);
    const p = g.attributes.position as THREE.BufferAttribute;
    const uv = g.attributes.uv!;
    const cloth = board(256, 256, (c) => { c.fillStyle = SAIL; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(60,24,14,.28)'; c.fillRect(i * 37 + 18, 0, 2, 256); } c.fillStyle = '#d8a06c'; c.fillRect(150, 120, 34, 40); c.strokeStyle = 'rgba(60,24,14,.5)'; c.setLineDash([4, 4]); c.strokeRect(150, 120, 34, 40); });
    const sail = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: cloth.map, side: THREE.DoubleSide, roughness: 0.9 }));
    boat.add(sail);
    const blow = (full: number, s: number) => {
      for (let i = 0; i < p.count; i++) {
        const [u, v] = [uv.getX(i), uv.getY(i)];
        const half = 0.72 + 0.62 * v;
        const belly = sin(u * PI) * sin((0.12 + v * 0.88) * PI);
        p.setXYZ(i, (u - 0.5) * 2 * half, 1.05 + v * 2.55, 0.03 + belly * (0.12 + full * 0.62) + (1 - full * 0.6) * 0.045 * sin(u * 17 + v * 2) + full * 0.02 * sin(s * 6 + u * 9 + v * 4));
      }
      p.needsUpdate = true;
      g.computeVertexNormals();
    };
    blow(0, 0);
    return (on, _, s, step) => {
      if (on > 0.001 || !step) blow(on, s);
      boat.rotation.x = on * 0.05 * sin(s * 1.1);
      boat.rotation.z = on * 0.022 * sin(s * 0.8);
      boat.position.y = 0.36 + on * (0.05 + 0.04 * sin(s * 1.3));
    };
  },
};

/** One cobra that rises from the head, with its hood open. */
function cobra(m: Massing, x: number, lean: number, high: number) {
  const top: Point = [x + sin(lean) * high, 1.0 + cos(lean) * high, 0.16];
  m.of('gloss').tube([[x * 0.8, 0.86, 0.06], [x + sin(lean) * high * 0.45, 1.0 + cos(lean) * high * 0.42, 0.0], top], 0.045, '#2f7a4f', 20);
  const put = (g: THREE.BufferGeometry, dx: number, dy: number, dz: number, shade: string) => m.mesh(g.translate(dx, dy, dz).rotateZ(-lean), top[0], top[1], top[2], shade);
  put(new THREE.SphereGeometry(0.115, 24, 16).scale(1, 1.25, 0.3), 0, -0.02, 0, '#2f7a4f');
  put(new THREE.SphereGeometry(0.09, 20, 14).scale(0.95, 1.2, 0.3), 0, -0.03, 0.016, '#e8c04a');
  for (let i = 0; i < 4; i++) put(new THREE.BoxGeometry(0.09 - i * 0.006, 0.012, 0.012), 0, -0.1 + i * 0.034, 0.045, '#a8402f');
  put(new THREE.SphereGeometry(0.055, 18, 12).scale(0.95, 0.72, 1.35), 0, 0.1, 0.055, '#2f7a4f');
  for (const s of [-1, 1]) put(new THREE.SphereGeometry(0.014, 10, 8), s * 0.036, 0.12, 0.1, '#f6e7b0'), put(new THREE.SphereGeometry(0.007, 8, 6), s * 0.038, 0.121, 0.111, '#16181b'), put(new THREE.CylinderGeometry(0.003, 0.002, 0.07, 5).rotateX(1.3).rotateY(s * 0.3), s * 0.009, 0.085, 0.15, '#c4302a');
  m.of();
}
const mask: Piece = {
  id: 'mask', floor: 'l3', at: [-11, -14.9, 0], view: { far: 2.7, up: 1.72, look: 1.62, side: 0.22 }, size: [2, 2.9, 1.2], top: 2.95,
  async build({ m, part, rest }) {
    plinth(m, 1.3, 0.72, 0.9, '#7c2f26');
    m.of('metal').rod([0, 0.7, -0.1], [0, 1.3, -0.1], 0.03, STEEL).of();
    const wood = press(0.03,
      melt(0.05, egg([0, 0.6, 0], [0.36, 0.43, 0.2]), mirror(egg([0.19, 0.5, 0.12], [0.12, 0.1, 0.1])), egg([0, 0.29, 0.1], [0.25, 0.13, 0.13]), mirror(limb([0.03, 0.8, 0.17], [0.28, 0.86, 0.08], 0.036, 0.022)), mirror(egg([0.062, 0.555, 0.2], [0.052, 0.045, 0.055])), limb([0, 0.74, 0.17], [0, 0.57, 0.25], 0.032, 0.05)),
      egg([0, 0.385, 0.21], [0.215, 0.062, 0.1]));
    const lips = melt(0.02, ...[0, 1].flatMap((k) => Array.from({ length: 6 }, (_, i) => { const at = (n: number): Point => { const a = (n / 6 - 0.5) * 2; return [a * 0.235, k ? 0.45 + 0.02 * cos(a * 4) - a * a * 0.03 : 0.325 + a * a * 0.085, 0.212 - a * a * 0.1]; }; return limb(at(i), at(i + 1), 0.024); })));
    const skin = await carve(rest, melt(0.012, wood, lips), [-0.4, 0.1, -0.24], [0.4, 1.08, 0.36], 0.0125, (x, y, z, c) => {
      c.set('#c4392c');
      if (lips(x, y, z) < 0.012) c.set('#7c1f1c');
      if (abs(y - 0.83 - abs(x) * 0.2) < 0.026 && z > 0.06 && abs(x) > 0.02) c.set('#1c1a18');
      if (y > 0.93 + 0.02 * sin(x * 60)) c.set('#e0a92e');
      if (Math.hypot(abs(x) - 0.2, y - 0.5) < 0.05 && z > 0.1) c.set('#e8c04a');
      if (egg([0, 0.385, 0.2], [0.21, 0.06, 0.1])(x, y, z) < 0.016 && lips(x, y, z) > 0.012) c.set('#3a1412');
    });
    const face = part([0, 0.72, 0], (f) => {
      f.of('gloss').mesh(skin, 0, 0, 0, '#c4392c');
      for (let i = 0; i < 11; i++) { const a = (i / 10 - 0.5) * 2; f.soft(0.034, 0.045, 0.03, a * 0.17, 0.408 - a * a * 0.012, 0.208 - a * a * 0.05, '#f6efdc', 0.3).soft(0.032, 0.036, 0.03, a * 0.165, 0.338 + a * a * 0.035, 0.205 - a * a * 0.05, '#f6efdc', 0.3); }
      for (const s of [-1, 1]) f.mesh(new THREE.ConeGeometry(0.024, 0.11, 12).rotateX(PI).rotateZ(s * 0.16), s * 0.165, 0.36, 0.215, '#f6efdc');
      f.mesh(new THREE.SphereGeometry(0.075, 18, 12).scale(0.8, 0.32, 1.7), 0, 0.352, 0.24, '#e06a5a');
      // Ear pieces, each a cobra's hood, and a crown of cobras
      for (const s of [-1, 1]) {
        f.mesh(new THREE.SphereGeometry(0.2, 26, 18).scale(0.72, 1.4, 0.2), s * 0.5, 0.55, 0, '#2f7a4f').mesh(new THREE.SphereGeometry(0.15, 24, 16).scale(0.72, 1.4, 0.22), s * 0.5, 0.55, 0.016, '#e8c04a').mesh(new THREE.SphereGeometry(0.08, 20, 14).scale(0.72, 1.5, 0.3), s * 0.5, 0.55, 0.034, '#c4392c');
        for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; f.ball(0.017, s * (0.5 + cos(a) * 0.125), 0.55 + sin(a) * 0.245, 0.034, '#f6efdc'); }
        f.of('metal').mesh(new THREE.TorusGeometry(0.036, 0.009, 8, 20), s * 0.41, 0.36, 0.05, BRASS).of('gloss');
      }
      for (let i = 0; i < 13; i++) { const a = (i / 12 - 0.5) * 2.5; f.mesh(new THREE.ConeGeometry(0.05, 0.16, 10).scale(1, 1, 0.5).translate(0, 0.09, 0).rotateZ(-a), sin(a) * 0.33, 0.62 + cos(a) * 0.39, 0.02, i % 2 ? '#e0a92e' : '#2f7a4f'); }
      for (const [x, lean, high] of [[0, 0, 0.62], [0.13, 0.4, 0.55], [-0.13, -0.4, 0.55], [0.24, 0.8, 0.46], [-0.24, -0.8, 0.46]] as const) cobra(f, x, lean, high);
      f.of('metal').box(0.62, 0.06, 0.05, 0, 0.955, 0.07, BRASS).of();
      for (let i = 0; i < 7; i++) f.of('gloss').ball(0.026, -0.27 + i * 0.09, 0.985, 0.1 - abs(i - 3) * 0.012, i % 2 ? '#c4302a' : '#2f5fae').of();
    });
    const eyes = [-1, 1].map((s) => { const e = part([0, 0, 0], (p) => p.of('gloss').globe(0.082, 0, 0, 0, '#f6efdc').mesh(new THREE.SphereGeometry(0.045, 20, 14).scale(1, 1, 0.4), 0, 0, 0.07, '#e0a92e').mesh(new THREE.SphereGeometry(0.026, 16, 12).scale(1, 1, 0.4), 0, 0, 0.083, '#16110f').of()); face.add(e); e.position.set(s * 0.135, 0.705, 0.185); return e; });
    return (on, _, s) => {
      face.rotation.set(on * 0.08 * sin(s * 6.2), on * 0.3 * sin(s * 3.1), on * 0.07 * sin(s * 6.2 + 1));
      face.position.y = 0.72 + on * 0.03 * abs(sin(s * 6.2));
      eyes.forEach((e, i) => e.rotation.set(on * 0.4 * sin(s * 5), on * 0.5 * cos(s * 5) + (i ? -0.1 : 0.1), 0));
    };
  },
};

type Line = [x: number, y: number][];
/* Animals in relief, walking to the right. Each is about 1 long and stands on y = 0. */
const ANIMALS: Line[] = [
  [[-0.5, 0.42], [-0.44, 0.7], [-0.2, 0.8], [0.1, 0.76], [0.22, 0.84], [0.38, 0.8], [0.45, 0.62], [0.5, 0.36], [0.58, 0.16], [0.52, 0.12], [0.42, 0.32], [0.36, 0.46], [0.28, 0.42], [0.3, 0], [0.14, 0], [0.1, 0.3], [-0.16, 0.3], [-0.14, 0], [-0.32, 0], [-0.34, 0.32], [-0.46, 0.2]],
  [[-0.56, 0.3], [-0.46, 0.6], [-0.1, 0.62], [0.16, 0.66], [0.28, 0.92], [0.36, 1.02], [0.4, 0.92], [0.58, 0.76], [0.54, 0.68], [0.4, 0.74], [0.32, 0.5], [0.44, 0.26], [0.36, 0.0], [0.28, 0.02], [0.32, 0.26], [0.2, 0.38], [0.12, 0.02], [0.03, 0], [0.06, 0.36], [-0.26, 0.36], [-0.4, 0.2], [-0.32, 0], [-0.42, 0], [-0.5, 0.2], [-0.48, 0.4]],
  [[-0.64, 0.74], [-0.52, 0.8], [-0.5, 0.6], [-0.42, 0.62], [0.08, 0.6], [0.16, 0.84], [0.34, 0.9], [0.48, 0.78], [0.54, 0.62], [0.44, 0.54], [0.36, 0.42], [0.44, 0], [0.3, 0], [0.24, 0.3], [0.14, 0.3], [0.12, 0], [0, 0], [0.02, 0.32], [-0.26, 0.34], [-0.24, 0], [-0.38, 0], [-0.42, 0.24], [-0.54, 0], [-0.62, 0.02], [-0.5, 0.4], [-0.58, 0.58]],
  [[-0.58, 0.2], [-0.52, 0.6], [-0.1, 0.62], [0.12, 0.76], [0.24, 0.68], [0.32, 0.8], [0.42, 0.96], [0.4, 0.78], [0.56, 0.6], [0.5, 0.5], [0.36, 0.54], [0.34, 0.36], [0.32, 0], [0.22, 0], [0.18, 0.28], [0.08, 0], [-0.02, 0], [0.04, 0.3], [-0.3, 0.32], [-0.28, 0], [-0.4, 0], [-0.44, 0.3], [-0.52, 0.1]],
];
const GOOSE: Line = [[-0.5, 0.34], [-0.3, 0.44], [0.02, 0.5], [0.18, 0.5], [0.24, 0.72], [0.3, 0.86], [0.42, 0.88], [0.56, 0.78], [0.44, 0.76], [0.36, 0.7], [0.36, 0.44], [0.24, 0.26], [0.08, 0.18], [0.08, 0], [0, 0], [-0.02, 0.18], [-0.3, 0.24]];
const relief = (line: Line, size: number, deep: number) => {
  const curve = new THREE.CatmullRomCurve3(line.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(line.length * 3);
  return new THREE.ExtrudeGeometry(new THREE.Shape(curve.map((p) => new THREE.Vector2(p.x * size, p.y * size))), { depth: deep, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 1 });
};
const moonstone: Piece = {
  id: 'moonstone', floor: 'l3', at: [0, -14.1, 0], view: { far: 4.5, up: 2.35, look: 0.5, side: 0.06, shift: 0.24 }, size: [5.6, 1.9, 3.2], top: 2.05,
  build({ m, lamp }) {
    // Three steps between two guard stones, as at the foot of an old monastery
    m.of('stone');
    for (let i = 0; i < 3; i++) m.box(3.6, 0.2, 0.42, 0, 0.24 + i * 0.2, -0.45 - i * 0.4, i % 2 ? '#b5afa2' : GRANITE).box(3.64, 0.04, 0.45, 0, 0.42 + i * 0.2, -0.44 - i * 0.4, '#bdb7aa');
    m.box(3.6, 0.26, 1.25, 0, 0, -0.85, '#9a9588');
    for (const s of [-1, 1]) {
      m.at(s * 2.1, 0, -0.55, 0, (g) => {
        const slab = new THREE.Shape(); slab.moveTo(-0.32, 0); slab.lineTo(-0.32, 1.1); slab.absarc(0, 1.1, 0.32, PI, 0, true); slab.lineTo(0.32, 0);
        g.of('stone').mesh(new THREE.ExtrudeGeometry(slab, { depth: 0.16, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }).translate(0, 0, -0.08), 0, 0, 0, GRANITE);
        // A full vase with lotuses, which stands for plenty
        g.turned([[0.07, 0], [0.09, 0.03], [0.05, 0.07], [0.17, 0.22], [0.18, 0.34], [0.08, 0.46], [0.12, 0.5]], 0, 0.16, 0.06, '#c4beb0', 26);
        for (const [x, y, r] of [[0, 1.06, 0.1], [-0.13, 0.9, 0.075], [0.13, 0.9, 0.075], [-0.09, 1.22, 0.06], [0.09, 1.22, 0.06]] as const) { g.tube([[0, 0.64, 0.09], [x * 0.7, (y + 0.64) / 2, 0.1], [x, y, 0.1]], 0.012, '#b5afa2', 10); for (let i = 0; i < 8; i++) g.mesh(new THREE.SphereGeometry(r * 0.42, 8, 6).scale(0.5, 1.2, 0.4).translate(0, r * 0.62, 0).rotateZ(i * 0.785), x, y, 0.1, '#cfc9bb'); g.ball(r * 0.3, x, y, 0.11, '#cfc9bb'); }
      });
      m.tube([[s * 1.86, 0.62, -1.5], [s * 1.86, 0.7, -1.1], [s * 1.86, 0.4, -0.6], [s * 1.86, 0.2, -0.36]], 0.1, '#b5afa2', 20);
    }
    // The half moon, tipped up a little so that it can be seen
    const R = 1.78;
    const tip = (g: THREE.BufferGeometry) => g.rotateX(-PI / 2 + 0.17).translate(0, 0.32, -0.2);
    /** Lays something drawn upright at the top of the half circle round to its place: `r` from the middle, `a` from -1.57 to 1.57. */
    const lay = (g: THREE.BufferGeometry, r: number, a: number) => tip(g.translate(0, r, 0).rotateZ(-a).rotateZ(PI).translate(0, 0, 0.1));
    const half = (r: number, deep: number) => { const s = new THREE.Shape(); s.absarc(0, 0, r, PI, PI * 2, false); s.lineTo(-r, 0); return new THREE.ExtrudeGeometry(s, { depth: deep, bevelEnabled: false, curveSegments: 60 }); };
    m.mesh(tip(half(R, 0.5).translate(0, 0, -0.4)), 0, 0, 0, '#a39e92');
    const arc = (r: number, thick: number, shade: string) => m.mesh(tip(new THREE.TorusGeometry(r, thick, 6, 80, PI).rotateZ(PI).translate(0, 0, 0.1)), 0, 0, 0, shade);
    for (const r of [1.77, 1.56, 1.17, 0.9, 0.62]) arc(r, 0.014, '#c9c3b5');
    const around = (n: number, make: (i: number) => THREE.BufferGeometry, r: number, shade: string, room = 0.04) => { for (let i = 0; i < n; i++) m.mesh(lay(make(i), r, (-0.5 + (i + 0.5) / n) * (PI - room)), 0, 0, 0, shade); };
    around(46, (i) => new THREE.ConeGeometry(0.034, 0.17, 7).scale(1, 1, 0.5).rotateZ(i % 2 ? 0.3 : 0.1), 1.665, '#c4beb0');
    // Upright means feet towards the middle, and everyone walks the same way round
    around(12, (i) => relief(ANIMALS[i % 4]!, 0.29, 0.03).translate(0, -0.13, 0), 1.35, '#cbc5b7', 0.1);
    around(15, (i) => new THREE.TorusGeometry(0.062, 0.015, 6, 22, 5).rotateZ(i % 2 ? 1 : 4), 1.035, '#c4beb0', 0.1);
    around(22, () => new THREE.SphereGeometry(0.026, 8, 6).scale(0.6, 1.5, 0.5).rotateZ(0.9).translate(0.05, 0.055, 0), 1.035, '#c9c3b5');
    around(13, () => relief(GOOSE, 0.19, 0.024).translate(0, -0.085, 0), 0.76, '#cbc5b7', 0.1);
    for (const [r, n, k] of [[0.44, 11, 0.17], [0.29, 8, 0.14]] as const) around(n, () => new THREE.SphereGeometry(k * 0.5, 12, 8).scale(0.62, 1.35, 0.3), r, r > 0.4 ? '#c4beb0' : '#cfc9bb', 0.12);
    m.mesh(tip(new THREE.SphereGeometry(0.17, 24, 10, PI, PI).scale(1, 1, 0.4).translate(0, 0, 0.1)), 0, 0, 0, '#d5cfc1').of();
    // A light goes from band to band
    const bands = [[1.565, 1.765], [1.18, 1.55], [0.91, 1.16], [0.63, 0.89], [0.02, 0.61]].map(([a, b]) => lamp([0, 0, 0], (g) => g.mesh(tip(new THREE.RingGeometry(a, b, 60, 1, PI, PI).translate(0, 0, 0.105)), 0, 0, 0, '#ffb84a'), { transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    return (on, t) => bands.forEach((b, i) => { const k = (t * 0.55) % 6 - i; b.material.opacity = on * (t > 50 ? 0.12 : 0.5 * ease(k * 3) * (1 - ease((k - 0.8) * 4))); });
  },
};

const book: Piece = {
  id: 'olabook', floor: 'l3', at: [11.3, -14.4, 0], view: { far: 1.75, up: 1.8, look: 1.08, side: 0.06, shift: 0.22 }, size: [2.1, 1.8, 1.1], top: 1.95,
  build({ m, glow, pane, part, sheet }) {
    m.of('wood').box(2, 0.8, 0.95, 0, 0.06, 0, TEAK).of().box(1.9, 0.06, 0.85, 0, 0, 0, STEEL).box(2.04, 0.04, 0.99, 0, 0.86, 0, OAK).box(1.9, 0.02, 0.86, 0, 0.9, 0, '#7c2f26');
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.of('metal').box(0.02, 0.78, 0.02, a * 0.98, 0.9, b * 0.46, BRASS).of();
    m.box(2, 0.03, 0.96, 0, 1.68, 0, STEEL);
    glow.box(1.7, 0.012, 0.03, 0, 1.665, 0.38, '#fff1d2');
    for (const s of [-1, 1]) pane.box(1.96, 0.78, 0.006, 0, 0.9, s * 0.465, '#ffffff').box(0.006, 0.78, 0.93, s * 0.98, 0.9, 0, '#ffffff');
    // A closed book between carved covers, with its cord
    m.at(0, 0.92, -0.26, 0, (b) => {
      for (let i = 0; i < 34; i++) b.box(1.3 - (i % 3) * 0.006, 0.0032, 0.13, (i % 2) * 0.004, 0.022 + i * 0.0036, (i % 3) * 0.002, i % 2 ? '#c9a468' : '#b8935a');
      for (const y of [0, 0.146]) b.of('gloss').soft(1.34, 0.022, 0.15, 0, y, 0, '#3a1d16').of();
      for (let i = 0; i < 17; i++) b.mesh(new THREE.TorusGeometry(0.026, 0.005, 6, 16), -0.6 + i * 0.075, 0.169, 0, '#d9a648').ball(0.009, -0.5625 + i * 0.075, 0.17, 0.035, '#d9a648');
      b.of('fabric').tube([[-0.36, 0.17, 0], [-0.36, 0.2, 0.05], [-0.33, 0.09, 0.09], [-0.2, 0.012, 0.13], [0.0, 0.012, 0.11]], 0.006, '#c4553d', 24).of();
    });
    // One long leaf being written on
    const words = board(1536, 150, (c, n) => {
      c.fillStyle = '#d9b67a'; c.fillRect(0, 0, 1536, 150);
      for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(120,80,40,${0.04 + (i % 3) * 0.03})`; c.fillRect(0, i * 6, 1536, 1.5); }
      c.fillStyle = '#7c2f26'; for (const x of [430, 1106]) { c.beginPath(); c.arc(x, 75, 9, 0, 7); c.fill(); }
      // First the letters are only scratched, and then the ink makes them dark
      const [write, inked] = [Math.min(1, n / 60), Math.max(0, Math.min(1, (n - 66) / 26))];
      for (let r = 0; r < 4; r++) for (let i = 0; i < 74; i++) {
        const [x, y] = [34 + i * 20, 24 + r * 33];
        if ((r + i / 74) / 4 > write || abs(x - 430) < 22 || abs(x - 1106) < 22) continue;
        const dark = x / 1536 < inked;
        c.strokeStyle = dark ? '#2a1a12' : 'rgba(110,70,34,.55)'; c.lineWidth = dark ? 2.6 : 1.5;
        const k = (i * 7 + r * 13) % 6;
        c.beginPath(); c.arc(x, y, 6.5, 0.6 + k * 0.4, 5.6 + k * 0.25); if (k % 2) c.arc(x + 5, y - 4, 4, 2, 6.4); if (k > 3) { c.moveTo(x - 4, y + 7); c.quadraticCurveTo(x + 3, y + 13, x + 8, y + 5); } c.stroke();
      }
    });
    const leaf = sheet(1.5, 0.147, words.map, [0, 0.985, 0.13], { toneMapped: true });
    leaf.rotation.x = -PI / 2 + 0.42;
    leaf.material.color.setScalar(0.85);
    m.at(0, 0.92, 0.14, 0, (b) => { for (const x of [-0.6, 0.6]) b.of('wood').tilted(0.05, 0.03, 0.17, x, 0.045, -0.01, 0.42, OAK).of(); });
    const pen = part([0, 1.0, 0.13], (p) => p.of('metal').rod([0, 0, 0], [0.05, 0.1, 0.05], 0.0025, '#c5cacd', 0.006).rod([0.05, 0.1, 0.05], [0.09, 0.18, 0.09], 0.008, BRASS, 0.012).of());
    m.of('gloss').turned([[0.03, 0], [0.045, 0.02], [0.03, 0.05], [0.036, 0.056]], 0.82, 0.92, 0.2, '#2a1a12').of();
    let was = -1;
    return (on, t) => {
      const n = on > 0.02 ? Math.min(100, Math.floor(t * 9)) : 100;
      if (n !== was) { was = n; words.draw(n); }
      const row = (Math.min(1, n / 60) * 4);
      const busy = on > 0.02 && n < 60;
      const [u, r] = [row % 1, Math.floor(row)];
      if (busy) pen.position.set(-0.72 + u * 1.44, 1.026 - r * 0.0145 + 0.002 * sin(t * 40), 0.09 + r * 0.0295);
      else pen.position.set(0.72, 0.93, 0.3);
    };
  },
};

const stupa: Piece = {
  id: 'stupa', floor: 'l3', at: [-17.6, 11.4, 90], view: { far: 5.1, up: 1.85, look: 1.35, side: 0.34, shift: 0.16 }, size: [4.6, 3.6, 4.6], top: 3.75,
  build({ m, lamp }) {
    // One to forty: 122 m become about 3 m
    m.of('wood').box(4.9, 0.34, 4.9, 0, 0, 0, OAK).of().box(4.8, 0.03, 4.8, 0, 0.34, 0, '#8fa862');
    m.of('stone').box(4.3, 0.1, 4.3, 0, 0.36, 0, '#d8cdb4');
    for (let i = 0; i < 44; i++) for (let q = 0; q < 4; q++) { const a = q * (PI / 2); const [x, z] = [-2.1 + i * 0.0977, 2.13]; if (abs(x) < 0.14) continue; m.box(0.05, 0.05, 0.03, x * cos(a) + z * sin(a), 0.46, -x * sin(a) + z * cos(a), '#c4b897'); }
    for (let q = 0; q < 4; q++) m.at(0, 0, 0, q * 90, (s) => { for (let i = 0; i < 5; i++) s.box(0.24, 0.024 * (5 - i), 0.03, 0, 0.36, 2.165 + i * 0.03, '#e4dac4'); s.box(0.3, 0.32, 0.16, 0, 0.46, 1.86, LIME).box(0.36, 0.03, 0.2, 0, 0.78, 1.86, '#d8cdb4'); });
    // Three rings, the dome like a heap of rice, the square house of the relics and the spire
    m.cylinder(1.72, 1.76, 0.08, 0, 0.46, 0, LIME, 72).cylinder(1.62, 1.66, 0.08, 0, 0.54, 0, LIME, 72).cylinder(1.52, 1.56, 0.08, 0, 0.62, 0, LIME, 72);
    m.of('plaster').turned(Array.from({ length: 22 }, (_, i) => { const a = (i / 21) * (PI / 2); return [1.45 * cos(a) ** 0.86, 0.7 + 1.33 * sin(a)] as [number, number]; }), 0, 0, 0, LIME, 80);
    m.box(0.52, 0.32, 0.52, 0, 1.98, 0, LIME).box(0.6, 0.04, 0.6, 0, 2.3, 0, '#d8cdb4').box(0.6, 0.04, 0.6, 0, 1.98, 0, '#d8cdb4');
    for (let q = 0; q < 4; q++) m.at(0, 0, 0, q * 90, (s) => { for (let i = 0; i < 4; i++) s.box(0.02, 0.26, 0.02, -0.18 + i * 0.12, 2.02, 0.262, '#d8cdb4'); s.mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 20), 0, 2.15, 0.268, '#d9a648'); });
    m.cylinder(0.16, 0.18, 0.12, 0, 2.34, 0, LIME, 30);
    for (let i = 0; i < 13; i++) m.cylinder(0.142 - i * 0.0098, 0.152 - i * 0.0098, 0.055, 0, 2.46 + i * 0.058, 0, i % 2 ? '#e4dac4' : LIME, 28);
    m.of('metal').turned([[0.03, 0], [0.045, 0.03], [0.02, 0.08], [0.012, 0.17], [0, 0.2]], 0, 3.21, 0, '#d9a648', 18).of('gloss').ball(0.026, 0, 3.42, 0, '#c8e6f0').of();
    for (let i = 0; i < 56; i++) { const q = i % 4; const [u, v] = [(m.random() - 0.5) * 4.6, 2.24 + m.random() * 0.12]; const [x, z] = q === 0 ? [u, v] : q === 1 ? [v, u] : q === 2 ? [u, -v] : [-v, u]; if (abs(u) > 0.25) m.bush(0.07 + m.random() * 0.05, x, 0.44, z, i % 2 ? '#5a7848' : '#6f8f55', 14, undefined, 1, 1); }
    // People to the same scale, 4 cm tall
    for (let i = 0; i < 26; i++) { const a = m.random() * PI * 2; const r = 1.85 + m.random() * 0.2; m.rod([cos(a) * r, 0.46, sin(a) * r], [cos(a) * r, 0.492, sin(a) * r], 0.006, i % 3 ? '#ffffff' : '#d8842a', 0.004, 6).ball(0.005, cos(a) * r, 0.497, sin(a) * r, '#6f4630'); }
    // The two taller buildings of its time, in outline
    const others = lamp([0, 0.4, 0], (g) => { for (const [side, high, half] of [[1, 3.47, 2.76], [-1, 3.42, 2.69]] as const) for (const [a, b] of [[[-half, 0], [0, high]], [[0, high], [half, 0]]] as const) g.rod([a[0], a[1], side * 0.05], [b[0], b[1], side * 0.05], 0.011, side > 0 ? '#e08a3a' : '#c9a24a', 0.011, 6); }, { transparent: true, opacity: 0 });
    return (on) => void (others.material.opacity = on);
  },
};
export const LANKA: Piece[] = [oruwa, mask, moonstone, book, stupa];
