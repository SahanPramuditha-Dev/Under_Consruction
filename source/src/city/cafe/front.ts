import * as THREE from 'three';
import type { Board, Section } from '../../cafe';
import type { Story } from '../daily/front';
import { sheet } from '../cinema/posters';
import { cup, DARK_TEAK, homeFinish, INK, LEAF, LIGHT_LEAF, PAPER, pot, STEEL, TEAK } from '../furniture';
import { Massing } from '../massing';
import { type Finish, finished } from '../surfaces';
import { BOARD_SIZE, paintBoard, paintMenu, paintName, places } from './board';
import { type Bar, buildBar, clockwork, type Drink, POUR, type Vessel } from './drinks';
import { BOARD, BRASS, CEILING, DEEP, DOOR, FLOOR, FLOORING, FRAME, FRONT, GREEN, LEATHER, MARBLE, OAK, PANE, ROOF, SAGE, SERVED, SLAB, TABLE, TILED, WALL } from './plan';
import { buildPlayer, type Player, SHELF } from './records';
import { chair, room } from './room';
import { buildCandle, buildFog, buildPaper } from './table';
import type { RecordId } from './tunes';
import { buildTv, TV } from './tv';
import { CHAIR } from './walk';

/** The coffee shop, the calm corner of the city: its outside, and everything in the room that can move. */
export const cafeFinish: Finish = { ...homeFinish, colours: { ...homeFinish.colours, [WALL]: 'plaster', [GREEN]: 'plaster', [DEEP]: 'wood', [ROOF]: 'tiles', [FRAME]: 'wood', [OAK]: 'wood', [FLOORING]: 'paint', [TILED]: 'paint', [SAGE]: 'fabric', [LEATHER]: 'fabric', [BRASS]: 'metal', [MARBLE]: 'gloss', [SLAB]: 'stone' } };

export const CAFE_VIEW = { from: [0.2, 0.33, 1], target: [0.2, 2.5, 0.9], size: [13.5, 9.6] } as const;
/** Lamps outside, for the night. */
export const LAMPS = [[-3.5, 2.75, 3.32], [3.5, 2.75, 3.32], [4.95, 3.18, DOOR.z]] as const;

export type CafeThing = 'cup' | 'window' | 'paper' | 'player' | 'tv' | 'counter';
export type CafeHit = 'door' | 'board' | 'spoon' | CafeThing | Section | { record: RecordId };

/* ---------- outside ---------- */

export function cafeOutside(m: Massing) {
  m.box(11.4, 0.14, 9.4, 0, 0, 0.7, SLAB);
  // The walls, with an opening for the window and one for the door
  const half = 4.6 - PANE.x;
  for (const s of [-1, 1]) m.box(half, 3.5, 0.24, s * (PANE.x + half / 2), 0.1, FRONT, WALL);
  m.box(PANE.x * 2, PANE.low - 0.1, 0.24, 0, 0.1, FRONT, WALL).box(PANE.x * 2, 3.6 - PANE.high, 0.24, 0, PANE.high, FRONT, WALL);
  m.box(0.24, 3.5, 6, -4.6, 0.1, 0, WALL).box(9.4, 3.5, 0.24, 0, 0.1, -FRONT, WALL);
  const [near, far] = [DOOR.z + DOOR.w / 2, DOOR.z - DOOR.w / 2];
  m.box(0.24, 3.5, FRONT - near, 4.6, 0.1, (FRONT + near) / 2, WALL).box(0.24, 3.5, far + FRONT, 4.6, 0.1, (far - FRONT) / 2, WALL);
  m.box(0.24, 3.6 - FLOOR - DOOR.h, DOOR.w, 4.6, FLOOR + DOOR.h, DOOR.z, WALL);
  // Dark wood round everything that opens
  m.box(PANE.x * 2 + 0.36, 0.14, 0.42, 0, PANE.low - 0.14, FRONT + 0.04, FRAME).box(PANE.x * 2 + 0.3, 0.14, 0.34, 0, PANE.high, FRONT, FRAME);
  for (const s of [-1, 1]) m.box(0.14, PANE.high - PANE.low, 0.34, s * (PANE.x + 0.06), PANE.low, FRONT, FRAME).box(0.06, PANE.high - PANE.low, 0.1, s * 1.45, PANE.low, FRONT, FRAME);
  for (const z of [near, far]) m.box(0.36, DOOR.h, 0.12, 4.6, FLOOR, z, FRAME);
  m.box(0.36, 0.14, DOOR.w + 0.24, 4.6, FLOOR + DOOR.h, DOOR.z, FRAME).box(1.1, 0.06, DOOR.w + 0.5, 5.1, 0.14, DOOR.z, STEEL);
  m.box(9.5, 0.34, 0.06, 0, 0.12, FRONT + 0.14, DEEP);
  // The roof, and the large cup on it
  m.roof(10.7, 2, 7.9, 0, 3.6, 0, ROOF).box(10.5, 0.12, 7.6, 0, 3.52, 0, FRAME);
  m.of('gloss').turned([[0, 0], [1.05, 0], [1.75, 0.16], [1.82, 0.26], [0.8, 0.14]], 0, 5.32, 0, PAPER, 40)
    .turned([[0.55, 0], [0.62, 0.06], [0.95, 0.5], [1.12, 1.05], [1.16, 1.4], [1.08, 1.4], [1.0, 1.0], [0, 0.4]], 0, 5.46, 0, PAPER, 40)
    .cylinder(1.06, 1.06, 0.04, 0, 6.66, 0, '#5b3018', 36)
    .turned([[1.125, 0], [1.155, 0.3]], 0, 6.28, 0, ROOF, 40)
    .tube([[1.08, 6.6, 0], [1.62, 6.62, 0], [1.74, 6.2, 0], [1.42, 5.92, 0], [0.98, 5.98, 0]], 0.11, PAPER).of();
  // An awning, just deep enough to keep the window dry
  for (let i = 0; i < 12; i++) m.of('fabric').tilted(0.46, 0.04, 1.05, -2.53 + i * 0.46, 3.17, FRONT + 0.6, 0.32, i % 2 ? '#f4ead2' : '#c25b3f').of();
  for (const s of [-1, 1]) m.rod([s * 2.68, 3.0, FRONT + 1.08], [s * 2.68, 2.6, FRONT + 0.12], 0.022, FRAME);
  // A deck under the window, with room to sit outside
  m.box(9.8, 0.1, 2.3, 0, 0.12, 4.35, TEAK);
  for (let i = 0; i < 6; i++) m.box(9.8, 0.008, 0.02, 0, 0.22, 3.5 + i * 0.36, DARK_TEAK);
  m.box(4.4, 0.42, 0.42, 0, 0.22, FRONT + 0.36, FRAME);
  for (let i = 0; i < 13; i++) m.bush(0.2, -1.98 + i * 0.33, 0.7, FRONT + 0.36, i % 2 ? LEAF : LIGHT_LEAF, 34, i % 3 ? undefined : i % 2 ? '#e8785a' : '#f6efe0');
  for (const [x, z] of [[-3.6, 4.7], [3.6, 4.7]] as const) {
    m.of('metal').cylinder(0.05, 0.05, 0.72, x, 0.22, z, INK, 12).cylinder(0.3, 0.32, 0.03, x, 0.22, z, INK, 24).of();
    m.cylinder(0.48, 0.48, 0.05, x, 0.94, z, OAK, 32);
    cup(m, x + 0.1, 0.99, z - 0.05);
    for (const s of [-1, 1]) {
      const at = x + s * 0.86;
      m.cylinder(0.24, 0.24, 0.05, at, 0.68, z, OAK, 24);
      for (let k = 0; k < 4; k++) m.rod([at + Math.cos(k * 1.571 + 0.8) * 0.15, 0.68, z + Math.sin(k * 1.571 + 0.8) * 0.15], [at + Math.cos(k * 1.571 + 0.8) * 0.23, 0.22, z + Math.sin(k * 1.571 + 0.8) * 0.23], 0.018, INK);
    }
  }
  pot(m, 5.15, 0.14, 0.75, 0.95);
  pot(m, 5.15, 0.14, -1.95, 0.8, '#f0d9a0');
  pot(m, -5.2, 0.14, 3.2, 1.05, '#e8785a');
  for (const [x, y, z] of LAMPS) m.of('metal').cylinder(0.06, 0.15, 0.16, x, y + 0.02, z, INK, 20).rod([x, y + 0.17, z], [x - (x > 4 ? 0.3 : 0), y + 0.24, z - (x > 4 ? 0 : 0.28)], 0.02, INK).of();
}

/* ---------- the room and what moves in it ---------- */

export interface Cafe {
  group: THREE.Group;
  /** What the pointer is on. */
  near(ray: THREE.Raycaster, at: 'out' | 'board' | 'records' | 'other'): CafeHit | null;
  /** 0 is shut, 1 is open. */
  door(open: number): void;
  /** How far the chair stands from the wall behind it. */
  chair(z: number): void;
  readonly chairAt: number;
  /** What hangs on the board now. */
  hang(board: Board): void;
  /** A part of the board: its middle and its size. */
  part(section: Section): { at: THREE.Vector3; w: number; h: number };
  /** Everything on the counter, `t` seconds into making a drink. */
  pour(drink: Drink, t: number, turn: number): void;
  /** Where the drink is: on the counter (0), in the hand (1), or on the table (2), and everything between. */
  carry(k: number): void;
  /** The drink that is there, or none. */
  serve(drink: Drink | null): void;
  readonly drink: Vessel | null;
  /** A sip or a stir. Says how long it takes. */
  sip(): number;
  stir(): number;
  /** The paper comes up from the table, or goes back. */
  read(on: boolean): void;
  news(stories: Story[]): void;
  fog: ReturnType<typeof buildFog>;
  pane: THREE.Mesh;
  player: Player;
  /** The middle of the TV and its size, for what is shown on it. */
  tv: typeof TV;
  /** How far the lamps are turned down, from 0 to 1. */
  dim(k: number): void;
  /** How hard a train shakes the table, from 0 to 1. */
  shake(k: number): void;
  /** Names of what can be used from a spot, and where they float. */
  spots(at: 'seat' | 'records'): { id: CafeThing | RecordId; at: THREE.Vector3 }[];
  /** 0 is dry, 1 pours. */
  rain(wet: number): void;
  /** Says whether something is still on its way. */
  move(seconds: number, glow: number, away: number, still: boolean): boolean;
}

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;
const UV = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

/** Lamps in the room: where they hang, how large the shade is, and how strong the light under it. */
const PENDANTS = [[0, 2.5, 1.72, 0.34], [-1.55, 2.62, -1.62, 0.2], [0.25, 2.62, -1.62, 0.2], [2.05, 2.62, -1.62, 0.2]] as const;
/** Dark spots where heavy things stand on the floor: x, z, how wide, and how dark. */
const STANDS = [[TABLE.x, TABLE.z, 0.75, 0.5], [-1.86, 1.2, 0.85, 0.62], [1.88, 1.2, 0.85, 0.62], [-3.85, -2.3, 0.55, 0.5], [-3.9, 2.25, 0.5, 0.5], [3.92, -2.4, 0.5, 0.5]] as const;

/** The pattern of the floor and the tiles, and the soft shade where things meet. */
const PATTERNS = /* glsl */ `
  {
    vec3 at = (uIn * vec4(vInCafe, 1.0)).xyz;
    if (at.y < 0.2125 && at.y > 0.15 && abs(at.x) < 4.42 && abs(at.z) < 2.86) {
      // Short boards in a zigzag. Two rows of steps, each a quarter turned from the other
      const float W = 0.115;
      const float N = 5.0;
      vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * at.xz / W;
      vec2 cell = floor(q);
      float m = mod(cell.x - cell.y, 2.0 * N);
      bool along = m < N;
      vec2 board = along ? vec2(cell.x - m, cell.y) : vec2(cell.x, cell.y - (2.0 * N - 1.0 - m));
      vec2 on = q - board;
      vec2 size = along ? vec2(N, 1.0) : vec2(1.0, N);
      vec2 rim = min(on, size - on);
      float px = length(fwidth(q));
      float seam = smoothstep(0.02, 0.05 + px, min(rim.x, rim.y));
      float seen = 1.0 - smoothstep(0.2, 0.75, px);
      float tone = hash3(vec3(board, 3.0));
      vec2 grain = along ? vec2(on.x * 0.7, on.y * 7.0) : vec2(on.y * 0.7, on.x * 7.0);
      float line = noise3(vec3(grain * vec2(0.6, 1.0), tone * 40.0)) * 0.6 + noise3(vec3(grain * vec2(1.6, 3.4), tone * 70.0)) * 0.4;
      diffuseColor.rgb *= mix(1.0, (0.76 + 0.4 * tone) * (0.8 + 0.38 * line) * mix(0.45, 1.0, seam), seen);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 0.94, 0.8), tone * 0.6);
      made.z = 0.36 + 0.2 * line;
      made.y = seam * 0.002 * seen;
      float dark = 1.0;
      for (int i = 0; i < ${STANDS.length}; i++) dark *= 1.0 - uStands[i].w * (1.0 - smoothstep(uStands[i].z * 0.35, uStands[i].z, length(at.xz - uStands[i].xy)));
      dark *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.4, at.z + 1.72)) * step(-2.6, at.x) * step(at.x, 3.1);
      dark *= 1.0 - 0.55 * (1.0 - smoothstep(0.0, 0.35, 3.85 - at.x)) * smoothstep(0.55, 0.85, at.z) * smoothstep(2.7, 2.4, at.z);
      diffuseColor.rgb *= dark;
    }
    if (at.y > 1.24 && at.y < 1.275 && at.z < -1.55 && at.z > -2.6) {
      // Veins in the stone of the counter
      float vein = abs(noise3(vec3(at.xz * vec2(2.2, 3.4) + noise3(vec3(at.xz * 6.0, 2.0)) * 0.5, 7.0)) - 0.5);
      diffuseColor.rgb *= 0.93 + 0.1 * noise3(vec3(at.xz * 3.0, 4.0)) - 0.2 * smoothstep(0.03, 0.0, vein);
    }
    if (at.z < -2.81 && at.y > 1.275 && at.y < 2.0 && at.x > -1.61 && at.x < 3.25) {
      // Small upright tiles, no two glazed the same
      vec2 q = vec2(at.x / 0.082, (at.y - 1.27) / 0.182);
      q.y += 0.5 * mod(floor(q.x), 2.0);
      vec2 id = floor(q), f = fract(q);
      vec2 rim = min(f, 1.0 - f) * vec2(0.082, 0.182);
      float glaze = smoothstep(0.0025, 0.007, min(rim.x, rim.y));
      float tone = hash3(vec3(id, 9.0));
      vec3 tile = mix(vec3(0.33, 0.5, 0.42), vec3(0.62, 0.74, 0.62), tone) * (0.92 + 0.14 * noise3(vec3(at.xy * 24.0, 1.0)));
      diffuseColor.rgb = mix(vec3(0.72, 0.7, 0.62), tile, glaze);
      made.z = mix(0.9, 0.14, glaze);
      made.y = 0.0035 * smoothstep(0.0, 0.016, min(rim.x, rim.y)) + 0.0012 * noise3(vec3(at.xy * 15.0, tone * 9.0));
    }
    // The corners of the room, and right under the shelves
    if (abs(at.x) < 4.5 && abs(at.z) < 2.9 && at.y < 3.45 && at.y > 0.19) {
      vec3 open = 1.0 - abs(inverseTransformDirection(normalize(vNormal), viewMatrix));
      vec3 edge = vec3(4.43 - abs(at.x), min(at.y - 0.2, 3.42 - at.y), 2.84 - abs(at.z));
      vec3 dim = 1.0 - 0.36 * open * exp(-max(edge, 0.0) * 3.2);
      diffuseColor.rgb *= dim.x * dim.y * dim.z;
      for (int i = 0; i < 3; i++) {
        // What was put down leaves a soft shade on what is right below it
        vec4 o = uPut[i];
        float under = o.y - at.y;
        if (o.w > 0.0 && under > -0.012 && under < 0.12) diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(o.w * 0.55, o.w * 1.25, length(at.xz - o.xz))) * (1.0 - smoothstep(0.0, 0.12, under));
      }
    }
  }`;

export function buildCafe(title: string, camera: THREE.PerspectiveCamera, changed: () => void): Cafe {
  const group = new THREE.Group();
  /** Pools of light under the lamps, worked out here only: a real lamp would have to be worked out for every wall of the city. The last one is the candle. */
  const spots = [[PENDANTS[0][0], 2.44, PENDANTS[0][2], 1.15], [PENDANTS[1][0], 2.52, -1.62, 0.8], [PENDANTS[2][0], 2.52, -1.62, 0.8], [PENDANTS[3][0], 2.52, -1.62, 0.8], [BOARD.x + 0.75, 3.05, BOARD.z, 0.95], [3.35, 2.35, 1.62, 1.9], [0.9, 1.93, -2.45, 0.42], [-0.42, 1.2, 1.98, 0]] as const;
  const lamps = { value: spots.map(() => new THREE.Vector4()) };
  const own = { value: 0.2 };
  const lit = { value: 1 };
  const day = { value: 1 };
  const inverse = { value: new THREE.Matrix4() };
  const stands = { value: STANDS.map((s) => new THREE.Vector4(...s)) };
  const put_ = { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) };
  const material = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }));
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    Object.assign(shader.uniforms, { uLamps: lamps, uOwnLight: own, uLit: lit, uDay: day, uIn: inverse, uStands: stands, uPut: put_ });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vInCafe;').replace('#include <project_vertex>', '#include <project_vertex>\nvInCafe = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vInCafe; uniform vec4 uLamps[${spots.length}]; uniform vec4 uStands[${STANDS.length}]; uniform vec4 uPut[3]; uniform mat4 uIn; uniform float uOwnLight, uLit, uDay;`)
      .replace('diffuseColor.rgb *= made.x;', `diffuseColor.rgb *= made.x;\n${PATTERNS}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      vec3 faces = inverseTransformDirection(normal, viewMatrix);
      vec3 toEye = normalize(cameraPosition - vInCafe);
      vec3 bounce = reflect(-toEye, faces);
      float shine = pow(1.0 - clamp(made.z, 0.0, 1.0), 2.0);
      vec3 inside = (uIn * vec4(vInCafe, 1.0)).xyz;
      vec3 warmth = vec3(1.0, 0.86, 0.68) * uOwnLight * (0.8 + 0.2 * faces.y);
      vec3 gleam = vec3(0.0);
      for (int i = 0; i < ${spots.length}; i++) {
        vec3 to = uLamps[i].xyz - vInCafe;
        float far = length(to);
        float strong = uLamps[i].w * (i == ${spots.length - 1} ? 1.0 : uLit) / (1.0 + far * far * 0.62);
        warmth += vec3(1.0, 0.7, 0.4) * strong * (0.3 + 0.7 * max(0.0, dot(faces, to / far)));
        gleam += vec3(1.0, 0.8, 0.55) * strong * pow(max(0.0, dot(bounce, to / far)), mix(10.0, 90.0, shine)) * shine;
      }
      // Metal shows the room: the lamps above, the dark walls, and the window on one side
      if (is(9.0)) {
        vec3 b = mat3(uIn) * bounce;
        float above = smoothstep(0.15, 0.95, b.y);
        float band = smoothstep(0.25, 0.8, b.z) * smoothstep(-0.25, 0.1, b.y) * smoothstep(0.75, 0.35, b.y);
        gleam += mix(vec3(0.05, 0.08, 0.07), vec3(0.75, 0.6, 0.42) * uLit, above) * 0.55 + vec3(0.8, 0.9, 1.0) * band * (0.12 + 0.75 * uDay) + vec3(0.2, 0.15, 0.1) * smoothstep(0.1, -0.6, b.y);
      }
      // Daylight falls in through the window and fades towards the counter
      if (abs(inside.x) < 4.5 && inside.z < 2.92 && inside.z > -2.9 && inside.y < 3.5) {
        vec3 pane = vec3(clamp(inside.x, -2.3, 2.3), clamp(inside.y, 1.2, 2.9), 3.0) - inside;
        float far = length(pane);
        vec3 toPane = normalize(mat3(transpose(uIn)) * pane);
        float falls = uDay * max(0.0, dot(faces, toPane)) / (1.0 + far * far * 0.5);
        warmth += vec3(0.86, 0.95, 1.0) * 0.95 * falls;
        gleam += vec3(0.8, 0.9, 1.0) * uDay * 0.5 * shine * pow(max(0.0, dot(bounce, toPane)), 6.0) / (1.0 + far * 0.4);
      }
      totalEmissiveRadiance += diffuseColor.rgb * warmth + gleam * (is(9.0) ? diffuseColor.rgb * 1.6 : vec3(0.5));`);
  };
  material.customProgramCacheKey = () => 'in the coffee shop, second fitting';
  const glass = new THREE.MeshStandardMaterial({ color: 0xcfe0dc, roughness: 0.05, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide });
  const make = (build: (m: Massing) => void) => {
    const m = new Massing(cafeFinish);
    build(m);
    return m.build(material, glass);
  };
  const put = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number, into: THREE.Object3D = group) => {
    o.position.set(x, y, z);
    into.add(o);
    return o;
  };

  /* ---------- the street side ---------- */
  const pane = put(new THREE.Mesh(new THREE.PlaneGeometry(PANE.x * 2, PANE.high - PANE.low), glass), 0, (PANE.low + PANE.high) / 2, FRONT + 0.02);
  pane.renderOrder = 3;
  const letters: THREE.Texture = sheet(1408, 300, paintName(title, () => {
    letters.needsUpdate = true;
    changed();
  }), changed);
  const name = put(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.94), new THREE.MeshBasicMaterial({ map: letters, transparent: true })), 0, 4.28, FRONT + 0.98);
  name.rotation.x = -0.06;
  const plate = new Massing(cafeFinish);
  plate.box(4.5, 1.02, 0.08, 0, 3.77, FRONT + 0.92, DEEP);
  for (const s of [-1, 1]) plate.rod([s * 1.7, 4.1, FRONT + 0.9], [s * 1.7, 4.3, FRONT - 0.3], 0.03, INK);
  group.add(plate.build(material, glass));
  // The door turns on its hinge, away from whoever comes in
  const leaf = put(make((m) => {
    m.box(0.08, DOOR.h, 0.12, 0, 0, -0.06, FRAME).box(0.08, DOOR.h, 0.12, 0, 0, -DOOR.w + 0.06, FRAME).box(0.08, 0.6, DOOR.w - 0.2, 0, 0, -DOOR.w / 2, FRAME).box(0.08, 0.12, DOOR.w - 0.2, 0, DOOR.h - 0.12, -DOOR.w / 2, FRAME);
    m.of('metal').rod([0.09, 1.1, -DOOR.w + 0.16], [0.09, 1.5, -DOOR.w + 0.16], 0.02, BRASS).rod([-0.09, 1.1, -DOOR.w + 0.16], [-0.09, 1.5, -DOOR.w + 0.16], 0.02, BRASS).of();
    m.mesh(new THREE.BoxGeometry(0.02, DOOR.h - 0.72, DOOR.w - 0.24), 0, 0.6 + (DOOR.h - 0.72) / 2, -DOOR.w / 2, 1, true);
  }), 4.6, FLOOR, DOOR.z + DOOR.w / 2);

  /* ---------- the room ---------- */
  const inside = new THREE.Group();
  group.add(inside);
  inside.add(make(room));
  const warm = new THREE.MeshBasicMaterial({ color: 0xffe0a8 });
  for (const [x, y, z, r] of PENDANTS) {
    inside.add(make((m) => m.of('metal').rod([x, CEILING, z], [x, y + 0.3, z], 0.008, INK).cylinder(0.05, 0.05, 0.03, x, CEILING - 0.03, z, BRASS, 24).cylinder(0.026, 0.034, 0.075, x, y + 0.235, z, BRASS, 24)
      .of('gloss').turned([[0.034, 0.24], [0.07, 0.228], [r * 0.72, 0.125], [r * 0.95, 0.035], [r, 0], [r - 0.012, 0], [r * 0.93, 0.03], [r * 0.69, 0.115], [0.04, 0.21]], x, y, z, GREEN, 48).of('metal').turned([[r - 0.004, -0.005], [r + 0.005, 0], [r + 0.002, 0.012]], x, y, z, BRASS, 48).of()));
    put(new THREE.Mesh(new THREE.SphereGeometry(Math.min(0.075, r * 0.34), 24, 16), warm), x, y + 0.06, z, inside);
  }
  const tube = put(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 1.4), warm), BOARD.x + 0.36, BOARD.y + BOARD_SIZE[1] / 2 + 0.17, BOARD.z, inside);
  tube.rotation.z = 0.3;
  // A strip of light under the lower shelf
  put(new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.012, 0.02), warm), 0.95, 2.022, -2.56, inside);
  // And one under the TV, over the covers
  put(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 1.5), warm), 4.36, 2.135, 1.62, inside);
  // Tiny lights round the window
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 8, 6), warm, 44);
  const at = new THREE.Matrix4();
  for (let i = 0; i < 44; i++) {
    const t = i / 43;
    const [side, over] = [0.24, 0.52];
    const x = t < side ? -2.62 : t > 1 - side ? 2.62 : -2.62 + ((t - side) / over) * 5.24;
    const y = t < side ? 1.2 + (t / side) * 1.92 : t > 1 - side ? 3.12 - ((t - 1 + side) / side) * 1.92 : 3.12 - Math.abs(Math.sin(((t - side) / over) * Math.PI * 5)) * 0.09;
    dots.setMatrixAt(i, at.makeTranslation(x + Math.sin(i * 2.3) * 0.02, y, 2.7));
  }
  dots.frustumCulled = false;
  inside.add(dots);
  const menu = put(new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshStandardMaterial({ map: sheet(900, 720, paintMenu, changed), roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.6 })), -2.75, 2.42, -2.78, inside);
  menu.material.emissiveMap = menu.material.map;
  inside.add(make((m) => m.box(1.62, 1.32, 0.05, -2.75, 1.76, -2.83, OAK)));
  const seat = put(make(chair), 0, FLOOR, CHAIR.in, inside);

  /* ---------- the notice board ---------- */
  let shown: Board | null = null;
  const map = sheet(...([2048, 1024] as const), (c) => paintBoard(c, shown), changed);
  const cork = put(new THREE.Mesh(new THREE.PlaneGeometry(...BOARD_SIZE), new THREE.MeshBasicMaterial({ map })), BOARD.x + 0.02, BOARD.y, BOARD.z, inside);
  cork.rotation.y = Math.PI / 2;

  /* ---------- the counter, the table and the records ---------- */
  const bar: Bar = buildBar(make);
  inside.add(bar.group);
  const player = buildPlayer(make, changed);
  inside.add(player.group);
  const tv = buildTv(make, changed);
  inside.add(tv.group);
  const paper = buildPaper(changed);
  inside.add(paper.group);
  const candle = buildCandle(-0.42, TABLE.y, 1.98);
  inside.add(candle.group);
  const fog = buildFog();
  inside.add(fog.mesh);
  const time = clockwork.time;

  let drink: Drink | null = null;
  /** 0 on the counter, 1 in the hand, 2 on the table. */
  let place = 2;
  let act: { what: 'sip' | 'stir'; from: number; from_: number } | null = null;
  let [reading, wantsPaper] = [0, 0];
  let [dimmed, wantsDim, shaken] = [0, 0, 0];
  const SIP = 3.1;
  const STIR = 3.4;
  const vessel = () => (drink ? bar.vessels[drink] : null);
  const [spot, held, look] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Quaternion()];
  const [from, upright, lean] = [new THREE.Vector3(), new THREE.Quaternion(), new THREE.Quaternion()];
  const yaw = new THREE.Euler(0, 0, 0, 'YXZ');
  /** A spot right in front of the eyes, in the measures of the room: so much to the right, up, and away. */
  const before_ = (x: number, y: number, z: number, out: THREE.Vector3) => group.worldToLocal(out.set(x, y, -z).applyQuaternion(camera.quaternion).add(camera.position));
  const facing = () => group.getWorldQuaternion(look).invert().multiply(camera.quaternion);
  /** Puts the drink where it belongs now. */
  function settle(s: number) {
    const v = vessel();
    if (!v) return;
    if (v.smoke && place > 0) v.smoke.value = place < 2 ? 0.25 : act?.what === 'sip' ? 0.15 : 0.55 * Math.min(1, v.level * 2);
    const narrow = camera.aspect < 0.8 ? 0.55 : 1;
    const base = place <= 1 ? spot.set(...POUR) : spot.set(...SERVED);
    let hand = place <= 1 ? place : 2 - place;
    let tip = 0;
    let [hx, hy, hz] = [0.27 * narrow, -0.32, 0.72];
    if (act?.what === 'sip') {
      const t = s - act.from;
      hand = THREE.MathUtils.smootherstep(t, 0, 1.05) * (1 - THREE.MathUtils.smootherstep(t, 2.05, SIP));
      tip = THREE.MathUtils.smootherstep(t, 0.85, 1.35) * (1 - THREE.MathUtils.smootherstep(t, 1.85, 2.3));
      [hx, hy, hz] = [0.035, -0.17 - v.rim * 0.55, 0.36 + v.rim * 0.25];
      v.fill(Math.max(0, act.from_ - 0.2 * THREE.MathUtils.smootherstep(t, 1.1, 1.95)));
    }
    before_(hx, hy, hz, held);
    facing();
    yaw.setFromQuaternion(look);
    upright.setFromEuler(yaw.set(0, yaw.y, 0));
    // The line from the table to the hand is a small arc
    v.group.position.lerpVectors(base, held, hand);
    v.group.position.y += Math.sin(Math.PI * hand) * (act ? 0.02 : 0.05);
    lean.setFromEuler(yaw.set(tip * 0.62, 0, 0));
    const stands_ = place <= 1 ? 0 : 0.35;
    from.set(0, 1, 0);
    look.setFromAxisAngle(from, Math.PI * (place > 1 ? 1 : 0) + stands_);
    v.group.quaternion.copy(look).slerp(upright.multiply(lean), hand);
    if (act?.what === 'stir') {
      const t = s - act.from;
      const k = THREE.MathUtils.smootherstep(t, 0, 0.7) * (1 - THREE.MathUtils.smootherstep(t, STIR - 0.75, STIR));
      v.stir(Math.max(v.mixed, act.from_ + (1 - act.from_) * THREE.MathUtils.smootherstep(t, 0.7, STIR - 0.7)), k, t * 7.4);
    }
  }

  /* ---------- rain ---------- */
  const wet = { value: 0 };
  const night = { value: 0 };
  let wants = 0;
  // Drops on the glass: small ones that stay, and larger ones that run down in jerks and leave a trail
  const drops = put(new THREE.Mesh(new THREE.PlaneGeometry(PANE.x * 2, PANE.high - PANE.low), new THREE.ShaderMaterial({
    uniforms: { uTime: time, uWet: wet, uNight: night }, vertexShader: UV, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uWet, uNight;
      vec2 drop(vec2 d, float r) { float l = length(d); float in_ = smoothstep(r, r * 0.72, l); return vec2(in_, in_ * (d.y / r)); }
      void main() {
        vec2 p = vUv * vec2(${(PANE.x * 2).toFixed(2)}, ${(PANE.high - PANE.low).toFixed(2)});
        vec2 all = vec2(0.0);
        for (int k = 0; k < 2; k++) {
          vec2 q = p * (k == 0 ? 17.0 : 29.0);
          vec2 id = floor(q);
          float h = hash(id + float(k) * 7.7);
          float life = fract(h * 9.0 + uTime * 0.035);
          all += drop(fract(q) - 0.5 - 0.5 * (vec2(hash(id + 3.1), hash(id + 5.3)) - 0.5), 0.1 + 0.17 * h) * step(1.0 - 0.75 * uWet, h) * smoothstep(0.0, 0.06, life) * smoothstep(1.0, 0.8, life);
        }
        float trail = 0.0;
        for (int k = 0; k < 2; k++) {
          float wide = k == 0 ? 4.2 : 6.6;
          float column = floor(p.x * wide + float(k) * 0.4);
          float h = hash(vec2(column, float(k) + 11.0));
          float t = uTime * (0.09 + 0.1 * h) + h * 7.0;
          float lap = floor(t);
          float fall = fract(t);
          fall = fall + 0.045 * sin(fall * 31.0 + h * 20.0);
          float x = (fract(p.x * wide + float(k) * 0.4) - 0.5) / wide - (hash(vec2(column, lap)) - 0.5) * 0.12 - 0.012 * sin(p.y * 9.0 + h * 9.0);
          float y = p.y - 2.3 * (1.0 - fall);
          float on = step(1.0 - uWet, hash(vec2(column + 3.0, lap)));
          all += drop(vec2(x, y * 0.72), 0.024 + 0.012 * h) * on;
          trail += smoothstep(0.013, 0.0, abs(x)) * step(0.0, y) * smoothstep(0.85, 0.0, y) * on;
        }
        float body = clamp(all.x, 0.0, 1.0);
        // Each drop shows the sky upside down: light at its foot, dark at its top
        vec3 colour = mix(vec3(0.95, 0.98, 1.0), vec3(0.16, 0.22, 0.26), clamp(0.5 + 0.75 * all.y, 0.0, 1.0));
        colour = mix(colour, colour * vec3(0.95, 0.75, 0.5) + vec3(0.1, 0.06, 0.02), uNight * 0.6);
        float a = body * 0.62 + trail * 0.13 * (1.0 - body);
        gl_FragColor = vec4(mix(vec3(0.85, 0.92, 0.95), colour, body), a * smoothstep(0.0, 0.2, uWet));
      }`,
  })), 0, (PANE.low + PANE.high) / 2, FRONT - 0.03);
  drops.renderOrder = 5;
  // The rain itself, behind the glass and further off
  const falls = [4.4, 6.6, 9].map((z, i) => {
    const o = put(new THREE.Mesh(new THREE.PlaneGeometry(12 + i * 7, 7 + i * 2), new THREE.ShaderMaterial({
      uniforms: { uTime: time, uWet: wet, uNight: night, uSize: { value: new THREE.Vector2(12 + i * 7, 7 + i * 2) } }, vertexShader: UV, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uWet, uNight; uniform vec2 uSize;
        void main() {
          vec2 p = vUv * uSize;
          p.x += p.y * 0.05;
          float column = floor(p.x * 13.0);
          float h = hash(vec2(column, ${i}.0));
          float y = p.y * 0.42 + uTime * (4.2 + 2.0 * h) + h * 40.0;
          float streak = smoothstep(0.62, 1.0, fract(y)) * step(1.0 - 0.6 * uWet, hash(vec2(column, floor(y))));
          float thin = smoothstep(0.5, 0.12, abs(fract(p.x * 13.0) - 0.5));
          float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(1.0, 0.8, vUv.y);
          vec3 grey = mix(vec3(0.72, 0.79, 0.84), vec3(0.1, 0.14, 0.2), uNight);
          gl_FragColor = vec4(mix(grey, vec3(0.9, 0.95, 1.0), streak), (streak * thin * 0.3 + 0.1) * edge * uWet);
        }`,
    })), 0, 3 + i * 0.9, z);
    o.renderOrder = 2 - i;
    return o;
  });

  /** From far above only the light in the window is drawn. */
  const light = new THREE.MeshBasicMaterial({ color: 0xb99a63 });
  const far = put(new THREE.Mesh(new THREE.PlaneGeometry(PANE.x * 2, PANE.high - PANE.low), light), 0, (PANE.low + PANE.high) / 2, FRONT - 0.1);
  far.visible = false;
  let last = 0;
  group.traverse((o) => o instanceof THREE.Mesh && (o.castShadow = false));

  const at_ = new THREE.Vector3();
  return {
    group,
    fog,
    pane: fog.mesh,
    player,
    tv: TV,
    near(ray, where) {
      const under = (o: THREE.Object3D) => ray.intersectObject(o, true)[0];
      if (where === 'out') return under(group) ? 'door' : null;
      if (where === 'records') {
        if (tv.near(ray)) return 'tv';
        const hit = player.near(ray);
        return hit === 'player' ? 'player' : hit ? { record: hit } : null;
      }
      const board = under(cork);
      const v = vessel();
      if (v && place === 2 && ray.ray.distanceToPoint(group.localToWorld(at_.set(SERVED[0], SERVED[1] + v.rim * 0.5, SERVED[2]))) < 0.17) return 'cup';
      if (under(paper.group)) return 'paper';
      if (tv.near(ray)) return 'tv';
      if (under(player.group)) return 'player';
      if (under(bar.group)) return 'counter';
      if (board) {
        if (where !== 'board') return 'board';
        const [x, y] = [board.uv!.x, 1 - board.uv!.y];
        return places.find((p) => x > p.x && x < p.x + p.w && y > p.y && y < p.y + p.h)?.id ?? 'board';
      }
      const visible = fog.mesh.visible;
      fog.mesh.visible = true;
      const window_ = under(fog.mesh);
      fog.mesh.visible = visible;
      return window_ ? 'window' : null;
    },
    door: (open) => void (leaf.rotation.y = -open * 1.55),
    chair: (z) => void (seat.position.z = z),
    get chairAt() { return seat.position.z; },
    hang(board) {
      shown = board;
      paintBoard(map.image as HTMLCanvasElement, board);
      map.needsUpdate = true;
      changed();
    },
    part(section) {
      const p = places.find((x) => x.id === section)!;
      const [w, h] = BOARD_SIZE;
      return { at: new THREE.Vector3(BOARD.x + 0.02, BOARD.y + h / 2 - (p.y + p.h / 2) * h, BOARD.z + w / 2 - (p.x + p.w / 2) * w), w: p.w * w, h: p.h * h };
    },
    pour(what, t, turn) {
      drink = what;
      place = 0;
      act = null;
      bar.pose(what, t, turn);
    },
    carry(k) {
      if (!drink) return;
      place = k;
    },
    serve(what) {
      act = null;
      bar.rest();
      for (const [name, v] of Object.entries(bar.vessels)) v.group.visible = name === what;
      drink = what;
      place = 2;
    },
    get drink() { return vessel(); },
    sip() {
      const v = vessel();
      if (!v || act) return 0;
      act = { what: 'sip', from: last, from_: v.level };
      return SIP;
    },
    stir() {
      const v = vessel();
      if (!v || act) return 0;
      act = { what: 'stir', from: last, from_: v.mixed };
      return STIR;
    },
    read: (on) => void (wantsPaper = on ? 1 : 0),
    news: paper.news,
    dim: (k) => void (wantsDim = k),
    shake: (k) => void (shaken = k),
    spots(where) {
      if (where === 'records') return player.spots;
      const v = vessel();
      const list: { id: CafeThing | RecordId; at: THREE.Vector3 }[] = [
        { id: 'window', at: new THREE.Vector3(-0.1, 2.16, 2.9) },
        { id: 'paper', at: new THREE.Vector3(0.37, TABLE.y + 0.1, 1.46) },
        { id: 'player', at: new THREE.Vector3(4.02, 1.46, 1.2) },
        { id: 'tv', at: new THREE.Vector3(TV.x, TV.y + TV.h / 2 + 0.04, TV.z) },
      ];
      if (v) list.push({ id: 'cup', at: new THREE.Vector3(SERVED[0], SERVED[1] + v.rim + 0.07, SERVED[2]) });
      return list;
    },
    rain: (amount) => void (wants = amount),
    move(s, glow, away, still) {
      const step = Math.min(0.1, Math.max(0, s - last));
      last = s;
      const distant = away > 78;
      if (far.visible !== distant) {
        far.visible = distant;
        inside.visible = !distant;
      }
      light.color.setHex(0x8d7a56).lerp(new THREE.Color(0xffc673), glow);
      const close = away < 34;
      wet.value += (wants - wet.value) * (still ? 1 : 1 - Math.exp(-step * 0.9));
      if (Math.abs(wants - wet.value) < 0.004) wet.value = wants;
      drops.visible = close && wet.value > 0.01;
      falls.forEach((f) => (f.visible = away < 12 && wet.value > 0.01));
      if (distant) return false;
      if (!still) time.value = s % 3600;
      night.value = fog.night.value = glow;
      dimmed += (wantsDim - dimmed) * (still ? 1 : 1 - Math.exp(-step * 0.7));
      const evening = glow * dimmed;
      // Seen from the street at night, the window glows
      own.value = 0.3 - 0.12 * glow - 0.05 * wet.value - 0.05 * evening + 0.6 * glow * THREE.MathUtils.smoothstep(away, 7, 13);
      lit.value = (0.95 + 0.4 * glow) * (1 - 0.5 * evening);
      day.value = (1 - glow) * (1 - 0.3 * wet.value);
      warm.color.setRGB(1, 0.8 - 0.1 * evening, 0.52 - 0.14 * evening).multiplyScalar(1 - 0.35 * evening);
      tv.glow(0.86 - 0.2 * glow - 0.22 * evening);
      clockwork.light.value = 0.96 - 0.12 * glow - 0.12 * evening;
      inverse.value.copy(group.matrixWorld).invert();
      candle.lit.value += (glow * (0.75 + 0.25 * dimmed) - candle.lit.value) * (still ? 1 : Math.min(1, step * 2));
      spots.forEach(([x, y, z, strong], i) => lamps.value[i]!.set(...group.localToWorld(at_.set(x, y, z)).toArray(), i < spots.length - 1 ? strong : candle.lit.value * (0.5 + (still ? 0 : 0.05 * Math.sin(s * 9.1) + 0.04 * Math.sin(s * 15.7)))));
      clockwork.shake.value += (shaken - clockwork.shake.value) * Math.min(1, step * 3);
      if (act && (still || s - act.from > (act.what === 'sip' ? SIP : STIR))) {
        const v = vessel();
        if (v && act.what === 'sip') v.fill(Math.max(0, act.from_ - 0.2));
        if (v && act.what === 'stir') v.stir(1, 0, 0);
        act = null;
      }
      settle(s);
      // The paper: on the table, or held up in front of the eyes
      reading = still ? wantsPaper : THREE.MathUtils.clamp(reading + Math.sign(wantsPaper - reading) * step / 1.15, 0, 1);
      const up = THREE.MathUtils.smootherstep(reading, 0, 1);
      if (up > 0) {
        const fov = THREE.MathUtils.degToRad(camera.fov) / 2;
        const off = Math.max(paper.size[1] / 2 / Math.tan(fov) / 0.8, paper.size[0] / 2 / Math.tan(fov) / camera.aspect / 0.94);
        before_(0, 0.035 * off, off, held);
        paper.group.position.lerpVectors(paper.rest.at, held, up);
        paper.group.position.y += Math.sin(Math.PI * up) * 0.06;
        paper.group.quaternion.slerpQuaternions(paper.rest.turn, facing(), up);
      } else {
        paper.group.position.copy(paper.rest.at);
        paper.group.quaternion.copy(paper.rest.turn);
      }
      const v = vessel();
      put_.value[0]!.set(seat.position.x, 0.2, seat.position.z, 0.42);
      if (v && place === 0) put_.value[1]!.set(POUR[0], POUR[1] + 0.002, POUR[2], v.rim > 0.25 ? 0.13 : 0.2);
      else if (v && place === 2 && !act) put_.value[1]!.set(SERVED[0], TABLE.y + 0.002, SERVED[2], v.rim > 0.25 ? 0.13 : 0.2);
      else put_.value[1]!.w = 0;
      put_.value[2]!.set(paper.rest.at.x, TABLE.y + 0.002, paper.rest.at.z, up > 0.1 ? 0 : 0.28);
      const foggy = fog.move(step, still);
      const turning = player.move(s, step, still);
      return wants !== wet.value || !!act || foggy || turning || reading !== wantsPaper || Math.abs(wantsDim - dimmed) > 0.02;
    },
  };
}
