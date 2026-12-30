import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { assemble, bare, both, buildJet, fine, jetShape, MID, nearEdge, onFin, onPod, onTop, painter, POD, sheet, through, type Jet, type Plan, type Spot, type Way } from './jet';
import type { Plane } from '../../blackbird';

/*
 * The Darkstar, the jet that was made up for "Top Gun: Maverick", drawn freely after the film and built from the parts of the SR-71:
 * the same wheels, cockpit and way of painting. One long wedge with its two engines side by side under the tail.
 * As with the SR-71, the nose looks to -x, y is 0 at the sharp edge, and s counts the metres from the tip of the nose.
 */

const { clamp, degToRad, lerp, smoothstep } = THREE.MathUtils;

const END = 29.3;
const edge = through([[0, 0.03], [1, 0.2], [3, 0.55], [6, 0.98], [10, 1.45], [14, 2.0], [18, 2.75], [22, 3.2], [26, 3.15], [END, 2.75]]);
const back = through([[0, 0.02], [1, 0.14], [3, 0.42], [4.2, 0.62], [5.2, 0.92], [6.4, 1.12], [8, 1.17], [11, 1.12], [16, 1.08], [22, 0.98], [26, 0.76], [END, 0.42]]);
const belly = through([[0, 0.02], [1, 0.1], [3, 0.27], [7, 0.45], [12, 0.55], [20, 0.55], [26, 0.42], [END, 0.3]]);
const core = through([[0, 0.02], [1, 0.14], [3, 0.38], [6, 0.68], [9, 0.8], [14, 1.0], [20, 1.55], [26, 2.0], [END, 2.1]]);
/** Flat sides that meet along the spine, softened a little: more a cut stone than a tube. */
function topAt(s: number, z: number) {
  const [w, r, h] = [edge(s), core(s), back(s)];
  const a = Math.abs(z);
  const roof = a < r ? h * (1 - (a / r) ** 1.7) ** 0.72 : 0;
  return both(roof, 0.42 * h * Math.max(0, 1 - a / w) ** 0.9);
}
function lowAt(s: number, z: number) {
  const a = Math.abs(z);
  const w = edge(s);
  return -belly(s) * Math.max(0, 1 - (a / w) ** 3) ** 0.8;
}

/* the wing: swept hard at first, then less */
const TIP = 8.2;
const lead = through([[1.2, 11], [2, 14.2], [3, 17.3], [4.6, 20.9], [6.4, 23.7], [TIP, 26.1]]);
const trail = through([[1.2, 28.9], [2.7, 28.8], [4.4, 27.5], [6.2, 27.8], [TIP, 28.3]]);
const thick = (z: number) => lerp(0.36, 0.045, clamp((z - 1.4) / (TIP - 1.4), 0, 1) ** 0.75);
const wing = (c: number) => (c < 0.45 ? 1 - (1 - c / 0.45) ** 1.6 : 1 - ((c - 0.45) / 0.55) ** 1.5);

/* the engines: one flat box for each, with a slanted mouth under the wing */
const BOX = { z: 1.22, y: -0.42, wide: 1.1, high: 0.66, front: 14.6, back: 29.7 } as const;
/** A rectangle with soft corners; `a` goes round it once from 0 to 1. */
const around = (a: number, wide: number, high: number) => {
  const t = a * Math.PI * 2;
  const [c, s] = [Math.cos(t), Math.sin(t)];
  return [Math.sign(s) * Math.abs(s) ** 0.42 * high, Math.sign(c) * Math.abs(c) ** 0.42 * wide] as const;
};
const swell = through([[BOX.front, 0.9], [17, 1], [25, 1], [28, 0.94], [BOX.back, 0.84]]);

/* the fins: they lean outwards */
const FIN = { z: 2.75, from: 0.3, to: 2.75, lean: 24 } as const;
const finFront = (y: number) => 23.9 + 2.9 * ((y - FIN.from) / (FIN.to - FIN.from));
const finBack = (y: number) => 28.5 + 0.75 * ((y - FIN.from) / (FIN.to - FIN.from));

let painted: Plan['skin'] | null = null;
function skin() {
  if (painted) return painted;
  const { paint, rough, high, random, mz, spot, trace, gap, plate, rivets, teeth, door, streaks, shade, done } = painter('#1a1d24', 104);
  const { pen } = paint;
  // Few seams, and those run in zigzags: every straight edge would send a radar back
  const frames = [2.4, 4.0, 6.9, 9.2, 11.6, 14.1, 16.7, 19.4, 22.2, 25, 27.6];
  for (const under of [0, 1]) for (const side of [1, -1]) {
    const way: Way = (s, z) => spot(onTop(s, z * side, under));
    const on = (z: number, c: number) => way(lerp(lead(z), trail(z), c), z);
    const share = [0, 0.34, 0.7, 1];
    for (let i = 0; i < frames.length - 1; i++) for (let j = 0; j < 3; j++) {
      const [a, b, p, q] = [frames[i]!, frames[i + 1]!, share[j]!, share[j + 1]!];
      plate([way(a, p * edge(a)), way(b, p * edge(b)), way(b, q * edge(b)), way(a, q * edge(a))], 0.9);
    }
    for (const s of frames) {
      const saw = Array.from({ length: 7 }, (_, i) => way(s + (i % 2 ? 0.34 : 0), (i / 6) * edge(s)));
      gap(saw, 1.2, 0.85);
      saw.slice(1).forEach((p, i) => rivets(saw[i]!, p, 5));
    }
    gap(Array.from({ length: 50 }, (_, i) => way(3 + i / 2, 0.7 * edge(3 + i / 2))), 1.1, 0.65);
    const ribs = [2.6, 3.6, 4.7, 5.8, 6.9, 8.1];
    for (let i = 0; i < ribs.length - 1; i++) for (const [p, q] of [[0, 0.3], [0.3, 0.68], [0.68, 1]] as const) {
      const [a, b] = [ribs[i]!, ribs[i + 1]!];
      plate([on(a, p), on(a, q), on(b, q), on(b, p)], 1);
    }
    for (const z of ribs) gap([on(z, 0.02), on(z + 0.12, 0.3), on(z, 0.68), on(z, 1)], 1, 0.55);
    for (const c of [0.3, 0.68]) gap(Array.from({ length: 11 }, (_, i) => on(2.4 + i * 0.57, c + (i % 2 ? 0.035 : 0))), 1.1, 0.7);
    // Tiles that bear the heat, along everything that meets the air first
    const tiles = (n: number, at: (k: number) => [number, number], z0: number) => {
      for (let i = 0; i < n; i++) {
        const [a, b] = [at(i / n), at((i + 1) / n)];
        const inner = (p: [number, number]): [number, number] => way(p[0] + 0.5, Math.max(0, p[1] - z0));
        const four = [way(...a), way(...b), inner(b), inner(a)];
        pen.fillStyle = `rgba(4,5,8,${0.42 + random() * 0.2})`;
        trace(pen, four, true);
        pen.fill();
        rough.pen.fillStyle = 'rgba(0,176,0,0.6)';
        trace(rough.pen, four, true);
        rough.pen.fill();
        gap(four, 0.8, 0.6, true);
      }
    };
    tiles(26, (k) => { const s = lerp(0.3, 13.6, k); return [s, edge(s)]; }, 0.2);
    tiles(18, (k) => { const z = lerp(2.2, TIP, k); return [lead(z), z]; }, 0.12);
    teeth((k) => on(lerp(2.9, 8, k), 1), (k) => { const z = lerp(2.9, 8, k); return way(trail(z) - 0.5, z); }, 9);
    gap([way(28.4, 2.95), way(26.6, 2.95), way(25.9, 5.2), way(27.6, 5.2)], 2.6, 1);
    gap([way(27.7, 5.4), way(26.2, 5.4), way(26.9, 7.7), way(28.1, 7.7)], 2.6, 1);
    for (const [s, z, w, h] of [[7.6, 0.55, 1.1, 0.36], [10.1, 0.62, 1.1, 0.4], [12.6, 0.8, 1, 0.5], [17.4, 1.2, 1.1, 0.6], [20.6, 1.7, 1, 0.6], [23, 0.4, 1.2, 0.5]] as const) door(way, s, z, w, h);
    if (under) for (const z of [0.05, 2.4]) shade(way(14.6, 0)[0], Math.min(way(0, z)[1], way(0, z + 0.4)[1]), 900, 0.4 * mz, [[0, 0.4], [0.5, 0.55], [1, 0.4]]);
    // Metal that has been hot
    shade(way(24.5, 0)[0], Math.min(way(0, 0)[1], way(0, 2.7)[1]), way(29.3, 0)[0] - way(24.5, 0)[0], 2.7 * mz, [[0, 0], [0.6, 0.16], [1, 0.5]], false, '98,84,92');
    pen.strokeStyle = 'rgba(150,156,170,0.32)';
    pen.lineWidth = 1.4;
    trace(pen, Array.from({ length: 40 }, (_, i) => { const s = 0.3 + (i / 39) * 13; return way(s, edge(s) * 0.985); }));
    pen.stroke();
    streaks(150, () => way(random() * 28, random() * 8), 0.8);
  }
  /* The engines, unrolled */
  {
    const way: Way = (s, a) => spot(onPod(s, a));
    const rings = [15.7, 17.3, 19.2, 21.2, 23.2, 25.1, 26.8, 28.1, 28.9];
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 8; j++) plate([way(rings[i]!, j / 8), way(rings[i + 1]!, j / 8), way(rings[i + 1]!, (j + 1) / 8), way(rings[i]!, (j + 1) / 8)], 0.9);
    for (const s of rings) gap(Array.from({ length: 17 }, (_, i) => way(s + (i % 2 ? 0.2 : 0), i / 16)), 1.2, 0.8);
    for (let j = 0; j < 8; j++) gap([way(15.7, j / 8), way(28.9, j / 8)], 0.9, 0.5), rivets(way(15.7, j / 8 + 0.01), way(28.9, j / 8 + 0.01), 5);
    const [x, y] = way(23.6, 0);
    shade(x, y, way(28.95, 0)[0] - x, POD.tall * mz, [[0, 0], [0.5, 0.2], [0.8, 0.5], [1, 0.62]], false, '112,96,104');
    shade(way(26.6, 0)[0], y, way(28.6, 0)[0] - way(26.6, 0)[0], POD.tall * mz, [[0, 0], [0.5, 0.42], [1, 0]], false, '72,74,140');
    streaks(110, () => way(15.7 + random() * 11, random()));
  }
  for (const other of [false, true]) {
    const way: Way = (s, y) => spot(onFin(s, y, other));
    const on = (y: number, c: number) => way(lerp(finFront(y), finBack(y), c), y);
    for (const [a, b] of [[0.8, 1.5], [1.5, 2.15], [2.15, 2.75]] as const) for (const [p, q] of [[0, 0.3], [0.3, 0.7], [0.7, 1]] as const) plate([on(a, p), on(a, q), on(b, q), on(b, p)], 1.1);
    for (const y of [1.5, 2.15]) gap([on(y, 0), on(y + 0.08, 0.3), on(y, 0.7), on(y, 1)], 1, 0.6);
    gap([on(0.8, 0), on(0.8, 1)], 2.6, 1);
    gap([on(0.85, 0.7), on(2.7, 0.7)], 1.2, 0.7);
    teeth((k) => on(lerp(0.9, 2.7, k), 0), (k) => { const y = lerp(0.9, 2.7, k); return way(finFront(y) + 0.5, y); }, 5);
    pen.save();
    const [x, y] = spot(onFin(27.1, 1.42, other));
    pen.translate(x, y);
    pen.rotate(other ? Math.PI : 0);
    pen.fillStyle = 'rgba(150,164,190,0.85)';
    pen.font = '700 30px "Hanken Grotesk Variable", sans-serif';
    pen.textAlign = 'center';
    pen.fillText('SP10', 0, 0);
    pen.restore();
  }
  // The edge of the canopy, and the door for the tanker's boom
  const top: Way = (s, z) => spot(onTop(s, z, 0));
  for (const side of [1, -1]) gap([top(4.5, 0), top(4.9, 0.6 * side), top(7.1, 0.7 * side), top(7.6, 0)], 1.5, 0.95);
  pen.strokeStyle = 'rgba(200,208,222,0.7)';
  pen.lineWidth = 1.4;
  trace(pen, [top(12.9, -0.24), top(13.9, -0.24), top(13.9, 0.24), top(12.9, 0.24)], true);
  pen.stroke();
  high.pen.globalAlpha = 1;
  return (painted = done());
}

function body() {
  const parts: THREE.BufferGeometry[] = [];
  for (const under of [0, 1]) parts.push(sheet(fine(56), fine(110), (u, v) => {
    const s = END * lerp(v ** 1.4, v, 0.45);
    const w = edge(s);
    const z = w * Math.sin((u * 2 - 1) * (Math.PI / 2)) * 0.9999;
    const hot = clamp(1.1 * Math.exp(-s / 2.4) + 0.72 * nearEdge(w - Math.abs(z)) + 0.32, 0, 1);
    return { p: [s, under ? lowAt(s, z) : topAt(s, z), z], uv: onTop(s, z, under), hot };
  }, () => [0, under ? -1 : 1, 0]));
  // The blunt end between the engines
  parts.push(sheet(24, 4, (u, v) => {
    const z = edge(END) * (u * 2 - 1) * 0.9999;
    return { p: [END, lerp(lowAt(END, z), topAt(END, z), v), z], uv: [0.004, 0.004], hot: 0.8 };
  }, () => [1, 0, 0]));
  for (const side of [1, -1]) for (const under of [0, 1]) parts.push(sheet(fine(26), fine(34), (u, v) => {
    const z = lerp(1.2, TIP, Math.sin((v * Math.PI) / 2) ** 0.85);
    const c = u ** 1.5;
    const s = lerp(lead(z), trail(z), c);
    // The tips hang down a little
    const y = thick(z) * wing(c) * (under ? -0.6 : 1) - 0.3 * smoothstep(z, 4, TIP) ** 1.5;
    return { p: [s, y, z * side], uv: onTop(s, z * side, under), hot: clamp(0.34 + 0.72 * nearEdge(s - lead(z)), 0, 1) };
  }, () => [0, under ? -1 : 1, 0]));
  for (const side of [1, -1]) {
    const round = (f: (v: number) => [s: number, k: number, hot: number], rows: number, inside = false, uv = true) => parts.push(sheet(fine(56), rows, (u, v): Spot => {
      const [s, k, hot] = f(v);
      const [y, z] = around(u, BOX.wide * k, BOX.high * k);
      // The mouth is slanted: its lower lip stands further back
      const slant = (0.5 - (0.5 * y) / BOX.high) * 1.9 * (1 - smoothstep(s, BOX.front, BOX.front + 3.4)) - (0.5 + (0.5 * y) / BOX.high) * 0.25 * smoothstep(s, 28.6, BOX.back);
      return { p: [s + slant, BOX.y + y, side * (BOX.z + z)], uv: uv ? onPod(Math.min(28.9, s - 0.1), u) : [0.004, 0.004], hot };
    }, (_, y, z) => (inside ? [0, BOX.y - y, side * BOX.z - z] : [0, y - BOX.y, z - side * BOX.z])));
    round((v) => { const s = lerp(BOX.front, BOX.back, v); return [s, swell(s), 0.36 + 0.5 * Math.exp(-v * 16) + 0.64 * smoothstep(v, 0.6, 0.97)]; }, fine(40));
    round((v) => [lerp(BOX.front, 18.5, v), lerp(0.9, 0.7, v ** 0.6), 0.75], 8, true, false);
    round((v) => [lerp(BOX.back, 27.2, v), lerp(0.84, 0.66, v ** 0.6), 1], 8, true, false);
  }
  for (const side of [1, -1]) for (const out of [1, -1]) parts.push(sheet(fine(20), fine(24), (u, v) => {
    const y = lerp(FIN.from, FIN.to, v);
    const s = lerp(finFront(y), finBack(y), u);
    const t = 0.1 * (1 - 0.55 * v) * wing(clamp(u, 0, 1)) * (v > 0.985 ? 0.2 : 1);
    const lean = Math.tan(degToRad(FIN.lean)) * (y - FIN.from);
    return { p: [s, y, side * (FIN.z + lean + out * t)], uv: onFin(s, y + 0.25, side * out < 0), hot: 0.4 + 0.55 * nearEdge(s - finFront(y)) };
  }, () => [0, 0, side * out]));
  const whole = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return whole;
}

/** Narrow windows: there is little glass that could bear the heat. */
function windows() {
  const parts: THREE.BufferGeometry[] = [];
  const pane = (corners: readonly [readonly [number, number], readonly [number, number], readonly [number, number], readonly [number, number]]) => {
    for (const side of [1, -1]) parts.push(sheet(8, 8, (u, v) => {
      const [a, b, c, d] = corners;
      const at = (k: 0 | 1) => lerp(lerp(a[k], b[k], u), lerp(d[k], c[k], u), v);
      const [s, z] = [at(0), at(1)];
      return { p: [s, topAt(s, z) + 0.01, z * side * 1.012], uv: [u, v] };
    }, () => [0, 1, side]));
  };
  pane([[4.75, 0.03], [5.35, 0.03], [5.5, 0.3], [5.0, 0.32]]);
  pane([[5.55, 0.33], [6.6, 0.36], [6.75, 0.52], [5.3, 0.46]]);
  return mergeGeometries(parts.map(bare));
}

function darkstar(): Plan {
  const black: THREE.BufferGeometry[] = [];
  const deep: THREE.BufferGeometry[] = [];
  const burners: THREE.BufferGeometry[] = [];
  const put = (g: THREE.BufferGeometry, s: number, y: number, z: number) => g.translate(s - MID, y, z);
  // A probe as thin as a needle, and two small aerials
  black.push(put(new THREE.CylinderGeometry(0.035, 0.008, 1.3, 10).rotateZ(-Math.PI / 2), -0.55, 0, 0));
  for (const s of [10.6, 13.2]) black.push(put(new THREE.BoxGeometry(0.4, 0.18, 0.025), s, lowAt(s, 0) - 0.08, 0));
  for (const side of [1, -1]) {
    const z = side * BOX.z;
    deep.push(put(new THREE.PlaneGeometry(BOX.wide * 1.44, BOX.high * 1.44).rotateY(-Math.PI / 2), 18.4, BOX.y, z), put(new THREE.PlaneGeometry(BOX.wide * 1.36, BOX.high * 1.36).rotateY(Math.PI / 2), 27.25, BOX.y, z));
    // Struts across the engine, which bring the fuel into the faster air
    for (let i = -2; i <= 2; i++) burners.push(put(new THREE.BoxGeometry(0.12, BOX.high * 1.2, 0.03), 27.36, BOX.y, z + i * 0.27));
    for (const y of [-0.2, 0.2]) burners.push(put(new THREE.BoxGeometry(0.1, 0.03, BOX.wide * 1.25), 27.36, BOX.y + y, z));
    // Splitters in the mouth
    for (const k of [-0.33, 0.33]) black.push(put(new THREE.BoxGeometry(2.2, BOX.high * 1.5, 0.05), 17.2, BOX.y, z + k * BOX.wide * 1.3));
  }
  const under = -thick(3) * 0.6 - 0.05;
  return {
    skin: skin(), metal: 0.42, painted: body(), glass: windows(), black: mergeGeometries(black.map(bare)), hot: null,
    deep: mergeGeometries(deep.map(bare)), burners: mergeGeometries(burners),
    bays: [[8.6, 0, 1.9, 0.66, lowAt(8.6, 0) - 0.03], [20.4, 2.95, 2.1, 1.1, under], [20.4, -2.95, 2.1, 1.1, under]],
    legs: [[8.3, 0, -0.35, [-0.17, 0.17], 0.33, 0.5], [20.3, 2.95, -0.02, [-0.36, 0, 0.36], 0.36, 0.9], [20.3, -2.95, -0.02, [-0.36, 0, 0.36], 0.36, 0.9]],
    doors: [[8.6, 0.4, 1.9, 0.55, -0.4], [8.6, -0.4, 1.9, 0.55, -0.4], [20.4, 3.5, 2.1, 0.8, -0.2], [20.4, -3.5, 2.1, 0.8, -0.2]],
    fire: { x: BOX.back - MID, y: BOX.y, z: BOX.z, high: 0.82, wide: 1.36, long: 1.25 }, blue: true, tips: [27.2, -0.3, TIP],
  };
}

export const buildPlane = (plane: Plane): Jet => (plane === 'darkstar' ? assemble(darkstar()) : buildJet());
export const shapesOf = (plane: Plane) => (plane === 'darkstar' ? [bare(body()), bare(windows())] : jetShape());
