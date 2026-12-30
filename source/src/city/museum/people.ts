import * as THREE from 'three';
import { letGo, LIGHT, Massing } from '../massing';
import type { Finish } from '../surfaces';
import { floorOf, type FloorId } from './hall';
import type { Piece } from './kit';

/*
 * The other visitors. Some stand in front of an exhibit, some walk round the opening, and a school group listens to its guide.
 * At night they have gone home and a guard walks round with a torch.
 */

interface Looks {
  skin: string; top: string; legs: string; hair: string;
  /** Trousers, a skirt to the knee, or a saree. */
  wears?: 'trousers' | 'skirt' | 'saree';
  cut?: 'short' | 'long' | 'bun';
  bag?: string;
  pose?: 'down' | 'point' | 'chin' | 'phone' | 'behind';
  cap?: string;
}
const SKIN = ['#a06d4b', '#8a5a3c', '#c08a63', '#6f4630', '#d9a985', '#b27a55'];
const TOPS = ['#c4553d', '#3d6a86', '#e3d3ae', '#4f7a5a', '#7a4d74', '#d0913a', '#e8e4da', '#38465a', '#b3556a'];
const LEGS = ['#394a63', '#4a4038', '#2f3337', '#7a6a52', '#54616b'];
const HAIR = ['#1c1512', '#2b1d15', '#120f0e', '#4a3423', '#8d8a86'];

type V = [x: number, y: number, z: number];

/** Everything but the legs of someone 1.7 m tall, looking towards +z. */
function upper(m: Massing, { skin, top, legs, hair, wears = 'trousers', cut = 'short', bag, pose = 'down', cap }: Looks) {
  const ring = (y: number, a: number, b: number, dz = 0) => Array.from({ length: 16 }, (_, i) => [Math.cos((i / 16) * Math.PI * 2) * a, y, Math.sin((i / 16) * Math.PI * 2) * -b + dz] as V);
  const arm = (s: number, elbow: V, hand: V) => {
    m.of('fabric').tube([[s * 0.18, 1.375, 0], [(s * 0.22 + elbow[0]) / 2, (1.33 + elbow[1]) / 2, elbow[2] / 2], elbow], 0.047, top, 7).of().rod(elbow, hand, 0.037, skin, 0.028, 9).ball(0.042, hand[0], hand[1] - 0.02, hand[2], skin);
  };
  const [idle, down]: [V, V] = [[0.255, 1.09, 0], [0.25, 0.84, 0.08]];
  const side = (s: number, [x, y, z]: V): V => [s * x, y, z];
  if (pose === 'point') arm(1, [0.27, 1.25, 0.16], [0.24, 1.42, 0.43]);
  else if (pose === 'chin') arm(1, [0.22, 1.1, 0.17], [0.05, 1.42, 0.14]);
  else if (pose === 'phone') arm(1, [0.23, 1.1, 0.1], [0.06, 1.28, 0.3]), m.of('gloss').tilted(0.075, 0.15, 0.012, 0.04, 1.32, 0.32, -0.5, '#16181b').of();
  else if (pose === 'behind') arm(1, [0.27, 1.12, -0.09], [0.03, 0.96, -0.16]);
  else arm(1, idle, down);
  if (pose === 'chin') arm(-1, [-0.21, 1.1, 0.1], [0.15, 1.12, 0.17]);
  else if (pose === 'phone') arm(-1, [-0.23, 1.1, 0.1], [0, 1.26, 0.29]);
  else if (pose === 'behind') arm(-1, [-0.27, 1.12, -0.09], [-0.02, 0.97, -0.17]);
  else arm(-1, side(-1, idle), side(-1, down));
  const hips = wears === 'trousers' ? legs : top;
  m.of('fabric').loft([ring(0.84, 0.162, 0.112), ring(0.95, 0.155, 0.106)].reverse(), wears === 'saree' ? top : hips);
  m.loft([ring(0.93, 0.158, 0.108), ring(1.09, 0.162, 0.107), ring(1.25, 0.19, 0.118), ring(1.37, 0.185, 0.1), ring(1.43, 0.11, 0.076), ring(1.455, 0.058, 0.06)].reverse(), top);
  if (wears === 'skirt') m.loft([ring(0.5, 0.225, 0.17), ring(0.72, 0.195, 0.15), ring(0.97, 0.152, 0.106)].reverse(), legs);
  if (wears === 'saree') {
    m.loft([ring(0.05, 0.215, 0.17), ring(0.4, 0.19, 0.15), ring(0.75, 0.185, 0.135), ring(0.97, 0.156, 0.108)].reverse(), legs);
    m.tube([[-0.15, 0.95, 0.09], [0, 1.18, 0.15], [0.13, 1.4, 0.07], [0.15, 1.42, -0.05], [0.14, 1.1, -0.15], [0.13, 0.72, -0.17]], 0.045, legs, 20).rod([-0.21, 0.09, 0.005], [0.21, 0.09, 0.005], 0.012, '#d2a24a');
  }
  m.of().cylinder(0.046, 0.052, 0.12, 0, 1.42, 0, skin, 12);
  m.mesh(new THREE.SphereGeometry(0.1, 20, 16).scale(0.86, 1.16, 1), 0, 1.585, 0.01, skin);
  for (const s of [-1, 1]) m.ball(0.0105, s * 0.032, 1.6, 0.104, '#1a1512').ball(0.02, s * 0.086, 1.58, 0.005, skin);
  m.ball(0.013, 0, 1.572, 0.113, skin);
  m.of('fabric').mesh(new THREE.SphereGeometry(0.107, 20, 12, 0, Math.PI * 2, 0, 1.62).scale(0.9, 1.1, 1.04).rotateX(-0.42), 0, 1.6, -0.006, hair);
  if (cut === 'long') m.loft([ring(1.26, 0.085, 0.03, -0.115), ring(1.42, 0.098, 0.045, -0.085), ring(1.58, 0.094, 0.06, -0.05)].reverse(), hair);
  if (cut === 'bun') m.ball(0.052, 0, 1.6, -0.125, hair);
  if (cap) m.cylinder(0.09, 0.102, 0.08, 0, 1.655, -0.005, cap, 18).soft(0.15, 0.015, 0.1, 0, 1.655, 0.12, cap);
  if (bag) m.soft(0.27, 0.36, 0.13, 0, 1.0, -0.17, bag).tube([[-0.11, 1.34, -0.1], [-0.125, 1.41, 0.02], [-0.12, 1.2, 0.115], [-0.13, 1.06, 0.05]], 0.014, bag, 10).tube([[0.11, 1.34, -0.1], [0.125, 1.41, 0.02], [0.12, 1.2, 0.115], [0.13, 1.06, 0.05]], 0.014, bag, 10);
  m.of();
}
/** One leg, hanging from the hip at its 0, 0, 0. */
function leg(m: Massing, s: number, { skin, legs, wears = 'trousers' }: Looks) {
  if (wears === 'trousers') m.of('fabric').rod([0, -0.78, 0], [0, 0.02, 0], 0.058, legs, 0.086, 12).of();
  else m.rod([0, -0.8, 0], [0, -0.3, 0], 0.035, skin, 0.052, 10);
  m.of('gloss').soft(0.095, 0.085, 0.25, s * 0.005, -0.88, 0.045, wears === 'trousers' ? '#26282b' : '#5a3a2c').of();
}

/** Two walks round the railing, so nobody meets head-on. */
const WALK: [number, number][] = [[-10.4, -8.5], [12.75, -8.5], [12.75, 8.5], [-10.4, 8.5]];
const LONG = WALK.map((p, i) => Math.hypot(WALK[(i + 1) % 4]![0] - p[0], WALK[(i + 1) % 4]![1] - p[1]));
const ROUND = LONG.reduce((a, b) => a + b);
function placeOn(at: number, out: { x: number; z: number; turn: number }) {
  let d = ((at % ROUND) + ROUND) % ROUND;
  for (let i = 0; i < 4; i++) {
    if (d > LONG[i]!) { d -= LONG[i]!; continue; }
    const [a, b] = [WALK[i]!, WALK[(i + 1) % 4]!];
    const k = d / LONG[i]!;
    out.x = a[0] + (b[0] - a[0]) * k;
    out.z = a[1] + (b[1] - a[1]) * k;
    out.turn = Math.atan2(b[0] - a[0], b[1] - a[1]);
    return;
  }
}

interface One {
  floor: FloorId; body: THREE.Group; legs: THREE.Object3D[]; turn: number; beat: number;
  /** Metres along the walk, and metres a second. */
  walk?: { at: number; pace: number };
  /** Seconds left of a stop to look over the railing. */
  rest: number;
  guard?: boolean;
}

export interface People {
  group: THREE.Group;
  /** Someone who stands and looks, for a real visitor (company.ts). The same number always gives the same person. */
  human(number: number): THREE.Group;
  move(floors: FloorId[], camera: THREE.Vector3, s: number, step: number, night: boolean): void;
}

export function visitors(finish: Finish, stuff: THREE.Material, shine: THREE.Material, pieces: readonly Piece[], shadow: THREE.Object3D): People {
  const group = new THREE.Group();
  const all: One[] = [];
  let seed = 11;
  const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = <T,>(list: readonly T[]) => list[Math.floor(dice() * list.length)]!;
  const someone = (floor: FloorId, x: number, z: number, turn: number, looks: Looks, size = 1, walk?: One['walk']) => {
    const m = new Massing(finish);
    upper(m, looks);
    const body = new THREE.Group();
    const inner = m.build(stuff, stuff);
    inner.name = 'upper';
    body.add(inner);
    const legs: THREE.Object3D[] = [];
    if (looks.wears !== 'saree') for (const s of [-1, 1]) {
      const l = new Massing(finish);
      leg(l, s, looks);
      const g = l.build(stuff, stuff);
      g.position.set(s * 0.085, 0.88, 0);
      body.add(g);
      legs.push(g);
    }
    body.traverse((o) => (o.castShadow = false));
    body.add(shadow.clone());
    body.scale.setScalar(size);
    body.position.set(x, floorOf(floor).y, z);
    body.rotation.y = turn;
    group.add(body);
    const one: One = { floor, body, legs, turn, beat: dice() * 9, rest: 0, ...(walk ? { walk } : {}) };
    all.push(one);
    return one;
  };
  const anyone = (extra: Partial<Looks> = {}): Looks => {
    const woman = dice() < 0.5;
    return {
      skin: pick(SKIN), top: pick(TOPS), legs: pick(LEGS), hair: pick(HAIR),
      wears: woman && dice() < 0.4 ? 'skirt' : 'trousers', cut: woman ? (dice() < 0.6 ? 'long' : 'bun') : 'short',
      ...(dice() < 0.35 ? { bag: pick(['#3f6a5c', '#2f3640', '#8a4a35']) } : {}), ...extra,
    };
  };
  const poses = ['down', 'chin', 'down', 'behind', 'phone', 'behind'] as const;
  for (const floor of ['b2', 'b1', 'g', 'l1', 'l2', 'l3'] as const) {
    const here = pieces.filter((p) => p.floor === floor);
    here.forEach((p, i) => {
      if (LIGHT ? i % 3 : i % 5 === 4) return;
      // Beside the exhibit, on the side away from the words, and looking at it
      const a = THREE.MathUtils.degToRad(p.at[2]);
      const [right, out] = [p.size[0] / 2 + 0.45, p.size[2] / 2 + 0.75];
      const [x, z] = [p.at[0] + Math.cos(a) * right + Math.sin(a) * out, p.at[1] - Math.sin(a) * right + Math.cos(a) * out];
      const turn = Math.atan2(p.at[0] - x, p.at[1] - z);
      someone(floor, x, z, turn, anyone({ pose: poses[(i + floor.length) % poses.length]!, ...(i === 1 ? { wears: 'saree', cut: 'bun', legs: pick(['#8a2f45', '#1f6a6a', '#c07a2a']), top: '#e3d3ae' } : {}) }), 0.95 + dice() * 0.1);
      if (i % 3 === 1) {
        // Someone's child, or a friend
        const child = i % 2 === 1;
        someone(floor, x + Math.cos(a) * 0.62 + Math.sin(a) * 0.2, z - Math.sin(a) * 0.62 + Math.cos(a) * 0.2, turn + 0.15, anyone({ pose: 'down' }), child ? 0.66 : 1);
      }
    });
    for (let i = 0; i < (LIGHT ? 1 : 3); i++) someone(floor, 0, 0, 0, anyone({ pose: i ? 'down' : 'behind', wears: 'trousers' }), 0.96 + dice() * 0.08, { at: 9 + i * ROUND * 0.37 + dice() * 6, pace: (i % 2 ? -1 : 1) * (0.62 + dice() * 0.25) });
    const guard = someone(floor, 0, 0, 0, { skin: SKIN[1]!, top: '#2c3a52', legs: '#1f2630', hair: HAIR[0]!, cap: '#1f2630', pose: 'point' }, 1.03, { at: ROUND * 0.55, pace: 0.7 });
    guard.guard = true;
    const lamp = new Massing();
    lamp.cylinder(0.03, 0.022, 0.02, 0.24, 1.42, 0.52, '#fff3d6', 12);
    const lit = lamp.build(shine, shine);
    const ray = new THREE.Mesh(new THREE.ConeGeometry(0.75, 4.2, 20, 1, true).translate(0, -2.1, 0).rotateX(-Math.PI / 2 - 0.12), new THREE.MeshBasicMaterial({ color: 0xffe9b8, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    ray.position.set(0.24, 1.43, 0.55);
    guard.body.add(lit, ray);
  }
  // A guide and a class in front of the T. rex, all in white and blue
  someone('b2', -0.6, 4.1, Math.PI, { skin: SKIN[2]!, top: '#2f6b55', legs: '#2f3337', hair: HAIR[1]!, cut: 'bun', pose: 'point' }).body.rotation.y = 0.35;
  for (let i = 0; i < (LIGHT ? 4 : 9); i++) {
    const girl = i % 2 === 0;
    const [x, z] = [-3.7 + (i % 5) * 0.78 + (i > 4 ? 0.36 : 0), 5.35 + Math.floor(i / 5) * 0.72];
    someone('b2', x, z, Math.PI + (i % 3 - 1) * 0.16, { skin: SKIN[i % 4]!, top: '#f1efe8', legs: girl ? '#f1efe8' : '#2c4a7c', hair: HAIR[i % 3]!, wears: girl ? 'skirt' : 'trousers', cut: girl ? 'long' : 'short', pose: i % 4 === 1 ? 'point' : 'down', ...(i % 3 === 0 ? { bag: ['#8a4a35', '#2c4a7c', '#3f6a5c'][i / 3]! } : {}) }, 0.7 + (i % 4) * 0.025);
  }
  const spot = { x: 0, z: 0, turn: 0 };
  return {
    group,
    human(number) {
      seed = (number % 2147483646) + 1;
      dice();
      const one = someone('g', 0, 0, 0, anyone({ pose: poses[number % poses.length]! }));
      // It moves by itself, and the city's own list of small parts must not hold it
      all.pop();
      one.body.removeFromParent();
      letGo(one.body);
      return one.body;
    },
    move(floors, camera, s, step, night) {
      for (const p of all) {
        const on = floors.includes(p.floor) && !!p.guard === night;
        p.body.visible = on;
        if (!on) continue;
        const { y } = floorOf(p.floor);
        if (p.walk) {
          if (p.rest > 0) p.rest -= step;
          else {
            p.walk.at += p.walk.pace * step;
            if (!p.guard && Math.sin(p.walk.at * 0.9 + p.beat) > 0.9995) p.rest = 5;
          }
          placeOn(p.walk.at, spot);
          const want = p.rest > 0 ? Math.atan2(-spot.x, -spot.z) : spot.turn + (p.walk.pace < 0 ? Math.PI : 0);
          const off = Math.atan2(Math.sin(want - p.body.rotation.y), Math.cos(want - p.body.rotation.y));
          p.body.rotation.y += step ? off * (1 - Math.exp(-step * 5)) : off;
          const swing = p.rest > 0 ? 0 : Math.sin(p.walk.at * 4.3 + p.beat);
          p.legs.forEach((l, i) => (l.rotation.x = (i ? -1 : 1) * swing * 0.42));
          p.body.position.set(spot.x + Math.sin(p.beat) * 0.25, y + Math.abs(swing) * 0.012, spot.z + Math.cos(p.beat) * 0.25);
        } else {
          // Nobody stands quite still
          p.body.rotation.y = p.body.rotation.y + (p.turn + 0.1 * Math.sin(s * 0.31 + p.beat) - p.body.rotation.y) * Math.min(1, step * 2);
          p.body.children[0]!.rotation.z = 0.012 * Math.sin(s * 0.8 + p.beat);
        }
        // Whoever is right in front of the camera steps out of the picture
        p.body.visible = Math.hypot(p.body.position.x - camera.x, p.body.position.z - camera.z) > 2.1 || Math.abs(camera.y - y - 1.5) > 2;
      }
    },
  };
}
