import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIGHT, letGo, Massing } from '../massing';
import { finished, type Finish } from '../surfaces';
import { bench, dress, ropes } from './dressing';
import { visitors, type People } from './people';
import { murals } from './murals';
import { EDGE, PLANS, rooms, roomShade } from './rooms';
import { SECRET } from './machines';
import { kitFor, type Made, PIECES } from './pieces';
import { BACK, bookcase, workshop } from './workshop';
import { beam, type Kit, type Pointer } from './kit';
import { buildFlyer, type Flyer } from './flyer';
import { EVENTS } from '../../museum';
import { eventPictures } from './events';
import { buildRex, type Rex } from './trex';

/*
 * The inside of the Museum, in metres. The front doors face +z, and y = 0 is the ground floor.
 * An opening of 16 by 14 m runs through every floor. The T. rex stands at the bottom of it and the Wright plane hangs in it.
 */
export const W = 24;
export const D = 16;
export const OPEN = { x: 8, z: 7 } as const;
/** Each floor's level and how high it is, from the bottom up. */
export const FLOORS = [
  { id: 'b2', y: -14, h: 9 },
  { id: 'b1', y: -5, h: 5 },
  { id: 'g', y: 0, h: 6 },
  { id: 'l1', y: 6, h: 8 },
  { id: 'l2', y: 14, h: 6 },
  { id: 'l3', y: 20, h: 5 },
] as const;
export type FloorId = (typeof FLOORS)[number]['id'];
/** Where something hangs, and which way it looks: x, the turn in degrees, z. */
export type Spot3 = [x: number, turn: number, z: number];
export const floorOf = (id: FloorId) => FLOORS.find((f) => f.id === id)!;
const ROOF = 25;
export const LIFT = { x: 10.6, z: 0, size: 2.3 } as const;
const SLAB = 0.4;

const WALL: Record<FloorId, string> = { b2: '#5a5048', b1: '#8e5f49', g: '#ece6da', l1: '#dfe5ea', l2: '#3f5a4d', l3: '#f4f1ea' };
const GROUND: Record<FloorId, string> = { b2: '#6e6153', b1: '#8a6142', g: '#cfc6b5', l1: '#b9bfc4', l2: '#7c5a3c', l3: '#b98f62' };
const STONE = '#d9d0bf';
const STEEL = '#3b4147';
const BRASS = '#b48a48';
const SAND = '#bd9c6d';
const ROCK = '#4b433c';
const CEILING = '#f3efe6';
const OAK = '#a9794a';

const museumFinish: Finish = {
  bevel: 0.02,
  plain: 0.12,
  colours: { [WALL.b2]: 'stone', [WALL.b1]: 'plaster', [WALL.g]: 'plaster', [WALL.l1]: 'plaster', [WALL.l2]: 'plaster', [WALL.l3]: 'plaster', [GROUND.b2]: 'stone', [GROUND.b1]: 'wood', [GROUND.g]: 'gloss', [GROUND.l1]: 'gloss', [GROUND.l2]: 'wood', [GROUND.l3]: 'wood', [STONE]: 'stone', [STEEL]: 'metal', [BRASS]: 'metal', [SAND]: 'stone', [ROCK]: 'stone', [CEILING]: 'plaster', [OAK]: 'wood' },
};

/** Four pieces of floor around the opening. */
function ring(m: Massing, y: number, thick: number, shade: string, inset = 0) {
  const [x, z] = [OPEN.x + inset, OPEN.z + inset];
  m.box(W * 2, thick, D - z, 0, y, (D + z) / 2, shade).box(W * 2, thick, D - z, 0, y, -(D + z) / 2, shade);
  m.box(W - x, thick, z * 2, (W + x) / 2, y, 0, shade).box(W - x, thick, z * 2, -(W + x) / 2, y, 0, shade);
}

function shell(m: Massing, glow: Massing, pane: Massing) {
  for (const { id, y, h } of FLOORS) {
    const top = y + h;
    if (id === 'b2') m.box(W * 2, 0.4, D * 2, 0, y - 0.4, 0, GROUND.b2);
    else {
      ring(m, y - 0.06, 0.06, GROUND[id]);
      // The slab's edge is a clean pale band all round the opening
      ring(m, y - SLAB, SLAB - 0.06, CEILING);
      glow.box(OPEN.x * 2, 0.035, 0.03, 0, y - SLAB + 0.04, OPEN.z - 0.02, '#ffe2ad').box(OPEN.x * 2, 0.035, 0.03, 0, y - SLAB + 0.04, -OPEN.z + 0.02, '#ffe2ad');
      for (const s of [-1, 1]) glow.box(0.03, 0.035, OPEN.z * 2, s * (OPEN.x - 0.02), y - SLAB + 0.04, 0, '#ffe2ad');
      railing(m, pane, y);
    }
    // Back and side walls, with a dark line at the foot
    const wall = WALL[id];
    if (id === 'b1') {
      // A gap for the door that nobody is told about
      const [a, b] = [SECRET.x - SECRET.w / 2, SECRET.x + SECRET.w / 2];
      m.box(W + a, h - 0.4, 0.3, (a - W) / 2, y, -D - 0.15, wall).box(W - b, h - 0.4, 0.3, (b + W) / 2, y, -D - 0.15, wall).box(SECRET.w, h - 0.4 - SECRET.h, 0.3, SECRET.x, y + SECRET.h, -D - 0.15, wall);
    } else m.box(W * 2, h - 0.4, 0.3, 0, y, -D - 0.15, wall);
    m.box(0.3, h - 0.4, D * 2, -W - 0.15, y, 0, wall).box(0.3, h - 0.4, D * 2, W + 0.15, y, 0, wall);
    if (id !== 'b1') m.box(W * 2, 0.14, 0.04, 0, y, -D + 0.02, STEEL);
    m.box(0.04, 0.14, D * 2, -W + 0.02, y, 0, STEEL).box(0.04, 0.14, D * 2, W - 0.02, y, 0, STEEL);
    if (y < 0) m.box(W * 2, h - 0.4, 0.3, 0, y, D + 0.15, wall).box(W * 2, 0.14, 0.04, 0, y, D - 0.02, STEEL);
    // Round columns stand back from the opening
    for (const x of [-9.4, 9.4]) for (const z of [-10.5, 10.5]) m.cylinder(0.3, 0.32, h - 0.4, x, y, z, id === 'b2' ? ROCK : id === 'b1' ? '#6f4936' : STONE, 28).cylinder(0.42, 0.42, 0.12, x, y, z, STEEL, 28).cylinder(0.34, 0.44, 0.22, x, top - 0.62, z, id === 'b2' ? ROCK : CEILING, 28);
    // Small lamps in the ceiling
    for (const x of [-20, -14, -5, 5, 14, 20]) for (const z of [-13, 13]) m.cylinder(0.16, 0.16, 0.05, x, top - 0.44, z, STEEL, 14), glow.cylinder(0.11, 0.11, 0.02, x, top - 0.455, z, '#fff0cf', 14);
    // A strip of light along the back wall
    glow.box(W * 2 - 2, 0.05, 0.05, 0, top - 0.5, -D + 0.25, id === 'b2' ? '#d98e4a' : id === 'b1' ? '#ffc98a' : '#fff1d8');
  }
  // The glass roof over the opening
  ring(m, ROOF, 0.4, CEILING);
  for (let i = 0; i <= 8; i++) m.box(0.09, 0.32, OPEN.z * 2, -OPEN.x + i * 2, ROOF + 0.05, 0, '#eef0ef');
  for (let i = 0; i <= 5; i++) m.box(OPEN.x * 2, 0.2, 0.07, 0, ROOF + 0.12, -OPEN.z + i * 2.8, '#eef0ef');
}

/** Glass with a brass rail, all round the opening. The lift takes the place of one piece. */
function railing(m: Massing, pane: Massing, y: number) {
  const [x, z] = [OPEN.x + 0.1, OPEN.z + 0.1];
  for (const s of [-1, 1]) {
    m.rod([-x, y + 1.08, s * z], [x, y + 1.08, s * z], 0.032, BRASS, 0.032, 10).box(x * 2, 0.1, 0.07, 0, y, s * z, STEEL);
    pane.box(x * 2, 0.92, 0.024, 0, y + 0.1, s * z, '#ffffff');
    m.rod([s * x, y + 1.08, -z], [s * x, y + 1.08, z], 0.032, BRASS, 0.032, 10).box(0.07, 0.1, z * 2, s * x, y, 0, STEEL);
    pane.box(0.024, 0.92, z * 2, s * x, y + 0.1, 0, '#ffffff');
  }
  for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) m.box(0.035, 1.06, 0.035, -x + (i * x) / 4, y, s * z, BRASS);
  for (let i = 1; i < 7; i++) for (const s of [-1, 1]) m.box(0.035, 1.06, 0.035, s * x, y, -z + (i * z * 2) / 7, BRASS);
}

/** Joints between the floor tiles, and shallow panels on the pale walls. */
function joints(m: Massing) {
  for (const [id, shade] of [['g', '#a89e8c'], ['l1', '#969da3']] as const) {
    const { y, h } = floorOf(id);
    for (let x = -21; x <= 21; x += 3) {
      if (Math.abs(x) >= OPEN.x) m.box(0.03, 0.006, D * 2, x, y, 0, shade);
      else for (const s of [-1, 1]) m.box(0.03, 0.006, D - OPEN.z, x, y, (s * (D + OPEN.z)) / 2, shade);
    }
    for (let z = -13.5; z <= 13.5; z += 3) {
      if (Math.abs(z) >= OPEN.z) m.box(W * 2, 0.006, 0.03, 0, y, z, shade);
      else for (const s of [-1, 1]) m.box(W - OPEN.x, 0.006, 0.03, (s * (W + OPEN.x)) / 2, y, z, shade);
    }
    for (const x of [-20, 20]) for (const e of [-3.4, 3.4]) m.box(0.05, h - 1.6, 0.05, x + e, y + 0.5, -D + 0.02, shade);
  }
}

/** Soft shade where walls meet floors and ceilings, and pools of light under the lamps. Both are painted once. */
function painted() {
  const paint = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [w, h];
    draw(canvas.getContext('2d')!);
    return new THREE.CanvasTexture(canvas);
  };
  const edge = paint(4, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 256);
    for (const [at, a] of [[0, 0.52], [0.1, 0.2], [0.28, 0], [0.7, 0], [0.88, 0.18], [1, 0.5]] as const) g.addColorStop(at, `rgba(18,13,9,${a})`);
    c.fillStyle = g;
    c.fillRect(0, 0, 4, 256);
  });
  const beam = paint(128, 256, (c) => {
    // An arch of light: brightest near the lamp, and gone before the edges
    const pixels = c.createImageData(128, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 128; x++) {
      const down = y / 255;
      const across = (x - 63.5) / 63.5 / (0.3 + 0.66 * Math.sqrt(down));
      const shine = Math.exp(-3.2 * across * across) * (1 - down) ** 1.5 * Math.min(1, down * 9) * Math.max(0, 1 - Math.abs(x - 63.5) / 63.5) ** 0.4;
      pixels.data.set([255, 238, 208, 150 * shine], (y * 128 + x) * 4);
    }
    c.putImageData(pixels, 0, 0);
  });
  const dark: THREE.BufferGeometry[] = [];
  const light: THREE.BufferGeometry[] = [];
  const sheet = (w: number, h: number, x: number, y: number, z: number, turn: number) => new THREE.PlaneGeometry(w, h).rotateY(turn).translate(x, y + h / 2, z);
  for (const { id, y, h } of FLOORS) {
    const tall = h - 0.4;
    if (id !== 'b2') dark.push(sheet(W * 2, tall, 0, y, -D + 0.05, 0));
    dark.push(sheet(D * 2, tall, -W + 0.05, y, 0, Math.PI / 2), sheet(D * 2, tall, W - 0.05, y, 0, -Math.PI / 2));
    if (y < 0) dark.push(sheet(W * 2, tall, 0, y, D - 0.05, Math.PI));
    const down = Math.min(tall, 5.6);
    if (id !== 'b2') for (const x of [-20, -14, -5, 5, 14, 20]) light.push(sheet(4.4, down, x, y + tall - down, -D + 0.07, 0));
    for (const z of [-9, 0, 9]) light.push(sheet(4.4, down, -W + 0.07, y + tall - down, z, Math.PI / 2), sheet(4.4, down, W - 0.07, y + tall - down, z, -Math.PI / 2));
  }
  dark.push(roomShade(FLOORS));
  const group = new THREE.Group();
  const flat = { transparent: true, depthWrite: false } as const;
  group.add(new THREE.Mesh(mergeGeometries(dark), new THREE.MeshBasicMaterial({ map: edge, ...flat })), new THREE.Mesh(mergeGeometries(light), new THREE.MeshBasicMaterial({ map: beam, blending: THREE.AdditiveBlending, ...flat })));
  group.children.forEach((o, i) => (o.renderOrder = i - 2));
  return group;
}

/** The name of each floor, on the beam at the back, where it can be read from everywhere round the opening. */
const NAMES: Record<FloorId, [words: string, colour: string]> = {
  b2: ['Deep time', '#f2d2a0'],
  b1: ['First machines', '#f6dfc4'],
  g: ['The electric age', '#3b4147'],
  l1: ['Flight and space', '#3b4147'],
  l2: ['Great art', '#ecdcb0'],
  l3: ['Made in Sri Lanka', '#3b4147'],
};
function names() {
  const group = new THREE.Group();
  for (const { id, y, h } of FLOORS) {
    const [words, colour] = NAMES[id];
    const canvas = document.createElement('canvas');
    const c = canvas.getContext('2d')!;
    const font = "600 150px 'Hanken Grotesk Variable', system-ui, sans-serif";
    c.font = font;
    [canvas.width, canvas.height] = [Math.ceil(c.measureText(words).width) + 30, 210];
    Object.assign(c, { font, fillStyle: colour, textBaseline: 'middle' });
    c.fillText(words, 15, 108);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const high = Math.max(1.05, h * 0.21) * 1.02;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry((high * canvas.width) / canvas.height, high), new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.8 }));
    plate.position.set(0, y + h - 0.4 - Math.max(1.05, h * 0.21) / 2, EDGE.back + 0.15);
    group.add(plate);
  }
  return group;
}

function shaft(m: Massing, pane: Massing) {
  const { x, z, size } = LIFT;
  const r = size / 2 + 0.14;
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(0.1, ROOF + 14, 0.1, x + a * r, -14, z + b * r, STEEL);
  for (const { y, h } of FLOORS) {
    for (const level of [y + h - 0.45, y + 2.5]) for (const s of [-1, 1]) m.box(r * 2, 0.07, 0.07, x, level, z + s * r, STEEL).box(0.07, 0.07, r * 2, x + s * r, level, z, STEEL);
    m.box(r * 2, 0.05, 0.3, x, y, z + r, BRASS);
  }
  // Glass on three sides. The front is open at each floor
  pane.box(0.02, ROOF + 14, r * 2, x - r, -14, z, '#ffffff').box(0.02, ROOF + 14, r * 2, x + r, -14, z, '#ffffff').box(r * 2, ROOF + 14, 0.02, x, -14, z - r, '#ffffff');
}

/** The front: tall glass between slim posts, on the ground floor and above. */
function front(m: Massing, pane: Massing) {
  for (const { id, y, h } of FLOORS) {
    if (y < 0) continue;
    if (id === 'g') {
      pane.box(W - 1.6, h - 0.4, 0.04, -(W + 1.6) / 2, y, D, '#ffffff').box(W - 1.6, h - 0.4, 0.04, (W + 1.6) / 2, y, D, '#ffffff').box(3.2, h - 3.4, 0.04, 0, y + 3, D, '#ffffff');
      m.box(3.4, 0.14, 0.3, 0, 2.9, D, STEEL);
    } else pane.box(W * 2, h - 0.4, 0.04, 0, y, D, '#ffffff');
    for (let i = 0; i <= 15; i++) {
      const x = -W + (i * W * 2) / 15;
      if (id !== 'g' || Math.abs(x) > 1.7) m.box(0.12, h - 0.4, 0.26, x, y, D, STEEL);
    }
    for (const s of [-1, 1]) m.box(0.14, id === 'g' ? h - 0.4 : 0, 0.3, s * 1.66, y, D, STEEL);
    m.box(W * 2, 0.4, 0.5, 0, y + h - 0.4, D, CEILING);
  }
}

/** What can be seen outside through the doors: steps, paving, a hedge and some trees. */
function street(m: Massing) {
  m.box(70, 0.1, 40, 0, -0.2, 36, '#a8b48b').box(16, 0.12, 26, 0, -0.16, 29, '#cdc4b3');
  for (let i = 0; i < 3; i++) m.box(12 + i * 1.4, 0.05, 1.1 + i * 0.9, 0, -0.05 - i * 0.05, D + 0.9 + i * 0.4, STONE);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const [x, z] = [s * (11 + i * 5.4), 24 + (i % 2) * 6];
    m.tube([[x, -0.1, z], [x + 0.1, 1.6, z], [x, 3, z]], 0.16, '#6f543c', 8).bush(1.7, x, 4, z, i % 2 ? '#5f8a4a' : '#739c55', 120, undefined, 0.9, 1);
  }
}

function lobby(m: Massing, glow: Massing) {
  // The desk by the door, with a lamp and a bell
  m.at(-13.4, 0, 12.2, 24, (s) => {
    s.of('wood').box(4.4, 1.02, 0.12, 0, 0, 0.5, OAK).of('gloss').box(4.7, 0.07, 0.95, 0, 1.02, 0.1, '#f7f3ea').of();
    for (let i = 0; i < 22; i++) s.of('wood').box(0.08, 1, 0.05, -2.1 + i * 0.2, 0, 0.58, '#8f6238').of();
    s.cylinder(0.12, 0.14, 0.03, 1.6, 1.09, 0.1, BRASS, 18).rod([1.6, 1.1, 0.1], [1.6, 1.5, 0.1], 0.014, BRASS).turned([[0.05, 0.16], [0.17, 0]], 1.6, 1.46, 0.1, '#2f6b55');
    s.turned([[0.07, 0], [0.065, 0.035], [0.02, 0.06]], 0.9, 1.1, 0.3, BRASS);
    for (let i = 0; i < 4; i++) s.box(0.24, 0.02, 0.32, -1.4 + i * 0.012, 1.09 + i * 0.02, 0.15, ['#b8443a', '#e9e1cf', '#2f5f7a', '#e9e1cf'][i]!);
  });
  // Benches, and a guard's chair with a cup of tea
  for (const [x, z] of [[-4.2, 11.7], [4.2, 11.7]] as const) m.of('fabric').soft(2.3, 0.2, 0.66, x, 0.3, z, '#7d8f80').of('metal').box(2.1, 0.3, 0.05, x, 0, z, STEEL).of();
  m.at(22.8, 0, -8.2, -40, (s) => s.of('wood').box(0.5, 0.05, 0.48, 0, 0.45, 0, OAK).box(0.5, 0.5, 0.05, 0, 0.55, -0.22, OAK).rod([-0.22, 0, -0.22], [-0.22, 0.5, -0.22], 0.02, OAK).rod([0.22, 0, -0.22], [0.22, 0.5, -0.22], 0.02, OAK).rod([-0.22, 0, 0.2], [-0.22, 0.46, 0.2], 0.02, OAK).rod([0.22, 0, 0.2], [0.22, 0.46, 0.2], 0.02, OAK).of('gloss').turned([[0.02, 0], [0.036, 0.01], [0.045, 0.07]], 0.05, 0.5, 0.05, '#ffffff').of());
  // The stand by the door that changes every month
  m.cylinder(0.85, 0.95, 0.5, 12.2, 0, 12.4, STONE, 36).cylinder(0.8, 0.8, 0.05, 12.2, 0.5, 12.4, STEEL, 36);
  glow.cylinder(0.82, 0.82, 0.02, 12.2, 0.49, 12.4, '#ffe2ad', 36);
}

/** Sand under the T. rex, rocks round it, and a rough wall behind. */
function deepTime(m: Massing, glow: Massing) {
  const y = -14;
  m.box(14.6, 0.26, 6.4, -0.3, y, 0, ROCK).box(14.2, 0.05, 6, -0.3, y + 0.25, 0, SAND);
  glow.box(14.7, 0.03, 0.03, -0.3, y + 0.03, 3.22, '#ffb765').box(14.7, 0.03, 0.03, -0.3, y + 0.03, -3.22, '#ffb765');
  for (let i = 0; i < 26; i++) {
    const g = new THREE.IcosahedronGeometry(0.1 + m.random() * 0.24, 1).scale(1.4, 0.7, 1);
    m.mesh(g.rotateY(i), -7 + m.random() * 13.4, y + 0.32, (i % 2 ? 1 : -1) * (2 + m.random() * 0.8), i % 3 ? '#8d7352' : ROCK);
  }
  // Ferns, as there were in its time
  for (const [x, z] of [[-6.6, 2.1], [5.9, -2.2], [-5.4, -2.3], [6, 2.2]] as const) m.of('leaf').fronds(9, 0.95, 0.13, x, y + 0.3, z, '#566a42', 0.9).of();
}

/** Layers of rock along the back wall: the deeper, the older. */
function rockWall(m: Massing) {
  const y = -14;
  const layers = ['#3e3831', '#584a3c', '#7a6247', '#5f5044', '#8b7050', '#645548'];
  layers.forEach((shade, i) => {
    const rings = Array.from({ length: 25 }, (_, k) => {
      const x = -W + 0.2 + (k * (W * 2 - 0.4)) / 24;
      const wave = (n: number) => y + n * 1.42 + 0.3 * Math.sin(x * 0.22 + n * 1.3) * (n % 6 ? 1 : 0);
      const out = 0.3 + 0.24 * Math.sin(x * 0.7 + i * 2) + (i % 2) * 0.24;
      return [[x, wave(i), -D], [x, wave(i + 1), -D], [x, wave(i + 1), -D + out], [x, wave(i), -D + out]] as [number, number, number][];
    });
    m.loft(rings.map((r) => r.reverse()), shade);
  });
}

function flightHall(m: Massing, glow: Massing) {
  // Small lights in the ceiling, like stars
  for (let i = 0; i < 90; i++) {
    const [x, z] = [(m.random() - 0.5) * 46, (m.random() - 0.5) * 30];
    if (Math.abs(x) > 8.6 || Math.abs(z) > 7.6) glow.box(0.04, 0.02, 0.04, x, 13.58, z, '#ffffff');
  }
}

/** Sahan's own floor: frames with a light above each, and a bench. */
function gallery(m: Massing, glow: Massing) {
  const y = 20;
  const frame = (w: number, h: number, z: number) => {
    const x = W - 0.13;
    for (const s of [-1, 1]) m.of('wood').box(0.09, h + 0.16, 0.08, x, y + 1.78 - h / 2 - 0.08, z + s * (w / 2 + 0.04), OAK).box(0.09, 0.08, w, x, y + 1.78 + s * (h / 2 + 0.04) - 0.04, z, OAK).of();
    // A slim brass lamp reaches over the frame
    const top = y + 1.78 + h / 2;
    m.rod([W, top + 0.24, z], [W - 0.34, top + 0.3, z], 0.012, BRASS).box(0.05, 0.04, w * 0.5, W - 0.34, top + 0.27, z, BRASS);
    glow.box(0.03, 0.012, w * 0.48, W - 0.34, top + 0.262, z, '#fff1d2');
  };
  for (const e of EVENTS) frame(e.w, e.h, e.z);
  m.at(0, y, 0, 0, (s) => {
    bench(s, 17.6, -0.2, 90, '#b9863c', 2.6);
    ropes(s, [[22.6, -5.6], [22.6, -1.9], [22.6, 1.9], [22.6, 5.6]]);
  });
}

/** Someone 1.7 m tall, to compare with. */
function person(m: Massing) {
  const [skin, shirt, jeans, shoe] = ['#a06d4b', '#c4553d', '#394a63', '#26282b'];
  for (const s of [-1, 1]) {
    m.of('fabric').rod([s * 0.085, 0.09, 0], [s * 0.095, 0.86, 0], 0.062, jeans, 0.088, 14).of('gloss').soft(0.1, 0.09, 0.26, s * 0.09, 0, 0.045, shoe);
    m.of('fabric').tube([[s * 0.19, 1.37, 0], [s * 0.25, 1.2, -0.01], [s * 0.265, 1.05, 0.02]], 0.05, shirt, 8).of().tube([[s * 0.265, 1.06, 0.02], [s * 0.27, 0.92, 0.05], [s * 0.262, 0.82, 0.09]], 0.034, skin, 8).ball(0.045, s * 0.26, 0.79, 0.1, skin);
  }
  const body = [[0.84, 0.165, 0.11], [0.96, 0.155, 0.105], [1.1, 0.165, 0.108], [1.26, 0.195, 0.118], [1.38, 0.19, 0.1], [1.43, 0.11, 0.075], [1.45, 0.06, 0.06]].map(([y, a, b]) => Array.from({ length: 18 }, (_, i) => [Math.cos((i / 18) * Math.PI * 2) * a!, y!, Math.sin((i / 18) * Math.PI * 2) * -b!] as const));
  m.of('fabric').loft(body.reverse(), shirt).of().cylinder(0.05, 0.055, 0.12, 0, 1.42, 0, skin, 14);
  m.mesh(new THREE.SphereGeometry(0.1, 24, 18).scale(0.86, 1.16, 1), 0, 1.585, 0.01, skin).mesh(new THREE.SphereGeometry(0.106, 24, 14, 0, Math.PI * 2, 0, 1.62).scale(0.9, 1.1, 1.04).rotateX(-0.42), 0, 1.6, -0.006, '#1c1512');
  m.of('fabric').soft(0.27, 0.36, 0.14, 0, 1.02, -0.17, '#3f6a5c').of();
}

export interface Hall {
  scene: THREE.Scene;
  rex: Rex;
  flyer: Flyer;
  person: THREE.Group;
  cabin: THREE.Group;
  doors: [THREE.Object3D, THREE.Object3D];
  /** Moves the lamps to the floor someone is on. */
  lamps(floor: FloorId, blend: number): void;
  /** 0 is bright daylight through the roof, 1 is night. */
  dark(night: number): void;
  dust: THREE.Points;
  made: Made[];
  /** Where the pointer is on the screen, from -1 to 1. */
  pointer: Pointer;
  /** The other visitors. */
  crowd: People;
  /** Puts the visitor's lamp on an exhibit. */
  light(id: string): void;
  /** The bookcase: 0 is shut and 1 is wide open. */
  open(part: number): void;
  /** Writes a name on the certificate in the workshop. */
  sign(name: string): void;
  /** Turns the lamps out. What is left is the torch in the visitor's hand. */
  night: { on: boolean; torch: THREE.SpotLight };
  /** Leaves out what stands on floors that can't be seen well from this height. */
  near(y: number): FloorId[];
  /** Lowers the lamps for a moment, as when a bulb is shown. */
  hush: number;
  dispose(): void;
}

const LAMPS: Record<FloorId, { colour: number; power: number; spots: [number, number, number][] }> = {
  b2: { colour: 0xffc48a, power: 46, spots: [[-14, -7.4, 8], [14, -7.4, 8], [-13, -7.6, -12.4], [11, -7.6, -12.4]] },
  b1: { colour: 0xffc78c, power: 36, spots: [[-15, -1.2, 9], [15, -1.2, 9], [-15, -1.2, -9], [15, -1.2, -9]] },
  g: { colour: 0xffecd0, power: 38, spots: [[-15, 4.8, 9], [15, 4.8, 9], [-13, 4.8, -11], [13, 4.8, -11]] },
  l1: { colour: 0xf3f4ff, power: 62, spots: [[-6, 12.6, 9.5], [6, 12.6, 9.5], [-15, 12.6, -9], [15, 12.6, -9]] },
  l2: { colour: 0xffe7c4, power: 36, spots: [[-15, 18.6, 9], [15, 18.6, 9], [-15, 18.6, -9], [15, 18.6, -9]] },
  l3: { colour: 0xffffff, power: 36, spots: [[-15, 23.8, 9], [15, 23.8, 9], [-15, 23.8, -9], [15, 23.8, -9]] },
};

/** Builds the whole inside. `rest` gives the page a moment between the larger parts. */
/** `rest` lets the page breathe between the parts, and `part` tells how much is done, from 0 to 1. */
export async function buildHall(renderer: THREE.WebGLRenderer, rest: () => Promise<void>, part: (n: number) => void): Promise<Hall> {
  const scene = new THREE.Scene();
  const maker = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const mirror = maker.fromScene(room, 0.04);
  maker.dispose();
  scene.environment = mirror.texture;
  const day = new THREE.Color(0xcfe3ee);
  const night = new THREE.Color(0x0d1522);
  const sky = (scene.background = day.clone());

  const stuff = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }));
  const bones = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }));
  const cloth = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }));
  const shine = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const glass = new THREE.MeshStandardMaterial({ color: 0xdfeef0, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 1.6 });
  await rest();

  const add = (build: (m: Massing, glow: Massing, pane: Massing) => void, shadows = true) => {
    const [m, glow, pane] = [new Massing(museumFinish), new Massing(), new Massing()];
    build(m, glow, pane);
    const group = new THREE.Group();
    const parts = m.build(stuff, stuff);
    group.add(parts);
    for (const [extra, material] of [[glow, shine], [pane, glass]] as const) {
      const made = extra.build(material, material);
      made.traverse((o) => {
        o.castShadow = o.receiveShadow = false;
        if (material === glass) o.renderOrder = 2;
      });
      group.add(made);
    }
    if (!shadows) parts.traverse((o) => (o.castShadow = false));
    scene.add(group);
    return group;
  };
  add((m, glow, pane) => {
    shell(m, glow, pane);
    joints(m);
    shaft(m, pane);
    front(m, pane);
  });
  add((m, glow) => rooms(m, glow, FLOORS));
  await rest();
  /** What stands on each floor. Floors that are far above or below are left out of the picture. */
  const on = new Map<FloorId, THREE.Object3D[]>(FLOORS.map((f) => [f.id, []]));
  const keep = (id: FloorId, o: THREE.Object3D) => void on.get(id)!.push(o);
  for (const { id, y, h } of FLOORS) {
    const { west, east, back } = PLANS[id];
    const posts: Spot3[] = [
      ...west.map((z): Spot3 => [EDGE.west + 0.24, 90, z]), ...east.map((z): Spot3 => [EDGE.east - 0.24, -90, z]),
      ...back.filter((x) => x > EDGE.west && x < EDGE.east).map((x): Spot3 => [x, 0, EDGE.back + 0.24]),
    ];
    const loose = add(dress(id, h, posts), false);
    loose.position.y = y;
    keep(id, loose);
    await rest();
  }
  for (const [id, group] of await murals(rest)) {
    scene.add(group);
    keep(id, group);
  }
  add(lobby);
  add(deepTime);
  // No daylight gets this far, so it needs no shadows
  add(rockWall).traverse((o) => (o.castShadow = o.receiveShadow = false));
  add(flightHall);
  add(gallery);
  scene.add(await eventPictures());
  add((m) => street(m), false);
  const pools = painted();
  scene.add(pools, names());
  await rest();

  const rex = buildRex(bones);
  rex.group.position.set(0.45, -13.7, 0);
  scene.add(rex.group);
  await rest();
  const flyer = buildFlyer(cloth);
  flyer.group.position.set(0, 8.4, -0.2);
  scene.add(flyer.group);
  // Four steel wires carry it from the roof
  const lines: number[] = [];
  for (const x of [-3.9, 3.9]) for (const z of [0.95, -0.44]) lines.push(x, 10.75, z - 0.2, x * 0.96, ROOF, z - 0.2);
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(lines, 3)), new THREE.LineBasicMaterial({ color: 0x59636b, transparent: true, opacity: 0.75 })));
  await rest();

  const pointer: Pointer = { x: 0, y: 0 };
  const made: Made[] = [];
  for (const piece of PIECES) {
    const { kit, finish } = kitFor(museumFinish, stuff, shine, glass, pointer, rest);
    const move = (await piece.build(kit)) ?? null;
    const group = finish();
    group.position.set(piece.at[0], floorOf(piece.floor).y, piece.at[1]);
    group.rotation.y = THREE.MathUtils.degToRad(piece.at[2]);
    scene.add(group);
    keep(piece.floor, group);
    move?.(0, 0, 0, 0);
    made.push({ piece, group, move });
    part(made.length / PIECES.length);
    await rest();
  }

  // The hidden workshop, with a second skull that is only half done
  const back = kitFor(museumFinish, stuff, shine, glass, pointer, rest);
  const copy = rex.head.clone(true);
  const shop = workshop(back.kit as Kit, copy);
  const room2 = back.finish();
  room2.position.set(SECRET.x, SECRET.y, BACK);
  room2.visible = false;
  room2.traverse((o) => (o.castShadow = o.receiveShadow = false));
  scene.add(room2);
  const shelf = add((m) => bookcase(m));
  shelf.position.set(SECRET.x - SECRET.w / 2, SECRET.y, BACK);

  const someone = new Massing(museumFinish);
  person(someone);
  const figure = someone.build(stuff, stuff);
  figure.visible = false;
  // A soft shadow under the shoes
  const soft = document.createElement('canvas');
  soft.width = soft.height = 64;
  const ink = soft.getContext('2d')!;
  const fade = ink.createRadialGradient(32, 32, 2, 32, 32, 31);
  fade.addColorStop(0, 'rgba(16,11,7,.75)');
  fade.addColorStop(1, 'rgba(16,11,7,0)');
  ink.fillStyle = fade;
  ink.fillRect(0, 0, 64, 64);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(soft), transparent: true, depthWrite: false }));
  under.position.y = 0.012;
  under.name = 'under';
  figure.add(under);
  scene.add(figure);

  const crowd = visitors(museumFinish, stuff, shine, PIECES, under);
  scene.add(crowd.group);
  await rest();

  const cabin = add((m, glow, pane) => {
    const s = LIFT.size;
    m.box(s, 0.1, s, 0, -0.1, 0, OAK).box(s, 0.12, s, 0, 2.6, 0, STEEL);
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.box(0.06, 2.7, 0.06, (a * (s - 0.06)) / 2, 0, (b * (s - 0.06)) / 2, BRASS);
    m.rod([-s / 2 + 0.06, 1, -s / 2 + 0.05], [-s / 2 + 0.06, 1, s / 2 - 0.05], 0.022, BRASS).rod([-s / 2 + 0.05, 1, -s / 2 + 0.06], [s / 2 - 0.05, 1, -s / 2 + 0.06], 0.022, BRASS);
    glow.box(s - 0.5, 0.02, 0.05, 0, 2.58, -0.7, '#fff0cf').box(s - 0.5, 0.02, 0.05, 0, 2.58, 0.7, '#fff0cf');
    pane.box(0.015, 2.5, s, -s / 2, 0, 0, '#ffffff');
  }, false);
  cabin.position.set(LIFT.x, 0, LIFT.z);

  const doors = [-1, 1].map((s) => {
    const leaf = add((m, _, pane) => {
      m.box(1.58, 0.1, 0.08, 0, 0, 0, STEEL).box(1.58, 0.08, 0.08, 0, 2.8, 0, STEEL).box(0.07, 2.88, 0.08, -0.76, 0, 0, STEEL).box(0.07, 2.88, 0.08, 0.76, 0, 0, STEEL).rod([-s * 0.62, 0.85, 0.08], [-s * 0.62, 1.75, 0.08], 0.02, BRASS);
      pane.box(1.5, 2.7, 0.03, 0, 0.1, 0, '#ffffff');
    }, false);
    leaf.position.set(s * 0.8, 0, D + 0.12);
    return leaf;
  }) as unknown as [THREE.Object3D, THREE.Object3D];

  /* ---------- light ---------- */
  const fill = new THREE.HemisphereLight(0xfff8ec, 0x6b5c4c, 0.5);
  // Daylight falls straight down the opening and fades with depth, because each floor holds some of it back
  const sun = new THREE.DirectionalLight(0xfff3dc, 4.6);
  sun.position.set(3.4, 46, 8);
  sun.target.position.set(0, -8, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(LIGHT ? 2048 : 4096);
  Object.assign(sun.shadow.camera, { left: -29, right: 29, top: 26, bottom: -26, near: 8, far: 76 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(fill, sun, sun.target);
  const lamps = LAMPS.g.spots.map(() => new THREE.PointLight(0xffffff, 0, 30, 1.7));
  scene.add(...lamps);
  const spot = new THREE.SpotLight(0xfff0dc, 0, 30, 0.62, 0.8, 1.4);
  spot.position.set(9.5, -6, 9.5);
  spot.target.position.set(1, -11.2, 0);
  scene.add(spot, spot.target);
  // One lamp follows the visitor to whatever they look at
  const accent = new THREE.SpotLight(0xfff3df, 0, 14, 0.5, 0.9, 1.2);
  scene.add(accent, accent.target);
  let shown: Made | undefined;
  const torch = new THREE.SpotLight(0xfff1d6, 0, 34, 0.34, 0.55, 1.1);
  scene.add(torch, torch.target);
  const visit = { on: false, torch };
  let hush = 0;
  let dim = 0;
  let at: FloorId = 'g';
  const colour = new THREE.Color();
  const set = (floor: FloorId, blend: number) => {
    at = floor;
    const low = (visit.on ? 0.035 : 1) * (1 - 0.86 * hush);
    const { colour: c, power, spots } = LAMPS[floor];
    lamps.forEach((l, i) => {
      l.position.set(...spots[i]!);
      l.color.copy(colour.set(c));
      l.intensity = power * blend * (1 - 0.35 * dim) * low;
    });
    if (floor === 'l3') {
      spot.position.set(15.5, 24.3, -1);
      spot.target.position.set(24, 21.4, -1);
    } else {
      spot.position.set(9.5, -6, 9.5);
      spot.target.position.set(1, -11.2, 0);
    }
    spot.angle = floor === 'l3' ? 0.95 : 0.62;
    spot.intensity = (floor === 'b2' ? 620 * blend : floor === 'l3' ? 42 * blend : 160) * low;
    fill.intensity = THREE.MathUtils.lerp(0.5, 0.16, dim) * (visit.on ? 0.2 : 1 - 0.7 * hush);
    sun.intensity = visit.on ? 0.28 : THREE.MathUtils.lerp(4.6, 0.5, dim) * (1 - 0.8 * hush);
    scene.environmentIntensity = THREE.MathUtils.lerp(0.34, 0.12, dim) * (visit.on ? 0.22 : 1 - 0.75 * hush);
    for (const o of pools.children) if (((o as THREE.Mesh).material as THREE.MeshBasicMaterial).blending === THREE.AdditiveBlending) ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = low;
    shine.color.setScalar(visit.on ? 0.14 : 1 - 0.8 * hush);
    beam.value.w = visit.on ? 1 : 0;
    torch.intensity = visit.on ? 420 : 0;
    accent.intensity = shown && shown.piece.floor === floor ? 19 * blend * low * (1 + 1.4 * dim) : 0;
  };

  // Dust in the light
  const many = LIGHT ? 220 : 480;
  const spots = new Float32Array(many * 3);
  for (let i = 0; i < many; i++) spots.set([(Math.random() - 0.5) * OPEN.x * 2, -13 + Math.random() * 36, (Math.random() - 0.5) * OPEN.z * 2], i * 3);
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(spots, 3)), new THREE.PointsMaterial({ color: 0xfff1d0, size: 0.03, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(dust);

  // The city's own list of small parts must not hold these, as they are measured from another camera
  letGo(scene);
  set('g', 1);
  return {
    scene, rex, flyer, person: figure, cabin, doors, dust, made, pointer, crowd, night: visit,
    near(y) {
      const seen = FLOORS.filter((f) => y > f.y - 7.5 && y < f.y + f.h + 6.5).map((f) => f.id);
      for (const [id, all] of on) for (const o of all) o.visible = seen.includes(id);
      return seen;
    },
    get hush() { return hush; },
    set hush(n) { hush = n; set(at, 1); },
    light(id) {
      shown = made.find((m) => m.piece.id === id && (m.piece.floor !== 'l2' || m.piece.size[2] > 1));
      if (shown) {
        const { at: [x, z, turn], floor, view, size } = shown.piece;
        const { y } = floorOf(floor);
        const a = THREE.MathUtils.degToRad(turn) - 0.45;
        const off = Math.min(3.4, view.far);
        accent.position.set(x + Math.sin(a) * off, y + 3.9, z + Math.cos(a) * off);
        accent.target.position.set(x, y + view.look, z);
        accent.angle = Math.min(0.75, 0.3 + size[0] * 0.09);
        accent.target.updateMatrixWorld();
      }
      set(at, 1);
    },
    open(part) {
      room2.visible = part > 0;
      shelf.rotation.y = -1.75 * part;
    },
    sign: shop.sign,
    lamps: set,
    dark(n) {
      dim = n;
      sky.copy(day).lerp(night, n);
      sun.color.set(n > 0.5 ? 0xa9c4ff : 0xfff3dc);
      set(at, 1);
    },
    dispose() {
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        for (const mat of [mesh.material].flat()) (mat as THREE.Material | undefined)?.dispose();
      });
      sun.shadow.map?.dispose();
      room.dispose();
      mirror.dispose();
    },
  };
}
