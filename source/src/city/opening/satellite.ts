import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type At = [x: number, y: number, z: number];

/** A picture for a surface, drawn in code: its colour, or its height. */
function picture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, colour = true) {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [w, h];
  draw(canvas.getContext('2d')!);
  const map = new THREE.CanvasTexture(canvas);
  if (colour) map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  return map;
}

/** Creased foil: many small facets. The same creases give its colour and its height. */
function foil() {
  const facets = Array.from({ length: 900 }, () => {
    const [x, y, r, a] = [Math.random() * 512, Math.random() * 512, 8 + Math.random() * 34, Math.random() * 6.28];
    return { points: [0, 1, 2].map((k) => [x + Math.cos(a + k * 2.1) * r, y + Math.sin(a + k * 2.1) * r] as const), tone: Math.random() };
  });
  const lay = (base: string, fill: (tone: number) => string) => (c: CanvasRenderingContext2D) => {
    c.fillStyle = base;
    c.fillRect(0, 0, 512, 512);
    for (const f of facets) {
      c.fillStyle = fill(f.tone);
      c.beginPath();
      f.points.forEach(([x, y]) => c.lineTo(x, y));
      c.fill();
    }
  };
  return {
    map: picture(512, 512, lay('#c08a35', (t) => `hsl(${35 + t * 9} ${58 + t * 20}% ${40 + t * 26}% / 0.5)`)),
    bumpMap: picture(512, 512, lay('#808080', (t) => `hsl(0 0% ${t * 100}% / 0.45)`), false),
    bumpScale: 3,
  };
}

/** Solar cells with cut corners, fine silver lines, and a wider gap down the middle. */
const cells = () => picture(512, 896, (c) => {
  c.fillStyle = '#c9ccd2';
  c.fillRect(0, 0, 512, 896);
  c.fillStyle = '#0b1026';
  c.fillRect(8, 8, 496, 880);
  const s = 60;
  for (let y = 0; y < 14; y++) for (let x = 0; x < 8; x++) {
    const [px, py] = [14 + x * 61 + (x > 3 ? 4 : 0), 18 + y * 61.4];
    const g = c.createLinearGradient(px, py, px + s, py + s);
    const [hue, light] = [221 + Math.random() * 10, 20 + Math.random() * 8];
    g.addColorStop(0, `hsl(${hue} 72% ${light + 5}%)`);
    g.addColorStop(1, `hsl(${hue + 6} 74% ${light - 3}%)`);
    c.fillStyle = g;
    c.beginPath();
    for (const [a, b] of [[8, 1], [50, 1], [57, 8], [57, 50], [50, 57], [8, 57], [1, 50], [1, 8]] as const) c.lineTo(px + a, py + b);
    c.fill();
    c.fillStyle = 'rgb(200 214 240 / 0.16)';
    for (let k = 5; k < 57; k += 4) c.fillRect(px + 2, py + k, 54, 1);
    c.fillStyle = 'rgb(214 224 245 / 0.6)';
    for (const k of [15, 29, 43]) c.fillRect(px + k, py + 1, 1.5, 56);
  }
});

/** White insulation panels with seams, rivets, hatches, warning marks and a small name. Seams and rivets are pressed in. */
function hull() {
  const [w, h] = [2048, 1024];
  const patches = Array.from({ length: 16 * 6 }, () => Math.random());
  const marks = Array.from({ length: 34 }, () => [Math.random() * (w - 90), Math.random() * (h - 60), 24 + Math.random() * 60, 14 + Math.random() * 34, Math.random()] as const);
  const seams = (c: CanvasRenderingContext2D, seam: string, rivet: string) => {
    c.fillStyle = seam;
    for (let x = 0; x < 16; x++) c.fillRect(x * 128 - 1.5, 0, 3, h);
    for (let y = 0; y < 6; y++) c.fillRect(0, y * 170.6 - 1.5, w, 3);
    c.fillStyle = rivet;
    for (let x = 0; x < 16; x++) for (let k = 0; k < h; k += 21) for (const d of [-8, 8]) c.fillRect(x * 128 + d - 1.5, k + 8, 3, 3);
    for (let y = 0; y < 6; y++) for (let k = 0; k < w; k += 21) for (const d of [-8, 8]) c.fillRect(k + 8, y * 170.6 + d - 1.5, 3, 3);
  };
  const map = picture(w, h, (c) => {
    patches.forEach((t, i) => {
      const k = 206 + t * 32;
      c.fillStyle = `rgb(${k} ${k + 1} ${k + 4})`;
      c.fillRect((i % 16) * 128, Math.floor(i / 16) * 170.6, 128, 171);
    });
    // Soft wear along the hull
    for (let i = 0; i < 160; i++) {
      c.fillStyle = `rgb(110 100 88 / ${0.02 + Math.random() * 0.05})`;
      c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 40 + Math.random() * 200);
    }
    seams(c, 'rgb(84 90 100 / 0.75)', 'rgb(90 96 106 / 0.6)');
    for (const [x, y, a, b, t] of marks) {
      c.fillStyle = t < 0.35 ? '#3b414c' : t < 0.6 ? '#a7adb6' : '#e9ebee';
      c.fillRect(x, y, a, b);
      c.strokeStyle = 'rgb(70 76 86 / 0.8)';
      c.lineWidth = 2;
      c.strokeRect(x, y, a, b);
      if (t < 0.35) for (let k = 5; k < b - 2; k += 6) {
        c.fillStyle = '#1b1f27';
        c.fillRect(x + 4, y + k, a - 8, 2.5);
      }
    }
    c.textAlign = 'center';
    for (const x of [320, 832, 1344, 1856]) {
      // Yellow and black edge of a hatch
      for (let k = 0; k < 14; k++) {
        c.fillStyle = k % 2 ? '#e2ab2c' : '#23262d';
        c.fillRect(x - 84 + k * 12, 842, 12, 9);
      }
      c.fillStyle = '#c4473b';
      c.fillRect(x - 128, 700, 256, 7);
      c.save();
      c.translate(x, 606);
      c.fillStyle = '#2a3240';
      c.font = '600 74px "Hanken Grotesk Variable", sans-serif';
      c.fillText('SP-1', 0, 24);
      c.restore();
    }
  });
  const bumpMap = picture(w, h, (c) => {
    c.fillStyle = '#909090';
    c.fillRect(0, 0, w, h);
    seams(c, '#303030', '#d8d8d8');
    for (const [x, y, a, b, t] of marks) {
      c.fillStyle = t < 0.35 ? '#505050' : '#c0c0c0';
      c.fillRect(x, y, a, b);
    }
  }, false);
  return { map, bumpMap, bumpScale: 2 };
}

/** A station module after Sahan's own design: a white hull with gold foil, a docking ring, a dish and two long blue wings. About 17 across. */
export function buildSatellite(mirror: THREE.Texture) {
  const sat = new THREE.Group();
  const make = (color: number, metalness: number, roughness: number, more: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, envMap: mirror, envMapIntensity: 0.35, ...more });
  const white = make(0xffffff, 0.12, 0.55, hull());
  const gold = make(0xffffff, 0.8, 0.32, { ...foil(), envMapIntensity: 0.55 });
  for (const map of [gold.map, gold.bumpMap]) map!.repeat.set(5, 1);
  const plain = make(0xc9cdd3, 0.2, 0.5);
  const bright = make(0xe9ebee, 0.05, 0.7);
  const grey = make(0x868d97, 0.8, 0.36);
  const dark = make(0x1d2026, 0.5, 0.55);
  const hood = make(0x0b0c0f, 0.2, 0.9, { side: THREE.DoubleSide });
  const frame = make(0x6a717c, 0.6, 0.45);
  const solar = make(0xffffff, 0.35, 0.38, { map: cells() });
  const back = make(0xa99a7c, 0.1, 0.7);
  const copper = make(0xb0673a, 0.8, 0.4);
  const cable = make(0xd8a13a, 0, 0.7);
  const lens = make(0x18305c, 0.9, 0.08, { envMapIntensity: 1.2 });
  const bowl = make(0xdfe2e6, 0.15, 0.5, { side: THREE.DoubleSide });
  const window = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });

  const add = (shape: THREE.BufferGeometry, material: THREE.Material, at: At = [0, 0, 0], into: THREE.Object3D = sat) => {
    const mesh = new THREE.Mesh(shape, material);
    mesh.position.set(...at);
    into.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, at: At, material: THREE.Material, into?: THREE.Object3D) => add(new THREE.BoxGeometry(w, h, d), material, at, into);
  /** A tube along the hull, from front radius to back radius. */
  const tube = (r1: number, r2: number, length: number, z: number, material: THREE.Material, x = 0, y = 0, sides = 64, into?: THREE.Object3D) => (add(new THREE.CylinderGeometry(r1, r2, length, sides), material, [x, y, z], into).rotation.x = Math.PI / 2);
  /** A straight rod between two points. */
  const rod = (from: At, to: At, r: number, material: THREE.Material, into?: THREE.Object3D) => {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const mesh = add(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8), material, a.clone().lerp(b, 0.5).toArray() as At, into);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  };
  const wire = (points: At[], r: number, material: THREE.Material, into?: THREE.Object3D) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), points.length * 7, r, 6), material, [0, 0, 0], into);
  /** A bell turned on a lathe, opening towards +y. */
  const bell = (size: number, material: THREE.Material, into: THREE.Object3D) => add(new THREE.LatheGeometry([[0.22, -0.5], [0.16, -0.25], [0.2, -0.1], [0.34, 0.15], [0.44, 0.4], [0.5, 0.7], [0.47, 0.7], [0.4, 0.4], [0.3, 0.15], [0.12, -0.1]].map(([x, y]) => new THREE.Vector2(x! * size, y! * size)), 28), material, [0, 0, 0], into);
  /** Something standing on the hull: `a` round it, `z` along it. Inside, y points away from the hull. */
  const mount = (a: number, z: number, out = 1) => {
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * out, Math.sin(a) * out, z);
    g.rotation.z = a - Math.PI / 2;
    sat.add(g);
    return g;
  };

  // The hull, with rings and foil
  tube(1, 1, 4.2, 0, white);
  tube(1.04, 1.04, 0.5, -1.62, gold);
  tube(1.03, 1.03, 0.42, 1.78, gold);
  for (const z of [-1.34, -0.42, 0.62, 1.54]) {
    tube(1.045, 1.045, 0.07, z, grey);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      box(0.035, 0.035, 0.1, [Math.cos(a) * 1.05, Math.sin(a) * 1.05, z], plain);
    }
  }
  for (const [from, wide, z, long] of [[0.3, 1.1, 0.1, 0.9], [3.4, 0.9, -0.85, 0.75], [4.7, 1.1, 1.06, 0.8]] as const) add(new THREE.CylinderGeometry(1.025, 1.025, long, 20, 1, true, from, wide), gold, [0, 0, z]).rotation.x = Math.PI / 2;

  // Handrails on little posts
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + 0.26;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    for (const [z1, z2] of [[-1.25, -0.5], [-0.32, 0.52], [0.72, 1.46]] as const) {
      rod([c * 1.12, s * 1.12, z1], [c * 1.12, s * 1.12, z2], 0.016, cable);
      for (const z of [z1, (z1 + z2) / 2, z2]) rod([c, s, z], [c * 1.12, s * 1.12, z], 0.013, grey);
    }
  }
  // Boxes of equipment, with cables running between them
  const kit: [number, number, number, number][] = [[0.75, -0.95, 0.42, 0.5], [0.95, 1.12, 0.36, 0.42], [2.35, 0.1, 0.46, 0.6], [2.6, -0.95, 0.3, 0.44], [3.7, 0.95, 0.42, 0.5], [4.2, 0.05, 0.36, 0.7], [5.1, -0.9, 0.46, 0.46], [5.6, 1.1, 0.34, 0.5]];
  kit.forEach(([a, z, w, d], i) => {
    const g = mount(a, z);
    box(w, 0.14, d, [0, 0.06, 0], i % 3 === 1 ? dark : bright, g);
    box(w * 0.86, 0.03, d * 0.86, [0, 0.14, 0], i % 2 ? grey : gold, g);
    for (const x of [-1, 1]) for (const y of [-1, 1]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.05, 6), grey, [x * w * 0.45, 0.14, y * d * 0.45], g);
    for (let k = 0; k < 4; k++) box(w * 0.6, 0.02, 0.016, [0, 0.165, (k - 1.5) * 0.06], dark, g);
  });
  const round = (a: number, z: number, out = 1.03): At => [Math.cos(a) * out, Math.sin(a) * out, z];
  for (const [a, b, z1, z2] of [[0.75, 0.95, -0.7, 0.9], [2.6, 2.35, -0.7, -0.2], [3.7, 4.2, 0.7, 0.4], [5.1, 5.6, -0.66, 0.85], [2.35, 2.9, 0.4, 1.5]] as const) {
    for (const d of [0, 0.045]) wire([round(a + d, z1), round(a + d + (b - a) * 0.2, z1 + (z2 - z1) * 0.35, 1.05), round(b + d, z1 + (z2 - z1) * 0.65, 1.04), round(b + d, z2)], 0.014, d ? copper : dark);
  }
  // Round windows with light behind them
  for (const [a, z] of [[1.95, 1.08], [1.95, 0.76], [0.32, 1.08], [3.0, 0.3]] as const) {
    const g = mount(a, z);
    add(new THREE.CylinderGeometry(0.13, 0.15, 0.06, 28), grey, [0, 0.01, 0], g);
    add(new THREE.CylinderGeometry(0.092, 0.092, 0.065, 28), window, [0, 0.012, 0], g);
    for (let k = 0; k < 8; k++) add(new THREE.CylinderGeometry(0.009, 0.009, 0.07, 6), dark, [Math.cos(k * 0.785) * 0.114, 0.015, Math.sin(k * 0.785) * 0.114], g);
  }

  // Neck, docking ring, guides and latches
  tube(0.82, 1, 0.42, 2.3, gold);
  tube(0.74, 0.8, 0.14, 2.56, plain);
  tube(0.62, 0.68, 0.5, 2.84, dark);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    box(0.02, 0.02, 0.42, [Math.cos(a) * 0.66, Math.sin(a) * 0.66, 2.84], grey);
  }
  add(new THREE.TorusGeometry(0.62, 0.06, 14, 72), plain, [0, 0, 3.12]);
  add(new THREE.TorusGeometry(0.5, 0.025, 10, 60), copper, [0, 0, 3.15]);
  add(new THREE.CircleGeometry(0.5, 48), dark, [0, 0, 3.1]);
  add(new THREE.CircleGeometry(0.33, 40), gold, [0, 0, 3.115]);
  add(new THREE.TorusGeometry(0.33, 0.03, 10, 48), grey, [0, 0, 3.12]);
  add(new THREE.CircleGeometry(0.1, 28), lens, [0, 0, 3.13]);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    rod([Math.cos(a) * 0.12, Math.sin(a) * 0.12, 3.13], [Math.cos(a) * 0.31, Math.sin(a) * 0.31, 3.13], 0.014, grey);
    const latch = box(0.12, 0.05, 0.16, [Math.cos(a + 0.5) * 0.7, Math.sin(a + 0.5) * 0.7, 3.12], grey);
    latch.rotation.z = a + 0.5 + Math.PI / 2;
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const petal = add(new THREE.BoxGeometry(0.26, 0.03, 0.3), plain, [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 3.25]);
    petal.rotation.set(0, 0, a + Math.PI / 2);
  }

  // The back: a frame holding four tanks round the engine
  tube(0.98, 0.98, 0.1, -2.14, dark);
  add(new THREE.TorusGeometry(0.86, 0.04, 10, 56), grey, [0, 0, -2.85]);
  for (let i = 0; i < 12; i++) {
    const [a, b] = [(i / 12) * Math.PI * 2, ((i + (i % 2 ? 1 : -1) * 0.5) / 12) * Math.PI * 2];
    rod([Math.cos(a) * 0.92, Math.sin(a) * 0.92, -2.16], [Math.cos(b) * 0.86, Math.sin(b) * 0.86, -2.85], 0.022, grey);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    add(new THREE.SphereGeometry(0.29, 28, 20), i % 2 ? gold : plain, [Math.cos(a) * 0.52, Math.sin(a) * 0.52, -2.5]);
    add(new THREE.TorusGeometry(0.295, 0.014, 8, 40), grey, [Math.cos(a) * 0.52, Math.sin(a) * 0.52, -2.5]);
    wire([[Math.cos(a) * 0.5, Math.sin(a) * 0.5, -2.78], [Math.cos(a) * 0.36, Math.sin(a) * 0.36, -2.9], [Math.cos(a) * 0.16, Math.sin(a) * 0.16, -2.7]], 0.02, copper);
  }
  const engine = new THREE.Group();
  engine.position.z = -2.72;
  engine.rotation.x = -Math.PI / 2;
  sat.add(engine);
  bell(0.8, copper, engine);
  for (const y of [0.08, 0.24, 0.4]) add(new THREE.TorusGeometry(0.8 * (0.33 + y * 0.18), 0.012, 6, 36), grey, [0, y, 0], engine).rotation.x = Math.PI / 2;

  // Four groups of small jets for turning
  for (let i = 0; i < 4; i++) {
    const g = mount((i / 4) * Math.PI * 2 + Math.PI / 4, -1.95);
    box(0.24, 0.16, 0.24, [0, 0.08, 0], bright, g);
    for (const [x, z, rx, rz] of [[0.16, 0, 0, -Math.PI / 2], [-0.16, 0, 0, Math.PI / 2], [0, -0.16, -Math.PI / 2, 0], [0, 0.16, Math.PI / 2, 0]] as const) {
      const jet = new THREE.Group();
      jet.position.set(x, 0.1, z);
      jet.rotation.set(rx, 0, rz);
      g.add(jet);
      bell(0.15, dark, jet);
    }
  }

  // The big dish on a jointed mast, with a feed on three legs
  rod([0, 1, 1.3], [0, 1.52, 1.3], 0.05, grey);
  add(new THREE.SphereGeometry(0.1, 18, 14), dark, [0, 1.52, 1.3]);
  wire([[0.05, 1, 1.24], [0.14, 1.25, 1.2], [0.06, 1.5, 1.26]], 0.014, dark);
  const dish = new THREE.Group();
  dish.position.set(0, 1.62, 1.3);
  dish.rotation.set(-0.7, 0, 0.35);
  sat.add(dish);
  const curve = (r: number) => r * r * 0.52;
  add(new THREE.LatheGeometry(Array.from({ length: 13 }, (_, i) => new THREE.Vector2((i / 12) * 0.74, curve((i / 12) * 0.74) + 0.06)), 56), bowl, [0, 0, 0], dish);
  add(new THREE.TorusGeometry(0.74, 0.014, 8, 64), grey, [0, curve(0.74) + 0.06, 0], dish).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    wire([0.1, 0.4, 0.73].map((r) => [Math.cos(a) * r, curve(r) + 0.045, Math.sin(a) * r] as At), 0.011, grey, dish);
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    rod([Math.cos(a) * 0.5, curve(0.5) + 0.06, Math.sin(a) * 0.5], [0, 0.6, 0], 0.011, grey, dish);
  }
  add(new THREE.CylinderGeometry(0.05, 0.085, 0.13, 18), gold, [0, 0.58, 0], dish);
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 20), dark, [0, 0.02, 0], dish);

  // A boom with a camera that looks down
  rod([-0.62, 0.8, -1.0], [-0.84, 1.42, -1.0], 0.045, grey);
  rod([-0.4, 0.92, -0.8], [-0.8, 1.35, -1.0], 0.02, grey);
  box(0.46, 0.38, 0.52, [-0.88, 1.62, -1.0], gold);
  box(0.5, 0.05, 0.56, [-0.88, 1.83, -1.0], bright);
  tube(0.15, 0.15, 0.28, -0.62, dark, -0.88, 1.62, 28);
  tube(0.12, 0.12, 0.02, -0.475, lens, -0.88, 1.62, 28);
  rod([-0.88, 1.85, -1.1], [-0.88, 2.7, -1.1], 0.011, grey);

  // Two star trackers in black hoods
  for (const d of [-0.24, 0.24]) {
    const g = mount(1.35 + d, -0.1);
    box(0.18, 0.12, 0.18, [0, 0.05, 0], bright, g);
    add(new THREE.CylinderGeometry(0.13, 0.065, 0.26, 24, 1, true), hood, [0, 0.24, 0], g);
    add(new THREE.CircleGeometry(0.064, 20), lens, [0, 0.13, 0], g).rotation.x = -Math.PI / 2;
  }
  // A flat antenna of small tiles, underneath
  const flat = mount(-Math.PI / 2 - 0.2, 0.1, 1.16);
  box(0.95, 0.06, 1.5, [0, 0, 0], bright, flat);
  for (let x = 0; x < 6; x++) for (let z = 0; z < 10; z++) box(0.12, 0.02, 0.115, [(x - 2.5) * 0.15, 0.035, (z - 4.5) * 0.144], copper, flat);
  for (const [x, z] of [[-0.35, -0.6], [0.35, -0.6], [-0.35, 0.6], [0.35, 0.6]] as const) rod([x, -0.2, z], [x, 0, z], 0.025, grey, flat);
  // Coiled and straight aerials
  for (const [a, z] of [[2.3, 1.78], [5.75, -0.15]] as const) {
    const g = mount(a, z);
    add(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 24), grey, [0, 0.03, 0], g);
    rod([0, 0, 0], [0, 0.66, 0], 0.012, grey, g);
    wire(Array.from({ length: 41 }, (_, i) => [Math.cos(i * 0.8) * 0.075, 0.06 + i * 0.015, Math.sin(i * 0.8) * 0.075] as At), 0.009, copper, g);
  }
  for (const [a, z, long] of [[0.95, -1.62, 1.2], [4.0, -1.62, 1.2], [3.4, 1.78, 0.9]] as const) {
    const g = mount(a, z);
    add(new THREE.CylinderGeometry(0.03, 0.05, 0.12, 12), dark, [0, 0.05, 0], g);
    rod([0, 0.1, 0], [0.12, long, 0.1], 0.008, grey, g);
  }
  // Ribbed panels that let heat out
  for (const a of [Math.PI * 0.8, -Math.PI * 0.3]) {
    const g = mount(a, -0.88, 1.05);
    box(0.05, 0.62, 0.9, [0, 0.36, 0], bright, g);
    for (let k = 0; k < 9; k++) box(0.075, 0.6, 0.014, [0, 0.36, (k - 4) * 0.1], plain, g);
    rod([0, -0.05, -0.3], [0, 0.1, -0.3], 0.03, grey, g);
    rod([0, -0.05, 0.3], [0, 0.1, 0.3], 0.03, grey, g);
  }

  // Two wings of five panels each, folded out on hinges
  const wings: THREE.Group[] = [];
  for (const side of [1, -1]) {
    const wing = new THREE.Group();
    wing.position.set(side, 0.05, 0.1);
    sat.add(wing);
    wings.push(wing);
    box(0.36, 0.4, 0.46, [side * 0.1, 0, 0], bright, wing);
    add(new THREE.CylinderGeometry(0.19, 0.19, 0.2, 32), dark, [side * 0.34, 0, 0], wing).rotation.z = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 32), gold, [side * 0.36, 0, 0], wing).rotation.z = Math.PI / 2;
    rod([side * 0.4, 0, 0], [side * 1.02, 0, 0], 0.06, grey, wing);
    for (const z of [-1, 1]) rod([side * 0.44, 0, z * 0.08], [side * 1.02, 0, z * 0.9], 0.024, grey, wing);
    wire([[side * 0.3, 0.14, 0.1], [side * 0.6, 0.2, 0.18], [side * 0.86, 0.1, 0.12], [side * 1.05, 0.03, 0.1]], 0.016, cable, wing);
    for (let i = 0; i < 5; i++) {
      const x = side * (1.76 + i * 1.5);
      box(1.42, 0.035, 2.62, [x, 0, 0], frame, wing);
      const face = add(new THREE.PlaneGeometry(1.38, 2.58), solar, [x, 0.0185, 0], wing);
      face.rotation.x = -Math.PI / 2;
      const rear = add(new THREE.PlaneGeometry(1.38, 2.58), back, [x, -0.0185, 0], wing);
      rear.rotation.x = Math.PI / 2;
      // The bones and wires on the back
      for (const z of [-0.85, 0, 0.85]) box(1.4, 0.05, 0.05, [x, -0.04, z], frame, wing);
      for (const z of [-0.5, 0.42]) box(1.4, 0.012, 0.02, [x, -0.024, z], copper, wing);
      box(0.05, 0.05, 2.62, [x, -0.04, 0], frame, wing);
      box(0.2, 0.06, 0.26, [x + 0.3, -0.05, 0.42], dark, wing);
      for (const z of [-1.05, 0, 1.05]) {
        const hinge = add(new THREE.CylinderGeometry(0.036, 0.036, 0.24, 12), plain, [side * (1.01 + i * 1.5), 0.01, z], wing);
        hinge.rotation.x = Math.PI / 2;
      }
    }
    for (const z of [-1.32, 1.32]) box(7.46, 0.055, 0.03, [side * 4.76, 0, z], plain, wing);
    box(0.05, 0.09, 2.68, [side * 8.5, 0, 0], plain, wing);
    box(0.16, 0.14, 0.2, [side * 8.58, 0.02, 0], dark, wing);
  }

  // Everything of one material becomes one piece, so hundreds of parts are drawn as quickly as a few
  sat.updateMatrixWorld(true);
  for (const part of [...wings, sat]) {
    const back = part.matrixWorld.clone().invert();
    const piles = new Map<THREE.Material, THREE.BufferGeometry[]>();
    const meshes: THREE.Mesh[] = [];
    part.traverse((o) => o instanceof THREE.Mesh && !(part === sat && wings.some((w) => w === o.parent)) && meshes.push(o));
    for (const mesh of meshes) {
      const material = mesh.material as THREE.Material;
      const shape = (mesh.geometry as THREE.BufferGeometry).applyMatrix4(back.clone().multiply(mesh.matrixWorld));
      piles.set(material, [...(piles.get(material) ?? []), shape]);
    }
    [...part.children].forEach((child) => !wings.some((w) => w === child) && part.remove(child));
    piles.forEach((shapes, material) => {
      const whole = add(mergeGeometries(shapes)!, material, [0, 0, 0], part);
      whole.castShadow = whole.receiveShadow = true;
      whole.frustumCulled = false;
      shapes.forEach((s) => s.dispose());
    });
  }

  // Red and green lights at the tips, as on a ship, and a white one on the hull
  const lamps = ([[0x46ff7a, 9.62, 0.1, 0], [0xff4a3d, -9.62, 0.1, 0], [0xffffff, 0, -1.08, -1.6]] as const).map(([color, x, y, z]) => {
    const lamp = add(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color }), [x, y, z]);
    const halo = add(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false }), [0, 0, 0], lamp);
    halo.renderOrder = 2;
    return lamp;
  });
  return {
    group: sat,
    /** Turns the wings towards the sun, and blinks the lights. `out` is how far the wings are unrolled. */
    move(seconds: number, wing: number, out = 1) {
      wings.forEach((w) => {
        w.rotation.x = wing;
        w.scale.x = Math.max(0.04, out);
      });
      lamps.forEach((l, i) => i < 2 && (l.position.x = (i ? -1 : 1) * (1 + 8.62 * Math.max(0.04, out))));
      lamps.forEach((l, i) => (l.visible = (seconds + (i === 2 ? 0.45 : 0)) % 1.1 < 0.14));
    },
  };
}
