import * as THREE from 'three';
import { Massing, LIGHT, type Point } from './massing';
import type { Finish } from './surfaces';
import type { Sign } from './home';

/*
 * The Signal tower: a red and white lattice mast, a small hut, and a dish that listens to the sky.
 * The hut has a door that slides. What is behind it is not on any map.
 */

const RED = '#c8402f';
const WHITE = '#eef0ee';
const WALL = '#d9d3c4';
const BASE = '#8d9096';
const SLAB = '#a5a6a8';
const STEEL = '#8d97a6';
const DARK = '#2a2f38';
const DISH = '#e9ecee';
const COPPER = '#b0673a';
const BLUE = '#2f5f86';
const YELLOW = '#e2b13c';

export const signalFinish: Finish = {
  bevel: 0.03,
  plain: 0.12,
  colours: { [RED]: 'paint', [WHITE]: 'paint', [WALL]: 'plaster', [BASE]: 'plaster', [SLAB]: 'stone', [STEEL]: 'metal', [DARK]: 'metal', [DISH]: 'paint', [COPPER]: 'metal', [BLUE]: 'gloss', [YELLOW]: 'paint' },
};

/** The hut: where its middle is, and its size. Its door is in the front. */
const HUT = { x: -2.7, z: 0.9, w: 6, h: 2.9, d: 4.4 };
export const DOOR = { x: -1.6, wide: 1.5, high: 2.25, front: HUT.z + HUT.d / 2 };
const MAST = { x: 2.9, z: -3.2, tall: 21.4, foot: 1.55, top: 0.34 };
/** Where the dish turns: its foot, and the height of its axle. */
const DISH_AT = { x: 3.2, z: 2.6, y: 3.3 };
const R = 2.35;
export const SIGNAL_VIEW = { target: [0.4, 12.4, 0], from: [-0.3, 0.2, 1], size: [16.5, 28] } as const;

const half = (y: number) => THREE.MathUtils.lerp(MAST.foot, MAST.top, y / MAST.tall);

function mast(m: Massing) {
  m.at(MAST.x, 0.2, MAST.z, 12, (p) => {
    const floors = LIGHT ? 9 : 12;
    const corner = (i: number, y: number): Point => {
      const h = half(y);
      const [x, z] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4]!;
      return [x! * h, y, z! * h];
    };
    for (let i = 0; i < 4; i++) p.box(0.7, 0.35, 0.7, corner(i, 0)[0], -0.12, corner(i, 0)[2], SLAB);
    // Sections get lower towards the top, as the mast gets thinner
    const level = (k: number) => MAST.tall * (1 - (1 - k / floors) ** 1.25);
    for (let k = 0; k < floors; k++) {
      const [a, b] = [level(k), level(k + 1)];
      const shade = Math.floor((k * 6) / floors) % 2 ? WHITE : RED;
      for (let i = 0; i < 4; i++) {
        p.rod(corner(i, a), corner(i, b), 0.095 - k * 0.003, shade, 0.092 - k * 0.003, 7);
        p.rod(corner(i, a), corner(i + 1, b), 0.036, shade, 0.036, 5).rod(corner(i + 1, a), corner(i, b), 0.036, shade, 0.036, 5);
        p.rod(corner(i, b), corner(i + 1, b), 0.042, shade, 0.042, 5);
      }
    }
    // A ladder up the middle, in a cage of hoops
    for (const x of [-0.17, 0.17]) p.rod([x, 0, 0], [x, MAST.tall - 1, 0], 0.024, STEEL, 0.024, 4);
    for (let y = 0.4; y < MAST.tall - 1; y += LIGHT ? 0.8 : 0.4) p.rod([-0.17, y, 0], [0.17, y, 0], 0.016, STEEL, 0.016, 4);
    // Two platforms with railings
    for (const y of [9.6, 16.2]) {
      const w = half(y) + 0.62;
      p.box(w * 2, 0.07, w * 2, 0, y, 0, STEEL);
      for (const h of [0.45, 0.9]) for (let i = 0; i < 4; i++) p.at(0, y + h, 0, i * 90, (q) => q.rod([-w, 0, w], [w, 0, w], 0.026, YELLOW, 0.026, 4));
      for (let i = 0; i < 4; i++) p.at(0, y, 0, i * 90, (q) => { for (const x of [-1, 0]) q.rod([x * w, 0, w], [x * w, 0.9, w], 0.026, YELLOW, 0.026, 4); });
    }
    // Drums that talk to other towers, and flat aerials for phones
    const drum = (turn: number, y: number, r: number) => p.at(0, y, 0, turn, (q) => {
      const z = half(y) + 0.28;
      q.mesh(new THREE.CylinderGeometry(r, r * 0.92, 0.46, 22).rotateX(Math.PI / 2), 0, 0, z + 0.2, WHITE).mesh(new THREE.TorusGeometry(r, 0.035, 6, 24), 0, 0, z + 0.43, STEEL).rod([0, 0, 0], [0, 0, z], 0.07, STEEL, 0.07, 6);
    });
    drum(-28, 8.1, 0.62);
    drum(62, 11.6, 0.5);
    drum(-100, 12.6, 0.56);
    drum(20, 13.9, 0.42);
    for (let i = 0; i < 6; i++) p.at(0, 18.1, 0, i * 60 + 15, (q) => q.box(0.24, 1.5, 0.11, 0, -0.75, 0.98, WHITE).rod([0, 0.45, 0.3], [0, 0.45, 0.95], 0.026, STEEL, 0.026, 4).rod([0, -0.45, 0.3], [0, -0.45, 0.95], 0.026, STEEL, 0.026, 4));
    // Whips at the top
    p.rod([0, MAST.tall, 0], [0, MAST.tall + 2.2, 0], 0.05, WHITE, 0.02, 6).cylinder(0.42, 0.42, 0.05, 0, MAST.tall, 0, STEEL, 12);
    for (const x of [-0.3, 0.3]) p.rod([x, MAST.tall, 0], [x, MAST.tall + 1.2, 0], 0.02, STEEL, 0.012, 4);
  });
}

function hut(m: Massing) {
  const { x, z, w, h, d } = HUT;
  const [y, t] = [0.2, 0.2];
  const front = z + d / 2;
  m.at(0, y, 0, 0, (p) => {
    // Walls round an empty middle, so the camera can really go in
    p.box(t, h, d, x - w / 2 + t / 2, 0, z, WALL).box(t, h, d, x + w / 2 - t / 2, 0, z, WALL).box(w, h, t, x, 0, z - d / 2 + t / 2, WALL);
    const [l, r] = [DOOR.x - DOOR.wide / 2, DOOR.x + DOOR.wide / 2];
    p.box(l - (x - w / 2), h, t, (l + x - w / 2) / 2, 0, front - t / 2, WALL).box(x + w / 2 - r, h, t, (r + x + w / 2) / 2, 0, front - t / 2, WALL).box(DOOR.wide, h - DOOR.high, t, DOOR.x, DOOR.high, front - t / 2, WALL);
    p.box(w + 0.12, 0.42, 0.06, x, 0, z - d / 2 - 0.02, BASE).box(l - (x - w / 2) + 0.05, 0.42, 0.06, (l + x - w / 2) / 2 - 0.03, 0, front + 0.02, BASE).box(x + w / 2 - r + 0.05, 0.42, 0.06, (r + x + w / 2) / 2 + 0.03, 0, front + 0.02, BASE);
    // A flat roof with an edge
    p.box(w + 0.7, 0.2, d + 0.7, x, h, z, SLAB).box(w + 0.7, 0.22, 0.16, x, h + 0.2, front + 0.27, WHITE).box(w + 0.7, 0.22, 0.16, x, h + 0.2, z - d / 2 - 0.27, WHITE);
    for (const s of [-1, 1]) p.box(0.16, 0.22, d + 0.7, x + s * (w / 2 + 0.27), h + 0.2, z, WHITE);
    // The frame of the door, its rail, a step and a small roof over it
    for (const s of [-1, 1]) p.box(0.1, DOOR.high, 0.12, DOOR.x + s * (DOOR.wide / 2 + 0.05), 0, front + 0.02, DARK);
    p.box(DOOR.wide * 2 + 0.5, 0.1, 0.14, DOOR.x + DOOR.wide / 2, DOOR.high + 0.02, front + 0.08, DARK).box(DOOR.wide + 0.8, 0.12, 0.9, DOOR.x, -0.03, front + 0.45, SLAB);
    // Joints between the panels of the wall, and a gutter with its pipe
    for (const jx of [-2.62, 0.02]) p.box(0.03, h - 0.44, 0.02, jx, 0.43, front, BASE);
    p.box(w + 0.5, 0.09, 0.1, x, h - 0.1, front + 0.36, STEEL).rod([x - w / 2 - 0.1, h - 0.06, front + 0.3], [x - w / 2 + 0.06, 0.1, front + 0.1], 0.045, STEEL, 0.045, 7);
    // Beside the door: a keypad, a bell, and a camera that sees who comes
    p.box(0.2, 0.32, 0.07, r + 1.72, 1.12, front + 0.03, DARK).box(0.14, 0.07, 0.02, r + 1.72, 1.32, front + 0.07, '#8fe0c0');
    for (let k = 0; k < 9; k++) p.box(0.03, 0.028, 0.02, r + 1.68 + (k % 3) * 0.042, 1.16 + Math.floor(k / 3) * 0.045, front + 0.07, WHITE);
    p.rod([l - 0.42, 2.72, front], [l - 0.42, 2.66, front + 0.34], 0.022, STEEL, 0.022, 5).at(l - 0.42, 2.56, front + 0.4, 24, (q) => q.box(0.15, 0.14, 0.36, 0, 0, 0, WHITE).box(0.18, 0.03, 0.44, 0, 0.14, 0.03, WHITE).box(0.1, 0.09, 0.03, 0, 0.025, 0.19, DARK));
    // The lamp over the door, in a cage
    p.box(0.3, 0.06, 0.2, DOOR.x, h - 0.32, front + 0.1, DARK).window(0.2, 0.13, DOOR.x, h - 0.46, front + 0.12);
    for (const bx of [-0.11, 0, 0.11]) p.box(0.012, 0.16, 0.012, DOOR.x + bx, h - 0.48, front + 0.2, DARK);
    // Cables along the wall, down to a box
    for (const [k, c] of [DARK, COPPER].entries()) p.tube([[x + w / 2 - 0.15, h - 0.35 - k * 0.07, front + 0.05], [r + 1.95, h - 0.36 - k * 0.07, front + 0.05], [r + 1.75 + k * 0.05, h - 0.55, front + 0.05], [r + 1.72 + k * 0.05, 1.45, front + 0.05]], 0.02, c, 14);
    // Two windows to the left, with a frame and bars
    for (const wx of [-4.75, -3.45]) {
      for (const s of [-1, 1]) p.box(0.07, 0.92, 0.1, wx + s * 0.51, 1.1, front + 0.03, DARK);
      p.box(1.09, 0.06, 0.1, wx, 1.97, front + 0.03, DARK);
      p.window(0.95, 0.85, wx, 1.15, front + 0.01).box(1.15, 0.07, 0.16, wx, 1.05, front + 0.05, WHITE).box(1.1, 0.07, 0.1, wx, 2.02, front + 0.04, WHITE);
      for (const b of [-0.24, 0, 0.24]) p.box(0.035, 0.85, 0.035, wx + b, 1.15, front + 0.1, DARK);
    }
    // Machines: an air conditioner, a meter box, a gas bottle, and cables that run to the mast
    p.box(0.42, 0.75, 0.95, x - w / 2 - 0.24, 1.2, z + 0.5, WHITE).mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 20).rotateZ(Math.PI / 2), x - w / 2 - 0.46, 1.6, z + 0.5, DARK).box(0.3, 0.7, 0.5, x - w / 2 - 0.14, 0.7, z - 1.2, STEEL);
    p.cylinder(0.32, 0.36, 0.16, x - 1.6, h + 0.2, z - 0.7, STEEL, 14).cylinder(0.05, 0.05, 1.3, x - 1.6, h + 0.3, z - 0.7, STEEL, 6);
    p.box(1.3, 0.55, 0.9, x + 0.4, h + 0.2, z - 0.8, STEEL).mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 20), x + 0.4, h + 0.78, z - 0.8, DARK);
    for (const [k, c] of [DARK, COPPER, DARK].entries()) p.tube([[x + w / 2 - 0.4, h + 0.3, z - 1.3 - k * 0.1], [x + w / 2 + 0.6, h + 0.5, z - 2 - k * 0.1], [MAST.x - 0.9, h + 0.3, MAST.z + 0.9 - k * 0.1], [MAST.x - 0.7, 6, MAST.z + 0.5 - k * 0.08]], 0.045, c, 20);
    // A small dish on the roof, always looking elsewhere
    p.at(x - 2.1, h + 0.2, z + 1.2, -40, (q) => q.rod([0, 0, 0], [0, 0.7, 0], 0.05, STEEL).mesh(new THREE.SphereGeometry(0.62, 18, 8, 0, Math.PI * 2, 0, 0.85).rotateX(-1.1 - Math.PI / 2 + 0.4).scale(1, 1, 1), 0, 0.95, -0.35, DISH));
  });
}

export function signalOutside(m: Massing) {
  m.box(12.6, 0.2, 12, 0, 0, -0.1, SLAB);
  hut(m);
  mast(m);
  // The foot of the large dish: a round base with a ladder and a cabinet
  m.at(DISH_AT.x, 0.2, DISH_AT.z, 0, (p) => {
    p.cylinder(1.35, 1.5, 0.32, 0, 0, 0, SLAB, 28).cylinder(0.62, 0.86, 1.5, 0, 0.32, 0, WHITE, 24).cylinder(0.78, 0.78, 0.14, 0, 1.82, 0, STEEL, 24);
    for (let i = 0; i < 12; i++) p.at(0, 0.32, 0, i * 30, (q) => q.cylinder(0.05, 0.05, 0.07, 0, 0, 1.05, STEEL, 6));
    p.at(0, 0, 0, 35, (q) => q.box(0.55, 0.85, 0.32, 0, 0.32, 1.02, BLUE).box(0.4, 0.05, 0.02, 0, 0.95, 1.19, YELLOW));
  });
  // A fence with a gate, and lamps by the way in
  const post = (x: number, z: number) => m.cylinder(0.045, 0.045, 1.25, x, 0.2, z, STEEL, 6);
  const wire = (a: Point, b: Point) => { for (const y of [0.55, 0.95, 1.38]) m.rod([a[0], y, a[2]], [b[0], y, b[2]], 0.014, STEEL, 0.014, 4); };
  for (let i = 0; i < 7; i++) { post(-6.1, -5.9 + i * 1.95); post(6.1, -5.9 + i * 1.95); post(-6.1 + i * 2.033, -5.9); }
  for (const x of [-6.1, -4.6, -3.1, 1, 2.7, 4.4, 6.1]) post(x, 5.75);
  wire([-6.1, 0, -5.9], [-6.1, 0, 5.75]);
  wire([6.1, 0, -5.9], [6.1, 0, 5.75]);
  wire([-6.1, 0, -5.9], [6.1, 0, -5.9]);
  wire([-6.1, 0, 5.75], [-3.1, 0, 5.75]);
  wire([1, 0, 5.75], [6.1, 0, 5.75]);
  for (const x of [-3.1, 1]) m.box(0.24, 1.6, 0.24, x, 0.2, 5.75, WHITE).box(0.34, 0.08, 0.34, x, 1.8, 5.75, RED).window(0.2, 0.2, x, 1.9, 5.75);
  // A path of slabs to the door, and a yellow and black edge in front of the dish
  for (let i = 0; i < 4; i++) m.box(1.7, 0.05, 0.62, DOOR.x, 0.19, 4.05 + i * 0.72 - 0.2, WHITE);
  for (let i = 0; i < 18; i++) m.at(DISH_AT.x, 0.2, DISH_AT.z, i * 20, (p) => p.box(0.7, 0.05, 0.24, 0, 0, 2.02, i % 2 ? DARK : YELLOW));
}

/** The arms that hold the dish, turning on the foot. */
const yoke = (m: Massing) => {
  m.cylinder(0.72, 0.72, 0.24, 0, 0, 0, STEEL, 24).box(1.7, 0.2, 0.6, 0, 0.2, 0, WHITE);
  for (const s of [-1, 1]) m.box(0.2, 1.15, 0.5, s * 0.82, 0.3, 0, WHITE).mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 18).rotateZ(Math.PI / 2), s * 0.84, 1.24, 0, DARK);
  m.box(0.42, 0.42, 0.4, 0.2, 0.4, -0.2, BLUE);
};

/** The dish itself, looking along +z. */
const bowl = (m: Massing) => {
  const curve = (r: number) => r * r * 0.17;
  const n = LIGHT ? 7 : 10;
  const inside = Array.from({ length: n + 1 }, (_, i) => new THREE.Vector2(Math.max(0.001, (i / n) * R), curve((i / n) * R) + 0.06));
  const outside = inside.map((p) => new THREE.Vector2(p.x, p.y - 0.07)).reverse();
  m.mesh(new THREE.LatheGeometry([...inside, ...outside].reverse(), LIGHT ? 32 : 48).rotateX(Math.PI / 2), 0, 0, 0.35, DISH);
  m.mesh(new THREE.TorusGeometry(R, 0.05, 8, LIGHT ? 32 : 56), 0, 0, 0.35 + curve(R) + 0.03, RED);
  // Ribs and rings on the back
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const at = (r: number, back: number): Point => [Math.cos(a) * r, Math.sin(a) * r, 0.35 + curve(r) - back];
    m.rod(at(0.3, 0.3), at(1.35, 0.24), 0.035, STEEL, 0.035, 5).rod(at(1.35, 0.24), at(R - 0.05, 0.04), 0.035, STEEL, 0.03, 5).rod(at(1.35, 0.24), at(1.35, 0), 0.03, STEEL, 0.03, 4);
  }
  m.mesh(new THREE.TorusGeometry(1.35, 0.03, 5, 36), 0, 0, 0.35 + curve(1.35) - 0.24, STEEL);
  m.mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 20).rotateX(Math.PI / 2), 0, 0, 0.12, WHITE).box(1.5, 0.22, 0.22, 0, -0.11, 0, STEEL);
  // A heavy weight behind, and the feed in front on four legs
  for (const s of [-1, 1]) m.rod([s * 0.4, 0, 0], [s * 0.34, 0, -0.8], 0.06, STEEL, 0.06, 6);
  m.box(0.95, 0.42, 0.34, 0, -0.21, -0.9, DARK);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    m.rod([Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.35 + curve(1.55)], [0, 0, 2.15], 0.035, STEEL, 0.03, 5);
  }
  m.mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.34, 18).rotateX(Math.PI / 2), 0, 0, 2.15, COPPER).mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.3, 14).rotateX(Math.PI / 2), 0, 0, 2.42, DARK);
};

/** A steel door: two pressed panels, a round window, rivets round the edge and stripes at the foot. */
const slider = (m: Massing) => {
  const w = DOOR.wide + 0.12;
  m.box(w, DOOR.high, 0.08, 0, 0, 0, BLUE).box(w - 0.3, 0.72, 0.03, 0, 0.36, 0.045, '#3a6f99').box(w - 0.3, 0.82, 0.03, 0, 1.22, 0.045, '#3a6f99');
  for (const y of [0.05, DOOR.high - 0.09]) m.box(w, 0.05, 0.05, 0, y, 0.03, STEEL);
  for (const s of [-1, 1]) m.box(0.05, DOOR.high, 0.05, s * (w / 2 - 0.025), 0, 0.03, STEEL);
  m.mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 26), 0.12, 1.64, 0.075, STEEL).mesh(new THREE.CircleGeometry(0.2, 26), 0.12, 1.64, 0.072, DARK);
  m.rod([-0.56, 0.86, 0.14], [-0.56, 1.4, 0.14], 0.028, YELLOW, 0.028, 8);
  for (const y of [0.9, 1.36]) m.rod([-0.56, y, 0.02], [-0.56, y, 0.14], 0.022, STEEL, 0.022, 6);
  for (let i = 0; i < 9; i++) m.box(w / 9, 0.16, 0.02, -w / 2 + (i + 0.5) * (w / 9), 0.12, 0.045, i % 2 ? DARK : YELLOW);
  if (!LIGHT) for (let i = 0; i < 7; i++) for (const s of [-1, 1]) m.ball(0.018, s * (w / 2 - 0.07), 0.42 + i * 0.27, 0.05, STEEL);
};

export const signalSigns: Sign[] = [{ text: 'SIGNAL STATION', at: [-4.1, 2.62, DOOR.front + 0.03], size: [2.5, 0.27], colour: '#33485c' }];

/** Where the lamps hang in the passage behind the door, from its mouth inwards. */
const PASSAGE = { wide: 1.86, high: 2.5, back: HUT.z - HUT.d / 2 + 0.24 };
const PASSAGE_LAMPS = [2.3, 1.05, -0.2];

/** The passage behind the door: panelled walls, machines that blink, pipes, and a heavy door at the end. It has its own light, so nothing outside has to change. */
function passage() {
  const { wide, high, back } = PASSAGE;
  const mouth = DOOR.front - 0.19;
  const [long, mid, w] = [mouth - back, (mouth + back) / 2, wide / 2];
  const m = new Massing(signalFinish);
  const [panel, floor, seam] = ['#77808c', '#4b5159', '#23272e'];
  m.at(DOOR.x, 0.2, 0, 0, (p) => {
    p.box(wide, 0.05, long, 0, -0.02, mid, floor).box(wide, 0.06, long, 0, high, mid, seam).box(wide, high, 0.06, 0, 0, back, panel);
    for (const s of [-1, 1]) {
      p.box(0.06, high, long, s * w, 0, mid, panel).box(0.05, 0.16, long, s * (w - 0.04), 0, mid, seam).box(0.05, 0.05, long, s * (w - 0.04), 1.08, mid, YELLOW);
      for (let z = mouth - 0.5; z > back; z -= 0.72) p.box(0.09, high, 0.05, s * (w - 0.03), 0, z, seam);
      p.rod([s * (w - 0.16), high - 0.16, mouth], [s * (w - 0.16), high - 0.16, back], 0.05, s > 0 ? COPPER : STEEL, 0.05, 8).rod([s * (w - 0.28), high - 0.09, mouth], [s * (w - 0.28), high - 0.09, back], 0.026, DARK, 0.026, 6);
    }
    // Stripes on the floor that lead in
    for (const s of [-1, 1]) p.box(0.05, 0.02, long, s * 0.56, 0.03, mid, YELLOW);
    for (let z = mouth - 0.3; z > back; z -= 0.3) p.box(wide - 0.1, 0.012, 0.02, 0, 0.026, z, seam);
    // Machines along both walls
    for (const [s, z] of [[1, 1.62], [1, 0.92], [-1, 0.3], [1, -0.4]] as const) {
      p.box(0.34, 1.86, 0.6, s * (w - 0.2), 0.04, z, '#2c333d');
      for (let k = 0; k < 8; k++) p.box(0.02, 0.15, 0.52, s * (w - 0.375), 0.18 + k * 0.205, z, k % 3 ? '#454f5c' : '#39424d');
    }
    // The heavy door at the end, with its wheel
    p.box(1.16, 2.06, 0.06, 0, 0, back + 0.05, DARK).box(1, 1.92, 0.08, 0, 0.03, back + 0.08, '#8b939c');
    for (let i = 0; i < 7; i++) p.box(1 / 7, 0.14, 0.02, -0.5 + (i + 0.5) / 7, 0.12, back + 0.125, i % 2 ? DARK : YELLOW);
    p.mesh(new THREE.TorusGeometry(0.24, 0.026, 8, 30), 0, 1.1, back + 0.24, RED).cylinder(0.05, 0.05, 0.01, 0, 1.1, back + 0.2, STEEL, 8);
    for (let i = 0; i < 3; i++) p.rod([Math.cos((i * Math.PI) / 3) * 0.24, 1.1 + Math.sin((i * Math.PI) / 3) * 0.24, back + 0.24], [-Math.cos((i * Math.PI) / 3) * 0.24, 1.1 - Math.sin((i * Math.PI) / 3) * 0.24, back + 0.24], 0.016, STEEL, 0.016, 5);
    p.rod([0, 1.1, back + 0.1], [0, 1.1, back + 0.24], 0.04, STEEL, 0.04, 8);
    for (const y of [0.35, 1, 1.65]) p.box(0.12, 0.16, 0.06, 0.52, y, back + 0.12, STEEL);
  });
  const uniforms = { beat: { value: 1 }, day: { value: 1 }, seconds: { value: 0 } };
  const lit = new THREE.ShaderMaterial({
    vertexColors: true, uniforms,
    vertexShader: 'varying vec3 vP; varying vec3 vN; varying vec3 vC; void main() { vP = position; vN = normal; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec3 vP; varying vec3 vN; varying vec3 vC; uniform float beat; uniform float day;
      void main() {
        vec3 n = normalize(vN);
        vec3 light = vec3(0.035, 0.04, 0.055);
        ${PASSAGE_LAMPS.map((z, i) => `{ vec3 to = vec3(${DOOR.x.toFixed(2)}, 2.5, ${z.toFixed(2)}) - vP; float d = dot(to, to); light += ${i === 1 ? 'vec3(1.0, 0.1, 0.06) * beat * 1.9' : 'vec3(0.8, 0.9, 1.0) * 0.62'} * (0.25 + 0.75 * max(0.0, dot(n, normalize(to)))) / (0.5 + d); }`).join('\n')}
        // Daylight, or the lamp over the door, falls in through the opening
        float deep = ${mouth.toFixed(2)} - vP.z;
        light += vec3(1.0, 0.96, 0.9) * day * exp(-deep * 1.15) * (0.35 + 0.65 * max(0.0, n.y * 0.7 + n.z * 0.6));
        // Darker where walls meet
        float corner = smoothstep(0.0, 0.4, ${(0.2 + high).toFixed(2)} - vP.y) * smoothstep(-0.25, 0.45, vP.y - 0.1);
        gl_FragColor = vec4(vC * light * (0.45 + 0.55 * corner), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const group = m.build(lit, lit);
  group.children.forEach((o) => (o.castShadow = o.receiveShadow = false));
  // The lamps themselves
  const lamps = PASSAGE_LAMPS.map((z, i) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(i === 1 ? 0.3 : 0.9, 0.05, 0.12), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff3322 : 0xdfeeff, fog: false, toneMapped: false }));
    bar.position.set(DOOR.x, 0.2 + high - 0.05, z);
    group.add(bar);
    return bar.material;
  });
  // Small lights on the machines
  const spots = [[1, 1.62], [1, 0.92], [-1, 0.3], [1, -0.4]] as const;
  const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.022, 0.034), new THREE.MeshBasicMaterial({ fog: false, toneMapped: false }), spots.length * 8 * 5);
  const [o, tint] = [new THREE.Object3D(), new THREE.Color()];
  const blink: number[] = [];
  spots.forEach(([s, z], a) => {
    for (let k = 0; k < 8; k++) for (let i = 0; i < 5; i++) {
      o.position.set(DOOR.x + s * (w - 0.392), 0.2 + 0.26 + k * 0.205, z - 0.2 + i * 0.07);
      o.updateMatrix();
      leds.setMatrixAt(a * 40 + k * 5 + i, o.matrix);
      blink.push((a * 40 + k * 5 + i) * 2.39996);
    }
  });
  group.add(leds);
  return {
    group,
    move(seconds: number, beat: number, day: number) {
      uniforms.beat.value = beat;
      uniforms.day.value = day;
      lamps[1]!.color.setRGB(1, 0.12, 0.08).multiplyScalar(0.25 + 0.75 * beat);
      blink.forEach((p, i) => leds.setColorAt(i, tint.set(i % 7 === 3 ? 0xff5a3c : i % 3 ? 0x49e6a2 : 0x59b8ff).multiplyScalar(Math.sin(seconds * (2 + (i % 5)) + p) > 0.1 ? 1 : 0.12)));
      leds.instanceColor!.needsUpdate = true;
    },
  };
}

function softSpot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 1], [0.12, 0.7], [0.4, 0.18], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  draw.fillStyle = g;
  draw.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const ease = (a: number, b: number, k: number) => a + (b - a) * k;

export function buildSignal(body: THREE.Material, glass: THREE.Material) {
  const group = new THREE.Group();
  const made = (draw: (m: Massing) => void) => {
    const m = new Massing(signalFinish);
    draw(m);
    return m.build(body, glass);
  };
  const [turning, tipping, door] = [made(yoke), made(bowl), made(slider)];
  const pan = new THREE.Group();
  pan.position.set(DISH_AT.x, 2.16, DISH_AT.z);
  tipping.position.y = 1.24;
  pan.add(turning, tipping);
  door.position.set(DOOR.x, 0.2, DOOR.front + 0.1);
  group.add(pan, door);

  const inside = passage();
  group.add(inside.group);
  inside.group.visible = false;

  const spot = softSpot();
  const glowing = (color: number, size: number, x: number, y: number, z: number, into: THREE.Object3D = group) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0 }));
    s.scale.setScalar(size);
    s.position.set(x, y, z);
    into.add(s);
    return s;
  };
  // Aircraft lights up the mast, a lamp over the door, and the light of the feed when there is a signal
  const lamps = [[MAST.tall + 2.45, 0], [16.4, 0.5], [9.8, 0.5]].map(([y, late]) => ({ s: glowing(0xff3a28, 2.2, MAST.x, 0.2 + y!, MAST.z), late: late! }));
  const porch = glowing(0xffc27a, 3.2, DOOR.x, 2.75, DOOR.front + 0.5);
  const feed = glowing(0x8fe6ff, 1.7, 0, 0, 2.6, tipping);
  const warn = glowing(0xff2a1c, 7, DOOR.x, 2.4, DOOR.front + 0.7);

  let alarm = 0;
  let open = 0;
  let held = 0;
  const aim = { turn: 0.5, up: 0.7 };
  const to = { turn: 0.5, up: 0.7 };
  return {
    group,
    /** The parts that start the mission when clicked. */
    dish: pan,
    /** From 0 to 1: how far the door is open. */
    door(share: number) {
      open = share;
      door.position.x = DOOR.x + share * (DOOR.wide + 0.1);
      inside.group.visible = share > 0.01;
    },
    /** From 0 to 1: how much of an emergency it is. The dish stops wandering and looks at one spot in the sky. */
    alarm(share: number) {
      alarm = share;
    },
    move(seconds: number, glow: number, still = false) {
      // It wanders over the sky, and rests now and then
      const s = seconds * 0.11;
      to.turn = 0.35 + Math.sin(s) * 0.55 + Math.sin(s * 0.37 + 1) * 0.35;
      to.up = 0.62 + Math.sin(s * 0.71 + 2) * 0.2;
      held += ((alarm > 0 ? 1 : 0) - held) * (still ? 1 : 0.02);
      aim.turn = ease(to.turn, -0.15, held);
      aim.up = ease(to.up, 1.12, held);
      pan.rotation.y = aim.turn;
      tipping.rotation.x = -aim.up;
      const night = 0.35 + 0.65 * glow;
      lamps.forEach(({ s: lamp, late }) => (lamp.material.opacity = (still ? 0.7 : ((seconds * 0.55 + late) % 1 < 0.45 ? 1 : 0.12)) * night));
      const beat = still ? 0.7 : 0.55 + 0.45 * Math.sin(seconds * 5.2);
      porch.material.opacity = 0.5 * glow * (1 - alarm);
      feed.material.opacity = Math.max((0.2 + 0.16 * Math.sin(seconds * 2.1)) * night, alarm * beat * (0.45 + 0.55 * glow));
      warn.material.opacity = alarm * beat * (0.25 + 0.35 * glow);
      if (open > 0.01) inside.move(seconds, beat, open * (1 - 0.82 * glow));
    },
  };
}
export type Signal = ReturnType<typeof buildSignal>;
