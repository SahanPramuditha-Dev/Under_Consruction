import * as THREE from 'three';
import { LIGHT, Massing } from '../massing';
import type { Plane } from '../../blackbird';
import { finished, type Finish } from '../surfaces';
import { jetRoom, SHINE, ENGINE, glowPicture, STANDS, type Jet } from './jet';

/*
 * The hangar one level below the secret lair, in metres. The jet stands on a platform in the middle with its nose to -x.
 * The lamps under the roof come on one row after another, from the tail to the nose.
 */

const { clamp, degToRad, lerp, smoothstep } = THREE.MathUtils;
export const HALL = { x: 34, z: 19, high: 12.5 } as const;
/** The platform that carries the jet up. */
export const DECK = { x: 18.2, z: 10.2 } as const;
export const ROWS = 7;
const MOON = new THREE.Color(0.62, 0.74, 1);
const rowAt = (i: number) => 27 - i * 9;

const CONCRETE = '#5d626b';
const PALE = '#787e88';
const IRON = '#2b3038';
const STEEL = '#8a929e';
const INK = '#15171c';
const YELLOW = '#d9a636';
const RED = '#b3372c';
const BLUE = '#2f5d86';
/** The lower hangar is newer: darker walls, and red where the other one is yellow. */
const [SLATE, ASH, SIGNAL] = ['#3b414c', '#565e6a', '#c2452e'];
const finish: Finish = { bevel: 0.03, plain: 0.2, colours: { [CONCRETE]: 'stone', [PALE]: 'stone', [IRON]: 'metal', [STEEL]: 'metal', [INK]: 'paint', [YELLOW]: 'paint', [RED]: 'gloss', [BLUE]: 'paint', [SLATE]: 'stone', [ASH]: 'stone', [SIGNAL]: 'paint' } };

export type PartId = 'cockpit' | 'spike' | 'skin' | 'cameras' | 'fuel' | 'burner' | 'nose' | 'intake' | 'scramjet' | 'fins';
export interface Part {
  id: PartId;
  name: string;
  at: THREE.Vector3;
  eye: THREE.Vector3;
  look: THREE.Vector3;
}
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** What can be looked at, going round the jet from its nose. */
export const PARTS: Record<Plane, Part[]> = { blackbird: [
  { id: 'cameras', name: 'Cameras', at: v(-9.4, 1.75, 1.7), eye: v(-13.6, 1.25, 6.4), look: v(-8.9, 2.0, 0.9) },
  { id: 'cockpit', name: 'Cockpit', at: v(-9.7, 3.9, 0), eye: v(-14.6, 4.7, 4.4), look: v(-9.6, 3.05, 0) },
  { id: 'spike', name: 'Engine spike', at: v(-1.3, 2.9, 4.7), eye: v(-8.2, 2.4, 9.4), look: v(-0.4, 2.2, 4.5) },
  { id: 'skin', name: 'Titanium skin', at: v(2.2, 3.4, 0.9), eye: v(1.6, 7.6, 10.4), look: v(3.6, 2.7, 1.6) },
  { id: 'burner', name: 'Afterburner', at: v(13.6, 2.7, 4.7), eye: v(21.4, 2.7, 9.2), look: v(13, 2.35, 4.4) },
  { id: 'fuel', name: 'Fuel leak', at: v(5.6, 1.5, -2.0), eye: v(9.4, 1.7, -12.4), look: v(4.6, 0.9, -1.8) },
], darkstar: [
  { id: 'nose', name: 'Nose', at: v(-14.6, 2.7, 0), eye: v(-20.6, 2.5, 6.4), look: v(-13.2, 2.3, 0) },
  { id: 'cockpit', name: 'Cockpit', at: v(-10.1, 3.7, 0), eye: v(-15, 4.7, 4.4), look: v(-9.8, 3.0, 0) },
  { id: 'intake', name: 'Air intake', at: v(0.4, 1.5, 2.4), eye: v(-7.4, 1.35, 7.4), look: v(0.6, 1.75, 1.2) },
  { id: 'fins', name: 'Fins', at: v(12.2, 5.2, 3.9), eye: v(18.4, 5.4, 11.8), look: v(11.2, 3.3, 2.4) },
  { id: 'scramjet', name: 'Scramjets', at: v(14.2, 1.9, 1.3), eye: v(22, 2.9, 6.2), look: v(13.6, 1.9, 0.4) },
] };

/** Where fuel falls from the seams. */
const LEAKS = [[4.6, -1.9], [6.9, -2.8], [1.6, -0.7], [3.4, 2.1], [9.2, 1.2], [7.6, 3.3]] as const;

function hall(m: Massing, dark: boolean) {
  const [wall, panel, yellow] = dark ? [SLATE, ASH, SIGNAL] : [CONCRETE, PALE, YELLOW];
  const { x, z, high } = HALL;
  // Walls in panels between the ribs
  for (const side of [1, -1]) {
    m.box(x * 2, high, 0.5, 0, 0, side * (z + 0.3), wall);
    m.box(x * 2, 1.1, 0.24, 0, 0, side * (z - 0.02), panel).box(x * 2, 0.16, 0.3, 0, 1.1, side * (z - 0.04), yellow);
    for (const [y, r, c] of [[4.2, 0.16, STEEL], [4.75, 0.1, RED], [5.15, 0.07, STEEL], [8.7, 0.24, IRON]] as const) m.rod([-x, y, side * (z - 0.35)], [x, y, side * (z - 0.35)], r, c, r, 12);
    for (let i = 0; i < 9; i++) m.box(4.2, 2.2, 0.08, -x + 4 + i * 7.5, 1.7, side * (z + 0.02), i % 2 ? wall : panel);
  }
  for (const end of [1, -1]) {
    m.box(0.5, high, z * 2, end * (x + 0.3), 0, 0, wall);
    for (let i = -4; i <= 4; i++) m.box(0.16, high, 0.3, end * (x - 0.05), 0, i * 4.4, IRON);
  }
  // Ribs that carry the roof: a post on each side and a lattice girder between them
  for (let i = 0; i <= 8; i++) {
    const at = -x + 1 + i * ((x * 2 - 2) / 8);
    for (const side of [1, -1]) {
      m.box(0.7, high - 1.2, 0.12, at, 0, side * (z - 0.3), IRON).box(0.12, high - 1.2, 0.7, at, 0, side * (z - 0.55), IRON).box(0.7, high - 1.2, 0.12, at, 0, side * (z - 0.85), IRON);
      m.rod([at, high - 3.4, side * (z - 0.7)], [at, high - 1.3, side * (z - 3.2)], 0.13, IRON);
    }
    // Nothing may be in the way over the platform
    const over = Math.abs(at) < DECK.x + 0.6;
    for (const side of over ? [1, -1] : [0]) for (const y of [high - 1.3, high - 0.3]) m.box(0.36, 0.2, over ? z - DECK.z - 0.5 : z * 2 - 0.6, at, y, side * (DECK.z + (z - DECK.z) / 2 + 0.1), IRON);
    for (let k = 0; k < 14; k++) {
      const a = -z + 1.2 + k * ((z * 2 - 2.4) / 14);
      if (over && Math.abs(a + (z - 1.2) / 14) < DECK.z) continue;
      const b = a + (z * 2 - 2.4) / 14;
      m.rod([at, k % 2 ? high - 0.25 : high - 1.2, a], [at, k % 2 ? high - 1.2 : high - 0.25, b], 0.05, STEEL, 0.05, 6);
    }
  }
  // Two narrow walks with a rail, high on the walls
  for (const side of [1, -1]) {
    m.box(x * 2 - 2, 0.1, 1.5, 0, 6.2, side * (z - 1.7), IRON);
    for (const y of [6.8, 7.3]) m.rod([-x + 1, y, side * (z - 2.42)], [x - 1, y, side * (z - 2.42)], 0.03, yellow, 0.03, 6);
    for (let i = 0; i <= 26; i++) m.rod([-x + 1 + i * 2.54, 6.2, side * (z - 2.42)], [-x + 1 + i * 2.54, 7.3, side * (z - 2.42)], 0.025, yellow, 0.025, 6);
  }
  // Cabinets, drums, tool carts and crates along the walls
  for (const [cx, cz, c] of [[-27, -16.4, RED], [-24.8, -16.6, RED], [20, -16.8, BLUE], [22.3, -16.5, BLUE], [-10, 16.8, RED], [26.6, 16.4, BLUE]] as const) {
    m.box(1.7, 1.5, 0.9, cx, 0.16, cz, c).box(1.76, 0.07, 0.96, cx, 1.66, cz, STEEL);
    for (let k = 0; k < 5; k++) m.box(1.56, 0.02, 0.92, cx, 0.4 + k * 0.25, cz, INK).box(0.5, 0.04, 0.98, cx, 0.5 + k * 0.25, cz, STEEL);
    for (const dx of [-0.7, 0.7]) for (const dz of [-0.35, 0.35]) m.mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 10).rotateX(Math.PI / 2), cx + dx, 0.08, cz + dz, INK);
  }
  for (const [cx, cz, c] of [[12.6, -17.2, BLUE], [13.5, -16.9, BLUE], [13.0, -16.2, yellow], [-18, 17.2, RED], [-17.1, 17.0, INK]] as const) m.turned([[0, 0], [0.4, 0], [0.42, 0.05], [0.4, 0.09], [0.4, 0.5], [0.42, 0.55], [0.4, 0.6], [0.4, 1.02], [0.42, 1.07], [0.37, 1.09], [0, 1.07]], cx, 0, cz, c, 24);
  for (const [cx, cz, w, h, d] of [[2, 17, 2.6, 1.6, 1.8], [4.6, 17.2, 1.8, 1.1, 1.5], [2.4, 17, 1.6, 2.6, 1.4]] as const) m.box(w, h, d, cx, 0, cz, INK).box(w + 0.04, 0.08, d + 0.04, cx, h * 0.8, cz, yellow);
  // Steps to the cockpit, rolled aside
  m.at(-25.5, 0, 14.6, 90, (p) => {
    for (let i = 0; i < 8; i++) p.box(0.34, 0.05, 1.2, 1.4 - i * 0.34, 0.25 + i * 0.27, 0, STEEL);
    for (const dz of [-0.62, 0.62]) p.rod([1.6, 0.16, dz], [-1.1, 2.3, dz], 0.05, yellow).rod([1.6, 1.1, dz], [-1.1, 3.25, dz], 0.03, yellow).rod([-1.1, 0.1, dz], [-1.1, 3.25, dz], 0.05, yellow).rod([1.6, 0.1, dz], [1.6, 1.1, dz], 0.03, yellow).rod([-2.1, 0.1, dz], [-2.1, 3.25, dz], 0.05, yellow).rod([-1.1, 3.25, dz], [-2.1, 3.25, dz], 0.03, yellow);
    p.box(1.1, 0.06, 1.3, -1.6, 2.3, 0, STEEL);
  });
  // The start cart: two big engines on wheels that turned the jet's engines, with its hose
  m.at(5.5, 0, 13.4, 6, (p) => {
    p.box(4.4, 1.3, 1.9, 0, 0.5, 0, yellow).box(2.6, 0.5, 1.5, -0.5, 1.8, 0, IRON).box(0.9, 0.9, 1.94, 1.5, 0.7, 0, INK);
    for (const dx of [-1.4, 1.4]) for (const dz of [-0.9, 0.9]) p.mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 22).rotateX(Math.PI / 2), dx, 0.42, dz, INK);
    for (let k = 0; k < 4; k++) for (const s of [-1, 1]) p.rod([-1.3 + k * 0.5, 2.25, s * 0.3], [-1.3 + k * 0.5, 2.7, s * 0.55], 0.07, STEEL);
  });
  m.tube([[4.4, 0.7, 12.2], [4.2, 0.12, 10.4], [3.4, 0.1, 8], [4.6, 0.12, 6.2], dark ? [3.6, 1.5, 2.3] : [4.2, 1.35, 4.9]], 0.09, INK, 40);
}

/** What is painted on the floor: the platform's edge and the lines to walk along. */
function floorPicture(dark: boolean) {
  const c = document.createElement('canvas');
  [c.width, c.height] = LIGHT ? [1024, 572] : [2048, 1144];
  const pen = c.getContext('2d')!;
  pen.scale(c.width / (HALL.x * 2), c.height / (HALL.z * 2));
  pen.translate(HALL.x, HALL.z);
  pen.fillStyle = '#23262b';
  pen.fillRect(-HALL.x, -HALL.z, HALL.x * 2, HALL.z * 2);
  let dice = 3;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) {
    const [x, z, r] = [(random() - 0.5) * 70, (random() - 0.5) * 40, 0.3 + random() * 3];
    const g = pen.createRadialGradient(x, z, 0, x, z, r);
    const a = random() * 0.09;
    g.addColorStop(0, random() > 0.5 ? `rgba(110,116,128,${a})` : `rgba(0,0,0,${a * 2})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    pen.fillStyle = g;
    pen.fillRect(x - r, z - r, r * 2, r * 2);
  }
  pen.strokeStyle = 'rgba(0,0,0,0.5)';
  pen.lineWidth = 0.05;
  for (let x = -30; x <= 30; x += 5) pen.strokeRect(x, -HALL.z, 0.001, HALL.z * 2);
  for (let z = -15; z <= 15; z += 5) pen.strokeRect(-HALL.x, z, HALL.x * 2, 0.001);
  // The platform is steel, with black and yellow round it
  const { x, z } = DECK;
  pen.fillStyle = '#1b1e23';
  pen.fillRect(-x, -z, x * 2, z * 2);
  pen.strokeStyle = 'rgba(140,150,165,0.16)';
  pen.lineWidth = 0.03;
  for (let k = -x + 1.4; k < x; k += 1.4) pen.strokeRect(k, -z, 0.001, z * 2);
  for (let k = -z + 1.7; k < z; k += 1.7) pen.strokeRect(-x, k, x * 2, 0.001);
  pen.save();
  pen.beginPath();
  pen.rect(-x - 0.7, -z - 0.7, x * 2 + 1.4, z * 2 + 1.4);
  pen.rect(-x, -z, x * 2, z * 2);
  pen.clip('evenodd');
  pen.fillStyle = '#0d0e11';
  pen.fillRect(-x - 1, -z - 1, x * 2 + 2, z * 2 + 2);
  pen.fillStyle = dark ? '#a83a27' : '#c4932c';
  for (let k = -60; k < 60; k += 1.4) {
    pen.beginPath();
    pen.moveTo(k, -z - 1);
    pen.lineTo(k + 0.7, -z - 1);
    pen.lineTo(k + 0.7 + (z * 2 + 2), z + 1);
    pen.lineTo(k + (z * 2 + 2), z + 1);
    pen.fill();
  }
  pen.restore();
  pen.strokeStyle = dark ? 'rgba(204,84,60,0.8)' : 'rgba(214,176,86,0.75)';
  pen.lineWidth = 0.14;
  pen.strokeRect(-x - 4, -z - 3.6, x * 2 + 8, z * 2 + 7.2);
  pen.fillStyle = 'rgba(222,226,232,0.6)';
  pen.save();
  pen.translate(-x - 1.9, 0);
  pen.rotate(Math.PI / 2);
  pen.font = '700 1.5px "Hanken Grotesk Variable", sans-serif';
  pen.textAlign = 'center';
  pen.fillText(dark ? 'DARKSTAR' : 'BLACKBIRD', 0, 0.5);
  pen.restore();
  // Under the jet it is dark
  pen.shadowColor = 'rgba(0,0,0,0.95)';
  pen.shadowBlur = 38 * (c.width / 2048);
  pen.shadowOffsetX = 4000;
  pen.fillStyle = '#000';
  for (let k = 0; k < 2; k++) {
    pen.beginPath();
    const off = -4000 / (c.width / (HALL.x * 2));
    (dark ? [[-15.4, 0], [-9, 1.1], [-1.5, 2.1], [6, 4.8], [10.6, 8.1], [12.7, 8.1], [12.2, 4.4], [14, 2.6], [14, -2.6], [12.2, -4.4], [12.7, -8.1], [10.6, -8.1], [6, -4.8], [-1.5, -2.1], [-9, -1.1]] : [[-15.4, 0], [-10, 1.3], [-3, 2.1], [0.2, 3.6], [0.2, 5.6], [3, 5.6], [9, 8.3], [12, 8.3], [13, 5.6], [13.2, 1.6], [15.4, 0], [13.2, -1.6], [13, -5.6], [12, -8.3], [9, -8.3], [3, -5.6], [0.2, -5.6], [0.2, -3.6], [-3, -2.1], [-10, -1.3]]).forEach(([a, b], i) => (i ? pen.lineTo(a! + off, b!) : pen.moveTo(a! + off, b!)));
    pen.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function sign(text: string, colour: string, w: number, h: number) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [w, h];
  const pen = c.getContext('2d')!;
  pen.fillStyle = colour;
  pen.font = `800 ${h * 0.82}px "Hanken Grotesk Variable", sans-serif`;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.fillText(text, w / 2, h * 0.54);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

const NOISE = /* glsl */ `
  float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }`;

export function buildHangar(jet: Jet, renderer: THREE.WebGLRenderer, plane: Plane = 'blackbird') {
  const dark = plane === 'darkstar';
  // Nothing drips from the Darkstar: its pools lie far away
  const leaks: readonly (readonly [number, number])[] = dark ? LEAKS.map(() => [900, 900] as const) : LEAKS;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020304);
  scene.fog = new THREE.Fog(0x05070b, 30, 95);
  const junk: { dispose(): void }[] = [];
  const paint = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }));
  const shape = new Massing(finish);
  hall(shape, dark);
  const walls = shape.build(paint, paint);
  walls.traverse((o) => (o.castShadow = o.receiveShadow = false));
  /** Everything that is also seen in the wet floor. */
  const room = new THREE.Group();
  room.add(walls);

  /* The roof, with the two doors over the platform */
  const lid = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.9 });
  const slab = (w: number, d: number, x: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, d), lid);
    mesh.position.set(x, HALL.high + 0.2, z);
    room.add(mesh);
    return mesh;
  };
  const beside = (HALL.z - DECK.z) / 2;
  for (const side of [1, -1]) {
    slab(HALL.x * 2, HALL.z - DECK.z, 0, side * (DECK.z + beside));
    slab(HALL.x - DECK.x, DECK.z * 2, side * (DECK.x + (HALL.x - DECK.x) / 2), 0);
  }
  const doors = [1, -1].map((side) => ({ mesh: slab(DECK.x, DECK.z * 2, (side * DECK.x) / 2, 0), side }));
  // Each door ends in a striped edge with a line of light, which shows from below how far they are open
  const stripes = (() => {
    const c = Object.assign(document.createElement('canvas'), { width: 32, height: 64 });
    const pen = c.getContext('2d')!;
    pen.fillStyle = '#0c0d10';
    pen.fillRect(0, 0, 32, 64);
    pen.fillStyle = '#d99b28';
    pen.beginPath();
    for (const [x, y] of [[0, 0], [32, 32], [32, 64], [0, 32]] as const) pen.lineTo(x, y);
    pen.fill();
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(1, 16);
    map.anisotropy = 8;
    return map;
  })();
  junk.push(stripes);
  const lip = new THREE.MeshBasicMaterial({ map: stripes, fog: false });
  const amber = new THREE.MeshBasicMaterial({ color: 0, fog: false });
  for (const { mesh, side } of doors) {
    const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.8, DECK.z * 2).rotateX(Math.PI / 2), lip);
    const light = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, DECK.z * 2), amber);
    edge.position.set(-side * (DECK.x / 2 - 0.45), -0.215, 0);
    light.position.set(-side * (DECK.x / 2 - 0.95), -0.24, 0);
    mesh.add(edge, light);
  }
  // Lights round the opening itself
  for (const side of [1, -1]) {
    const long = new THREE.Mesh(new THREE.BoxGeometry(DECK.x * 2, 0.1, 0.14), amber);
    long.position.set(0, HALL.high - 0.06, side * (DECK.z + 0.25));
    const short = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, DECK.z * 2 + 0.6), amber);
    short.position.set(side * (DECK.x + 0.25), HALL.high - 0.06, 0);
    room.add(long, short);
  }
  // The sky over it, with stars after dark
  const above = new THREE.ShaderMaterial({
    uniforms: { uOpen: { value: 0 }, uNight: { value: 0 }, uT: { value: 0 } }, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vAt; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vAt = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: /* glsl */ `
      uniform float uOpen, uNight, uT; varying vec3 vAt; ${NOISE}
      void main() {
        vec3 d = normalize(vAt - cameraPosition);
        float up = clamp(abs(d.y), 0.0, 1.0);
        vec3 c = mix(mix(vec3(0.52, 0.68, 0.88), vec3(0.13, 0.32, 0.66), up), mix(vec3(0.036, 0.05, 0.11), vec3(0.006, 0.01, 0.03), up), uNight);
        // Thin clouds that drift over it
        vec2 at = d.xz / (up + 0.25);
        float cloud = smoothstep(0.42, 0.85, n2(at * 2.6 + uT * 0.02) * 0.6 + n2(at * 6.1 - uT * 0.013) * 0.4);
        c = mix(c, mix(vec3(0.95), vec3(0.055, 0.07, 0.13), uNight), cloud * 0.5);
        vec2 q = at * 34.0, cell = floor(q);
        float star = smoothstep(0.16, 0.0, length(fract(q) - 0.25 - 0.5 * vec2(h2(cell + 5.0), h2(cell + 9.0)))) * step(0.9, h2(cell));
        c += star * uNight * (1.0 - cloud) * (0.35 + 0.65 * h2(cell + 2.0));
        gl_FragColor = vec4(c * uOpen, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const day = new THREE.Mesh(new THREE.PlaneGeometry(260, 260).rotateX(Math.PI / 2), above);
  day.position.y = HALL.high + 34;
  room.add(day);

  /* Rows of lamps */
  const strip = new THREE.BoxGeometry(0.42, 0.09, 6.4);
  const shaft = (() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -3.2, 0, 0, 3.2, 0, -9.5, -5.6, 0, -9.5, 5.6], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2));
    g.setIndex([0, 2, 1, 1, 2, 3]);
    return g;
  })();
  const spot = glowPicture();
  junk.push(spot, strip, shaft, paint);
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const lamp = new THREE.MeshBasicMaterial({ color: 0, fog: false });
    const beam = new THREE.ShaderMaterial({
      uniforms: { uOn: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uOn; varying vec2 vUv; void main() { float side = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x); gl_FragColor = vec4(vec3(0.62, 0.78, 1.0) * side * pow(vUv.y, 1.7) * 0.085 * uOn, 1.0); }',
    });
    for (const z of [-11.5, 0, 11.5]) {
      // The ones in the middle hang from the doors in the roof, so they move with them
      const mesh = new THREE.Mesh(strip, lamp);
      const [x, y] = [rowAt(i), HALL.high - 1.6];
      mesh.position.set(x, y, z);
      const light = new THREE.Mesh(shaft, beam);
      light.position.set(x, y, z);
      room.add(mesh, light);
      mesh.userData.middle = light.userData.middle = z === 0;
      if (!z) doors[x > 0 ? 0 : 1]!.mesh.userData.lamps = [...((doors[x > 0 ? 0 : 1]!.mesh.userData.lamps as THREE.Object3D[] | undefined) ?? []), mesh, light];
    }
    return { lamp, beam, on: 0, from: NaN };
  });

  // The name on the wall behind the nose, and beside the jet
  const plates = ([[dark ? 'SP10' : 'SP71', [HALL.x - 0.02, 6.6, 0], -Math.PI / 2, 9, 2.6, 'rgba(226,232,240,0.85)'], [dark ? 'MACH 10' : 'MACH 3', [4.1, 9.7, -HALL.z + 0.06], 0, 6.8, 1.5, 'rgba(226,232,240,0.5)']] as const).map(([text, at, turn, w, h, colour]) => {
    const map = sign(text, colour, 1024, Math.round((1024 * h) / w));
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
    mesh.position.set(...(at as [number, number, number]));
    mesh.rotation.y = turn;
    room.add(mesh);
    junk.push(map);
    return mesh;
  });
  // Warning lamps that turn when the platform moves
  const beacons = [[-DECK.x - 0.4, -DECK.z - 0.4], [-DECK.x - 0.4, DECK.z + 0.4], [DECK.x + 0.4, -DECK.z - 0.4], [DECK.x + 0.4, DECK.z + 0.4]].map(([x, z]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 14).translate(0, 0.25, 0), lid);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot, color: 0xffa21f, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.position.y = 0.62;
    foot.position.set(x!, 0, z!);
    foot.add(s);
    room.add(foot);
    return s;
  });
  // Lines of light along the walls of the lower hangar
  const line = new THREE.MeshBasicMaterial({ color: 0, fog: false });
  if (dark) for (const side of [1, -1]) for (const [y, h] of [[2.95, 0.06], [5.75, 0.04]] as const) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(HALL.x * 2, h, 0.05), line);
    mesh.position.set(0, y, side * (HALL.z - 0.92));
    room.add(mesh);
  }
  scene.add(room);

  /* The floor: polished concrete that shows everything a second time */
  const below = room.clone();
  below.scale.y = -1;
  scene.add(below);
  const holder = new THREE.Group();
  holder.position.y = STANDS;
  scene.add(holder);
  let twin: THREE.Group | null = null;
  const floorMap = floorPicture(dark);
  junk.push(floorMap);
  const ground = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: floorMap }, uLit: { value: 0 }, uRows: { value: new Array(ROWS).fill(0) }, uDay: { value: 0 }, uT: { value: 0 }, uFuel: { value: leaks.map(([x, z]) => new THREE.Vector2(x, z)) } },
    transparent: true,
    vertexShader: 'varying vec3 vAt; varying vec2 vUv; void main() { vAt = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap; uniform float uLit, uDay, uT; uniform float uRows[${ROWS}]; uniform vec2 uFuel[${LEAKS.length}];
      varying vec3 vAt; varying vec2 vUv; ${NOISE}
      void main() {
        vec3 c = texture2D(uMap, vUv).rgb;
        float light = 0.0;
        for (int i = 0; i < ${ROWS}; i++) { float d = (vAt.x - (27.0 - float(i) * 9.0)) / 6.5; light += uRows[i] * exp(-d * d); }
        vec2 q = max(abs(vAt.xz) - vec2(${DECK.x.toFixed(1)}, ${DECK.z.toFixed(1)}), 0.0);
        float day = uDay * exp(-dot(q, q) * 0.06);
        c *= light * vec3(1.0, 1.12, 1.3) * 1.15 + day * vec3(1.5, 1.42, 1.3) + 0.006;
        vec3 eye = normalize(cameraPosition - vAt);
        float flat_ = pow(1.0 - max(eye.y, 0.0), 3.0);
        // Smoother where it was mopped, and like a mirror where fuel lies
        float worn = n2(vAt.xz * 0.55) * 0.6 + n2(vAt.xz * 2.7) * 0.4;
        float mirror = mix(0.05, 0.62, flat_) * mix(0.55, 1.15, worn);
        float wet = 0.0;
        for (int i = 0; i < ${LEAKS.length}; i++) {
          vec2 d = vAt.xz - uFuel[i];
          float r = length(d) + (n2(d * 1.6 + float(i) * 7.0) - 0.5) * 0.7;
          float size = 0.62 + 0.3 * h2(uFuel[i]);
          float pool = smoothstep(size, size - 0.1, r);
          float beat = fract(uT * (0.55 + 0.13 * float(i)) + float(i) * 0.37);
          float ring = smoothstep(0.05, 0.0, abs(length(d) - beat * 0.6)) * (1.0 - beat) * pool;
          wet = max(wet, pool);
          c += ring * vec3(0.25, 0.3, 0.36) * light;
          c = mix(c, c * 0.45 + 0.05 * light * (0.5 + 0.5 * cos(6.283 * (r * 1.3 + vec3(0.0, 0.33, 0.67)))), pool);
        }
        mirror = mix(mirror, 0.3 + 0.6 * flat_, wet);
        gl_FragColor = vec4(c, 1.0 - clamp(mirror, 0.0, 0.92));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL.x * 2, HALL.z * 2).rotateX(-Math.PI / 2), ground);
  floor.renderOrder = 1;
  scene.add(floor);

  /* Mist that lies on the floor */
  const mist = Array.from({ length: LIGHT ? 3 : 5 }, (_, i) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uShow: { value: 0 }, uLit: { value: 0 }, uAt: { value: i } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vAt; varying float vNear; void main() { vAt = position; vec4 e = modelViewMatrix * vec4(position, 1.0); vNear = -e.z; gl_Position = projectionMatrix * e; }',
      fragmentShader: /* glsl */ `
        uniform float uT, uShow, uLit, uAt; varying vec3 vAt; varying float vNear; ${NOISE}
        void main() {
          vec2 p = vAt.xz * 0.16 + vec2(uT * 0.05 + uAt * 3.1, uT * 0.021 * (mod(uAt, 2.0) * 2.0 - 1.0) + uAt * 1.7);
          float a = n2(p) * 0.55 + n2(p * 2.3 + 4.0) * 0.3 + n2(p * 5.1 + uT * 0.06) * 0.15;
          a = smoothstep(0.42 + uAt * 0.035, 0.86, a) * uShow * smoothstep(0.6, 4.0, vNear);
          vec2 e = smoothstep(vec2(${HALL.x.toFixed(1)}, ${HALL.z.toFixed(1)}), vec2(${(HALL.x - 7).toFixed(1)}, ${(HALL.z - 5).toFixed(1)}), abs(vAt.xz));
          gl_FragColor = vec4(vec3(0.42, 0.55, 0.72) * (0.02 + 0.75 * uLit), a * e.x * e.y * 0.34);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(HALL.x * 2, HALL.z * 2).rotateX(-Math.PI / 2), m);
    mesh.position.y = 0.1 + i * 0.16;
    mesh.renderOrder = 3 + i;
    scene.add(mesh);
    return m;
  });

  /* Drops of fuel */
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 8, 6).scale(1, 1.7, 1), new THREE.MeshBasicMaterial({ color: 0xbcd0e6 }), LEAKS.length);
  drops.frustumCulled = false;
  scene.add(drops);

  /* Real lights: few, because most of what the jet shows is a reflection */
  const fill = new THREE.HemisphereLight(0x9db6d8, 0x1a1e26, 0);
  const lamp = new THREE.DirectionalLight(0xcfe0ff, 0);
  lamp.position.set(6, 20, 9);
  const backlight = new THREE.DirectionalLight(0x9fc2ff, 0);
  backlight.position.set(26, 7, -14);
  const sky = new THREE.DirectionalLight(0xfff0d8, 0);
  sky.position.set(-2, 30, 3);
  scene.add(fill, lamp, backlight, sky);

  const mirrored = jetRoom(renderer);
  junk.push(mirrored);

  const spin = new THREE.Object3D();
  return {
    scene, rows, holder,
    /** The jet comes in, and goes out again when it flies. */
    park() {
      holder.add(jet.group);
      jet.group.position.set(0, 0, 0);
      jet.group.rotation.set(0, 0, 0);
      jet.group.scale.setScalar(1);
      jet.wheels(1);
      jet.burn(0, 0);
      jet.lights(0, 0);
      jet.mirror(mirrored.texture, 0);
      jet.own(0, 1);
      if (twin) scene.remove(twin);
      twin = new THREE.Group();
      const copy = jet.group.clone();
      twin.add(copy);
      twin.scale.y = -1;
      twin.position.y = -STANDS;
      scene.add(twin);
    },
    /** `lift` is how far the platform has gone up, `open` how far the roof is open, and `night` how dark it is outside, all from 0 to 1. */
    set(s: number, { mist: thick, open, lift, warn, night = 1 }: { mist: number; open: number; lift: number; warn: number; night?: number }) {
      let lit = 0;
      rows.forEach((row, i) => {
        const t = Number.isNaN(row.from) ? -1 : s - row.from;
        row.on = t < 0 ? 0 : t < 0.06 ? 0.8 : t < 0.15 ? 0.15 : Math.min(1, 0.6 + (t - 0.15) * 1.3);
        lit += row.on / ROWS;
        row.lamp.color.setRGB(0.86, 0.94, 1.1).multiplyScalar(0.012 + 1.6 * row.on);
        row.beam.uniforms.uOn!.value = row.on;
        (ground.uniforms.uRows!.value as number[])[i] = row.on * (1 - 0.6 * open);
      });
      jet.materials.forEach((m) => (m.envMapIntensity = 0.05 + (SHINE - 0.05) * lit));
      line.color.setRGB(0.5, 0.56, 1).multiplyScalar(2.2 * lit);
      const bright = open * lerp(1, 0.2, night);
      fill.intensity = 0.012 + 0.9 * lit + 0.6 * bright;
      lamp.intensity = 1.5 * lit;
      // Even in the dark a little light draws its outline
      backlight.intensity = 0.35 + 0.6 * lit;
      sky.intensity = 5 * bright;
      sky.color.setRGB(1, 0.87, 0.69).lerp(MOON, night);
      plates.forEach((p) => p.material.color.setScalar(0.02 + 0.8 * lit));
      ground.uniforms.uT!.value = s;
      ground.uniforms.uDay!.value = bright;
      mist.forEach((m) => {
        m.uniforms.uT!.value = s;
        m.uniforms.uShow!.value = thick;
        m.uniforms.uLit!.value = clamp(lit + bright * 0.6, 0, 1);
      });
      doors.forEach(({ mesh, side }) => {
        const x = (side * DECK.x) / 2 + side * DECK.x * open;
        const by = x - mesh.position.x;
        mesh.position.x = x;
        (mesh.userData.lamps as THREE.Object3D[] | undefined)?.forEach((o) => (o.position.x += by));
      });
      above.uniforms.uOpen!.value = open > 0 ? 1 : 0;
      above.uniforms.uNight!.value = night;
      above.uniforms.uT!.value = s;
      amber.color.setRGB(1, 0.62, 0.22).multiplyScalar(0.03 + 1.5 * warn);
      lip.color.setScalar(0.06 + 0.5 * lit + 0.5 * warn);
      beacons.forEach((b, i) => {
        const k = warn * Math.max(0, Math.sin(s * 6 + i * 1.6)) ** 3;
        b.material.opacity = k;
        b.scale.setScalar(1 + 3.5 * k);
      });
      holder.position.y = STANDS + lift * 17;
      if (twin) twin.position.y = -holder.position.y;
      leaks.forEach(([x, z], i) => {
        const beat = (s * (0.55 + 0.13 * i) + i * 0.37 + 0.62) % 1;
        // They let go at the skin, fall, and make the ring that the floor draws
        const fall = clamp((beat - 0.35) / 0.27, 0, 1);
        spin.position.set(x, lerp(1.72, 0.02, fall * fall), z);
        spin.scale.setScalar(beat < 0.62 && lift < 0.01 ? smoothstep(beat, 0, 0.3) : 0.0001);
        spin.updateMatrix();
        drops.setMatrixAt(i, spin.matrix);
      });
      drops.instanceMatrix.needsUpdate = true;
      (drops.material as THREE.MeshBasicMaterial).color.setRGB(0.5, 0.6, 0.72).multiplyScalar(0.04 + lit);
    },
    dispose() {
      holder.remove(jet.group);
      if (twin) scene.remove(twin);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        for (const x of [m.material].flat()) (x as THREE.Material | undefined)?.dispose?.();
      });
      junk.forEach((x) => x.dispose());
    },
  };
}
export type Hangar = ReturnType<typeof buildHangar>;
export { ENGINE, degToRad };
