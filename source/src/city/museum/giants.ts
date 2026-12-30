import * as THREE from 'three';
import { Massing, type Point } from '../massing';
import { hornedSkull } from './deep';
import { ease, horn, type Piece } from './kit';
import { BONE, bone, both, DARK, PALE, plate, STEEL, tone } from './trex';

/*
 * The large skeletons round the T. rex, in metres, and the pit where visitors dig one out themselves.
 * Triceratops: 9 m long at most, https://www.nhm.ac.uk/discover/dino-directory/Triceratops.html
 * Elasmosaurus: about 10.3 m long with 72 bones in its neck, https://en.wikipedia.org/wiki/Elasmosaurus
 */
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const [ROCK, SAND] = ['#4b433c', '#bd9c6d'];

/** The bones of a back along a line of points. Says where each one is. */
function backbone(m: Massing, line: Point[], long: (t: number) => number, thick: (t: number) => number, fin: (t: number) => number, wing: (t: number) => number) {
  const curve = new THREE.CatmullRomCurve3(line.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  curve.arcLengthDivisions = 500;
  const whole = curve.getLength();
  const all: { at: THREE.Vector3; t: number; r: number }[] = [];
  let i = 0;
  for (let gone = 0; gone < whole - 0.02; i++) {
    const t = gone / whole;
    const at = curve.getPointAt(t);
    const along = curve.getTangentAt(t);
    const [r, l, up, out] = [thick(t), long(t), fin(t), wing(t)];
    const place = (g: THREE.BufferGeometry) => g.rotateY(Math.atan2(-along.z, Math.hypot(along.x, along.y))).rotateZ(Math.atan2(along.y, along.x)).translate(at.x, at.y, at.z);
    m.mesh(place(new THREE.LatheGeometry([[0, -0.46], [0.92, -0.46], [1, -0.38], [0.76, 0], [1, 0.38], [0.92, 0.46], [0, 0.46]].map(([q, h]) => new THREE.Vector2(q! * r, h! * l)), 10).rotateZ(-Math.PI / 2)), 0, 0, 0, tone(i));
    if (up > 0.02) m.mesh(place(new THREE.BoxGeometry(l * 0.62, up, r * 0.34).translate(-l * 0.12, r + up / 2 - 0.02, 0)), 0, 0, 0, tone(i + 1));
    if (out > 0.02) for (const s of [-1, 1]) m.mesh(place(new THREE.CylinderGeometry(r * 0.16, r * 0.34, out, 6).rotateX(s * 1.3).translate(0, r * 0.6 + out * 0.1, s * (r * 0.5 + out * 0.45))), 0, 0, 0, tone(i + 2));
    all.push({ at, t, r });
    gone += l * 1.04;
  }
  return all;
}

/** A foot with short, wide toes. */
function foot(m: Massing, [x, y, z]: Point, toes: number, long: number) {
  for (let i = 0; i < toes; i++) {
    const a = (i / (toes - 1) - 0.5) * 1.5;
    const to = (k: number, h: number): Point => [x + Math.cos(a) * long * k, h, z + Math.sin(a) * long * k];
    bone(m, [[x, y, z + Math.sin(a) * 0.08], to(0.4, y * 0.72), to(0.62, 0.1)], [0.05, 0.036, 0.05], tone(i), 7, 5);
    bone(m, [to(0.64, 0.095), to(0.82, 0.07), to(1.02, 0.035)], [0.056, 0.05, 0.03], DARK, 7, 4);
  }
}

function triceratops(m: Massing) {
  m.box(8.6, 0.2, 2.9, 0.1, 0, 0, ROCK).box(8.3, 0.04, 2.6, 0.1, 0.19, 0, SAND);
  for (let i = 0; i < 16; i++) m.of('stone').mesh(new THREE.IcosahedronGeometry(0.08 + m.random() * 0.16, 1).scale(1.4, 0.7, 1), -3.8 + m.random() * 7.8, 0.24, (i % 2 ? 1 : -1) * (0.95 + m.random() * 0.25), i % 3 ? '#8d7352' : ROCK);
  m.of('leaf').fronds(9, 0.8, 0.12, -3.6, 0.22, 0.85, '#566a42', 0.9).fronds(9, 0.9, 0.12, 2.1, 0.22, -0.95, '#4f6440', 0.9).of();
  m.at(0, 0.2, 0, 0, (b) => {
    b.of('stone');
    const back = backbone(b, [[-3.95, 0.95, 0.3], [-3, 1.35, 0.12], [-2, 1.85, 0], [-1, 2.32, 0], [0.1, 2.52, 0], [1.1, 2.38, 0], [1.75, 2.05, 0], [2.25, 1.86, 0]],
      (t) => 0.075 + 0.11 * smoothstep(t, 0, 0.45), (t) => 0.03 + 0.1 * smoothstep(t, 0, 0.5), (t) => 0.03 + 0.3 * smoothstep(t, 0.1, 0.6) * (1 - 0.6 * smoothstep(t, 0.8, 1)), (t) => 0.3 * smoothstep(t, 0.05, 0.5) * (1 - 0.5 * smoothstep(t, 0.8, 1)));
    back.filter((v) => v.at.x > -0.75 && v.at.x < 1.75).forEach(({ at: { x, y }, r }, i, all) => {
      const t = i / (all.length - 1);
      const deep = lerp(0.95, 1.36, Math.sin(clamp(t * 1.2, 0, 1) * Math.PI * 0.6));
      const wide = lerp(0.6, 0.78, Math.sin(t * Math.PI));
      for (const s of [-1, 1]) bone(b, [[x, y + r * 0.6, s * r * 0.6], [x - 0.02, y + 0.03, s * wide * 0.62], [x - 0.06, y - deep * 0.26, s * wide], [x - 0.12, y - deep * 0.64, s * wide * 0.96], [x - 0.12, y - deep, s * wide * 0.5]], [0.05, 0.044, 0.04, 0.036, 0.02], tone(i), 6, 12, 0.7);
    });
    // Long flat hips over straight back legs
    both(b, plate([[-1.85, 2.3], [-1.5, 2.56], [-0.8, 2.74], [0.1, 2.72], [0.5, 2.5], [0.2, 2.34], [-0.5, 2.3], [-0.72, 2.12], [-1.0, 2.14], [-1.2, 2.3]], 0.06, (x) => 0.36 + 0.09 * Math.sin((x + 1.9) * 1.2)), PALE);
    for (const s of [-1, 1]) {
      const [step, z] = [s > 0 ? 0.16 : -0.14, s * 0.44];
      bone(b, [[-0.86, 2.12, s * 0.34], [-1.3, 1.82, s * 0.24], [-1.7, 1.62, s * 0.1]], [0.09, 0.05, 0.04], BONE, 8, 8);
      bone(b, [[-0.84, 2.16, s * 0.4], [-0.78 + step * 0.4, 1.75, z], [-0.72 + step * 0.7, 1.36, z], [-0.68 + step, 1.08, z]], [0.17, 0.11, 0.1, 0.16], BONE, 11, 12);
      bone(b, [[-0.68 + step, 1.05, z], [-0.82 + step, 0.72, z], [-0.92 + step, 0.36, z]], [0.14, 0.078, 0.11], PALE, 10, 10);
      foot(b, [-0.9 + step, 0.32, z], 4, 0.46);
      // The front legs bow out at the elbow
      const go = -step * 1.3;
      bone(b, [[1.0, 2.3, s * 0.6], [1.4, 1.92, s * 0.72], [1.78, 1.44, s * 0.58]], [0.1, 0.07, 0.15], PALE, 9, 10, 0.55);
      bone(b, [[1.74, 1.44, s * 0.6], [1.56 + go * 0.4, 1.18, s * 0.76], [1.4 + go * 0.7, 0.92, s * 0.8]], [0.15, 0.085, 0.13], BONE, 10, 10);
      for (const k of [-1, 1]) bone(b, [[1.4 + go * 0.7 - k * 0.03, 0.94 + (k > 0 ? 0.1 : 0), s * 0.8 + k * 0.05], [1.48 + go, 0.6, s * 0.76 + k * 0.05], [1.54 + go * 1.2, 0.27, s * 0.7 + k * 0.04]], [0.085, 0.05, 0.065], tone(k + 2), 8, 9);
      foot(b, [1.54 + go * 1.2, 0.23, s * 0.7], 5, 0.36);
    }
    for (const [x, y] of [[-0.6, 2.3], [1.3, 2.2]] as const) b.of('metal').cylinder(0.035, 0.035, y, x, 0, 0, STEEL, 10).cylinder(0.2, 0.22, 0.03, x, 0, 0, STEEL, 20);
    b.of('metal').rod([2.75, 0, 0], [2.75, 1.25, 0], 0.03, STEEL).of();
  });
  // The head hangs low, as if it is about to push
  m.at(3.0, 0.42, 0, 0, (h) => h.scaled(1.06, hornedSkull));
}

/** One flipper: an arm bone, then rows of small bones that get smaller. */
function flipper(m: Massing, from: Point, to: Point, size: number) {
  const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
  const at = (t: number, off = 0): Point => { const p = a.clone().lerp(b, t); return [p.x + off, p.y - 0.08 * t * t, p.z]; };
  bone(m, [at(0), at(0.14), at(0.3)], [0.1 * size, 0.065 * size, 0.15 * size], BONE, 9, 8, 0.6);
  for (const k of [-1, 1]) m.mesh(new THREE.SphereGeometry(0.085 * size, 12, 8).scale(1, 0.5, 0.9), ...at(0.37, k * 0.085 * size), PALE);
  for (let n = 0; n < 5; n++) for (let i = 0; i < 9 - Math.abs(n - 2); i++) {
    const t = 0.44 + i * 0.066;
    const r = 0.034 * size * (1 - i * 0.075);
    m.mesh(new THREE.SphereGeometry(r, 8, 6).scale(1, 0.6, 1.35), ...at(t, (n - 2) * 0.07 * size * (1 - (t - 0.4) * 0.8)), tone(n + i));
  }
}

function elasmosaurus(m: Massing) {
  m.of('stone');
  // Nearly seven metres of neck in one long, slow curve
  const back = backbone(m, [[-3.7, 0.05, 0.1], [-2.7, 0.2, 0], [-1.6, 0.28, 0], [-0.7, 0.24, 0], [0.5, 0.1, 0], [2, -0.1, 0.12], [3.5, 0.15, 0.3], [4.8, 0.62, 0.2], [5.7, 0.66, 0]],
    (t) => lerp(0.1, 0.155, smoothstep(t, 0, 0.25)) * (1 - 0.46 * smoothstep(t, 0.4, 1)), (t) => lerp(0.035, 0.1, smoothstep(t, 0, 0.25)) * (1 - 0.62 * smoothstep(t, 0.4, 1)), (t) => 0.2 * smoothstep(t, 0, 0.2) * (1 - 0.7 * smoothstep(t, 0.4, 0.95)), (t) => 0.16 * smoothstep(t, 0, 0.2) * (1 - 0.8 * smoothstep(t, 0.4, 0.8)));
  back.filter((v) => v.at.x > -2.3 && v.at.x < -0.35).forEach(({ at: { x, y }, r }, i, all) => {
    const t = Math.sin(((i + 0.8) / (all.length + 0.6)) * Math.PI);
    for (const s of [-1, 1]) bone(m, [[x, y + r * 0.4, s * r * 0.7], [x - 0.04, y - 0.05, s * (0.24 + 0.24 * t)], [x - 0.08, y - 0.34 * t - 0.12, s * (0.3 + 0.34 * t)], [x - 0.06, y - 0.6 * t - 0.16, s * (0.18 + 0.26 * t)]], [0.036, 0.032, 0.028, 0.014], tone(i), 6, 9, 0.8);
  });
  for (let i = 0; i < 9; i++) bone(m, [[-1.9 + i * 0.17, -0.44, -0.42], [-1.84 + i * 0.17, -0.56, 0], [-1.9 + i * 0.17, -0.44, 0.42]], [0.012, 0.03, 0.012], tone(i), 6, 8);
  // Broad plates of bone under the chest and the hips
  for (const [x, l] of [[-0.55, 0.62], [-2.4, 0.5]] as const) for (const s of [-1, 1]) m.mesh(new THREE.SphereGeometry(0.2, 16, 10).scale((l * 0.7) / 0.2, 0.14, 1), x, -0.5, s * 0.17, PALE);
  for (const s of [-1, 1]) {
    flipper(m, [-0.5, -0.38, s * 0.5], [-0.95, -0.72, s * 2.05], 1.12);
    flipper(m, [-2.35, -0.34, s * 0.42], [-2.95, -0.5, s * 1.65], 0.95);
  }
  // A small flat head, with long teeth that cross
  m.at(5.72, 0.66, 0, 0, (h) => {
    h.of('stone');
    const ring = (x: number, y: number, up: number, out: number): Point[] => Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return [x, y + Math.sin(a) * up, Math.cos(a) * out] as Point; }).reverse();
    h.loft([ring(-0.02, 0.02, 0.06, 0.07), ring(0.12, 0.05, 0.085, 0.12), ring(0.27, 0.04, 0.065, 0.1), ring(0.42, 0.005, 0.045, 0.075), ring(0.52, -0.02, 0.022, 0.04)], BONE);
    h.loft([ring(0, -0.07, 0.03, 0.1), ring(0.22, -0.12, 0.03, 0.09), ring(0.4, -0.13, 0.028, 0.068), ring(0.51, -0.12, 0.018, 0.035)], PALE);
    for (const s of [-1, 1]) {
      h.mesh(new THREE.SphereGeometry(0.036, 12, 8).scale(1.2, 1, 0.5), 0.23, 0.07, s * 0.092, '#2a211a').mesh(new THREE.SphereGeometry(0.04, 12, 8).scale(1.3, 0.7, 0.5), 0.07, 0.07, s * 0.095, '#2a211a');
      for (let i = 0; i < 9; i++) horn(h, [[0.24 + i * 0.032, -0.03 - i * 0.003, s * (0.09 - i * 0.006)], [0.255 + i * 0.032, -0.08, s * (0.1 - i * 0.006)], [0.255 + i * 0.032, -0.13, s * (0.095 - i * 0.006)]], 0.009, 0.001, '#e6d6b4', 5, 6), horn(h, [[0.25 + i * 0.032, -0.11, s * (0.084 - i * 0.006)], [0.262 + i * 0.032, -0.06, s * (0.098 - i * 0.006)], [0.262 + i * 0.032, -0.015, s * (0.1 - i * 0.006)]], 0.008, 0.001, '#e6d6b4', 5, 6);
    }
  });
  m.of();
}

/** A small plant eater that lies on its side in the sand. */
function buried(m: Massing) {
  m.of('stone');
  const back = backbone(m, [[-1.35, 0, -0.42], [-0.95, 0, -0.12], [-0.45, 0, 0.12], [0.1, 0, 0.16], [0.5, 0, -0.02], [0.78, 0, -0.28]], (t) => 0.034 + 0.03 * smoothstep(t, 0, 0.5), (t) => 0.012 + 0.02 * smoothstep(t, 0, 0.4), () => 0, () => 0);
  back.filter((v) => v.at.x > -0.36 && v.at.x < 0.42).forEach(({ at: { x, z } }, i) => {
    const t = Math.sin(((i + 1) / 15) * Math.PI);
    bone(m, [[x, 0.01, z], [x - 0.02, 0.06, z + 0.2], [x - 0.12, 0.03, z + 0.24 + 0.24 * t]], [0.013, 0.013, 0.006], tone(i), 5, 7);
  });
  for (const [a, b, c, d] of [[[-0.42, 0.02, 0.18], [-0.12, 0.05, 0.56], [-0.42, 0.03, 0.86], [-0.24, 0.02, 1.0]], [[-0.46, 0.02, 0.16], [-0.62, 0.03, 0.6], [-0.92, 0.03, 0.74], [-0.86, 0.02, 0.96]], [[0.4, 0.02, 0.1], [0.62, 0.04, 0.38], [0.84, 0.03, 0.28], [0.96, 0.02, 0.36]]] as [Point, Point, Point, Point][]) {
    bone(m, [a, b], [0.04, 0.034], BONE, 8, 6);
    bone(m, [b, c], [0.034, 0.024], PALE, 8, 6);
    for (const k of [-1, 0, 1]) bone(m, [c, [d[0] + k * 0.05, 0.02, d[2] + Math.abs(k) * -0.02]], [0.017, 0.006], tone(k + 1), 6, 5);
  }
  m.at(0.98, 0.04, -0.42, 34, (h) => {
    h.of('stone').mesh(new THREE.SphereGeometry(0.17, 18, 12).scale(1.25, 0.5, 0.92), 0, 0, 0, BONE).mesh(new THREE.SphereGeometry(0.1, 14, 10).scale(1.3, 0.6, 0.8), 0.2, 0, 0.03, PALE).mesh(new THREE.SphereGeometry(0.05, 12, 8).scale(1, 0.4, 1), 0.03, 0.072, 0.02, '#2a211a').mesh(new THREE.ConeGeometry(0.05, 0.12, 8).rotateZ(-1.9), 0.34, -0.01, 0.05, DARK);
  });
  m.of();
}

const [PIT, DEEPNESS] = [{ w: 3.7, d: 2.7, y: 0.42 }, 0.17];

export const GIANTS: Piece[] = [
  {
    id: 'triceratops', floor: 'b2', at: [-3.4, -13.1, -14], view: { far: 7.8, up: 1.85, look: 1.6, shift: 0.02, side: 0.3, tall: { part: 2.3 } }, size: [8.6, 3.2, 2.8], top: 3.5,
    build({ m, lamp }) {
      triceratops(m);
      const bite = lamp([3.0, 0.42, 0], (g) => {
        for (const x of [0.62, 0.72, 0.82]) g.mesh(new THREE.TorusGeometry(0.092 - (x - 0.62) * 0.1, 0.014, 8, 26).rotateY(Math.PI / 2 - 0.2).rotateZ(0.15), x * 1.06, (2.07 + (x - 0.62) * 0.3) * 1.06, 0.37, '#ff8a4a');
      }, { transparent: true, opacity: 0 });
      return (on, _, s) => void (bite.material.opacity = on * (0.7 + 0.3 * Math.sin(s * 3)));
    },
  },
  {
    id: 'elasmosaurus', floor: 'b2', at: [0.2, 13.5, 180], view: { far: 6.6, up: 1.7, look: 3.7, side: -0.3, shift: 0, tall: { part: 2.6 } }, size: [10.6, 5.6, 3], top: 5.6,
    build({ part }) {
      const body = part([-1, 4.35, 0], elasmosaurus);
      body.traverse((o) => (o.castShadow = false));
      const wires = part([-1, 4.35, 0], (p) => { for (const [x, y] of [[-2.6, 0.3], [-0.7, 0.34], [2.6, 0.1], [5, 0.75]] as const) p.rod([x, y, 0], [x * 0.98, 4.2, 0], 0.007, STEEL); });
      wires.traverse((o) => (o.castShadow = false));
      // It swims on its wires
      return (on, _, s) => {
        body.position.y = 4.35 + on * 0.12 * Math.sin(s * 0.9);
        body.rotation.set(on * 0.1 * Math.sin(s * 0.9 + 1), 0, on * 0.045 * Math.sin(s * 0.7));
      };
    },
  },
  {
    id: 'dig', floor: 'b2', at: [-19.4, 4.6, 90], view: { far: 2.75, up: 2.1, look: 0.62 }, size: [4, 0.9, 3], top: 1.25,
    build({ m, group, part, pointer }) {
      const { w, d, y } = PIT;
      for (const s of [-1, 1]) m.of('wood').box(w + 0.24, 0.62, 0.12, 0, 0, s * (d / 2 + 0.06), '#7a5636').box(0.12, 0.62, d, s * (w / 2 + 0.06), 0, 0, '#7a5636').box(w + 0.34, 0.05, 0.2, 0, 0.62, s * (d / 2 + 0.06), '#93693f').box(0.2, 0.05, d, s * (w / 2 + 0.06), 0.62, 0, '#93693f').of();
      m.box(w, 0.1, d, 0, y - 0.12, 0, '#8d7352');
      // Strings that mark the squares, as on a real dig
      for (const x of [-w / 6, w / 6]) m.rod([x, 0.69, -d / 2], [x, 0.69, d / 2], 0.005, '#efe6d0');
      m.rod([-w / 2, 0.69, 0], [w / 2, 0.69, 0], 0.005, '#efe6d0');
      m.at(0.1, y, -0.22, 0, buried);
      m.at(1.45, 0.67, d / 2 + 0.05, 20, (t) => t.of('wood').rod([0, 0.03, 0], [0.24, 0.03, 0], 0.018, '#c4553d').of().box(0.1, 0.03, 0.06, 0.29, 0.015, 0, '#e3d3ae'));
      const [nx, nz] = [66, 48];
      const g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2);
      const p = g.attributes.position as THREE.BufferAttribute;
      const tint = new Float32Array(p.count * 3);
      const bump = Array.from({ length: p.count }, (_, i) => { const [x, z] = [p.getX(i), p.getZ(i)]; return 0.02 * Math.sin(x * 4 + z * 2) + 0.014 * Math.sin(z * 7 - x * 3) + 0.006 * Math.sin(x * 23) * Math.cos(z * 19); });
      g.setAttribute('color', new THREE.BufferAttribute(tint, 3));
      const [dry, wet] = [new THREE.Color('#cfae7c'), new THREE.Color('#8d7049')];
      const left = new Float32Array(p.count).fill(1);
      const lay = () => {
        const c = new THREE.Color();
        for (let i = 0; i < p.count; i++) {
          p.setY(i, y - 0.06 + left[i]! * DEEPNESS + bump[i]! * (0.3 + left[i]! * 0.7));
          c.copy(wet).lerp(dry, left[i]! * 0.8 + 0.2 + bump[i]! * 5);
          tint.set([c.r, c.g, c.b], i * 3);
        }
        p.needsUpdate = g.attributes.color!.needsUpdate = true;
        g.computeVertexNormals();
      };
      const sand = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
      sand.receiveShadow = true;
      sand.frustumCulled = false;
      group.add(sand);
      lay();
      const brush = part([0, 0, 0], (b) => b.of('wood').rod([0, 0.1, 0], [0.14, 0.36, 0.1], 0.02, '#c4553d', 0.014).of('metal').cylinder(0.034, 0.04, 0.05, 0, 0.07, 0, '#b9bfc4', 14).of('fabric').cylinder(0.038, 0.062, 0.08, 0, 0, 0, '#e3d3ae', 14).of());
      const sweep = (x: number, z: number, r: number, hard: number) => {
        for (let i = 0; i < p.count; i++) {
          const near = Math.hypot(p.getX(i) - x, p.getZ(i) - z);
          if (near < r) left[i] = Math.max(0, left[i]! - hard * (1 - (near / r) ** 2));
        }
        lay();
      };
      const [plane, hit, was, back] = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -(y + 0.08)), new THREE.Vector3(), new THREE.Vector3(9, 0, 9), new THREE.Matrix4()];
      let seen: THREE.Ray | undefined;
      return (on, t, _, step) => {
        if (!t && !step) { left.fill(1); lay(); brush.position.set(1.2, y + 0.12, 0.9); seen = undefined; return; }
        if (!step) { left.fill(on > 0.5 ? 0 : 1); return lay(); }
        if (on > 0.02 && t < 9.5) {
          // Someone else does the work, in five neat rows
          const k = clamp(t / 9, 0, 0.9999) * 5;
          const [row, u] = [Math.floor(k), ease(k % 1)];
          const [x, z] = [(row % 2 ? 1 - u : u) * (w - 0.4) - w / 2 + 0.2, -d / 2 + 0.3 + row * 0.53];
          brush.position.set(x, y + 0.02, z);
          return sweep(x, z, 0.46, step * 7);
        }
        if (!pointer.ray || pointer.ray === seen) return;
        seen = pointer.ray;
        const ray = seen.clone().applyMatrix4(back.copy(group.matrixWorld).invert());
        if (!ray.intersectPlane(plane, hit) || Math.abs(hit.x) > w / 2 || Math.abs(hit.z) > d / 2) return;
        const moved = Math.min(0.4, hit.distanceTo(was));
        was.copy(hit);
        brush.position.set(hit.x, y + 0.02, hit.z);
        sweep(hit.x, hit.z, 0.34, moved * 1.7);
      };
    },
  },
];
