import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface Offices {
  group: THREE.Group;
  signs: THREE.Object3D[];
  /** `near` is false when the camera is too far away to make out a person or a single window. */
  update(seconds: number, night: number, near?: boolean): void;
}

const C = {
  white: '#f1f4f6', graphite: '#2a3139', black: '#171b20', steel: '#3b4147',
  oak: '#c39461', concrete: '#b9bab4', teal: '#276a68', gold: '#d2a84a',
  plant1: '#4f7a45', plant2: '#5f8a4a', plant3: '#43683f',
  glass: '#59646c', warm: '#ffc56b', cool: '#cfe4ff', leather: '#8a4f38', blind: '#d9d4c8',
  paving: '#8f918d', joint: '#73756f', beacon: '#7a2a26',
} as const;

type Mat = 'wall' | 'wood' | 'metal' | 'glass' | 'lit' | 'cool' | 'glow' | 'beacon';

/** Collects geometry per material, then merges each material into one mesh. */
class Builder {
  private parts = new Map<Mat, THREE.BufferGeometry[]>();

  add(mat: Mat, geometry: THREE.BufferGeometry, color: string): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute('uv');
    paint(g, color);
    const list = this.parts.get(mat);
    if (list) list.push(g);
    else this.parts.set(mat, [g]);
  }

  /** Box by centre and size. */
  box(mat: Mat, color: string, w: number, h: number, d: number, x: number, y: number, z: number): void {
    this.add(mat, new THREE.BoxGeometry(w, h, d).translate(x, y, z), color);
  }

  /** Box by its min and max corners. */
  span(mat: Mat, color: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    this.box(mat, color, x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  }

  /** Box with chamfered edges (44 triangles). */
  bevel(mat: Mat, color: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r = 0.03): void {
    const hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, hz = (z1 - z0) / 2;
    const pts: THREE.Vector3[] = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      pts.push(
        new THREE.Vector3(sx * hx, sy * (hy - r), sz * (hz - r)),
        new THREE.Vector3(sx * (hx - r), sy * hy, sz * (hz - r)),
        new THREE.Vector3(sx * (hx - r), sy * (hy - r), sz * hz),
      );
    }
    this.add(mat, new ConvexGeometry(pts).translate(x0 + hx, y0 + hy, z0 + hz), color);
  }

  cyl(mat: Mat, color: string, r: number, h: number, x: number, y: number, z: number, seg = 8): void {
    this.add(mat, new THREE.CylinderGeometry(r, r, h, seg).translate(x, y, z), color);
  }

  build(materials: Record<Mat, THREE.MeshStandardMaterial>, group: THREE.Group): void {
    for (const [name, list] of this.parts) {
      const merged = mergeGeometries(list);
      list.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, materials[name]);
      mesh.name = name;
      if (name === 'glass' || name === 'lit' || name === 'cool') mesh.renderOrder = 2;
      group.add(mesh);
    }
  }
}

function paint(g: THREE.BufferGeometry, hex: string): void {
  const c = new THREE.Color(hex);
  const n = g.getAttribute('position').count;
  const data = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(data, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(data, 3));
}

/** A wall face. u runs along the wall (to the viewer's right), n points outwards. */
interface Face { ry: number; x: number; z: number }

function onFace(b: Builder, f: Face, mat: Mat, color: string, u0: number, u1: number, y0: number, y1: number, n0: number, n1: number): void {
  const g = new THREE.BoxGeometry(u1 - u0, y1 - y0, n1 - n0)
    .translate((u0 + u1) / 2, (y0 + y1) / 2, (n0 + n1) / 2)
    .rotateY(f.ry)
    .translate(f.x, 0, f.z);
  b.add(mat, g, color);
}

interface Pane { f: Face; u0: number; u1: number; y0: number; y1: number; n: number }

function pane(b: Builder, p: Pane, mat: Mat): void {
  const g = new THREE.PlaneGeometry(p.u1 - p.u0, p.y1 - p.y0)
    .translate((p.u0 + p.u1) / 2, (p.y0 + p.y1) / 2, p.n)
    .rotateY(p.f.ry)
    .translate(p.f.x, 0, p.f.z);
  b.add(mat, g, C.glass);
}

/** Small seeded random generator, so every visit looks the same. */
function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Sahan's office building. firms.ts puts it in the city and writes on its boards. */
export function buildOffices(): Offices {
  const group = new THREE.Group();
  group.name = 'offices';
  const b = new Builder();
  const rnd = random(20261);
  const windows: Pane[] = []; // lit / unlit is decided once all are known

  const std = (roughness: number, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness, ...extra });
  const glassLook = { transparent: true, opacity: 0.7, depthWrite: false };
  const materials: Record<Mat, THREE.MeshStandardMaterial> = {
    wall: std(0.9),
    wood: std(0.6),
    metal: std(0.4, 0.15),
    glass: std(0.2, 0.1, glassLook),
    lit: std(0.2, 0.1, { ...glassLook, emissive: C.warm, emissiveIntensity: 0 }),
    glow: std(0.6, 0, { emissive: C.warm, emissiveIntensity: 0 }),
    cool: std(0.2, 0.1, { ...glassLook, emissive: C.cool, emissiveIntensity: 0 }),
    beacon: std(0.4, 0, { emissive: '#ff3b30', emissiveIntensity: 0 }),
  };
  const signMaterial = std(0.4, 0.15);

  // Surface texture computed from world position, so no image files or UVs are needed.
  const textured = (material: THREE.MeshStandardMaterial, key: string, shade: string): void => {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vSurf;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf = (modelMatrix * vec4(position, 1.0)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 vSurf;
          float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
          float noise3(vec3 p) {
            vec3 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
                       mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
          }`)
        .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb *= ${shade};`);
    };
    material.customProgramCacheKey = () => key;
  };
  textured(materials.wall, 'stone', '0.8 + 0.25 * noise3(vSurf * 5.0) + 0.15 * noise3(vSurf * 28.0)');
  textured(materials.wood, 'grain', '0.65 + 0.5 * noise3(vSurf * vec3(26.0, 1.6, 26.0)) + 0.2 * noise3(vSurf * vec3(70.0, 6.0, 70.0))');

  // ───────────── shared small objects ─────────────
  const bush = (x: number, y: number, z: number, r: number): void => {
    const greens = [C.plant1, C.plant2, C.plant3];
    for (let i = 0; i < 3; i++) {
      const k = r * (0.65 + rnd() * 0.35);
      const g = new THREE.IcosahedronGeometry(k, 0)
        .rotateY(rnd() * 6)
        .rotateX(rnd() * 6)
        .translate(x + (i - 1) * r * 0.65, y + k * 0.7, z + (rnd() - 0.5) * r * 0.6);
      b.add('wall', g, greens[i]);
    }
  };
  const planter = (x: number, y: number, z: number, w: number, d: number, h = 0.3): void => {
    b.bevel('metal', C.black, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2);
    b.box('wall', C.steel, w - 0.1, 0.03, d - 0.1, x, y + h + 0.005, z);
    const n = Math.max(1, Math.round(w / 0.4));
    for (let i = 0; i < n; i++) bush(x - w / 2 + (w / n) * (i + 0.5), y + h - 0.04, z, Math.min(0.17, d * 0.42));
  };
  const bench = (x: number, y: number, z: number): void => {
    for (let i = 0; i < 3; i++) b.box('wood', C.oak, 1.3, 0.05, 0.11, x, y + 0.3, z - 0.13 + i * 0.13);
    for (let i = 0; i < 2; i++) b.box('wood', C.oak, 1.3, 0.1, 0.04, x, y + 0.45 + i * 0.13, z - 0.21);
    for (const s of [-0.52, 0.52]) {
      b.box('metal', C.black, 0.06, 0.27, 0.36, x + s, y + 0.14, z);
      b.box('metal', C.black, 0.04, 0.38, 0.04, x + s, y + 0.44, z - 0.245);
    }
  };
  const pathLamp = (x: number, z: number, y = 0): void => {
    b.box('metal', C.black, 0.07, 0.36, 0.07, x, y + 0.18, z);
    b.box('glow', C.white, 0.09, 0.05, 0.09, x, y + 0.385, z);
    b.box('metal', C.black, 0.15, 0.04, 0.15, x, y + 0.43, z);
  };
  /** Glass railing along a straight run, parallel to x or z. */
  const railing = (x0: number, z0: number, x1: number, z1: number, y: number): void => {
    const alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    const len = alongX ? Math.abs(x1 - x0) : Math.abs(z1 - z0);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    b.box('metal', C.black, alongX ? len + 0.05 : 0.05, 0.05, alongX ? 0.05 : len + 0.05, cx, y + 0.5, cz);
    const n = Math.max(1, Math.round(len / 1.1));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      b.box('metal', C.steel, 0.035, 0.48, 0.035, x0 + (x1 - x0) * t, y + 0.24, z0 + (z1 - z0) * t);
    }
    b.box('glass', C.glass, alongX ? len : 0.012, 0.36, alongX ? 0.012 : len, cx, y + 0.26, cz);
  };
  const desk = (x: number, y: number, z: number): void => {
    b.box('metal', C.white, 0.72, 0.04, 0.36, x, y + 0.45, z);
    for (const s of [-0.32, 0.32]) b.box('metal', C.steel, 0.04, 0.43, 0.3, x + s, y + 0.215, z);
    b.box('metal', C.black, 0.34, 0.22, 0.03, x, y + 0.64, z - 0.08);
    b.box('metal', C.black, 0.05, 0.08, 0.03, x, y + 0.5, z - 0.09);
    b.box('metal', C.teal, 0.28, 0.05, 0.26, x, y + 0.27, z + 0.32);
    b.box('metal', C.teal, 0.28, 0.3, 0.04, x, y + 0.47, z + 0.47);
    b.box('metal', C.black, 0.05, 0.25, 0.05, x, y + 0.125, z + 0.32);
  };

  // Fake light spill: additive shapes that fade to black, far cheaper than real lights.
  const spill: THREE.BufferGeometry[] = [];
  const addSpill = (source: THREE.BufferGeometry, weight: (x: number, y: number) => number, hex: string = C.warm): void => {
    const g = source.toNonIndexed();
    source.dispose();
    g.deleteAttribute('uv');
    const p = g.getAttribute('position');
    const base = new THREE.Color(hex);
    const data = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const k = weight(p.getX(i), p.getY(i));
      data.set([base.r * k, base.g * k, base.b * k], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(data, 3));
    spill.push(g);
  };
  /** Round pool of light lying on a floor. */
  const pool = (x: number, y: number, z: number, r: number): void => {
    const source = new THREE.CircleGeometry(r, 20);
    const g = source.toNonIndexed();
    source.dispose();
    const p = g.getAttribute('position');
    const centre = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) centre[i] = Math.hypot(p.getX(i), p.getY(i)) < r / 2 ? 1 : 0;
    g.deleteAttribute('uv');
    const c = new THREE.Color(C.warm);
    const data = new Float32Array(p.count * 3);
    centre.forEach((k, i) => data.set([c.r * k, c.g * k, c.b * k], i * 3));
    g.setAttribute('color', new THREE.BufferAttribute(data, 3));
    spill.push(g.rotateX(-Math.PI / 2).translate(x, y, z));
  };
  /** Uplight fan on a wall facing +z or -z, brightest at the bottom. */
  const wash = (x: number, y: number, z: number, h: number, back = false): void => {
    const g = new THREE.PlaneGeometry(1, h, 1, 6);
    const p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (0.25 + 0.65 * (p.getY(i) / h + 0.5)));
    addSpill(g, (px, py) => (Math.abs(px) < 0.01 ? 1 : 0.35) * (0.5 - py / h) ** 2);
    const added = spill[spill.length - 1];
    if (back) added.rotateY(Math.PI);
    added.translate(x, y + h / 2, z);
    b.box('glow', C.white, 0.14, 0.04, 0.07, x, y, z);
  };
  /** Small standing figure, for scale and life. */
  const person = (x: number, y: number, z: number, shirt: string): void => {
    for (const s of [-0.05, 0.05]) b.box('wall', C.black, 0.07, 0.36, 0.08, x + s, y + 0.18, z);
    b.bevel('wall', shirt, x - 0.11, x + 0.11, y + 0.36, y + 0.68, z - 0.07, z + 0.07);
    b.add('wall', new THREE.IcosahedronGeometry(0.085, 1).translate(x, y + 0.77, z), C.oak);
  };

  // ───────────── tower ─────────────
  const TX0 = -5.6, TX1 = 0.4, TZ0 = -4.5, TZ1 = 1.5, TOP = 15;
  const front: Face = { ry: 0, x: -2.6, z: TZ1 };
  const back: Face = { ry: Math.PI, x: -2.6, z: TZ0 };
  const left: Face = { ry: -Math.PI / 2, x: TX0, z: -1.5 };
  const right: Face = { ry: Math.PI / 2, x: TX1, z: -1.5 };

  // base strip, plinth and floor slabs
  b.bevel('metal', C.black, -5.67, 0.47, 0, 0.2, -4.57, 1.57);
  b.span('wall', C.concrete, -5.55, 0.35, 0.18, 0.3, -4.45, 1.45);
  for (let k = 1; k < 10; k++) {
    const y = k * 1.5;
    const zFront = k === 1 ? -0.95 : 1.44; // the lobby is double height
    b.span('wall', C.concrete, TX0 + 0.06, TX1 - 0.06, y - 0.1, y, TZ0 + 0.06, zFront);
  }
  // service core, so you cannot see straight through
  b.span('wall', C.graphite, -3.9, -1.3, 0.3, TOP - 0.1, -3.7, -2.0);
  for (let k = 2; k < 10; k++) b.span('wood', C.oak, -3.0, -2.2, k * 1.5, k * 1.5 + 1.1, -2.0, -1.97);

  // glazing, frames and ledges
  for (const f of [front, back, left, right]) {
    const solidBase = f === back;
    for (let i = 0; i <= 4; i++) {
      const u = -3 + i * 1.5;
      if (i > 0 && i < 4) onFace(b, f, 'metal', C.white, u - 0.035, u + 0.035, solidBase ? 2.9 : 0.2, TOP, -0.03, 0.04);
    }
    for (let k = 0; k < 10; k++) {
      const y = k * 1.5;
      const low = k < 2;
      if (low && solidBase) continue;
      for (let i = 0; i < 4; i++) {
        const u = -3 + i * 1.5;
        const p: Pane = { f, u0: u + 0.02, u1: u + 1.48, y0: y + (k === 0 ? (f === front && i === 2 ? 1.92 : 0.3) : 0), y1: y + 1.45, n: -0.012 };
        if (low) pane(b, p, 'lit');
        else windows.push(p);
      }
      if (!low) onFace(b, f, 'metal', C.white, -2.95, 2.95, y + 1.13, y + 1.16, -0.02, 0.025);
    }
    // ledge and light strip at every floor (front/back run over the corners)
    const hw = f === front || f === back ? 3.1 : 3.0;
    for (let k = 1; k < 10; k++) {
      const y = k * 1.5;
      if (f === front && k === 1) {
        onFace(b, f, 'metal', C.white, -3.1, -1.75, y - 0.09, y, -0.05, 0.1);
        continue;
      }
      if (f === back && k === 1) continue; // keep the service door clear
      onFace(b, f, 'metal', C.white, -hw, hw, y - 0.09, y, -0.05, 0.1);
      onFace(b, f, 'glow', C.white, -2.9, 2.9, y - 0.115, y - 0.09, 0.05, 0.08);
    }
    onFace(b, f, 'glow', C.white, -2.9, 2.9, TOP - 0.03, TOP - 0.005, 0.05, 0.08);
  }
  for (const x of [TX0, TX1]) for (const z of [TZ0, TZ1]) {
    b.bevel('metal', C.white, x - 0.08, x + 0.08, 0.2, TOP, z - 0.08, z + 0.08);
  }

  // back of the two lowest floors: graphite panels, door and vents
  onFace(b, back, 'wall', C.graphite, -2.95, 2.95, 0.2, 2.9, -0.06, -0.01);
  for (const u of [-2.25, -0.75, 0.75, 2.25]) onFace(b, back, 'metal', C.steel, u - 0.008, u + 0.008, 0.25, 2.85, -0.01, 0.004);
  onFace(b, back, 'metal', C.black, -0.5, 0.5, 0.2, 1.65, -0.01, 0.035);
  onFace(b, back, 'wood', C.oak, -0.42, 0.42, 0.22, 1.57, 0.035, 0.05);
  onFace(b, back, 'metal', C.gold, 0.26, 0.3, 0.75, 1.05, 0.05, 0.08);
  for (const u of [-2.0, 1.7]) {
    onFace(b, back, 'metal', C.black, u - 0.45, u + 0.45, 1.85, 2.55, -0.01, 0.02);
    for (let i = 0; i < 5; i++) onFace(b, back, 'metal', C.steel, u - 0.4, u + 0.4, 1.92 + i * 0.12, 1.96 + i * 0.12, 0.02, 0.045);
  }
  for (let i = 0; i < 4; i++) onFace(b, back, 'wood', C.oak, -2.85 + i * 0.22, -2.71 + i * 0.22, 0.22, 1.7, -0.01, 0.05);

  // office furniture on several floors
  for (const k of [2, 3, 5, 7, 9]) {
    const y = k * 1.5;
    for (const x of [-3.5, -2.0, -0.6]) desk(x, y, 0.35);
    desk(-4.75, y, -1.6);
    desk(-0.35, y, -2.6);
  }

  // balconies (front, right of the lift)
  for (const [k, x0, x1] of [[4, -4.1, -1.2], [6, -2.6, 0.35], [8, -4.1, -1.2]] as const) {
    const y = k * 1.5;
    b.bevel('metal', C.white, x0, x1, y - 0.14, y + 0.02, 1.52, 2.4);
    b.span('wood', C.oak, x0 + 0.08, x1 - 0.08, y + 0.018, y + 0.035, 1.62, 2.32);
    b.span('glow', C.white, x0 + 0.2, x1 - 0.2, y - 0.165, y - 0.14, 2.2, 2.24);
    railing(x0 + 0.04, 2.36, x1 - 0.04, 2.36, y);
    railing(x0 + 0.04, 1.62, x0 + 0.04, 2.36, y);
    railing(x1 - 0.04, 1.62, x1 - 0.04, 2.36, y);
    planter(x0 + 0.45, y + 0.03, 2.1, 0.7, 0.28, 0.22);
    planter(x1 - 0.3, y + 0.03, 1.85, 0.35, 0.3, 0.32);
    b.cyl('metal', C.white, 0.2, 0.03, (x0 + x1) / 2 + 0.2, y + 0.42, 1.98, 10);
    b.cyl('metal', C.black, 0.025, 0.4, (x0 + x1) / 2 + 0.2, y + 0.22, 1.98, 6);
  }

  // ───────────── tower roof ─────────────
  b.span('wall', C.concrete, TX0, TX1, TOP - 0.1, TOP + 0.02, TZ0, TZ1);
  const parapet = (x0: number, x1: number, z0: number, z1: number, y: number, h: number): void => {
    const t = 0.14;
    const runs = [[x0, x1, z1 - t, z1], [x0, x1, z0, z0 + t], [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]] as const;
    for (const [a, c, d, e] of runs) {
      b.bevel('metal', C.white, a, c, y, y + h, d, e);
      b.span('metal', C.gold, a + 0.015, c - 0.015, y + h - 0.004, y + h + 0.018, d + 0.05, e - 0.05);
    }
  };
  parapet(-5.7, 0.5, -4.6, 1.6, TOP, 0.3);
  const rail = [[-5.45, -4.35, 0.25, -4.35], [-5.45, 1.35, 0.25, 1.35], [-5.45, -4.35, -5.45, 1.35], [0.25, -4.35, 0.25, 1.35]] as const;
  for (const [x0, z0, x1, z1] of rail) railing(x0, z0, x1, z1, TOP + 0.3);

  // air conditioning units
  for (const [x, z] of [[-4.6, -3.55], [-3.3, -3.55], [-4.6, -2.3]] as const) {
    b.bevel('metal', C.white, x - 0.5, x + 0.5, TOP + 0.12, TOP + 0.72, z - 0.4, z + 0.4);
    b.cyl('metal', C.black, 0.29, 0.05, x - 0.12, TOP + 0.735, z, 12);
    b.box('metal', C.steel, 0.54, 0.015, 0.04, x - 0.12, TOP + 0.77, z);
    b.box('metal', C.steel, 0.04, 0.015, 0.54, x - 0.12, TOP + 0.778, z);
    for (let i = 0; i < 4; i++) b.box('metal', C.steel, 0.7, 0.035, 0.02, x, TOP + 0.26 + i * 0.11, z + 0.41);
    for (const s of [-0.35, 0.35]) b.box('metal', C.black, 0.08, 0.12, 0.7, x + s, TOP + 0.07, z);
  }
  b.box('metal', C.steel, 0.14, 0.12, 1.0, -3.9, TOP + 0.09, -2.7);
  b.box('metal', C.steel, 1.3, 0.12, 0.14, -3.2, TOP + 0.09, -2.25);

  // service room
  b.bevel('wall', C.graphite, -2.4, -0.4, TOP, TOP + 1.3, -3.9, -2.3);
  b.bevel('metal', C.white, -2.48, -0.32, TOP + 1.3, TOP + 1.4, -3.98, -2.22);
  b.span('wood', C.oak, -2.0, -1.4, TOP + 0.02, TOP + 1.05, -2.3, -2.27);
  b.span('metal', C.gold, -1.52, -1.49, TOP + 0.45, TOP + 0.65, -2.27, -2.24);
  for (let i = 0; i < 4; i++) b.span('metal', C.steel, -1.1, -0.6, TOP + 0.55 + i * 0.13, TOP + 0.6 + i * 0.13, -2.3, -2.26);

  // solar panels, tilted towards the front
  for (const z of [-0.9, 0.35]) for (let i = 0; i < 4; i++) {
    const x = -4.55 + i * 1.3;
    const tilted = (w: number, h: number, d: number, px: number, py: number, pz: number) =>
      new THREE.BoxGeometry(w, h, d).translate(px, py, pz).rotateX(0.35).translate(x, TOP + 0.4, z);
    b.add('metal', tilted(1.15, 0.05, 0.85, 0, 0, 0), C.white);
    b.add('metal', tilted(1.08, 0.015, 0.78, 0, 0.032, 0), C.black);
    b.add('metal', tilted(0.015, 0.008, 0.78, -0.18, 0.044, 0), C.steel);
    b.add('metal', tilted(0.015, 0.008, 0.78, 0.18, 0.044, 0), C.steel);
    b.add('metal', tilted(1.08, 0.008, 0.015, 0, 0.046, 0), C.steel);
    for (const s of [-0.45, 0.45]) b.box('metal', C.steel, 0.04, 0.4, 0.04, x + s, TOP + 0.2, z - 0.1);
  }

  // antennas, dish and red light (on the service room)
  b.cyl('metal', C.steel, 0.035, 0.95, -0.8, TOP + 1.87, -3.4, 6);
  for (const [y, w] of [[1.8, 0.5], [2.05, 0.34]] as const) b.box('metal', C.steel, w, 0.025, 0.025, -0.8, TOP + y, -3.4);
  b.box('beacon', C.beacon, 0.1, 0.1, 0.1, -0.8, TOP + 2.39, -3.4);
  b.cyl('metal', C.steel, 0.018, 0.65, -1.2, TOP + 1.72, -3.6, 5);
  b.cyl('metal', C.steel, 0.03, 0.3, -1.9, TOP + 1.54, -2.8, 6);
  b.add('metal', new THREE.CylinderGeometry(0.27, 0.12, 0.1, 12).rotateX(1.1).translate(-1.9, TOP + 1.75, -2.75), C.white);

  // ───────────── glass lift ─────────────
  const LX0 = -5.55, LX1 = -4.35, LZ0 = 1.62, LZ1 = 2.52;
  b.bevel('metal', C.black, LX0 - 0.08, LX1 + 0.08, 0, 0.24, 1.55, LZ1 + 0.08);
  for (const x of [LX0, LX1]) for (const z of [LZ0, LZ1]) b.box('metal', C.teal, 0.09, 15.15, 0.09, x, 7.8, z);
  for (let k = 1; k <= 10; k++) {
    const y = k * 1.5;
    for (const z of [LZ0, LZ1]) b.box('metal', C.teal, LX1 - LX0 - 0.09, 0.07, 0.07, (LX0 + LX1) / 2, y, z);
    for (const x of [LX0, LX1]) b.box('metal', C.teal, 0.07, 0.07, LZ1 - LZ0 - 0.09, x, y, (LZ0 + LZ1) / 2);
  }
  b.box('glass', C.glass, LX1 - LX0 - 0.1, 15, 0.012, (LX0 + LX1) / 2, 7.85, LZ1);
  for (const x of [LX0, LX1]) b.box('glass', C.glass, 0.012, 15, LZ1 - LZ0 - 0.1, x, 7.85, (LZ0 + LZ1) / 2);
  b.bevel('metal', C.teal, LX0 - 0.08, LX1 + 0.08, 15.35, 15.55, 1.58, LZ1 + 0.08);

  const carBuilder = new Builder();
  const cx = (LX0 + LX1) / 2, cz = 2.07;
  carBuilder.bevel('metal', C.teal, cx - 0.5, cx + 0.5, 0, 0.12, cz - 0.36, cz + 0.36);
  carBuilder.bevel('metal', C.teal, cx - 0.5, cx + 0.5, 1.2, 1.34, cz - 0.36, cz + 0.36);
  carBuilder.box('glow', C.white, 0.7, 0.03, 0.45, cx, 1.185, cz);
  for (const sx of [-0.47, 0.47]) for (const sz of [-0.33, 0.33]) carBuilder.box('metal', C.white, 0.035, 1.08, 0.035, cx + sx, 0.66, cz + sz);
  carBuilder.box('metal', C.white, 0.9, 0.035, 0.03, cx, 0.55, cz - 0.3);
  carBuilder.box('glass', C.glass, 0.9, 1.08, 0.01, cx, 0.66, cz + 0.33);
  for (const sx of [-0.47, 0.47]) carBuilder.box('glass', C.glass, 0.01, 1.08, 0.62, cx + sx, 0.66, cz);
  const car = new THREE.Group();
  car.name = 'lift-car';
  group.add(car);

  // light strips up the lift's front posts, and a bright edge on the car
  for (const x of [LX0, LX1]) b.box('glow', C.white, 0.025, 14.9, 0.015, x, 7.8, LZ1 + 0.055);
  for (const y of [0.06, 1.27]) carBuilder.box('glow', C.white, 0.96, 0.035, 0.015, cx, y, cz + 0.37);
  carBuilder.build(materials, car);

  // ───────────── entrance and lobby ─────────────
  const EX = -1.85;
  // oak surround
  for (const x of [-4.05, 0.3]) b.bevel('wood', C.oak, x - 0.12, x + 0.12, 0.3, 2.98, 1.46, 1.98);
  b.bevel('wood', C.oak, -3.93, 0.18, 2.72, 2.98, 1.46, 1.9);
  // lobby frames
  for (const x of [-3.35, -2.57, -1.13, -0.35]) b.span('metal', C.white, x - 0.025, x + 0.025, 0.3, 2.72, 1.52, 1.57);
  b.span('metal', C.white, -3.92, 0.17, 1.86, 1.92, 1.515, 1.56);
  // lobby interior: oak slat wall, teal desk, lights
  b.span('wood', C.oak, -4.1, 0.25, 0.3, 2.8, -1.05, -0.95);
  for (let i = 0; i < 14; i++) b.span('wood', C.oak, -3.95 + i * 0.31, -3.83 + i * 0.31, 0.3, 2.75, -0.95, -0.9);
  b.bevel('wall', C.teal, EX - 0.9, EX + 0.9, 0.3, 0.83, -0.25, 0.2);
  b.bevel('metal', C.white, EX - 0.97, EX + 0.97, 0.83, 0.9, -0.3, 0.26);
  b.span('metal', C.black, EX - 0.5, EX - 0.18, 0.94, 1.16, -0.12, -0.09);
  b.span('glow', C.white, EX - 0.85, EX + 0.85, 0.34, 0.37, 0.2, 0.22);
  for (const x of [-3.2, -1.85, -0.5]) {
    b.box('glow', C.white, 0.7, 0.03, 0.18, x, 2.87, 0.4);
    b.box('metal', C.black, 0.02, 0.22, 0.02, x, 2.78, -0.3);
    b.box('glow', C.white, 0.16, 0.1, 0.16, x, 2.62, -0.3);
  }
  planter(-3.55, 0.3, 0.5, 0.4, 0.4, 0.34);
  planter(-0.15, 0.3, 0.5, 0.4, 0.4, 0.34);

  // revolving door
  const DZ = 1.78, R = 0.66;
  b.cyl('metal', C.black, R + 0.06, 0.16, EX, 1.9, DZ, 20);
  b.cyl('metal', C.gold, R + 0.068, 0.022, EX, 1.84, DZ, 20);
  b.cyl('metal', C.steel, R, 0.025, EX, 0.31, DZ, 20);
  for (const start of [Math.PI * 0.3, Math.PI * 1.3]) {
    b.add('glass', new THREE.CylinderGeometry(R, R, 1.5, 8, 1, true, start, Math.PI * 0.4).translate(EX, 1.07, DZ), C.glass);
    for (const a of [start, start + Math.PI * 0.4]) b.cyl('metal', C.white, 0.028, 1.52, EX + Math.sin(a) * R, 1.07, DZ + Math.cos(a) * R, 6);
  }
  b.cyl('metal', C.white, 0.04, 1.5, EX, 1.07, DZ, 8);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const wing = (w: number, h: number, d: number, r: number, y: number, off = 0) =>
      new THREE.BoxGeometry(w, h, d).translate(r, y, off).rotateY(a).translate(EX, 0, DZ);
    b.add('glass', wing(0.54, 1.36, 0.012, 0.31, 1.07), C.glass);
    b.add('metal', wing(0.56, 0.05, 0.03, 0.31, 1.76), C.white);
    b.add('metal', wing(0.56, 0.08, 0.03, 0.31, 0.37), C.white);
    b.add('metal', wing(0.035, 1.46, 0.035, 0.59, 1.07), C.white);
    b.add('metal', wing(0.3, 0.03, 0.03, 0.32, 0.9, 0.045), C.gold);
  }

  // glass canopy with gold edge and tie rods
  b.box('glass', C.glass, 3.5, 0.05, 1.45, EX, 2.24, 2.26);
  b.span('metal', C.gold, EX - 1.77, EX + 1.77, 2.21, 2.27, 2.98, 3.02);
  for (const s of [-1.77, 1.77]) {
    b.span('metal', C.gold, EX + s - 0.02, EX + s + 0.02, 2.212, 2.268, 1.54, 2.98);
    const rod = new THREE.CylinderGeometry(0.018, 0.018, 1.33, 5).rotateX(-1.02).translate(EX + s * 0.82, 2.6, 2.13);
    b.add('metal', rod, C.steel);
  }
  for (const x of [-0.9, 0, 0.9]) b.span('metal', C.white, EX + x - 0.025, EX + x + 0.025, 2.17, 2.215, 1.54, 2.96);
  for (const x of [-0.45, 0.45]) b.box('glow', C.white, 0.12, 0.025, 0.12, EX + x, 2.2, 2.5);

  // terrace and shallow steps
  b.bevel('wall', C.concrete, -4.2, 0.45, 0, 0.3, 1.55, 3.0);
  b.bevel('wall', C.concrete, -4.2, 0.45, 0, 0.2, 2.98, 3.35);
  b.bevel('wall', C.concrete, -4.2, 0.45, 0, 0.1, 3.33, 3.7);

  // ───────────── lower wing ─────────────
  const WX0 = 0.9, WX1 = 5.9, WZ0 = -2.55, WZ1 = 2.95, WTOP = 9;
  const wf: Face = { ry: 0, x: 3.4, z: WZ1 };
  const wb: Face = { ry: Math.PI, x: 3.4, z: WZ0 };
  const wr: Face = { ry: Math.PI / 2, x: WX1, z: 0.2 };
  const wl: Face = { ry: -Math.PI / 2, x: WX0, z: 0.2 };

  b.bevel('metal', C.black, WX0 - 0.06, WX1 + 0.06, 0, 0.22, WZ0 - 0.06, WZ1 + 0.06);
  b.bevel('wall', '#46515c', WX0, WX1, 0.2, WTOP, WZ0, WZ1);
  // link joining wing to tower
  b.span('wall', C.graphite, 0.38, 0.92, 0, 9.15, -2.3, 1.3);
  b.span('metal', C.white, 0.38, 0.92, 9.15, 9.25, -2.32, 1.34);
  b.span('glass', C.glass, 0.52, 0.8, 0.4, 8.8, 1.31, 1.322);
  for (let k = 1; k < 6; k++) b.span('metal', C.white, 0.48, 0.84, k * 1.5 - 0.03, k * 1.5 + 0.03, 1.3, 1.345);

  /** Framed window standing proud of a solid wall. */
  const windowAt = (f: Face, u0: number, u1: number, y0: number, y1: number, lights: number): void => {
    onFace(b, f, 'wall', C.glass, u0, u1, y0, y1, -0.02, 0.004);
    const w = (u1 - u0) / lights;
    for (let i = 0; i < lights; i++) windows.push({ f, u0: u0 + i * w, u1: u0 + (i + 1) * w, y0, y1, n: 0.012 });
    onFace(b, f, 'metal', C.black, u0 - 0.05, u1 + 0.05, y1, y1 + 0.05, -0.005, 0.045);
    onFace(b, f, 'metal', C.black, u0 - 0.05, u1 + 0.05, y0 - 0.05, y0, -0.005, 0.045);
    for (let i = 0; i <= lights; i++) {
      const u = u0 + i * w;
      const end = i === 0 ? -0.025 : i === lights ? 0.025 : 0;
      onFace(b, f, 'metal', C.black, u + end - 0.025, u + end + 0.025, y0, y1, -0.002, 0.04);
    }
    onFace(b, f, 'metal', C.white, u0 - 0.08, u1 + 0.08, y0 - 0.085, y0 - 0.05, -0.005, 0.08);
  };
  /** Upright oak boards, with narrow gaps between them. */
  const oakBoards = (f: Face, u0: number, u1: number, count: number, y0 = 0.22, y1 = WTOP): void => {
    const w = (u1 - u0) / count;
    for (let i = 0; i < count; i++) onFace(b, f, 'wood', C.oak, u0 + i * w + 0.015, u0 + (i + 1) * w - 0.015, y0, y1, -0.01, i % 2 ? 0.028 : 0.045);
  };
  const joints = (f: Face, u0: number, u1: number): void => {
    for (let k = 1; k < 6; k++) onFace(b, f, 'metal', C.steel, u0, u1, k * 1.5 - 0.01, k * 1.5 + 0.01, -0.01, 0.012);
  };

  // front: wide windows left, oak right, three sign bands
  for (let k = 1; k < 6; k++) windowAt(wf, -2.1, 0.95, k * 1.5 + 0.6, k * 1.5 + 1.34, 3);
  joints(wf, -2.45, 1.15);
  oakBoards(wf, 1.2, 2.45, 7);
  oakBoards(wf, -2.45, -2.22, 1);
  // ground floor: glazed room and side door
  windowAt(wf, -2.05, 0.15, 0.42, 1.55, 3);
  onFace(b, wf, 'metal', C.black, 0.33, 1.03, 0.22, 1.66, -0.01, 0.035);
  onFace(b, wf, 'wood', C.oak, 0.39, 0.97, 0.22, 1.6, 0.035, 0.05);
  onFace(b, wf, 'metal', C.gold, 0.45, 0.48, 0.75, 1.1, 0.05, 0.08);
  onFace(b, wf, 'metal', C.white, 0.23, 1.13, 1.72, 1.79, -0.01, 0.3);
  onFace(b, wf, 'glow', C.white, 0.5, 0.86, 1.695, 1.72, 0.1, 0.2);

  // right side
  for (let k = 0; k < 6; k++) {
    const y = k * 1.5;
    for (const u of [-1.75, 0.55]) windowAt(wr, u - 0.55, u + 0.75, y + 0.5, y + 1.3, 2);
  }
  oakBoards(wr, -0.82, -0.2, 3);
  oakBoards(wr, 1.6, 2.6, 5);
  joints(wr, -2.65, -0.9);
  joints(wr, -0.15, 1.55);

  // back: windows, oak, service door, vents and downpipe
  for (let k = 0; k < 6; k++) {
    const y = k * 1.5;
    if (k > 0) windowAt(wb, -2.1, -0.4, y + 0.5, y + 1.3, 2);
    windowAt(wb, 1.0, 2.1, y + 0.5, y + 1.3, 1);
  }
  oakBoards(wb, -0.15, 0.75, 4);
  joints(wb, -2.45, -0.2);
  joints(wb, 0.8, 2.45);
  onFace(b, wb, 'metal', C.black, -1.7, -0.9, 0.22, 1.6, -0.01, 0.04);
  onFace(b, wb, 'metal', C.steel, -1.63, -0.97, 0.22, 1.53, 0.04, 0.055);
  for (let i = 0; i < 5; i++) onFace(b, wb, 'metal', C.steel, -0.75, -0.25, 0.45 + i * 0.13, 0.5 + i * 0.13, -0.01, 0.05);
  onFace(b, wb, 'metal', C.steel, 2.3, 2.38, 0.22, WTOP, 0.01, 0.09);

  // left side, the part in front of the tower
  for (let k = 1; k < 6; k++) windowAt(wl, 1.55, 2.4, k * 1.5 + 0.5, k * 1.5 + 1.3, 1);
  oakBoards(wl, 1.15, 1.42, 1);

  // ───────────── wing roof garden ─────────────
  parapet(WX0 - 0.06, WX1 + 0.08, WZ0 - 0.08, WZ1 + 0.08, WTOP, 0.16);
  for (const f of [wf, wr, wb]) {
    const hw = f === wr ? 2.7 : 2.4;
    onFace(b, f, 'glow', C.white, -hw, hw, WTOP - 0.035, WTOP - 0.008, 0.02, 0.06);
  }
  const RY = WTOP + 0.02;
  b.span('wall', C.concrete, WX0, WX1, WTOP - 0.02, RY, WZ0, WZ1);
  for (let i = 0; i < 12; i++) b.span('wood', C.oak, 2.0, 4.7, RY, RY + 0.035, -0.7 + i * 0.21, -0.51 + i * 0.21);
  railing(1.0, 2.92, 5.87, 2.92, WTOP + 0.16);
  railing(5.87, -2.52, 5.87, 2.92, WTOP + 0.16);
  railing(1.0, -2.52, 5.87, -2.52, WTOP + 0.16);
  planter(3.4, RY, -2.05, 4.2, 0.5, 0.28);
  planter(5.4, RY, 0.3, 0.45, 2.6, 0.28);
  for (let i = 0; i < 5; i++) bush(5.4, RY + 0.25, -0.7 + i * 0.5, 0.18);
  planter(1.6, RY, 2.35, 1.0, 0.55, 0.28);
  planter(4.6, RY, 2.45, 1.5, 0.45, 0.22);
  b.span('wall', C.plant1, 1.2, 1.9, RY, RY + 0.05, -1.5, 1.6);
  for (const [x, z] of [[1.55, -1.1], [5.25, -1.75]] as const) {
    b.cyl('wood', C.oak, 0.05, 0.75, x, RY + 0.37, z, 6);
    bush(x, RY + 0.65, z, 0.3);
    bush(x + 0.06, RY + 0.92, z, 0.21);
  }
  bench(3.3, RY + 0.035, -0.3);
  b.cyl('metal', C.white, 0.3, 0.035, 3.0, RY + 0.45, 1.05, 12);
  b.cyl('metal', C.black, 0.035, 0.42, 3.0, RY + 0.23, 1.05, 6);
  for (const x of [2.5, 3.5]) {
    b.box('wood', C.oak, 0.3, 0.05, 0.3, x, RY + 0.3, 1.05);
    b.box('metal', C.black, 0.22, 0.27, 0.22, x, RY + 0.17, 1.05);
  }
  for (const [x, z] of [[2.1, -1.55], [4.9, -0.9], [4.9, 1.7], [2.1, 1.9]] as const) pathLamp(x, z, RY);

  // ───────────── front garden ─────────────
  planter(-4.75, 0, 3.4, 0.75, 0.55, 0.42);
  planter(0.95, 0, 3.4, 0.75, 0.55, 0.42);
  bench(2.9, 0, 3.6);
  planter(5.1, 0, 3.4, 1.3, 0.45, 0.3);
  for (const x of [-5.6, -4.3, 0.55, 1.75, 4.2, 5.85]) pathLamp(x, 3.85);

  // ───────────── extra detail ─────────────
  // paved forecourt with joints and a kerb
  b.span('wall', C.paving, -6.9, 7.1, -0.08, 0.008, -5.2, 4.5);
  for (let x = -6.2; x < 7; x += 0.9) b.span('wall', C.joint, x, x + 0.018, 0.008, 0.011, 3.72, 4.5);
  b.bevel('wall', C.concrete, -6.95, 7.15, -0.08, 0.07, 4.5, 4.68);

  // oak sun fins on the tower's left face
  for (let i = 0; i < 9; i++) {
    const u = -2.62 + i * 0.66;
    onFace(b, left, 'wood', C.oak, u - 0.025, u + 0.025, 3.05, TOP - 0.15, 0.1, 0.24);
  }
  // ceiling light panels, seen through the glass
  for (let k = 2; k < 10; k++) for (const x of [-4.4, -2.6, -0.8]) for (const z of [-3.9, 0.45]) {
    b.box('glow', C.white, 0.8, 0.02, 0.14, x, (k + 1) * 1.5 - 0.115, z);
  }

  // trees in square pits
  for (const [x, z, r] of [[-6.35, 3.1, 0.46], [-6.3, -0.4, 0.4], [6.55, 2.2, 0.44], [6.5, -1.6, 0.38]] as const) {
    b.bevel('metal', C.black, x - 0.3, x + 0.3, 0, 0.14, z - 0.3, z + 0.3);
    b.cyl('wood', C.leather, 0.07, 1.3, x, 0.7, z, 6);
    bush(x, 1.2, z, r);
    bush(x + 0.05, 1.65, z - 0.04, r * 0.72);
    pool(x, 0.146, z, 0.55);
  }
  // street lamps, bollards and bike rack
  for (const x of [-6.55, 6.75]) {
    b.cyl('metal', C.black, 0.04, 2.3, x, 1.15, 4.1);
    b.bevel('metal', C.black, x - 0.2, x + 0.2, 2.3, 2.4, 3.94, 4.26);
    b.box('glow', C.white, 0.28, 0.025, 0.22, x, 2.29, 4.1);
    pool(x, 0.016, 4.1, 1.15);
  }
  for (const x of [-3.6, -2.7, -1.0, -0.1]) {
    b.cyl('metal', C.steel, 0.05, 0.38, x, 0.19, 4.2);
    b.cyl('glow', C.white, 0.053, 0.03, x, 0.34, 4.2);
  }
  for (let i = 0; i < 4; i++) {
    b.add('metal', new THREE.TorusGeometry(0.22, 0.018, 5, 12, Math.PI).rotateY(Math.PI / 2).translate(3.9 + i * 0.28, 0.12, 4.15), C.steel);
  }

  // roof pergola with sagging string lights
  const PY = RY + 1.35;
  for (const x of [2.15, 4.6]) {
    for (const z of [-0.65, 1.7]) b.box('wood', C.oak, 0.08, 1.35, 0.08, x, RY + 0.675, z);
    b.box('wood', C.oak, 0.08, 0.09, 2.55, x, PY, 0.525);
  }
  for (let i = 0; i < 6; i++) b.box('wood', C.oak, 2.7, 0.05, 0.06, 3.375, PY + 0.07, -0.55 + i * 0.43);
  for (const z of [-0.3, 0.55, 1.4]) for (let i = 1; i < 14; i++) {
    const t = i / 14;
    b.box('glow', C.white, 0.035, 0.045, 0.035, 2.15 + 2.45 * t, PY - 0.06 - Math.sin(Math.PI * t) * 0.16, z);
  }
  pool(3.35, RY + 0.045, 0.5, 1.5);

  // rooftop water tank
  for (const x of [-5.15, -4.55]) for (const z of [-0.2, 0.4]) b.box('metal', C.steel, 0.05, 0.5, 0.05, x, TOP + 0.25, z + 0.75);
  b.cyl('metal', C.white, 0.44, 0.75, -4.85, TOP + 0.86, 0.85, 14);
  b.cyl('metal', C.gold, 0.455, 0.05, -4.85, TOP + 1.25, 0.85, 14);

  // people
  person(EX + 0.35, 0.3, -0.55, C.teal);
  person(1.9, 0.01, 4.1, C.leather);
  person(2.15, 0.01, 4.15, C.steel);
  person(-0.4, 9.03, 2.0, C.white);
  person(4.2, RY + 0.035, 0.9, C.gold);
  // lobby sofa
  b.bevel('wall', C.leather, -3.85, -2.95, 0.3, 0.55, -0.75, -0.35);
  b.bevel('wall', C.leather, -3.85, -2.95, 0.5, 0.85, -0.82, -0.68);

  // wall uplights and ground spill
  for (const x of [4.85, 5.6]) wash(x, 0.24, WZ1 + 0.056, 3.2);
  for (const x of [-4.55, -2.6, -0.65]) wash(x, 0.32, TZ0 - 0.012, 2.4, true);
  for (const x of [-5.6, -4.3, 0.55, 1.75, 4.2, 5.85]) pool(x, 0.018, 3.85, 0.55);
  pool(EX, 0.306, 2.35, 1.35);
  pool((LX0 + LX1) / 2, 0.246, 2.1, 0.65);

  // blinds drawn to different heights in some windows
  for (const p of windows) if (rnd() < 0.22) {
    onFace(b, p.f, 'wall', C.blind, p.u0 + 0.03, p.u1 - 0.03, p.y1 - (p.y1 - p.y0) * (0.2 + rnd() * 0.35), p.y1, p.n + 0.002, p.n + 0.006);
  }

  // ───────────── windows: 60% work late ─────────────
  const order = windows.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const litSet = new Set(order.slice(0, Math.round(windows.length * 0.6)));
  windows.forEach((p, i) => pane(b, p, litSet.has(i) ? (rnd() < 0.25 ? 'cool' : 'lit') : 'glass'));

  b.build(materials, group);

  const spillMaterial = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const spillMesh = new THREE.Mesh(mergeGeometries(spill), spillMaterial);
  spill.forEach((g) => g.dispose());
  spillMesh.name = 'light-spill';
  spillMesh.renderOrder = 3;
  group.add(spillMesh);

  // ───────────── signs ─────────────
  const sign = (name: string, w: number, h: number, x: number, y: number, zFront: number): THREE.Mesh => {
    const g = new THREE.BoxGeometry(w, h, 0.06).translate(0, 0, -0.03); // origin on the front face
    paint(g, C.black);
    const mesh = new THREE.Mesh(g, signMaterial);
    mesh.name = name;
    mesh.position.set(x, y, zFront);
    group.add(mesh);
    return mesh;
  };
  const signs: THREE.Object3D[] = [
    sign('sign-entrance', 3, 0.6, EX, 3.34, 1.72),
    ...[2, 3, 4].map((k, i) => sign(`sign-floor-${i + 1}`, 2.4, 0.45, 2.82, k * 1.5 + 0.255, WZ1 + 0.085)),
  ];
  // stand-off brackets behind the signs
  const brackets = new Builder();
  for (const s of [-1.2, 1.2]) brackets.box('metal', C.steel, 0.06, 0.06, 0.16, EX + s, 3.34, 1.585);
  for (const k of [2, 3, 4]) for (const s of [-0.9, 0.9]) brackets.box('metal', C.steel, 0.06, 0.06, 0.03, 2.82 + s, k * 1.5 + 0.255, WZ1 + 0.015);
  brackets.build(materials, group);

  // a few dark windows that switch on and off, in three sets so that they cost three meshes
  const dark = windows.filter((_, i) => !litSet.has(i)).filter((_, i) => i % 7 === 0);
  const switching = [0, 1, 2].map((set) => {
    const some = new Builder();
    dark.filter((_, i) => i % 3 === set).forEach((p) => pane(some, { ...p, n: p.n + 0.001 }, 'lit'));
    const g = new THREE.Group();
    some.build(materials, g);
    group.add(g);
    return { g, period: 9 + rnd() * 14, offset: rnd() * 20 };
  });

  // someone strolling along the forecourt
  const stroller = new Builder();
  for (const s of [-0.05, 0.05]) stroller.box('wall', C.black, 0.07, 0.36, 0.08, s, 0.18, 0);
  stroller.bevel('wall', C.gold, -0.11, 0.11, 0.36, 0.68, -0.07, 0.07);
  stroller.add('wall', new THREE.IcosahedronGeometry(0.085, 1).translate(0, 0.77, 0), C.oak);
  const walker = new THREE.Group();
  stroller.build(materials, walker);
  group.add(walker);

  // ───────────── animation ─────────────
  const floorY = (floor: number) => 0.3 + floor * 1.5 - (floor > 0 ? 0.3 : 0);
  const route = [0, 3, 6, 2, 9, 5, 1];
  const PAUSE = 2.5, PER_FLOOR = 1.6;
  const legs = route.map((from, i) => {
    const to = route[(i + 1) % route.length];
    return { from, to, travel: Math.abs(to - from) * PER_FLOOR };
  });
  const cycle = legs.reduce((sum, l) => sum + PAUSE + l.travel, 0);

  const update = (seconds: number, night: number, near = true): void => {
    walker.visible = near;
    const phase = (seconds * 0.45) % 24;
    walker.position.set(-6 + (phase < 12 ? phase : 24 - phase), 0.01 + Math.abs(Math.sin(seconds * 6)) * 0.025, 4.36);
    walker.rotation.y = phase < 12 ? Math.PI / 2 : -Math.PI / 2;
    for (const w of switching) w.g.visible = near && (seconds + w.offset) % w.period < w.period / 2;
    let t = ((seconds % cycle) + cycle) % cycle;
    for (const leg of legs) {
      if (t < PAUSE + leg.travel) {
        const k = THREE.MathUtils.smoothstep(t - PAUSE, 0, leg.travel);
        car.position.y = THREE.MathUtils.lerp(floorY(leg.from), floorY(leg.to), k);
        break;
      }
      t -= PAUSE + leg.travel;
    }
    const n = THREE.MathUtils.clamp(night, 0, 1);
    materials.lit.emissiveIntensity = 1.5 * n;
    materials.lit.opacity = 0.7 - 0.08 * n; // so that the desks behind them still show
    materials.cool.emissiveIntensity = 0.8 * n;
    materials.cool.opacity = 0.7 - 0.08 * n;
    materials.glow.emissiveIntensity = 1.6 * n;
    materials.beacon.emissiveIntensity = (seconds % 2 < 0.35 ? 3 : 0.25) * n;
    spillMaterial.opacity = 0.5 * n;
    spillMesh.visible = n > 0.01;
  };
  update(0, 0);

  return { group, signs, update };
}
