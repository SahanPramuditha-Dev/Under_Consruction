import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIGHT } from '../massing';

/*
 * The SR-71, in metres, drawn after its three-view plans: 32.7 long with its probe and 16.9 wide. The nose looks to -x,
 * y is 0 at the sharp edge that runs along the body, and s counts the metres from the tip of the nose.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
export const MID = 15.6;
const PROBE = 1.5;
/** How far below the middle of the jet the ground is while it stands on its wheels. */
export const STANDS = 2.27;
export const LONG = 32.7;
/** The two engines. */
export const ENGINE = { z: 4.7, front: 15.6 - MID, back: 28.9 - MID, r: 0.7 } as const;
const HALF = 8.47;

export type Curve = readonly (readonly [s: number, value: number])[];
/** A smooth line through a few measured points, which never swings past them. */
export function through(points: Curve) {
  const n = points.length;
  const slope = points.map((_, i) => {
    if (!i || i === n - 1) return 0;
    const [a, b, c] = [points[i - 1]!, points[i]!, points[i + 1]!];
    const [p, q] = [(b[1] - a[1]) / (b[0] - a[0]), (c[1] - b[1]) / (c[0] - b[0])];
    return p * q <= 0 ? 0 : (2 * p * q) / (p + q);
  });
  slope[0] = (points[1]![1] - points[0]![1]) / (points[1]![0] - points[0]![0]);
  slope[n - 1] = (points[n - 1]![1] - points[n - 2]![1]) / (points[n - 1]![0] - points[n - 2]![0]);
  return (s: number) => {
    if (s <= points[0]![0]) return points[0]![1];
    if (s >= points[n - 1]![0]) return points[n - 1]![1];
    let i = 0;
    while (points[i + 1]![0] < s) i++;
    const [a, b] = [points[i]!, points[i + 1]!];
    const long = b[0] - a[0];
    const t = (s - a[0]) / long;
    return a[1] * (2 * t ** 3 - 3 * t ** 2 + 1) + slope[i]! * long * (t ** 3 - 2 * t ** 2 + t) + b[1] * (3 * t ** 2 - 2 * t ** 3) + slope[i + 1]! * long * (t ** 3 - t ** 2);
  };
}

/** How far the sharp edge stands out, how high the back is, how deep the belly, and how wide the round body in the middle. */
const edge = through([[0, 0.05], [0.6, 0.3], [1.4, 0.58], [3, 0.99], [5, 1.36], [7, 1.6], [9, 1.78], [11, 1.95], [12.6, 2.15], [16, 2.05], [24, 1.7], [28, 1.15], [31.2, 0.14]]);
const back = through([[0, 0.035], [0.6, 0.18], [1.4, 0.35], [3, 0.6], [4.1, 0.75], [4.7, 0.98], [5.4, 1.24], [6.2, 1.3], [7.4, 1.27], [8.6, 1.16], [10.5, 1.04], [14, 0.97], [20, 0.94], [26, 0.7], [29, 0.4], [31.2, 0.07]]);
const belly = through([[0, 0.035], [0.6, 0.15], [1.4, 0.26], [4, 0.46], [7, 0.57], [12, 0.62], [20, 0.6], [26, 0.44], [29, 0.24], [31.2, 0.05]]);
const core = through([[0, 0.035], [0.6, 0.19], [1.4, 0.36], [4, 0.62], [6, 0.7], [9, 0.79], [20, 0.82], [26, 0.68], [29, 0.42], [31.2, 0.08]]);
export const both = (a: number, b: number) => (a ** 3 + b ** 3) ** (1 / 3);
/** The canopy is narrower and has steeper sides than the back. */
const hump = (s: number) => smoothstep(s, 4.05, 5.4) * (1 - smoothstep(s, 7.2, 10.4));
function topAt(s: number, z: number) {
  const [w, r, h] = [edge(s), core(s), back(s)];
  const a = Math.abs(z);
  const low = lerp(h, back(4.1) + 0.12, hump(s) * 0.85);
  const round = a < r ? Math.sqrt(1 - (a / r) ** 2) : 0;
  const lid = lerp(r, 0.52, hump(s));
  const canopy = a < lid ? h * (1 - (a / lid) ** 2.6) ** 0.5 : 0;
  return both(Math.max(both(low * round, canopy * hump(s)) / (1 + 0.1 * hump(s)), 0), 0.4 * low * Math.max(0, 1 - a / w) ** 1.25);
}
function lowAt(s: number, z: number) {
  const [w, r, d] = [edge(s), core(s) * 1.12, belly(s)];
  const a = Math.abs(z);
  return -both(a < r ? d * (1 - (a / r) ** 2.3) ** 0.5 : 0, 0.32 * d * Math.max(0, 1 - a / w) ** 1.1);
}

/* the wing */
const ROOT = { s: 12.6, z: 2.15 };
const lead = (z: number) => ROOT.s + (z - ROOT.z) / 0.577 + 1.9 * smoothstep(z, HALF - 0.75, HALF + 0.25) ** 2;
const trail = (z: number) => 28.95 - 0.17 * Math.max(0, z - 1.6) - 0.55 * smoothstep(z, HALF - 0.6, HALF + 0.1) ** 2;
const wingThick = (z: number) => lerp(0.33, 0.05, clamp((z - 1.4) / (HALF - 1.4), 0, 1) ** 0.8);
export const wingShape = (c: number) => (c < 0.4 ? 1 - (1 - c / 0.4) ** 1.9 : 1 - ((c - 0.4) / 0.6) ** 1.6);

/* ---------- the skin: one picture for all of it, seen from above, from below and from the side ---------- */

const SIDE = 17.6;
const across = (s: number) => (s + PROBE + 0.15) / 33;
/** Where a point is on the picture: 0 is the top, 1 the underside. */
export const onTop = (s: number, z: number, under: number): [number, number] => [across(s), 1 - ((z + SIDE / 2) / SIDE + under) / 2];
/** The fins lie in the empty corners in front of the wing. */
export const onFin = (s: number, y: number, other = false): [number, number] => {
  const down = 0.19 - (y - 0.7) / SIDE;
  return [0.02 + (s - 23) / 33, 1 - (other ? 1 - down : down) / 2];
};
/** So do the engines, unrolled: `a` goes once round from 0 to 1, from the outer side over the top. Both use the same piece. */
export const POD = { s: 15.6 + 1.4, z: 2.45, tall: 6.1 } as const;
export const onPod = (s: number, a: number): [number, number] => onTop(s - POD.s, POD.z + a * POD.tall, 1);
/** And the spike in front of each engine. */
const onSpike = (s: number, a: number): [number, number] => onTop(s - 13.95 + 6.4, 5.2 + a * 3.2, 0);

export type Pen = CanvasRenderingContext2D;
export type Way = (s: number, z: number) => [x: number, y: number];
/** What the hangar and the runway share, so it is painted only once. */
let painted: { map: THREE.Texture; roughness: THREE.Texture; bumps: THREE.Texture } | null = null;

/** Brushes for the skin of a jet: plates, gaps, rivets, doors and dirt, in colour, roughness and depth at once. */
export function painter(base: string, rough0: number) {
  const pens = (size: number) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const pen = c.getContext('2d', { willReadFrequently: size <= 2048 })!;
    pen.scale(size / 2048, size / 2048);
    return { c, pen };
  };
  const paint = pens(LIGHT ? 1024 : 4096);
  const [rough, high] = [pens(LIGHT ? 512 : 2048), pens(LIGHT ? 1024 : 2048)];
  let dice = 9;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  const [mx, mz] = [2048 / 33, 1024 / SIDE];
  const spot = ([u, v]: [number, number]): [number, number] => [u * 2048, (1 - v) * 2048];
  paint.pen.fillStyle = base;
  paint.pen.fillRect(0, 0, 2048, 2048);
  rough.pen.fillStyle = `rgb(0,${rough0},0)`;
  rough.pen.fillRect(0, 0, 2048, 2048);
  high.pen.fillStyle = 'rgb(128,128,128)';
  high.pen.fillRect(0, 0, 2048, 2048);

  const trace = (pen: Pen, points: [number, number][], shut = false) => {
    pen.beginPath();
    points.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    if (shut) pen.closePath();
  };
  /** A gap between two plates: dark in the picture, deep in the surface, with a worn edge beside it. */
  const gap = (points: [number, number][], wide = 1.1, dark = 0.7, shut = false) => {
    for (const [pen, style, w, shift] of [[paint.pen, `rgba(168,172,184,${0.09 * dark})`, wide * 0.6, wide * 0.8], [paint.pen, `rgba(4,5,8,${dark * 0.8})`, wide * 0.6, 0], [rough.pen, 'rgba(0,205,0,0.55)', wide * 1.4, 0], [high.pen, `rgba(60,60,60,${0.2 + dark * 0.5})`, Math.max(1.1, wide), 0]] as const) {
      pen.strokeStyle = style;
      pen.lineWidth = w;
      trace(pen, points.map(([x, y]) => [x + shift * 0.4, y + shift]), shut);
      pen.stroke();
    }
  };
  /** One plate with a tone of its own. */
  const plate = (corners: [number, number][], strong = 1) => {
    const light = random();
    paint.pen.fillStyle = light > 0.5 ? `rgba(150,156,172,${(light - 0.5) * 0.17 * strong})` : `rgba(0,0,4,${(0.5 - light) * 0.42 * strong})`;
    trace(paint.pen, corners, true);
    paint.pen.fill();
    rough.pen.fillStyle = random() > 0.5 ? `rgba(0,180,0,${random() * 0.3 * strong})` : `rgba(0,74,0,${random() * 0.3 * strong})`;
    trace(rough.pen, corners, true);
    rough.pen.fill();
  };
  const rivets = (from: [number, number], to: [number, number], every = 4.4) => {
    const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
    for (let d = every / 2; d < far; d += every) {
      const [x, y] = [lerp(from[0], to[0], d / far), lerp(from[1], to[1], d / far)];
      paint.pen.fillStyle = 'rgba(176,182,198,0.2)';
      paint.pen.fillRect(x - 0.45, y - 0.45, 0.8, 0.8);
      paint.pen.fillStyle = 'rgba(0,0,0,0.35)';
      paint.pen.fillRect(x - 0.1, y + 0.2, 0.7, 0.5);
    }
  };
  /** Triangles along an edge, which swallow the waves of a radar. */
  const teeth = (edgeAt: (k: number) => [number, number], inner: (k: number) => [number, number], count: number) => {
    for (let i = 0; i < count; i++) {
      const tooth = [edgeAt(i / count), inner((i + 0.5) / count), edgeAt((i + 1) / count)];
      paint.pen.fillStyle = 'rgba(6,7,10,0.34)';
      trace(paint.pen, tooth, true);
      paint.pen.fill();
      rough.pen.fillStyle = 'rgba(0,150,0,0.5)';
      trace(rough.pen, tooth, true);
      rough.pen.fill();
      gap(tooth, 0.7, 0.3);
    }
  };
  const door = (way: Way, s: number, z: number, w: number, h: number, screws = true) => {
    const c = ([[s, z], [s + w, z], [s + w, z + h], [s, z + h]] as const).map(([a, b]) => way(a, b));
    plate(c, 1.5);
    gap(c, 1.1, 0.85, true);
    if (screws) c.forEach((p, i) => rivets(p, c[(i + 1) % 4]!, 3.2));
  };
  /** Streaks that the wind has drawn backwards. */
  const streaks = (count: number, where: () => [number, number], strong = 1) => {
    for (let i = 0; i < count; i++) {
      const [x, y] = where();
      const l = 24 + random() * 150;
      const g = paint.pen.createLinearGradient(x, 0, x + l, 0);
      const tone = random() > 0.55 ? '150,150,156' : '0,0,0';
      g.addColorStop(0, `rgba(${tone},${(0.04 + random() * 0.09) * strong})`);
      g.addColorStop(1, `rgba(${tone},0)`);
      paint.pen.fillStyle = g;
      paint.pen.fillRect(x, y, l, 0.5 + random() * 2.2);
    }
  };
  /** Darker where two parts meet and less light gets in. */
  const shade = (x: number, y: number, w: number, h: number, stops: [number, number][], down = true, tone = '0,0,3') => {
    const g = down ? paint.pen.createLinearGradient(0, y, 0, y + h) : paint.pen.createLinearGradient(x, 0, x + w, 0);
    stops.forEach(([at, a]) => g.addColorStop(at, `rgba(${tone},${a})`));
    paint.pen.fillStyle = g;
    paint.pen.fillRect(x, y, w, h);
  };

  const done = () => {
  /* How deep and how high, as directions of the surface */
  const n = high.c.width;
  const from = high.pen.getImageData(0, 0, n, n).data;
  const to = new ImageData(n, n);
  const out = new Uint32Array(to.data.buffer);
  const strong = (LIGHT ? 0.5 : 1) * 0.012;
  for (let y = 0; y < n; y++) {
    const [up, down] = [Math.max(0, y - 1) * n, Math.min(n - 1, y + 1) * n];
    for (let x = 0; x < n; x++) {
      const dx = (from[(y * n + Math.min(n - 1, x + 1)) * 4]! - from[(y * n + Math.max(0, x - 1)) * 4]!) * strong;
      const dy = (from[(up + x) * 4]! - from[(down + x) * 4]!) * strong;
      const l = 127 / Math.sqrt(1 + dx * dx + dy * dy);
      out[y * n + x] = 0xff000000 | ((128 + l) << 16) | ((128 - dy * l) << 8) | (128 - dx * l);
    }
  }
  const last = document.createElement('canvas');
  last.width = last.height = n;
  last.getContext('2d')!.putImageData(to, 0, 0);

  const map = new THREE.CanvasTexture(paint.c);
  map.colorSpace = THREE.SRGBColorSpace;
  const [roughness, bumps] = [new THREE.CanvasTexture(rough.c), new THREE.CanvasTexture(last)];
  for (const t of [map, roughness, bumps]) t.anisotropy = 4;
  return { map, roughness, bumps };
  };
  return { paint, rough, high, random, mx, mz, spot, trace, gap, plate, rivets, teeth, door, streaks, shade, done };
}

function skin() {
  if (painted) return painted;
  const { paint, rough, high, random, mx, mz, spot, trace, gap, plate, rivets, teeth, door, streaks, shade, done } = painter('#24262c', 122);
  const frames: number[] = [];
  for (let s = 0.9; s < 30.6; s += s < 5 ? 0.8 : 1.15) frames.push(s);
  const seams = [0, 0.3, 0.62, 0.86, 1];
  const chords = [0, 0.14, 0.32, 0.5, 0.68, 0.84, 1];
  const ribs: number[] = [];
  for (let z = 2.2; z < 8.4; z += 0.46) ribs.push(z);
  for (const under of [0, 1]) for (const side of [1, -1]) {
    const way: Way = (s, z) => spot(onTop(s, z * side, under));
    /* Body: plates between the frames and the seams */
    for (let i = 0; i < frames.length - 1; i++) for (let j = 0; j < 4; j++) {
      const [a, b, p, q] = [frames[i]!, frames[i + 1]!, seams[j]!, seams[j + 1]!];
      plate([way(a, p * edge(a)), way(b, p * edge(b)), way(b, q * edge(b)), way(a, q * edge(a))]);
    }
    for (const s of frames) {
      gap([way(s, 0), way(s, edge(s))], 1.1, 0.72);
      for (const d of [-0.055, 0.055]) rivets(way(s + d, 0), way(s + d, edge(s)));
    }
    for (const share of seams.slice(1, 4)) gap(Array.from({ length: 60 }, (_, i) => way(0.9 + i / 2, share * edge(0.9 + i / 2))), 1, 0.6);
    /* Wing: plates, then the shallow waves in the metal that run with the wind */
    const on = (z: number, c: number) => way(lerp(lead(z), trail(z), c), z);
    for (let i = 0; i < ribs.length - 1; i += 2) for (let j = 0; j < 6; j++) {
      const [a, b, p, q] = [ribs[i]!, ribs[Math.min(i + 2, ribs.length - 1)]!, chords[j]!, chords[j + 1]!];
      plate([on(a, p), on(a, q), on(b, q), on(b, p)], 1.1);
    }
    for (let z = 2.25; z < 8.2; z += 0.115) {
      high.pen.strokeStyle = 'rgba(176,176,176,0.6)';
      high.pen.lineWidth = 0.055 * mz;
      trace(high.pen, [on(z, 0.17), on(z, 0.82)]);
      high.pen.stroke();
    }
    ribs.forEach((z, i) => {
      gap([on(z, 0.02), on(z, 1)], 0.9, i % 2 ? 0.28 : 0.55);
      if (!(i % 2)) rivets(on(z + 0.05, 0.1), on(z + 0.05, 1), 4);
    });
    for (const c of chords.slice(1, 6)) {
      gap([2.2, 3.4, 4.7, 5.9, 7.1, 8.3].map((z) => on(z, c)), 1, 0.55);
      rivets(on(2.2, c + 0.006), on(8.3, c + 0.006), 4);
    }
    /* The triangles along the sharp edge of the body, of the wing and at the back */
    teeth((k) => { const s = lerp(1.6, 12.4, k); return way(s, edge(s)); }, (k) => { const s = lerp(1.6, 12.4, k); return way(s + 0.12, edge(s) * 0.74); }, 15);
    teeth((k) => on(lerp(2.2, 3.75, k), 0), (k) => { const z = lerp(2.2, 3.75, k); return way(lead(z) + 1.0, z); }, 3);
    teeth((k) => on(lerp(5.6, 8.3, k), 0), (k) => { const z = lerp(5.6, 8.3, k); return way(lead(z) + 0.75, z); }, 6);
    teeth((k) => on(lerp(1.7, 3.7, k), 1), (k) => { const z = lerp(1.7, 3.7, k); return way(trail(z) - 0.42, z); }, 5);
    teeth((k) => on(lerp(5.75, 8.2, k), 1), (k) => { const z = lerp(5.75, 8.2, k); return way(trail(z) - 0.36, z); }, 6);
    /* The elevons, with the gap they turn in */
    gap([way(28.9, 1.5), way(27.1, 1.5), way(27.0, 3.78), way(28.7, 3.78)], 2.6, 1);
    gap([way(28.2, 5.66), way(26.0, 5.66), way(25.6, 8.3), way(27.4, 8.3)], 2.6, 1);
    /* Doors for the people who look after it */
    for (const [s, z, w, h] of [[2.6, 0.22, 0.7, 0.3], [7.2, 0.95, 1.2, 0.42], [8.9, 0.9, 1.5, 0.5], [11.2, 1.05, 1.2, 0.55], [14.6, 0.36, 1.1, 0.34], [16.9, 1.15, 0.7, 0.45], [18.6, 1.0, 0.8, 0.5], [22.3, 0.42, 1.2, 0.4], [24.6, 1.6, 0.8, 0.6], [22.6, 6.3, 0.7, 0.45]] as const) door(way, s, z, w, h);
    // Fuel that has run out of the seams while it stood
    for (let i = 0; i < 26; i++) {
      const [s, z] = [10 + random() * 15, random() * 3];
      const [x, y] = way(s, z);
      shade(x, y, 30 + random() * 90, 1.5 + random() * 4, [[0, 0.22], [1, 0]], false, under ? '96,70,48' : '10,10,14');
    }
    /* Less light where the engine and the body meet the wing */
    const [x0, x1] = [way(15.4, 0)[0], way(28.9, 0)[0]];
    for (const [z, w, a] of [[3.05, 0.75, 1], [5.62, 0.75, -1], [0.95, 1.0, -1]] as const) {
      const [p, q] = [way(0, z)[1], way(0, z + w)[1]];
      const towards = a * side > 0 ? [[0, 0], [1, 0.5]] : [[0, 0.5], [1, 0]];
      shade(x0, Math.min(p, q), x1 - x0, Math.abs(q - p), towards as [number, number][]);
    }
    // Edges that the wind has rubbed bright
    paint.pen.strokeStyle = 'rgba(170,166,160,0.4)';
    paint.pen.lineWidth = 1.6;
    trace(paint.pen, Array.from({ length: 40 }, (_, i) => { const s = 0.4 + (i / 39) * 12; return way(s, edge(s) * 0.99); }));
    paint.pen.stroke();
    trace(paint.pen, [5.6, 6.4, 7.2, 8, 8.4].map((z) => on(z, 0.004)));
    paint.pen.stroke();
    streaks(260, () => way(random() * 30, random() * 8.6));
  }

  /* The engines, unrolled */
  {
    const way: Way = (s, a) => spot(onPod(s, a));
    const box = (s0: number, s1: number, a0: number, a1: number): [number, number][] => [way(s0, a0), way(s1, a0), way(s1, a1), way(s0, a1)];
    const rings = [15.62, 16.3, 17.3, 18.5, 19.7, 21, 22.3, 23.5, 24.7, 25.9, 26.9, 27.7, 28.35, 28.88];
    // Bare metal at the back, coloured by the heat: straw, bronze, violet, blue
    shade(way(24.2, 0)[0], way(0, 0)[1], way(28.95, 0)[0] - way(24.2, 0)[0], POD.tall * mz, [[0, 0], [0.45, 0.16], [0.75, 0.5], [1, 0.62]], false, '122,98,78');
    for (const [s0, s1, tone, a] of [[26.7, 27.6, '120,84,58', 0.35], [27.5, 28.2, '92,72,110', 0.4], [28.1, 28.95, '76,92,124', 0.42]] as const) shade(way(s0, 0)[0], way(0, 0)[1], (s1 - s0) * mx, POD.tall * mz, [[0, 0], [0.5, a], [1, 0]], false, tone);
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 12; j++) plate(box(rings[i]!, rings[i + 1]!, j / 12, (j + 1) / 12), 0.9);
    for (const s of rings) {
      gap([way(s, 0), way(s, 1)], 1.3, 0.8);
      for (const d of [-0.06, 0.06]) rivets(way(s + d, 0), way(s + d, 1), 3.6);
    }
    for (let j = 0; j < 12; j++) {
      const bent = j / 12;
      gap([way(16.3, bent), way(27.7, bent)], 0.9, 0.5);
      rivets(way(16.3, bent + 0.009), way(27.7, bent + 0.009), 4);
    }
    // Slots that let out what the engine cannot swallow, and flaps that let air in near the back
    const slot = (s: number, a: number, w: number, h: number) => {
      paint.pen.fillStyle = 'rgba(2,2,4,0.9)';
      trace(paint.pen, box(s, s + w, a, a + h), true);
      paint.pen.fill();
      high.pen.fillStyle = 'rgba(30,30,30,1)';
      trace(high.pen, box(s, s + w, a, a + h), true);
      high.pen.fill();
      paint.pen.fillStyle = 'rgba(160,166,180,0.35)';
      trace(paint.pen, box(s + w, s + w + 0.02, a, a + h), true);
      paint.pen.fill();
    };
    for (let j = 0; j < 40; j++) if (j % 10 < 8) for (const s of [17.42, 17.62, 17.82]) slot(s, (j + 0.2) / 40, 0.09, 0.0155);
    for (let j = 0; j < 24; j++) {
      const a = (j + 0.08) / 24;
      gap(box(25.98, 26.78, a, a + 0.84 / 24), 1.2, 0.95, true);
      slot(26.66, a + 0.004, 0.1, 0.84 / 24 - 0.008);
    }
    // The long flaps at the end
    for (let j = 0; j < 32; j++) gap([way(27.72, j / 32), way(28.95, j / 32)], 1.3, 0.8);
    for (const [s, a, w, h] of [[19.0, 0.16, 1.1, 0.12], [21.4, 0.2, 1.0, 0.1], [19.9, 0.62, 1.5, 0.16], [22.6, 0.7, 1.3, 0.14], [23.8, 0.3, 0.6, 0.07]] as const) door(way, s, a, w, h);
    streaks(170, () => way(15.6 + random() * 11, random()), 1.1);
    paint.pen.strokeStyle = 'rgba(176,170,162,0.5)';
    paint.pen.lineWidth = 2.6;
    trace(paint.pen, [way(15.63, 0), way(15.63, 1)]);
    paint.pen.stroke();
  }
  /* The spike: a ring of small holes in the middle, where slow air is sucked away */
  {
    const way: Way = (s, a) => spot(onSpike(s, a));
    for (const s of [14.7, 15.4, 16.6]) gap([way(s, 0), way(s, 1)], 1.1, 0.6);
    for (let j = 0; j < 8; j++) gap([way(15.4, j / 8), way(17.6, j / 8)], 0.8, 0.4);
    for (const s of [15.86, 15.96, 16.06, 16.16]) for (let j = 0; j < 70; j++) {
      const [x, y] = way(s, j / 70);
      paint.pen.fillStyle = 'rgba(0,0,0,0.85)';
      paint.pen.fillRect(x, y, 3, 1.3);
    }
    streaks(50, () => way(13.9 + random() * 3, random()), 1.3);
  }
  /* The fins: a fixed foot, and everything above it turns */
  for (const other of [false, true]) {
    const way: Way = (s, y) => spot(onFin(s, y, other));
    const front = (y: number) => 23.7 + (2.35 * (y - 0.62)) / 2.71;
    const back = (y: number) => 28.75 + (0.12 * (y - 0.62)) / 2.71;
    const on = (y: number, c: number) => way(lerp(front(y), back(y), c), y);
    const [highs, cs] = [[0.62, 1.08, 1.62, 2.16, 2.7, 3.33], [0, 0.17, 0.38, 0.6, 0.82, 1]];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) plate([on(highs[i]!, cs[j]!), on(highs[i]!, cs[j + 1]!), on(highs[i + 1]!, cs[j + 1]!), on(highs[i + 1]!, cs[j]!)], 1.1);
    for (const y of highs.slice(2, 5)) gap([on(y, 0), on(y, 1)], 1, 0.5), rivets(on(y + 0.05, 0.1), on(y + 0.05, 0.95), 4);
    for (const c of cs.slice(1, 5)) gap([on(1.08, c), on(3.3, c)], 1, 0.5), rivets(on(1.1, c + 0.015), on(3.3, c + 0.015), 4);
    gap([on(1.08, 0), on(1.08, 1)], 3, 1);
    teeth((k) => on(lerp(1.15, 3.1, k), 0), (k) => { const y = lerp(1.15, 3.1, k); return way(front(y) + 0.62, y); }, 5);
    gap([on(1.08, 0.86), on(3.2, 0.86)], 1, 0.6);
    streaks(50, () => on(0.8 + random() * 2.4, random() * 0.7));
    // Darker towards the foot, where the engine takes its light
    const [p, q] = [way(0, 0.62)[1], way(0, 1.2)[1]];
    shade(0, Math.min(p, q), 420, Math.abs(q - p), p > q ? [[0, 0], [1, 0.45]] : [[0, 0.45], [1, 0]]);
  }

  /* Thin red lines on top: nobody may step outside them */
  const { pen } = paint;
  const top: Way = (s, z) => spot(onTop(s, z, 0));
  pen.strokeStyle = 'rgba(178,52,44,0.8)';
  pen.lineWidth = 1.5;
  for (const side of [1, -1]) {
    for (const path of [[[9.2, 1.42], [12.6, 1.62], [16.0, 3.42], [26.4, 3.42], [26.4, 1.2], [9.2, 1.0]], [[20.6, 5.95], [25.6, 5.95], [25.2, 8.0], [23.9, 8.0]]] as [number, number][][]) {
      trace(pen, path.map(([s, z]) => top(s, z * side)), true);
      pen.stroke();
    }
  }
  /* Small words */
  const word = (text: string, [x, y]: [number, number], size = 7, colour = 'rgba(196,66,56,0.95)', turn = 0, mirror = false) => {
    pen.save();
    pen.translate(x, y);
    pen.rotate(turn);
    if (mirror) pen.scale(1, -1);
    pen.fillStyle = colour;
    pen.font = `600 ${size}px "Hanken Grotesk Variable", sans-serif`;
    pen.textAlign = 'center';
    pen.fillText(text, 0, 0);
    pen.restore();
  };
  for (const side of [1, -1]) {
    for (const [s, z] of [[13.4, 1.55], [17.6, 3.3], [21.4, 3.3], [25.2, 3.3], [22.6, 6.12], [24.8, 7.8]] as const) word('NO STEP', top(s, z * side));
    word('RESCUE', top(5.95, 0.98 * side), 6, 'rgba(232,206,96,0.95)');
    pen.fillStyle = 'rgba(232,206,96,0.95)';
    trace(pen, [top(6.38, 1.0 * side), top(6.38, 0.89 * side), top(6.55, 0.945 * side)], true);
    pen.fill();
    word('JP-7 FUEL ONLY', top(14.9, 1.5 * side), 5, 'rgba(200,204,212,0.8)');
  }
  /* The frames round the windows */
  for (const side of [1, -1]) {
    for (const path of [[[4.34, 0.0], [5.26, 0.0], [5.36, 0.46], [4.66, 0.45]], [[5.36, 0.26], [6.4, 0.25], [6.36, 0.52], [5.37, 0.51]], [[7.19, 0.29], [8.01, 0.29], [7.97, 0.53], [7.2, 0.52]]] as [number, number][][]) {
      const c = path.map(([s, z]) => top(s, z * side));
      pen.strokeStyle = 'rgba(120,124,136,0.55)';
      pen.lineWidth = 2.2;
      trace(pen, c, true);
      pen.stroke();
      gap(c, 0.7, 0.8, true);
    }
    gap([top(5.32, 0), top(5.32, 0.66 * side), top(6.55, 0.66 * side), top(6.7, 0)], 1.4, 0.95);
    gap([top(7.05, 0), top(7.05, 0.66 * side), top(8.4, 0.62 * side), top(8.5, 0)], 1.4, 0.95);
  }
  /* The door for the tanker's boom, behind the cockpits, and the one of the parachute */
  pen.strokeStyle = 'rgba(236,238,242,0.85)';
  pen.lineWidth = 1.5;
  trace(pen, [top(12.9, -0.24), top(13.9, -0.24), top(13.9, 0.24), top(12.9, 0.24)], true);
  pen.stroke();
  pen.fillStyle = 'rgba(8,9,12,0.95)';
  trace(pen, [top(13.2, -0.13), top(13.62, -0.13), top(13.62, 0.13), top(13.2, 0.13)], true);
  pen.fill();
  for (const side of [1, -1]) {
    trace(pen, [top(11.6, side * 0.5), top(12.8, side * 0.26)]);
    pen.stroke();
  }
  gap([top(23.6, -0.32), top(26.2, -0.26), top(26.2, 0.26), top(23.6, 0.32)], 1.4, 0.95, true);
  gap([top(23.6, 0), top(26.2, 0)], 1.2, 0.9);
  /* The number on both fins */
  for (const other of [false, true]) word('SP71', spot(onFin(26.35, 1.75, other)), 34, 'rgba(178,48,40,0.95)', other ? Math.PI : 0);

  return (painted = done());
}

/* ---------- building ---------- */

/** A curved sheet. `f` gives the place, the spot on the skin's picture and how hot it gets, for u and v from 0 to 1. */
export type Spot = { p: [number, number, number]; uv: [number, number]; hot?: number };
/** `out` says which way is outside at a place of the sheet. */
export function sheet(nu: number, nv: number, f: (u: number, v: number) => Spot, out: (x: number, y: number, z: number) => readonly [number, number, number]) {
  const g = new THREE.BufferGeometry();
  const [at, uv, hot, index] = [[] as number[], [] as number[], [] as number[], [] as number[]];
  // Which way round the corners go, tried on the piece in the middle
  const [o, a1, b1] = [f(0.5, 0.5).p, f(0.51, 0.5).p, f(0.5, 0.51).p].map((q) => new THREE.Vector3(...q));
  const flip = a1!.sub(o!).cross(b1!.sub(o!)).dot(new THREE.Vector3(...out(...o!.toArray()))) < 0;
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      const spot = f(i / nu, j / nv);
      at.push(spot.p[0] - MID, spot.p[1], spot.p[2]);
      uv.push(...spot.uv);
      hot.push(spot.hot ?? 0.3);
      if (i && j) {
        const [a, b, c, d] = [(j - 1) * (nu + 1) + i - 1, (j - 1) * (nu + 1) + i, j * (nu + 1) + i - 1, j * (nu + 1) + i];
        index.push(...(flip ? [a, c, b, b, c, d] : [a, b, c, b, d, c]));
      }
    }
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('hot', new THREE.Float32BufferAttribute(hot, 1));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export const fine = (n: number) => Math.round(n * (LIGHT ? 0.6 : 1));
export const nearEdge = (a: number) => Math.exp(-((a / 0.42) ** 2));

function body() {
  const parts: THREE.BufferGeometry[] = [];
  // More rows where the canopy bends
  const row = (v: number) => 31.2 * lerp(v ** 1.35, v, 0.45);
  for (const under of [0, 1]) parts.push(sheet(fine(64), fine(110), (u, v) => {
    const s = row(v);
    const w = edge(s);
    const z = w * Math.sin((u * 2 - 1) * (Math.PI / 2)) * 0.9999;
    const hot = clamp(0.95 * Math.exp(-s / 1.7) + 0.6 * nearEdge(w - Math.abs(z)) + 0.32 + 0.35 * smoothstep(s, 4.2, 4.7) * (1 - smoothstep(s, 4.8, 5.4)), 0, 1);
    return { p: [s, under ? lowAt(s, z) : topAt(s, z), z], uv: onTop(s, z, under), hot };
  }, () => [0, under ? -1 : 1, 0]));
  // The wings
  for (const side of [1, -1]) for (const under of [0, 1]) parts.push(sheet(fine(26), fine(34), (u, v) => {
    const z = lerp(0.9, HALF, Math.sin((v * Math.PI) / 2) ** 0.8);
    const c = u ** 1.6;
    // Nothing of the wing may be seen inside the engine
    const inside = 1 - smoothstep(Math.abs(z - ENGINE.z), 0.76, 0.92);
    const s = lerp(lerp(lead(z), Math.max(lead(z), 18.4), inside), lerp(trail(z), 26.4, inside), c);
    // The outer wing hangs down a little at the front, as on the real one
    const droop = -0.12 * smoothstep(z, 5.7, HALF) * (1 - c) ** 2;
    const y = wingThick(z) * wingShape(c) * (under ? -0.7 : 1) + droop;
    return { p: [s, y, z * side], uv: onTop(s, z * side, under), hot: clamp(0.34 + 0.6 * nearEdge(s - lead(z)) + 0.3 * smoothstep(s, 25, 28.5) * nearEdge((Math.abs(z - 4.7) - 0.9) * 0.5), 0, 1) };
  }, () => [0, under ? -1 : 1, 0]));
  // The engines
  const tube: Curve = [[15.6, 0.735], [15.75, 0.785], [16.6, 0.86], [18.5, 0.94], [21, 0.96], [24, 0.94], [26.4, 0.9], [27.8, 0.81], [28.9, 0.73]];
  const wide = through(tube);
  for (const side of [1, -1]) {
    const round = (f: (v: number) => [s: number, r: number, hot: number], rows: number, inside = false, on: ((s: number, a: number) => [number, number]) | null = onPod) => parts.push(sheet(fine(48), rows, (u, v) => {
      const [s, r, hot] = f(v);
      const a = u * Math.PI * 2;
      const [y, z] = [Math.sin(a) * r, side * (ENGINE.z + Math.cos(a) * r)];
      return { p: [s, y, z], uv: on ? on(s, u) : [0.004, 0.004], hot };
    }, (_, y, z) => (inside ? [0, -y, side * ENGINE.z - z] : [0, y, z - side * ENGINE.z])));
    round((v) => [lerp(15.6, 28.9, v), wide(lerp(15.6, 28.9, v)), 0.36 + 0.55 * Math.exp(-v * 16) + 0.64 * smoothstep(v, 0.45, 0.95)], fine(40));
    // The lips in front and at the back, and the way in
    round((v) => [lerp(15.6, 18.2, v), lerp(0.735, 0.62, v ** 0.5), 0.8], 6, true, null);
    round((v) => [lerp(28.9, 26.6, v), lerp(0.73, 0.6, v ** 0.6), 1], 8, true, null);
    // The spike that moves the shock wave
    round((v) => {
      const s = 13.95 + v * 4.1;
      return [s, s < 16.1 ? 0.003 + (s - 13.95) * 0.232 : 0.5 - (s - 16.1) * 0.06, 0.6 + 0.4 * Math.exp(-v * 4)];
    }, 24, false, onSpike);
  }
  // The fins lean in over the engines
  for (const side of [1, -1]) for (const out of [1, -1]) parts.push(sheet(fine(24), fine(30), (u, v) => {
    const up = v;
    const y = lerp(0.62, 3.33, up);
    const front = 23.7 + 2.35 * up + 0.75 * smoothstep(up, 0.86, 1) ** 2;
    const end = 28.75 + 0.12 * up - 0.35 * smoothstep(up, 0.9, 1) ** 2;
    const s = lerp(front, end, u);
    const thick = 0.115 * (1 - 0.55 * up) * wingShape(clamp(u, 0, 1)) * (up > 0.985 ? 0.2 : 1);
    const lean = Math.tan(THREE.MathUtils.degToRad(15)) * (y - 0.62);
    return { p: [s, y, side * (ENGINE.z - lean + out * thick)], uv: onFin(s, y, side * out < 0), hot: 0.4 + 0.5 * nearEdge(s - front) };
  }, () => [0, 0, side * out]));
  // The probe on the nose
  parts.push(sheet(10, 6, (u, v) => {
    const s = lerp(-PROBE, 0.12, v);
    const r = lerp(0.012, 0.045, v);
    return { p: [s, Math.sin(u * Math.PI * 2) * r, Math.cos(u * Math.PI * 2) * r], uv: [0.004, 0.996], hot: 1 };
  }, (_, y, z) => [0, y, z]));
  const whole = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return whole;
}

/** What the jet mirrors, in the hangar and everywhere else: rows of lamps in a dark room. So it is the same jet in every light. */
export const SHINE = 2.35;
export function jetRoom(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x05070a);
  const g = new THREE.BoxGeometry(1, 1, 1);
  const put = (w: number, h: number, d: number, x: number, y: number, z: number, bright: number, colour = 0xdce9ff) => {
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(bright) }));
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    s.add(mesh);
  };
  for (let i = 0; i < 7; i++) for (const z of [-11.5, 0, 11.5]) put(0.7, 0.1, 6.4, 27 - i * 9, 9, z, 15);
  put(60, 0.2, 40, 0, -3, 0, 0.05);
  for (const z of [-20, 20]) put(60, 7, 0.4, 0, 2, z, 0.09), put(60, 0.5, 0.4, 0, 0.6, z * 0.99, 0.5, 0xffc46a);
  const maker = new THREE.PMREMGenerator(renderer);
  const target = maker.fromScene(s, 0, 0.1, 100);
  maker.dispose();
  s.traverse((o) => ((o as THREE.Mesh).material as THREE.Material | undefined)?.dispose());
  g.dispose();
  return target;
}

/** The windows, a hair above the canopy. */
function windows() {
  const parts: THREE.BufferGeometry[] = [];
  const pane = (corners: readonly [s: number, z: number][], n = 8) => {
    for (const side of [1, -1]) parts.push(sheet(n, n, (u, v) => {
      const [a, b, c, d] = corners as [[number, number], [number, number], [number, number], [number, number]];
      const at = (k: 0 | 1) => lerp(lerp(a[k], b[k], u), lerp(d[k], c[k], u), v);
      const [s, z] = [at(0), at(1)];
      return { p: [s, topAt(s, z) + 0.008, z * side * (1 + 0.012)], uv: [u, v] };
    }, () => [0, 1, side]));
  };
  pane([[4.42, 0.03], [5.22, 0.03], [5.3, 0.42], [4.72, 0.4]]);
  pane([[5.4, 0.3], [6.35, 0.29], [6.3, 0.485], [5.42, 0.475]]);
  pane([[7.25, 0.33], [7.95, 0.33], [7.9, 0.49], [7.27, 0.487]]);
  const whole = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return whole;
}

/** Small things that stand out from the skin: aerials, camera windows, a drain, and the frames of the front window. */
function bits() {
  const [black, clear]: THREE.BufferGeometry[][] = [[], []];
  const blade = (s: number, z: number, y: number, long: number, tall: number) => {
    const g = new THREE.BoxGeometry(long, Math.abs(tall), 0.03, 1, 1, 1);
    const at = g.attributes.position!;
    // Leaning back, and shorter at its end
    for (let i = 0; i < at.count; i++) if (at.getY(i) * tall > 0) at.setX(i, at.getX(i) * 0.55 + long * 0.3);
    g.computeVertexNormals();
    black!.push(g.translate(s - MID, y + tall / 2, z));
  };
  blade(10.6, 0, topAt(10.6, 0) - 0.02, 0.42, 0.3);
  blade(9.4, 0, lowAt(9.4, 0) + 0.02, 0.4, -0.3);
  blade(13.2, 0, lowAt(13.2, 0) + 0.02, 0.5, -0.24);
  blade(20.2, 0, lowAt(20.2, 0) + 0.02, 0.34, -0.2);
  // The eye that finds its way by the stars, and the periscope of the pilot
  clear!.push(new THREE.CircleGeometry(0.17, 24).rotateX(-Math.PI / 2).translate(9.55 - MID, topAt(9.55, 0) + 0.012, 0));
  black!.push(new THREE.TorusGeometry(0.18, 0.018, 6, 24).rotateX(Math.PI / 2).translate(9.55 - MID, topAt(9.55, 0) + 0.008, 0));
  black!.push(new THREE.CapsuleGeometry(0.045, 0.12, 4, 10).rotateZ(Math.PI / 2).translate(5.5 - MID, topAt(5.5, 0) + 0.03, 0));
  // The two halves of the front window meet in a frame
  const post = sheet(1, 8, (u, v) => {
    const s = lerp(4.34, 5.3, v);
    return { p: [s, topAt(s, 0) + 0.016, lerp(-0.022, 0.022, u)], uv: [0, 0] };
  }, () => [0, 1, 0]);
  black!.push(post);
  // Windows of the cameras, in the belly under the sharp edge
  for (const side of [1, -1]) for (const [s, w] of [[10.1, 0.42], [11.5, 0.5], [12.4, 0.3]] as const) {
    const z = 0.98;
    const tilt = Math.atan2(lowAt(s, z + 0.1) - lowAt(s, z - 0.1), 0.2);
    const put = (g: THREE.BufferGeometry, off: number) => g.rotateX(Math.PI / 2).rotateX(-side * tilt).translate(s - MID, lowAt(s, z) - off, side * z);
    clear!.push(put(new THREE.PlaneGeometry(w, 0.3), 0.02));
    black!.push(put(new THREE.PlaneGeometry(w + 0.08, 0.38), 0.012));
  }
  // The pipe at the very end that lets fuel go, and the little vanes on the probe
  black!.push(new THREE.CylinderGeometry(0.05, 0.035, 0.5, 12).rotateZ(Math.PI / 2).translate(31.2 - MID, 0, 0));
  black!.push(new THREE.BoxGeometry(0.1, 0.2, 0.012).translate(-0.62 - MID, 0, 0), new THREE.BoxGeometry(0.1, 0.012, 0.2).translate(-0.62 - MID, 0, 0));
  const one = (list: THREE.BufferGeometry[]) => {
    const flat = list.map((g) => {
      const h = g.index ? g.toNonIndexed() : g;
      for (const name of Object.keys(h.attributes)) if (name !== 'position' && name !== 'normal') h.deleteAttribute(name);
      return h;
    });
    return mergeGeometries(flat);
  };
  return { black: one(black!), clear: one(clear!) };
}

/** The flaps in the mouth of an engine: they open and close with the pressure. */
function flaps() {
  const parts: THREE.BufferGeometry[] = [];
  for (const side of [1, -1]) for (let i = 0; i < 24; i++) {
    const g = new THREE.BoxGeometry(1.15, 0.022, 0.165).translate(0.575, 0, 0);
    g.rotateZ(i % 2 ? 0.075 : 0.05).translate(0, 0.585 + (i % 2) * 0.012, 0).rotateX((i / 24) * Math.PI * 2);
    parts.push(g.translate(27.72 - MID, 0, side * ENGINE.z));
  }
  return mergeGeometries(parts);
}

/** Open bays above the wheels, with ribs inside. They are only there while the doors are open. */
function bays(list: readonly Bay[]) {
  const parts: THREE.BufferGeometry[] = [];
  for (const [s, z, long, wide, y] of list) {
    parts.push(new THREE.BoxGeometry(long, 0.012, wide).translate(s - MID, y, z));
    for (let i = 0; i <= 5; i++) parts.push(new THREE.BoxGeometry(0.035, 0.03, wide).translate(s - MID - long / 2 + (i * long) / 5, y - 0.012, z));
    for (const e of [-0.5, -0.17, 0.17, 0.5]) parts.push(new THREE.CylinderGeometry(0.018, 0.018, long, 6).rotateZ(Math.PI / 2).translate(s - MID, y - 0.02, z + e * wide));
  }
  return mergeGeometries(parts.map((g) => g.toNonIndexed()));
}

const plain = (g: THREE.BufferGeometry, x: number, y: number, z: number) => {
  g.translate(x - MID, y, z);
  return g;
};

/** Struts and wheels. They turn round the joint at y = 0 when they go up. */
function leg(wheels: number[], r: number, high: number, fork: number) {
  const steel: THREE.BufferGeometry[] = [];
  const rubber: THREE.BufferGeometry[] = [];
  const cylinder = (a: number, b: number, h: number, x: number, y: number, z: number, lie = false, sides = 14) => {
    const g = new THREE.CylinderGeometry(a, b, h, sides);
    if (lie) g.rotateX(Math.PI / 2);
    return g.translate(x, y, z);
  };
  steel.push(cylinder(0.1, 0.1, high * 0.62, 0, -high * 0.3, 0), cylinder(0.065, 0.065, high * 0.5, 0, -high + r + high * 0.22, 0));
  steel.push(cylinder(0.055, 0.055, fork, 0, -high + r, 0, true));
  // The struts that hold it from behind, and the scissors
  for (const z of [-0.18, 0.18]) steel.push(new THREE.CylinderGeometry(0.035, 0.035, high * 0.95, 8).rotateZ(0.62).translate(0.42, -high * 0.36, z));
  steel.push(new THREE.BoxGeometry(0.05, 0.34, 0.1).rotateZ(-0.7).translate(-0.17, -high * 0.56, 0), new THREE.BoxGeometry(0.05, 0.34, 0.1).rotateZ(0.7).translate(-0.17, -high * 0.68, 0));
  // Hoses along the strut, and the joint in the middle
  for (const z of [-0.085, 0.085]) steel.push(new THREE.CylinderGeometry(0.012, 0.012, high * 0.7, 6).translate(-0.1, -high * 0.42, z));
  steel.push(cylinder(0.125, 0.125, 0.09, 0, -high * 0.6, 0), cylinder(0.12, 0.12, 0.07, 0, -high * 0.12, 0));
  if (wheels.length > 2) steel.push(new THREE.BoxGeometry(0.2, 0.12, fork).translate(0, -high + r + 0.02, 0));
  for (const z of wheels) {
    // The real tyres have aluminium in the rubber, which makes them silver
    const profile = [[r * 0.5, -0.1], [r * 0.86, -0.105], [r * 0.97, -0.075], [r, -0.03], [r, 0.03], [r * 0.97, 0.075], [r * 0.86, 0.105], [r * 0.5, 0.1]].map(([a, b]) => new THREE.Vector2(a, b));
    rubber.push(new THREE.LatheGeometry(profile, 28).rotateX(Math.PI / 2).translate(0, -high + r, z));
    steel.push(cylinder(r * 0.52, r * 0.52, 0.15, 0, -high + r, z, true, 20), cylinder(r * 0.2, r * 0.2, 0.22, 0, -high + r, z, true, 12));
    for (let i = 0; i < 6; i++) steel.push(cylinder(r * 0.09, r * 0.09, 0.18, Math.cos(i * 1.047) * r * 0.35, -high + r + Math.sin(i * 1.047) * r * 0.35, z, true, 8));
  }
  return { steel: mergeGeometries(steel.map((g) => g.toNonIndexed())), rubber: mergeGeometries(rubber.map((g) => g.toNonIndexed())) };
}

const flameVertex = /* glsl */ `
  uniform float uInner, uLong; varying vec2 vAt; varying float vEdge;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vAt = vec2(position.x, uv.x);
    // The core swells and narrows a little, once for every diamond
    float beat = (position.x * uLong - 0.5) / 1.75;
    float round = 1.0 - uInner * 0.2 * (0.5 + 0.5 * cos(beat * 6.2832)) * exp(-position.x * 3.0);
    vec4 eye = modelViewMatrix * vec4(position.x, position.yz * round, 1.0);
    vEdge = abs(dot(normalize(normalMatrix * normal), normalize(-eye.xyz)));
    gl_Position = projectionMatrix * eye;
  }`;
/** x runs from 0 at the engine to 1 at the end. Where the shock waves in the exhaust meet, the flame is narrow and bright. */
const flameFragment = /* glsl */ `
  uniform float uT, uPower, uGreen, uInner, uLong, uCold; varying vec2 vAt; varying float vEdge;
  float h(float n) { return fract(sin(n * 91.7) * 43758.5); }
  float n1(float x) { float i = floor(x), f = fract(x); return mix(h(i), h(i + 1.0), f * f * (3.0 - 2.0 * f)); }
  void main() {
    float x = vAt.x, metres = x * uLong;
    float flick = 0.9 + 0.1 * n1(uT * 27.0 - metres * 1.7);
    float fade = pow(max(0.0, 1.0 - x), 1.8) * smoothstep(0.0, 0.02, x);
    // Each diamond starts bright and melts into the next one
    float beat = fract((metres - 0.5) / 1.75);
    float diamond = exp(-beat * 3.2) * smoothstep(0.0, 0.16, beat) * 1.5 * exp(-metres * 0.21) * smoothstep(0.3, 0.7, metres);
    vec3 outer = mix(vec3(0.34, 0.36, 1.0), vec3(1.0, 0.4, 0.14), smoothstep(0.08, 0.7, x));
    vec3 inner = mix(vec3(1.0, 0.86, 0.72), vec3(1.0, 0.55, 0.24), smoothstep(0.0, 0.6, x));
    // Hydrogen burns blue, and violet where it thins out
    outer = mix(outer, mix(vec3(0.16, 0.42, 1.0), vec3(0.62, 0.2, 1.0), smoothstep(0.1, 0.8, x)) * 1.5, uCold);
    inner = mix(inner, mix(vec3(0.42, 0.74, 1.0), vec3(0.36, 0.36, 1.0), smoothstep(0.0, 0.45, x)), uCold);
    float power = uPower * (0.35 + 0.65 * uPower);
    vec3 c = mix(outer * 0.26 * fade, inner * fade * (0.34 + 1.15 * diamond), uInner);
    c = mix(c, vec3(0.25, 1.0, 0.42) * fade * (1.1 + diamond), uGreen);
    // Soft at the sides, as a round body of light is
    gl_FragColor = vec4(c * flick * power * (uInner > 0.5 ? vEdge * vEdge * (0.4 + 0.6 * vEdge) : pow(vEdge, 2.2)), 0.0);
    #include <colorspace_fragment>
    // Light only adds up; the blue one also covers a little, or it would be white in front of a bright cloud
    gl_FragColor.a = uCold * 0.85 * min(1.0, max(gl_FragColor.b, gl_FragColor.r));
  }`;

const COLD = new THREE.Color(0.36, 0.55, 1);

/** A soft round glow, drawn once and used for every lamp. */
export function glowPicture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const pen = c.getContext('2d')!;
  const g = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, a] of [[0, 1], [0.1, 0.7], [0.25, 0.32], [0.55, 0.07], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  pen.fillStyle = g;
  pen.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** False colours for a warm thing, from cold to hot: the same steps as the heat view of the satellite. */
export const HEAT = /* glsl */ `
  vec3 heatColour(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c = mix(vec3(0.02, 0.01, 0.09), vec3(0.33, 0.03, 0.45), smoothstep(0.0, 0.28, t));
    c = mix(c, vec3(0.88, 0.16, 0.22), smoothstep(0.25, 0.52, t));
    c = mix(c, vec3(1.0, 0.62, 0.08), smoothstep(0.5, 0.76, t));
    return mix(c, vec3(1.0, 0.98, 0.82), smoothstep(0.74, 1.0, t));
  }`;

/** The lamps of the hangar, which go with the jet wherever it flies. The light of the place only adds a little. */
const OWN = /* glsl */ `
  irradiance *= uScene;
  reflectedLight.directDiffuse *= uScene;
  reflectedLight.directSpecular *= uScene;
  if (uOwn > 0.0) {
    vec3 upwards = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    irradiance += mix(vec3(0.0103, 0.0130, 0.0194), vec3(0.337, 0.468, 0.686), 0.5 + 0.5 * dot(normal, upwards)) * 0.9 * uOwn * uTint;
    IncidentLight lamp;
    lamp.visible = true;
    lamp.color = vec3(0.624, 0.745, 1.0) * 1.5 * uOwn * uTint;
    lamp.direction = normalize((viewMatrix * vec4(6.0, 20.0, 9.0, 0.0)).xyz);
    RE_Direct(lamp, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    lamp.color = vec3(0.347, 0.539, 1.0) * 0.95 * uOwn * uTint;
    lamp.direction = normalize((viewMatrix * vec4(26.0, 7.0, -14.0, 0.0)).xyz);
    RE_Direct(lamp, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    lamp.color = vec3(0.62, 0.75, 1.0) * uFace;
    lamp.direction = normalize(vec3(-0.45, 0.75, 1.0));
    RE_Direct(lamp, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }
  #include <lights_fragment_maps>
  radiance *= uTint;`;

/** What makes one jet different from another. Everything else, from the wheels to the glow of hot metal, they share. */
export interface Plan {
  skin: { map: THREE.Texture; roughness: THREE.Texture; bumps: THREE.Texture };
  /** How much the metal shines, and how deep the seams look. */
  metal: number;
  painted: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  black: THREE.BufferGeometry;
  hot: THREE.BufferGeometry | null;
  /** Things deep inside the engines, and what glows there. */
  deep: THREE.BufferGeometry;
  burners: THREE.BufferGeometry;
  bays: readonly Bay[];
  legs: readonly (readonly [s: number, z: number, y: number, wheels: readonly number[], r: number, fork: number])[];
  doors: readonly (readonly [s: number, z: number, long: number, high: number, y: number])[];
  /** The mouths of the engines, and how high and wide the fire is in them. */
  fire: { x: number; y: number; z: number; high: number; wide: number; long: number };
  /** The fire turns blue and violet when it is pushed hard. */
  blue: boolean;
  tips: readonly [s: number, y: number, z: number];
}
type Bay = readonly [s: number, z: number, long: number, wide: number, y: number];

function blackbird(): Plan {
  const small = bits();
  // What is deep inside the engines: fan blades in front, and the ring of burners at the back
  const deep: THREE.BufferGeometry[] = [];
  const burners: THREE.BufferGeometry[] = [];
  for (const side of [1, -1]) {
    deep.push(plain(new THREE.CircleGeometry(0.66, 30).rotateY(-Math.PI / 2), 18.15, 0, side * ENGINE.z), plain(new THREE.CircleGeometry(0.62, 30).rotateY(Math.PI / 2), 26.65, 0, side * ENGINE.z));
    for (const r of [0.2, 0.36, 0.52]) burners.push(plain(new THREE.TorusGeometry(r, 0.022, 6, 36).rotateY(Math.PI / 2), 26.75, 0, side * ENGINE.z));
    for (let i = 0; i < 8; i++) burners.push(plain(new THREE.BoxGeometry(0.03, 0.62, 0.02).translate(0, 0.31, 0).rotateX((i * Math.PI) / 4), 26.76, 0, side * ENGINE.z));
  }
  const under = -0.7 * wingThick(2.42) - 0.03;
  return {
    skin: skin(), metal: 0.32, painted: body(), glass: mergeGeometries([windows(), small.clear].map(bare)), black: small.black, hot: flaps(),
    deep: mergeGeometries(deep), burners: mergeGeometries(burners),
    bays: [[8.6, 0, 1.9, 0.72, lowAt(8.6, 0) - 0.03], [17.7, 2.42, 2.1, 1.35, under], [17.7, -2.42, 2.1, 1.35, under]],
    legs: [[8.3, 0, -0.35, [-0.17, 0.17], 0.33, 0.5], [17.6, 2.55, -0.02, [-0.36, 0, 0.36], 0.36, 0.9], [17.6, -2.55, -0.02, [-0.36, 0, 0.36], 0.36, 0.9]],
    doors: [[8.6, 0.42, 1.9, 0.55, -0.4], [8.6, -0.42, 1.9, 0.55, -0.4], [17.7, 1.72, 2.1, 0.95, -0.35], [17.7, -1.72, 2.1, 0.95, -0.35]],
    fire: { x: ENGINE.back, y: 0, z: ENGINE.z, high: 1, wide: 1, long: 1 }, blue: false, tips: [24.6, 0.05, 8.5],
  };
}
/** Only places and directions, so that shapes of every kind fit together. */
export const bare = (g: THREE.BufferGeometry) => {
  const h = g.index ? g.toNonIndexed() : g;
  for (const name of Object.keys(h.attributes)) if (name !== 'position' && name !== 'normal') h.deleteAttribute(name);
  return h;
};

export const buildJet = () => assemble(blackbird());
export function assemble(plan: Plan) {
  const group = new THREE.Group();
  const { map, roughness, bumps } = plan.skin;
  const { fire } = plan;
  const u = { uHeat: { value: 0 }, uWarm: { value: 0 }, uOwn: { value: 0 }, uScene: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uFace: { value: 0 } };
  /** Everything painted can also be seen in the heat view, and its hottest edges start to glow. */
  const warm = (m: THREE.MeshStandardMaterial, base = 0) => {
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, u);
      const own = base ? `${base.toFixed(2)}` : 'hot';
      shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${base ? '' : 'attribute float hot;'} varying float vHot;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvHot = ${own};`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform float uHeat, uWarm, uOwn, uScene, uFace; uniform vec3 uTint; varying float vHot;\n${HEAT}`)
        .replace('#include <lights_fragment_maps>', OWN)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += mix(vec3(0.55, 0.045, 0.012), vec3(1.0, 0.24, 0.05), smoothstep(0.8, 1.0, vHot)) * pow(max(0.0, vHot - 0.6) * 2.5, 2.6) * uWarm * ${base ? '0.5' : '(0.12 + 5.0 * dot(diffuseColor.rgb, vec3(0.33)))'};`)
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif (uHeat > 0.0) gl_FragColor.rgb = mix(gl_FragColor.rgb, heatColour((0.25 + vHot * 0.75) * (0.55 + 0.45 * uWarm) + 0.1 * dot(gl_FragColor.rgb, vec3(0.33))), uHeat);');
    };
    m.customProgramCacheKey = () => `blackbird${base}`;
    return m;
  };
  const paint = warm(new THREE.MeshStandardMaterial({ map, roughnessMap: roughness, normalMap: bumps, normalScale: new THREE.Vector2(0.75, 0.75), roughness: 1, metalness: plan.metal }));
  const glass = warm(new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.06, metalness: 0.9 }), 0.45);
  const steel = warm(new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.35, metalness: 0.8 }), 0.35);
  const rubber = warm(new THREE.MeshStandardMaterial({ color: 0x70747a, roughness: 0.75, metalness: 0.2 }), 0.3);
  const dark = warm(new THREE.MeshStandardMaterial({ color: 0x101115, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide }), 0.3);
  const add = (into: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    into.add(mesh);
    return mesh;
  };
  add(group, plan.painted, paint);
  add(group, plan.glass, glass);
  add(group, plan.black, dark);
  const metal = warm(new THREE.MeshStandardMaterial({ color: 0x574e48, roughness: 0.5, metalness: 0.85 }), 0.92);
  if (plan.hot) add(group, plan.hot, metal);
  const bay = add(group, bays(plan.bays), dark);
  bay.castShadow = false;
  add(group, plan.deep, dark);
  const ember = new THREE.MeshBasicMaterial({ color: 0 });
  add(group, plan.burners, ember);

  /* wheels */
  const legs = plan.legs.map(([s, z, y, wheels, r, fork]) => {
    const hinge = new THREE.Group();
    hinge.position.set(s - MID, y, z);
    const { steel: a, rubber: b } = leg([...wheels], r, STANDS + y, fork);
    add(hinge, a, steel);
    add(hinge, b, rubber);
    group.add(hinge);
    return { hinge, z };
  });
  // Doors that hang beside the legs
  const doors = plan.doors.map(([s, z, long, high, y]) => {
    const hinge = new THREE.Group();
    hinge.position.set(s - MID, y, z);
    add(hinge, new THREE.BoxGeometry(long, high, 0.035).translate(0, -high / 2, 0), dark);
    group.add(hinge);
    return { hinge, side: Math.sign(z), main: Math.abs(z) > 1 };
  });

  /* fire */
  const spot = glowPicture();
  const uT = { value: 0 };
  const uPower = { value: 0 };
  const uGreen = { value: 0 };
  const uCold = { value: 0 };
  const flames = [1, -1].flatMap((side) => [0, 1].map((inner) => {
    const long = (inner ? 11 : 13) * fire.long;
    const g = new THREE.CylinderGeometry(inner ? 0.5 : 0.68, inner ? 0.12 : 0.36, 1, 32, 72, true).rotateZ(Math.PI / 2).translate(0.5, 0, 0);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uT, uPower, uGreen, uInner: { value: inner }, uCold, uLong: { value: long } }, vertexShader: flameVertex, fragmentShader: flameFragment, transparent: true, depthWrite: false, side: inner ? THREE.FrontSide : THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
    m.position.set(fire.x - 0.5, fire.y, side * fire.z);
    m.userData.long = long;
    m.renderOrder = 6;
    m.frustumCulled = false;
    group.add(m);
    return m;
  }));
  const flare = (colour: number, size: number, x: number, y: number, z: number) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot, color: colour, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    s.renderOrder = 7;
    group.add(s);
    return s;
  };
  // Seen from behind, the fire fills the mouth of the engine
  const mouths = [1, -1].map((side) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.78, 32).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: spot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    m.position.set(fire.x - 0.9, fire.y, side * fire.z);
    m.scale.set(1, fire.high, fire.wide);
    m.renderOrder = 6;
    group.add(m);
    return m;
  });
  const glares = [1, -1].map((side) => flare(0xffa060, 5, fire.x + 0.5, fire.y, side * fire.z));
  // The glow must not end in a straight line where it meets the ground
  glares.forEach((g) => (g.material.depthTest = false));
  const tip = plan.tips;
  const lamps = [flare(0xff3b30, 1.1, tip[0] - MID, tip[1], tip[2]), flare(0x38ff84, 1.1, tip[0] - MID, tip[1], -tip[2]), flare(0xff4030, 1.6, 15 - MID, -0.75, 0), flare(0xfff2d8, 3.4, 8.2 - MID, -1.2, 0)];

  const jet = {
    group, u, materials: [paint, glass, steel, rubber, dark, metal], flames, lamps,
    /** What the jet mirrors. */
    mirror(map: THREE.Texture | null, strength = 1) {
      jet.materials.forEach((m) => {
        m.envMap = map;
        m.envMapIntensity = strength;
        m.needsUpdate = true;
      });
    },
    /** How much of the hangar's light goes with it, how much of the light of the place it takes, and in which tone. `face` is a soft light from beside the camera, so its side is never only a dark shape. */
    own(own: number, scene: number, tint?: THREE.Color, face = 0) {
      u.uFace.value = face;
      u.uOwn.value = own;
      u.uScene.value = scene;
      u.uTint.value.set(1, 1, 1);
      if (tint) u.uTint.value.copy(tint);
    },
    /** 1 is down, 0 is up and gone. */
    wheels(k: number) {
      bay.visible = k > 0.02;
      legs.forEach(({ hinge, z }) => {
        hinge.visible = k > 0.02;
        const turn = (1 - smoothstep(k, 0.15, 0.95)) * 1.5;
        if (z) hinge.rotation.x = Math.sign(z) * turn;
        else hinge.rotation.z = -turn;
      });
      doors.forEach(({ hinge, side, main }) => {
        const open = main ? smoothstep(k, 0, 0.3) : smoothstep(k, 0, 0.4);
        hinge.visible = k > 0.02;
        hinge.rotation.x = side * (1 - open) * (Math.PI / 2);
      });
    },
    /** `power` is the afterburner from 0 to 1, `green` the flash when it lights, `embers` how hot it still is inside. */
    /** Beyond 1 the fire only gets longer. */
    burn(t: number, hard: number, green = 0, embers = hard) {
      uT.value = t;
      const power = Math.min(1, hard);
      uCold.value = plan.blue ? smoothstep(hard, 0.75, 1.25) : 0;
      const cold = uCold.value * 0.92;
      embers = Math.min(1, embers);
      uPower.value = Math.max(power, green);
      uGreen.value = green / Math.max(0.001, Math.max(power, green));
      flames.forEach((f) => {
        f.visible = uPower.value > 0.01;
        const long = (f.userData.long as number) * (0.35 + 0.65 * Math.max(hard, green * 0.45));
        f.scale.set(long, fire.high, fire.wide);
        ((f.material as THREE.ShaderMaterial).uniforms.uLong as { value: number }).value = long;
      });
      glares.forEach((g) => {
        g.material.color.setRGB(1, 0.6, 0.34).lerp(COLD, cold).lerp(new THREE.Color(0.3, 1, 0.45), uGreen.value);
        g.material.opacity = 0.45 * power + green;
        g.scale.setScalar(4 + 2 * power + 5 * green);
      });
      mouths.forEach((m) => m.material.color.setRGB(1, 0.72, 0.5).lerp(COLD, cold).lerp(new THREE.Color(0.3, 1, 0.45), uGreen.value).multiplyScalar(2.2 * uPower.value));
      ember.color.setRGB(1, 0.38, 0.1).lerp(COLD, cold).multiplyScalar(0.03 + 1.5 * embers);
    },
    lights(t: number, on: number, landing = 0) {
      lamps[0]!.material.opacity = lamps[1]!.material.opacity = 0.75 * on;
      lamps[2]!.material.opacity = (t % 1.3 < 0.12 ? 1 : 0.08) * on;
      lamps[3]!.material.opacity = landing;
    },
    dispose() {
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!(o instanceof THREE.Sprite)) m.geometry?.dispose?.();
        (m.material as THREE.Material | undefined)?.dispose?.();
      });
      [map, roughness, bumps, spot].forEach((t) => t.dispose());
    },
  };
  jet.burn(0, 0);
  jet.lights(0, 0);
  return jet;
}
export type Jet = ReturnType<typeof buildJet>;
/** Only its shape, without paint or wheels, for the satellite's deep scan. */
export const jetShape = () => [bare(body()), bare(windows())];
