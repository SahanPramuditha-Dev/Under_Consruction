import * as THREE from 'three';

/*
 * A small sculptor. A figure is written down as soft round shapes that melt into each other, as clay does,
 * and is then given a skin of triangles.
 */
type V = readonly [x: number, y: number, z: number];
/** How far a place is from the surface: less than 0 is inside. */
export type Clay = (x: number, y: number, z: number) => number;

const { min, max, sqrt, abs, hypot } = Math;

export const ball = ([a, b, c]: V, r: number): Clay => (x, y, z) => hypot(x - a, y - b, z - c) - r;
/** An egg shape, turned round z by `lean` and round x by `nod`. */
export function egg([a, b, c]: V, [p, q, r]: V, lean = 0, nod = 0): Clay {
  const [cl, sl, cn, sn] = [Math.cos(lean), Math.sin(lean), Math.cos(nod), Math.sin(nod)];
  const small = min(p, q, r);
  return (x, y, z) => {
    const [dx, dy, dz] = [x - a, y - b, z - c];
    const u = dx * cl + dy * sl;
    const t = -dx * sl + dy * cl;
    const v = t * cn + dz * sn;
    const w = -t * sn + dz * cn;
    const k = sqrt((u / p) ** 2 + (v / q) ** 2 + (w / r) ** 2);
    return k < 1e-6 ? -small : ((k - 1) * k) / max(1e-6, sqrt((u / (p * p)) ** 2 + (v / (q * q)) ** 2 + (w / (r * r)) ** 2));
  };
}
/** A limb: from one point to another, with a thickness at each end. */
export function limb([a, b, c]: V, [d, e, f]: V, from: number, to = from): Clay {
  const [ux, uy, uz] = [d - a, e - b, f - c];
  const long = ux * ux + uy * uy + uz * uz;
  return (x, y, z) => {
    const t = max(0, min(1, ((x - a) * ux + (y - b) * uy + (z - c) * uz) / long));
    return hypot(x - a - ux * t, y - b - uy * t, z - c - uz * t) - from - (to - from) * t;
  };
}
/** Shapes that run together over a distance of `k`. */
export const melt = (k: number, ...parts: Clay[]): Clay => (x, y, z) => {
  let d = parts[0]!(x, y, z);
  for (let i = 1; i < parts.length; i++) {
    const e = parts[i]!(x, y, z);
    const h = max(k - abs(d - e), 0) / k;
    d = min(d, e) - (h * h * k) / 4;
  }
  return d;
};
/** Presses `tool` into `from`. */
export const press = (k: number, from: Clay, ...tools: Clay[]): Clay => (x, y, z) => {
  let d = from(x, y, z);
  for (const tool of tools) {
    const e = -tool(x, y, z);
    const h = max(k - abs(d - e), 0) / k;
    d = max(d, e) + (h * h * k) / 4;
  }
  return d;
};
/** Folds and curls: moves the surface in and out. */
export const rough = (clay: Clay, by: Clay): Clay => (x, y, z) => { const d = clay(x, y, z); return abs(d) > 0.12 ? d : d + by(x, y, z); };
export const mirror = (clay: Clay): Clay => (x, y, z) => clay(abs(x), y, z);

/** The skin of a figure inside a box, with a corner about every `step`. It takes a while, so it lets the page breathe through `rest`. */
export async function carve(rest: () => Promise<void>, clay: Clay, from: V, to: V, step: number, colour?: (x: number, y: number, z: number, out: THREE.Color) => void) {
  const [nx, ny, nz] = [0, 1, 2].map((i) => Math.ceil((to[i]! - from[i]!) / step) + 1) as [number, number, number];
  const field = new Float32Array(nx * ny * nz).fill(9);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  // Whole blocks far from the surface are skipped
  const B = 4;
  const reach = B * step * 1.75;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) {
    await rest();
    for (let i = 0; i < nx; i += B) {
      const d = clay(from[0] + (i + B / 2) * step, from[1] + (j + B / 2) * step, from[2] + (k + B / 2) * step);
      const far = abs(d) > reach;
      for (let c = k; c < min(nz, k + B); c++) for (let b = j; b < min(ny, j + B); b++) for (let a = i; a < min(nx, i + B); a++) field[at(a, b, c)] = far ? d : clay(from[0] + a * step, from[1] + b * step, from[2] + c * step);
    }
  }
  const index = new Int32Array(nx * ny * nz).fill(-1);
  const points: number[] = [];
  const corners = Array.from({ length: 8 }, (_, n) => [n & 1, (n >> 1) & 1, (n >> 2) & 1] as const);
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]] as const;
  const v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    if (!i && !j) await rest();
    let inside = 0;
    for (let n = 0; n < 8; n++) { const c = corners[n]!; v[n] = field[at(i + c[0], j + c[1], k + c[2])]!; if (v[n]! < 0) inside++; }
    if (!inside || inside === 8) continue;
    let [x, y, z, n] = [0, 0, 0, 0];
    for (const [a, b] of edges) {
      if (v[a]! < 0 === v[b]! < 0) continue;
      const t = v[a]! / (v[a]! - v[b]!);
      const [p, q] = [corners[a]!, corners[b]!];
      x += p[0] + (q[0] - p[0]) * t; y += p[1] + (q[1] - p[1]) * t; z += p[2] + (q[2] - p[2]) * t; n++;
    }
    index[at(i, j, k)] = points.length / 3;
    points.push(from[0] + (i + x / n) * step, from[1] + (j + y / n) * step, from[2] + (k + z / n) * step);
  }
  const faces: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (min(a, b, c, d) < 0) return; if (flip) faces.push(a, c, b, a, d, c); else faces.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    if (i === 1 && j === 1) await rest();
    const s = field[at(i, j, k)]! < 0;
    if (s !== field[at(i + 1, j, k)]! < 0) quad(index[at(i, j - 1, k - 1)]!, index[at(i, j, k - 1)]!, index[at(i, j, k)]!, index[at(i, j - 1, k)]!, !s);
    if (s !== field[at(i, j + 1, k)]! < 0) quad(index[at(i - 1, j, k - 1)]!, index[at(i - 1, j, k)]!, index[at(i, j, k)]!, index[at(i, j, k - 1)]!, !s);
    if (s !== field[at(i, j, k + 1)]! < 0) quad(index[at(i - 1, j - 1, k)]!, index[at(i, j - 1, k)]!, index[at(i, j, k)]!, index[at(i - 1, j, k)]!, !s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setIndex(faces);
  // Which way the surface looks comes from the clay itself, which is smoother than the triangles
  const normals = new Float32Array(points.length);
  const e = step * 0.6;
  for (let i = 0; i < points.length; i += 3) {
    if (i % 768 === 0) await rest();
    const [x, y, z] = [points[i]!, points[i + 1]!, points[i + 2]!];
    // Four looks from the corners of a pyramid tell as much as six from the sides of a box
    const [p, q, r, s] = [clay(x + e, y - e, z - e), clay(x - e, y - e, z + e), clay(x - e, y + e, z - e), clay(x + e, y + e, z + e)];
    const [a, b, c] = [p - q - r + s, r - p - q + s, q - p - r + s];
    const l = hypot(a, b, c) || 1;
    normals.set([a / l, b / l, c / l], i);
  }
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  if (colour) {
    const out = new Float32Array(points.length);
    const c = new THREE.Color();
    for (let i = 0; i < points.length; i += 3) {
      if (i % 768 === 0) await rest();
      colour(points[i]!, points[i + 1]!, points[i + 2]!, c);
      out.set([c.r, c.g, c.b], i);
    }
    g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  }
  return g;
}
