import * as THREE from 'three';
import { PROJECTS } from '../work';
import { cup, DARK_TEAK, GOLD, GRASS, LEAF, LIGHT_LEAF, PAPER, STONE } from './furniture';
import type { Moving, Sign } from './home';
import type { Massing } from './massing';
import { workPictures } from './pictures';
import type { Act, Interior, Kit, Way } from './room';
import type { Finish } from './surfaces';
import darkSite from './ipoint/dark.webp?url';
import lightSite from './ipoint/light.webp?url';

/*
 * The one place that shows every project. Each project is a machine that starts up when it is opened, with real
 * pictures of the project on its screen. The words and links come from src/work.ts. The front faces +z.
 */
const WALL = '#465260';
const BLACK = '#171b20';
const GRAPHITE = '#2a3139';
const WHITE = '#f1f4f6';
const OAK = '#c39461';
const FLOOR = '#7b858f';
const GREY = '#8d969b';
const STEEL = '#c9d1d7';

export const labFinish: Finish = {
  bevel: 0.03,
  plain: 0.07,
  colours: { [WALL]: 'plaster', [OAK]: 'wood', [DARK_TEAK]: 'wood', [STONE]: 'stone', [LEAF]: 'leaf', [LIGHT_LEAF]: 'leaf', [GRASS]: 'grass', [STEEL]: 'metal', [GREY]: 'metal', [FLOOR]: 'gloss', [BLACK]: 'gloss', [GRAPHITE]: 'gloss' },
};

const ROOMS = { bench: -5.2, main: 0, tests: 5.2 } as const;
type RoomId = keyof typeof ROOMS;
const BACK = -1.7;
const FRONT = 0.9;
const FLOOR_Y = 0.35;
const SCALE = 0.64;
const TOP = 3.25;
const DOORWAY = { z: BACK - 0.83, w: 1.09, h: 2.15 };
const { smoothstep, lerp, clamp } = THREE.MathUtils;

const tintOf = (id: string) => PROJECTS.find((p) => p.id === id)!.tint;

/* ---------- outside ---------- */

/** Upright oak slats on black, standing on z and facing the front. */
function slats(m: Massing, from: number, to: number, y: number, h: number, z: number, step = 0.14) {
  m.of('paint').box(to - from, h, 0.03, (from + to) / 2, y, z, BLACK).of('wood');
  const n = Math.round((to - from) / step);
  for (let i = 0; i < n; i++) m.box(step * 0.55, h, 0.06, from + ((to - from) / n) * (i + 0.5), y, z + 0.04, OAK);
  m.of();
}

/** The upper floor stands over the entrance, further forward than the glass below. */
const UP = { x: 2.6, w: 8.6, y: TOP + 0.44, h: 2, back: -3.4, front: 2.1 };

export function labOutside(m: Massing) {
  m.box(17.4, 0.12, 13.2, 0, 0, 0, GRASS);
  // Large slabs lead to the door and run along the glass
  m.of('stone').box(16.8, 0.05, 1.7, 0, 0.1, 1.9, '#a9adb0');
  for (let i = 0; i < 4; i++) m.box(2.7, 0.05, 0.86, 0, 0.1, 3.3 + i * 0.96, i % 2 ? '#b9bdbf' : '#a9adb0');
  m.of();

  // Floor, back, sides and the walls between the rooms
  m.box(16, FLOOR_Y, 5.6, 0, 0, BACK, STONE).of('paint').box(15.9, 2.9, 0.16, 0, FLOOR_Y, BACK - 2.65, GRAPHITE);
  for (let i = 0; i < 33; i++) m.box(0.05, 2.9, 0.05, -7.9 + i * 0.494, FLOOR_Y, BACK - 2.75, BLACK);
  for (const x of [-7.88, 7.88]) m.box(0.16, 2.9, 5.3, x, FLOOR_Y, BACK, GRAPHITE);
  const [near, far, back] = [DOORWAY.z + DOORWAY.w / 2, DOORWAY.z - DOORWAY.w / 2, BACK - 2.6];
  for (const x of [-2.6, 2.6]) {
    m.of('plaster').box(0.07, 2.9, far - back, x, FLOOR_Y, (far + back) / 2, WALL).box(0.07, 2.9, FRONT - near, x, FLOOR_Y, (FRONT + near) / 2, WALL).box(0.07, 2.9 - DOORWAY.h, DOORWAY.w, x, FLOOR_Y + DOORWAY.h, DOORWAY.z, WALL);
    m.of('wood').box(0.3, 0.05, DOORWAY.w + 0.1, x, FLOOR_Y + DOORWAY.h - 0.03, DOORWAY.z, OAK).of('metal').box(0.3, 0.03, DOORWAY.w, x, FLOOR_Y, DOORWAY.z, GREY).of('wood');
    for (const z of [near + 0.02, far - 0.02]) m.box(0.3, DOORWAY.h - 0.03, 0.05, x, FLOOR_Y, z, OAK);
  }
  m.of('paint').box(15.9, 0.1, 5.3, 0, TOP, BACK, BLACK);

  // One white band runs over the ground floor and down its left end. The right end is oak
  m.box(17, 0.34, 7, -0.05, TOP + 0.1, BACK + 0.5, WHITE).box(0.34, TOP + 0.4, 7, -8.38, 0.06, BACK + 0.5, WHITE).box(16.4, 0.04, 6.4, 0, TOP + 0.43, BACK + 0.5, '#6c757c').of();
  m.at(7.96, 0, BACK + 0.05, 90, (s) => slats(s, -2.7, 2.7, 0.12, TOP, 0.02));
  // A line of light under the edge
  m.window(16, 0.05, 0, TOP + 0.04, 1.62);

  upstairs(m);
  // Solar panels on the open part of the roof
  for (let i = 0; i < 3; i++) for (const z of [-3.4, -1.5, 0.4]) {
    const x = -7 + i * 1.86;
    m.of('metal').tilted(1.72, 0.05, 1.4, x, TOP + 0.76, z, 0.26, '#39424c').of('gloss').tilted(1.66, 0.02, 1.34, x, TOP + 0.79, z + 0.008, 0.26, '#101c33');
    for (const k of [-1, 0, 1]) m.of('metal').tilted(0.012, 0.022, 1.34, x + k * 0.42, TOP + 0.792, z + 0.008, 0.26, '#43536b');
    m.box(0.05, 0.5, 0.05, x - 0.7, TOP + 0.4, z - 0.5, GREY).box(0.05, 0.5, 0.05, x + 0.7, TOP + 0.4, z - 0.5, GREY).of();
  }
  // Windows at the back
  for (let i = 0; i < 6; i++) m.window(1.7, 0.7, -6.4 + i * 2.56, 2.2, BACK - 2.78);
  grounds(m);
}

function upstairs(m: Massing) {
  const { x, w, y, h, back, front } = UP;
  const [d, z] = [front - back, (front + back) / 2];
  m.of('paint').box(w, h, d - 0.2, x, y, z - 0.1, GRAPHITE);
  // Its front is a deep black frame: the name on the left, one long window on the right
  m.box(w + 0.1, 0.16, 0.5, x, y - 0.02, front - 0.1, BLACK).box(w + 0.1, 0.16, 0.5, x, y + h - 0.12, front - 0.1, BLACK);
  for (const s of [-1, 1]) m.box(0.16, h, 0.5, x + (s * (w - 0.06)) / 2, y, front - 0.1, BLACK);
  m.box(w / 2 - 0.9, h - 0.24, 0.08, x - w / 4 - 0.43, y + 0.12, front - 0.12, BLACK);
  const [from, to] = [x - 0.9, x + w / 2 - 0.12];
  for (let i = 0; i < 4; i++) m.window((to - from) / 4 - 0.06, h - 0.3, from + ((to - from) / 4) * (i + 0.5), y + 0.14, front - 0.2);
  for (let i = 0; i <= 4; i++) m.of('metal').box(0.05, h - 0.28, 0.14, from + ((to - from) / 4) * i, y + 0.14, front - 0.16, BLACK);
  for (const s of [-1, 1]) m.at(x + (s * w) / 2, 0, z - 0.1, s * 90, (t) => slats(t, -d / 2 + 0.1, d / 2 - 0.3, y, h - 0.1, 0.02));
  // A thin white roof with light under it, cooling units and a dish
  m.of('paint').box(w + 0.5, 0.14, d + 0.4, x, y + h, z + 0.05, WHITE).of().window(w, 0.04, x, y + h - 0.03, front + 0.12).window(w, 0.04, x, y - 0.05, front - 0.02);
  const top = y + h + 0.14;
  for (const a of [0, 1]) m.of('metal').box(1.3, 0.62, 1, x + 0.9 + a * 1.6, top, -2.2, '#aab3ba').of('gloss').cylinder(0.38, 0.38, 0.05, x + 0.9 + a * 1.6, top + 0.62, -2.2, BLACK, 28).of('metal').box(0.7, 0.02, 0.04, x + 0.9 + a * 1.6, top + 0.67, -2.2, GREY);
  m.rod([x - 2.8, top, -1.8], [x - 2.8, top + 0.8, -1.8], 0.045, GREY);
  m.at(x - 2.8, top + 0.85, -1.8, 30, (k) => k.mesh(new THREE.SphereGeometry(0.62, 24, 8, 0, Math.PI * 2, 0, 0.95).rotateX(2.2), 0, 0.3, -0.35, WHITE).mesh(new THREE.SphereGeometry(0.61, 24, 8, 0, Math.PI * 2, 0, 0.95).scale(1, -1, 1).rotateX(-0.94), 0, 0.3, -0.35, '#dfe5e8').rod([0, 0.1, -0.35], [0, 0.55, 0.12], 0.02, GREY).globe(0.06, 0, 0.55, 0.12, BLACK));
  m.of();
}

/** The garden: the sign every programmer knows, long benches, a tree and tall grass. */
function grounds(m: Massing) {
  m.at(-5.1, 0.12, 4.5, 10, (t) => {
    t.of('gloss').box(4.6, 0.3, 1, 0, 0, 0, BLACK).of('metal');
    const bar = (x0: number, y0: number, x1: number, y1: number) => {
      const [dx, dy] = [x1 - x0, y1 - y0];
      const block = (thick: number, deep: number) => new THREE.BoxGeometry(Math.hypot(dx, dy) + thick * 0.62, thick, deep).rotateZ(Math.atan2(dy, dx));
      t.of('gloss').mesh(block(0.27, 0.3), (x0 + x1) / 2, (y0 + y1) / 2, 0, WHITE).of().mesh(block(0.09, 0.32), (x0 + x1) / 2, (y0 + y1) / 2, 0, 1, true);
    };
    bar(-1.05, 0.62, -1.75, 1.3);
    bar(-1.75, 1.3, -1.05, 1.98);
    bar(-0.3, 0.52, 0.3, 2.08);
    bar(1.05, 0.62, 1.75, 1.3);
    bar(1.75, 1.3, 1.05, 1.98);
    t.of().window(4.4, 0.04, 0, 0.03, 0.46);
  });
  for (let i = 0; i < 9; i++) m.bush(0.4, 8.2, 0.4, -5.6 + i * 1.32, i % 2 ? LEAF : LIGHT_LEAF, 70, undefined, 0.95);
  for (let i = 0; i < 12; i++) m.bush(0.42, -7.3 + i * 1.33, 0.42, -6.1, i % 2 ? LIGHT_LEAF : LEAF, 60, undefined, 0.95);
  for (const x of [-1.75, 1.75]) for (const z of [3.4, 6]) m.of('metal').box(0.12, 0.7, 0.12, x, 0.1, z, BLACK).of().window(0.13, 0.07, x, 0.68, z);
  // A tree in a square planter with a bench round it
  m.of('stone').box(2.3, 0.4, 2.3, 5.3, 0.1, 4.7, '#8f979d').of('wood');
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) m.box(2.44, 0.06, 0.15, 5.3, 0.5, 4.7 + s * (0.75 + i * 0.19), OAK).box(0.15, 0.06, 1.3, 5.3 + s * (0.75 + i * 0.19), 0.5, 4.7, OAK);
  m.tube([[5.3, 0.5, 4.7], [5.35, 1.3, 4.72], [5.26, 2.1, 4.68]], 0.1, DARK_TEAK, 12).of();
  for (const [x, y, z, s] of [[5.3, 2.75, 4.7, 0.95], [5.85, 2.45, 4.9, 0.6], [4.8, 2.5, 4.45, 0.62]] as const) m.bush(s, x, y, z, s > 0.7 ? LEAF : LIGHT_LEAF, 200, undefined, 0.88);
  // Tall grass in two straight beds
  for (const x of [-7.4, 3.1, 7.5]) m.of('metal').box(0.6, 0.2, 2.8, x, 0.1, 4.6, GRAPHITE).of();
  for (let i = 0; i < 45; i++) {
    const x = [-7.4, 3.1, 7.5][i % 3]! + (m.random() - 0.5) * 0.4;
    m.of('leaf').fronds(6, 0.55 + m.random() * 0.25, 0.03, x, 0.28, 3.35 + m.random() * 2.5, i % 2 ? '#7d9a55' : '#a7b06a', 0.7).of();
  }
}

/** One room's share of the glass front. */
function front(m: Massing, room: RoomId) {
  const x = ROOMS[room];
  const [w, half] = [room === 'main' ? 5.2 : 5.36, 2.6];
  const at = room === 'main' ? 0 : x + Math.sign(x) * 0.08;
  m.of('metal').box(w, 0.14, 0.2, at, FLOOR_Y, 0, BLACK).box(w, 0.2, 0.2, at, FLOOR_Y + 2.7, 0, BLACK).of();
  const pane = (from: number, to: number) => {
    const n = Math.round((to - from) / 1.3);
    const step = (to - from) / n;
    for (let i = 0; i < n; i++) m.window(step - 0.04, 2.56, from + step * (i + 0.5), FLOOR_Y + 0.14, 0);
    for (let i = 0; i <= n; i++) m.of('metal').box(0.05, 2.56, 0.18, from + step * i, FLOOR_Y + 0.14, 0, BLACK).of();
  };
  if (room !== 'main') {
    pane(at - w / 2 + 0.04, at + w / 2 - 0.04);
    return;
  }
  const door = 0.82;
  pane(-half + 0.04, -door - 0.06);
  pane(door + 0.06, half - 0.04);
  // The entrance: a deep oak frame and two wide steps
  m.box(door * 2, 0.36, 0.2, 0, FLOOR_Y - 0.02, 0, STONE).of('metal').box(door * 2, 0.5, 0.2, 0, FLOOR_Y + 2.2, 0, BLACK).of('wood');
  for (const s of [-1, 1]) m.box(0.1, 2.36, 0.9, s * (door + 0.06), FLOOR_Y, 0.36, OAK);
  m.box(door * 2 + 0.22, 0.1, 0.9, 0, FLOOR_Y + 2.32, 0.36, OAK).of();
  m.window(1.3, 0.03, 0, FLOOR_Y + 2.29, 0.6);
  m.of('stone').box(2.6, 0.24, 0.9, 0, 0.08, 0.5, '#b9bdbf').box(3, 0.12, 0.5, 0, 0.08, 1.15, '#a9adb0').of();
}

export const labMoving: Moving[] = [
  ...(['main', 'tests', 'bench'] as const).map((room): Moving => ({ at: [0, 0, FRONT], room, build: (m) => front(m, room) })),
  ...([-1, 1] as const).map((s): Moving => ({
    at: [s * 0.8, FLOOR_Y, 0.02],
    swing: s < 0 ? 96 : -96,
    door: { on: 0 },
    build(m) {
      m.of('metal').box(0.05, 2.18, 0.06, -s * 0.03, 0, 0, BLACK).box(0.05, 2.18, 0.06, -s * 0.76, 0, 0, BLACK).box(0.74, 0.08, 0.06, -s * 0.4, 0, 0, BLACK).box(0.74, 0.06, 0.06, -s * 0.4, 2.12, 0, BLACK).of().window(0.68, 2.04, -s * 0.4, 0.08, 0);
      m.of('metal').rod([-s * 0.67, 0.55, 0.1], [-s * 0.67, 1.65, 0.1], 0.022, STEEL).rod([-s * 0.67, 0.55, -0.1], [-s * 0.67, 1.65, -0.1], 0.022, STEEL).of();
    },
  })),
];

export const labSigns: Sign[] = [{ text: 'THE LAB', at: [UP.x - 2.6, UP.y + 1, UP.front - 0.05], size: [3, 0.72], colour: '#ffffff' }];

/* ---------- parts the machines share ---------- */

const plain = (options: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ vertexColors: true, ...options });
const flat = (g: THREE.Group) => {
  g.children.forEach((c) => (c.castShadow = c.receiveShadow = false));
  return g;
};
/** Something that is dark while its machine is off and shines while it is on. */
const lamp = (kit: Kit, at: [number, number, number], build: (m: Massing) => void) => {
  const material = plain({ toneMapped: false });
  const part = flat(kit.part(at, build, material));
  return { part, shine: (n: number) => material.color.setScalar(0.12 + 0.88 * n) };
};

/** Something that always shines, such as a strip of light. */
const led = (kit: Kit, build: (m: Massing) => void) => flat(kit.part([0, 0, 0], build, plain({ toneMapped: false })));

/** Soft light, drawn once: 'round' fades to every side, 'fall' is brightest along its upper edge. */
const soft: Partial<Record<'round' | 'fall', THREE.Texture>> = {};
function softly(kind: 'round' | 'fall') {
  if (soft[kind]) return soft[kind]!;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const d = c.getContext('2d')!;
  const pixels = d.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const [u, v] = [Math.abs(x / 63.5 - 1), Math.abs(y / 63.5 - 1)];
    const side = 1 - smoothstep(u, 0.8, 1);
    const a = kind === 'round' ? Math.max(0, 1 - Math.hypot(u, v)) ** 2.2 : side * (1 - y / 127) ** 2.4;
    pixels.data.set([255, 255, 255, Math.round(a * 255)], (y * 128 + x) * 4);
  }
  d.putImageData(pixels, 0, 0);
  return (soft[kind] = new THREE.CanvasTexture(c));
}
const light = (colour: string, opacity: number, kind: 'round' | 'fall') => ({ map: softly(kind), color: colour, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false });

/** A soft round glow in the air. */
function halo(kit: Kit, at: [number, number, number], size: number, colour: string) {
  const material = new THREE.SpriteMaterial(light(colour, 0, 'round'));
  const sprite = new THREE.Sprite(material);
  sprite.scale.setScalar(size);
  kit.part(at, () => {}).add(sprite);
  return material;
}

/** Light that falls on a wall or the floor. `lie` lays it down, `up` turns its bright edge to the bottom. */
function wash(kit: Kit, at: [number, number, number], w: number, h: number, colour: string, opacity: number, { kind = 'fall', turn = 0, lie = false, up = false }: { kind?: 'round' | 'fall'; turn?: number; lie?: boolean; up?: boolean } = {}) {
  const material = new THREE.MeshBasicMaterial(light(colour, opacity, kind));
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateZ(up ? Math.PI : 0), material);
  sheet.rotation.set(lie ? -Math.PI / 2 : 0, THREE.MathUtils.degToRad(turn), 0, 'YXZ');
  kit.part(at, () => {}).add(sheet);
  return material;
}

/** Words written in light on a wall. */
function neon(kit: Kit, text: string, at: [number, number, number], w: number, turn: number, colour: string) {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [1024, 256];
  const c = canvas.getContext('2d')!;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const write = () => {
    c.clearRect(0, 0, 1024, 256);
    c.font = '500 132px "Hanken Grotesk Variable", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.shadowColor = colour;
    c.strokeStyle = colour;
    c.lineWidth = 7;
    for (const blur of [46, 22]) {
      c.shadowBlur = blur;
      c.strokeText(text, 512, 128, 940);
    }
    c.shadowBlur = 0;
    c.strokeStyle = '#ffffff';
    c.lineWidth = 3;
    c.strokeText(text, 512, 128, 940);
    map.needsUpdate = true;
    kit.changed();
  };
  write();
  void document.fonts?.load('500 132px "Hanken Grotesk Variable"', text).then(write);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
  sheet.rotation.y = THREE.MathUtils.degToRad(turn);
  kit.part(at, () => {}).add(sheet);
}

type Show = (power: number, seconds: number, passed: number) => void;

/** The moment a machine is shown at for people who turned motion off. */
const STILL = 2.2;

/** Starts and stops a machine. It runs up slowly and stays on until someone switches it off. */
function machine(kit: Kit, show: Show): Act {
  let [on, power, clock] = [false, 0, 0];
  kit.every((s) => {
    const passed = clamp(s - clock, 0, 0.1);
    clock = s;
    const to = on ? 1 : 0;
    power = Math.abs(to - power) < 0.002 ? to : power + (to - power) * (1 - Math.exp(-passed * 2.6));
    show(power, s, passed);
  });
  return {
    press() {
      on = !on;
      kit.sound.step();
      if (on) kit.sound.ping();
      // Without motion it goes straight to how it looks while it runs
      return (s) => {
        if (s === Infinity) {
          power = on ? 1 : 0;
          show(power, STILL, 0);
        }
        return false;
      };
    },
    running: () => on,
    say: () => (on ? 'Switch it off' : 'Switch it on'),
  };
}

const LONG = 5.5;
/**
 * A screen on a machine. While it is off it shows the name of the project over a dim picture, and while it is on
 * it shows its pictures one after the other. One small drawing is used for all of them. `back` lights the wall behind it.
 */
function screen(kit: Kit, id: string, at: [number, number, number], w: number, { turn = 0, tilt = 0, back = true } = {}): Show {
  const project = PROJECTS.find((p) => p.id === id)!;
  const h = w * 0.625;
  const behind = back ? wash(kit, [at[0], at[1], at[2] - 0.05], w * 2, h * 2.1, project.tint, 0.5, { kind: 'round' }) : null;
  const holder = kit.part(at, (m) => m.of('metal').box(w + 0.05, h + 0.05, 0.05, 0, -h / 2 - 0.025, -0.03, BLACK).of());
  holder.rotation.set(tilt, THREE.MathUtils.degToRad(turn), 0, 'YXZ');
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [720, 450];
  const c = canvas.getContext('2d')!;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new THREE.MeshBasicMaterial({ map, toneMapped: false });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  holder.add(sheet);
  const files = workPictures(id);
  const pictures: (HTMLImageElement | undefined)[] = [];
  let shown = -1;
  let began = 0;
  let last: [number, number] = [0, 0];
  const ready = (i: number) => (pictures[i]?.complete && pictures[i]!.naturalWidth ? pictures[i]! : null);
  const name = () => {
    c.fillStyle = '#0d1116';
    c.fillRect(0, 0, 720, 450);
    const picture = ready(0);
    if (picture) {
      c.globalAlpha = 0.85;
      c.drawImage(picture, 0, 0, 720, 450);
      c.globalAlpha = 1;
    }
    const shade = c.createLinearGradient(0, 90, 0, 450);
    shade.addColorStop(0, 'rgb(13 17 22 / 0)');
    shade.addColorStop(0.68, 'rgb(13 17 22 / 0.88)');
    c.fillStyle = shade;
    c.fillRect(0, 0, 720, 450);
    c.fillStyle = project.tint;
    c.fillRect(48, 288, 64, 7);
    c.fillStyle = '#ffffff';
    c.font = '600 78px "Hanken Grotesk Variable", sans-serif';
    c.textBaseline = 'alphabetic';
    c.fillText(project.name, 46, 378, 628);
    map.needsUpdate = true;
  };
  const load = (i: number) => {
    if (pictures[i]) return;
    const image = (pictures[i] = new Image());
    image.decoding = 'async';
    image.onload = () => {
      if (shown < 0) name();
      // Without motion nothing draws the screen again by itself
      if (last[1] === STILL) draw(...last);
      kit.changed();
    };
    image.src = files[i]!;
  };
  name();
  load(0);
  // The letters may arrive after the room was built
  void document.fonts?.load('600 78px "Hanken Grotesk Variable"', project.name).then(() => shown < 0 && (name(), kit.changed()));
  const draw = (power: number, s: number) => {
    last = [power, s];
    if (behind) behind.opacity = 0.5 + 0.45 * power;
    if (power < 0.05) {
      if (shown >= 0) {
        shown = -1;
        name();
      }
      began = s;
      material.color.setScalar(0.9);
      return;
    }
    const next = Math.floor((s - began) / LONG) % files.length;
    load(next);
    const image = ready(next);
    if (next !== shown && image) {
      shown = next;
      c.drawImage(image, 0, 0, 720, 450);
      map.needsUpdate = true;
    }
    // Each picture fades in, and the last one fades out before it
    const t = (s - began) % LONG;
    const change = files.length > 1 && s !== STILL ? Math.min(smoothstep(t, 0, 0.6), 1 - smoothstep(t, LONG - 0.45, LONG)) : 1;
    material.color.setScalar(shown < 0 ? 0.9 : 0.12 + 0.88 * change);
  };
  return draw;
}

/** A post that carries a screen in front of the wall. */
const bracket = (m: Massing, x: number, y: number, z: number) => m.of('metal').box(0.3, 0.36, 0.1, x, y - 0.4, z - 0.12, BLACK).of();

/** A workbench: a thick oak top on a black steel frame. */
const table = (m: Massing, w: number, d: number, h: number) => {
  m.of('wood').box(w, 0.07, d, 0, h - 0.07, 0, OAK).of('metal').box(w - 0.1, 0.06, 0.05, 0, h - 0.13, d / 2 - 0.08, BLACK).box(w - 0.1, 0.06, 0.05, 0, h - 0.13, -d / 2 + 0.08, BLACK);
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) m.box(0.06, h - 0.07, 0.06, a * (w / 2 - 0.08), 0, b * (d / 2 - 0.08), BLACK);
    m.box(0.05, 0.05, d - 0.2, a * (w / 2 - 0.08), 0.02, 0, BLACK);
  }
  m.of();
};
/** A thin line of light under the front edge of a bench, with its shine on the floor. */
function under(kit: Kit, w: number, d: number, h: number, colour: string) {
  const line = lamp(kit, [0, h - 0.1, d / 2 + 0.005], (m) => m.box(w - 0.12, 0.022, 0.012, 0, 0, 0, colour));
  const pool = wash(kit, [0, 0.03, 0.1], w * 1.35, d * 2.1, colour, 0, { kind: 'round', lie: true });
  return (power: number) => {
    line.shine(0.35 + 0.65 * power);
    pool.opacity = 0.14 + 0.32 * power;
  };
}
const circle = (r: number, steps = 40, flatOn: 'floor' | 'wall' = 'floor') => Array.from({ length: steps + 1 }, (_, k) => {
  const a = (k / steps) * Math.PI * 2;
  return (flatOn === 'floor' ? [Math.cos(a) * r, 0, Math.sin(a) * r] : [Math.cos(a) * r, Math.sin(a) * r, 0]) as [number, number, number];
});

/** A black office chair with a net back. It faces -z before it is turned. */
function deskChair(m: Massing, x: number, z: number, turn: number, tint: string) {
  m.at(x, 0, z, turn, (c) => {
    c.of('metal');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c.rod([0, 0.13, 0], [Math.cos(a) * 0.36, 0.08, Math.sin(a) * 0.36], 0.028, STEEL, 0.02).of('gloss').globe(0.045, Math.cos(a) * 0.36, 0.045, Math.sin(a) * 0.36, BLACK).of('metal');
    }
    c.rod([0, 0.1, 0], [0, 0.6, 0], 0.035, STEEL).rod([0, 0.58, 0.22], [0, 0.95, 0.31], 0.03, BLACK);
    c.of('fabric').soft(0.62, 0.12, 0.6, 0, 0.6, 0, GRAPHITE, 0.45);
    // A curved back with a cushion for the head, and one thin line of colour
    c.soft(0.56, 0.7, 0.09, 0, 0.8, 0.31, '#39434e', 0.48).pillow(0.4, 0.2, 0.12, 0, 1.6, 0.3, GRAPHITE, 0, 0.7).of('paint').box(0.4, 0.014, 0.01, 0, 1.4, 0.357, tint).of('metal').box(0.06, 0.2, 0.03, 0, 1.42, 0.33, BLACK);
    c.of('gloss');
    for (const s of [-1, 1]) c.box(0.07, 0.035, 0.32, s * 0.36, 0.86, 0.02, BLACK).box(0.04, 0.26, 0.05, s * 0.36, 0.62, 0.06, BLACK);
    c.of();
  });
}

/* ---------- main floor ---------- */

/** Oracle: a ball of points, drawn in light over a black projector, that seems to listen. */
const CORE = 1.72;
const oracle = {
  build(m: Massing) {
    m.of('gloss').cylinder(1.24, 1.28, 0.1, 0, 0, 0, GRAPHITE, 56).cylinder(1.0, 1.04, 0.14, 0, 0.1, 0, BLACK, 56).of('metal').turned([[0.72, 0], [0.6, 0.18], [0.52, 0.24], [0.4, 0.24], [0.36, 0.18]], 0, 0.24, 0, '#59636d', 48).of('gloss').cylinder(0.36, 0.36, 0.05, 0, 0.36, 0, BLACK, 40);
    // Its twin hangs from the ceiling
    m.of('metal').turned([[0.36, 0.1], [0.4, 0], [0.56, 0], [0.66, 0.2], [0.3, 0.28], [0, 0.28]], 0, 3.3, 0, '#39424c', 48).rod([0, 3.56, 0], [0, 4.4, 0], 0.06, BLACK).of();
    // The stand of its screen
    m.of('metal').box(0.09, 1.1, 0.05, 1.62, 0, 0.72, BLACK).of('gloss').box(0.6, 0.04, 0.4, 1.62, 0, 0.75, BLACK).of();
  },
  alive(kit: Kit) {
    const tint = tintOf('oracle');
    const look = screen(kit, 'oracle', [1.62, 1.36, 0.8], 1.14, { turn: -14, tilt: -0.12, back: false });
    const core = kit.part([0, CORE, 0], () => {});
    // Points spread evenly over a ball, each a little nearer or further out as it listens
    const count = 1100;
    const way = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const r = Math.sqrt(1 - y * y);
      way.set([Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r], i * 3);
    }
    const net = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(way.slice(), 3));
    net.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.4);
    const dots = new THREE.PointsMaterial({ color: new THREE.Color(tint).lerp(new THREE.Color('#ffffff'), 0.55), size: 0.021, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const lines = new THREE.LineBasicMaterial({ color: tint, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    core.add(new THREE.Points(net, dots), new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.52, 2)), lines));
    const glow = halo(kit, [0, CORE, 0], 3, tint);
    const heart = halo(kit, [0, CORE, 0], 0.7, '#cfd8ff');
    const rings = [0.86, 0.98].map((r) => flat(kit.part([0, CORE, 0], (m) => m.tube(circle(r, 48), 0.006, '#c9d6ff', 96).globe(0.03, r, 0, 0, '#ffffff'), plain({ toneMapped: false, transparent: true, opacity: 0.75 }))));
    // Light from below and above
    const beam = new THREE.MeshBasicMaterial({ ...light(tint, 0.1, 'fall'), side: THREE.DoubleSide });
    kit.part([0, 0.41, 0], () => {}).add(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.78, 1.2, 40, 1, true).rotateX(Math.PI).translate(0, 0.6, 0), beam));
    const rims = [lamp(kit, [0, 0.105, 0], (m) => m.tube(circle(1.06, 56), 0.012, tint, 112)), lamp(kit, [0, 0.415, 0], (m) => m.tube(circle(0.34), 0.012, '#dfe6ff', 80)), lamp(kit, [0, 3.29, 0], (m) => m.tube(circle(0.48), 0.014, '#dfe6ff', 80))];
    const pool = wash(kit, [0, 0.035, 0], 5.4, 5.4, tint, 0.2, { kind: 'round', lie: true });
    // Bars round the foot that move as if it were speaking
    const bars = Array.from({ length: 36 }, (_, i) => {
      const bar = flat(kit.part([0, 0.17, 0], (m) => m.box(0.03, 0.1, 0.012, 0, -0.05, 1.03, tint), plain({ toneMapped: false })));
      bar.rotation.y = (i / 36) * Math.PI * 2;
      return bar;
    });
    let turned = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      turned += passed * (0.1 + power * 0.4);
      const breath = 0.5 + 0.5 * Math.sin(s * 1.7);
      const at = net.attributes.position as THREE.BufferAttribute;
      const wave = 0.012 + 0.05 * power;
      for (let i = 0; i < count; i++) {
        const [x, y, z] = [way[i * 3]!, way[i * 3 + 1]!, way[i * 3 + 2]!];
        const r = 0.7 + wave * (Math.sin(x * 5 + s * 1.9) + Math.sin(y * 6 - s * 1.5) + Math.sin(z * 5 + s * 1.2)) * 0.6;
        at.setXYZ(i, x * r, y * r, z * r);
      }
      at.needsUpdate = true;
      core.rotation.set(0.25, turned, 0);
      dots.opacity = 0.55 + 0.4 * power;
      lines.opacity = 0.14 + 0.2 * power;
      glow.opacity = 0.18 + power * (0.2 + 0.08 * breath);
      heart.opacity = 0.22 + power * (0.2 + 0.16 * breath);
      beam.opacity = 0.12 + 0.26 * power;
      pool.opacity = 0.2 + 0.3 * power;
      rims.forEach((r) => r.shine(0.5 + 0.5 * power));
      rings.forEach((r, i) => r.rotation.set(0.35 + i * 0.9 + turned * [0.4, -0.3][i]!, turned * [0.8, -0.6][i]!, i * 0.5));
      bars.forEach((b, i) => (b.scale.y = 0.15 + power * (0.2 + 0.8 * Math.abs(Math.sin(s * 3.1 + i * 0.9) * Math.sin(s * 1.3 + i * 0.37)))));
    });
  },
};

/** E Store ERP: a tiny stockroom. A picker runs along the shelves and a belt carries phones past the till. */
const istore = {
  build(m: Massing) {
    m.of('metal');
    for (const x of [-1.25, 0, 1.25]) for (const z of [-0.5, -0.02]) m.box(0.05, 1.98, 0.05, x, 0, z, BLACK);
    m.box(2.5, 1.9, 0.02, 0, 0.06, -0.52, '#20262d');
    for (const y of [0.12, 0.72, 1.32, 1.94]) m.box(2.54, 0.04, 0.54, 0, y, -0.26, BLACK);
    m.of('paint');
    // White phone boxes, plain cartons and a few in the colour of the shop, sorted as a real stockroom would be
    const tint = tintOf('istore');
    for (let r = 0; r < 3; r++) for (const side of [-1, 1]) {
      const y = [0.16, 0.76, 1.36][r]!;
      const kind = (r * 2 + (side > 0 ? 1 : 0)) % 3;
      for (let i = 0; i < 4; i++) {
        const x = side * 0.63 - 0.4 + i * 0.265;
        if (kind === 0) for (let k = 0; k < 4 - ((i * 2 + r) % 3); k++) m.box(0.2, 0.07, 0.36, x, y + k * 0.078, -0.24, '#eef1f4').box(0.1, 0.022, 0.004, x, y + 0.024 + k * 0.078, -0.058, k % 2 ? tint : '#a4adb5');
        else if (kind === 1) m.box(0.23, 0.3 + (i % 2) * 0.09, 0.38, x, y, -0.25, '#b99468').box(0.05, 0.301 + (i % 2) * 0.09, 0.382, x, y, -0.25, '#d5b98f').box(0.09, 0.06, 0.004, x + 0.05, y + 0.06, -0.057, '#f2efe6');
        else m.box(0.2, 0.38 - (i % 3) * 0.05, 0.34, x, y, -0.25, i % 2 ? tint : '#3a4350').box(0.1, 0.05, 0.004, x, y + 0.08, -0.078, '#eef1f4');
      }
    }
    // The belt
    m.of('gloss').soft(2.6, 0.12, 0.42, 0, 0.5, 0.5, BLACK, 0.45).of('metal').box(2.6, 0.05, 0.03, 0, 0.58, 0.73, '#4b555f').box(2.6, 0.05, 0.03, 0, 0.58, 0.27, '#4b555f');
    for (const x of [-1.1, 1.1]) for (const z of [0.34, 0.66]) m.box(0.05, 0.5, 0.05, x, 0, z, BLACK);
    // The gate that reads the barcodes, and the till
    for (const z of [0.22, 0.78]) m.box(0.06, 0.56, 0.05, 0.5, 0.6, z, BLACK);
    m.box(0.08, 0.06, 0.62, 0.5, 1.14, 0.5, BLACK).box(0.04, 0.55, 0.04, 1.12, 0.6, 0.78, BLACK).box(2.44, 0.05, 0.07, 0, 2.02, 0.06, STEEL).of();
    bracket(m, 0, 3, -0.42);
  },
  alive(kit: Kit) {
    const tint = tintOf('istore');
    const look = screen(kit, 'istore', [0, 2.98, -0.46], 1.76);
    const picker = kit.part([0, 0, 0.06], (m) => m.of('gloss').box(0.26, 0.12, 0.16, 0, 1.96, 0, tint).of('metal').rod([0, 1.96, 0], [0, 0.4, 0], 0.016, STEEL).of());
    const claw = kit.part([0, 0, 0.06], (m) => m.of('gloss').box(0.26, 0.08, 0.16, 0, 0, 0, BLACK).of('metal').box(0.02, 0.1, 0.12, -0.11, -0.08, 0, STEEL).box(0.02, 0.1, 0.12, 0.11, -0.08, 0, STEEL).of());
    const boxes = Array.from({ length: 5 }, (_, i) => kit.part([0, 0.625, 0.5], (m) => m.of('paint').box(0.2, 0.1, 0.3, 0, 0, 0, i % 2 ? tint : '#f4f6f8').box(0.1, 0.03, 0.004, 0, 0.035, 0.152, i % 2 ? '#f4f6f8' : '#8d969b').of()));
    const beam = lamp(kit, [0.5, 0.64, 0.5], (m) => m.box(0.012, 0.5, 0.48, 0, 0, 0, '#ff4a4a'));
    const strips = [0.7, 1.3, 1.92].map((y) => lamp(kit, [0, y, 0.005], (m) => m.box(2.42, 0.016, 0.01, 0, 0, 0, '#dfe4ff')));
    const shine = [0.7, 1.3, 1.92].map((y) => wash(kit, [0, y - 0.28, -0.05], 2.5, 0.56, '#c9d0ff', 0.1));
    const till = lamp(kit, [1.12, 1.16, 0.8], (m) => m.box(0.42, 0.28, 0.02, 0, 0, 0, '#141a26').box(0.3, 0.05, 0.004, 0, 0.17, 0.012, tint).box(0.2, 0.025, 0.004, -0.05, 0.11, 0.012, '#dfe4ff').box(0.12, 0.04, 0.004, 0.09, 0.04, 0.012, '#5ff0b0'));
    const edge = under(kit, 2.6, 1.2, 0.62, tint);
    let ran = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      edge(power);
      strips.forEach((l) => l.shine(0.4 + 0.6 * power));
      shine.forEach((l) => (l.opacity = 0.14 + 0.24 * power));
      ran += passed * power;
      let near = 0;
      boxes.forEach((b, i) => {
        const t = (ran * 0.16 + i / 5) % 1;
        b.position.x = -1.2 + t * 2.4;
        b.scale.setScalar(Math.max(0.001, smoothstep(t, 0, 0.05) * (1 - smoothstep(t, 0.95, 1))));
        near = Math.max(near, 1 - smoothstep(Math.abs(b.position.x - 0.5), 0.06, 0.16));
      });
      beam.part.visible = power > 0.3 && near > 0.05;
      beam.shine(near);
      till.shine(0.5 + power * (0.25 + 0.25 * near));
      picker.position.x = claw.position.x = Math.sin(ran * 0.7) * 0.95;
      claw.position.y = 1.2 + 0.42 * Math.sin(ran * 1.55);
    });
  },
};

/** SiteLens: a small website in a scanner, where a line of light finds things and marks them. */
const FINDS = [[-0.42, 1.62, '#3fe0a8'], [0.36, 1.42, '#ffc14d'], [-0.18, 1.24, '#3fe0a8'], [0.5, 1.06, '#ff6b5e'], [-0.5, 0.98, '#3fe0a8']] as const;
const sitelens = {
  build(m: Massing) {
    table(m, 2.3, 0.9, 0.8);
    // A slim black gate round the page
    m.of('gloss');
    for (const x of [-0.95, 0.95]) m.box(0.09, 1.24, 0.34, x, 0.8, -0.02, BLACK);
    m.box(1.99, 0.09, 0.34, 0, 2.0, -0.02, BLACK).box(1.5, 0.05, 0.3, 0, 0.8, -0.02, BLACK);
    // The website: a bar, a picture, some lines, a button and three cards
    m.of('paint').box(1.5, 1.08, 0.035, 0, 0.87, -0.02, '#f7f9fa').box(1.5, 0.1, 0.006, 0, 1.85, 0.002, '#dfe4e8');
    for (let i = 0; i < 3; i++) m.box(0.035, 0.035, 0.006, -0.69 + i * 0.06, 1.88, 0.007, ['#ff6b5e', '#ffc14d', '#3fcf9f'][i]!);
    m.box(0.62, 0.4, 0.006, -0.38, 1.36, 0.002, '#164a43').box(0.3, 0.05, 0.006, -0.46, 1.6, 0.006, '#e9f5f1').box(0.2, 0.03, 0.006, -0.51, 1.53, 0.006, '#7fb8aa').box(0.5, 0.055, 0.006, 0.36, 1.7, 0.002, '#1a2129');
    for (let i = 0; i < 4; i++) m.box(0.56 - (i % 2) * 0.14, 0.024, 0.006, 0.39 - (i % 2) * 0.07, 1.6 - i * 0.06, 0.002, '#a9b2ba');
    m.box(0.24, 0.08, 0.006, 0.23, 1.3, 0.002, tintOf('sitelens'));
    for (let i = 0; i < 3; i++) m.box(0.42, 0.3, 0.006, -0.48 + i * 0.48, 0.94, 0.002, '#e8ecef').box(0.16, 0.06, 0.006, -0.58 + i * 0.48, 1.13, 0.006, [tintOf('sitelens'), '#ffc14d', '#5b8def'][i]!).box(0.28, 0.02, 0.006, -0.52 + i * 0.48, 1.03, 0.006, '#a9b2ba');
    m.of('gloss').box(0.5, 0.02, 0.17, 0.1, 0.8, 0.3, BLACK).of();
    bracket(m, 0, 3, -0.47);
  },
  alive(kit: Kit) {
    const tint = tintOf('sitelens');
    const look = screen(kit, 'sitelens', [0, 2.98, -0.48], 1.76);
    const line = lamp(kit, [0, 0, 0.06], (m) => m.box(1.8, 0.014, 0.012, 0, 0, 0, '#9dffe0'));
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.36).rotateZ(Math.PI).translate(0, 0.18, 0), new THREE.MeshBasicMaterial(light('#3fe0a8', 0, 'fall')));
    line.part.add(sheet);
    const frame = lamp(kit, [0, 0, 0.152], (m) => {
      for (const x of [-0.95, 0.95]) m.box(0.016, 1.2, 0.012, x, 0.82, 0, tint);
      m.box(1.9, 0.016, 0.012, 0, 2.03, 0, tint);
    });
    const edge = under(kit, 2.3, 0.9, 0.8, tint);
    const marks = FINDS.map(([x, y, colour]) => {
      const mark = lamp(kit, [x, y, 0.03], (m) => m.tube(circle(0.075, 20, 'wall'), 0.01, colour, 24).globe(0.022, 0, 0, 0, colour));
      mark.shine(1);
      return mark.part;
    });
    let ran = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      edge(power);
      frame.shine(0.35 + 0.65 * power);
      ran += passed * power;
      const t = (ran * 0.2) % 1;
      // Down once, a look at what was found, then from the top again
      const y = lerp(1.94, 0.9, smoothstep(t, 0.04, 0.6));
      line.part.position.y = y;
      line.shine(power);
      line.part.visible = power > 0.05 && t < 0.62;
      sheet.material.opacity = 0.5 * power;
      marks.forEach((mark, i) => mark.scale.setScalar(Math.max(0.001, power * smoothstep(FINDS[i]![1] - y, 0, 0.09) * (1 - smoothstep(t, 0.93, 1)) * (1 + 0.08 * Math.sin(s * 4 + i)))));
    });
  },
};

/** StudyOS: a student's own desk, where flashcards turn over in the air. */
const studyos = {
  build(m: Massing) {
    m.of('wood').box(2.4, 0.07, 1.08, 0, 1.08, 0, OAK).of('metal');
    for (const x of [-1.05, 1.05]) m.box(0.1, 1.04, 0.1, x, 0.04, -0.1, BLACK).box(0.1, 0.05, 0.92, x, 0, -0.02, BLACK);
    m.box(2.1, 0.08, 0.06, 0, 0.98, -0.1, BLACK).of();
    deskChair(m, -0.85, 1.02, 150, tintOf('studyos'));
    // A desk mat with a keyboard and a mouse, and the stand of the screen
    m.of('fabric').box(1.35, 0.012, 0.46, -0.1, 1.15, 0.22, '#262d35').of('gloss').box(0.62, 0.035, 0.22, -0.24, 1.162, 0.24, BLACK).pillow(0.09, 0.05, 0.14, 0.32, 1.18, 0.24, BLACK, 0, 0.8).of('metal').box(0.34, 0.02, 0.24, -0.1, 1.15, -0.3, BLACK).box(0.06, 0.34, 0.04, -0.1, 1.15, -0.36, BLACK);
    // A laptop on the right, books standing on the left
    m.at(0.86, 1.15, 0.02, -22, (l) => l.of('metal').box(0.56, 0.02, 0.38, 0, 0, 0, '#aeb7be').tilted(0.56, 0.36, 0.016, 0, 0.19, -0.25, -0.24, '#aeb7be').of('gloss').box(0.46, 0.004, 0.16, 0, 0.02, -0.05, BLACK));
for (const [i, c] of ['#39434e', '#c39461', '#e9ecee'].entries()) m.of('fabric').at(-0.98, 1.15 + i * 0.05, -0.28, 8 - i * 9, (b) => b.box(0.34, 0.045, 0.24, 0, 0, 0, c));
    m.of();
    cup(m, 0.44, 1.15, 0.34, BLACK, null);
    // A backpack against the leg of the desk
    m.of('fabric').pillow(0.5, 0.66, 0.3, 0.72, 0.34, 0.42, '#39434e', -0.12, 0.6).pillow(0.36, 0.3, 0.14, 0.72, 0.24, 0.57, '#465260', -0.12, 0.6).tube([[0.62, 0.62, 0.36], [0.72, 0.76, 0.34], [0.82, 0.62, 0.36]], 0.018, BLACK).of();
  },
  alive(kit: Kit) {
    const tint = tintOf('studyos');
    const look = screen(kit, 'studyos', [-0.1, 1.86, -0.3], 1.24, { back: false });
    const bar = lamp(kit, [-0.1, 2.285, -0.24], (m) => m.box(0.7, 0.018, 0.03, 0, 0, 0, '#fff1d6'));
    const glow = wash(kit, [-0.1, 1.166, 0.1], 1.9, 1.1, '#ffe2b0', 0, { kind: 'round', lie: true });
    const keys = lamp(kit, [-0.24, 1.198, 0.24], (m) => {
      for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) m.box(0.036, 0.004, 0.034, -0.27 + i * 0.049, 0, -0.075 + r * 0.049, (i + r) % 7 ? '#46515d' : tint);
    });
    // Lines of code on the laptop
    const code = lamp(kit, [0.86, 1.15, 0.02], (m) => m.at(0, 0, 0, -22, (l) => {
      l.tilted(0.52, 0.32, 0.004, 0, 0.192, -0.239, -0.24, '#10161d');
      for (let i = 0; i < 7; i++) {
        const [y, w] = [0.31 - i * 0.036, 0.12 + ((i * 5) % 4) * 0.055];
        l.tilted(w, 0.012, 0.004, -0.2 + ((i * 2) % 3) * 0.035 + w / 2, y, -0.21 - (y - 0.19) * 0.245 - 0.024, -0.24, ['#7fd1ff', '#c9a7ff', '#7ff0b8', '#ffd08a'][i % 4]!);
      }
    }));
    const pool = wash(kit, [0, 0.03, 0], 3.4, 2.6, tint, 0.14, { kind: 'round', lie: true });
    const cards = [0, 1, 2].map((i) => kit.part([-0.82 + i * 0.3, 1.2, 0.1], (m) => {
      m.of('paint').box(0.24, 0.32, 0.008, 0, -0.16, 0, i === 1 ? tint : '#f4f6f8').box(0.15, 0.022, 0.004, 0, 0.05, 0.006, i === 1 ? '#f4f6f8' : tint).box(0.11, 0.018, 0.004, -0.02, -0.01, 0.006, i === 1 ? '#f4f6f8' : '#a4adb5').box(0.13, 0.13, 0.004, 0, -0.07, -0.006, ['#ffc14d', '#3fcf9f', '#c9a7ff'][i]!).of();
    }));
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      bar.shine(0.5 + 0.5 * power);
      glow.opacity = 0.16 + 0.3 * power;
      pool.opacity = 0.12 + 0.24 * power;
      keys.shine(0.6 + 0.4 * power);
      code.shine(0.7 + 0.3 * power);
      cards.forEach((c, i) => {
        // On the desk while it is off, and one after the other in the air while it runs
        const turnAt = smoothstep((s * 0.28 + i * 0.33) % 1, 0.55, 0.85);
        c.position.set(lerp(-0.92, -1.62 + i * 0.32, power), lerp(1.17 + i * 0.012, 1.95 + 0.05 * Math.sin(s * 1.4 + i), power), lerp(0.24, 0.2, power));
        c.rotation.set(lerp(-Math.PI / 2, 0, power), power * (0.25 + (Math.floor(s * 0.28 + i * 0.33) + turnAt) * Math.PI), lerp(i * 0.12, 0, power));
      });
    });
  },
};

/** iPoint: two phones on a stand, like in a phone shop. One holds the dark website and one the light, and both scroll by themselves. */
const PHONE = { w: 0.56, h: 1.2, r: 0.06 };
const ipoint = {
  build(m: Massing) {
    m.of('gloss').soft(1.5, 0.62, 0.62, 0, 0, 0, BLACK, 0.12).of('metal').box(1.42, 0.02, 0.54, 0, 0.62, 0, STEEL).of();
    for (const s of [-1, 1]) m.of('metal').cylinder(0.19, 0.21, 0.03, s * 0.36, 0.64, 0, GRAPHITE, 36).rod([s * 0.36, 0.66, -0.03], [s * 0.36, 0.86, -0.05], 0.03, STEEL).of();
  },
  alive(kit: Kit) {
    const tint = tintOf('ipoint');
    const phones = [darkSite, lightSite].map((file, i) => {
      const s = i ? 1 : -1;
      const body = kit.part([s * 0.36, 0.78, 0], (m) => m.of('gloss').soft(PHONE.w + 0.05, PHONE.h + 0.05, 0.06, 0, -0.025, -0.032, i ? '#e6e9ed' : '#22262c', 0.5).of());
      // The screen has round corners, and shows one part of a long picture of the website
      const { w, h, r } = PHONE;
      const shape = new THREE.Shape();
      shape.moveTo(r, 0).lineTo(w - r, 0).absarc(w - r, r, r, -Math.PI / 2, 0, false).lineTo(w, h - r).absarc(w - r, h - r, r, 0, Math.PI / 2, false).lineTo(r, h).absarc(r, h - r, r, Math.PI / 2, Math.PI, false).lineTo(0, r).absarc(r, r, r, Math.PI, Math.PI * 1.5, false);
      const glass = new THREE.ShapeGeometry(shape, 8);
      const uv = glass.getAttribute('uv');
      for (let n = 0; n < uv.count; n++) uv.setXY(n, uv.getX(n) / w, uv.getY(n) / h);
      const material = new THREE.MeshBasicMaterial({ color: '#0d1116', toneMapped: false });
      const sheet = new THREE.Mesh(glass.translate(-w / 2, 0, 0), material);
      sheet.position.z = 0.002;
      body.add(sheet);
      let map: THREE.Texture | null = null;
      new THREE.TextureLoader().load(file, (loaded) => {
        map = loaded;
        const { width, height } = loaded.image as HTMLImageElement;
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 4;
        map.repeat.y = (width * (h / w)) / height;
        material.map = map;
        material.needsUpdate = true;
        scroll(0);
        kit.changed();
      });
      /** From the top of the page at 0 to the end of the picture at 1. */
      const scroll = (to: number) => map && (map.offset.y = (1 - map.repeat.y) * (1 - to));
      return { body, material, scroll, s };
    });
    const line = lamp(kit, [0, 0.52, 0.314], (m) => m.box(1.3, 0.016, 0.01, 0, 0, 0, tint));
    const behind = halo(kit, [0, 1.4, -0.3], 2.6, tint);
    const pool = wash(kit, [0, 0.03, 0.2], 2.6, 2, tint, 0.14, { kind: 'round', lie: true });
    let ran = 0;
    return machine(kit, (power, _, passed) => {
      ran = power > 0.05 ? ran + passed * power : 0;
      line.shine(0.4 + 0.6 * power);
      behind.opacity = 0.12 + 0.3 * power;
      pool.opacity = 0.14 + 0.3 * power;
      phones.forEach(({ body, material, scroll, s }, i) => {
        body.rotation.y = -s * 0.12 + power * 0.1 * Math.sin(ran * 0.7 + i * 0.9);
        material.color.setScalar(material.map ? 0.55 + 0.45 * power : 0.06);
        // It rests at the top, goes down in steps like a thumb would, and comes back up
        const t = Math.max(0, ran - 1.5 - i * 0.6) % 24;
        const step = Math.min(9, Math.floor(t / 2));
        const down = (step + smoothstep(t / 2 - step, 0, 0.55)) / 10;
        scroll(Math.min(1, down) * (1 - smoothstep(t, 21.5, 23.5)));
      });
    });
  },
};

/* ---------- test room ---------- */

/** CipherOne: suspicious mail goes through a scanner and comes out checked. */
const cipherone = {
  build(m: Massing) {
    table(m, 2.4, 0.9, 0.8);
    m.of('gloss').soft(2.3, 0.08, 0.36, 0, 0.8, 0.02, BLACK, 0.45).box(1.06, 0.1, 0.8, 0, 1.62, 0, BLACK);
    for (const x of [-0.5, 0.5]) for (const z of [-0.36, 0.36]) m.box(0.05, 0.84, 0.05, x, 0.8, z, BLACK);
    // A lock on the chamber
    m.soft(0.42, 0.34, 0.15, 0, 1.76, 0.1, '#3a4450', 0.25).of('metal').rod([0, 1.95, 0.17], [0, 1.95, 0.185], 0.085, BLACK, 0.085, 24).of();
    bracket(m, 0, 3.06, -0.42);
  },
  alive(kit: Kit) {
    const tint = tintOf('cipherone');
    const look = screen(kit, 'cipherone', [0, 3.02, -0.46], 1.66);
    const edge = under(kit, 2.4, 0.9, 0.8, tint);
    const shackle = kit.part([0, 2.1, 0.1], (m) => m.of('metal').tube([[-0.12, -0.04, 0], [-0.12, 0.1, 0], [-0.08, 0.2, 0], [0, 0.235, 0], [0.08, 0.2, 0], [0.12, 0.1, 0], [0.12, -0.04, 0]], 0.032, STEEL, 30).of());
    const eye = lamp(kit, [0, 1.95, 0.188], (m) => m.tube(circle(0.07, 24, 'wall'), 0.01, tint, 48).box(0.018, 0.05, 0.004, 0, -0.03, 0, tint));
    const frame = lamp(kit, [0, 0, 0.392], (m) => {
      for (const x of [-0.5, 0.5]) m.box(0.014, 0.72, 0.01, x, 0.89, 0, tint);
      m.box(1.02, 0.014, 0.01, 0, 1.63, 0.01, tint);
    });
    const letter = kit.part([0, 0.9, 0.02], (m) => {
      m.of('paint').box(0.48, 0.32, 0.03, 0, 0, 0, '#f4f6f8').rod([-0.23, 0.31, 0.018], [0, 0.14, 0.018], 0.006, '#a4adb5').rod([0.23, 0.31, 0.018], [0, 0.14, 0.018], 0.006, '#a4adb5').of();
    });
    const [bad, good] = ['#ff5a4a', '#4dff9f'].map((c) => lamp(kit, [0, 0, 0], (m) => m.box(0.2, 0.05, 0.02, 0, 0, 0, c))) as [ReturnType<typeof lamp>, ReturnType<typeof lamp>];
    bad.part.position.set(-0.3, 1.65, 0.405);
    good.part.position.set(0.3, 1.65, 0.405);
    const ring = lamp(kit, [0, 1.1, 0.02], (m) => m.tube(circle(0.36), 0.012, tint, 48));
    let ran = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      edge(power);
      eye.shine(0.4 + 0.6 * power);
      frame.shine(0.35 + 0.65 * power);
      ran += passed * power;
      const t = (ran * 0.15 + 0.02) % 1;
      const [into, out] = [smoothstep(t, 0, 0.26), smoothstep(t, 0.72, 0.98)];
      letter.position.x = -0.96 + 0.96 * into + 0.96 * out;
      letter.scale.setScalar(Math.max(0.001, smoothstep(t, 0, 0.05) * (1 - smoothstep(t, 0.95, 1))));
      const checked = smoothstep(t, 0.6, 0.66);
      const inside = smoothstep(t, 0.24, 0.3) * (1 - smoothstep(t, 0.7, 0.76));
      bad.shine(power * inside * (1 - checked));
      good.shine(power * checked * (1 - smoothstep(t, 0.95, 1)));
      ring.part.visible = power > 0.05 && inside > 0.02;
      ring.part.position.y = 1.2 + 0.28 * Math.sin((t - 0.27) * 32);
      ring.shine(inside);
      shackle.position.y = 2.1 + 0.09 * (1 - power * inside);
    });
  },
};

/** Nexis: a dial made of light that fills up with the speed, and rings of Wi-Fi round a router. */
const nexis = {
  build(m: Massing) {
    m.of('gloss').box(0.9, 0.05, 0.6, 0, 0, 0, BLACK).of('metal').box(0.12, 0.7, 0.07, 0, 0.05, -0.05, BLACK).of('gloss').rod([0, 1.4, -0.07], [0, 1.4, 0.03], 0.78, '#39424c', 0.78, 64).rod([0, 1.4, 0.03], [0, 1.4, 0.05], 0.74, '#0e1319', 0.74, 64).of();
    // A router on a slim stand of its own
    m.of('gloss').soft(0.5, 0.08, 0.3, 1.08, 0.92, 0.12, BLACK, 0.35).of('metal').box(0.05, 0.92, 0.05, 1.08, 0, 0.12, BLACK).box(0.36, 0.04, 0.36, 1.08, 0, 0.12, BLACK);
    for (const s of [-1, 1]) m.rod([1.08 + s * 0.19, 0.99, 0.02], [1.08 + s * 0.26, 1.36, -0.02], 0.014, BLACK);
    m.of();
    bracket(m, 0, 3.06, -0.12);
  },
  alive(kit: Kit) {
    const tint = tintOf('nexis');
    const look = screen(kit, 'nexis', [0, 3.02, -0.16], 1.66);
    const [cold, hot] = [new THREE.Color(tint), new THREE.Color('#7ff0e0')];
    const ticks = Array.from({ length: 28 }, (_, i) => {
      const a = Math.PI * (1.22 - (i / 27) * 1.44);
      return lamp(kit, [0, 1.4, 0.056], (m) => m.rod([Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0], [Math.cos(a) * 0.66, Math.sin(a) * 0.66, 0], 0.016, `#${cold.clone().lerp(hot, i / 27).getHexString()}`, 0.016, 6));
    });
    const needle = lamp(kit, [0, 1.4, 0.062], (m) => m.rod([0.12, 0, 0], [0.47, 0, 0], 0.012, '#ffffff', 0.005, 8));
    const hub = lamp(kit, [0, 1.4, 0.06], (m) => m.tube(circle(0.1, 28, 'wall'), 0.008, tint, 48));
    const glow = halo(kit, [0, 1.4, 0.12], 2.2, tint);
    const waves = [0, 1, 2].map((i) => {
      const w = lamp(kit, [1.08, 1.3, 0.05], (m) => m.tube(Array.from({ length: 9 }, (_, k) => [Math.cos(0.5 + k * 0.268) * 0.2, Math.sin(0.5 + k * 0.268) * 0.2, 0] as const), 0.012, tint, 18));
      return { ...w, at: i / 3 };
    });
    const led4 = lamp(kit, [1.08, 0.95, 0.274], (m) => {
      for (let i = 0; i < 4; i++) m.box(0.03, 0.014, 0.01, -0.12 + i * 0.08, 0, 0, i ? '#6fe0a0' : tint);
    });
    const pool = wash(kit, [0.2, 0.03, 0.2], 3, 1.9, tint, 0.14, { kind: 'round', lie: true });
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      const speed = 0.06 + power * (0.68 + 0.1 * Math.sin(s * 0.9) + 0.05 * Math.sin(s * 2.7));
      needle.part.rotation.z = Math.PI * (1.22 - speed * 1.44);
      needle.shine(0.6 + 0.4 * power);
      hub.shine(0.5 + 0.5 * power);
      ticks.forEach((t, i) => t.shine(0.1 + 0.9 * (1 - smoothstep(i / 27, speed - 0.02, speed + 0.03))));
      glow.opacity = 0.05 + 0.22 * power;
      pool.opacity = 0.12 + 0.24 * power;
      led4.shine(0.3 + 0.7 * power * (Math.sin(s * 9) > -0.3 ? 1 : 0.4));
      waves.forEach((w) => {
        const t = (s * 0.42 + w.at) % 1;
        w.part.visible = power > 0.05;
        w.part.scale.setScalar((0.5 + t * 1.5) * power + 0.001);
        w.shine(power * (1 - t));
      });
    });
  },
};

/** SysLens: a server rack with its pulse on the front. */
const syslens = {
  build(m: Massing) {
    m.of('gloss').box(1.3, 2.18, 0.78, 0, 0, 0, '#20262d').box(1.2, 2.06, 0.02, 0, 0.06, 0.385, BLACK).box(1.04, 0.46, 0.02, 0, 1.56, 0.4, '#0b0f14').box(1.04, 0.42, 0.02, 0, 1.08, 0.4, '#0b0f14').of('metal');
    // Servers below, with vents and handles
    for (let i = 0; i < 5; i++) {
      const y = 0.12 + i * 0.184;
      m.box(1.08, 0.16, 0.03, 0, y, 0.395, '#333c46');
      for (let k = 0; k < 12; k++) m.box(0.018, 0.09, 0.01, 0.02 + k * 0.034, y + 0.035, 0.413, BLACK);
      for (const s of [-1, 1]) m.box(0.02, 0.1, 0.04, s * 0.51, y + 0.03, 0.42, STEEL);
    }
    // A smaller rack for the network beside it, with its cables
    m.of('gloss').box(0.42, 1.24, 0.6, 0.98, 0, -0.04, '#20262d').box(0.36, 1.12, 0.02, 0.98, 0.06, 0.265, BLACK).of('metal');
    for (const y of [0.92, 0.62]) m.box(0.34, 0.1, 0.02, 0.98, y, 0.28, '#333c46');
    for (let i = 0; i < 6; i++) m.tube([[0.85 + i * 0.05, 0.96, 0.3], [0.86 + i * 0.045, 0.86, 0.4], [0.87 + i * 0.04, 0.76, 0.39], [0.85 + i * 0.05, 0.67, 0.3]], 0.009, ['#5b8def', '#f0a93c', '#5ff0b0'][i % 3]!, 12);
    m.of();
    bracket(m, 0, 3.06, -0.44);
  },
  alive(kit: Kit) {
    const tint = tintOf('syslens');
    const look = screen(kit, 'syslens', [0, 3.02, -0.48], 1.66);
    const bars = Array.from({ length: 12 }, (_, i) => lamp(kit, [-0.44 + i * 0.08, 1.11, 0.414], (m) => m.box(0.052, 0.35, 0.008, 0, 0, 0, i > 9 ? '#ff7a5c' : i > 7 ? tint : '#56d9c0')));
    // A pulse that runs along the upper window
    const pulse = Array.from({ length: 30 }, (_, i) => lamp(kit, [-0.46 + i * 0.0317, 1.76, 0.414], (m) => m.box(0.027, 0.018, 0.008, 0, 0, 0, tint)));
    const beat = (t: number) => 0.14 * Math.exp(-(((t - 0.42) / 0.028) ** 2)) - 0.1 * Math.exp(-(((t - 0.5) / 0.03) ** 2)) + 0.04 * Math.exp(-(((t - 0.68) / 0.05) ** 2));
    const leds = Array.from({ length: 10 }, (_, i) => lamp(kit, [-0.42 + (i % 2) * 0.07, 0.19 + Math.floor(i / 2) * 0.184, 0.414], (m) => m.box(0.03, 0.03, 0.01, 0, 0, 0, i % 3 ? '#5ff0b0' : tint)));
    const sides = lamp(kit, [0, 0, 0.398], (m) => {
      for (const s of [-1, 1]) m.box(0.014, 2.06, 0.01, s * 0.612, 0.06, 0, tint);
    });
    const pool = wash(kit, [0.2, 0.03, 0.3], 3, 2, tint, 0.14, { kind: 'round', lie: true });
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      sides.shine(0.35 + 0.65 * power);
      pool.opacity = 0.12 + 0.24 * power;
      bars.forEach((b, i) => {
        b.part.scale.y = 0.1 + power * (0.18 + 0.7 * Math.abs(Math.sin(s * (0.7 + (i % 4) * 0.21) + i * 1.7)));
        b.shine(0.3 + 0.7 * power);
      });
      const head = (s * 0.42) % 1;
      pulse.forEach((p, i) => {
        const t = i / 29;
        p.part.position.y = 1.75 + power * beat(t);
        p.shine(0.3 * (1 - power) + power * Math.max(0.12, 1 - ((head - t + 1) % 1) * 1.3));
      });
      leds.forEach((l, i) => l.shine(0.25 + 0.75 * power * (Math.sin(s * (2.3 + i * 0.7) + i * 2) > -0.2 ? 1 : 0.1)));
    });
  },
};

/** pyNetScope: a model of the Signal tower, where it lives. */
const tower = {
  build(m: Massing) {
    m.of('gloss').box(1, 0.7, 1, 0, 0, 0, BLACK).of('wood').box(1.06, 0.05, 1.06, 0, 0.7, 0, OAK).of('gloss').cylinder(0.42, 0.42, 0.03, 0, 0.75, 0, GRAPHITE, 36).of('metal');
    const leg = (y: number) => 0.27 * (1 - y / 1.5) + 0.03;
    for (let i = 0; i < 4; i++) m.at(0, 0.78, 0, i * 90, (t) => {
      t.rod([leg(0), 0, leg(0)], [leg(1.3), 1.3, leg(1.3)], 0.018, '#e8ecef');
      for (let k = 0; k < 6; k++) {
        const [a, b] = [k * 0.215, (k + 1) * 0.215];
        t.rod([-leg(a), a, leg(a)], [leg(b), b, leg(b)], 0.008, '#aeb7be').rod([-leg(b), b, leg(b)], [leg(b), b, leg(b)], 0.008, '#aeb7be');
      }
    });
    m.rod([0, 2.06, 0], [0, 2.36, 0], 0.014, '#e8ecef').at(0.1, 1.7, 0.1, 45, (d) => d.of('gloss').cylinder(0.12, 0.02, 0.05, 0, 0, 0.06, '#e8ecef', 20)).of();
  },
  alive(kit: Kit) {
    const tint = tintOf('pynetscope');
    const top = lamp(kit, [0, 2.38, 0], (m) => m.globe(0.04, 0, 0, 0, '#ff5a4a'));
    const glow = halo(kit, [0, 2.38, 0], 0.7, '#ff5a4a');
    const foot = lamp(kit, [0, 0.79, 0], (m) => m.tube(circle(0.42), 0.01, tint, 80));
    const pool = wash(kit, [0, 0.03, 0], 2.6, 2.6, tint, 0.14, { kind: 'round', lie: true });
    const waves = [0, 1, 2].map((i) => ({ at: i / 3, ...lamp(kit, [0, 2.2, 0], (m) => m.tube(circle(0.4), 0.008, tint, 64)) }));
    return machine(kit, (power, s) => {
      const blink = 0.5 + 0.5 * Math.sin(s * 2.4);
      top.shine(0.25 + 0.75 * power * blink);
      glow.opacity = 0.65 * power * blink;
      foot.shine(0.4 + 0.6 * power);
      pool.opacity = 0.12 + 0.26 * power;
      waves.forEach((w) => {
        const t = (s * 0.3 + w.at) % 1;
        w.part.visible = power > 0.05;
        w.part.scale.setScalar(0.001 + (0.3 + t) * power);
        w.shine(power * (1 - t) ** 1.4);
      });
    });
  },
};

/** Armageddon: a warship in a test tank. The real one lies in the harbour. */
const tank = {
  build(m: Massing) {
    m.of('gloss').box(2.36, 0.68, 1.06, 0, 0.06, 0, BLACK).of('wood').box(2.42, 0.06, 1.12, 0, 0.74, 0, OAK).of('metal');
    for (let i = 0; i < 3; i++) m.box(0.74, 0.56, 0.02, -0.77 + i * 0.77, 0.12, 0.53, GRAPHITE).box(0.2, 0.015, 0.02, -0.77 + i * 0.77, 0.61, 0.545, STEEL);
    for (const x of [-1.16, 1.16]) for (const z of [-0.51, 0.51]) m.box(0.03, 0.7, 0.03, x, 0.8, z, BLACK);
    for (const z of [-0.51, 0.51]) m.box(2.36, 0.03, 0.03, 0, 1.5, z, BLACK);
    for (const x of [-1.16, 1.16]) m.box(0.03, 0.03, 1.06, x, 1.5, 0, BLACK);
    m.of('gloss').box(2.28, 0.31, 1, 0, 0.8, 0, '#17506b').of();
  },
  alive(kit: Kit) {
    // The surface is a small net of points that rises and falls
    const water = new THREE.Mesh(new THREE.PlaneGeometry(2.28, 1, 26, 10).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#2f8fb3', roughness: 0.14, metalness: 0.1, emissive: '#0e4a66', emissiveIntensity: 0.6 }));
    kit.part([0, 1.13, 0], () => {}).add(water);
    const p = water.geometry.attributes.position as THREE.BufferAttribute;
    const high = (x: number, z: number, s: number) => Math.sin(x * 3.4 - s * 1.7) * 0.028 + Math.sin(z * 5 + x * 2 - s * 1.1) * 0.014;
    const ship = kit.part([0, 1.13, 0], (m) => {
      const hull = (y: number, w: number, a: number, b: number) => [[a, y, 0], [a + 0.2, y, w * 0.8], [0, y, w], [b, y, w * 0.8], [b, y, -w * 0.8], [0, y, -w], [a + 0.2, y, -w * 0.8]] as const;
      m.of('paint').loft([hull(-0.09, 0.08, -0.56, 0.6), hull(0.02, 0.13, -0.66, 0.63), hull(0.1, 0.15, -0.76, 0.64)], '#8b979f').box(0.34, 0.12, 0.17, 0.02, 0.1, 0, '#a9b4bb').box(0.2, 0.1, 0.13, -0.02, 0.22, 0, '#b9c3c9').box(0.12, 0.05, 0.15, -0.05, 0.26, 0, '#23313a').box(0.11, 0.12, 0.09, 0.2, 0.22, 0, '#7e8990');
      m.of('metal').rod([0, 0.32, 0], [0, 0.56, 0], 0.012, GREY).box(0.12, 0.06, 0.1, -0.36, 0.1, 0, '#7e8990').rod([-0.4, 0.14, 0], [-0.58, 0.16, 0], 0.012, '#5c676e').box(0.1, 0.05, 0.09, 0.4, 0.1, 0, '#7e8990').rod([0.43, 0.13, 0], [0.56, 0.15, 0], 0.01, '#5c676e').of();
    });
    const radar = kit.part([0, 0.5, 0], (m) => m.of('metal').box(0.18, 0.035, 0.015, 0, 0, 0, STEEL).of());
    ship.add(radar);
    const tint = tintOf('armageddon');
    const glow = lamp(kit, [0, 0.715, 0.545], (m) => m.box(2.34, 0.016, 0.012, 0, 0, 0, tint));
    const deep = wash(kit, [0, 0.95, 0.506], 2.2, 0.3, '#5fd0ff', 0.2);
    const pool = wash(kit, [0, 0.03, 0.2], 3.4, 2.4, tint, 0.14, { kind: 'round', lie: true });
    let swim = 0;
    return machine(kit, (power, s, passed) => {
      const rough = 0.35 + 0.95 * power;
      swim += passed * (0.35 + power * 0.65);
      for (let i = 0; i < p.count; i++) p.setY(i, rough * high(p.getX(i), p.getZ(i), swim));
      p.needsUpdate = true;
      water.geometry.computeVertexNormals();
      const at = 0.28 * power * Math.sin(s * 0.35);
      ship.position.set(at, 1.13 + rough * high(at, 0, swim), 0);
      ship.rotation.set(rough * 0.05 * Math.sin(swim * 1.3), 0, rough * (high(at + 0.4, 0, swim) - high(at - 0.4, 0, swim)) * 1.1);
      radar.rotation.y = -s * (0.4 + power * 1.8);
      glow.shine(0.4 + 0.6 * power);
      deep.opacity = 0.2 + 0.4 * power;
      pool.opacity = 0.12 + 0.26 * power;
    });
  },
};

/* ---------- workbench ---------- */

/** This city: a model of the island on a table, with its lights and a plane. */
const PLOTS = [[-0.62, 0.05, 0.13, 0.12, '#eab65a'], [-0.3, -0.34, 0.2, 0.12, '#e79a56'], [0.02, 0, 0.07, 0.36, '#f8f3e6'], [0.36, 0.05, 0.16, 0.12, '#c94f43'], [0.6, -0.22, 0.05, 0.3, '#ff7a5c'], [0.55, 0.1, 0.2, 0.09, '#f8faf8'], [0.1, -0.34, 0.17, 0.13, '#f0e2c4'], [0.34, -0.3, 0.1, 0.27, '#a9c4d4'], [-0.2, 0.22, 0.09, 0.08, '#2f7f7c'], [0.1, 0.24, 0.17, 0.07, '#8f3f34'], [-0.02, -0.18, 0.13, 0.1, '#f1e3cc']] as const;
const model = {
  build(m: Massing) {
    // A black cabinet with an oak edge carries the sea
    m.of('gloss').box(2.2, 0.72, 1.2, 0, 0.05, 0, BLACK).of('wood').box(2.56, 0.1, 1.56, 0, 0.77, 0, OAK).of();
    const coast = (y: number, k: number) => Array.from({ length: 26 }, (_, i) => {
      const a = (-i / 26) * Math.PI * 2;
      const r = k * (1 + 0.09 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 5));
      return [Math.cos(a) * 0.96 * r, y, Math.sin(a) * 0.52 * r] as const;
    });
    m.of('gloss').box(2.4, 0.04, 1.4, 0, 0.86, 0, '#1c6f8f').of('paint').loft([coast(0.89, 1.05), coast(0.94, 1)], '#e6d3a5').of('grass').loft([coast(0.93, 0.93), coast(0.98, 0.9)], '#7ba656').of('paint');
    for (const [x, z, w, h, c] of PLOTS) m.box(w, h, w * 0.75, x, 0.97, z, c).box(w * 1.12, 0.018, w * 0.88, x, 0.97 + h, z, '#fbfcf9');
    for (const [x, z, r] of [[0.3, -0.46, 0.13], [0.05, -0.47, 0.1], [0.62, -0.38, 0.11]] as const) m.of('leaf').pillow(r * 2, r * 1.5, r * 2, x, 0.98, z, '#6a9a48', 0, 0.95);
    m.of('paint').tube(Array.from({ length: 21 }, (_, i) => [Math.cos(i * 0.314) * 0.4, 0.982, Math.sin(i * 0.314) * 0.24] as const), 0.013, '#70757a', 50).box(0.8, 0.012, 0.07, 0.1, 0.978, 0.4, '#5d6368').of();
    for (let i = 0; i < 16; i++) m.of('leaf').globe(0.03, Math.cos(i * 2.4) * (0.3 + (i % 5) * 0.12), 1.0, Math.sin(i * 2.4) * (0.16 + (i % 5) * 0.06), i % 2 ? LEAF : LIGHT_LEAF).of();
  },
  alive(kit: Kit) {
    const lights = lamp(kit, [0, 0, 0], (m) => {
      for (const [x, z, w, h] of PLOTS) for (let i = 0; i < Math.max(1, Math.floor(h / 0.08)); i++) for (const s of [-1, 1]) m.box(w * 0.22, 0.03, 0.006, x + s * w * 0.22, 1 + i * 0.075, z + w * 0.378, '#ffd98a');
    });
    const glow = halo(kit, [0, 1.12, 0.1], 2.6, '#ffc56b');
    const edge = lamp(kit, [0, 0.745, 0], (m) => {
      for (const s of [-1, 1]) m.box(2.3, 0.02, 0.02, 0, 0, s * 0.68, '#8fd8ff').box(0.02, 0.02, 1.36, s * 1.15, 0, 0, '#8fd8ff');
    });
    const pool = wash(kit, [0, 0.03, 0], 4, 3, '#5fbfff', 0.14, { kind: 'round', lie: true });
    const plane = kit.part([0, 1.35, 0], (m) => m.of('gloss').rod([-0.09, 0, 0], [0.09, 0, 0], 0.018, '#f8faf8', 0.012).box(0.045, 0.006, 0.2, 0, 0, 0, '#f8faf8').box(0.03, 0.006, 0.08, -0.08, 0.01, 0, '#f8faf8').box(0.035, 0.045, 0.006, -0.08, 0, 0, tintOf('city')).of());
    let flown = 0;
    return machine(kit, (power, s, passed) => {
      lights.shine(power);
      edge.shine(0.45 + 0.55 * power);
      pool.opacity = 0.14 + 0.24 * power;
      glow.opacity = 0.3 * power;
      flown += passed * power * 0.55;
      const a = flown + 1.1;
      // From the runway at the front up into a round over the island
      const up = smoothstep(power, 0.15, 1);
      plane.position.set(lerp(0.1, Math.cos(a) * 0.82, up), lerp(1.01, 1.36 + 0.05 * Math.sin(a * 2), up), lerp(0.4, Math.sin(a) * 0.46, up));
      plane.rotation.set(0.35 * up, -Math.atan2(Math.cos(a) * 0.46, -Math.sin(a) * 0.82) * up, 0, 'YXZ');
    });
  },
};

/** FamilyTree: a tree of people, where a line of light finds how two of them are related. */
const PEOPLE = [[0, 1.0], [-0.42, 1.36], [0.42, 1.36], [-0.72, 1.84], [-0.24, 1.88], [0.24, 1.88], [0.72, 1.84]] as const;
const JOINS = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] as const;
const family = {
  build(m: Massing) {
    m.of('gloss').box(0.96, 0.5, 0.6, 0, 0, 0, BLACK).of('paint').box(0.88, 0.02, 0.52, 0, 0.485, 0, '#3a2c20').of('wood').tube([[0, 0.45, 0], [0.03, 0.72, 0], [0, 1.0, 0]], 0.06, OAK, 14);
    for (const [a, b] of JOINS) m.tube([[PEOPLE[a]![0], PEOPLE[a]![1], 0], [(PEOPLE[a]![0] + PEOPLE[b]![0]) / 2 + (PEOPLE[b]![0] - PEOPLE[a]![0]) * 0.16, (PEOPLE[a]![1] + PEOPLE[b]![1]) / 2 - 0.04, 0], [PEOPLE[b]![0], PEOPLE[b]![1], 0]], 0.028, OAK, 12);
    for (const [i, [x, y]] of PEOPLE.entries()) {
      // A round picture of somebody
      m.of('gloss').rod([x, y, 0.02], [x, y, 0.07], 0.15, BLACK, 0.15, 32).of('paint').rod([x, y, 0.069], [x, y, 0.078], 0.122, i % 3 ? '#24505a' : '#2c6b52', 0.122, 32).globe(0.04, x, y + 0.035, 0.074, '#e9f1ee').pillow(0.14, 0.09, 0.03, x, y - 0.055, 0.076, '#e9f1ee', 0, 0.9);
    }
    for (const [x, y, r] of [[-0.98, 2.02, 0.11], [1, 2.0, 0.11], [0, 2.1, 0.13], [-0.5, 2.12, 0.11], [0.5, 2.13, 0.1], [-0.66, 1.46, 0.08], [0.68, 1.46, 0.08], [-0.2, 0.56, 0.12], [0.26, 0.56, 0.1]] as const) m.bush(r, x, y, y < 1 ? 0.06 : -0.1, r > 0.105 ? LEAF : LIGHT_LEAF, 60);
    m.of();
    bracket(m, 0, 3.06, -0.5);
  },
  alive(kit: Kit) {
    const tint = tintOf('familytree');
    const look = screen(kit, 'familytree', [0, 3.02, -0.54], 1.6);
    const rims = lamp(kit, [0, 0, 0.074], (m) => PEOPLE.forEach(([x, y]) => m.tube(circle(0.136, 28, 'wall').map(([a, b]) => [x + a, y + b, 0] as const), 0.006, tint, 48)));
    const halos = PEOPLE.map(([x, y]) => lamp(kit, [x, y, 0.08], (m) => m.tube(circle(0.15, 28, 'wall'), 0.014, '#9dffd0', 48)));
    const spark = lamp(kit, [0, 0, 0.1], (m) => m.globe(0.035, 0, 0, 0, '#d8ffe9'));
    const pool = wash(kit, [0, 0.03, 0.1], 2.6, 2, tint, 0.14, { kind: 'round', lie: true });
    // From one relative, over the ones they share, to another
    const walks = [[3, 1, 0, 2, 6], [4, 1, 0, 2, 5], [3, 1, 4]];
    let ran = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      rims.shine(0.35 + 0.35 * power);
      pool.opacity = 0.12 + 0.24 * power;
      ran += passed * power;
      const walk = walks[Math.floor(ran / 5) % walks.length]!;
      const t = clamp((ran % 5) / 3.4, 0, 1) * (walk.length - 1);
      const i = Math.min(walk.length - 2, Math.floor(t));
      const k = smoothstep(t - i, 0, 1);
      const [a, b] = [PEOPLE[walk[i]!]!, PEOPLE[walk[i + 1]!]!];
      spark.part.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), 0.11);
      spark.part.visible = power > 0.05;
      spark.shine(power);
      halos.forEach((h, n) => {
        const at = walk.indexOf(n);
        const lit = at >= 0 && t >= at - 0.05 ? 1 - smoothstep(ran % 5, 4.6, 5) : 0;
        h.shine(power * lit);
        h.part.visible = power * lit > 0.02;
      });
    });
  },
};

/** Scenic: a small home cinema, with a wide screen, film reels and popcorn. */
const scenic = {
  build(m: Massing) {
    m.of('wood').box(2.5, 0.42, 0.62, 0, 0.18, 0, OAK).of('gloss').box(2.3, 0.18, 0.5, 0, 0, -0.02, BLACK).of('metal');
    for (const x of [-0.82, 0, 0.82]) m.box(0.78, 0.34, 0.02, x, 0.22, 0.31, '#a87c4e');
    // Two tall speakers and a long one under the picture
    for (const x of [-1.12, 1.12]) {
      m.of('gloss').box(0.24, 0.94, 0.3, x, 0.6, -0.05, BLACK).of('metal');
      for (const [y, r] of [[0.8, 0.085], [1.06, 0.085], [1.34, 0.05]] as const) m.rod([x, y, 0.1], [x, y, 0.112], r, '#4b555f', r, 26).rod([x, y, 0.11], [x, y, 0.118], r * 0.72, '#20262d', r * 0.72, 26);
    }
    m.of('gloss').soft(1.3, 0.1, 0.14, 0, 0.6, 0.12, BLACK, 0.4).of('metal').box(0.5, 0.03, 0.3, 0, 0.6, -0.1, BLACK).box(0.1, 0.24, 0.05, 0, 0.6, -0.16, BLACK);
    // Popcorn
    m.of('paint').turned([[0, 0], [0.1, 0], [0.14, 0.25]], 0.78, 0.6, 0.18, '#f4f6f8', 10).of();
  },
  alive(kit: Kit) {
    const tint = tintOf('scenic');
    const look = screen(kit, 'scenic', [0, 1.5, -0.12], 1.86);
    const reels = ([[-0.42, 2.62, 0.34], [0.42, 2.72, 0.25]] as const).map(([x, y, r]) => kit.part([x, y + 0.3, -0.52], (m) => {
      m.of('metal').rod([0, 0, -0.05], [0, 0, -0.035], r, GREY, r, 40).rod([0, 0, 0.035], [0, 0, 0.05], r, STEEL, r, 40).rod([0, 0, -0.04], [0, 0, 0.04], r * 0.8, BLACK, r * 0.8, 28);
      for (let i = 0; i < 5; i++) m.rod([Math.cos(i * 1.2566) * r * 0.58, Math.sin(i * 1.2566) * r * 0.58, 0.046], [Math.cos(i * 1.2566) * r * 0.58, Math.sin(i * 1.2566) * r * 0.58, 0.056], r * 0.22, BLACK, r * 0.22, 20);
      m.rod([0, 0, 0.04], [0, 0, 0.075], r * 0.14, BLACK, r * 0.14, 14).of();
    }));
    const corn = Array.from({ length: 7 }, (_, i) => kit.part([0.78, 0.86, 0.18], (m) => m.of('paint').globe(0.032, 0, 0, 0, i % 2 ? '#ffe9b0' : '#fff6de').globe(0.025, 0.025, 0.02, 0, '#fff6de').of()));
    const foot = lamp(kit, [0, 0.165, 0.28], (m) => m.box(2.3, 0.016, 0.012, 0, 0, 0, tint));
    const pool = wash(kit, [0, 0.03, 0.3], 3.6, 2, tint, 0.14, { kind: 'round', lie: true });
    let turned = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      foot.shine(0.4 + 0.6 * power);
      pool.opacity = 0.14 + power * (0.28 + 0.03 * Math.sin(s * 3));
      turned += passed * power * 1.8;
      reels.forEach((r, i) => (r.rotation.z = -turned * (i ? 1.4 : 1)));
      corn.forEach((c, i) => {
        const t = (s * 0.7 + i * 0.37) % 1;
        const [x, z] = [Math.cos(i * 2.4) * 0.075, Math.sin(i * 2.4) * 0.075];
        c.position.set(0.78 + x * (1 + power * t * 0.4), 0.86 + power * (i % 3 === 0 ? 0.3 * 4 * t * (1 - t) : 0.012), 0.18 + z);
      });
    });
  },
};

/** InternshipOS: a journal that turns its own pages, and a week that gets ticked off. */
const journal = {
  build(m: Massing) {
    table(m, 2.2, 0.9, 0.95);
    // The board behind the journal
    m.of('gloss').box(1.36, 1.0, 0.05, 0.36, 1.12, -0.3, BLACK).of('paint').box(1.2, 0.05, 0.01, 0.36, 1.98, -0.27, tintOf('internshipos'));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) m.box(0.21, 0.2, 0.01, -0.12 + i * 0.24, 1.2 + r * 0.24, -0.27, '#2f3843');
    // The left and right halves of the journal
    m.of('fabric').box(0.86, 0.03, 0.56, -0.35, 0.95, 0.14, tintOf('internshipos')).of('paint');
    for (const s of [-1, 1]) m.box(0.4, 0.045, 0.5, -0.35 + s * 0.205, 0.98, 0.14, PAPER);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) m.box(0.28, 0.003, 0.012, -0.35 + s * 0.205, 1.026, -0.02 + i * 0.06, '#9aa3ad');
    m.of();
    cup(m, 0.86, 0.95, 0.24, BLACK, null);
    m.of('gloss').rod([0.2, 0.97, 0.36], [0.46, 0.97, 0.2], 0.012, BLACK).of();
    bracket(m, 0, 3.06, -0.42);
  },
  alive(kit: Kit) {
    const look = screen(kit, 'internshipos', [0, 3.02, -0.46], 1.6);
    const edge = under(kit, 2.2, 0.9, 0.95, tintOf('internshipos'));
    const pages = [0, 1].map(() => kit.part([-0.35, 1.03, 0.14], (m) => {
      m.of('paint').box(0.38, 0.006, 0.48, 0.2, 0, 0, '#fffaf0');
      for (let i = 0; i < 5; i++) m.box(0.26, 0.002, 0.012, 0.2, 0.006, -0.14 + i * 0.06, '#9aa3ad');
      m.of();
    }));
    const ticks = Array.from({ length: 15 }, (_, i) => kit.part([-0.12 + (i % 5) * 0.24, 1.3 + (2 - Math.floor(i / 5)) * 0.24, -0.255], (m) => m.rod([-0.05, 0, 0], [-0.015, -0.04, 0], 0.012, '#5ff0b0', 0.012, 6).rod([-0.015, -0.04, 0], [0.06, 0.05, 0], 0.012, '#5ff0b0', 0.012, 6), plain({ toneMapped: false })));
    let ran = 0;
    return machine(kit, (power, s, passed) => {
      look(power, s, passed);
      edge(power);
      ran += passed * power;
      pages.forEach((p, i) => {
        const t = (ran * 0.32 + i * 0.5) % 1;
        p.rotation.z = smoothstep(t, 0.05, 0.55) * Math.PI * 0.985;
        p.visible = power > 0.05 && t < 0.62;
      });
      const day = (ran * 1.1) % 20;
      ticks.forEach((tick, i) => tick.scale.setScalar(Math.max(0.001, i < 6 ? 1 : power * smoothstep(day, i - 5, i - 4.6) * (1 - smoothstep(day, 18.8, 19.6)))));
    });
  },
};

/** The wall screen with the latest changes. Its page, in Work.astro, opens when it is clicked. */
const now = {
  build(m: Massing) {
    m.of('gloss').box(2.7, 1.62, 0.07, 0, 0, 0, BLACK).of('metal').box(1.5, 0.5, 0.06, 0, 0.5, -0.06, GRAPHITE).of();
  },
  alive(kit: Kit) {
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [1040, 608];
    const c = canvas.getContext('2d')!;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const page = document.getElementById('work');
    const newest = [...(page?.querySelectorAll<HTMLElement>('.project') ?? [])].slice(0, 3).map((p) => p.dataset.job!);
    const saved = JSON.parse(document.getElementById('work-data')?.textContent ?? '{"taken":0,"history":{}}') as { taken: number; history: Record<string, { days: [day: number, count: number][] }> };
    // Changes a week, over the last 40 weeks
    const today = Math.floor(saved.taken / 86400000);
    const weeks = new Array<number>(40).fill(0);
    for (const { days } of Object.values(saved.history)) for (const [day, n] of days) {
      const at = 39 - Math.floor((today - day) / 7);
      if (at >= 0 && at < 40) weeks[at]! += n;
    }
    const most = Math.max(1, ...weeks);
    const paint = () => {
      c.fillStyle = '#0d1319';
      c.fillRect(0, 0, 1040, 608);
      c.fillStyle = '#ffffff';
      c.textBaseline = 'alphabetic';
      c.font = '600 62px "Hanken Grotesk Variable", sans-serif';
      c.fillText('On the bench now', 56, 108);
      newest.forEach((id, i) => {
        const p = PROJECTS.find((x) => x.id === id);
        if (!p) return;
        c.fillStyle = p.tint;
        c.fillRect(56, 162 + i * 62, 30, 30);
        c.fillStyle = '#dfe6ee';
        c.font = '500 40px "Hanken Grotesk Variable", sans-serif';
        c.fillText(p.name, 106, 191 + i * 62);
      });
      weeks.forEach((n, i) => {
        const h = n ? Math.max(12, Math.sqrt(n / most) * 170) : 4;
        c.fillStyle = i === 39 ? '#ffb45e' : '#5f8fae';
        c.fillRect(56 + i * 23.4, 556 - h, 16, h);
      });
      map.needsUpdate = true;
      kit.changed();
    };
    paint();
    void document.fonts?.load('600 62px "Hanken Grotesk Variable"').then(paint);
    kit.part([0, 0.81, 0.045], () => {}).add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.52), new THREE.MeshBasicMaterial({ map, toneMapped: false })));
    wash(kit, [0, 0.81, -0.02], 4.6, 3.2, '#8fc6ff', 0.35, { kind: 'round' });
  },
  eyepiece: [[0, 0.81, 2.1], [0, 0.81, 0]] as [[number, number, number], [number, number, number]],
};

/** An old computer that still shows the first website. */
const first = {
  build(m: Massing) {
    table(m, 1.15, 0.8, 0.86);
    const beige = '#d9cfb8';
    m.of('gloss').soft(0.74, 0.16, 0.6, 0, 0.86, -0.04, beige, 0.25).box(0.2, 0.02, 0.01, 0.2, 0.95, 0.265, '#8a8270');
    m.soft(0.5, 0.06, 0.4, 0, 1.02, -0.06, '#c4b99f', 0.3).soft(0.76, 0.62, 0.36, 0, 1.08, 0.04, beige, 0.2).soft(0.54, 0.46, 0.3, 0, 1.15, -0.24, beige, 0.3).box(0.6, 0.45, 0.012, 0, 1.18, 0.222, BLACK);
    m.of('paint').box(0.72, 0.03, 0.18, -0.02, 0.86, 0.33, beige);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) m.box(0.044, 0.014, 0.036, -0.32 + i * 0.054, 0.888, 0.28 + r * 0.048, '#f3ecda');
    m.of();
  },
  alive(kit: Kit) {
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [512, 384];
    const c = canvas.getContext('2d')!;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    const words = ['> hello, world', '> sahanpramuditha.me'];
    let typed = -1;
    const type = (n: number) => {
      if (n === typed) return;
      typed = n;
      c.fillStyle = '#071a12';
      c.fillRect(0, 0, 512, 384);
      c.fillStyle = 'rgb(120 255 190 / 0.05)';
      for (let y = 0; y < 384; y += 6) c.fillRect(0, y, 512, 2);
      c.fillStyle = '#7dffbe';
      c.font = '600 37px ui-monospace, Consolas, monospace';
      let left = n;
      words.forEach((line, i) => {
        c.fillText(line.slice(0, Math.max(0, left)), 30, 82 + i * 64, 452);
        left -= line.length;
      });
      if (n % 2 === 0) c.fillRect(30, 210, 22, 36);
      map.needsUpdate = true;
    };
    const all = words.join('').length;
    type(all);
    kit.part([0, 1.405, 0.231], () => {}).add(new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.42), material));
    const edge = under(kit, 1.15, 0.8, 0.86, '#7dffbe');
    let ran = 0;
    return machine(kit, (power, _, passed) => {
      ran = power > 0.05 ? ran + passed : 0;
      material.color.setScalar(0.45 + 0.55 * power);
      type(power > 0.05 ? Math.min(all + (Math.floor(ran * 1.6) % 2), Math.floor(ran * 11)) : all);
      edge(power);
    });
  },
};

/** The free bench: a 3D printer that is making something nobody knows yet, and a drawing beside it. */
const next = {
  build(m: Massing) {
    table(m, 2.2, 1.05, 0.92);
    m.at(-0.55, 0.92, -0.08, 0, (p) => {
      p.of('gloss').box(0.86, 0.12, 0.74, 0, 0, 0, BLACK).of('metal');
      for (const x of [-0.4, 0.4]) p.box(0.05, 1, 0.05, x, 0.12, -0.2, '#39424c');
      p.box(0.85, 0.05, 0.05, 0, 1.08, -0.2, '#39424c').box(0.6, 0.02, 0.5, 0, 0.13, 0.04, '#59636d').of('gloss');
      // The reel of plastic on top
      p.rod([0.2, 1.3, -0.24], [0.2, 1.3, -0.14], 0.17, '#4da3ff', 0.17, 32).rod([0.2, 1.3, -0.25], [0.2, 1.3, -0.24], 0.2, BLACK, 0.2, 32).rod([0.2, 1.3, -0.14], [0.2, 1.3, -0.13], 0.2, BLACK, 0.2, 32).box(0.05, 0.22, 0.04, 0.2, 1.1, -0.28, BLACK);
    });
    // A dark cutting mat with a drawing, some tools and small boards
    m.of('paint').box(0.9, 0.012, 0.7, 0.55, 0.92, 0.08, '#1b3a4d').of('metal').rod([0.98, 0.945, 0.3], [0.8, 0.945, 0.42], 0.014, STEEL).box(0.5, 0.01, 0.045, 0.45, 0.934, 0.38, STEEL).of('gloss').box(0.24, 0.02, 0.16, 0.82, 0.934, -0.1, '#1f7a4f').box(0.07, 0.02, 0.07, 0.8, 0.95, -0.1, BLACK).box(0.05, 0.04, 0.06, 0.92, 0.95, -0.12, STEEL);
    // Drawers under the bench
    m.box(0.62, 0.62, 0.7, 0.62, 0.1, 0, GRAPHITE).of('metal');
    for (let i = 0; i < 3; i++) m.box(0.56, 0.17, 0.02, 0.62, 0.14 + i * 0.19, 0.355, '#39424c').box(0.2, 0.014, 0.02, 0.62, 0.27 + i * 0.19, 0.37, STEEL);
    m.of();
  },
  alive(kit: Kit) {
    const blue = '#8fd0ff';
    const edge = under(kit, 2.2, 1.05, 0.92, '#4da3ff');
    // What it prints grows in layers, then fades and starts again
    const made = kit.part([-0.55, 1.075, -0.04], (m) => {
      for (let i = 0; i < 16; i++) m.of('gloss').at(0, i * 0.026, 0, i * 5.5, (l) => l.box(0.28, 0.022, 0.28, 0, 0, 0, i % 2 ? '#4da3ff' : '#6db4ff'));
      m.of();
    });
    const head = kit.part([0, 0, 0], (m) => m.of('gloss').box(0.13, 0.13, 0.12, 0, 0.05, 0, BLACK).of('metal').cylinder(0.022, 0.006, 0.05, 0, 0, 0, GOLD, 14).of());
    const rail = kit.part([-0.55, 0, -0.25], (m) => m.of('metal').box(0.78, 0.04, 0.04, 0, 0.09, 0, STEEL).of());
    const lampOn = lamp(kit, [-0.55, 1.985, -0.24], (m) => m.box(0.7, 0.014, 0.02, 0, 0, 0, '#eaf4ff'));
    const glow = halo(kit, [-0.55, 1.4, 0.05], 1.5, '#8fc6ff');
    const cube = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.34, 0.34, 0.34)), new THREE.LineBasicMaterial({ color: blue, transparent: true, opacity: 0, toneMapped: false }));
    kit.part([0.52, 1.36, 0.06], () => {}).add(cube);
    const lines = lamp(kit, [0.5, 0.938, 0.04], (m) => {
      for (const s of [-1, 1]) m.box(0.36, 0.004, 0.01, 0, 0, s * 0.18, '#dff0ff').box(0.01, 0.004, 0.36, s * 0.18, 0, 0, '#dff0ff');
      for (let i = 0; i < 8; i++) m.box(0.84, 0.002, 0.004, 0.05, 0, -0.26 + i * 0.086, '#3b6a85');
    });
    let ran = 6;
    return machine(kit, (power, s, passed) => {
      ran += passed * power;
      const t = (ran % 16) / 16;
      const grown = smoothstep(t, 0, 0.12) * 0.12 + clamp((t - 0.06) / 0.76, 0, 1) * 0.88;
      const gone = 1 - smoothstep(t, 0.93, 1);
      made.scale.set(gone, Math.max(0.02, grown), gone);
      const y = 1.09 + 0.416 * grown;
      const busy = power * (1 - smoothstep(t, 0.82, 0.86));
      head.position.set(-0.55 + busy * 0.13 * Math.sin(s * 5.1), y, -0.04 + busy * 0.12 * Math.sin(s * 3.3));
      rail.position.y = y;
      edge(power);
      lampOn.shine(0.4 + 0.6 * power);
      glow.opacity = 0.08 + 0.26 * power;
      lines.shine(0.4 + 0.6 * power);
      cube.rotation.set(0.5, s * 0.5, 0);
      cube.position.y = 0.04 * Math.sin(s * 1.2);
      cube.scale.setScalar(0.4 + 0.6 * power);
      cube.material.opacity = power * (0.72 + 0.2 * Math.sin(s * 1.8));
    });
  },
};

/* ---------- the rooms ---------- */

/** A round-leaved plant in a square black planter. */
function plant(m: Massing, x: number, y: number, z: number, size: number) {
  m.of('gloss').box(0.52 * size, 0.5 * size, 0.52 * size, x, y, z, BLACK).of('wood').rod([x, y + 0.45 * size, z], [x + 0.03, y + 0.85 * size, z], 0.035 * size, DARK_TEAK);
  m.of('leaf').bush(0.42 * size, x, y + 0.98 * size, z, LEAF, 190).bush(0.27 * size, x + 0.2 * size, y + 1.28 * size, z + 0.06, LIGHT_LEAF, 100).of();
}

type Side = 'left' | 'right';

/** Dark walls, a polished concrete floor and a black ceiling. `doors` are the sides with a doorway, `oak` the part of the back wall with slats. */
function shell(m: Massing, doors: readonly Side[], oak: readonly (readonly [number, number])[]) {
  const H = 4.5;
  m.of('plaster').box(8, H, 0.1, 0, 0, -4, WALL).of('metal').box(7.9, 0.1, 0.04, 0, 0, -3.93, BLACK);
  for (const [from, to] of oak) slats(m, from, to, 0.1, 4.0, -3.94);
  for (const [name, s] of [['left', -1], ['right', 1]] as const) {
    const parts: [d: number, z: number][] = doors.includes(name) ? [[1.85, -3.075], [4.45, 1.775]] : [[8, 0]];
    for (const [d, z] of parts) m.of('plaster').box(0.1, H, d, s * 3.98, 0, z, WALL).of('metal').box(0.04, 0.1, d - 0.1, s * 3.91, 0, z, BLACK);
    if (!doors.includes(name)) continue;
    m.of('plaster').box(0.1, H - 3.36, 1.7, s * 3.98, 3.36, -1.3, WALL).of('wood').box(0.12, 0.09, 1.86, s * 3.93, 3.32, -1.3, OAK);
    for (const z of [-2.18, -0.42]) m.box(0.12, 3.34, 0.09, s * 3.93, 0, z, OAK);
  }
  // Polished concrete in large slabs with thin joints
  m.of('stone').box(8, 0.045, 8, 0, 0, 0, '#3a424a').of('gloss');
  for (const [i, x] of [-2, 2].entries()) for (const [j, z] of [-2, 2].entries()) m.box(3.985, 0.06, 3.985, x, 0, z, (i + j) % 2 ? FLOOR : '#747e88');
  // A black ceiling with a cable tray and a pipe
  m.of('paint').box(8, 0.04, 8, 0, 4.47, 0, BLACK).of('metal');
  for (const x of [-3.2, -2.9]) m.box(0.03, 0.08, 7.8, x, 4.28, 0, '#39424c');
  for (let i = 0; i < 16; i++) m.box(0.3, 0.02, 0.03, -3.05, 4.29, -3.7 + i * 0.5, '#39424c');
  m.rod([3.3, 4.32, -3.9], [3.3, 4.32, 3.9], 0.07, '#39424c', 0.07, 14).of();
}

/** The light that belongs to a room: hidden strips along the top of the walls, and a line in its own colour at the floor. */
function strips(kit: Kit, colour: string, doors: readonly Side[]) {
  led(kit, (m) => {
    m.box(7.7, 0.03, 0.03, 0, 4.2, -3.84, '#e9f1ff').box(7.7, 0.018, 0.02, 0, 0.11, -3.88, colour);
    for (const s of [-1, 1]) m.box(0.03, 0.03, 7.7, s * 3.84, 4.2, 0, '#e9f1ff');
  });
  wash(kit, [0, 3.2, -3.82], 7.7, 2.4, '#b4cbee', 0.55);
  wash(kit, [0, 0.62, -3.86], 7.7, 1.2, colour, 0.5, { up: true });
  for (const [name, s] of [['left', -1], ['right', 1]] as const) wash(kit, [s * 3.88, doors.includes(name) ? 3.8 : 3.2, 0], 7.7, doors.includes(name) ? 0.85 : 2, '#a9c4ea', 0.3, { turn: -s * 90 });
}

/** Six-sided lamps under the ceiling, joined like a honeycomb. */
function honeycomb(m: Massing, cells: readonly (readonly [number, number])[], r: number, x: number, z: number) {
  const seen = new Set<string>();
  for (const [q, p] of cells) {
    const [cx, cz] = [x + r * 1.5 * q, z + r * Math.sqrt(3) * (p + q / 2)];
    const corner = (i: number) => [cx + r * Math.cos((i * Math.PI) / 3), 4.34, cz + r * Math.sin((i * Math.PI) / 3)] as const;
    for (let i = 0; i < 6; i++) {
      const [a, b] = [corner(i), corner(i + 1)];
      const key = `${((a[0] + b[0]) / 2).toFixed(2)} ${((a[2] + b[2]) / 2).toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      m.rod(a, b, 0.026, '#a9b8d0', 0.026, 8);
    }
  }
}
/** Two long lamps under the ceiling. */
const rails = (m: Massing) => {
  for (const z of [-1.7, 1]) m.box(6, 0.035, 0.07, 0, 4.34, z, '#b9c6da');
};

/** A small robot that keeps the floor clean. It never touches anything. */
function sweeper(kit: Kit) {
  const body = kit.part([-2.4, 0.06, 2.5], (m) => {
    m.of('gloss').cylinder(0.3, 0.32, 0.12, 0, 0.03, 0, BLACK, 36).cylinder(0.12, 0.13, 0.04, 0, 0.15, 0, '#39424c', 24).of('paint').box(0.04, 0.02, 0.01, -0.06, 0.095, 0.318, '#7ef0ff').box(0.04, 0.02, 0.01, 0.06, 0.095, 0.318, '#7ef0ff').of();
  });
  kit.every((s) => {
    const t = (s * 0.06) % 2;
    const going = t < 1;
    const k = smoothstep(going ? t : 2 - t, 0.12, 0.88);
    body.position.set(-1.6 + k * 2.6, 0.06, 2.6 + 0.16 * Math.sin(k * 9));
    // It turns round slowly at each end
    body.rotation.y = going ? Math.PI / 2 + Math.PI * (1 - smoothstep(t, 0, 0.12)) : Math.PI / 2 + Math.PI * smoothstep(t, 1, 1.12);
  });
}

/** A small drone that hovers over its landing place. */
const DRONE = [1.05, 0.7] as const;
function drone(kit: Kit) {
  led(kit, (m) => {
    m.tube(circle(0.55, 48).map(([x, , z]) => [DRONE[0] + x, 0.095, DRONE[1] + z] as const), 0.01, '#4fdcae', 96);
    for (const s of [-1, 1]) m.box(0.03, 0.006, 0.32, DRONE[0] + s * 0.11, 0.092, DRONE[1], '#4fdcae');
    m.box(0.22, 0.006, 0.03, DRONE[0], 0.092, DRONE[1], '#4fdcae');
  });
  const arms = [45, 135, 225, 315].map((a) => (a * Math.PI) / 180);
  const body = kit.part([DRONE[0], 0.95, DRONE[1]], (m) => {
    m.of('gloss').soft(0.24, 0.09, 0.3, 0, -0.04, 0, '#e8ecef', 0.45).box(0.1, 0.05, 0.04, 0, -0.075, 0.14, BLACK).of('metal');
    for (const a of arms) m.rod([0, 0, 0], [Math.cos(a) * 0.32, 0.02, Math.sin(a) * 0.32], 0.018, BLACK).cylinder(0.035, 0.035, 0.06, Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32, '#39424c', 14);
    for (const s of [-1, 1]) m.rod([s * 0.1, -0.03, 0], [s * 0.15, -0.14, 0], 0.01, BLACK).rod([s * 0.15, -0.14, -0.12], [s * 0.15, -0.14, 0.12], 0.01, BLACK);
    m.of();
  });
  const blades = arms.map((a) => {
    const blade = flat(kit.part([0, 0, 0], (m) => m.of('gloss').box(0.3, 0.006, 0.026, 0, 0, 0, '#59636d').of()));
    body.add(blade);
    blade.position.set(Math.cos(a) * 0.32, 0.07, Math.sin(a) * 0.32);
    return blade;
  });
  kit.every((s) => {
    body.position.set(DRONE[0] + 0.05 * Math.sin(s * 0.7), 0.95 + 0.06 * Math.sin(s * 1.3), DRONE[1] + 0.05 * Math.cos(s * 0.55));
    body.rotation.set(0.04 * Math.cos(s * 0.55), 0.35 * Math.sin(s * 0.25), 0.04 * Math.sin(s * 0.7));
    blades.forEach((b, i) => (b.rotation.y = s * (i % 2 ? 31 : -31)));
  });
}

const EYE = 1.85;
const between = (x: number, left: [RoomId, string], right: [RoomId, string]): Way => ({
  rooms: [right[0], left[0]],
  names: [left[1], right[1]],
  gap: { at: [x, 1.4, DOORWAY.z], size: [0.6, 2.1, DOORWAY.w] },
  path: [[x + 1.4, EYE, BACK + 0.1, 70, -75], [x, EYE, DOORWAY.z, 90, -90], [x - 1.4, EYE, BACK + 0.1, 75, -70]],
});

const placed = (id: RoomId) => ({ id, at: [ROOMS[id], FLOOR_Y, BACK] as [number, number, number], scale: SCALE });

export const labInside: Interior = {
  wall: '#ffffff',
  finish: labFinish,
  shine: '#5d7f96',
  lamp: '#e4ecfa',
  ways: [between(-2.6, ['bench', 'To the workbench'], ['main', 'To the main floor']), between(2.6, ['main', 'To the main floor'], ['tests', 'To the test room'])],
  entry: {
    gate: { at: [2.4, 3.1, 14.5], look: [0, 2, 1] },
    in: [[0.9, 2.3, 9, 6], [0, 2.05, 5, 0], [0, 1.95, 2.6, 0], [0, EYE, 0.5, 0]],
    out: [[0.6, EYE, -0.6, 100], [0, EYE, 0.2, 178], [0, 1.95, 2.6, 180], [0.4, 2.1, 5.6, 195], [2.6, 3.6, 10, 300]],
    front: 0.65,
    door: [0, 2.2, 1.3],
    view: { target: [0, 2.2, 0], size: [20.5, 11.5], from: [0.34, 0.42, 1], room: [4.7, 2.95], close: 0.58 },
  },
  rooms: [
    {
      ...placed('main'),
      shell(m) {
        shell(m, ['left', 'right'], [[-0.98, 0.98]]);
        // A dark corner sofa with a low table
        m.of('fabric').cylinder(2, 2, 0.02, 0, 0.06, -1.1, '#4a545f', 56);
        m.soft(0.95, 0.34, 1.8, -3.36, 0.14, 2.7, '#5a6675', 0.3).soft(0.26, 0.6, 1.8, -3.74, 0.3, 2.7, '#5a6675', 0.4).soft(0.95, 0.5, 0.24, -3.36, 0.14, 3.56, '#5a6675', 0.4);
        for (const [z, c] of [[2.15, '#8c9cf0'], [3.15, '#dfe5ea']] as const) m.pillow(0.42, 0.42, 0.18, -3.5, 0.66, z, c, 0, 0.6);
        m.of('wood').cylinder(0.42, 0.42, 0.05, -2.3, 0.4, 2.5, OAK, 36).of('metal').cylinder(0.04, 0.04, 0.36, -2.3, 0.06, 2.5, BLACK, 12).cylinder(0.24, 0.24, 0.03, -2.3, 0.06, 2.5, BLACK, 28).of('gloss');
        // A controller on the table
        m.pillow(0.2, 0.05, 0.12, -2.32, 0.475, 2.52, '#eef1f4', 0, 0.7).of();
        plant(m, 3.5, 0.06, -0.12, 0.6);
      },
      alive(kit) {
        strips(kit, '#8c9cf0', ['left', 'right']);
        led(kit, (m) => {
          honeycomb(m, [[0, 0], [1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [2, -1], [-2, 1], [2, 0], [-2, 0]], 0.72, 0, -0.5);
          // Light on both sides of the oak
          for (const s of [-1, 1]) m.box(0.025, 4, 0.02, s * 1.02, 0.1, -3.86, '#dfe6ff');
        });
        for (const s of [-1, 1]) wash(kit, [s * 1.02, 2.1, -3.87], 0.9, 4.6, '#a9b6ff', 0.3, { kind: 'round' });
        wash(kit, [0, 0.045, -0.5], 6.5, 6, '#c9d8ff', 0.1, { kind: 'round', lie: true });
        neon(kit, 'hello, world', [-3.89, 2.45, 0.95], 2.1, 90, '#8c9cf0');
        wash(kit, [-3.9, 2.45, 0.95], 3.2, 1.9, '#8c9cf0', 0.35, { kind: 'round', turn: 90 });
        sweeper(kit);
      },
      things: {
        oracle: { at: [0, 0.06, -1.1], ...oracle },
        istore: { at: [-2.5, 0.06, -3.32], ...istore },
        sitelens: { at: [2.55, 0.06, -3.3], ...sitelens },
        ipoint: { at: [-3.12, 0.06, 0.92], turn: 58, look: 40, ...ipoint },
        studyos: { at: [2.65, 0.06, 1.35], turn: -42, look: -28, ...studyos },
      },
    },
    {
      ...placed('tests'),
      shell(m) {
        shell(m, ['left'], [[-1.62, -1.02], [0.98, 1.42]]);
        // A landing place for the drone, and a whiteboard with the plan of a system
        m.of('gloss').cylinder(0.62, 0.64, 0.03, DRONE[0], 0.06, DRONE[1], BLACK, 48).of();
        m.at(3.88, 1.5, 0.3, -90, (b) => {
          b.of('metal').box(2.6, 1.6, 0.03, 0, 0, 0, STEEL).of('gloss').box(2.5, 1.5, 0.035, 0, 0.05, 0.004, '#eef2f4').of('paint');
          const node = (x: number, y: number, c: string) => {
            for (const s of [-1, 1]) b.box(0.44, 0.014, 0.006, x, y + s * 0.12, 0.024, c).box(0.014, 0.25, 0.006, x + s * 0.215, y - 0.118, 0.024, c);
            b.box(0.24, 0.02, 0.006, x, y, 0.024, '#39434e');
          };
          node(-0.85, 1.1, '#2f6fdf');
          node(0, 1.1, '#2f6fdf');
          node(0.85, 1.35, '#1f9a6a');
          node(0.85, 0.75, '#d9822b');
          node(0, 0.42, '#1f9a6a');
          for (const [x0, y0, x1, y1] of [[-0.62, 1.1, -0.24, 1.1], [0.23, 1.14, 0.62, 1.33], [0.23, 1.06, 0.62, 0.78], [0, 0.97, 0, 0.56]] as const) b.rod([x0, y0, 0.026], [x1, y1, 0.026], 0.008, '#39434e', 0.008, 5);
          for (let i = 0; i < 3; i++) b.box(0.18, 0.18, 0.006, -1.05 + i * 0.24, 0.26, 0.026, ['#ffd45e', '#8fd8ff', '#ff9d8a'][i]!);
          b.of('metal').box(1, 0.03, 0.08, 0, 0, 0.05, STEEL).of();
        });
        plant(m, -3.45, 0.06, 0.45, 1.05);
      },
      alive(kit) {
        strips(kit, '#4fdcae', ['left']);
        led(kit, rails);
        drone(kit);
        wash(kit, [0, 0.045, 0], 7, 6.5, '#c9e8ff', 0.1, { kind: 'round', lie: true });
      },
      things: {
        cipherone: { at: [-2.55, 0.06, -3.38], ...cipherone },
        nexis: { at: [-0.12, 0.06, -3.6], ...nexis },
        syslens: { at: [2.45, 0.06, -3.36], ...syslens },
        pynetscope: { at: [3.1, 0.06, 1.6], look: -14, ...tower },
        armageddon: { at: [-1.5, 0.06, 1.45], turn: 6, look: 10, ...tank },
      },
    },
    {
      ...placed('bench'),
      shell(m) {
        shell(m, ['right'], [[-3.9, -1.5], [1.2, 3.9]]);
        // Tools on a black board, in the order of their size
        m.at(-3.9, 1.6, 0.4, 90, (b) => {
          b.of('metal').box(2.4, 1.5, 0.04, 0, 0, 0, '#20262d');
          for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) b.box(0.03, 0.03, 0.004, -1.1 + i * 0.2, 0.14 + r * 0.2, 0.021, '#4b555f');
          for (let i = 0; i < 5; i++) b.rod([-0.95 + i * 0.2, 0.35, 0.06], [-0.95 + i * 0.2, 0.72 + i * 0.08, 0.06], 0.024, STEEL).rod([-0.95 + i * 0.2, 0.75 + i * 0.08, 0.04], [-0.95 + i * 0.2, 0.75 + i * 0.08, 0.085], 0.06, STEEL, 0.06, 6);
          for (const [x, c] of [[0.25, '#e8564a'], [0.45, '#4da3ff'], [0.65, GOLD]] as const) b.of('gloss').rod([x, 0.84, 0.07], [x, 1.1, 0.07], 0.034, c).of('metal').rod([x, 0.5, 0.07], [x, 0.84, 0.07], 0.013, STEEL);
          // Headphones on the last hook
          b.of('gloss').tube([[0.86, 0.72, 0.09], [0.86, 0.95, 0.09], [0.98, 1.06, 0.09], [1.1, 0.95, 0.09], [1.1, 0.72, 0.09]], 0.018, BLACK, 24).pillow(0.09, 0.2, 0.16, 0.86, 0.68, 0.1, '#39434e', 0, 0.8).pillow(0.09, 0.2, 0.16, 1.1, 0.68, 0.1, '#39434e', 0, 0.8).of();
        });
        plant(m, 3.4, 0.06, 2.9, 1.0);
      },
      alive(kit) {
        strips(kit, '#ffb45e', ['right']);
        led(kit, rails);
        wash(kit, [0, 0.045, 0], 7, 6.5, '#ffe2bd', 0.1, { kind: 'round', lie: true });
      },
      things: {
        familytree: { at: [-2.7, 0.06, -3.25], ...family },
        scenic: { at: [-0.12, 0.06, -3.3], ...scenic },
        internshipos: { at: [2.5, 0.06, -3.36], ...journal },
        city: { at: [0.95, 0.06, 0.5], ...model },
        next: { at: [-2.3, 0.06, 0.9], turn: 24, look: 14, ...next },
        now: { at: [3.86, 1.45, 1.35], turn: -90, look: -60, ...now },
        first: { at: [-3.15, 0.06, 2.95], turn: 48, look: 30, ...first },
      },
    },
  ],
};
