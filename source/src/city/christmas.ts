import { isChristmas } from './season';
import * as THREE from 'three';
import { homeFinish, GOLD, PAPER, TEAK, DARK_TEAK, INK } from './furniture';
import { LIGHT, Massing, type Pieces } from './massing';
import { underLamps, type Spark, type Spot } from './night';
import { buildTrail, Santa } from './santa';
import { finished } from './surfaces';
import type { Place } from './types';


const FIR = '#1f5f3c';
const FIR_LIGHT = '#2f7a4b';
const SNOW = '#f4f7fb';
const STRAW = '#dcb863';
const BAUBLES = ['#d8322f', '#e8b53a', '#3f7fd0', '#c9417f', '#f1ede0'];
const LIGHTS = [0xff4f4f, 0xffc24a, 0x55e08a, 0x5aa9ff, 0xff7ac8];

/** Where the tree stands on its square, how tall and how wide it is. */
export const TREE = { x: -3.2, z: 4, tall: 9.4, wide: 2.9 };
const CRIB = { x: 3, z: 4.9, size: 1.45 };

/** A fir with branches in tiers, hung with baubles. */
export function fir(m: Massing, tall: number, wide: number, tiers: number, baubles = true) {
  const foot = tall * 0.1;
  m.of('wood').cylinder(wide * 0.08, wide * 0.11, foot * 1.6, 0, 0, 0, DARK_TEAK, 10).of('leaf');
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const y = foot + (tall - foot) * t;
    const reach = wide * (1 - t) ** 0.92;
    const deep = ((tall - foot) / tiers) * 1.75;
    // A cone of needles, with drooping twigs all round its edge
    m.at(0, y, 0, i * 23, (c) => {
      c.of('leaf').cylinder(reach * 0.3, reach * 0.9, Math.min(deep, tall - y), 0, 0, 0, i % 2 ? FIR : '#1b5636', 13);
      const twigs = Math.round(9 + 13 * (1 - t));
      for (let k = 0; k < twigs; k++) {
        const a = (k / twigs) * Math.PI * 2;
        const [x, z] = [Math.cos(a), Math.sin(a)];
        c.rod([x * reach * 0.62, deep * 0.36, z * reach * 0.62], [x * reach * 1.08, -deep * 0.07, z * reach * 1.08], wide * 0.085 * (1 - t * 0.5), k % 2 ? FIR_LIGHT : FIR, 0.01, 5);
      }
    });
  }
  if (baubles) for (let i = 0; i < tiers * 6; i++) {
    const t = (i + 0.5) / (tiers * 6);
    const a = i * 2.4;
    const r = wide * (1 - t) ** 0.92 * 0.93 + wide * 0.03;
    m.of('gloss').globe(wide * 0.055, Math.cos(a) * r, foot + (tall - foot) * t + tall * 0.02, Math.sin(a) * r, BAUBLES[i % BAUBLES.length]!);
  }
  m.of();
}

function star(m: Massing, r: number, x: number, y: number, z: number, colour: string) {
  m.of('gloss');
  for (let i = 0; i < 5; i++) {
    const a = Math.PI / 2 + (i * Math.PI * 2) / 5;
    m.rod([x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], r * 0.3, colour, 0.01, 6);
  }
  m.of();
}

function gift(m: Massing, x: number, z: number, w: number, h: number, paper: string, ribbon: string, turn: number) {
  m.at(x, 0, z, turn, (g) => {
    g.of('paint').box(w, h, w, 0, 0, 0, paper).box(w * 0.16, h + 0.02, w + 0.02, 0, 0, 0, ribbon).box(w + 0.02, h + 0.02, w * 0.16, 0, 0, 0, ribbon);
    for (const s of [-1, 1]) g.globe(w * 0.13, s * w * 0.13, h + w * 0.1, 0, ribbon);
    g.of();
  });
}

function snowman(m: Massing, x: number, z: number, size: number, turn: number, scarf: string, y = 0) {
  m.at(x, y, z, turn, (s) => {
    const at = (n: number) => n * size;
    s.of('paint').globe(at(0.62), 0, at(0.5), 0, SNOW).globe(at(0.45), 0, at(1.32), 0, SNOW).globe(at(0.32), 0, at(1.95), 0, SNOW);
    for (const h of [1.12, 1.34, 1.56]) s.globe(at(0.045), 0, at(h), at(0.44 - Math.abs(h - 1.32) * 0.28), INK);
    for (const e of [-1, 1]) {
      s.globe(at(0.045), at(e * 0.11), at(2.03), at(0.29), INK);
      // Twig arms
      s.of('wood').rod([at(e * 0.36), at(1.45), 0], [at(e * 0.95), at(1.85), at(0.1)], at(0.035), DARK_TEAK, at(0.02), 6).rod([at(e * 0.78), at(1.74), at(0.07)], [at(e * 0.8), at(1.98), at(0.1)], at(0.02), DARK_TEAK, at(0.012), 5).of('paint');
    }
    s.rod([0, at(1.94), at(0.28)], [0, at(1.9), at(0.62)], at(0.06), '#e8792b', 0.004, 8);
    s.of('fabric').cylinder(at(0.33), at(0.35), at(0.15), 0, at(1.62), 0, scarf, 18).box(at(0.15), at(0.5), at(0.07), at(0.2), at(1.2), at(0.38), scarf);
    s.of('paint').cylinder(at(0.42), at(0.42), at(0.05), 0, at(2.18), 0, INK, 18).cylinder(at(0.25), at(0.27), at(0.4), 0, at(2.2), 0, INK, 18).cylinder(at(0.275), at(0.275), at(0.08), 0, at(2.23), 0, scarf, 18).of();
  });
}

/** Someone in a long robe. */
function person(m: Massing, x: number, z: number, turn: number, tall: number, robe: string, over: string, kind: 'veil' | 'crown' | 'hood' | 'angel' = 'hood', y = 0) {
  m.at(x, y, z, turn, (p) => {
    const at = (n: number) => n * tall;
    p.of('fabric').turned([[0, 0], [0.24, 0], [0.22, 0.12], [0.15, 0.5], [0.16, 0.72], [0.09, 0.8], [0, 0.82]].map(([r, h]) => [at(r!), at(h!)] as const), 0, 0, 0, robe, 14);
    // A cloak, open at the front
    p.turned([[0.25, 0.02], [0.2, 0.35], [0.185, 0.72], [0.08, 0.81]].map(([r, h]) => [at(r!), at(h!)] as const), 0, 0, at(-0.035), over, 14);
    p.of('paint').globe(at(0.105), 0, at(0.89), at(0.01), '#c48a62');
    if (kind === 'veil' || kind === 'hood') p.of('fabric').globe(at(0.125), 0, at(0.915), at(-0.035), over);
    if (kind === 'crown') p.of('metal').cylinder(at(0.12), at(0.1), at(0.1), 0, at(0.96), 0, GOLD, 10).of('gloss').box(at(0.13), at(0.11), at(0.11), 0, at(0.5), at(0.2), GOLD);
    if (kind === 'angel') {
      for (const e of [-1, 1]) p.of('paint').pillow(at(0.42), at(0.62), at(0.06), e * at(0.27), at(0.62), at(-0.12), PAPER, 0, 0.5);
      p.of('metal').cylinder(at(0.13), at(0.13), at(0.02), 0, at(1.05), 0, GOLD, 16);
    } else for (const e of [-1, 1]) p.of('fabric').rod([e * at(0.14), at(0.68), 0], [e * at(0.05), at(0.52), at(0.19)], at(0.045), robe, at(0.04), 8);
    p.of();
  });
}

function animal(m: Massing, x: number, z: number, turn: number, size: number, coat: string, kind: 'ox' | 'donkey' | 'sheep') {
  m.at(x, 0, z, turn, (a) => {
    const at = (n: number) => n * size;
    a.of('fabric').pillow(at(0.46), at(0.5), at(1), 0, at(0.62), 0, coat, 0, 0.5);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) a.rod([sx * at(0.14), 0, sz * at(0.32)], [sx * at(0.14), at(0.45), sz * at(0.3)], at(0.05), kind === 'sheep' ? INK : coat, at(0.07), 7);
    a.rod([0, at(0.75), at(0.42)], [0, at(1), at(0.62)], at(0.15), coat, at(0.12), 9).pillow(at(0.25), at(0.27), at(0.44), 0, at(1.02), at(0.76), kind === 'sheep' ? INK : coat, 0.25, 0.5);
    for (const e of [-1, 1]) {
      if (kind === 'ox') a.of('paint').rod([e * at(0.1), at(1.13), at(0.62)], [e * at(0.27), at(1.3), at(0.66)], at(0.035), PAPER, 0.004, 6).of('fabric');
      else a.rod([e * at(0.08), at(1.12), at(0.6)], [e * at(kind === 'donkey' ? 0.13 : 0.2), at(kind === 'donkey' ? 1.42 : 1.08), at(0.55)], at(0.045), coat, at(0.015), 6);
    }
    a.of();
  });
}

/** The stable, with everyone in and around it. */
function crib(m: Massing) {
  m.of('stone').soft(4.7, 0.16, 3.3, 0, 0, 0.25, '#b9a37c', 0.3).of('wood');
  for (const x of [-1.75, 1.75]) for (const z of [-0.95, 0.75]) m.rod([x, 0.1, z], [x, 1.75, z], 0.075, DARK_TEAK);
  for (let i = 0; i < 9; i++) m.box(0.36, 1.62 + (i % 2) * 0.05, 0.05, -1.6 + i * 0.4, 0.12, -0.98, i % 3 ? TEAK : DARK_TEAK);
  for (const x of [-1.75, 1.75]) for (let i = 0; i < 3; i++) m.box(0.05, 0.3, 1.6, x, 0.2 + i * 0.36, -0.1, i % 2 ? TEAK : DARK_TEAK);
  m.box(3.7, 0.1, 0.1, 0, 1.72, 0.75, DARK_TEAK);
  // Straw roof, a little uneven
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) m.of('fabric').tilted(0.46, 0.1, 1.42, -1.92 + i * 0.48, 2.12 + (i % 2) * 0.025, -0.1 + side * 0.6, side * 0.62, i % 2 ? STRAW : '#c9a352');
  m.of('fabric').rod([-2.15, 2.52, -0.1], [2.15, 2.52, -0.1], 0.09, '#b98f42');
  for (let i = 0; i < 40; i++) m.of('leaf').fronds(3, 0.22, 0.025, (m.random() - 0.5) * 3.4, 0.17, (m.random() - 0.35) * 1.9, STRAW, 0.6);
  // The manger, with the child on straw
  m.at(0, 0.16, 0.42, 0, (b) => {
    b.of('wood').tilted(0.72, 0.28, 0.04, 0, 0.36, 0.17, 0.4, TEAK).tilted(0.72, 0.28, 0.04, 0, 0.36, -0.17, -0.4, TEAK);
    for (const x of [-0.3, 0.3]) b.rod([x, 0, -0.2], [x, 0.4, 0.16], 0.03, DARK_TEAK).rod([x, 0, 0.2], [x, 0.4, -0.16], 0.03, DARK_TEAK);
    b.of('fabric').pillow(0.7, 0.18, 0.34, 0, 0.4, 0, STRAW, 0, 0.5).pillow(0.42, 0.16, 0.2, 0.05, 0.52, 0, '#ffffff', 0, 0.6).of('paint').globe(0.085, -0.2, 0.58, 0, '#d39a72').of();
  });
  person(m, -0.62, 0.3, 50, 1.05, '#f3eee2', '#3a73c4', 'veil', 0.16);
  person(m, 0.66, 0.22, -50, 1.28, '#8a6a48', '#6a4a30', 'hood', 0.16);
  animal(m, -1.2, -0.42, 40, 0.8, '#8c5a38', 'ox');
  animal(m, 1.22, -0.45, -40, 0.8, '#8f8d8c', 'donkey');
  // Shepherd and sheep on one side, the three kings on the other
  person(m, -1.75, 1.35, 120, 1.15, '#a9713f', '#5f7f45');
  m.of('wood').tube([[-1.5, 0.1, 1.55], [-1.5, 1.25, 1.55], [-1.42, 1.42, 1.55], [-1.32, 1.34, 1.55]], 0.025, DARK_TEAK).of();
  animal(m, -0.95, 1.5, 65, 0.55, PAPER, 'sheep');
  animal(m, -2.1, 0.5, 60, 0.48, PAPER, 'sheep');
  person(m, 1.25, 1.35, -130, 1.2, '#b5322c', '#7d2a78', 'crown');
  person(m, 1.75, 1.05, -115, 1.2, '#2f7f6d', '#c9973a', 'crown');
  person(m, 2.15, 0.6, -100, 1.2, '#35509a', '#a8432f', 'crown');
  person(m, 0, 0.45, 0, 0.72, PAPER, '#f4e3b4', 'angel', 2.5);
  star(m, 0.42, 0, 3.75, -0.1, '#ffd35a');
}

/** A larger present whose lid flies up when it is opened. */
function todaysGift(at: THREE.Vector3, turn: number) {
  const group = new THREE.Group();
  group.position.copy(at);
  group.rotation.y = THREE.MathUtils.degToRad(turn + 10);
  const paper = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })), 0.2);
  const shape = (build: (m: Massing) => void) => {
    const m = new Massing(homeFinish).of('paint');
    build(m);
    return m.build(paper, paper);
  };
  const lid = shape((m) => {
    m.box(1.12, 0.2, 1.12, 0, 0, 0, '#b3262d').box(0.18, 0.21, 1.14, 0, 0, 0, GOLD).box(1.14, 0.21, 0.18, 0, 0, 0, GOLD);
    for (const a of [0, 1, 2, 3]) m.at(0, 0.2, 0, a * 90 + 45, (b) => b.tube([[0, 0, 0], [0.2, 0.2, 0], [0.4, 0.1, 0], [0.2, 0.02, 0], [0, 0, 0]], 0.045, GOLD));
  });
  group.add(shape((m) => m.box(1, 0.75, 1, 0, 0, 0, '#c8323a').box(0.18, 0.76, 1.02, 0, 0, 0, GOLD).box(1.02, 0.76, 0.18, 0, 0, 0, GOLD).box(0.9, 0.02, 0.9, 0, 0.75, 0, '#ffe7a8')), lid);
  const shine = buildTrail(120, 0.42);
  const all = new THREE.Group();
  all.add(group, shine.points);
  let now = 0;
  let opened = -100;
  return {
    group: all,
    at: at.clone().setY(0.6),
    open() {
      opened = now;
      for (let i = 0; i < 70; i++) shine.drop(at.clone().add(new THREE.Vector3(0, 0.9 + Math.random() * 1.6, 0)), 0.55, now + 0.15 + Math.random() * 0.9);
    },
    move(s: number) {
      now = s;
      shine.move(s);
      const t = s - opened;
      // Up, a turn in the air, and it rests against the side
      const u = THREE.MathUtils.smootherstep(t, 0, 1.5);
      const idle = opened < 0 || t < 0 ? Math.max(0, Math.sin(s * 1.3)) ** 14 * Math.sin(s * 34) * 0.03 : 0;
      lid.position.set(u * 0.92, 0.75 + Math.sin(u * Math.PI) * 1.5 - u * 0.42, u * 0.1);
      lid.rotation.set(0, u * 5.4, idle - u * 1.05);
    },
  };
}

/**
 * Flakes that stay where they are in the city while the camera moves past them. They fill boxes of fixed sizes around what the
 * camera looks at, and going closer fades from one size to the next, so no flake ever jumps or slides along with the picture.
 */
function snowfall() {
  const count = LIGHT ? 800 : 1500;
  const seeds = new Float32Array(count * 3);
  const m = new Massing();
  for (let i = 0; i < seeds.length; i++) seeds[i] = m.random();
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(seeds, 3));
  const u = { uTime: { value: 0 }, uMiddle: { value: new THREE.Vector3() }, uHeight: { value: 1 }, uShare: { value: 1 }, uTone: { value: new THREE.Color(1, 1, 1) } };
  const size = new THREE.Vector2();
  const flakes = new THREE.Group();
  const layers = [0, 1].map(() => {
    const own = { uBox: { value: 100 }, uPart: { value: 1 } };
    const points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { ...u, ...own },
      vertexShader: /* glsl */ `
        uniform float uTime, uBox, uHeight, uShare, uPart; uniform vec3 uMiddle; varying float vShow;
        void main() {
          float own = fract(position.x * 91.7);
          vec3 box = uBox * vec3(1.15, 0.6, 1.15);
          vec3 p = position;
          p.y = fract(p.y - uTime * (0.028 + own * 0.022));
          p.xz += vec2(uTime * 0.006 + sin(uTime * (0.4 + own * 0.5) + own * 40.0) * 0.012, cos(uTime * 0.37 + own * 60.0) * 0.012);
          // Each flake has a place in the city, and is drawn in the box around the camera's view
          p.xz = fract(p.xz - uMiddle.xz / box.xz + 0.5) - 0.5;
          float edge = 1.0 - smoothstep(0.42, 0.5, max(abs(p.x), abs(p.z)));
          vec3 at = vec3(uMiddle.x + p.x * box.x, (p.y - 0.06) * box.y, uMiddle.z + p.z * box.z);
          vec4 view = viewMatrix * vec4(at, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = clamp(uBox * (0.002 + own * 0.0024) * projectionMatrix[1][1] * uHeight * 0.5 / max(-view.z, 0.1), 1.5, uHeight * 0.014);
          vShow = uPart * edge * step(fract(position.z * 57.3), uShare) * smoothstep(0.0, 0.08, p.y) * (1.0 - smoothstep(0.9, 1.0, p.y)) * smoothstep(uBox * 0.03, uBox * 0.12, -view.z);
          if (vShow < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTone; varying float vShow;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(uTone, 0.85 * vShow * smoothstep(1.0, 0.35, d));
        }`,
      transparent: true,
      depthWrite: false,
    }));
    points.frustumCulled = false;
    points.renderOrder = 6;
    points.onBeforeRender = (renderer) => (u.uHeight.value = renderer.getDrawingBufferSize(size).y);
    flakes.add(points);
    return { points, own };
  });
  /** `far` is how far away the camera is from what it looks at. */
  const reach = (far: number) => {
    const step = Math.log2(THREE.MathUtils.clamp(far * 1.5, 26, 230) / 26);
    const low = Math.floor(step);
    const mix = step - low;
    layers.forEach(({ points, own }, i) => {
      // The even sizes stay in one layer and the odd ones in the other, so a layer only changes size while it cannot be seen
      const at = (low & 1) === i ? low : low + 1;
      own.uBox.value = 26 * 2 ** at;
      const part = at === low ? 1 - mix : mix;
      own.uPart.value = Math.sqrt(part);
      points.visible = part > 0.01;
    });
  };
  return { flakes, u, reach };
}

export interface Christmas {
  group: THREE.Group;
  santa: Santa;
  /** Today's present, in front of the others. */
  gift: { open(): void; move(seconds: number): void; at: THREE.Vector3 };
  /** The foot of the tree and its top. */
  tree: THREE.Line3;
  /** The middle of the crib. */
  crib: THREE.Vector3;
  spots: Spot[];
  sparks: Spark[];
  move(seconds: number): void;
  /** Keeps the snow where the camera looks, and out of the houses. */
  follow(camera: THREE.Vector3, target: THREE.Vector3, indoors: boolean, night: number, share: number): void;
}

/** `heights` tells how high the roof of a place is. */
export function* buildChristmas(places: Place[], heights: (id: string) => number): Pieces<Christmas | null> {
  const square = places.find((p) => p.id === 'clock-tower');
  if (!isChristmas() || !square) return null;
  const group = new THREE.Group();
  const spots: Spot[] = [];
  const sparks: Spark[] = [];
  const paint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })), 0.55);
  const make = (build: (m: Massing) => void) => {
    const m = new Massing(homeFinish);
    build(m);
    return m.build(paint, paint);
  };
  const stand = (place: Place, build: (m: Massing) => void) => {
    const g = make(build);
    g.position.set(place.position[0], 0.1, place.position[1]);
    g.rotation.y = THREE.MathUtils.degToRad(place.turn);
    group.add(g);
    g.updateMatrixWorld();
    return (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyMatrix4(g.matrixWorld);
  };

  /* ---------- the square by the clock tower ---------- */
  const { x: tx, z: tz, tall, wide } = TREE;
  const at = stand(square, (m) => {
    m.at(tx, 0, tz, 0, (t) => {
      t.of('stone').cylinder(1.5, 1.6, 0.28, 0, 0, 0, '#a8362e', 24).of();
      fir(t, tall, wide, 9);
      star(t, 0.75, 0, tall + 0.5, 0, '#ffcf4a');
      for (const [x, z, w, h, a, b, turn] of [[-1.5, 2.2, 0.8, 0.6, '#c62f36', GOLD, 12], [-0.6, 2.6, 0.6, 0.75, '#2f7a4b', PAPER, -14], [0.6, 2.6, 0.85, 0.5, '#e8b53a', '#c62f36', 24], [1.6, 2.1, 0.7, 0.7, '#3f6fc0', PAPER, -8], [2.4, 1.2, 0.6, 0.45, '#c9417f', GOLD, 30], [-2.4, 1.3, 0.65, 0.5, PAPER, '#c62f36', 5]] as const) gift(t, x, z, w, h, a, b, turn);
    });
    m.at(CRIB.x, 0, CRIB.z, 6, (c) => {
      // The figures are small, so the whole crib is drawn larger
      c.scaled(CRIB.size, crib);
    });
    snowman(m, -0.45, 6.9, 0.95, 4, '#c62f36');
    snowman(m, -1.5, 7.3, 0.62, 16, '#2f7a4b');
    snowman(m, -6.7, 1.6, 1, -25, '#3f6fc0');
  });
  for (let i = 0; i < 110; i++) {
    const t = (i + 0.5) / 110;
    const r = wide * (1 - t) ** 0.92 + 0.12;
    const a = t * Math.PI * 2 * 8;
    const p = at(tx + Math.cos(a) * r, tall * 0.1 + tall * 0.9 * t + 0.1, tz + Math.sin(a) * r);
    sparks.push([p.x, p.y, p.z, 0.85, LIGHTS[i % LIGHTS.length]!, 4]);
  }
  const top = at(tx, tall + 0.5, tz + 0.1);
  sparks.push([top.x, top.y, top.z, 4.5, 0xffd35a, 4]);
  const foot = at(tx, 0, tz + 1.5);
  spots.push([foot.x, foot.z, 8, 0xffb648, 0.5]);
  const stable = at(CRIB.x, 0.1 + 3.75 * CRIB.size, CRIB.z);
  sparks.push([stable.x, stable.y, stable.z, 2.6, 0xffe08a]);
  const manger = at(CRIB.x + 0.05, 1.3, CRIB.z + 0.7);
  sparks.push([manger.x, manger.y, manger.z, 1.1, 0xffb860]);
  spots.push([manger.x, manger.z, 5.5, 0xffa23c, 0.5]);

  yield;
  const present = todaysGift(at(0.55, 0.02, 7.15), square.turn);
  group.add(present.group);

  yield;
  /* ---------- Home ---------- */
  const home = places.find((p) => p.id === 'home');
  if (home) {
    const yard = stand(home, (m) => snowman(m, -1.1, 4.7, 0.72, 10, '#c62f36', 0.1));
    const eave = (from: readonly [number, number, number], to: readonly [number, number, number]) => {
      const n = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]) / 0.42);
      for (let i = 0; i <= n; i++) {
        const k = i / n;
        const p = yard(from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k - (i % 2) * 0.12, from[2] + (to[2] - from[2]) * k);
        sparks.push([p.x, p.y, p.z, 0.6, LIGHTS[i % LIGHTS.length]!, 1]);
      }
    };
    eave([-6, 6.12, 2.74], [0.4, 6.12, 2.74]);
    eave([-6.06, 6.2, 2.6], [-6.06, 8.55, -1.6]);
    eave([0.48, 6.2, 2.6], [0.48, 8.55, -1.6]);
    eave([0, 4.0, 1.98], [5.4, 4.0, 1.98]);
  }

  yield;
  /* ---------- the shop ---------- */
  const shop = places.find((p) => p.id === 'shop');
  if (shop?.open) {
    const front = stand(shop, (m) => {
      // A wreath on the slats, and a small tree beside it
      for (let i = 0; i < 14; i++) m.bush(0.13, 3.1 + Math.cos(i * 0.449) * 0.42, 6.05 + Math.sin(i * 0.449) * 0.42, 3.62, '#2f6b43', 24, i % 3 ? undefined : '#d23b3b');
      m.box(0.34, 0.16, 0.1, 3.1, 5.56, 3.74, '#c62f36');
      m.at(-2.35, 0.1, 5.0, 0, (t) => {
        t.of('stone').cylinder(0.32, 0.26, 0.42, 0, 0, 0, '#a8362e', 20).of();
        t.at(0, 0.3, 0, 0, (f) => fir(f, 1.7, 0.72, 5));
        star(t, 0.2, 0, 2.1, 0, '#ffcf4a');
      });
    });
    const row = (y: number, z: number, wide: number, n: number) => {
      for (let i = 0; i <= n; i++) {
        const p = front(-wide + (2 * wide * i) / n, y - Math.abs(Math.sin((i / n) * Math.PI * 7)) * 0.16, z);
        sparks.push([p.x, p.y, p.z, 0.62, LIGHTS[i % LIGHTS.length]!, 1]);
      }
    };
    row(3.56, 4.76, 5, 44);
    row(7.74, 3.46, 5, 40);
    for (let i = 0; i < 22; i++) {
      const [k, a] = [i / 22, i * 1.9];
      const p = front(-2.35 + Math.cos(a) * 0.66 * (1 - k), 0.75 + k * 1.35, 5 + Math.sin(a) * 0.66 * (1 - k));
      sparks.push([p.x, p.y, p.z, 0.45, LIGHTS[i % LIGHTS.length]!, 1]);
    }
  }

  yield;
  /* ---------- in the air ---------- */
  const roofs = ['home', 'school', 'cinema', 'coffee-shop', 'museum', 'lab', 'station', 'offices', 'university'].flatMap((id) => {
    const p = places.find((x) => x.id === id);
    const top = p && heights(id);
    return p && top ? [{ x: p.position[0], z: p.position[1], top }] : [];
  });
  const santa = new Santa(roofs, (m) => underLamps(m, 0, 0.55));
  group.add(santa.group);
  const { flakes, u, reach } = snowfall();
  group.add(flakes);
  return {
    group,
    spots,
    sparks,
    santa,
    gift: present,
    tree: new THREE.Line3(at(tx, 0, tz), at(tx, tall, tz)),
    crib: at(CRIB.x, 1.6, CRIB.z),
    move(s) {
      u.uTime.value = s;
      present.move(s);
      santa.move(s);
    },
    follow(camera, target, indoors, night, share) {
      u.uShare.value = share;
      flakes.visible = !indoors;
      reach(camera.distanceTo(target));
      u.uMiddle.value.copy(target).setY(0);
      u.uTone.value.setRGB(1 - night * 0.12, 1 - night * 0.08, 1);
    },
  };
}
