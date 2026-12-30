import * as THREE from 'three';
import type { Massing, Point } from '../massing';
import { BRASS, type Piece, plinth, STEEL } from './kit';
import { ball, carve, type Clay, egg, limb, melt, mirror, press, rough } from './sculpt';

/*
 * Three great sculptures, made again here shape by shape.
 * David: https://www.vam.ac.uk/articles/the-story-of-michelangelos-david (the fig leaf made for royal visits is true)
 * Winged Victory: https://en.wikipedia.org/wiki/Winged_Victory_of_Samothrace
 * Nefertiti: https://en.wikipedia.org/wiki/Nefertiti_Bust
 */
const [MARBLE, PALE, GREY] = ['#e6e0d3', '#efeae0', '#a9a69c'];
const { sin, cos, PI, atan2, hypot, abs, max } = Math;

/** A face that looks to +z, about 0.24 high, around the middle of the head. `slim` is the width of the jaw. */
function face(slim = 1, lip = 1): Clay {
  const base = melt(0.03,
    egg([0, 0.03, -0.012], [0.078, 0.092, 0.098]), egg([0, -0.04, 0.03], [0.062 * slim, 0.078, 0.062]), ball([0, -0.1, 0.071], 0.021 * slim), egg([0, -0.06, 0.07], [0.036, 0.03, 0.022]),
    mirror(egg([0.042 * slim, -0.022, 0.056], [0.024, 0.02, 0.022])), mirror(limb([0.058 * slim, -0.03, 0], [0.026, -0.098, 0.05], 0.02, 0.014)));
  const brow = melt(0.014, base, mirror(limb([0.012, 0.028, 0.088], [0.052, 0.026, 0.066], 0.0085, 0.006)));
  const eyes = press(0.016, brow, mirror(egg([0.031, 0.008, 0.092], [0.02, 0.0125, 0.017])));
  return melt(0.006, melt(0.011, eyes, limb([0, 0.034, 0.088], [0, -0.021, 0.107], 0.0085, 0.0108), mirror(ball([0.0115, -0.026, 0.0955], 0.008))),
    mirror(egg([0.031, 0.008, 0.077], [0.0165, 0.0135, 0.0135])), mirror(limb([0.017, 0.012, 0.087], [0.047, 0.013, 0.076], 0.0034)), mirror(limb([0.018, 0.0015, 0.086], [0.045, 0.002, 0.076], 0.0026)),
    egg([0, -0.056, 0.094], [0.024 * lip, 0.0062, 0.0105]), egg([0, -0.0665, 0.092], [0.02 * lip, 0.0074, 0.0115]),
    mirror(press(0.006, egg([0.083, 0.0, -0.008], [0.009, 0.03, 0.018], -0.1), egg([0.092, 0.003, -0.004], [0.007, 0.018, 0.01]))));
}
/** A shape moved, turned round y, and made larger. */
const placed = (clay: Clay, [a, b, c]: Point, turn = 0, size = 1, nod = 0): Clay => {
  const [p, q, r, s] = [cos(turn), sin(turn), cos(nod), sin(nod)];
  return (x, y, z) => {
    const [dx, dy, dz] = [(x - a) / size, (y - b) / size, (z - c) / size];
    const [u, w] = [dx * p - dz * q, dx * q + dz * p];
    return clay(u, dy * r + w * s, -dy * s + w * r) * size;
  };
};

/* ---------- David ---------- */

function david() {
  // He stands on his right leg, which is on the left for whoever looks at him
  const hand = (x: number, y: number, z: number, curl: number): Clay => melt(0.012, egg([x, y, z], [0.03, 0.052, 0.044]), ...[0, 1, 2, 3].map((i) => melt(0.006, limb([x, y - 0.035, z + 0.032 - i * 0.02], [x + curl * 0.3, y - 0.085, z + 0.03 - i * 0.02], 0.0125, 0.011), limb([x + curl * 0.3, y - 0.085, z + 0.03 - i * 0.02], [x + curl, y - 0.105, z + 0.022 - i * 0.02], 0.011, 0.009))), limb([x + curl * 0.2, y + 0.01, z + 0.04], [x + curl * 0.5, y - 0.055, z + 0.062], 0.014, 0.011));
  const legs = melt(0.05,
    limb([-0.09, 0.93, 0], [-0.105, 0.52, 0.02], 0.096, 0.062), limb([-0.105, 0.5, 0.015], [-0.115, 0.1, -0.02], 0.058, 0.038), egg([-0.112, 0.37, -0.03], [0.052, 0.11, 0.055]), egg([-0.115, 0.74, 0.035], [0.075, 0.17, 0.07]), egg([-0.105, 0.51, 0.052], [0.036, 0.042, 0.03]),
    limb([0.1, 0.9, 0.01], [0.155, 0.51, 0.1], 0.094, 0.06), limb([0.155, 0.49, 0.095], [0.205, 0.11, 0.0], 0.056, 0.037), egg([0.172, 0.37, 0.03], [0.05, 0.11, 0.053]), egg([0.13, 0.71, 0.085], [0.073, 0.16, 0.07]), egg([0.157, 0.5, 0.134], [0.035, 0.04, 0.028]));
  const feet = melt(0.03, limb([-0.115, 0.05, -0.035], [-0.135, 0.032, 0.13], 0.04, 0.03), egg([-0.138, 0.026, 0.16], [0.048, 0.024, 0.04]), limb([0.205, 0.055, -0.02], [0.262, 0.032, 0.12], 0.04, 0.03), egg([0.272, 0.026, 0.148], [0.048, 0.024, 0.04]),
    ...[0, 1, 2, 3, 4].flatMap((i) => [ball([-0.098 - i * 0.019, 0.021, 0.2 - i * 0.011], 0.0135 - i * 0.0008), ball([0.243 + i * 0.018, 0.021, 0.196 - i * 0.012 + 0.0], 0.0135 - i * 0.0008)]));
  const trunk = melt(0.055,
    egg([0.0, 0.965, -0.005], [0.158, 0.1, 0.105], 0.08), egg([-0.075, 0.93, -0.06], [0.085, 0.09, 0.08]), egg([0.08, 0.91, -0.055], [0.083, 0.088, 0.078]), egg([0.004, 1.09, 0.005], [0.15, 0.14, 0.092]),
    egg([0.006, 1.27, -0.008], [0.165, 0.155, 0.105], -0.05), egg([-0.08, 1.335, 0.05], [0.098, 0.066, 0.046], 0.1), egg([0.092, 1.327, 0.048], [0.098, 0.064, 0.046], -0.14), egg([0.006, 1.2, 0.02], [0.155, 0.16, 0.085]), limb([-0.17, 1.43, -0.015], [0.175, 1.415, -0.015], 0.058), limb([0.0, 1.42, -0.01], [0.012, 1.55, 0.012], 0.066, 0.06),
    mirror(limb([0.03, 1.5, -0.03], [0.14, 1.45, -0.03], 0.04, 0.034)));
  const cut = press(0.035, trunk, limb([0.005, 1.38, 0.118], [0.004, 1.03, 0.119], 0.012, 0.009), ...[1.2, 1.14, 1.08].map((y) => limb([-0.066, y + 0.004, 0.118], [0.074, y, 0.118], 0.009)), limb([-0.15, 1.262, 0.085], [-0.03, 1.272, 0.12], 0.008), limb([0.165, 1.254, 0.085], [0.036, 1.268, 0.12], 0.008), mirror(limb([0.115, 1.03, 0.102], [0.03, 0.92, 0.12], 0.009)), limb([0, 1.42, -0.12], [0, 1.02, -0.108], 0.014));
  const arms = melt(0.028,
    ball([-0.215, 1.405, -0.005], 0.07), limb([-0.225, 1.38, -0.005], [-0.262, 1.12, -0.02], 0.055, 0.044), egg([-0.236, 1.25, 0.018], [0.045, 0.08, 0.046]), limb([-0.262, 1.11, -0.02], [-0.25, 0.86, 0.045], 0.046, 0.029), hand(-0.248, 0.79, 0.058, 0.035),
    ball([0.222, 1.39, -0.003], 0.069), limb([0.23, 1.37, 0], [0.315, 1.13, 0.02], 0.055, 0.044), egg([0.258, 1.25, 0.024], [0.045, 0.08, 0.044], 0.3), limb([0.318, 1.12, 0.022], [0.262, 1.37, 0.135], 0.045, 0.03), egg([0.24, 1.43, 0.125], [0.034, 0.05, 0.036], 0.35), ...[0, 1, 2, 3].map((i) => limb([0.235 - i * 0.004, 1.455 - i * 0.016, 0.15], [0.185, 1.45 - i * 0.017, 0.105], 0.0125, 0.0105)));
  // The sling runs over his shoulder and down his back. The tree stump carries the weight
  const rest = melt(0.02, limb([0.2, 1.47, 0.1], [0.13, 1.485, -0.06], 0.012), limb([0.13, 1.485, -0.06], [-0.05, 1.2, -0.128], 0.012), limb([-0.05, 1.2, -0.128], [-0.22, 0.86, 0.0], 0.012), rough(limb([-0.17, 0, -0.14], [-0.15, 0.52, -0.09], 0.085, 0.045), (x, y, z) => 0.008 * sin(atan2(z + 0.12, x + 0.16) * 7 + y * 22)));
  // Hair in thick curls round a face that looks to his left
  const skull = face(1.06, 1);
  const hair: Clay = (x, y, z) => { const d = egg([0, 0.045, -0.022], [0.098, 0.1, 0.112])(x, y, z) + 0.0075 * sin(x * 95 + sin(y * 60) * 1.4) * sin(y * 88 + z * 40) * cos(z * 80 + x * 25); return max(d, -(egg([0, -0.045, 0.115], [0.071, 0.112, 0.09])(x, y, z))); };
  const head = placed(melt(0.007, skull, hair), [0.022, 1.672, 0.028], 0.75, 1.06, 0.05);
  return { body: melt(0.012, melt(0.05, cut, legs), feet, melt(0.03, arms, cut), rest), head };
}

/* ---------- The Winged Victory ---------- */

const step = (x: number, a: number, b: number) => { const t = Math.min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function victory() {
  // She strides to the right with the wind against her: the thin cloth clings in front and streams away behind
  const core = melt(0.07, egg([0, 1.5, 0], [0.165, 0.2, 0.135]), mirror(egg([0.078, 1.56, 0.095], [0.066, 0.062, 0.06])), egg([0, 1.24, 0.0], [0.135, 0.19, 0.115]), egg([0, 1.02, -0.01], [0.19, 0.17, 0.155]), limb([-0.2, 1.68, -0.02], [0.2, 1.68, -0.02], 0.062), limb([0, 1.66, 0], [0, 1.79, 0.02], 0.062, 0.055),
    limb([0.09, 0.98, 0.03], [0.12, 0.55, 0.2], 0.115, 0.082), limb([0.12, 0.55, 0.2], [0.11, 0.08, 0.13], 0.08, 0.05), limb([-0.09, 0.98, -0.02], [-0.11, 0.52, -0.06], 0.115, 0.085), limb([-0.11, 0.52, -0.06], [-0.12, 0.08, -0.26], 0.08, 0.055));
  const skirt = melt(0.09, limb([0, 0.95, -0.02], [-0.02, 0.1, -0.07], 0.17, 0.27), limb([-0.05, 0.85, -0.1], [-0.13, 0.08, -0.48], 0.13, 0.13), limb([0.05, 0.9, 0.08], [0.0, 0.05, 0.12], 0.08, 0.14), limb([-0.12, 1.05, 0.06], [0.04, 0.25, 0.2], 0.05, 0.055));
  return rough(melt(0.05, core, skirt), (x, y, z) => {
    const a = atan2(z + 0.05, x);
    const low = 1 - step(y, 0.75, 1.15);
    const cloth = 0.021 * low * abs(sin(a * 9 + y * 2.4 + sin(y * 5) * 0.8)) + 0.012 * low * sin(a * 21 - y * 6);
    // Fine folds across the chest and belly, and a cord under the breast
    const chest = (1 - low) * (0.0045 * sin((y - abs(x) * 0.8) * 74) + 0.0035 * sin((y + x * 1.3) * 52)) * step(y, 0.95, 1.05) * (1 - step(y, 1.66, 1.74)) * (z > 0 ? 1 : 0.4);
    return cloth + chest - 0.014 * Math.exp(-(((y - 1.43) / 0.012) ** 2));
  });
}
/** A wing of three rows of feathers, spread up and back from the shoulder. `s` is the side. */
function wing(m: Massing, s: number) {
  const feather = (from: Point, angle: number, long: number, wide: number, out: number, shade: string) => {
    const shape = new THREE.Shape();
    shape.moveTo(-wide * 0.35, 0); shape.quadraticCurveTo(-wide * 0.62, long * 0.6, -wide * 0.2, long * 0.96); shape.quadraticCurveTo(0, long * 1.02, wide * 0.2, long * 0.94); shape.quadraticCurveTo(wide * 0.6, long * 0.55, wide * 0.35, 0);
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 8 });
    const p = g.attributes.position!;
    // Feathers are arched, with a rib down the middle
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - 1.4 * p.getX(i) ** 2 + 0.006 * Math.max(0, 1 - abs(p.getX(i)) / 0.012));
    g.computeVertexNormals();
    // The wing lies in y and z, open to the side
    m.mesh(g.rotateZ(angle).rotateY(s * 0.62), from[0] + s * out, from[1], from[2], shade);
  };
  const arm = new THREE.CatmullRomCurve3([[s * 0.1, 1.5, -0.12], [s * 0.26, 1.8, -0.24], [s * 0.46, 2.06, -0.38], [s * 0.74, 2.16, -0.6], [s * 1.0, 2.08, -0.8]].map((p) => new THREE.Vector3(...(p as unknown as Point))));
  const at = new THREE.Vector3();
  for (const [row, n, long, wide, out] of [[0, 15, 1.12, 0.17, 0], [1, 14, 0.68, 0.15, 0.035], [2, 13, 0.36, 0.13, 0.065]] as const) for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    arm.getPoint(0.06 + t * 0.94, at);
    // Close to the body they point down and back, and at the tip almost straight back
    const angle = -s * THREE.MathUtils.lerp(2.85, 1.62, t ** 0.9);
    feather([at.x, at.y, at.z], angle, long * (0.62 + 0.5 * sin(t * 2.3)), wide, out + i * 0.0015, (i + row) % 2 ? MARBLE : PALE);
  }
  m.tube([[s * 0.09, 1.42, -0.1], [s * 0.26, 1.8, -0.23], [s * 0.46, 2.07, -0.37], [s * 0.74, 2.17, -0.59], [s * 1.02, 2.08, -0.81]], 0.062, MARBLE, 30);
}

/* ---------- Nefertiti ---------- */

function queen() {
  const head = placed(face(0.88, 1.08), [0, 0.292, 0.028], 0, 0.86, -0.06);
  const neck = melt(0.03, limb([0, 0.225, 0.012], [0, 0.08, -0.022], 0.034, 0.045), egg([0, 0.035, -0.02], [0.115, 0.05, 0.062]), mirror(limb([0.02, 0.15, 0.012], [0.05, 0.06, 0.02], 0.013)));
  const bust = press(0.012, melt(0.02, head, neck), (x, y) => y - 0.004 - 0.12 * x * x);
  const crown: Clay = (x, y, z) => {
    // A cap that gets wider as it rises and leans back
    const t = (y - 0.33) / 0.15;
    const back = 0.012 - 0.082 * t;
    const r = 0.0815 + 0.02 * t;
    const d = hypot(x, (z - back) * 0.86) - r;
    return max(d * 0.95, y - 0.485 - (z - back) * -0.12, 0.33 - y + (z < 0.02 ? (z - 0.02) * 0.72 : (z - 0.02) * 0.06));
  };
  const tint = (x: number, y: number, z: number, c: THREE.Color) => {
    c.set('#c98d62');
    const [u, v, w] = [x / 0.86, (y - 0.292) / 0.86, (z - 0.028) / 0.86];
    // Painted lips, brows and lids. The lines round her eyes are laid on afterwards
    if (w > 0.07) {
      if (hypot(u / 0.027, (v + 0.056) / 0.0135) < 1) c.set('#9c4a35');
      const e = hypot((abs(u) - 0.031) / 0.0185, (v - 0.0085) / 0.0092);
      if (e < 1.1) c.set('#efe6d6');
    }
    if (y < 0.092) {
      const r = hypot(x * 0.72, z + 0.02, (y - 0.12) * 1.1);
      const band = Math.floor((r - 0.05) / 0.0085);
      if (r > 0.058) c.set(['#2f5f8a', '#d3a648', '#a8402f', '#e8dcc0', '#3f7a5a'][((band % 5) + 5) % 5]!);
      if (r > 0.058 && sin(atan2(x, z + 0.03) * 34) > 0.86) c.set('#e8d9b0');
    }
  };
  const paint = (x: number, y: number, z: number, c: THREE.Color) => {
    c.set('#274a6e');
    const wave = y - 0.4 + z * 0.12;
    if (abs(wave) < 0.0105) { const n = Math.floor(atan2(x, z + 0.05) * 9); c.set(['#d3a648', '#a8402f', '#3f7a5a'][((n % 3) + 3) % 3]!); }
    else if (abs(wave) < 0.0135) c.set('#e8d9b0');
    if (y < 0.342 + (z < 0.02 ? (z - 0.02) * 0.72 : 0)) c.set('#d3a648');
  };
  return { bust, crown, tint, paint };
}

export const STATUES: Piece[] = [
  {
    id: 'david', floor: 'l2', at: [0, 13.7, 180], view: { far: 5.7, up: 1.75, look: 2.75, side: -0.24, shift: 0.2 }, size: [2.8, 5.4, 2.2], top: 5.5,
    async build({ m, part, rest }) {
      m.cylinder(1.18, 1.25, 0.1, 0, 0, 0, STEEL, 60).cylinder(1.12, 1.15, 0.42, 0, 0.1, 0, PALE, 60).cylinder(1.16, 1.16, 0.05, 0, 0.5, 0, GREY, 60);
      const { body, head } = david();
      const size = 2.62;
      const skins = [await carve(rest, body, [-0.36, -0.01, -0.26], [0.4, 1.62, 0.24], 0.0115), await carve(rest, melt(0.02, head, limb([0.0, 1.46, -0.01], [0.012, 1.58, 0.014], 0.063, 0.058)), [-0.16, 1.5, -0.16], [0.2, 1.83, 0.2], 0.0052)];
      const made = part([0, 0.55, 0], (p) => {
        p.of('plaster');
        for (const g of skins) p.mesh(g.scale(size, size, size), 0, 0, 0, MARBLE);
        // The leaf that was hung on a cast of him for royal visits
        const fig = new THREE.Shape();
        const lobes = [[0, 0.4], [0.16, 0.2], [0.36, 0.26], [0.27, 0.05], [0.4, -0.14], [0.2, -0.15], [0.1, -0.44], [0, -0.52], [-0.1, -0.44], [-0.2, -0.15], [-0.4, -0.14], [-0.27, 0.05], [-0.36, 0.26], [-0.16, 0.2]] as const;
        fig.setFromPoints(new THREE.CatmullRomCurve3(lobes.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(70).map((q) => new THREE.Vector2(q.x, q.y)));
        const g = new THREE.ExtrudeGeometry(fig, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 1 });
        const at = g.attributes.position!;
        for (let i = 0; i < at.count; i++) at.setZ(i, at.getZ(i) - 0.55 * at.getX(i) ** 2 - 0.2 * at.getY(i) ** 2 + 0.02 * Math.max(0, 1 - abs(at.getX(i)) / 0.03));
        g.computeVertexNormals();
        p.mesh(g.scale(0.72, 0.72, 0.9).rotateX(-0.06), 0.005, 0.915 * size, 0.142 * size, '#cfc7b4');
        p.of('stone').soft(1.05, 0.09, 0.85, 0.08, -0.05, 0.05, MARBLE).of();
      });
      made.traverse((o) => (o.castShadow = true));
      return (on, _, __, step) => void (made.rotation.y += on ? step * 0.35 * on : (-made.rotation.y) * Math.min(1, step * 3 + (step ? 0 : 1)));
    },
  },
  {
    id: 'victory', floor: 'l2', at: [12.6, 13.2, 168], view: { far: 5.7, up: 1.75, look: 2.6, side: -0.34, shift: 0.2 }, size: [3.2, 5.3, 4], top: 5.4,
    async build({ m, part, rest }) {
      // The front of a warship in grey stone blocks
      m.of('stone').box(2.2, 0.3, 3.4, 0, 0, -0.2, GREY);
      const hull = (z: number, w: number, low: number, high: number): Point[] => [[w, high, z], [w * 0.7, low, z], [-w * 0.7, low, z], [-w, high, z]];
      m.loft([hull(-1.7, 0.72, 0.3, 1.5), hull(-0.6, 0.78, 0.3, 1.55), hull(0.5, 0.62, 0.3, 1.66), hull(1.2, 0.3, 0.42, 1.82), hull(1.62, 0.05, 0.7, 1.98)], '#b5b1a6');
      for (const s of [-1, 1]) { m.loft([[-1.6, 0.8], [-0.4, 0.98], [0.6, 0.86], [1.05, 0.5]].map(([z, x]) => [[s * x!, 1.12, z!], [s * x!, 1.36, z!], [s * (x! - 0.25), 1.36, z!], [s * (x! - 0.25), 1.12, z!]] as unknown as Point[]).map((r) => (s > 0 ? r.toReversed() : r)), '#a19d92'); for (let i = 0; i < 4; i++) m.mesh(new THREE.SphereGeometry(0.055, 12, 8).scale(0.4, 1.3, 1), s * (0.9 - abs(i - 1.2) * 0.02), 1.24, -1.2 + i * 0.42, '#5f5c55'); }
      m.box(1.35, 0.12, 2.5, 0, 1.56, -0.5, '#c4c0b4').of();
      const skin = await carve(rest, victory(), [-0.42, -0.02, -0.7], [0.42, 1.88, 0.42], 0.0135);
      const body = part([0, 1.66, -0.35], (p) => {
        p.of('plaster').scaled(1.5, (q) => {
          q.of('plaster').mesh(skin, 0, 0, 0, MARBLE);
          wing(q, 1);
          wing(q, -1);
        });
      });
      body.scale.setScalar(0.98);
      return (on, _, s) => void (body.rotation.x = on * (0.07 + 0.012 * sin(s * 2.4)));
    },
  },
  {
    id: 'nefertiti', floor: 'l2', at: [-12.4, 13.6, 180], view: { far: 1.02, up: 1.6, look: 1.44, side: -0.42, shift: 0.17 }, size: [1.1, 2.05, 1.1], top: 2.15,
    async build({ m, pane, glow, part, rest }) {
      plinth(m, 0.86, 1.12, 0.86, '#d8ccb4');
      for (const a of [-1, 1]) for (const b of [-1, 1]) m.of('metal').box(0.018, 0.82, 0.018, a * 0.4, 1.12, b * 0.4, BRASS).of();
      m.box(0.84, 0.03, 0.84, 0, 1.94, 0, STEEL);
      glow.box(0.6, 0.01, 0.02, 0, 1.93, 0.3, '#fff1d2').box(0.6, 0.01, 0.02, 0, 1.93, -0.3, '#fff1d2');
      for (const s of [-1, 1]) pane.box(0.8, 0.82, 0.006, 0, 1.12, s * 0.4, '#ffffff').box(0.006, 0.82, 0.8, s * 0.4, 1.12, 0, '#ffffff');
      const { bust, crown, tint, paint } = queen();
      const face = await carve(rest, bust, [-0.14, -0.005, -0.1], [0.14, 0.39, 0.15], 0.0029, tint);
      const hat = await carve(rest, crown, [-0.12, 0.27, -0.22], [0.12, 0.52, 0.09], 0.0038, paint);
      const turn = part([0, 1.17, 0], (p) => {
        p.cylinder(0.17, 0.19, 0.05, 0, -0.05, 0, '#2b2f33', 36);
        // Dark lines round the eyes and over them. Only her right eye has its iris
        const on = (u: number, v: number, w: number): Point => [u * 0.86, 0.292 + 0.86 * (v * cos(0.06) + w * sin(0.06)), 0.028 + 0.86 * (w * cos(0.06) - v * sin(0.06))];
        for (const s of [-1, 1]) {
          p.tube([on(s * 0.0145, 0.006, 0.0895), on(s * 0.024, 0.0165, 0.0925), on(s * 0.036, 0.0165, 0.0885), on(s * 0.049, 0.009, 0.079), on(s * 0.06, 0.007, 0.068)], 0.0012, '#231a16', 20).tube([on(s * 0.0145, 0.006, 0.0895), on(s * 0.026, 0.0005, 0.0905), on(s * 0.038, 0.001, 0.0855), on(s * 0.049, 0.008, 0.079)], 0.0009, '#231a16', 16);
          p.tube([on(s * 0.012, 0.031, 0.0975), on(s * 0.026, 0.038, 0.0935), on(s * 0.042, 0.0375, 0.084), on(s * 0.056, 0.03, 0.071)], 0.0017, '#231a16', 18);
        }
        const [ex, ey, ez] = on(-0.031, 0.0088, 0.0895);
        p.of('gloss').mesh(new THREE.SphereGeometry(0.0056, 16, 12).scale(1, 1, 0.45), ex, ey, ez, '#1d1613').of();
        p.mesh(face, 0, 0, 0, '#c98d62').of('gloss').mesh(hat, 0, 0, 0, '#274a6e').of();
      });
      return (on, _, __, step) => void (turn.rotation.y += on ? step * 0.5 * on : -turn.rotation.y * Math.min(1, step * 3 + (step ? 0 : 1)));
    },
  },
];
