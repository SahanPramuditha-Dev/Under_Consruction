import * as THREE from 'three';
import { Massing, type Point } from '../massing';
import type { Finish } from '../surfaces';

/*
 * The skeleton of a Tyrannosaurus rex, bone by bone, in metres. It faces +x and stands on y = 0.
 * The proportions follow the large adult called SUE: over 12 m long, and about 4 m tall at the hip.
 */
export const BONE = '#9d8160';
export const PALE = '#b39a76';
export const DARK = '#7d6245';
const TOOTH = '#e6d6b4';
export const STEEL = '#30353a';

export const boneFinish: Finish = { bevel: 0, colours: { [BONE]: 'stone', [PALE]: 'stone', [DARK]: 'stone', [TOOTH]: 'gloss', [STEEL]: 'metal' } };

const { lerp, clamp, smoothstep } = THREE.MathUtils;
const v3 = (p: Point) => new THREE.Vector3(...p);
export const tone = (i: number) => [BONE, PALE, BONE, DARK][i % 4]!;

/** A bone along a line of points, with a thickness of its own at each. `flat` squeezes it sideways. */
export function bone(m: Massing, points: readonly Point[], radii: readonly number[], shade: string, sides = 8, steps = points.length * 4, flat = 1) {
  const curve = new THREE.CatmullRomCurve3(points.map(v3), false, 'centripetal');
  const rings: Point[][] = [];
  const [along, side, up, at] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    curve.getPoint(t, at);
    curve.getTangent(t, along);
    side.crossVectors(along, Math.abs(along.z) > 0.9 ? up.set(1, 0, 0) : up.set(0, 0, 1)).normalize();
    up.crossVectors(along, side).normalize();
    const k = t * (radii.length - 1);
    const a = Math.min(radii.length - 2, Math.floor(k));
    const r = lerp(radii[a]!, radii[a + 1]!, smoothstep(k - a, 0, 1));
    rings.push(Array.from({ length: sides }, (_, n) => {
      const turn = (-n / sides) * Math.PI * 2;
      const [c, s] = [Math.cos(turn) * r, Math.sin(turn) * r * flat];
      return [at.x + side.x * c + up.x * s, at.y + side.y * c + up.y * s, at.z + side.z * c + up.z * s] as Point;
    }));
  }
  m.loft(rings, shade);
}

/** A flat bone cut out along an outline in x and y, standing at z, with holes. */
export function plate(outline: Point[] | [number, number][], thick: number, bend: (x: number, y: number) => number, holes: [number, number][][] = [], fine = 6) {
  const smooth = (points: (readonly number[])[]) => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(points.length * fine).map((p) => new THREE.Vector2(p.x, p.y));
  const shape = new THREE.Shape(smooth(outline));
  shape.holes.push(...holes.map((h) => new THREE.Path(smooth(h))));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelSize: thick * 0.32, bevelThickness: thick * 0.32, bevelSegments: 1, curveSegments: 1 });
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - thick / 2 + bend(p.getX(i), p.getY(i)));
  g.computeVertexNormals();
  return g;
}
const mirrored = (g: THREE.BufferGeometry) => {
  const flat = (g.index ? g.toNonIndexed() : g.clone());
  const p = flat.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setZ(i, -p.getZ(i));
  // The corners go the other way round, so the outside stays outside
  for (let i = 0; i < p.count; i += 3) {
    const [x, y, z] = [p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)];
    p.setXYZ(i + 1, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2));
    p.setXYZ(i + 2, x, y, z);
  }
  flat.computeVertexNormals();
  return flat;
};
export const both = (m: Massing, g: THREE.BufferGeometry, shade: string) => {
  const other = mirrored(g);
  m.mesh(g, 0, 0, 0, shade).mesh(other, 0, 0, 0, shade);
};

const SPINE: Point[] = [[-6.7, 2.72, 0.42], [-5.6, 2.76, 0.3], [-4.2, 2.92, 0.13], [-2.6, 3.16, 0.03], [-1.2, 3.38, 0], [0, 3.46, 0], [1.1, 3.5, 0], [2.1, 3.46, 0], [2.75, 3.5, 0], [3.2, 3.76, 0], [3.55, 4.1, 0], [3.95, 4.3, 0]];
/** Where the head is fixed to the neck. */
const HEAD: Point = [4.0, 4.3, 0];

function spine(m: Massing) {
  const curve = new THREE.CatmullRomCurve3(SPINE.map(v3), false, 'centripetal');
  curve.arcLengthDivisions = 600;
  const whole = curve.getLength();
  const [at, along] = [new THREE.Vector3(), new THREE.Vector3()];
  let gone = 0;
  const back: { x: number; y: number; z: number; tilt: number; r: number }[] = [];
  for (let i = 0; gone < whole - 0.05; i++) {
    curve.getPointAt(gone / whole, at);
    curve.getTangentAt(gone / whole, along);
    const tail = smoothstep(at.x, -6.8, -0.8);
    const neck = smoothstep(at.x, 2.4, 3.9);
    const r = lerp(0.028, 0.15, tail) * (1 - 0.22 * neck);
    const long = lerp(0.12, 0.215, tail) * (1 - 0.18 * neck);
    const tilt = Math.atan2(along.y, along.x);
    const sway = Math.atan2(-along.z, Math.hypot(along.x, along.y));
    const place = (g: THREE.BufferGeometry) => g.rotateY(sway).rotateZ(tilt).translate(at.x, at.y, at.z);
    // The body of the vertebra is narrow in the middle, like a reel
    const reel = new THREE.LatheGeometry([[0, -0.46], [0.9, -0.46], [1, -0.4], [0.74, 0], [1, 0.4], [0.9, 0.46], [0, 0.46]].map(([q, h]) => new THREE.Vector2(q! * r, h! * long)), 12).rotateZ(-Math.PI / 2);
    m.mesh(place(reel), 0, 0, 0, tone(i));
    // The upright spine and the side wings shrink towards the tip of the tail
    const tall = at.x < -5 ? 0 : lerp(0.05, 0.42, smoothstep(at.x, -5, -0.6)) * (1 - 0.68 * neck);
    if (tall > 0.03) {
      const fin = new THREE.BoxGeometry(long * 0.62, tall, 0.045, 1, 2, 1);
      const p = fin.attributes.position!;
      for (let k = 0; k < p.count; k++) if (p.getY(k) > 0) p.setXYZ(k, p.getX(k) * 1.16 - 0.05 * tail, p.getY(k), p.getZ(k) * 1.7);
      fin.translate(-0.03, r + tall / 2 - 0.02, 0).computeVertexNormals();
      m.mesh(place(fin), 0, 0, 0, tone(i));
      const wide = Math.abs(at.x + 0.05) < 0.95 ? 0.16 : tall * (at.x > -0.8 && at.x < 2.8 ? 0.7 : 0.62);
      for (const s of [-1, 1]) m.mesh(place(new THREE.CylinderGeometry(0.022, 0.05, wide, 6).scale(1.5, 1, 0.8).rotateX(s * 1.25).translate(-0.02, r * 0.75 + wide * 0.12, s * (r * 0.5 + wide * 0.45))), 0, 0, 0, tone(i + 1));
    }
    // Small bones hang under the tail
    if (at.x < -1 && at.x > -5.4) m.mesh(place(new THREE.CylinderGeometry(0.03, 0.014, tall * 0.95 + 0.08, 6).scale(1.5, 1, 0.8).rotateZ(-0.45).translate(-0.1, -r - tall * 0.42, 0)), 0, 0, 0, tone(i + 2));
    if (at.x > 0.75) back.push({ x: at.x, y: at.y, z: at.z, tilt, r });
    gone += long * 1.04;
  }
  return back;
}

function ribs(m: Massing, back: ReturnType<typeof spine>) {
  back.forEach(({ x, y, r }, i) => {
    const chest = x < 2.75;
    for (const s of [-1, 1]) {
      if (chest) {
        const t = clamp((x - 0.75) / 2, 0, 1);
        // The chest is deepest just behind the arms
        const deep = lerp(0.72, 1.5, Math.sin(clamp(t * 1.15, 0, 1) * Math.PI * 0.62)) * (t > 0.86 ? 0.86 : 1);
        const wide = lerp(0.42, 0.66, Math.sin(t * Math.PI * 0.8));
        bone(m, [[x, y + r * 0.7, s * r * 0.6], [x - 0.03, y + 0.05, s * wide * 0.62], [x - 0.08, y - deep * 0.24, s * wide], [x - 0.17, y - deep * 0.62, s * wide * 0.94], [x - 0.22, y - deep, s * wide * 0.56]], [0.05, 0.042, 0.036, 0.032, 0.018], tone(i), 6, 13, 0.7);
      } else bone(m, [[x, y - r * 0.4, s * r * 0.8], [x - 0.1, y - r - 0.08, s * (r + 0.07)], [x - 0.3, y - r - 0.24, s * (r + 0.05)]], [0.034, 0.026, 0.01], tone(i), 5, 5);
    }
  });
  // Thin belly bones, in pairs that meet in the middle
  for (let i = 0; i < 11; i++) {
    const x = 0.72 + i * 0.165;
    const y = 2.2 - Math.sin(clamp(i / 9, 0, 1) * 2.2) * 0.32;
    for (const s of [-1, 1]) bone(m, [[x + 0.1, y, 0.01 * s], [x + 0.02, y + 0.05, s * 0.2], [x - 0.12, y + 0.24, s * 0.42]], [0.02, 0.022, 0.01], tone(i + 1), 5, 5);
  }
}

function hips(m: Massing) {
  // The blade of the hip, over the joint
  const blade: [number, number][] = [[-0.92, 3.3], [-0.98, 3.56], [-0.72, 3.88], [-0.2, 4.02], [0.35, 3.98], [0.74, 3.78], [0.86, 3.5], [0.68, 3.32], [0.4, 3.36], [0.28, 3.14], [0.08, 3.2], [-0.16, 3.2], [-0.3, 3.08], [-0.46, 3.3]];
  both(m, plate(blade, 0.06, (x, y) => 0.26 + 0.07 * (y - 3.3) - 0.05 * x * x), BONE);
  for (const s of [-1, 1]) {
    bone(m, [[0.24, 3.16, s * 0.27], [0.42, 2.7, s * 0.17], [0.55, 2.16, s * 0.06]], [0.1, 0.062, 0.07], PALE, 8, 9);
    bone(m, [[-0.24, 3.1, s * 0.27], [-0.5, 2.76, s * 0.16], [-0.86, 2.3, s * 0.05]], [0.09, 0.045, 0.04], BONE, 8, 9);
    m.ball(0.13, 0.02, 3.08, s * 0.33, DARK);
  }
  // The pubis ends in a large "boot"
  bone(m, [[0.2, 2.16, 0], [0.55, 2.1, 0], [0.98, 2.2, 0]], [0.04, 0.12, 0.03], PALE, 8, 9, 0.8);
}

/** One leg: the joints from the hip to the ball of the foot. */
function leg(m: Massing, s: number, knee: Point, ankle: Point, ball: Point, toesDown: number) {
  const z = s * 0.4;
  const hip: Point = [0, 3.04, z];
  bone(m, [hip, [lerp(hip[0], knee[0], 0.28) + 0.05, lerp(hip[1], knee[1], 0.28), z * 1.06], [lerp(hip[0], knee[0], 0.72) + 0.05, lerp(hip[1], knee[1], 0.72), z * 1.06], knee], [0.2, 0.15, 0.135, 0.2], BONE, 12, 14);
  bone(m, [[knee[0] + 0.02, knee[1] - 0.04, knee[2]], [lerp(knee[0], ankle[0], 0.4), lerp(knee[1], ankle[1], 0.4), knee[2]], ankle], [0.185, 0.1, 0.13], PALE, 11, 12);
  bone(m, [[knee[0] - 0.05, knee[1] - 0.1, knee[2] + s * 0.12], [lerp(knee[0], ankle[0], 0.5) - 0.02, lerp(knee[1], ankle[1], 0.5), knee[2] + s * 0.1], [ankle[0], ankle[1] + 0.08, ankle[2] + s * 0.08]], [0.06, 0.028, 0.026], DARK, 7, 9);
  m.ball(0.135, ...ankle, DARK);
  for (const k of [-1, 0, 1]) {
    bone(m, [[ankle[0], ankle[1] - 0.03, ankle[2] + k * 0.055], [lerp(ankle[0], ball[0], 0.5), lerp(ankle[1], ball[1], 0.5), ball[2] + k * 0.075], [ball[0], ball[1], ball[2] + k * 0.12]], [0.072, 0.055, 0.076], tone(k + 2), 8, 8);
    // Toes: a few short bones, then a claw
    const angle = k * 0.42;
    const long = k ? 0.6 : 0.74;
    const parts = 4;
    for (let i = 0; i < parts; i++) {
      const point = (t: number): Point => {
        const out = t * long;
        const drop = toesDown > 0 ? lerp(ball[1], 0.075, Math.min(1, t * 2.4)) : lerp(ball[1], 0.07, Math.min(1, t * 1.3)) + 0.035 * Math.sin(t * Math.PI);
        return [ball[0] + Math.cos(angle) * out + 0.04, drop, ball[2] + k * 0.12 + Math.sin(angle) * out];
      };
      const [a, b] = [point(i / parts + 0.015), point((i + 1) / parts - 0.02)];
      if (i < parts - 1) bone(m, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], [0.066 - i * 0.007, 0.042 - i * 0.004, 0.058 - i * 0.006], tone(i + k + 2), 8, 6);
      else bone(m, [a, [b[0], a[1] + 0.03, b[2]], [b[0] + 0.12 * Math.cos(angle), 0.015, b[2] + 0.12 * Math.sin(angle)]], [0.05, 0.036, 0.004], DARK, 7, 6);
    }
  }
}

function arms(m: Massing) {
  for (const s of [-1, 1]) {
    // Shoulder blade, then the famously small arm with two fingers
    bone(m, [[1.62, 3.42, s * 0.5], [2.1, 3.1, s * 0.62], [2.5, 2.72, s * 0.54], [2.72, 2.44, s * 0.4]], [0.075, 0.05, 0.06, 0.13], PALE, 8, 12, 0.5);
    bone(m, [[2.7, 2.42, s * 0.42], [2.62, 2.24, s * 0.47], [2.56, 2.06, s * 0.48]], [0.062, 0.036, 0.05], BONE, 8, 7);
    for (const k of [-1, 1]) bone(m, [[2.56, 2.05, s * 0.48 + k * 0.026], [2.67, 1.98, s * 0.47 + k * 0.022], [2.76, 1.94, s * 0.46 + k * 0.02]], [0.028, 0.02, 0.026], DARK, 6, 5);
    for (const k of [-1, 1]) {
      const z = s * 0.46 + k * 0.032;
      bone(m, [[2.77, 1.94, z], [2.84, 1.89, z + k * 0.01], [2.89, 1.83, z + k * 0.014]], [0.022, 0.015, 0.019], PALE, 6, 5);
      bone(m, [[2.89, 1.83, z + k * 0.014], [2.93, 1.79, z + k * 0.016], [2.92, 1.71, z + k * 0.016]], [0.02, 0.014, 0.002], DARK, 6, 5);
    }
  }
  bone(m, [[2.76, 2.5, -0.34], [2.86, 2.32, 0], [2.76, 2.5, 0.34]], [0.024, 0.034, 0.024], PALE, 7, 10);
}

/* The skull is drawn from its joint with the neck: x runs to the snout. It is wide at the back and narrow in front. */
const wide = (x: number, y: number) => lerp(0.36, 0.1, smoothstep(x, 0.12, 0.74)) + 0.035 * Math.sin(clamp((x - 0.7) / 0.6, 0, 1) * Math.PI) - 0.055 * smoothstep(x, 1.1, 1.42) - 0.1 * smoothstep(y, 0.2, 0.46) * (1 - 0.55 * smoothstep(x, 0.5, 1));
const CREST: [number, number][] = [[0.02, 0.36], [0.2, 0.42], [0.38, 0.45], [0.52, 0.42], [0.7, 0.4], [0.95, 0.345], [1.18, 0.26], [1.34, 0.15], [1.4, 0.03]];
const LIP: [number, number][] = [[1.36, -0.085], [1.15, -0.13], [0.92, -0.17], [0.68, -0.15], [0.5, -0.11], [0.34, -0.19], [0.12, -0.24], [-0.02, -0.14], [-0.06, 0.12]];

function skull(m: Massing) {
  const holes: [number, number][][] = [
    [[0.42, 0.3], [0.5, 0.24], [0.49, 0.12], [0.44, -0.02], [0.4, 0.1], [0.36, 0.24]],
    [[0.12, 0.28], [0.25, 0.26], [0.22, 0.12], [0.28, -0.06], [0.16, -0.1], [0.1, 0.06]],
    [[0.62, 0.25], [0.82, 0.22], [0.9, 0.08], [0.84, -0.03], [0.68, -0.03], [0.6, 0.1]],
    [[0.98, 0.14], [1.05, 0.12], [1.04, 0.03], [0.97, 0.03]],
    [[1.18, 0.14], [1.29, 0.09], [1.27, 0.03], [1.17, 0.06]],
  ];
  both(m, plate([...CREST, ...LIP], 0.045, wide, holes, 7), BONE);
  // The roof of the skull joins the two sides
  const crest = new THREE.CatmullRomCurve3(CREST.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(26);
  const over = (lift: number) => crest.map(({ x, y }) => [-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => [x, y + lift - 0.012 - 0.03 * k * k + 0.02 * Math.cos(k * 3) * smoothstep(x, 0.7, 1), k * wide(x, y)] as Point));
  const [top, under] = [over(0.012), over(-0.035)];
  m.loft(top.map((ring, i) => [...ring, ...under[i]!.toReversed()]), PALE);
  // Ridges over the eyes and along the nose
  for (const s of [-1, 1]) {
    bone(m, [[0.28, 0.4, s * 0.26], [0.42, 0.42, s * 0.22], [0.58, 0.38, s * 0.15]], [0.02, 0.05, 0.02], DARK, 7, 8);
    bone(m, [[0.1, -0.1, s * 0.34], [0.3, -0.12, s * 0.31], [0.55, -0.07, s * 0.18]], [0.05, 0.036, 0.03], PALE, 7, 8);
  }
  for (let i = 0; i < 6; i++) m.ball(0.022, 0.66 + i * 0.09, 0.4 - i * i * 0.0052 - i * 0.008, (i % 2 ? 1 : -1) * 0.012, DARK);
  // Back of the skull, the brain case and the roof of the mouth
  m.box(0.09, 0.4, 0.5, 0.05, -0.08, 0, DARK).ball(0.09, -0.04, -0.02, 0, PALE);
  bone(m, [[0.05, 0.06, 0], [0.35, 0.1, 0], [0.62, 0.02, 0]], [0.13, 0.1, 0.03], DARK, 9, 8);
  bone(m, [[0.5, -0.04, 0], [0.9, -0.07, 0], [1.32, -0.02, 0]], [0.05, 0.09, 0.05], DARK, 8, 8, 0.4);
  teeth(m, [[1.37, -0.075], [1.15, -0.12], [0.92, -0.16], [0.64, -0.14]], 13, -1, 1);
}

/** Rows of curved teeth of uneven length, as new ones kept growing in. */
function teeth(m: Massing, line: [number, number][], count: number, way: 1 | -1, inner: number) {
  const curve = new THREE.CatmullRomCurve3(line.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  for (let i = 0; i < count; i++) {
    const { x, y } = curve.getPoint(i / (count - 1));
    const long = (0.085 + 0.085 * Math.sin(((i + 1.4) / count) * Math.PI)) * (0.72 + 0.4 * ((i * 0.618) % 1));
    for (const s of [-1, 1]) {
      const z = s * wide(x, y) * inner;
      bone(m, [[x, y + way * -0.02, z], [x - 0.004, y + way * long * 0.55, z], [x - 0.03, y + way * long, z * 0.985]], [0.021, 0.017, 0.002], TOOTH, 6, 5);
    }
  }
}

/** The lower jaw, drawn from its hinge. */
function jaw(m: Massing) {
  const side: [number, number][] = [[-0.1, 0.03], [0.06, 0.07], [0.3, 0.1], [0.55, 0.02], [0.9, -0.01], [1.2, 0.01], [1.27, -0.04], [1.18, -0.13], [0.85, -0.17], [0.5, -0.24], [0.2, -0.22], [-0.04, -0.09]];
  both(m, plate(side, 0.045, (x, y) => wide(x + 0.08, y) * 0.93, [[[0.27, 0], [0.38, -0.03], [0.36, -0.09], [0.25, -0.08]]], 6), PALE);
  bone(m, [[1.17, -0.06, -0.085], [1.25, -0.06, 0], [1.17, -0.06, 0.085]], [0.05, 0.06, 0.05], PALE, 8, 7);
  teeth(m, [[1.24, 0], [1.05, 0.01], [0.8, 0], [0.56, 0.02]], 12, 1, 0.86);
}

export interface Rex {
  group: THREE.Group;
  head: THREE.Group;
  jaw: THREE.Group;
}

export function buildRex(material: THREE.Material): Rex {
  const group = new THREE.Group();
  const body = new Massing(boneFinish);
  ribs(body, spine(body));
  hips(body);
  arms(body);
  leg(body, 1, [0.56, 1.86, 0.44], [0.0, 0.84, 0.42], [0.24, 0.17, 0.42], 0);
  leg(body, -1, [0.26, 1.78, -0.44], [-0.72, 1.16, -0.42], [-0.62, 0.5, -0.42], 1);
  // The steel that holds it up, as in a real museum
  const mount = (x: number, y: number, z = 0) => body.cylinder(0.035, 0.035, y, x, 0, z, STEEL, 10).cylinder(0.22, 0.24, 0.03, x, 0, z, STEEL, 20);
  mount(-0.15, 3.32);
  mount(2.2, 3.34);
  mount(-3.5, 2.86, 0.07);
  body.tube([[-3.5, 2.86, 0.07], [-1.9, 3.13, 0.01], [-0.15, 3.3, 0], [1.1, 3.35, 0], [2.2, 3.32, 0]], 0.022, STEEL, 24);
  group.add(body.build(material, material));

  const head = new THREE.Group();
  head.position.set(...HEAD);
  head.rotation.z = -0.1;
  const top = new Massing(boneFinish);
  skull(top);
  head.add(top.build(material, material));
  const lower = new Massing(boneFinish);
  jaw(lower);
  const hinge = lower.build(material, material);
  hinge.position.set(0.02, -0.2, 0);
  hinge.rotation.z = -0.3;
  head.add(hinge);
  group.add(head);
  return { group, head, jaw: hinge };
}
