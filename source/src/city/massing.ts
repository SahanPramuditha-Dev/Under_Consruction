import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { SURFACES, type Finish, type Surface } from './surfaces';

/** A grey from 0 to 1, or a colour such as '#b4583a'. */
export type Shade = number | string;

export type Point = readonly [x: number, y: number, z: number];

/** The same sheet seen from both sides. */
function twoSided(sheet: THREE.BufferGeometry) {
  const front = sheet.index ? sheet.toNonIndexed() : sheet;
  const back = front.clone();
  for (const name of Object.keys(back.attributes)) {
    const a = back.attributes[name]!;
    const flip = name === 'normal' ? -1 : 1;
    for (let i = 0; i < a.count; i += 3) {
      const [p, q] = [i + 1, i + 2];
      const [x, y, z] = [a.getX(p), a.getY(p), a.getZ(p)];
      a.setXYZ(p, a.getX(q), a.getY(q), a.getZ(q));
      a.setXYZ(q, x, y, z);
    }
    if (flip < 0) for (let i = 0; i < a.count; i++) a.setXYZ(i, -a.getX(i), -a.getY(i), -a.getZ(i));
  }
  return mergeGeometries([front, back]);
}

/** Phones and tablets get fewer trees and flakes and a slightly softer picture, so everything moves as smoothly there. */
export const LIGHT = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
/** How many points to draw for each one of the page's own. A phone gets nearly all that its screen can show, within what its graphics can fill. */
export const sharpest = () => (LIGHT ? Math.min(devicePixelRatio, 2.25, Math.max(1.5, Math.sqrt(1_700_000 / (innerWidth * innerHeight)))) : Math.min(devicePixelRatio, 2));

/** Work that can stop now and then, so the page can draw a picture in between. */
export type Pieces<T = void> = Generator<void, T>;
/** Does all of it in one go. */
export function whole<T>(work: Pieces<T>): T {
  for (;;) {
    const { done, value } = work.next();
    if (done) return value;
  }
}

/** Heavy work that can wait for a moment. Without a list it is done at once. */
type Work = () => Pieces | void;
let waiting: Work[] | null = null;
export const later = (work: Work) => {
  if (waiting) return void waiting.push(work);
  const left = work();
  if (left) whole(left);
};
/** For shapes whose points are needed straight away. */
export function atOnce<T>(build: () => T): T {
  const before = waiting;
  waiting = null;
  try {
    return build();
  } finally {
    waiting = before;
  }
}
function collect<T>(build: () => T): { made: T; left: Work[] } {
  const before = waiting;
  const left: Work[] = (waiting = []);
  try {
    return { made: build(), left };
  } finally {
    waiting = before;
  }
}
/** Does some work and then everything it left for later, in order, asking `breathe` after each piece. All of it has to be done before it is drawn. */
export async function inPieces<T>(work: Pieces<T>, breathe: () => Promise<void> | void): Promise<T> {
  for (;;) {
    const { made, left } = collect(() => work.next());
    await breathe();
    for (const rest of left) {
      const { made: more, left: nested } = collect(rest);
      if (more) await inPieces(more, breathe);
      for (const work of nested) await inPieces(one(work), breathe);
      await breathe();
    }
    if (made.done) return made.value;
  }
}
/** An ordinary piece of work, as one that could stop. */
export function* one<T>(work: () => Pieces<T> | T): Pieces<T> {
  const made = work();
  return made && typeof made === 'object' && 'next' in made ? yield* made : (made as T);
}

/** All shapes in one. */
function* merged(parts: THREE.BufferGeometry[]): Pieces<THREE.BufferGeometry> {
  const all = new THREE.BufferGeometry();
  const count = parts.reduce((n, g) => n + g.attributes.position!.count, 0);
  let done = 0;
  for (const [name, { itemSize }] of Object.entries(parts[0]!.attributes)) {
    const values = new Float32Array(count * itemSize);
    let at = 0;
    for (const g of parts) {
      const { array } = g.attributes[name]!;
      values.set(array, at);
      at += array.length;
      if (++done % 800 === 0) yield;
    }
    all.setAttribute(name, new THREE.BufferAttribute(values, itemSize));
  }
  return all;
}

/**
 * Corners that several triangles share are kept once. The picture stays exactly the same,
 * and the graphics card works out two to three times fewer points for every frame.
 */
export const shared = (geometry: THREE.BufferGeometry) => whole(sharing(geometry));
const REST = 0x1fff;
function* sharing(geometry: THREE.BufferGeometry): Pieces<THREE.BufferGeometry> {
  if (geometry.index) return geometry;
  const parts = Object.values(geometry.attributes) as THREE.BufferAttribute[];
  const count = parts[0]!.count;
  const wide = parts.reduce((n, a) => n + a.itemSize, 0);
  const all = new Int32Array(count * wide);
  let from = 0;
  for (const a of parts) {
    const { array, itemSize } = a;
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < itemSize; k++) all[i * wide + from + k] = Math.round(array[i * itemSize + k]! * 4096);
      if ((i & 0x7fff) === 0x7fff) yield;
    }
    from += itemSize;
  }
  const size = 2 ** Math.ceil(Math.log2(count * 2));
  const slots = new Int32Array(size).fill(-1);
  const index = new Uint32Array(count);
  const kept = new Uint32Array(count);
  let next = 0;
  for (let i = 0; i < count; i++) {
    if ((i & REST) === REST) yield;
    let hash = 0;
    for (let k = 0; k < wide; k++) hash = Math.imul(hash ^ all[i * wide + k]!, 0x9e3779b1) + (hash >>> 13);
    let slot = (hash ^ (hash >>> 15)) & (size - 1);
    for (;;) {
      const there = slots[slot]!;
      if (there < 0) {
        slots[slot] = next;
        kept[next] = i;
        index[i] = next++;
        break;
      }
      const other = kept[there]! * wide;
      let same = true;
      for (let k = 0; same && k < wide; k++) same = all[other + k] === all[i * wide + k];
      if (same) {
        index[i] = there;
        break;
      }
      slot = (slot + 1) & (size - 1);
    }
  }
  const small = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(geometry.attributes) as [string, THREE.BufferAttribute][]) {
    const values = new Float32Array(next * a.itemSize);
    for (let i = 0; i < next; i++) for (let k = 0; k < a.itemSize; k++) values[i * a.itemSize + k] = a.array[kept[i]! * a.itemSize + k]!;
    yield;
    small.setAttribute(name, new THREE.BufferAttribute(values, a.itemSize));
  }
  return small.setIndex(new THREE.BufferAttribute(next < 65536 ? new Uint16Array(index) : index, 1));
}

const SMALL = 0.62;
const fine: { mesh: THREE.Mesh; large: number }[] = [];
const ball = new THREE.Sphere();
const FAR = LIGHT ? 34 : 62;

/** Leaves out the smallest parts of everything that is far from the camera. */
export function detail(camera: THREE.Vector3) {
  for (const f of fine) {
    // Shapes that were only a pattern for copies have no place in the city
    if (!f.mesh.parent?.parent) continue;
    if (!f.mesh.geometry.boundingSphere) f.mesh.geometry.computeBoundingSphere();
    ball.copy(f.mesh.geometry.boundingSphere!).applyMatrix4(f.mesh.matrixWorld);
    const away = ball.center.distanceTo(camera) - ball.radius;
    const range = f.mesh.geometry.drawRange;
    const now = range.count === f.large;
    // A little slack, so nothing flickers right at the edge
    const far = away > FAR + (now ? -4 : 4);
    if (far !== now) f.mesh.geometry.setDrawRange(0, far ? f.large : Infinity);
  }
}

/** Forgets the shapes in a scene that is thrown away. */
export function letGo(root: THREE.Object3D) {
  const gone = new Set<THREE.Object3D>();
  root.traverse((o) => gone.add(o));
  for (let i = fine.length - 1; i >= 0; i--) if (gone.has(fine[i]!.mesh)) fine.splice(i, 1);
}

/** Collects simple shapes, then merges them so each building costs two draw calls. */
export class Massing {
  private body: THREE.BufferGeometry[] = [];
  private glass: THREE.BufferGeometry[] = [];
  height = 0;
  /** Colour for roofs that are not given one. */
  roofing: Shade = 0.62;
  private frame = new THREE.Matrix4();
  private made: Surface | null = null;
  private dice = 7;

  constructor(private finish?: Finish) {}

  /** The same "random" numbers every time, so nothing moves between visits. */
  random() {
    this.dice = (this.dice * 16807) % 2147483647;
    return this.dice / 2147483647;
  }

  /** What the next shapes are made of. With nothing given, their colour decides again. */
  of(surface: Surface | null = null) {
    this.made = surface;
    return this;
  }

  /** Builds something around a point of its own, turned by an angle in degrees. */
  at(x: number, y: number, z: number, turn: number, build: (m: Massing) => void) {
    const before = this.frame.clone();
    this.frame.multiply(new THREE.Matrix4().makeRotationY(THREE.MathUtils.degToRad(turn)).setPosition(x, y, z));
    build(this);
    this.frame.copy(before);
    return this;
  }

  private add(shape: THREE.BufferGeometry, x: number, y: number, z: number, shade: Shade, glass = false) {
    const geometry = shape.index ? shape.toNonIndexed() : shape;
    geometry.deleteAttribute('uv');
    geometry.translate(x, y, z);
    if (this.finish && !glass) this.describe(geometry, shade);
    geometry.applyMatrix4(this.frame);
    const count = geometry.attributes.position!.count;
    if (!geometry.attributes.color) this.paint(geometry, count, shade);
    (glass ? this.glass : this.body).push(geometry);
    geometry.computeBoundingBox();
    this.height = Math.max(this.height, geometry.boundingBox!.max.y);
    return this;
  }

  /** Notes what a shape is made of, and which way its grain runs. */
  private describe(geometry: THREE.BufferGeometry, shade: Shade) {
    geometry.computeBoundingBox();
    const size = geometry.boundingBox!.getSize(new THREE.Vector3());
    const along = size.x >= size.y && size.x >= size.z ? 0 : size.y >= size.z ? 1 : 2;
    const kind = SURFACES.indexOf(this.made ?? this.finish!.colours[shade] ?? 'paint');
    const seed = Math.floor(this.random() * 90);
    const count = geometry.attributes.position!.count;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < values.length; i += 3) {
      values[i] = kind;
      values[i + 1] = along;
      values[i + 2] = seed;
    }
    geometry.setAttribute('surface', new THREE.BufferAttribute(values, 3));
  }

  private paint(geometry: THREE.BufferGeometry, count: number, shade: Shade) {
    const { r, g, b } = typeof shade === 'number' ? new THREE.Color().setRGB(shade, shade, shade, THREE.LinearSRGBColorSpace) : new THREE.Color(shade);
    const colours = new Float32Array(count * 3);
    for (let i = 0; i < colours.length; i += 3) {
      colours[i] = r;
      colours[i + 1] = g;
      colours[i + 2] = b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  }

  private block(w: number, h: number, d: number) {
    const thin = Math.min(w, h, d);
    const edge = Math.min(this.finish?.bevel ?? 0, thin * 0.3);
    // Walls and slivers keep their plain edges
    return edge < 0.012 || (LIGHT && thin < 1) || thin < (this.finish?.plain ?? 0) || (Math.max(w, h, d) > 4.3 && thin < 0.2) ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 1, edge);
  }

  /** Adds any custom sculpted Three.js BufferGeometry into the massing with full material & transform support. */
  mesh(geometry: THREE.BufferGeometry, x: number, y: number, z: number, shade: Shade, glass = false) {
    return this.add(geometry, x, y, z, shade, glass);
  }

  /** Builds a smooth lofted 3D surface through ordered cross-section rings (each ring having the same vertex count). */
  loft(rings: readonly (readonly Point[])[], shade: Shade, capStart = true, capEnd = true, glass = false) {
    const n = rings[0]!.length;
    const positions: number[] = [];
    const pushTri = (a: Point, b: Point, c: Point) => {
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    };
    for (let r = 0; r < rings.length - 1; r++) {
      const a = rings[r]!;
      const b = rings[r + 1]!;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        pushTri(a[i]!, b[i]!, b[j]!);
        pushTri(a[i]!, b[j]!, a[j]!);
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
        if (flip) pushTri(c, ring[j]!, ring[i]!);
        else pushTri(c, ring[i]!, ring[j]!);
      }
    };
    if (capStart) cap(rings[0]!, true);
    if (capEnd) cap(rings[rings.length - 1]!, false);
    const raw = new THREE.BufferGeometry();
    raw.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const smooth = mergeVertices(raw, 1e-4);
    smooth.computeVertexNormals();
    raw.dispose();
    return this.add(smooth, 0, 0, 0, shade, glass);
  }

  /** x and z are the centre, y is the bottom. */
  /** Builds something larger or smaller than it is drawn. */
  scaled(size: number, build: (m: Massing) => void) {
    const before = this.frame.clone();
    this.frame.scale(new THREE.Vector3(size, size, size));
    build(this);
    this.frame.copy(before);
    return this;
  }

  box(w: number, h: number, d: number, x = 0, y = 0, z = 0, shade: Shade = 0.8) {
    return this.add(this.block(w, h, d), x, y + h / 2, z, shade);
  }

  /** A box centred on x, y, z and tipped towards the front by an angle in radians. */
  tilted(w: number, h: number, d: number, x: number, y: number, z: number, angle: number, shade: Shade) {
    return this.add(this.block(w, h, d).rotateX(angle), x, y, z, shade);
  }

  cylinder(top: number, bottom: number, h: number, x = 0, y = 0, z = 0, shade: Shade = 0.8, sides = 24) {
    return this.add(new THREE.CylinderGeometry(top, bottom, h, sides), x, y + h / 2, z, shade);
  }

  dome(r: number, x = 0, y = 0, z = 0, shade: Shade = 0.8) {
    return this.add(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), x, y, z, shade);
  }

  ball(r: number, x = 0, y = 0, z = 0, shade: Shade = 0.8) {
    return this.add(new THREE.SphereGeometry(r, 14, 10), x, y, z, shade);
  }

  /** A rounder ball, for things seen from close by. */
  globe(r: number, x: number, y: number, z: number, shade: Shade) {
    return this.add(new THREE.SphereGeometry(r, 24, 18), x, y, z, shade);
  }

  /** A pitched roof whose ridge runs left to right. */
  roof(w: number, h: number, d: number, x = 0, y = 0, z = 0, shade: Shade = this.roofing) {
    const r = new THREE.CylinderGeometry(1, 1, 1, 3, 1);
    r.rotateZ(Math.PI / 2).rotateX(-Math.PI / 2);
    r.computeBoundingBox();
    const size = r.boundingBox!.getSize(new THREE.Vector3());
    r.translate(0, -r.boundingBox!.min.y, 0).scale(w / size.x, h / size.y, d / size.z);
    // Splitting the faces first keeps the ridge sharp.
    const flat = r.toNonIndexed();
    flat.computeVertexNormals();
    return this.add(flat, x, y, z, shade);
  }

  /** An upholstered block with round edges. x and z are the centre, y is the bottom. */
  soft(w: number, h: number, d: number, x: number, y: number, z: number, shade: Shade, round = 0.45) {
    return this.add(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * round), x, y + h / 2, z, shade);
  }

  /** A stuffed cushion, centred on its spot and tipped back by an angle in radians. */
  pillow(w: number, h: number, d: number, x: number, y: number, z: number, shade: Shade, angle = 0, square = 0.5) {
    const g = new THREE.SphereGeometry(1, 20, 14);
    g.deleteAttribute('uv');
    g.deleteAttribute('normal');
    const p = g.attributes.position!;
    const push = (v: number, power: number) => Math.sign(v) * Math.abs(v) ** power;
    // The thinnest side bulges, and the other two are nearly square
    const thin = h <= d && h <= w ? 1 : d <= w ? 2 : 0;
    for (let i = 0; i < p.count; i++) {
      const v = [p.getX(i), p.getY(i), p.getZ(i)].map((n, axis) => push(n, axis === thin ? 0.9 : square)) as [number, number, number];
      p.setXYZ(i, (v[0] * w) / 2, (v[1] * h) / 2, (v[2] * d) / 2);
    }
    const smooth = mergeVertices(g, 1e-4);
    smooth.computeVertexNormals();
    return this.add(smooth.rotateX(angle), x, y, z, shade);
  }

  /** A turned shape, such as a cup or a pot. The points give its radius at each height. */
  turned(profile: readonly (readonly [radius: number, y: number])[], x: number, y: number, z: number, shade: Shade, sides = 22) {
    return this.add(new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), sides), x, y, z, shade);
  }

  /** A straight round bar between two points. */
  rod(from: Point, to: Point, r: number, shade: Shade, end = r, sides = 10) {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const g = new THREE.CylinderGeometry(end, r, a.distanceTo(b), sides);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
    const c = a.add(b).multiplyScalar(0.5);
    return this.add(g, c.x, c.y, c.z, shade);
  }

  /** A bent round bar, such as a handle or a cable. */
  tube(points: readonly Point[], r: number, shade: Shade, steps = points.length * 5) {
    return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), steps, r, 7), 0, 0, 0, shade);
  }

  /** Cloth hanging in folds. x and z are the middle, y is the top. */
  hanging(w: number, h: number, x: number, y: number, z: number, shade: Shade, folds = 4, depth = 0.05) {
    const g = new THREE.PlaneGeometry(w, h, Math.max(10, folds * 8), 8);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const [u, v] = [p.getX(i) / w + 0.5, 0.5 - p.getY(i) / h];
      p.setXYZ(i, p.getX(i) * (1 - 0.06 * Math.sin(v * Math.PI)), p.getY(i) + 0.015 * Math.sin(u * 9) * v, Math.sin(u * folds * Math.PI * 2 + v * 0.7) * depth * (0.55 + 0.45 * v) + Math.sin(u * 5 + v * 4) * depth * 0.4 * v);
    }
    g.computeVertexNormals();
    return this.add(twoSided(g), x, y - h / 2, z, shade);
  }

  /** A cloth lying over something w by d, hanging over the edges by `drop`. y is the top it lies on. */
  draped(w: number, d: number, drop: number, x: number, y: number, z: number, shade: Shade, creases = 0.03, back = true) {
    const [nx, nz] = [30, 30];
    const long = d + drop * (back ? 2 : 1);
    const g = new THREE.PlaneGeometry(1, 1, nx, nz).rotateX(-Math.PI / 2);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * (w + drop * 2);
      const v = p.getZ(i) * long + (back ? 0 : drop / 2);
      const over = [Math.max(0, Math.abs(u) - w / 2), Math.max(0, v > 0 ? v - d / 2 : back ? -v - d / 2 : 0)] as const;
      const down = Math.max(...over);
      const wave = Math.sin(u * 2.1 + v * 1.3) * 0.5 + Math.sin(u * 4.7 - v * 3.1 + 1) * 0.3 + Math.sin(v * 6.3 + u * 1.7) * 0.2;
      const flare = down > 0 ? 0.03 + Math.min(1, down * 3) * 0.035 * (1 + Math.sin((over[0] > over[1] ? v : u) * 9)) : 0;
      p.setXYZ(i, THREE.MathUtils.clamp(u, -w / 2, w / 2) + (over[0] ? Math.sign(u) * flare : 0), 0.015 + (down ? -down : creases * (0.6 + wave)), THREE.MathUtils.clamp(v, -d / 2, d / 2) + (over[1] ? Math.sign(v) * flare : 0));
    }
    g.computeVertexNormals();
    return this.add(twoSided(g), x, y, z, shade);
  }

  /** A band of cloth of width w that follows a line of points from the side, given as z and y. */
  sling(line: readonly (readonly [z: number, y: number])[], w: number, x: number, shade: Shade) {
    const curve = new THREE.CatmullRomCurve3(line.map(([z, y]) => new THREE.Vector3(0, y, z)));
    const steps = 24;
    const g = new THREE.PlaneGeometry(1, 1, 1, steps);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const on = curve.getPoint(0.5 - p.getY(i));
      p.setXYZ(i, p.getX(i) * w, on.y, on.z);
    }
    g.computeVertexNormals();
    return this.add(twoSided(g), x, 0, 0, shade);
  }

  /** A flat board of any outline, standing along the side of something. The outline runs from the back to the front. */
  board(outline: readonly (readonly [z: number, y: number])[], thick: number, x: number, shade: Shade) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(outline.map(([z, y]) => new THREE.Vector2(z, y))), { depth: thick, bevelEnabled: false });
    return this.add(g.rotateY(-Math.PI / 2), x + thick / 2, 0, 0, shade);
  }

  /** A clump of leaves. `flowers` adds petals of another colour among them. */
  bush(r: number, x: number, y: number, z: number, shade: Shade, leaves = 110, flowers?: string, flat = 1, detail = 2) {
    const before = this.made;
    this.made = 'leaf';
    const tone = typeof shade === 'number' ? new THREE.Color().setRGB(shade, shade, shade, THREE.LinearSRGBColorSpace) : new THREE.Color(shade);
    const bloom = flowers ? new THREE.Color(flowers) : tone;
    const core = new THREE.IcosahedronGeometry(r * 0.78, detail);
    const p = core.attributes.position!;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      v.multiplyScalar(1 + 0.16 * Math.sin((v.x / r) * 5 + x * 3) * Math.cos((v.z / r) * 4 + z) + 0.08 * Math.sin((v.y / r) * 7));
      p.setXYZ(i, v.x, v.y * flat, v.z);
    }
    core.computeVertexNormals();
    this.add(core, x, y, z, `#${tone.clone().multiplyScalar(0.62).getHexString()}`);

    const positions: number[] = [];
    const normals: number[] = [];
    const colours: number[] = [];
    const [out, side, tip, colour] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Color()];
    for (let i = 0; i < leaves; i++) {
      // Evenly spread around a ball, then nudged
      const up = 1 - (2 * (i + 0.5)) / leaves;
      const turn = i * 2.39996 + this.random() * 0.5;
      const ring = Math.sqrt(1 - up * up);
      out.set(Math.cos(turn) * ring, up, Math.sin(turn) * ring);
      const petal = !!flowers && this.random() < 0.55;
      // More leaves means smaller ones
      const size = r * (petal ? 2 : 3) * Math.max(0.055, Math.min(0.12, 1 / Math.sqrt(leaves))) * (0.7 + this.random() * 0.6);
      tip.set(this.random() - 0.5, this.random() * 0.7 - 0.45, this.random() - 0.5).multiplyScalar(1.5).add(out).normalize();
      side.crossVectors(tip, out).normalize().multiplyScalar(size * (petal ? 0.55 : 0.34));
      if (side.lengthSq() < 1e-8) side.set(size * 0.3, 0, 0);
      const base = out.clone().multiplyScalar(r * (0.72 + this.random() * 0.2));
      const end = base.clone().addScaledVector(tip, size * 1.5);
      const mid = base.clone().addScaledVector(tip, size * 0.65).addScaledVector(out, size * 0.12);
      const [a, b] = [mid.clone().add(side), mid.clone().sub(side)];
      colour.copy(petal ? bloom : tone).multiplyScalar(0.78 + this.random() * 0.5);
      for (const corner of [base, a, end, base, end, b, base, end, a, base, b, end]) {
        positions.push(corner.x, corner.y * flat, corner.z);
        normals.push(out.x, out.y * 0.8 + 0.25, out.z);
        colours.push(colour.r, colour.g, colour.b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
    this.add(g, x, y, z, shade);
    this.made = before;
    return this;
  }

  /** Long leaves that rise from one point and bend over. */
  fronds(count: number, length: number, width: number, x: number, y: number, z: number, shade: Shade, stand = 1) {
    for (let i = 0; i < count; i++) {
      const turn = i * 2.39996;
      const reach = 0.35 + 0.65 * ((i * 0.618) % 1);
      const size = length * (0.75 + this.random() * 0.35);
      const steps = 7;
      const g = new THREE.PlaneGeometry(1, 1, 2, steps);
      const p = g.attributes.position!;
      for (let n = 0; n < p.count; n++) {
        const t = p.getY(n) + 0.5;
        const wide = Math.sin(Math.min(1, t * 0.92 + 0.08) * Math.PI) ** 0.7 * width;
        const fold = Math.abs(p.getX(n)) * wide * 0.5;
        p.setXYZ(n, p.getX(n) * wide, size * stand * (t * 1.15 - t * t * reach * 0.95) + fold, size * reach * t * 0.95);
      }
      g.computeVertexNormals();
      this.add(twoSided(g).rotateY(turn), x, y, z, shade);
    }
    return this;
  }

  /** Where shapes stand on the floor, for the soft shadows under them. */
  footprints() {
    return this.body.map((g) => g.boundingBox!).filter((b) => b.min.y < 0.32 && b.max.y - b.min.y > 0.12 && b.max.x - b.min.x < 6 && b.max.z - b.min.z < 6);
  }

  /** One palm leaf, tilted down and turned to face outwards. */
  leaf(angle: number, y: number, shade: Shade = 0.66) {
    const g = new THREE.BoxGeometry(0.42, 0.07, 1.7).translate(0, 0, 0.8).rotateX(0.42).rotateY(angle);
    return this.add(g, 0, y, 0, shade);
  }

  /** Windows stand slightly proud of the wall, and light up at night. */
  window(w: number, h: number, x: number, y: number, z: number, side: 'front' | 'side' = 'front') {
    const g = side === 'front' ? new THREE.BoxGeometry(w, h, 0.12) : new THREE.BoxGeometry(0.12, h, w);
    return this.add(g, x, y + h / 2, z, 1, true);
  }

  windows(columns: number, rows: number, width: number, z: number, y = 1, x = 0, gap = 2.2) {
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < columns; c++) {
        const step = width / columns;
        this.window(step * 0.55, 1.1, x - width / 2 + step * (c + 0.5), y + r * gap, z);
      }
    return this;
  }

  build(bodyMaterial: THREE.Material, glassMaterial: THREE.Material) {
    const group = new THREE.Group();
    // Small parts go last, so they can be left out from far away, where they are less than a dot
    const size = new THREE.Vector3();
    const small = new Set(this.body.filter((g) => g.boundingBox!.getSize(size).length() < SMALL));
    this.body = [...this.body.filter((g) => !small.has(g)), ...small];
    const large = this.body.reduce((n, g) => n + (small.has(g) ? 0 : g.attributes.position!.count), 0);
    for (const [parts, material] of [[this.body, bodyMaterial], [this.glass, glassMaterial]] as const) {
      if (!parts.length) continue;
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
      later(function* () {
        // The shape is filled in place, because a copy of this mesh may already share it
        const made = yield* sharing(yield* merged(parts));
        for (const [name, points] of Object.entries(made.attributes)) mesh.geometry.setAttribute(name, points);
        mesh.geometry.setIndex(made.index);
        mesh.geometry.boundingBox = null;
        mesh.geometry.boundingSphere = null;
        parts.forEach((g) => g.dispose());
      });
      mesh.castShadow = material === bodyMaterial;
      mesh.receiveShadow = true;
      if (parts === this.body && small.size > 20) fine.push({ mesh, large });
      group.add(mesh);
    }
    return group;
  }
}
