import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { surroundings } from './car';
import { COAST, curve } from './ground';
import { LIGHT, Massing, type Point } from './massing';
import { underLamps } from './night';
import { beams, driver, LANE, movable, shadeUnder, type Road } from './road';
import { STOPS } from './stops';

/*
 * The electric metro bus: a low floor, two wide doors, a dark roof with its batteries, and signs that say where it goes.
 * Drawn in metres with its nose towards +z. The doors are on the left, where people wait.
 */
const SIZE = 0.62;
const [WHITE, GREEN, LIME, BLACK, DARK, STEEL, FLOOR] = ['#eef1ee', '#0e5f54', '#a9d04a', '#0f1214', '#22282b', '#aeb5b9', '#5a6166'];
const [HALF, NOSE, TAIL] = [1.22, 4.45, -4.45];
const [FRONT, REAR] = [2.05, -2.55];
const [WHEEL, ARCH] = [0.46, 0.56];
const [SKIRT, SILL, HEAD, TOP] = [0.24, 1.12, 2.42, 2.86];
/** The two doors: where each begins and ends. */
const DOORS = [[2.85, 4.0], [-0.95, 0.45]] as const;

type Outline = [z: number, y: number][];
/** A strip along the side between two heights, cut out round the wheels. It comes in pieces where a wheel opening is higher than the strip. */
function flank(from: number, to: number, low: number, high: number): Outline[] {
  const pieces: Outline[] = [];
  let line: Outline = [[from, high], [from, low]];
  for (const axle of [REAR, FRONT]) {
    if (axle - ARCH < from || axle + ARCH > to) continue;
    // The opening on one side of the wheel, from the bottom of the strip to its top
    const up = Math.min(high, WHEEL + ARCH);
    const arc = Array.from({ length: 9 }, (_, i) => {
      const y = WHEEL + ARCH * Math.sin(THREE.MathUtils.lerp(Math.asin((low - WHEEL) / ARCH), Math.asin((up - WHEEL) / ARCH), i / 8));
      return [Math.sqrt(Math.max(0, ARCH * ARCH - (y - WHEEL) ** 2)), y] as const;
    });
    for (const [z, y] of arc) line.push([axle - z, y]);
    if (high < WHEEL + ARCH) {
      pieces.push(line);
      line = [];
    }
    for (const [z, y] of [...arc].reverse()) line.push([axle + z, y]);
  }
  line.push([to, low], [to, high]);
  return [...pieces, line];
}

function shell(m: Massing) {
  // The floor, the lid with its batteries, and the wells of the wheels
  m.box(2.3, 0.1, 8.7, 0, 0.3, 0, FLOOR).soft(2.44, 0.42, 8.9, 0, HEAD, 0, WHITE, 0.42);
  m.soft(1.9, 0.2, 3.3, 0, TOP - 0.03, -1.6, DARK, 0.4).soft(1.7, 0.22, 1.5, 0, TOP - 0.03, 2.3, WHITE, 0.4);
  for (let i = 0; i < 7; i++) m.box(1.7, 0.02, 0.05, 0, TOP + 0.165, -2.9 + i * 0.42, STEEL);
  for (const x of [-0.42, 0.42]) m.cylinder(0.24, 0.24, 0.02, x, TOP + 0.185, 2.3, DARK, 16);
  for (const z of [FRONT, REAR]) for (const s of [-1, 1]) m.box(0.44, 0.75, 1.16, s * 0.95, 0.3, z, DARK);

  for (const s of [-1, 1]) {
    const parts: [number, number][] = s > 0 ? [[TAIL + 0.1, DOORS[1][0]], [DOORS[1][1], DOORS[0][0]], [DOORS[0][1], NOSE - 0.16]] : [[TAIL + 0.1, NOSE - 0.16]];
    for (const [from, to] of parts) {
      // The green skirt, with a line of lime on it
      const strips = [[SKIRT, SILL, 0.05, -0.025, WHITE], [SKIRT, 0.62, 0.016, 0.006, GREEN], [0.62, 0.68, 0.016, 0.007, LIME]] as const;
      for (const [low, high, thick, out, colour] of strips) for (const piece of flank(from, to, low, high)) m.board(piece, thick, s * (HALF + out), colour);
    }
    // The green sweeps up at the back
    m.board([[TAIL + 0.1, 0.66], [-3.25, 0.66], [-3.5, SILL], [-4.02, HEAD + 0.05], [TAIL + 0.1, HEAD + 0.05]], 0.016, s * (HALF + 0.012), GREEN);
    m.board([[-3.25, 0.66], [-3.12, 0.66], [-3.9, HEAD + 0.05], [-4.02, HEAD + 0.05]], 0.016, s * (HALF + 0.014), LIME);
    // Slim pillars between the windows
    for (const z of [-4.1, -2.95, -1.95, -0.98, 0.48, 1.65, 2.82, 4.03]) m.box(0.05, HEAD - SILL + 0.1, 0.07, s * (HALF - 0.03), SILL, z, BLACK);
    m.box(0.05, 0.05, 8.6, s * (HALF - 0.02), SILL - 0.02, 0, BLACK);
    // Large mirrors on arms that hang from the roof
    m.tube([[s * 1.0, 2.62, 4.4], [s * 1.2, 2.66, 4.72], [s * 1.34, 2.4, 4.78]], 0.022, BLACK, 8).soft(0.2, 0.42, 0.1, s * 1.36, 1.98, 4.76, BLACK, 0.4);
    // Orange lamps along the side
    for (const z of [-3.6, -1.4, 1.2]) m.box(0.012, 0.035, 0.09, s * (HALF + 0.02), 0.78, z, '#e08a1e');
  }
  // The front: one tall window over a rounded face, and a bumper
  m.soft(2.4, 0.95, 0.34, 0, SKIRT, NOSE - 0.12, WHITE, 0.4).soft(2.42, 0.2, 0.36, 0, 0.2, NOSE - 0.1, DARK, 0.3).box(1.5, 0.05, 0.03, 0, 0.98, NOSE + 0.05, LIME);
  m.soft(2.36, 0.46, 0.3, 0, HEAD - 0.04, NOSE - 0.14, BLACK, 0.4);
  for (const s of [-1, 1]) m.rod([s * 1.14, 1.1, NOSE - 0.02], [s * 1.12, HEAD + 0.05, NOSE - 0.12], 0.055, BLACK, 0.05, 6).soft(0.4, 0.2, 0.08, s * 0.92, 0.56, NOSE + 0.03, BLACK, 0.45);
  m.rod([-0.5, 1.16, NOSE + 0.06], [0.35, 1.22, NOSE + 0.045], 0.014, BLACK).rod([0.1, 1.16, NOSE + 0.06], [0.95, 1.22, NOSE + 0.045], 0.014, BLACK);
  // The back: a panel with slats for the motor, a window and a bumper
  m.box(2.36, 1.02, 0.1, 0, SKIRT, TAIL + 0.08, GREEN).box(2.36, HEAD - SILL, 0.06, 0, SILL, TAIL + 0.1, GREEN).box(1.7, 0.72, 0.02, 0, 1.6, TAIL + 0.062, BLACK).soft(2.42, 0.2, 0.2, 0, 0.2, TAIL + 0.08, DARK, 0.3);
  for (let i = 0; i < 5; i++) m.box(1.3, 0.03, 0.02, 0, 0.6 + i * 0.1, TAIL + 0.02, DARK);

  // Inside: seats, yellow poles, the driver's place on the right, and a few people
  const seat = (x: number, z: number, colour: string) => m.soft(0.44, 0.1, 0.42, x, 0.78, z, colour, 0.4).soft(0.44, 0.6, 0.09, x, 0.84, z - 0.2, colour, 0.4).box(0.08, 0.4, 0.3, x, 0.4, z, DARK);
  const rows = [-3.6, -2.75, -1.9, -1.15, 0.9, 1.7, 2.45];
  rows.forEach((z, i) => {
    seat(-0.9, z, '#1c7a6c');
    if (i < 5) seat(-0.42, z, '#1c7a6c');
    if (z < -1 || (z > 0.8 && z < 2.3)) seat(0.9, z, i === 4 ? LIME : '#1c7a6c');
  });
  const rider = (x: number, z: number, top: string, skin: string) => m.soft(0.36, 0.5, 0.24, x, 0.86, z - 0.04, top, 0.45).ball(0.12, x, 1.5, z - 0.02, skin).mesh(new THREE.SphereGeometry(0.128, 10, 6, 0, Math.PI * 2, 0, 1.4), x, 1.515, z - 0.035, '#1d1512');
  rider(-0.9, -1.9, '#d98f2b', '#8a5a3c');
  rider(0.9, -2.75, '#4d7fb5', '#a06a47');
  rider(-0.42, 0.9, '#b8455c', '#6f452d');
  rider(0.9, 1.7, '#e6e1d3', '#8a5a3c');
  for (const [x, z] of [[0.25, 0.6], [0.25, -1.05], [0.25, 2.7], [-0.15, -2.3]] as const) m.rod([x, 0.35, z], [x, HEAD, z], 0.02, '#e6b820', 0.02, 6);
  for (const x of [-0.2, 0.3]) m.rod([x, 2.24, -3.6], [x, 2.24, 2.6], 0.016, '#e6b820', 0.016, 5);
  seat(-0.62, 3.35, DARK);
  rider(-0.62, 3.35, '#f2f2ee', '#8a5a3c');
  m.box(1.9, 0.34, 0.4, -0.12, 0.78, 4.05, DARK).mesh(new THREE.TorusGeometry(0.21, 0.022, 6, 18).rotateX(-0.9), -0.62, 1.2, 3.82, BLACK).box(0.04, 0.75, 1, -0.1, 0.4, 3.3, DARK);
}

/** Tinted windows, which people can look through. */
function panes(m: Massing) {
  const pane = (from: number, to: number, x: number) => m.box(0.02, HEAD - SILL, to - from, x, SILL, (from + to) / 2, BLACK);
  pane(-4.0, NOSE - 0.2, -HALF + 0.03);
  pane(-3.9, DOORS[1][0], HALF - 0.03);
  pane(DOORS[1][1], DOORS[0][0], HALF - 0.03);
  pane(DOORS[0][1], NOSE - 0.2, HALF - 0.03);
  m.tilted(2.24, HEAD - 1.06, 0.03, 0, 1.76, NOSE - 0.01, -0.06, BLACK);
}

/** One leaf of a door: glass in a dark frame with a yellow handle. `z` is its middle. */
function leaf(m: Massing, wide: number, handle: number) {
  const tall = HEAD - 0.36;
  for (const s of [-1, 1]) m.box(0.045, tall, 0.06, 0, 0, s * (wide / 2 - 0.03), BLACK);
  m.box(0.045, 0.08, wide, 0, 0, 0, BLACK).box(0.045, 0.08, wide, 0, tall - 0.08, 0, BLACK).rod([-0.05, 0.6, handle], [-0.05, 1.3, handle], 0.016, '#e6b820');
}

function wheel(m: Massing) {
  const flat = (g: THREE.BufferGeometry) => g.rotateZ(Math.PI / 2);
  const sides = LIGHT ? 20 : 30;
  m.mesh(flat(new THREE.LatheGeometry([[0.29, -0.14], [0.44, -0.14], [WHEEL, -0.11], [WHEEL, 0.11], [0.44, 0.14], [0.29, 0.14]].map(([r, y]) => new THREE.Vector2(r, y)), sides)), 0, 0, 0, '#17181a');
  m.of('metal').mesh(flat(new THREE.CylinderGeometry(0.3, 0.3, 0.2, sides)), 0, 0, 0, STEEL).mesh(flat(new THREE.CylinderGeometry(0.11, 0.13, 0.3, 12)), 0, 0, 0, DARK);
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) m.box(0.02, 0.05, 0.05, s * 0.104, Math.cos((i * Math.PI) / 4) * 0.21 - 0.025, Math.sin((i * Math.PI) / 4) * 0.21, DARK);
}

/** Signs made of small amber lights. They say what the next stop is. */
function signs() {
  const [w, h] = [512, 128];
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new THREE.MeshBasicMaterial({ map, toneMapped: false });
  const quad = (wide: number, x: number, y: number, z: number, turn: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wide, wide / 4).rotateY(turn), material);
    mesh.position.set(x, y, z);
    return mesh;
  };
  const say = (text: string) => {
    const c = canvas.getContext('2d')!;
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#080a0b';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffb52e';
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    let size = 78;
    do c.font = `700 ${size}px "Hanken Grotesk Variable", sans-serif`;
    while (c.measureText(text).width > w - 36 && (size -= 4) > 30);
    c.fillText(text, w / 2, h / 2 + 4);
    // The gaps between the lights
    c.fillStyle = 'rgb(8 10 11 / 0.55)';
    for (let x = 0; x < w; x += 5) c.fillRect(x, 0, 1.4, h);
    for (let y = 0; y < h; y += 5) c.fillRect(0, y, w, 1.4);
    map.needsUpdate = true;
  };
  return { meshes: [quad(1.5, 0, 2.62, NOSE + 0.022, 0), quad(1.1, HALF + 0.012, 2.57, 1.9, Math.PI / 2), quad(1.1, 0, 2.6, TAIL - 0.012, Math.PI)], say };
}

/** A shelter with a bench at every stop, and a pole with the name of the place. The road runs along z, and the bus stops at -x. */
function shelter(m: Massing) {
  m.box(1.2, 0.07, 4.4, 0.15, 0, 0, '#c9c4b6').box(0.1, 0.075, 4.4, -0.5, 0, 0, '#e6b820');
  for (const z of [-1.5, 1.5]) m.rod([0.62, 0.07, z], [0.62, 2, z], 0.035, DARK);
  m.soft(1.25, 0.09, 3.7, 0.12, 2, 0, GREEN, 0.4).box(1.27, 0.025, 3.72, 0.12, 2.015, 0, LIME);
  m.box(0.3, 0.05, 1.9, 0.42, 0.46, -0.3, '#a9764a').box(0.05, 0.4, 0.05, 0.42, 0.07, -1.1, DARK).box(0.05, 0.4, 0.05, 0.42, 0.07, 0.5, DARK);
  // A map in a lit case, and the pole
  m.box(0.08, 1.1, 0.75, 0.62, 0.62, 1.05, DARK).cylinder(0.035, 0.035, 2.5, -0.32, 0.07, 1.95, STEEL, 8);
  m.window(0.62, 0.95, 0.58, 0.69, 1.05, 'side').window(0.62, 0.95, 0.66, 0.69, 1.05, 'side');
}

/** The map in the case at every stop: the island, the road and its stops. */
function routeMap(road: Road, names: string[], at: number[]) {
  const [w, h] = [320, 492];
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const on = ({ x, z }: THREE.Vector3): [number, number] => [w / 2 + (x - 2.5) * 4.1, h * 0.55 + (z - 1) * 4.1];
  const p = new THREE.Vector3();
  const draw = () => {
    const c = canvas.getContext('2d')!;
    const line = (points: [number, number][]) => {
      c.beginPath();
      points.forEach((q) => c.lineTo(...q));
      c.closePath();
    };
    c.fillStyle = '#cfe3e6';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#e6ecd9';
    line(curve(COAST, true).getPoints(140).map(on));
    c.fill();
    c.strokeStyle = GREEN;
    c.lineWidth = 7;
    line(Array.from({ length: 90 }, (_, i) => on(road.on((i / 90) * road.long, 0, p))));
    c.stroke();
    c.textBaseline = 'middle';
    at.forEach((spot, i) => {
      const [x, y] = on(road.on(spot, 0, p));
      c.beginPath();
      c.arc(x, y, 9, 0, 7);
      c.fillStyle = '#ffffff';
      c.fill();
      c.lineWidth = 4;
      c.stroke();
      c.fillStyle = '#12302b';
      c.font = '650 16px "Hanken Grotesk Variable", sans-serif';
      c.textAlign = x < w / 2 ? 'left' : 'right';
      c.fillText(names[i]!, x + (x < w / 2 ? 15 : -15), y);
    });
    c.fillStyle = GREEN;
    c.fillRect(0, 0, w, 58);
    c.fillStyle = '#ffffff';
    c.textAlign = 'left';
    c.font = '700 27px "Hanken Grotesk Variable", sans-serif';
    c.fillText('City bus', 20, 31);
    map.needsUpdate = true;
  };
  draw();
  void document.fonts.ready.then(draw);
  return map;
}

/** All stops in as few shapes as possible. Each has its own name on its sign. */
function buildStops(road: Road, names: string[], at: number[]) {
  const group = new THREE.Group();
  const paint = underLamps(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), 1, 0.06);
  const lit = new THREE.MeshStandardMaterial({ color: 0xe9efe8, emissive: 0xfff0cf, emissiveIntensity: 0 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xa9cfd0, transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false });
  const [here, before, after] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const m = new Massing();
  const g = new Massing();
  const [w, h] = [512, 80];
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h * names.length });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const sheet = (picture: THREE.Texture) => new THREE.MeshStandardMaterial({ map: picture, emissiveMap: picture, emissive: 0xffffff, emissiveIntensity: 0.05, roughness: 0.6 });
  const [board, plan] = [sheet(map), sheet(routeMap(road, names, at))];
  const [plates, prints]: THREE.BufferGeometry[][] = [[], []];
  at.forEach((spot, i) => {
    road.on(spot, 3.25, here);
    road.on(spot - 1, 3.25, before);
    road.on(spot + 1, 3.25, after);
    const turn = Math.atan2(after.x - before.x, after.z - before.z);
    m.at(here.x, 0.06, here.z, THREE.MathUtils.radToDeg(turn), shelter);
    g.at(here.x, 0.06, here.z, THREE.MathUtils.radToDeg(turn), (s) => s.box(0.03, 1.5, 2.1, 0.64, 0.4, -0.4, 1).box(0.8, 1.5, 0.03, 0.28, 0.4, -1.5, 1));
    // Read from the road, from both ways
    const stand = new THREE.Matrix4().makeRotationY(turn).setPosition(here.x, 0.06, here.z);
    for (const flip of [0, Math.PI]) {
      const sign = new THREE.PlaneGeometry(1.7, 0.27);
      const uv = sign.getAttribute('uv');
      for (let k = 0; k < uv.count; k++) uv.setY(k, 1 - (i + 1 - uv.getY(k)) / names.length);
      plates.push(sign.rotateY(flip).translate(-0.2, 2.42, 1.95 + (flip ? -0.012 : 0.012)).applyMatrix4(stand));
      prints.push(new THREE.PlaneGeometry(0.6, 0.92).rotateY(flip ? -Math.PI / 2 : Math.PI / 2).translate(flip ? 0.51 : 0.73, 1.165, 1.05).applyMatrix4(stand));
    }
  });
  group.add(new THREE.Mesh(mergeGeometries(plates), board), new THREE.Mesh(mergeGeometries(prints), plan));
  const built = m.build(paint, lit);
  const clear = g.build(glass, glass);
  clear.children.forEach((o) => (o.castShadow = false));
  group.add(built, clear);
  const write = () => {
    const c = canvas.getContext('2d')!;
    names.forEach((name, i) => {
      c.fillStyle = GREEN;
      c.fillRect(0, i * h, w, h);
      c.fillStyle = LIME;
      c.fillRect(0, i * h, 14, h);
      c.fillStyle = '#ffffff';
      c.textBaseline = 'middle';
      let size = 54;
      do c.font = `650 ${size}px "Hanken Grotesk Variable", sans-serif`;
      while (c.measureText(name).width > w - 70 && (size -= 2) > 24);
      c.fillText(name, 40, i * h + h / 2 + 3);
    });
    map.needsUpdate = true;
  };
  write();
  void document.fonts.ready.then(write);
  return {
    group,
    light(night: number) {
      lit.emissiveIntensity = night * 0.9;
      board.emissiveIntensity = plan.emissiveIntensity = 0.05 + night * 0.5;
    },
  };
}

export interface Bus {
  group: THREE.Group;
  /** The shelters beside the road. */
  stops: THREE.Group;
  /** Where it is on its way round. */
  readonly at: number;
  /** The stop it stands at, or the next one, and whether the doors are open there. */
  /** How far it still is to that stop. */
  readonly left: number;
  readonly now: { stop: number; standing: boolean };
  /** Someone is on the tour, so it stays a little longer at every stop. */
  riding: boolean;
  /** Tells when it leaves a stop and when it gets to one. */
  onStop: (() => void) | null;
  /** Drives on. `car` is where the car is, so the bus keeps behind it when it waits. */
  move(seconds: number, night: number, car: { at: number; aside: number }): void;
}

const [STAY, STAY_LONG] = [6, 11];

export function buildBus(road: Road, names: string[]): Bus {
  const group = new THREE.Group();
  const mirrored = surroundings();
  const paint = underLamps(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.08, envMap: mirrored }), 0, 0.12);
  const glass = new THREE.MeshStandardMaterial({ color: 0x182226, roughness: 0.08, metalness: 0.3, envMap: mirrored, transparent: true, opacity: 0.5 });
  const lamp = (colour: number, glow: number) => new THREE.MeshStandardMaterial({ color: colour, emissive: glow, roughness: 0.3 });
  const [front, back, blink, inside] = [lamp(0xdfe8ee, 0xf4f8ff), lamp(0x7a0a0c, 0xff1a14), lamp(0x9a5a10, 0xff9a1e), lamp(0xf5f3ea, 0xfff1d6)];

  const cabin = new THREE.Group();
  const board = signs();
  const windows = movable(panes, glass);
  windows.children.forEach((o) => (o.renderOrder = 2));
  cabin.add(
    movable(shell, paint), windows, ...board.meshes,
    movable((m) => { for (const s of [-1, 1]) m.box(0.26, 0.09, 0.02, s * 0.94, 0.62, NOSE + 0.072).box(0.34, 0.018, 0.02, s * 0.92, 0.735, NOSE + 0.066); }, front),
    movable((m) => { for (const s of [-1, 1]) m.box(0.1, 0.42, 0.02, s * 1.06, 0.74, TAIL + 0.022); m.box(0.6, 0.04, 0.02, 0, 2.36, TAIL + 0.02); }, back),
    movable((m) => { for (const z of [NOSE + 0.066, TAIL + 0.018]) m.box(0.1, 0.09, 0.02, z > 0 ? 1.12 : 1.06, z > 0 ? 0.52 : 1.2, z); m.box(0.02, 0.06, 0.14, HALF + 0.016, 0.9, 2.7); }, blink),
    movable((m) => { for (const x of [-0.6, 0.6]) m.box(0.12, 0.02, 7.8, x, HEAD - 0.02, 0); }, inside),
  );
  /** The leaves of both doors, and which way each one slides. */
  const leaves = DOORS.flatMap(([from, to]) => {
    const wide = (to - from) / 2;
    return [-1, 1].map((way) => {
      const o = movable((m) => leaf(m, wide, -way * (wide / 2 - 0.12)), paint);
      const pane = movable((m) => m.box(0.012, HEAD - 0.5, wide - 0.1, 0, 0.07, 0, BLACK), glass);
      const both = new THREE.Group();
      both.add(o, pane);
      const middle = (from + to) / 2 + (way * wide) / 2;
      both.position.set(HALF - 0.01, 0.34, middle);
      cabin.add(both);
      return { both, middle, way, wide };
    });
  });
  const pattern = movable(wheel, paint);
  const wheels = [FRONT, REAR].flatMap((z) => [-1.04, 1.04].map((x) => {
    const hub = new THREE.Group();
    const spin = pattern.clone();
    hub.position.set(x, WHEEL, z);
    hub.add(spin);
    return { hub, spin, steers: z > 0 };
  }));
  const [shade, light] = [shadeUnder(3.7, 10.6), beams(4.8, 9, 4.3, 0xfff1da)];
  group.add(cabin, ...wheels.map((w) => w.hub), shade.mesh, light.mesh);
  group.scale.setScalar(SIZE);

  const at = STOPS.map((s) => road.nearest(...s.at));
  const stops = buildStops(road, names, at);
  // It stands so that the front door opens at the shelter
  const halts = at.map((a) => road.ahead(0, a - 0.6));
  let stop = 0;
  const drive = driver(road, { fast: 4.6, bend: 3.7, push: 1.3, brake: 1.7, nose: 5.3 }, road.ahead(0, halts[0]! - 24));
  const [f, r] = [FRONT * SIZE, -REAR * SIZE];
  const [frontAt, backAt] = [new THREE.Vector3(), new THREE.Vector3()];
  let [before, rolled, steer, lean, dip, brake, aside, doors, stood] = [NaN, 0, 0, 0, 0, 0, LANE, 0, -1];
  let turned = 0;
  board.say(names[0]!);
  void document.fonts.ready.then(() => board.say(names[stop]!));

  const bus: Bus = {
    group,
    stops: stops.group,
    get at() { return drive.at; },
    get now() { return { stop, standing: stood >= 0 }; },
    get left() { return stood >= 0 ? 0 : road.ahead(drive.at, halts[stop]!); },
    riding: false,
    onStop: null,
    move(seconds, night, car) {
      const ms = Number.isNaN(before) ? 0 : THREE.MathUtils.clamp(seconds - before, 0, 0.1);
      before = seconds;
      if (stood >= 0) {
        stood += ms;
        const stay = bus.riding ? STAY_LONG : STAY;
        const open = stood > 0.4 && stood < stay - 1.6;
        doors = THREE.MathUtils.clamp(doors + (open ? ms : -ms) / 1.1, 0, 1);
        if (stood > stay) {
          stood = -1;
          stop = (stop + 1) % STOPS.length;
          board.say(names[stop]!);
          bus.onStop?.();
        }
      }
      const room = road.ahead(drive.at, halts[stop]!);
      const gone = stood >= 0 ? drive.step(seconds, ms, drive.at) : drive.step(seconds, ms, halts[stop]!, car.aside > -0.4 ? road.ahead(drive.at, car.at) - 4.9 : Infinity);
      if (stood < 0 && room < 0.12 && drive.speed < 0.3) {
        stood = 0;
        bus.onStop?.();
      }
      rolled += gone / (WHEEL * SIZE);

      // Close to the kerb at a stop
      const left = Math.min(room, stood < 0 ? road.ahead(halts[(stop + STOPS.length - 1) % STOPS.length]!, drive.at) : 0);
      const to = LANE + 0.24 * (1 - THREE.MathUtils.smoothstep(left, 1, 7));
      const over = to - aside;
      aside = to;
      road.on(drive.at + f, aside, frontAt);
      road.on(drive.at - r, aside, backAt);
      group.position.lerpVectors(backAt, frontAt, r / (f + r)).setY(0.055);
      const ease = 1 - Math.exp(-ms * 5);
      turned += ((gone > 1e-5 ? Math.atan2(over, gone) : 0) - turned) * ease;
      group.rotation.y = Math.atan2(frontAt.x - backAt.x, frontAt.z - backAt.z) + turned;
      const bend = road.bend(drive.at + f);
      steer += (THREE.MathUtils.clamp(Math.atan(bend * (f + r) * 1.2), -0.55, 0.55) - steer) * ease;
      // It leans out of the bends, and kneels to the kerb while its doors are open
      lean += (bend * drive.speed * drive.speed * 0.02 - doors * 0.028 - lean) * ease;
      dip += (THREE.MathUtils.clamp(-drive.pull * 0.004, -0.008, 0.01) - dip) * ease;
      brake += ((drive.pull < -0.5 || drive.speed < 0.05 ? 1 : 0) - brake) * (1 - Math.exp(-ms * 12));
      cabin.rotation.set(dip, 0, lean);
      for (const w of wheels) {
        w.spin.rotation.x = rolled % (Math.PI * 2);
        if (w.steers) w.hub.rotation.y = steer;
      }
      const slid = THREE.MathUtils.smoothstep(doors, 0, 1);
      for (const l of leaves) l.both.position.set(HALF - 0.01 + 0.07 * Math.min(1, slid * 5), 0.34, l.middle + l.way * l.wide * 0.94 * slid);

      const pulling = stood < 0 && room < 9;
      blink.emissiveIntensity = pulling && seconds % 0.9 < 0.45 ? 2.6 : 0.1;
      front.emissiveIntensity = 0.5 + night * 2.4;
      back.emissiveIntensity = 0.25 + night * 0.8 + brake * 1.8;
      inside.emissiveIntensity = 0.35 + night * 1.5;
      glass.opacity = 0.52 - night * 0.24;
      light.set(night);
      shade.set(night);
      stops.light(night);
      paint.envMapIntensity = 0.45 * (1 - night * 0.86);
      glass.envMapIntensity = 1 - night * 0.86;
    },
  };
  return bus;
}

/** The middle of the bus, for a camera that goes along. */
export const BUS_MIDDLE: Point = [0, 1.5 * SIZE, 0];
