import * as THREE from 'three';
import { sheet } from '../cinema/posters';
import { homeFinish, INK } from '../furniture';
import { Massing } from '../massing';
import { underLamps } from '../night';
import { type Finish, finished } from '../surfaces';
import { MAST, paintPage, typeReady } from './page';

/** The office of The Daily Sahan. Everything here is measured from the middle of its plot, with the street in front (+z). */
const BRICK = '#8a4336';
const DARK_BRICK = '#743528';
const LIMESTONE = '#ddd6c6';
const STEEL = '#2a3236';
const PRESS = '#2e5a6e';
const PRESS_DARK = '#21424f';
const CHROME = '#c9d0d3';
const NEWS = '#eef0ea';
const RED = '#b3192a';
const FLOOR_TILE = '#8f8f88';
export const dailyFinish: Finish = { ...homeFinish, colours: { ...homeFinish.colours, [BRICK]: 'plaster', [DARK_BRICK]: 'plaster', [LIMESTONE]: 'stone', [FLOOR_TILE]: 'stone' } };

const FRONT = 3.4;
const BACK = -4.2;
const HALF = 5.8;
const FLOOR = 0.24;
/** The three parts of the press: a roll of paper left and right, and between them the way down for the printed pages. */
const TOWERS = [-3.15, 0, 3.15] as const;
const WEB = 1.72;
const BELT = 1.02;

export const DAILY_VIEW = { from: [-0.34, 0.13, 1], target: [0, 7.1, 1.6], size: [16, 16.4], tall: [13.4, 15.5] } as const;
export const LAMPS = [-4.6, -1.55, 1.55, 4.6].map((x) => [x, 5.02, 4.12] as const);
export interface Story { slug: string; title: string; line: string; section: string; cover: string; published: number; minutes: number; /** How the text begins. */ start?: string; /** The cover is the picture of the office. */ office?: boolean }
export type DailyHit = 'press' | 'page' | 'door';

function outside(m: Massing) {
  m.box(13, 0.16, 10.6, 0, 0, 0.6, '#b9bab4').box(13, 0.03, 0.05, 0, 0.16, 4.3, '#8f918b');
  // The ground floor: brick sides, stone posts, and glass between them so everyone can watch the press
  for (const s of [-1, 1]) {
    m.box(0.36, 4.7, FRONT - BACK, s * (HALF - 0.18), 0.1, (FRONT + BACK) / 2, BRICK);
    for (let i = 0; i < 4; i++) m.box(0.12, 4.7, 0.62, s * (HALF + 0.05), 0.1, BACK + 0.9 + i * 1.95, DARK_BRICK);
    m.box(0.62, 4.75, 0.6, s * (HALF - 0.22), 0.1, FRONT - 0.05, LIMESTONE).box(0.74, 0.5, 0.72, s * (HALF - 0.22), 0.1, FRONT - 0.05, '#c5bdac');
  }
  m.box(HALF * 2, 4.7, 0.34, 0, 0.1, BACK + 0.17, BRICK);
  for (const x of [-1.62, 1.62]) m.box(0.34, 4.7, 0.42, x, 0.1, FRONT, LIMESTONE);
  // Slim steel bars in the glass
  m.of('metal').box(10.6, 0.1, 0.16, 0, 0.18, FRONT, STEEL).box(10.6, 0.12, 0.18, 0, 3.55, FRONT, STEEL);
  for (const x of [-4.3, -3.15, -2.45, 2.45, 3.15, 4.3]) m.box(0.06, 4.5, 0.1, x, 0.2, FRONT, STEEL);
  m.of();
  // The belt comes out under a small hood, where the papers are handed over
  m.box(1.36, 0.1, 1.1, 0, 1.72, FRONT + 0.5, STEEL).box(1.5, 0.62, 0.16, 0, 0.2, FRONT + 0.98, PRESS_DARK).box(0.14, 0.78, 1.0, -0.72, 0.2, FRONT + 0.5, PRESS).box(0.14, 0.78, 1.0, 0.72, 0.2, FRONT + 0.5, PRESS);
  // The dark band that carries the moving headlines, under a thin canopy
  m.box(11.9, 0.98, 0.5, 0, 4.72, FRONT + 0.16, STEEL).box(12.1, 0.12, 1.1, 0, 5.7, FRONT + 0.36, LIMESTONE).of('metal').box(11.3, 0.04, 0.08, 0, 4.78, FRONT + 0.43, '#d2a24a').box(11.3, 0.04, 0.08, 0, 5.62, FRONT + 0.43, '#d2a24a').of();
  for (const [x, y, z] of LAMPS) m.of('metal').rod([x, 4.9, 3.6], [x, y + 0.02, z], 0.035, STEEL).cylinder(0.07, 0.22, 0.17, x, y - 0.13, z, STEEL, 20).of();

  // The newsroom above, with tall windows in brick frames
  m.box(HALF * 2, 3.5, FRONT - BACK, 0, 5.72, (FRONT + BACK) / 2, BRICK);
  for (let i = 0; i < 5; i++) {
    const x = -4.44 + i * 2.22;
    m.box(1.72, 2.6, 0.12, x, 6.1, FRONT, STEEL).box(1.9, 0.16, 0.3, x, 5.98, FRONT + 0.08, LIMESTONE).box(1.9, 0.24, 0.26, x, 8.62, FRONT + 0.06, LIMESTONE).box(0.3, 0.4, 0.3, x, 8.58, FRONT + 0.09, '#c5bdac');
    for (const [c, r] of [[-0.41, 0], [0.41, 0], [-0.41, 1], [0.41, 1]] as const) m.window(0.74, 1.14, x + c, 6.22 + r * 1.24, FRONT + 0.075);
    if (i < 4) m.box(0.3, 3.4, 0.16, x + 1.11, 5.75, FRONT + 0.05, DARK_BRICK);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) m.box(0.1, 2.3, 1.36, s * (HALF + 0.01), 6.2, -2.75 + i * 2.3, STEEL).window(1.2, 2.1, s * (HALF + 0.07), 6.3, -2.75 + i * 2.3, 'side').box(0.24, 0.14, 1.56, s * (HALF + 0.06), 6.06, -2.75 + i * 2.3, LIMESTONE);
  m.box(12.1, 0.34, 8.1, 0, 9.2, -0.4, LIMESTONE).box(11.7, 0.5, 0.26, 0, 9.5, FRONT - 0.1, BRICK).box(11.7, 0.5, 0.26, 0, 9.5, BACK + 0.13, BRICK);
  for (const s of [-1, 1]) m.box(0.26, 0.5, 7.6, s * 5.72, 9.5, -0.4, BRICK);
  m.box(11.9, 0.1, 0.42, 0, 10.0, FRONT - 0.1, LIMESTONE).box(11.2, 0.05, 7, 0, 9.53, -0.4, '#6d716d');
  // On the roof: the frame of the sign, a water tank as old printing houses have, and the way up
  for (const x of [-4.3, -1.45, 1.45, 4.3]) m.of('metal').rod([x, 9.5, 2.6], [x, 12.7, 2.6], 0.06, STEEL).rod([x, 9.55, 1.2], [x, 12.1, 2.55], 0.045, STEEL).of();
  for (const y of [10.45, 12.6]) m.of('metal').rod([-4.9, y, 2.6], [4.9, y, 2.6], 0.05, STEEL).of();
  for (const [x, z] of [[-4.2, -3], [-2.6, -3], [-4.2, -1.5], [-2.6, -1.5]] as const) m.rod([x, 9.5, z], [x, 11, z], 0.07, STEEL);
  m.cylinder(1.12, 1.12, 1.7, -3.4, 11, -2.25, '#7b5a3c', 22).cylinder(0.05, 1.28, 0.75, -3.4, 12.7, -2.25, STEEL, 22);
  for (const y of [11.25, 11.85, 12.45]) m.of('metal').cylinder(1.15, 1.15, 0.05, -3.4, y, -2.25, STEEL, 22).of();
  m.box(2.2, 1.9, 2, 3.3, 9.5, -2.2, BRICK).box(2.4, 0.14, 2.2, 3.3, 11.4, -2.2, LIMESTONE).box(0.8, 1.5, 0.08, 3.3, 9.55, -1.18, STEEL);
  // The street: bundles tied with string, a box with papers, and two bay trees
  for (const [x, z, n, turn] of [[-3.4, 4.75, 4, 6], [-2.7, 4.95, 2, -14], [2.75, 4.85, 3, 9]] as const) m.at(x, 0.16, z, turn, (o) => {
    for (let i = 0; i < n; i++) o.box(0.58, 0.19, 0.42, (i % 2) * 0.02, i * 0.2, 0, i % 2 ? '#d9dcd4' : NEWS).box(0.03, 0.2, 0.43, 0, i * 0.2, 0, '#8d6a43').box(0.59, 0.2, 0.03, 0, i * 0.2, 0, '#8d6a43');
  });
  m.at(4.3, 0.16, 4.9, -8, (o) => {
    o.of('gloss').box(0.62, 0.95, 0.5, 0, 0.28, 0, RED).box(0.66, 0.06, 0.54, 0, 1.22, 0, STEEL).box(0.46, 0.44, 0.02, 0, 0.68, 0.255, NEWS).box(0.46, 0.05, 0.03, 0, 0.98, 0.26, INK).box(0.3, 0.12, 0.025, 0, 0.8, 0.262, '#8b918c').box(0.2, 0.05, 0.05, 0, 0.5, 0.26, CHROME).of();
    for (const [x, z] of [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]] as const) o.rod([x, 0, z], [x, 0.3, z], 0.03, STEEL);
  });
  for (const x of [-5.5, 5.5]) m.box(0.62, 0.6, 0.62, x, 0.16, 4.7, STEEL).rod([x, 0.7, 4.7], [x, 1.5, 4.7], 0.05, '#5d4630').bush(0.55, x, 1.95, 4.7, '#4f7d45', 150);
}
export const dailyOutside = outside;

/** The room behind the glass. */
function hall(m: Massing) {
  m.box(11, 0.08, 7.3, 0, FLOOR - 0.08, -0.45, FLOOR_TILE);
  for (let i = 0; i < 8; i++) m.box(11, 0.006, 0.02, 0, FLOOR, -3.6 + i * 0.95, '#7a7a74');
  m.box(11, 4.5, 0.06, 0, FLOOR, BACK + 0.38, '#e2ddd0').box(0.06, 4.5, 7.2, -5.4, FLOOR, -0.4, '#d8d2c3').box(0.06, 4.5, 7.2, 5.4, FLOOR, -0.4, '#d8d2c3').box(11, 1.3, 0.09, 0, FLOOR, BACK + 0.4, '#6b8790').box(11, 0.1, 7.3, 0, 4.6, -0.45, '#3a4448');
  // Yellow lines on the floor, to keep hands away from the rollers
  for (const x of TOWERS) m.box(2.6, 0.008, 0.07, x, FLOOR, 2.2, '#e3b433');
  // Rolls of paper wait along the back wall
  for (let i = 0; i < 8; i++) if (i !== 3 && i !== 4) m.cylinder(0.56, 0.56, 1.5, -4.55 + i * 1.3, FLOOR, -3.05, NEWS, 26).cylinder(0.13, 0.13, 1.52, -4.55 + i * 1.3, FLOOR, -3.05, '#8a6a48', 14);
  for (const x of [-3.15, 0, 3.15]) m.box(2.2, 0.06, 0.3, x, 4.5, 2.1, '#fff4d8');
}
/** The frames of the press. Its rollers and the paper move, so they are made one by one. */
function machine(m: Massing) {
  TOWERS.forEach((x, n) => {
    for (const s of [-1, 1]) {
      m.of('gloss').box(0.2, 3.95, 1.9, x + s * 1.06, FLOOR, 0.1, PRESS).box(0.24, 0.3, 2.3, x + s * 1.06, FLOOR, 0.2, PRESS_DARK).box(0.24, 0.16, 2.0, x + s * 1.06, 4.12, 0.1, PRESS_DARK);
      // Covers, bolts and a wheel on each side
      m.box(0.05, 0.9, 1.0, x + s * 1.185, 2.6, 0.2, '#3c7086').of('metal');
      for (const [y, z] of [[2.72, -0.2], [2.72, 0.6], [3.38, -0.2], [3.38, 0.6]] as const) m.rod([x + s * 1.19, y, z], [x + s * 1.23, y, z], 0.045, CHROME);
      m.of();
    }
    m.box(2, 0.3, 0.3, x, 3.95, -0.55, PRESS_DARK).box(2, 1.6, 0.12, x, FLOOR, -0.75, PRESS_DARK);
    if (n !== 1) return;
    // The folder, where the printed web is cut and folded
    m.of('gloss').box(1.98, 1.1, 1.25, x, 0.82, 0.75, PRESS).box(2.02, 0.09, 1.3, x, 1.92, 0.75, PRESS_DARK).of('metal').box(1.5, 0.34, 0.05, x, 1.12, 1.4, '#14191b').box(1.7, 0.05, 0.1, x, 1.5, 1.42, CHROME).of();
    // A panel with lamps and buttons
    m.at(1.62, FLOOR, 1.95, -24, (o) => {
      o.of('gloss').box(0.5, 0.95, 0.36, 0, 0, 0, STEEL).tilted(0.56, 0.06, 0.46, 0, 1.0, 0.02, 0.4, CHROME).of();
      for (const [i, c] of [RED, '#e3b433', '#3f9c62'].entries()) o.cylinder(0.05, 0.05, 0.05, -0.16 + i * 0.16, 1.02, 0.06, c, 14);
    });
  });
  // The belt
  m.of('metal').box(1.2, 0.1, 3.5, 0, BELT - 0.16, 2.85, STEEL).box(0.06, 0.2, 3.5, -0.62, BELT - 0.14, 2.85, CHROME).box(0.06, 0.2, 3.5, 0.62, BELT - 0.14, 2.85, CHROME);
  for (const z of [1.9, 2.9]) for (const s of [-1, 1]) m.rod([s * 0.5, FLOOR, z], [s * 0.5, BELT - 0.1, z], 0.05, STEEL);
  m.of();
}

/* ---------- what is printed ---------- */

type Draw = CanvasRenderingContext2D;
/** The headlines in lamps along the front. */
function paintNews(el: HTMLCanvasElement, words: string) {
  const c = el.getContext('2d')!;
  c.fillStyle = '#0c0f10';
  c.fillRect(0, 0, el.width, el.height);
  c.font = `700 76px "Hanken Grotesk Variable", sans-serif`;
  c.fillStyle = '#ffb545';
  c.textBaseline = 'middle';
  c.fillText(words, 40, 68);
  // Between the lamps it stays dark
  c.fillStyle = 'rgba(12,15,16,0.62)';
  for (let x = 0; x < el.width; x += 6) c.fillRect(x, 0, 2, el.height);
  for (let y = 0; y < el.height; y += 6) c.fillRect(0, y, el.width, 2);
}

/** A strip of paper along a line of heights and depths. It is one texture long for each `page` of its length. */
function ribbon(points: readonly (readonly [y: number, z: number])[], width: number, page: number) {
  const curve = new THREE.CatmullRomCurve3(points.map(([y, z]) => new THREE.Vector3(0, y, z)), false, 'centripetal');
  const n = 48;
  const long = curve.getLength();
  const shape = new THREE.PlaneGeometry(width, 1, 1, n);
  const [at, uv] = [shape.attributes.position!, shape.attributes.uv!];
  for (let i = 0; i <= n; i++) {
    const p = curve.getPointAt(i / n);
    for (const k of [0, 1]) {
      at.setXYZ(i * 2 + k, (k - 0.5) * width, p.y, p.z);
      uv.setXY(i * 2 + k, k, -(i / n) * (long / page));
    }
  }
  shape.computeVertexNormals();
  return shape;
}

export interface Daily {
  group: THREE.Group;
  /** What the paper says now. */
  news(stories: Story[]): void;
  /** Starts the press. `done` is called when the new front page has arrived in front of the reader. */
  print(done: () => void): void;
  /** Where the page is held up, in the building's own measures, and how large. */
  hold(at: THREE.Vector3, size: number, toward: THREE.Quaternion): void;
  putBack(): void;
  readonly printing: boolean;
  readonly held: boolean;
  near(ray: THREE.Raycaster): DailyHit | null;
  /** `glow` is how much the lamps outside shine, `away` how far the camera is. Says whether something moves that needs every frame. */
  move(seconds: number, glow: number, away: number, still: boolean): boolean;
}

/** When the press is at full speed, when the page leaves the folder, reaches the end of the belt and is in the reader's hands. */
const CUES = { full: 1.6, out: 2.9, end: 4.5, hand: 6.0 };

export function buildDaily(changed: () => void): Daily {
  const group = new THREE.Group();
  /** The hall is lit day and night, without a real light that every wall of the city would have to be worked out for. */
  const lit = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
  const before = lit.onBeforeCompile;
  const light = { value: 0.42 };
  lit.onBeforeCompile = (shader, renderer) => {
    before.call(lit, shader, renderer);
    shader.uniforms.uHall = light;
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uHall;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.94, 0.82) * uHall;');
  };
  lit.customProgramCacheKey = () => 'in the press hall';
  const pane = new THREE.MeshStandardMaterial({ color: 0xcfe0e6, roughness: 0.06, transparent: true, opacity: 0.1, depthWrite: false });
  const make = (build: (m: Massing) => void) => {
    const m = new Massing(dailyFinish);
    build(m);
    const o = m.build(lit, pane);
    o.children.forEach((x) => (x.castShadow = false));
    return o;
  };
  const inside = new THREE.Group();
  inside.add(make(hall), make(machine));
  group.add(inside);
  for (const [x, w] of [[-3.45, 3.3], [3.45, 3.3]] as const) {
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, 4.5), pane);
    glass.position.set(x, 2.45, FRONT + 0.03);
    glass.renderOrder = 3;
    group.add(glass);
  }
  // Over the belt the glass begins higher up
  const over = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.9), pane);
  over.position.set(0, 3.2, FRONT + 0.03);
  over.renderOrder = 3;
  group.add(over);

  /* ---------- the paper on its way ---------- */
  const page = document.createElement('canvas');
  [page.width, page.height] = [1350, 1800];
  const textureOf = (canvas: HTMLCanvasElement) => {
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return map;
  };
  const pageMap = textureOf(page);
  // A smaller copy runs through the press, so it can repeat
  const strip = document.createElement('canvas');
  [strip.width, strip.height] = [512, 512];
  const webMap = textureOf(strip);
  webMap.wrapT = THREE.RepeatWrapping;
  const blank = document.createElement('canvas');
  blank.width = blank.height = 64;
  const b = blank.getContext('2d')!;
  b.fillStyle = NEWS;
  b.fillRect(0, 0, 64, 64);
  b.fillStyle = '#dfe2da';
  b.fillRect(0, 0, 64, 3);
  const blankMap = textureOf(blank);
  blankMap.wrapT = THREE.RepeatWrapping;
  const paper = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, roughness: 0.85, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.4 });
  const [blankPaper, printed, held] = [paper(blankMap), paper(webMap), paper(pageMap)];
  const FEED = [[1.0, 1.98], [1.7, 1.62], [2.5, 1.3], [3.3, 1.26], [3.85, 1.12], [4.02, 0.7], [3.9, 0.2], [3.4, -0.2]] as const;
  const DOWN = [[3.5, -0.2], [3.95, 0.2], [4.04, 0.72], [3.86, 1.12], [3.3, 1.28], [2.6, 1.3], [2.1, 1.2], [1.8, 0.95]] as const;
  for (const x of [TOWERS[0], TOWERS[2]]) {
    const web = new THREE.Mesh(ribbon(FEED, WEB, 1.2), blankPaper);
    web.position.x = x;
    inside.add(web);
  }
  inside.add(new THREE.Mesh(ribbon(DOWN, WEB, 1.72), printed));

  /* ---------- rollers ---------- */
  const rollers: { o: THREE.Object3D; r: number; way: number }[] = [];
  const roller = (x: number, y: number, z: number, r: number, way: number, colour: string, mark: string, w = 1.94) => {
    const o = make((m) => {
      m.of(r > 0.5 ? 'paint' : 'metal').rod([-w / 2, 0, 0], [w / 2, 0, 0], r, colour, r, r > 0.5 ? 40 : 24).of();
      // Something on them has to show that they turn
      for (const a of [0, 2.1, 4.2]) m.box(w * 0.96, 0.02, r * 0.22, 0, Math.sin(a) * r - 0.01, Math.cos(a) * r, mark);
      if (r > 0.5) m.rod([-w / 2 - 0.12, 0, 0], [w / 2 + 0.12, 0, 0], 0.13, '#8a6a48');
    });
    o.position.set(x, y, z);
    inside.add(o);
    rollers.push({ o, r, way });
  };
  for (const x of [TOWERS[0], TOWERS[2]]) {
    roller(x, 0.98, 1.38, 0.62, -1, NEWS, '#dcdfd7', WEB);
    roller(x, 2.5, 1.0, 0.26, 1, CHROME, '#8d979b');
    roller(x, 1.85, 0.8, 0.2, -1, '#30383b', '#565f62');
    roller(x, 3.72, 0.72, 0.24, -1, CHROME, '#8d979b');
  }
  roller(0, 3.74, 0.72, 0.24, 1, CHROME, '#8d979b');
  roller(0, 2.95, 0.98, 0.27, 1, '#30383b', '#565f62');
  roller(0, 2.32, 0.92, 0.25, -1, CHROME, '#8d979b');
  const wheels = TOWERS.flatMap((x) => [-1, 1].map((s) => {
    const o = make((m) => {
      m.of('gloss').mesh(new THREE.TorusGeometry(0.3, 0.04, 10, 30).rotateY(Math.PI / 2), 0, 0, 0, RED);
      for (let i = 0; i < 3; i++) m.rod([0, Math.sin(i * 2.09) * 0.3, Math.cos(i * 2.09) * 0.3], [0, 0, 0], 0.024, RED);
      m.of();
    });
    o.position.set(x + s * 1.24, 1.5, 0.95);
    inside.add(o);
    return o;
  }));

  /* ---------- the belt, with papers on it ---------- */
  const [START, END] = [1.5, FRONT + 0.95];
  const copies = Array.from({ length: 5 }, () => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.035, 0.5), [blankPaper, blankPaper, printed, blankPaper, blankPaper, blankPaper]);
    inside.add(o);
    return o;
  });
  // A sheet in the hands is never quite flat
  const leaf = new THREE.PlaneGeometry(0.9, 1.2, 16, 20);
  const bent = leaf.attributes.position!;
  for (let i = 0; i < bent.count; i++) bent.setZ(i, 0.02 * Math.cos((bent.getX(i) / 0.45) * 1.7) + 0.012 * Math.abs(bent.getY(i) / 0.6));
  leaf.computeVertexNormals();
  const front = new THREE.Mesh(leaf, held);
  front.visible = false;
  front.renderOrder = 6;
  group.add(front);

  /* ---------- the signs ---------- */
  const lamps = document.createElement('canvas');
  lamps.height = 128;
  const lampMap = textureOf(lamps);
  lampMap.wrapS = THREE.RepeatWrapping;
  const ticker = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 0.76), new THREE.MeshBasicMaterial({ map: lampMap }));
  ticker.position.set(0, 5.2, FRONT + 0.42);
  group.add(ticker);
  const signs = [false, true].map((glow) => {
    const map = sheet(2048, 512, () => {}, changed);
    void typeReady().then(() => {
      const c = (map.image as HTMLCanvasElement).getContext('2d')!;
      c.clearRect(0, 0, 2048, 512);
      c.font = `700 300px ${MAST}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      if (glow) [c.shadowColor, c.shadowBlur] = ['#ffb95c', 60];
      c.fillStyle = glow ? '#ffcf8a' : '#fff6e2';
      c.fillText('The Daily Sahan', 1024, 262, 1940);
      map.needsUpdate = true;
      changed();
    });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 2.7), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide, ...(glow ? { blending: THREE.AdditiveBlending } : {}) }));
    o.position.set(0, 11.5, glow ? 2.7 : 2.74);
    o.renderOrder = glow ? 1 : 2;
    group.add(o);
    return o;
  });
  // A dark board behind the letters, so they are read by day as well
  const board = new Massing(dailyFinish);
  board.box(10.6, 2.1, 0.12, 0, 10.48, 2.6, '#1d2529').of('metal').box(10.8, 0.07, 0.2, 0, 10.42, 2.6, '#d2a24a').box(10.8, 0.07, 0.2, 0, 12.56, 2.6, '#d2a24a').of();
  const boardPaint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })));
  group.add(board.build(boardPaint, pane));

  /* ---------- what it does ---------- */
  let speed = 0;
  let run = 0;
  let last: number | null = null;
  let began: number | null = null;
  let arrived: (() => void) | null = null;
  let state: 'none' | 'printing' | 'held' | 'back' = 'none';
  let left = 0;
  let long = 1;
  let seconds = 0;
  const goal = { at: new THREE.Vector3(0, 3, 9), size: 1, turn: new THREE.Quaternion() };
  const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const belt = new THREE.Vector3();
  let told = 0;

  function news(stories: Story[]) {
    const mine = ++told;
    const words = stories.length ? stories.slice(0, 4).map((s) => s.title).join('   ●   ') : 'The first issue is being written';
    const draw = (picture: HTMLImageElement | null) => {
      if (mine !== told) return;
      paintPage(page, stories, picture);
      const c = strip.getContext('2d')!;
      c.drawImage(page, 0, 0, 512, 512);
      pageMap.needsUpdate = webMap.needsUpdate = true;
      changed();
    };
    void document.fonts.load('700 76px "Hanken Grotesk Variable"').catch(() => null).then(() => {
      if (mine !== told) return;
      const c = lamps.getContext('2d')!;
      c.font = `700 76px "Hanken Grotesk Variable", sans-serif`;
      // Never wider than a graphics card can hold, and at least as wide as the band
      const wide = Math.max(2000, Math.min(4096, Math.ceil(c.measureText(words).width) + 420));
      lamps.width = wide;
      paintNews(lamps, words);
      long = wide / 128 / (11.2 / 0.76);
      lampMap.repeat.x = 1 / long;
      lampMap.dispose();
      lampMap.needsUpdate = true;
      changed();
    });
    void typeReady().then(() => {
      draw(null);
      // Before the first issue the page shows the office, but not while the city is still being built
      const cover = stories.length ? stories[0]!.cover : mine > 1 && document.getElementById('daily-print')?.dataset.office;
      if (!cover) return;
      const picture = new Image();
      picture.onload = () => draw(picture);
      picture.src = cover;
    });
  }
  news([]);

  const alongBelt = (k: number) => belt.set(0, BELT + 0.02, THREE.MathUtils.lerp(START, END, k));
  function place(t: number) {
    // Out of the folder and along the belt, then up into the reader's hands
    const k = THREE.MathUtils.clamp((t - CUES.out) / (CUES.end - CUES.out), 0, 1);
    const up = THREE.MathUtils.smootherstep(THREE.MathUtils.clamp((t - CUES.end) / (CUES.hand - CUES.end), 0, 1), 0, 1);
    front.visible = t > CUES.out;
    alongBelt(k);
    front.position.lerpVectors(belt, goal.at, up);
    front.position.y += Math.sin(up * Math.PI) * 0.5;
    front.quaternion.slerpQuaternions(flat, goal.turn, up);
    front.scale.setScalar(THREE.MathUtils.lerp(0.75, goal.size, up));
    // In the reader's hands nothing may cut into it
    held.depthFunc = up < 0.35 ? THREE.LessEqualDepth : THREE.AlwaysDepth;
  }

  return {
    group,
    news,
    get printing() { return state === 'printing'; },
    get held() { return state === 'held'; },
    print(done) {
      if (state === 'printing') return;
      state = 'printing';
      began = null;
      arrived = done;
    },
    hold(at, size, toward) {
      goal.at.copy(at);
      goal.size = size;
      goal.turn.copy(toward);
      if (state === 'held') place(CUES.hand);
    },
    putBack() {
      arrived = null;
      if (state === 'none') return;
      state = state === 'held' ? 'back' : 'none';
      left = seconds;
      if (state === 'none') front.visible = false;
    },
    near(ray) {
      if (front.visible && ray.intersectObject(front, false)[0]) return 'page';
      if (ray.intersectObject(inside, true)[0]) return 'press';
      return ray.intersectObject(group, true)[0] ? 'door' : null;
    },
    move(s, glow, away, still) {
      const step = last === null ? 0 : Math.min(0.1, s - last);
      last = seconds = s;
      (signs[1]!.material as THREE.MeshBasicMaterial).opacity = 0.15 + glow * 0.75;
      light.value = 0.4 + glow * 0.16;
      inside.visible = away < 130;
      if (state === 'printing') {
        began ??= s;
        const t = still ? CUES.hand : s - began;
        place(t);
        if (t >= CUES.hand) {
          state = 'held';
          arrived?.();
          arrived = null;
        }
      } else if (state === 'back') {
        const t = still ? 1 : (s - left) / 0.8;
        place(THREE.MathUtils.lerp(CUES.hand, CUES.end, THREE.MathUtils.clamp(t, 0, 1)));
        if (t >= 1) {
          state = 'none';
          front.visible = false;
        }
      }
      if (still) return state === 'printing';
      lampMap.offset.x = (s * 0.05 * (1 / long)) % 1;
      if (away > 90) return false;
      // It turns slowly on its own, and roars when a new page is wanted
      const wanted = state === 'printing' && began !== null && s - began < CUES.end ? 3.4 : 0.32;
      speed += (wanted - speed) * Math.min(1, step * (wanted > speed ? 2 : 1.1));
      run += speed * step;
      webMap.offset.y = (run / 1.72) % 1;
      blankMap.offset.y = (run / 1.2) % 1;
      for (const r of rollers) r.o.rotation.x = (r.way * run) / r.r;
      wheels.forEach((w, i) => (w.rotation.x = (i % 2 ? 1 : -1) * run * 0.7));
      copies.forEach((o, i) => {
        const k = (run * 0.16 + i / copies.length) % 1;
        o.position.copy(alongBelt(k));
        o.rotation.y = Math.sin(i * 7 + Math.floor(run * 0.16 + i / copies.length) * 3) * 0.12;
        // The new front page has the belt for itself
        o.visible = !(front.visible && state === 'printing' && Math.abs(o.position.z - front.position.z) < 0.6);
      });
      return state === 'printing' || state === 'back' || speed > 0.5;
    },
  };
}
