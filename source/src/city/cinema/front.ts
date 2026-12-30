import { underLamps } from '../night';
import * as THREE from 'three';
import { FILMS, type Listings } from '../../cinema';
import type { Massing } from '../massing';
import type { Finish } from '../surfaces';
import type { Sign } from '../home';
import { paintFilm, paintShowing, POSTER, sheet } from './posters';

/*
 * The cinema from the street: a cream front with a tall sign made of bulbs, big boards over the entrance for what is on
 * in the real cinemas, and Sahan's own films in lit cases by the doors.
 */

const CREAM = '#f4e6c8';
const SHELL = '#e6cfa4';
const TEAL = '#1f6f70';
const DEEP = '#164d52';
const ROSE = '#c8413f';
const BRASS = '#d9a441';
const INK = '#20242c';
const STEP = '#cdbfa6';
const CARPET = '#a61f2f';
const PALE = '#fff4dc';
const ROOF = '#8a5a52';

export const cinemaFinish: Finish = { bevel: 0.035, plain: 0.05, colours: { [CREAM]: 'plaster', [SHELL]: 'plaster', [TEAL]: 'plaster', [DEEP]: 'plaster', [ROSE]: 'gloss', [BRASS]: 'metal', [INK]: 'metal', [STEP]: 'stone', [CARPET]: 'fabric', [PALE]: 'gloss', [ROOF]: 'paint' } };

const WALL = 3.2;
const EAVE = { low: 2.95, high: 3.6, out: 4.95, half: 4.3 };
/** The boards over the entrance. */
const BOARD = { y: 5.12, w: 1.32, h: 1.98, step: 1.45, middle: 3.3 };
/** The cases beside the doors, from left to right, one for each film. */
const CASES = [-4.75, -3.55, -2.35, 4.75];
const CASE = { y: 1.58, w: 0.96, h: 1.44 };
const DOOR = { half: 1.2, high: 2.5 };
const BOOTH = [2.42, 1.45, WALL + 0.62] as const;
const SHELF = [3.6, 1.55, WALL + 0.1] as const;

/** Where the camera stands to see the whole front, the ticket window, the doors, and the boards up there. */
export const CINEMA_VIEW = {
  front: { target: [0, 4.75, 2.4], from: [0.13, 0.12, 1], size: [13.6, 12.4] },
  booth: { target: [2.42, 1.55, WALL + 0.3], from: [-0.2, 0.1, 1], size: [3.3, 2.7] },
} as const;

export const cinemaSigns: Sign[] = [
  { text: 'IN CINEMAS NOW', at: [-BOARD.middle, 6.44, WALL + 0.17], size: [3.5, 0.36], colour: PALE },
  { text: 'COMING SOON', at: [BOARD.middle, 6.44, WALL + 0.17], size: [2.8, 0.36], colour: PALE },
  { text: 'TICKETS', at: [BOOTH[0], 2.42, WALL + 0.8], size: [0.66, 0.17], colour: PALE },
];

/** The letters of the tall sign as strokes in a box of 1 by 1. */
const LETTERS: Record<string, [number, number][][]> = {
  C: [[[0.92, 0.82], [0.72, 0.98], [0.38, 1], [0.1, 0.8], [0.04, 0.5], [0.1, 0.2], [0.38, 0], [0.72, 0.02], [0.92, 0.18]]],
  I: [[[0.5, 0], [0.5, 1]]],
  N: [[[0.08, 0], [0.08, 1], [0.92, 0], [0.92, 1]]],
  E: [[[0.9, 1], [0.1, 1], [0.1, 0], [0.9, 0]], [[0.1, 0.5], [0.74, 0.5]]],
  M: [[[0.04, 0], [0.12, 1], [0.5, 0.34], [0.88, 1], [0.96, 0]]],
  A: [[[0.04, 0], [0.5, 1], [0.96, 0]], [[0.22, 0.36], [0.78, 0.36]]],
};
const NAME = 'CINEMA';
const LETTER = { w: 0.84, h: 0.74, step: 0.95, top: 9.35, z: WALL + 0.5 };

function strokes() {
  return [...NAME].flatMap((letter, i) => LETTERS[letter]!.map((line) => line.map(([x, y]) => new THREE.Vector3((x - 0.5) * LETTER.w, LETTER.top - i * LETTER.step - LETTER.h + y * LETTER.h, LETTER.z))));
}

export function cinemaOutside(m: Massing) {
  // The hall at the back, under a low round roof, with ribs along its sides
  m.box(10.4, 5.5, 7.2, 0, 0, -2.4, CREAM).box(10.7, 0.3, 7.4, 0, 5.4, -2.4, SHELL);
  for (let i = 0; i < 9; i++) {
    const a = ((i + 0.5) / 9) * Math.PI;
    m.at(0, 5.6, -2.4, 0, (p) => p.mesh(new THREE.BoxGeometry(1.86, 0.14, 7.3).rotateZ(a - Math.PI / 2), Math.cos(a) * 5.05, Math.sin(a) * 1.75 - 0.05, 0, ROOF));
  }
  m.mesh(new THREE.CylinderGeometry(1, 1, 7.1, 28, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).scale(5.1, 1.75, 1), 0, 5.55, -2.4, CREAM);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    m.box(0.28, 5.3, 0.42, side * 5.28, 0, -5.2 + i * 1.45, SHELL);
    if (i < 4) m.box(0.1, 1.5, 0.7, side * 5.22, 2.6, -4.48 + i * 1.45, TEAL);
  }
  // Machines on the roof and a way out at the side
  m.box(1.5, 0.7, 1.1, -2.2, 7.1, -4.4, SHELL).box(0.06, 2.1, 1.2, 5.25, 0, -4.48, INK);
  // The front: teal below, cream above, with a stepped top
  m.box(11.4, 6.75, 2, 0, 0, WALL - 1, CREAM).box(9, 0.5, 1.9, 0, 6.75, WALL - 1, CREAM).box(6.2, 0.5, 1.8, 0, 7.25, WALL - 1, CREAM);
  m.box(11.5, 0.12, 2.1, 0, 6.7, WALL - 1, BRASS).box(9.1, 0.1, 2, 0, 7.2, WALL - 1, BRASS).box(6.3, 0.1, 1.9, 0, 7.72, WALL - 1, BRASS);
  for (const side of [-1, 1]) {
    // The lower wall leaves the doors open
    m.box(4.4, 2.9, 0.14, side * 3.45, 0, WALL + 0.03, TEAL).box(4.44, 0.34, 0.2, side * 3.45, 0, WALL + 0.05, DEEP);
    // Round corners, three ribs each
    for (const y of [0, 0.24, 0.48]) m.cylinder(0.62 - y * 0.3, 0.62 - y * 0.3, 6.75 + y, side * (5.6 - y * 0.2), 0, WALL - 0.42, y === 0.24 ? BRASS : CREAM, 20);
    // The boards: a dark back, a brass frame, and lamps that lean over them
    m.box(4.55, 2.62, 0.12, side * BOARD.middle, 3.98, WALL + 0.06, DEEP).box(4.7, 0.1, 0.22, side * BOARD.middle, 3.9, WALL + 0.08, BRASS).box(4.7, 0.1, 0.22, side * BOARD.middle, 6.62, WALL + 0.08, BRASS);
    for (const e of [-1, 1]) m.box(0.09, 2.72, 0.2, side * BOARD.middle + e * 2.32, 3.94, WALL + 0.08, BRASS);
    for (const k of [-1, 0, 1]) {
      const x = side * BOARD.middle + k * BOARD.step;
      m.tube([[x, 6.66, WALL + 0.1], [x, 6.98, WALL + 0.4], [x, 6.86, WALL + 0.78]], 0.022, INK, 10).mesh(new THREE.ConeGeometry(0.13, 0.17, 14, 1, true).rotateX(0.7), x, 6.8, WALL + 0.8, ROSE);
    }
  }
  // The doorway: a frame, and the dark behind it is drawn on its own
  for (const side of [-1, 1]) m.box(0.16, 2.72, 0.34, side * (DOOR.half + 0.08), 0.18, WALL + 0.06, BRASS);
  m.box(2.72, 0.2, 0.34, 0, DOOR.high + 0.2, WALL + 0.06, BRASS);
  // The tall sign in the middle
  m.box(1.7, 6.55, 0.9, 0, 3.6, WALL + 0.02, DEEP).box(1.36, 6.2, 0.1, 0, 3.8, WALL + 0.44, INK);
  for (const side of [-1, 1]) m.box(0.12, 6.9, 0.98, side * 0.88, 3.6, WALL + 0.02, BRASS).cylinder(0.05, 0.05, 1.1, side * 0.5, 10.1, WALL, BRASS, 8);
  m.box(1.9, 0.14, 1.04, 0, 10.12, WALL + 0.02, BRASS).cylinder(0.045, 0.07, 1.8, 0, 10.2, WALL, BRASS, 8).ball(0.13, 0, 12.05, WALL, ROSE);
  for (const line of strokes()) for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1]!, line[i]!];
    m.rod([a.x, a.y, a.z], [b.x, b.y, b.z], 0.075, ROSE, 0.075, 7);
  }
  // The roof over the entrance, with the words round its edge
  const { low, high, out, half } = EAVE;
  m.box(half * 2, high - low, out - WALL - 0.1, 0, low, (WALL + out) / 2, CREAM);
  for (const y of [low - 0.02, high - 0.05]) m.box(half * 2 + 0.16, 0.09, out - WALL, 0, y, (WALL + out) / 2 + 0.02, ROSE);
  // The ticket window, half a ring in front of the wall
  m.mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.05, 20, 1, false, -Math.PI / 2, Math.PI), BOOTH[0], 0.7, WALL + 0.05, ROSE);
  m.mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.09, 20, 1, false, -Math.PI / 2, Math.PI), BOOTH[0], 1.24, WALL + 0.05, BRASS);
  m.mesh(new THREE.CylinderGeometry(0.72, 0.68, 0.36, 20, 1, false, -Math.PI / 2, Math.PI), BOOTH[0], 2.42, WALL + 0.05, ROSE);
  for (const a of [-60, 0, 60]) m.at(BOOTH[0], 0, WALL + 0.05, a, (p) => p.box(0.035, 1.02, 0.035, 0, 1.24, 0.6, BRASS));
  m.box(0.3, 0.05, 0.12, BOOTH[0], 1.27, WALL + 0.72, INK);
  // The cases
  for (const x of CASES) m.box(CASE.w + 0.2, CASE.h + 0.2, 0.12, x, CASE.y - CASE.h / 2 - 0.1, WALL + 0.12, BRASS).box(CASE.w + 0.04, CASE.h + 0.04, 0.02, x, CASE.y - CASE.h / 2 - 0.02, WALL + 0.18, INK);
  // Sahan's favourites, in a small cabinet of their own
  m.box(0.92, 1.3, 0.24, SHELF[0], 0.88, SHELF[2], BRASS).box(0.8, 1.16, 0.04, SHELF[0], 0.95, SHELF[2] + 0.12, DEEP);
  // Steps, and a rope on both sides of the carpet
  m.box(9.4, 0.09, 2.6, 0, 0, WALL + 1.2, STEP).box(8.4, 0.09, 2.1, 0, 0.09, WALL + 1, STEP);
  for (const side of [-1, 1]) {
    for (const z of [WALL + 2.55, WALL + 3.8]) m.cylinder(0.14, 0.17, 0.05, side * 1.25, 0, z, BRASS, 14).cylinder(0.028, 0.028, 0.85, side * 1.25, 0, z, BRASS, 8).ball(0.06, side * 1.25, 0.88, z, BRASS);
    m.tube([[side * 1.25, 0.8, WALL + 2.55], [side * 1.25, 0.55, WALL + 3.17], [side * 1.25, 0.8, WALL + 3.8]], 0.032, ROSE, 14);
    // Something green in a tub
    m.cylinder(0.34, 0.27, 0.5, side * 5.35, 0, WALL + 0.95, ROSE, 16).bush(0.5, side * 5.35, 0.9, WALL + 0.95, '#4d8a45', 110);
  }
}

/** One leaf of the doors, hung at x 0. */
const leaf = (side: number) => (m: Massing) => {
  const x = -side * DOOR.half * 0.5;
  const w = DOOR.half - 0.02;
  for (const [y, h] of [[0, 0.32], [1.06, 0.12], [DOOR.high - 0.2, 0.18]] as const) m.box(w, h, 0.07, x, y, 0, ROSE);
  for (const e of [-1, 1]) m.box(0.12, DOOR.high, 0.07, x + e * (w / 2 - 0.06), 0, 0, ROSE);
  // Handles on both faces, with a plate behind each, and a brass foot
  for (const z of [-0.085, 0.085]) {
    m.rod([-side * (w - 0.06), 0.85, z], [-side * (w - 0.06), 1.55, z], 0.022, BRASS);
    for (const y of [0.9, 1.5]) m.rod([-side * (w - 0.06), y, 0], [-side * (w - 0.06), y, z], 0.014, BRASS);
  }
  m.box(w - 0.02, 0.2, 0.09, x, 0.04, 0, BRASS);
};

export interface Front {
  group: THREE.Group;
  /** `glow` runs from 0 by day to 1 at night. */
  move(seconds: number, glow: number): void;
  /** The lights go out and come on again one by one, starting after `wait` seconds. */
  wakeUp(wait: number): void;
  /** 0 is shut, 1 is open. */
  doors(open: number): void;
  /** How much of the ticket has come out of the window. */
  ticket(share: number): void;
  hang(list: Listings): void;
  /** What a ray in the cinema's own measures hits. */
  near(ray: THREE.Ray): { film: string } | 'boards' | 'booth' | 'shelf' | null;
  /** The case someone points at or picked. */
  pick(film: string | null): void;
}

export function buildFront(make: (draw: (m: Massing) => void) => THREE.Group, changed: () => void): Front {
  const group = new THREE.Group();
  const own = { uTime: { value: 0 }, uFrom: { value: -100 }, uGlow: { value: 0 }, uHeight: { value: 800 } };

  /* the bulbs */
  const spots: { at: THREE.Vector3; order: number; chase: number; size: number; colour: number }[] = [];
  const lines = strokes();
  const lengths = lines.map((l) => l.slice(1).reduce((n, p, i) => n + p.distanceTo(l[i]!), 0));
  const all = lengths.reduce((a, b) => a + b, 0);
  let done = 0;
  lines.forEach((line, n) => {
    const count = Math.max(2, Math.round(lengths[n]! / 0.155));
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 1; i < line.length; i++) path.add(new THREE.LineCurve3(line[i - 1]!, line[i]!));
    for (let i = 0; i <= count; i++) spots.push({ at: path.getPoint(i / count).setZ(LETTER.z + 0.085), order: 0.05 + 0.55 * ((done + (lengths[n]! * i) / count) / all), chase: -1, size: 0.042, colour: 0xffdf94 });
    done += lengths[n]!;
  });
  // Round the edge of the roof over the doors: these run
  const { low, high, out, half } = EAVE;
  const edge: THREE.Vector3[] = [];
  for (let z = WALL + 0.2; z < out; z += 0.24) edge.push(new THREE.Vector3(-half - 0.09, 0, z));
  for (let x = -half; x <= half + 0.01; x += 0.239) edge.push(new THREE.Vector3(x, 0, out + 0.03));
  for (let z = out - 0.12; z > WALL + 0.1; z -= 0.24) edge.push(new THREE.Vector3(half + 0.09, 0, z));
  edge.forEach((p, i) => [low + 0.025, high - 0.005].forEach((y, r) => spots.push({ at: p.clone().setY(y), order: 0.6 + (0.25 * i) / edge.length, chase: (i + r) % 4, size: 0.05, colour: 0xffd27a })));
  // And under it, in rows
  for (let x = -3.9; x <= 3.91; x += 0.78) for (const z of [WALL + 0.45, WALL + 0.95, WALL + 1.45]) spots.push({ at: new THREE.Vector3(x, low - 0.05, z), order: 0.85 + Math.abs(x) * 0.02, chase: -1, size: 0.055, colour: 0xffe6b0 });
  // Lamps over the boards
  for (const side of [-1, 1]) for (const k of [-1, 0, 1]) spots.push({ at: new THREE.Vector3(side * BOARD.middle + k * BOARD.step, 6.74, WALL + 0.84), order: 0.9, chase: -1, size: 0.07, colour: 0xfff0cf });

  const lit = /* glsl */ `
    uniform float uTime; uniform float uFrom; uniform float uGlow;
    attribute vec4 how; attribute vec3 tint; varying vec3 vTint;
    float shining() {
      float t = uTime - uFrom - how.x * 2.6;
      // Each one stutters before it stays on
      float on = t < 0.0 ? 0.0 : t < 0.34 ? step(0.5, fract(sin(floor(t * 26.0) * 12.9 + how.w * 78.2) * 437.5)) : 1.0;
      float run = how.y < -0.5 ? 1.0 : 0.3 + 0.7 * step(mod(floor(uTime * 5.0) - how.y, 4.0), 1.5);
      return on * run;
    }`;
  const how = new Float32Array(spots.length * 4);
  const tint = new Float32Array(spots.length * 3);
  const at = new Float32Array(spots.length * 3);
  spots.forEach((s, i) => {
    how.set([s.order, s.chase, s.size, (i * 0.618) % 1], i * 4);
    new THREE.Color(s.colour).toArray(tint, i * 3);
    s.at.toArray(at, i * 3);
  });
  const ball = new THREE.InstancedBufferGeometry().copy(new THREE.IcosahedronGeometry(1, 1) as unknown as THREE.InstancedBufferGeometry);
  ball.instanceCount = spots.length;
  ball.setAttribute('how', new THREE.InstancedBufferAttribute(how, 4)).setAttribute('tint', new THREE.InstancedBufferAttribute(tint, 3)).setAttribute('spot', new THREE.InstancedBufferAttribute(at, 3));
  const bulbs = new THREE.Mesh(ball, new THREE.ShaderMaterial({
    uniforms: own,
    vertexShader: `${lit} attribute vec3 spot; void main() { vTint = mix(vec3(0.42, 0.36, 0.27), tint * 1.15, shining()); gl_Position = projectionMatrix * modelViewMatrix * vec4(position * how.z + spot, 1.0); }`,
    fragmentShader: 'varying vec3 vTint; void main() { gl_FragColor = vec4(vTint, 1.0);\n#include <colorspace_fragment>\n}',
  }));
  bulbs.frustumCulled = false;
  const dots = new THREE.BufferGeometry();
  dots.setAttribute('position', new THREE.BufferAttribute(at, 3)).setAttribute('how', new THREE.BufferAttribute(how, 4)).setAttribute('tint', new THREE.BufferAttribute(tint, 3));
  const halos = new THREE.Points(dots, new THREE.ShaderMaterial({
    uniforms: own, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `${lit} uniform float uHeight; void main() {
      vec4 p = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * p;
      // A bulb gives as much light in total, however far away it is
      gl_PointSize = clamp(how.z * 11.0 * projectionMatrix[1][1] * uHeight * 0.5 / -p.z, 1.5, 90.0);
      vTint = tint * shining() * mix(0.05, 0.36, uGlow) * smoothstep(1.0, 6.0, -p.z);
    }`,
    fragmentShader: 'varying vec3 vTint; void main() { float s = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0); gl_FragColor = vec4(vTint * s * s, 1.0); }',
  }));
  halos.frustumCulled = false;
  halos.renderOrder = 4;
  const size = new THREE.Vector2();
  halos.onBeforeRender = (r) => void (own.uHeight.value = r.getDrawingBufferSize(size).y);
  group.add(bulbs, halos);

  /* the posters, which have light behind them */
  const glass = (map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, order: number) => {
    const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.userData.order = order;
    group.add(mesh);
    return mesh;
  };
  const cases = FILMS.slice(0, CASES.length).map((film, i) => {
    const mesh = glass(sheet(POSTER.w, POSTER.h, (c) => paintFilm(c, film), changed), CASE.w, CASE.h, CASES[i]!, CASE.y, WALL + 0.195, 0.55 + i * 0.12);
    return { film: film.id, mesh, hot: 0 };
  });
  const boards = [-1, 1].flatMap((side) => [-1, 0, 1].map((k) => glass(new THREE.Texture(), BOARD.w, BOARD.h, side * BOARD.middle + k * BOARD.step, BOARD.y, WALL + 0.14, 0.9)));
  boards.forEach((b) => (b.visible = false));
  const loader = new THREE.TextureLoader().setCrossOrigin('anonymous');
  let hung = 0;
  const hang = (list: Listings) => {
    const mine = ++hung;
    [list.now, list.soon].forEach((films, side) => [0, 1, 2].forEach((k) => {
      const film = films[k];
      const board = boards[side * 3 + k]!;
      if (!film) return void (board.visible = false);
      const put = (map: THREE.Texture) => {
        if (mine !== hung) return map.dispose();
        board.material.map?.dispose();
        board.material.map = map;
        board.visible = true;
        changed();
      };
      const painted = () => put(sheet(POSTER.w, POSTER.h, (c) => paintShowing(c, film, side * 4 + k), changed));
      if (!film.poster) return painted();
      loader.load(film.poster, (map) => {
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        put(map);
      }, undefined, painted);
    }));
  };

  /* the words round the roof over the doors, and the spines in the cabinet */
  const words = sheet(2048, 128, (c) => {
    const d = c.getContext('2d')!;
    d.fillStyle = '#fff6dd';
    d.fillRect(0, 0, 2048, 128);
    d.fillStyle = 'rgb(60 40 20 / 0.16)';
    for (const y of [10, 116]) d.fillRect(0, y, 2048, 3);
    d.textAlign = 'center';
    d.textBaseline = 'middle';
    d.font = '700 82px "Hanken Grotesk Variable", system-ui, sans-serif';
    d.letterSpacing = '7px';
    d.fillStyle = '#1c2029';
    d.fillText(`NOW SHOWING: ${FILMS[0]!.title.toUpperCase()}`, 1024, 68, 1900);
  }, changed);
  const strip = glass(words, half * 2 - 0.1, 0.5, 0, (low + high) / 2, out - 0.02, 0.62);
  const spines = sheet(400, 580, (c) => {
    const d = c.getContext('2d')!;
    d.fillStyle = '#f7e6bd';
    d.fillRect(0, 0, 400, 580);
    d.fillStyle = '#8a5a34';
    d.fillRect(0, 262, 400, 18);
    d.fillRect(0, 552, 400, 28);
    const tones = ['#1f5f66', '#a8322c', '#27406e', '#c98a2b', '#20242c', '#7f2a6b'];
    for (const [row, y] of [262, 552].entries()) for (let i = 0; i < 8; i++) {
      const tall = 190 + ((i * 53 + row * 31) % 48);
      d.fillStyle = tones[(i * 5 + row) % 6]!;
      d.fillRect(22 + i * 45, y - tall, 39, tall);
      d.fillStyle = 'rgb(255 244 220 / 0.85)';
      d.fillRect(36 + i * 45, y - tall + 26, 11, tall - 76);
    }
  }, changed);
  glass(spines, 0.76, 1.1, SHELF[0], SHELF[1] - 0.03, SHELF[2] + 0.145, 0.8);

  /* the ticket office behind the window: a lit wall with rolls of tickets and a clock */
  const office = sheet(512, 460, (c) => {
    const d = c.getContext('2d')!;
    const warm = d.createRadialGradient(256, 90, 20, 256, 200, 380);
    warm.addColorStop(0, '#ffe2a6');
    warm.addColorStop(1, '#a8612f');
    d.fillStyle = warm;
    d.fillRect(0, 0, 512, 460);
    d.fillStyle = 'rgb(90 40 20 / 0.16)';
    for (let x = 0; x < 512; x += 32) d.fillRect(x, 0, 3, 460);
    d.fillStyle = '#5d3a24';
    d.fillRect(0, 296, 512, 14);
    for (const [i, tone] of ['#c8413f', '#1f5f66', '#c98a2b', '#27406e', '#7f2a6b'].entries()) {
      const x = 74 + i * 91;
      d.fillStyle = tone;
      d.beginPath();
      d.arc(x, 256, 38, 0, Math.PI * 2);
      d.fill();
      d.fillStyle = '#fff1cf';
      d.beginPath();
      d.arc(x, 256, 13, 0, Math.PI * 2);
      d.fill();
    }
    d.fillStyle = '#5d3a24';
    d.beginPath();
    d.arc(256, 118, 54, 0, Math.PI * 2);
    d.fill();
    d.fillStyle = '#fff8e6';
    d.beginPath();
    d.arc(256, 118, 45, 0, Math.PI * 2);
    d.fill();
    d.strokeStyle = '#3a2418';
    d.lineWidth = 6;
    d.lineCap = 'round';
    d.beginPath();
    d.moveTo(236, 100);
    d.lineTo(256, 118);
    d.lineTo(284, 98);
    d.stroke();
  }, changed);
  glass(office, 1.22, 1.12, BOOTH[0], 1.86, WALL + 0.115, 0.75);

  /* the doors, and what can be seen between them */
  // A foyer, painted by following each line of sight into a box behind the wall, so it has depth without being built
  const foyer = { uGlow: own.uGlow };
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(DOOR.half * 2, DOOR.high), new THREE.ShaderMaterial({
    uniforms: foyer,
    vertexShader: 'varying vec3 vAt; varying vec3 vEye; void main() { vAt = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vAt; varying vec3 vEye; uniform float uGlow;
    const vec3 ROOM = vec3(2.1, ${(DOOR.high / 2).toFixed(2)}, 5.0);
    float band(float v, float at, float half_) { return smoothstep(half_, half_ * 0.7, abs(v - at)); }
    void main() {
      vec3 way = normalize(vAt - vEye);
      // How far to the side walls, the floor or ceiling, and the end
      vec3 far = vec3((sign(way.x) * ROOM.x - vAt.x) / way.x, (sign(way.y) * ROOM.y * (way.y > 0.0 ? 1.12 : 1.0) - vAt.y) / way.y, -ROOM.z / min(way.z, -0.0001));
      float t = min(far.x, min(far.y, far.z));
      vec3 p = vAt + way * t;
      float deep = -p.z / ROOM.z;
      vec3 col;
      if (t == far.z) {
        // Curtains at the end, with the way into the hall between them
        float fold = 0.5 + 0.5 * sin(p.x * 26.0);
        col = mix(vec3(0.30, 0.02, 0.025), vec3(0.62, 0.07, 0.07), fold) * (0.55 + 0.45 * smoothstep(-1.2, 1.2, p.y));
        col = mix(col, vec3(0.05, 0.02, 0.02), band(p.x, 0.0, 0.34) * step(p.y, 0.62));
        col = mix(col, vec3(0.72, 0.5, 0.2), band(p.y, 0.86, 0.07));
      } else if (t == far.y && way.y < 0.0) {
        float lane = band(p.x, 0.0, 0.78);
        col = mix(vec3(0.20, 0.10, 0.06), vec3(0.50, 0.05, 0.06), lane);
        col = mix(col, vec3(0.66, 0.45, 0.18), band(abs(p.x), 0.7, 0.03));
      } else if (t == far.y) {
        // Round lamps in the ceiling
        vec2 q = vec2(p.x, fract(p.z * 0.8) / 0.8 - 0.62);
        col = vec3(0.34, 0.24, 0.16) + vec3(1.0, 0.82, 0.5) * (smoothstep(0.24, 0.2, length(q)) * 1.1 + 0.18 * smoothstep(0.9, 0.0, length(q)));
      } else {
        // Green walls with a brass rail, and a lit poster frame now and then
        float z = fract(p.z * 0.6);
        col = mix(vec3(0.05, 0.19, 0.17), vec3(0.03, 0.10, 0.10), step(p.y, -0.42));
        col = mix(col, vec3(0.72, 0.5, 0.2), band(p.y, -0.42, 0.03));
        float frame = band(z, 0.5, 0.26) * band(p.y, 0.32, 0.56);
        float sheet = band(z, 0.5, 0.22) * band(p.y, 0.32, 0.49);
        col = mix(col, vec3(0.62, 0.42, 0.16), frame);
        col = mix(col, 0.5 + 0.45 * cos(vec3(0.2, 2.0, 3.6) + floor(p.z * 0.6) * 2.1 + step(p.y, 0.1) * 1.6 + way.x), sheet * 0.85);
      }
      // Warm and brighter towards the lamps, and a little darker by day, when the street is bright
      col *= mix(vec3(1.0, 0.86, 0.66), vec3(0.95, 0.74, 0.5), deep) * mix(1.0, 0.72, deep) * mix(0.8, 1.05, uGlow);
      gl_FragColor = vec4(col, 1.0);\n#include <colorspace_fragment>\n}`,
  }));
  inside.position.set(0, 0.2 + DOOR.high / 2, WALL + 0.012);
  group.add(inside);
  // Clear glass in both leaves, with the street mirrored in a slant across it
  const pane = new THREE.ShaderMaterial({
    uniforms: { uGlow: own.uGlow }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vAt; varying vec3 vWay; varying vec3 vFace; void main() { vAt = uv; vec4 p = modelMatrix * vec4(position, 1.0); vWay = p.xyz - cameraPosition; vFace = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `varying vec2 vAt; varying vec3 vWay; varying vec3 vFace; uniform float uGlow; void main() {
      float slant = vAt.x * 0.45 + vAt.y + dot(normalize(vWay), vec3(0.8, 0.0, 0.3));
      float shine = smoothstep(0.55, 0.75, fract(slant)) * smoothstep(0.98, 0.9, fract(slant));
      float edge = pow(1.0 - abs(dot(normalize(vWay), normalize(vFace))), 3.0);
      vec3 sky = mix(vec3(0.80, 0.90, 0.95), vec3(0.95, 0.72, 0.42), uGlow);
      gl_FragColor = vec4(sky, clamp(0.07 + shine * 0.13 + edge * 0.5, 0.0, 0.7) * mix(1.0, 0.6, uGlow));\n#include <colorspace_fragment>\n}`,
  });
  // The red carpet, swept clear of snow
  const red = underLamps(new THREE.MeshStandardMaterial({ color: CARPET, roughness: 1 }), 0);
  for (const [y, h, d, z] of [[0.18, 0.025, 2.2, 1.06], [0.09, 0.025, 0.5, 2.3], [0, 0.04, 1.5, 3.2]] as const) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.1, h, d), red);
    strip.position.set(0, y + h / 2, WALL + z);
    strip.receiveShadow = true;
    group.add(strip);
  }
  const leaves = [-1, 1].map((side) => {
    const door = make(leaf(side));
    door.position.set(side * DOOR.half, 0.2, WALL + 0.1);
    const clear = new THREE.Mesh(new THREE.PlaneGeometry(DOOR.half - 0.24, DOOR.high - 0.5), pane);
    clear.position.set(-side * DOOR.half * 0.5, 0.3 + (DOOR.high - 0.5) / 2, 0);
    clear.renderOrder = 3;
    door.add(clear);
    group.add(door);
    return { door, side };
  });

  /* the ticket, which comes out of the slot */
  const printed = sheet(192, 336, (c) => {
    const d = c.getContext('2d')!;
    d.fillStyle = '#f3dfb4';
    d.fillRect(0, 0, 192, 336);
    d.fillStyle = '#b3322f';
    d.fillRect(16, 60, 160, 96);
    d.fillStyle = '#fff1cf';
    d.textAlign = 'center';
    d.font = '600 40px "Hanken Grotesk", sans-serif';
    d.fillText('Admit', 96, 104);
    d.fillText('one', 96, 142);
    d.fillStyle = '#4a1712';
    d.font = '600 30px "Hanken Grotesk", sans-serif';
    d.fillText('Row C', 96, 212);
    d.fillText('Seat 5', 96, 248);
    for (let x = 8; x < 192; x += 16) d.fillRect(x, 280, 8, 3);
  }, changed);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.42).translate(0, -0.21, 0), new THREE.MeshBasicMaterial({ map: printed, side: THREE.DoubleSide }));
  paper.position.set(BOOTH[0], 1.31, WALL + 0.785);
  paper.visible = false;
  group.add(paper);

  let from = -100;
  let last = 0;
  let picked: string | null = null;
  const shades = group.children.filter((o): o is THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> => o.userData.order !== undefined);
  return {
    group,
    hang,
    wakeUp: (wait) => void (from = last + wait),
    move(s, glow) {
      // The first pictures after a rest must not play a wake-up that is long over
      last = s;
      own.uTime.value = s;
      own.uFrom.value = from;
      own.uGlow.value = glow;
      for (const mesh of shades) {
        const t = s - from - (mesh.userData.order as number) * 2.6;
        const on = t < 0 ? 0 : t < 0.4 ? (Math.sin(t * 61 + mesh.position.x * 9) > 0 ? 0.9 : 0.25) : 1;
        const one = cases.find((c) => c.mesh === mesh);
        if (one) one.hot += ((picked === one.film ? 1 : 0) - one.hot) * 0.14;
        mesh.material.color.setScalar(THREE.MathUtils.lerp(0.3 - 0.12 * glow, 0.93, on) + 0.12 * (one?.hot ?? 0));
        if (one) mesh.scale.setScalar(1 + 0.035 * one.hot);
      }
    },
    doors(open) {
      leaves.forEach(({ door, side }) => (door.rotation.y = side * open * 1.72));
    },
    ticket(share) {
      paper.visible = share > 0;
      paper.scale.y = Math.max(0.001, share);
      paper.rotation.x = -0.24;
    },
    near(ray) {
      const on = new THREE.Vector3();
      const box = new THREE.Box3();
      const hit = (x: number, y: number, z: number, w: number, h: number, d = 0.3) => !!ray.intersectBox(box.setFromCenterAndSize(new THREE.Vector3(x, y, z), new THREE.Vector3(w, h, d)), on);
      for (const [i, c] of cases.entries()) if (hit(CASES[i]!, CASE.y, WALL + 0.15, CASE.w + 0.2, CASE.h + 0.2)) return { film: c.film };
      if (hit(BOOTH[0], 1.6, WALL + 0.35, 1.4, 2, 0.8)) return 'booth';
      if (hit(...SHELF, 0.92, 1.3)) return 'shelf';
      for (const side of [-1, 1]) if (hit(side * BOARD.middle, 5.3, WALL + 0.1, 4.6, 2.8)) return 'boards';
      return null;
    },
    pick: (film) => void (picked = film),
  };
}
