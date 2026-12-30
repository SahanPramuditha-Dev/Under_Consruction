import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIGHT, type Massing, type Point } from './massing';

/*
 * The shape of the dream car, in metres, with its nose towards +z. A few curves along its length describe the body.
 * Everything that lies on it, such as windows, lamps, stripes and the lines round the doors, asks the body where its surface is,
 * so it follows every bend. It carries no badges.
 */
export const AXLE = 1.36;
export const WHEEL = 0.365;
export const TRACK = 0.865;
const ARCH = 0.425;
export const SILVER = '#6f757c';
export const BLUE = '#06154f';
const [BLACK, CARBON, STEEL, CHROME] = ['#040506', '#0b0c0e', '#565b61', '#6d7278'];

const { lerp: mix, clamp, smoothstep } = THREE.MathUtils;
type Line = (at: number) => number;

/** A smooth line through points that never swings beyond them. */
function line(points: readonly (readonly [at: number, value: number])[]): Line {
  const n = points.length;
  const slope = points.slice(1).map((p, i) => (p[1] - points[i]![1]) / (p[0] - points[i]![0]));
  const lean = points.map((_, i) => {
    const [a, b] = [slope[i - 1], slope[i]];
    if (a === undefined || b === undefined) return (a ?? b)!;
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (at) => {
    let i = 0;
    while (i < n - 2 && at > points[i + 1]![0]) i++;
    const [[x0, y0], [x1, y1]] = [points[i]!, points[i + 1]!];
    const w = x1 - x0;
    const t = clamp((at - x0) / w, 0, 1);
    const [t2, t3] = [t * t, t * t * t];
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * w * lean[i]! + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * w * lean[i + 1]!;
  };
}

const [TAIL, NOSE] = [-2.42, 2.4];
const wide = line([[TAIL, 0.82], [-2.37, 0.89], [-2.25, 0.93], [-1.9, 0.97], [-1.36, 1.005], [-0.7, 0.93], [0.1, 0.905], [0.75, 0.925], [1.36, 0.995], [1.85, 0.965], [2.15, 0.93], [2.3, 0.885], [2.37, 0.83], [NOSE, 0.76]]);
/** The top edge of the side: it dips at the door and rises to a hip over the rear wheel. */
const shoulder = line([[TAIL, 0.93], [-2.37, 0.985], [-2.2, 1.02], [-1.8, 1.045], [-1.36, 1.05], [-0.75, 0.975], [0.1, 0.945], [0.75, 0.95], [1.36, 0.968], [1.85, 0.935], [2.15, 0.9], [2.3, 0.868], [2.37, 0.838], [NOSE, 0.8]]);
const deck = line([[TAIL, 0.96], [-2.37, 1.02], [-2.2, 1.055], [-1.8, 1.075], [-1.4, 1.075], [0.6, 1.005], [1.3, 0.995], [1.85, 0.96], [2.15, 0.922], [2.3, 0.888], [2.37, 0.855], [NOSE, 0.815]]);
const under = line([[TAIL, 0.42], [-2.37, 0.33], [-2.25, 0.25], [-1.9, 0.19], [-0.9, 0.15], [1.9, 0.14], [2.25, 0.145], [2.36, 0.17], [NOSE, 0.21]]);
/** How deep the flank is pressed in under the line that runs from the front wheel to the scoop. */
const press = (z: number) => 0.03 * smoothstep(z, -1.0, -0.6) * (1 - smoothstep(z, 0.55, 0.95));
/** The nose and the tail are bowed when seen from above. */
const bow = (x: number, z: number) => (z > 1.5 ? -0.13 * smoothstep(z, 1.5, 2.3) * x * x : z < -1.7 ? 0.085 * smoothstep(-z, 1.7, 2.35) * x * x : 0);

type Half = [x: number, y: number][];
/** One half of a slice through the body, from under the middle, round the side, to the middle of the top. */
function slice(z: number): Half {
  const [w, s, d, l] = [wide(z), shoulder(z), deck(z), under(z)];
  const off = Math.min(Math.abs(z - AXLE), Math.abs(z + AXLE));
  const arch = off < ARCH ? WHEEL + Math.sqrt(ARCH * ARCH - off * off) : 0;
  const lip = arch ? 0.012 : 0;
  const p = press(z);
  const crease = l + (s - l) * 0.64;
  // The hood has a raised middle
  const dome = 0.022 * smoothstep(z, 0.6, 1.0) * (1 - smoothstep(z, 1.9, 2.3));
  const half: Half = [
    [0, l], [w * 0.62, l], [w - 0.09, l + 0.012], [w - 0.035 + lip, l + 0.07], [w - 0.02 - p * 0.6 + lip, l + (crease - l) * 0.45], [w - 0.008 - p, crease - 0.05], [w, crease],
    [w - 0.003, mix(crease, s, 0.45)], [w - 0.022, s - 0.06], [w - 0.075, s - 0.006], [w - 0.17, mix(s, d, 0.35) + 0.004], [w * 0.52, d - 0.008], [w * 0.4, d + dome], [0, d + dome + 0.01],
  ];
  if (arch) half.forEach((q, i) => i > 0 && i < 9 && (q[1] = Math.max(q[1], arch + i * 0.0015)));
  if (LIGHT) return half;
  // Cuts every corner once, which rounds them
  const soft: Half = [half[0]!];
  for (let i = 0; i < half.length - 1; i++) {
    const [a, b] = [half[i]!, half[i + 1]!];
    if (i > 0) soft.push([mix(a[0], b[0], 0.22), mix(a[1], b[1], 0.22)]);
    if (i < half.length - 2) soft.push([mix(a[0], b[0], 0.78), mix(a[1], b[1], 0.78)]);
  }
  return [...soft, half.at(-1)!];
}
const kept = new Map<number, Half>();
function near(z: number) {
  const key = Math.round(clamp(z, TAIL, NOSE) * 500);
  let half = kept.get(key);
  if (!half) kept.set(key, (half = slice(key / 500)));
  return half;
}

/** How high the body is above a spot. */
function top(x: number, z: number) {
  const half = near(z);
  for (let i = half.length - 1; i > 0; i--) {
    const [a, b] = [half[i]!, half[i - 1]!];
    if (Math.abs(x) <= b[0]) return mix(a[1], b[1], b[0] === a[0] ? 0 : (Math.abs(x) - a[0]) / (b[0] - a[0]));
  }
  return shoulder(z);
}
/** How far out the side is at a height. */
function side(y: number, z: number) {
  const half = near(z);
  for (let i = 2; i < half.length; i++) {
    const [a, b] = [half[i - 1]!, half[i]!];
    if (y <= b[1] && b[1] > a[1]) return mix(a[0], b[0], clamp((y - a[1]) / (b[1] - a[1]), 0, 1));
  }
  return half.at(-1)![0];
}
const within = (x: number, y: number, z: number) => y >= near(z)[0]![1] && y <= top(x, z) && Math.abs(x) <= side(y, z) + 1e-4;
/** Where the nose or the tail begins, seen from in front or from behind. */
function end(x: number, y: number, front: boolean) {
  let [inner, outer] = front ? [1.9, NOSE] : [-2.0, TAIL];
  if (!within(x, y, outer)) {
    for (let i = 0; i < 11; i++) {
      const z = (inner + outer) / 2;
      if (within(x, y, z)) inner = z;
      else outer = z;
    }
  } else inner = outer;
  return inner + bow(x, inner);
}

/** A skin over slices of the body or the cabin. */
function skin(stops: number[], of: (z: number) => Half, bent: boolean, crease: number) {
  const rings = stops.map((z) => {
    const half = of(z);
    const at = ([x, y]: [number, number], s: number): Point => [x * s, y, z + (bent ? bow(x, z) : 0)];
    return [...half.map((q) => at(q, 1)), ...half.slice(1, -1).reverse().map((q) => at(q, -1))];
  });
  const n = rings[0]!.length;
  const spots: number[] = [];
  const tri = (...p: Point[]) => p.forEach((q) => spots.push(...q));
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) {
    const [a, b, j] = [rings[r]!, rings[r + 1]!, (i + 1) % n];
    tri(a[i]!, a[j]!, b[j]!);
    tri(a[i]!, b[j]!, b[i]!);
  }
  // The ends are closed in strips from one side to the other
  for (const [ring, back] of [[rings[0]!, true], [rings.at(-1)!, false]] as const) for (let i = 0; i < n / 2 - 0.5; i++) {
    const [a, b, c, d] = [ring[i]!, ring[(i + 1) % n]!, ring[(n - i) % n]!, ring[(n - i - 1) % n]!];
    if (back) (tri(a, c, b), tri(b, c, d));
    else (tri(a, b, c), tri(b, d, c));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  g.computeVertexNormals();
  return toCreasedNormals(g, crease);
}

function hull() {
  const stops = new Set([TAIL, -2.4, -2.37, -2.32, -2.25, -2.12, -1.96, 1.94, 2.06, 2.16, 2.24, 2.3, 2.34, 2.37, 2.387, NOSE]);
  for (let z = -0.85; z < 0.9; z += 0.14) stops.add(Number(z.toFixed(3)));
  const round = LIGHT ? [0, 0.16, 0.29, 0.38, 0.415] : [0, 0.08, 0.16, 0.23, 0.29, 0.34, 0.38, 0.405, 0.418];
  for (const axle of [-AXLE, AXLE]) for (const d of [...round, ARCH - 0.0005, ARCH + 0.002]) stops.add(axle + d).add(axle - d);
  return skin([...stops].sort((a, b) => a - b), slice, true, 0.5);
}

/* ---------- the cabin ---------- */

const [BACK, FRONT] = [-1.86, 0.64];
const roof = line([[BACK, 1.06], [-1.45, 1.185], [-1.0, 1.3], [-0.6, 1.362], [-0.3, 1.377], [-0.06, 1.355], [0.2, 1.255], [0.45, 1.115], [FRONT, 1.0]]);
const base = line([[BACK, 0.62], [-1.3, 0.75], [-0.6, 0.8], [0.2, 0.795], [FRONT, 0.755]]);
const belt = (z: number) => mix(shoulder(z), deck(z), 0.3) - 0.01;
/** The sides of the cabin lean in. */
function wall(y: number, z: number) {
  const up = Math.max(0, y - belt(z));
  return base(z) - 0.5 * up - 0.35 * up * up;
}
function cabinSlice(z: number): Half {
  const [r, b] = [roof(z), belt(z)];
  const h = Math.max(0.004, r - b);
  const half: Half = [[0, b - 0.05], [base(z), b - 0.05]];
  for (const t of [0, 0.35, 0.65, 0.84]) half.push([wall(b + h * t, z), b + h * t]);
  const edge = wall(b + h * 0.84, z);
  half.push([edge - 0.035, b + h * 0.93], [edge - 0.1, r - 0.016], [edge * 0.5, r - 0.004], [0, r]);
  return half;
}
/** How high the cabin is above a spot, and how far it reaches to the side up there. */
function lid(x: number, z: number) {
  const half = cabinSlice(z);
  for (let i = half.length - 1; i > 1; i--) {
    const [a, b] = [half[i]!, half[i - 1]!];
    if (Math.abs(x) <= b[0]) return mix(a[1], b[1], (Math.abs(x) - a[0]) / (b[0] - a[0]));
  }
  return belt(z);
}
const lidEdge = (z: number) => wall(belt(z) + (roof(z) - belt(z)) * 0.84, z);

/* ---------- things that lie on the body ---------- */

/** On phones the body has fewer slices, so what lies on it stands a little higher. */
const SPARE = LIGHT ? 0.007 : 0;
type Place = (a: number, b: number, out: number) => Point;
const onTop: Place = (x, z, out) => [x, top(x, z) + out + SPARE, z + bow(x, z)];
const onLid: Place = (x, z, out) => [x, lid(x, z) + out + SPARE, z];
const onSide = (s: number): Place => (z, y, out) => [s * (side(y, z) + out + SPARE), y, z];
const onWall = (s: number): Place => (z, y, out) => [s * (wall(y, z) + out), y, z];
const onNose: Place = (x, y, out) => [x, y, end(x, y, true) + out];
const onTail: Place = (x, y, out) => [x, y, end(x, y, false) - out];

/** A sheet over the body: `at` gives a spot for each share across and along, in the measures of the place it lies on. */
function sheet(on: Place, nu: number, nv: number, at: (u: number, v: number) => readonly [number, number], out = 0.004) {
  const spots: Point[][] = Array.from({ length: nv + 1 }, (_, j) => Array.from({ length: nu + 1 }, (_, i) => on(...at(i / nu, j / nv), out)));
  // Which way is out decides the order of the corners
  const probe = [...at(0.5, 0.5)] as [number, number];
  const outward = new THREE.Vector3(...on(...probe, out + 0.1)).sub(new THREE.Vector3(...on(...probe, out)));
  const flat: number[] = [];
  const index: number[] = [];
  spots.forEach((row) => row.forEach((p) => flat.push(...p)));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const [a, b, c, d] = [j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1];
    index.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  const mid = (Math.floor(nv / 2) * (nu + 1) + Math.floor(nu / 2)) * 3;
  if (outward.dot(new THREE.Vector3().fromArray(g.getAttribute('normal').array, mid)) < 0) {
    for (let i = 0; i < index.length; i += 3) [index[i + 1], index[i + 2]] = [index[i + 2]!, index[i + 1]!];
    g.setIndex(index);
    g.computeVertexNormals();
  }
  return g;
}
/** A panel between two edges, each with a left and a right end. */
const panel = (on: Place, low: readonly [number, number, number], high: readonly [number, number, number], nu = 8, nv = 3, out = 0.004) =>
  sheet(on, nu, nv, (u, v) => [mix(mix(low[0], low[1], u), mix(high[0], high[1], u), v), mix(low[2], high[2], v)], out);
/** A thin line drawn on the body through some points. */
function stroke(on: Place, points: readonly (readonly [number, number])[], width: number, out = 0.003, rounded = false) {
  const path = new THREE.CatmullRomCurve3(points.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, 'catmullrom', rounded ? 0.5 : 0);
  const n = (points.length - 1) * (LIGHT ? 4 : 7);
  const [p, d] = [new THREE.Vector3(), new THREE.Vector3()];
  return sheet(on, 1, n, (u, v) => {
    path.getPoint(v, p);
    path.getTangent(v, d);
    return [p.x - d.y * width * (u - 0.5), p.y + d.x * width * (u - 0.5)];
  }, out);
}

const NONE = [0, 0, 0] as const;
const SEAM = '#24272b';

/** A scoop on the hood, as slices from its mouth to where it sinks into the hood. */
function scoop(s: number): Point[][] {
  const across = LIGHT ? 6 : 12;
  return Array.from({ length: LIGHT ? 6 : 10 }, (_, j) => {
    const v = j / (LIGHT ? 5 : 9);
    return Array.from({ length: across + 1 }, (_, i) => {
      const t = (i / across) * 2 - 1;
      const x = s * 0.47 - t * mix(0.135, 0.085, v);
      const z = 1.6 - 0.05 * t * t - v * 0.78;
      return [x, top(x, z) - 0.006 + 0.075 * (1 - t ** 4) * (1 - smoothstep(v, 0.05, 1)), z + bow(x, z)] as Point;
    });
  });
}
/** The lip on the trunk, which follows the tail. */
function lip(from: number, to: number, n: number, out = 0): Point[][] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = mix(from, to, i / n);
    const [y, z] = [top(Math.min(0.8, Math.abs(x)), -2.24) + out, -2.27 + bow(x, -2.27) - out];
    const up = 0.05 * (1 - Math.abs(x / 0.84) ** 4) + 0.012;
    return [[x, y - 0.02, z + 0.16], [x, y + up * 0.55, z + 0.02], [x, y + up, z - 0.13], [x, y + up - 0.018, z - 0.14], [x, y - 0.03, z - 0.06]];
  });
}

/** What is painted: the body, the frame of the cabin, stripes and scoops. */
export function painted(m: Massing) {
  m.mesh(hull(), ...NONE, SILVER).mesh(skin(Array.from({ length: LIGHT ? 12 : 22 }, (_, i) => mix(BACK, FRONT, i / (LIGHT ? 11 : 21))), cabinSlice, false, 0.6), ...NONE, SILVER);
  const fine = LIGHT ? 0.5 : 1;
  for (const s of [-1, 1]) {
    // Two blue stripes from the splitter to the tail
    const band = (on: Place, from: number, to: number, out: number) => sheet(on, 2, Math.ceil(Math.abs(to - from) * 12 * fine) + 1, (u, v) => [s * (0.045 + 0.225 * u), mix(from, to, v)], out);
    m.mesh(band(onTop, 0.62, 2.398, 0.004), ...NONE, BLUE).mesh(band(onNose, 0.785, 0.84, 0.005), ...NONE, BLUE).mesh(band(onLid, -0.72, -0.05, 0.004), ...NONE, BLUE).mesh(band(onTop, -2.13, -1.84, 0.004), ...NONE, BLUE);
    m.mesh(band(onNose, 0.505, 0.585, 0.005), ...NONE, BLUE).mesh(band(onTail, 0.455, 0.93, 0.005), ...NONE, BLUE);
    // The scoops on the hood open forwards and sink into it at the back
    m.loft(scoop(s), SILVER);
    // The mirror is a thin stalk with a camera
    m.rod([s * 0.79, 0.985, 0.42], [s * 1.0, 1.055, 0.38], 0.011, BLACK, 0.011, 6).soft(0.075, 0.045, 0.13, s * 1.03, 1.035, 0.37, SILVER, 0.48);
    // A blade that leads air into the scoop before the rear wheel
    m.mesh(stroke(onSide(s), [[-0.62, 0.47], [-0.6, 0.62], [-0.5, 0.8]], 0.035, 0.022, true), ...NONE, SILVER);
  }
  m.loft(lip(-0.84, 0.84, LIGHT ? 8 : 14), SILVER).loft(lip(-0.27, -0.045, 1, 0.003), BLUE).loft(lip(0.045, 0.27, 1, 0.003), BLUE);
}

/** Dark and metal parts. */
export function trim(m: Massing) {
  for (const s of [-1, 1]) {
    const flank = onSide(s);
    // Door, hood and trunk lines, the handle and the cap of the tank
    m.mesh(stroke(flank, [[0.5, 0.93], [0.56, 0.75], [0.56, 0.42], [0.48, 0.24]], 0.009), ...NONE, SEAM).mesh(stroke(flank, [[-0.5, 0.95], [-0.525, 0.72], [-0.5, 0.42], [-0.42, 0.24]], 0.009), ...NONE, SEAM).mesh(stroke(flank, [[0.48, 0.24], [-0.42, 0.24]], 0.009), ...NONE, SEAM);
    m.mesh(stroke(onTop, [[s * 0.735, 0.66], [s * 0.76, 1.3], [s * 0.72, 2.1], [s * 0.66, 2.27]], 0.009, 0.003, true), ...NONE, SEAM).mesh(stroke(onTop, [[s * 0.66, -1.84], [s * 0.76, -2.05], [s * 0.78, -2.3]], 0.009), ...NONE, SEAM);
    m.mesh(stroke(flank, [[-0.46, 0.835], [-0.29, 0.84]], 0.03, 0.012), ...NONE, STEEL).mesh(stroke(flank, [[2.02, 0.64], [1.9, 0.64]], 0.035, 0.004), ...NONE, '#c8791c').mesh(stroke(flank, [[-2.02, 0.7], [-2.14, 0.7]], 0.035, 0.004), ...NONE, '#8e1512');
    // The scoop before the rear wheel and the vent behind the front one
    m.mesh(sheet(flank, 4, 5, (u, v) => [mix(mix(-0.76, -0.63, u), mix(-0.86, -0.55, u), v), mix(0.45, 0.83, v)]), ...NONE, BLACK);
    for (let i = 0; i < 3; i++) m.mesh(stroke(flank, [[0.89 - i * 0.012, 0.56 + i * 0.07], [0.74 - i * 0.012, 0.575 + i * 0.07]], 0.028), ...NONE, BLACK);
    // Slats where the small rear window was
    for (let i = 0; i < 4; i++) m.mesh(stroke(onWall(s), [[-0.86 - i * 0.012, 1.05 + i * 0.05], [-1.2 + i * 0.045, 1.045 + i * 0.045]], 0.026, 0.005), ...NONE, BLACK);
    // A black line round the side window, and the split of its small front pane
    m.mesh(stroke(onWall(s), [[0.52, belt(0.5) + 0.012], [-0.1, belt(-0.1) + 0.012], [-0.69, belt(-0.68) + 0.012]], 0.02, 0.007), ...NONE, BLACK).mesh(stroke(onWall(s), [[0.21, belt(0.21) + 0.02], [0.2, belt(0.2) + (roof(0.2) - belt(0.2)) * 0.7]], 0.014, 0.008), ...NONE, BLACK);
    // Sills and the lining of the wheel openings
    m.mesh(sheet(flank, 14, 1, (u, v) => [mix(-0.92, 0.92, u), mix(0.15, 0.215, v)], 0.022), ...NONE, CARBON).box(0.1, 0.03, 1.84, s * 0.885, 0.135, 0, CARBON);
    for (const z of [-AXLE, AXLE]) m.of().mesh(new THREE.CylinderGeometry(ARCH - 0.004, ARCH - 0.004, 0.46, LIGHT ? 14 : 22, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).scale(-1, 1, 1), s * 0.74, WHEEL, z, BLACK);
    // The walls in front of and behind each wheel are dark too
    for (const axle of [-AXLE, AXLE]) for (const way of [-1, 1]) {
      const z = axle + way * (ARCH + 0.004);
      m.mesh(sheet((t, y, out) => {
        const x = s * mix(0.6, side(y, z) - 0.003, t);
        return [x, y, z + bow(x, z) - way * out];
      }, 3, LIGHT ? 4 : 8, (u, v) => [u, mix(under(z) + 0.02, WHEEL + 0.03, v)], 0.012), ...NONE, BLACK);
    }
    // The mouth of the scoop on the hood
const mouth = scoop(s)[0]!.map(([x, y, z]) => [x, y - 0.007, z + 0.004] as Point).reverse();
    m.loft([mouth, mouth.map(([x, , z]) => [x, top(x, z) - 0.01, z + 0.012] as Point)], BLACK);
    // The front: a housing round the lamps, and a deep duct below with a ring for its lamp
    m.mesh(panel(onNose, [s * 0.5, s * 0.81, 0.635], [s * 0.53, s * 0.795, 0.785], 8, 3), ...NONE, BLACK);
    m.mesh(panel(onNose, [s * 0.44, s * 0.755, 0.235], [s * 0.46, s * 0.785, 0.475], 7, 4), ...NONE, BLACK);
    m.mesh(stroke(onNose, [[s * 0.45, 0.225], [s * 0.455, 0.483], [s * 0.79, 0.483], [s * 0.765, 0.225], [s * 0.45, 0.225]], 0.016, 0.014), ...NONE, CARBON);
    // The back: a dark band for the lights, and two round pipes
    m.mesh(panel(onTail, [s * 0.3, s * 0.795, 0.64], [s * 0.3, s * 0.8, 0.895], 8, 3, 0.003), ...NONE, BLACK);
    for (const x of [0.5, 0.665]) {
      const z = end(x, 0.4, false);
      m.mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.2, LIGHT ? 14 : 22, 1, true).rotateX(Math.PI / 2), s * x, 0.325, z + 0.03, CHROME).mesh(new THREE.TorusGeometry(0.061, 0.008, 6, LIGHT ? 14 : 22), s * x, 0.325, z - 0.068, CHROME).mesh(new THREE.CircleGeometry(0.06, 16).rotateY(Math.PI), s * x, 0.325, z - 0.05, BLACK);
    }
    for (const x of [0.1, 0.3]) m.tilted(0.014, 0.13, 0.34, s * x, 0.24, -2.2, -0.18, CARBON);
    // Wipers
    m.rod([s * 0.12 - 0.26, lid(0.14, 0.6) + 0.016, 0.6], [s * 0.12 + 0.22, lid(0.34, 0.5) + 0.014, 0.52], 0.006, BLACK, 0.006, 4);
  }
  // The grille with its fine bars, the duct below it, and a splitter that follows the nose
  m.mesh(panel(onNose, [-0.47, 0.47, 0.615], [-0.5, 0.5, 0.775], 12, 3), ...NONE, BLACK).mesh(panel(onNose, [-0.36, 0.36, 0.205], [-0.41, 0.41, 0.475], 10, 4), ...NONE, BLACK);
  for (let i = 0; i < 4; i++) m.mesh(stroke(onNose, [[-0.47, 0.645 + i * 0.034], [0.47, 0.645 + i * 0.034]], 0.006, 0.01), ...NONE, '#3a3f45');
  for (let i = 0; i < 5; i++) m.mesh(stroke(onNose, [[-0.36, 0.245 + i * 0.046], [0.36, 0.245 + i * 0.046]], 0.007, 0.01), ...NONE, '#2c3035');
  m.mesh(stroke(onNose, [[-0.5, 0.785], [0.5, 0.785]], 0.014, 0.012), ...NONE, CARBON).mesh(stroke(onNose, [[-0.48, 0.605], [0.48, 0.605]], 0.014, 0.012), ...NONE, CARBON);
  const plan = new THREE.Shape();
  for (let i = 0; i <= 16; i++) {
    const x = mix(-0.93, 0.93, i / 16);
    plan.lineTo(x, 2.47 - 0.17 * x * x - 0.3 * Math.max(0, Math.abs(x) - 0.75) ** 1.5 * 4);
  }
  plan.lineTo(0.93, 1.86);
  plan.lineTo(-0.93, 1.86);
  m.mesh(new THREE.ExtrudeGeometry(plan, { depth: 0.022, bevelEnabled: false }).rotateX(Math.PI / 2).scale(1, 1, 1), 0, 0.135, 0, CARBON);
  // The tail: the round cap between the lights, a place for the plate, and the diffuser
  const back = end(0, 0.77, false);
  m.mesh(new THREE.CircleGeometry(0.075, 24).rotateY(Math.PI), 0, 0.77, back - 0.006, BLACK).mesh(new THREE.TorusGeometry(0.078, 0.01, 6, 26), 0, 0.77, back - 0.006, CHROME);
  m.mesh(panel(onTail, [-0.2, 0.2, 0.465], [-0.2, 0.2, 0.565], 4, 1, 0.012), ...NONE, '#dedbd0').mesh(panel(onTail, [-0.42, 0.42, 0.432], [-0.78, 0.78, 0.445], 10, 1, 0.006), ...NONE, CARBON);
  m.mesh(sheet((x, y, out) => [x, y, end(x, 0.44, false) + 0.02 + (0.44 - y) * 0.5 - out], 12, 2, (u, v) => [mix(-0.8, 0.8, u), mix(0.19, 0.45, v)]), ...NONE, CARBON);
  m.box(1.66, 0.03, 0.5, 0, 0.165, -2.03, CARBON);
}

/** All windows, one dark glass. */
export function windows(m: Massing) {
  const n = LIGHT ? 6 : 12;
  m.mesh(sheet(onLid, n, n, (u, v) => { const z = mix(0.625, -0.035, v); return [mix(-1, 1, u) * (lidEdge(z) - 0.03), z]; }), ...NONE, BLACK);
  m.mesh(sheet(onLid, n, n, (u, v) => { const z = mix(-0.84, -1.72, v); return [mix(-1, 1, u) * (lidEdge(z) - 0.13), z]; }), ...NONE, BLACK);
  for (const s of [-1, 1]) m.mesh(sheet(onWall(s), n + 2, 4, (u, v) => {
    // Long at the bottom, short at the roof, with a slim pillar in front
    const z = mix(mix(-0.68, -0.76, v), mix(0.5, 0.03, v ** 0.9), u);
    return [z, mix(belt(z) + 0.022, belt(z) + (roof(z) - belt(z)) * 0.85, v)];
  }), ...NONE, BLACK);
}

export function headlamps(m: Massing) {
  for (const s of [-1, 1]) {
    m.mesh(new THREE.CircleGeometry(0.046, 18), s * 0.735, 0.712, end(0.735, 0.712, true) + 0.012, 1);
    for (const x of [0.575, 0.62]) m.mesh(stroke(onNose, [[s * x, 0.655], [s * (x + 0.012), 0.768]], 0.017, 0.01), ...NONE, 1);
    m.mesh(new THREE.TorusGeometry(0.082, 0.011, 6, LIGHT ? 16 : 28).rotateY(s * 0.16), s * 0.63, 0.345, end(0.63, 0.345, true) + 0.012, 1);
  }
}

/** Three upright bars on each side, as on every Mustang. */
export function tailLamps(m: Massing) {
  for (const s of [-1, 1]) for (const x of [0.4, 0.555, 0.71]) m.mesh(panel(onTail, [s * (x - 0.05), s * (x + 0.05), 0.672], [s * (x - 0.05), s * (x + 0.05), 0.865], 2, 3, 0.012), ...NONE, 1);
}

/** One wheel, with its good side towards +x. */
export function wheel(m: Massing) {
  const flat = (g: THREE.BufferGeometry) => g.rotateZ(Math.PI / 2);
  const sides = LIGHT ? 24 : 40;
  const R = WHEEL;
  const tyre = [[0.292, -0.135], [0.31, -0.15], [R - 0.02, -0.147], [R - 0.004, -0.128], [R, -0.1], [R, 0.1], [R - 0.004, 0.128], [R - 0.02, 0.147], [0.31, 0.15], [0.292, 0.135]] as const;
  m.mesh(flat(new THREE.LatheGeometry(tyre.map(([r, y]) => new THREE.Vector2(r, y)), sides)), 0, 0, 0, '#101113');
  // A deep barrel, the brake disc, and a polished edge
  m.mesh(flat(new THREE.CylinderGeometry(0.292, 0.285, 0.27, sides, 1, true).scale(-1, 1, 1)), 0, 0, 0, '#1d2023').mesh(flat(new THREE.CylinderGeometry(0.205, 0.205, 0.024, sides)), 0, 0, 0, '#5d6268').mesh(flat(new THREE.CylinderGeometry(0.288, 0.288, 0.01, sides)), 0, 0, 0, BLACK);
  const face = (g: THREE.BufferGeometry) => g.rotateY(Math.PI / 2);
  m.mesh(face(new THREE.TorusGeometry(0.287, 0.012, 6, sides)), 0.138, 0, 0, CHROME).mesh(face(new THREE.RingGeometry(0.262, 0.284, sides)), 0.128, 0, 0, '#22262a');
  // Ten split spokes, wide at the hub, that fall inwards to it
  for (let i = 0; i < 10; i++) {
    const spoke = new THREE.Shape();
    for (const [x, y] of [[-0.012, 0.04], [-0.021, 0.27], [-0.006, 0.272], [0, 0.13], [0.006, 0.272], [0.021, 0.27], [0.012, 0.04]] as const) spoke.lineTo(x, y);
    const g = new THREE.ExtrudeGeometry(spoke, { depth: 0.022, bevelEnabled: false });
    const p = g.getAttribute('position');
    for (let k = 0; k < p.count; k++) p.setZ(k, p.getZ(k) + 0.06 + 0.055 * smoothstep(p.getY(k), 0.05, 0.27));
    g.computeVertexNormals();
    m.mesh(face(g.rotateZ((i * Math.PI) / 5)), 0, 0, 0, '#33383d');
  }
  m.mesh(flat(new THREE.CylinderGeometry(0.034, 0.05, 0.03, 16)), 0.085, 0, 0, '#33383d');
  for (let i = 0; i < 5; i++) m.mesh(flat(new THREE.CylinderGeometry(0.007, 0.007, 0.016, 6)), 0.098, Math.cos((i * Math.PI) / 2.5 + 0.3) * 0.032, Math.sin((i * Math.PI) / 2.5 + 0.3) * 0.032, CHROME);
}

/** The calipers stay where they are while the wheels turn. */
export function brakes(m: Massing) {
  for (const s of [-1, 1]) for (const z of [-AXLE, AXLE]) m.soft(0.07, 0.2, 0.085, s * (TRACK + 0.012), WHEEL - 0.1, z + (z > 0 ? -0.165 : 0.165), BLUE, 0.4);
}
