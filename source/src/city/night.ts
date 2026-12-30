import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plotOf } from './buildings';
import { heightAt, HILLTOP } from './ground';
import { CRANES, harbourGround } from './harbour';
import { beacons } from './port';
import type { Land } from './land';
import type { Place } from './types';
import { LAMPS as PRESS_LAMPS } from './daily/front';
import { LAMPS } from './shop/front';
import { LAMPS as CAFE_LAMPS } from './cafe/front';
import { STATION_LAMPS } from './platforms';
import { BEACON } from './firms';
import { POLE_TOP, POLES } from './court/outside';

/*
 * The city after dark. Hundreds of real lamps would be too much for a phone, so the light of all of them is painted
 * once on a map of the island, and every outside surface looks up how much light falls where it stands.
 */

type Colour = number;
export type Spot = readonly [x: number, z: number, reach: number, colour: Colour, power: number];
/** A small shining point: where, how big its halo is, and how it moves: 0 steady, 1 twinkling, 2 blinking, 3 drifting, 4 on the Christmas tree. */
export type Spark = readonly [x: number, y: number, z: number, size: number, colour: Colour, way?: number];

const WARM = 0xffa850;
const SIDE = 250;
const MIDDLE = [5, 0] as const;
const PARTY: Colour[] = [0xff5f7e, 0xffc24a, 0x4fe0c1, 0x5aa9ff, 0xd077ff, 0xff8c42];

/** The searchlight of the Nightjar: where it is, which way it points, how wide it is and how bright. It shines on every outside surface. */
export const searchlight = {
  uBeam: { value: 0 },
  uBeamAt: { value: new THREE.Vector3() },
  uBeamWay: { value: new THREE.Vector3(0, -1, 0) },
  /** The cosine of half its angle. */
  uBeamWide: { value: 0.98 },
};

const shared = {
  ...searchlight,
  uLamps: { value: null as THREE.Texture | null },
  /** How strong the lamps are, from 0 by day to 1 at night. */
  uNight: { value: 0 },
  /** Lamps come on outwards from Home. Beyond this distance they are still off. */
  uLit: { value: 1000 },
  uHome: { value: new THREE.Vector2() },
  /** How much snow lies on the city, from 0 to 1. */
  uSnow: { value: 0 },
  /** The airport, where the runway is kept clear of snow: its middle, and the cosine and sine of its turn. */
  uField: { value: new THREE.Vector4(0, 9999, 1, 0) },
  /** How dark it is, whatever the lamps are doing. */
  uDark: { value: 0 },
  /** Up to what height the Christmas tree is lit. */
  uTree: { value: 1000 },
  /** The two colours the tree takes turns with. The third number says whether it uses them or its own. Then the ones before, and how high the new ones have come. */
  uTreeA: { value: new THREE.Color(1, 1, 1) },
  uTreeB: { value: new THREE.Color(1, 1, 1) },
  uTreeOwn: { value: 1 },
  uWasA: { value: new THREE.Color(1, 1, 1) },
  uWasB: { value: new THREE.Color(1, 1, 1) },
  uWasOwn: { value: 1 },
  uSwap: { value: 100 },
  /** The light of fireworks on everything that faces the sky. */
  uFlash: { value: new THREE.Color(0, 0, 0) },
};

/** Lets the city's lamps shine on a material. `snow` is how much snow stays on it in winter, `own` how much light it keeps in the dark. */
export function underLamps<T extends THREE.MeshStandardMaterial | THREE.MeshLambertMaterial>(material: T, snow = 1, own = 0): T {
  const before = material.onBeforeCompile;
  const kind = Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : 'plain';
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    Object.assign(shader.uniforms, shared, { uKeeps: { value: snow }, uOwn: { value: own } });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vInCity;')
      .replace('#include <project_vertex>', /* glsl */ `#include <project_vertex>
        {
          vec4 inCity = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            inCity = instanceMatrix * inCity;
          #endif
          vInCity = (modelMatrix * inCity).xyz;
        }`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vInCity;\nuniform sampler2D uLamps;\nuniform float uNight;\nuniform float uBeam;\nuniform vec3 uBeamAt;\nuniform vec3 uBeamWay;\nuniform float uBeamWide;\nuniform float uLit;\nuniform vec2 uHome;\nuniform float uSnow;\nuniform vec4 uField;\nfloat paved(vec2 p, vec2 middle, vec2 half_) { vec2 d = abs(p - middle) - half_; return 1.0 - smoothstep(-0.5, 0.15, max(d.x, d.y)); }\nuniform vec3 uFlash;\nuniform float uKeeps;\nuniform float uOwn;\nuniform float uDark;\nfloat flake(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat drift(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(flake(i), flake(i + vec2(1.0, 0.0)), f.x), mix(flake(i + vec2(0.0, 1.0)), flake(i + 1.0), f.x), f.y); }')
      .replace('#include <emissivemap_fragment>', /* glsl */ `#include <emissivemap_fragment>
        float up = inverseTransformDirection(normal, viewMatrix).y;
        float white = 0.0;
        if (uSnow * uKeeps > 0.0) {
          // Snow settles on what faces the sky, in drifts with a soft edge
          float deep = drift(vInCity.xz * 0.16) * 0.6 + drift(vInCity.xz * 0.7) * 0.28 + drift(vInCity.xz * 3.1) * 0.12;
          white = uSnow * uKeeps * smoothstep(0.35, 0.75, up) * smoothstep(0.42, 0.62, deep + (uKeeps - 1.0) * 0.4 + smoothstep(0.5, 3.0, vInCity.y) * 0.3);
          // Ploughs keep the runway, its taxiways and the apron clear
          if (white > 0.0 && vInCity.y < 6.0) {
            vec2 off = vInCity.xz - uField.xy;
            vec2 at = vec2(off.x * uField.z - off.y * uField.w, off.x * uField.w + off.y * uField.z);
            float clear = max(paved(at, vec2(21.0, 19.2), vec2(63.4, 5.7)), paved(at, vec2(1.8, -3.1), vec2(35.2, 14.5)));
            clear = max(clear, max(paved(at, vec2(-24.6, 12.9), vec2(2.6, 2.6)), max(paved(at, vec2(-5.2, 12.9), vec2(2.6, 2.6)), paved(at, vec2(11.0, 12.9), vec2(2.6, 2.6)))));
            clear = max(clear, 1.0 - smoothstep(7.4, 8.2, distance(at, vec2(77.0, 19.2))));
            clear = max(clear, paved(at, vec2(12.4, -20.4), vec2(7.4, 3.6)));
            // The planes standing there are swept too, but not the buildings behind them
            if (vInCity.y > 0.6) clear *= step(-5.6, at.y);
            white *= 1.0 - clear * 0.97;
          }
          // The airport's roofs are covered all over, with only small thin places
          if (vInCity.y > 4.0) {
            vec2 off = vInCity.xz - uField.xy;
            float near = 1.0 - smoothstep(36.0, 40.0, length(off - vec2(0.0, -8.0)));
            float even = uSnow * uKeeps * smoothstep(0.35, 0.75, up) * (0.62 + 0.38 * smoothstep(0.3, 0.6, drift(vInCity.xz * 2.3) * 0.6 + drift(vInCity.xz * 7.0) * 0.4));
            white = mix(white, max(white, even), near);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.83, 0.88, 0.95), white * 0.92);
        }
        totalEmissiveRadiance += diffuseColor.rgb * uOwn * uDark;
        totalEmissiveRadiance += diffuseColor.rgb * uFlash * (0.3 + 0.7 * smoothstep(-0.2, 0.9, up));
        if (uBeam > 0.0) {
          vec3 ray = vInCity - uBeamAt;
          float far = length(ray);
          float inBeam = smoothstep(uBeamWide, mix(uBeamWide, 1.0, 0.55), dot(ray / far, uBeamWay));
          float faces = max(0.0, dot(inverseTransformDirection(normal, viewMatrix), -ray / far));
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.86, 0.95, 1.0) * uBeam * inBeam * (0.25 + 0.75 * faces) * 1.6 / (1.0 + far * far * 0.0016);
        }
        if (uNight > 0.0) {
          vec3 lamps = texture2D(uLamps, (vInCity.xz - vec2(${MIDDLE[0]}.0, ${MIDDLE[1]}.0)) / ${SIDE}.0 + 0.5).rgb;
          // The lamps are lower than the roofs, so walls catch the light and roofs stay dark
          // On the hill, heights count from its level top
          float over = vInCity.y - ${HILLTOP.high.toFixed(1)} * (1.0 - smoothstep(${HILLTOP.level.toFixed(1)}, ${HILLTOP.foot.toFixed(1)}, distance(vInCity.xz, vec2(${HILLTOP.x.toFixed(1)}, ${HILLTOP.z.toFixed(1)}))));
          float reaches = exp(-max(over, 0.0) / 7.5) * (1.0 - 0.85 * smoothstep(0.2, 0.7, up) * smoothstep(2.2, 4.5, over));
          float on = 1.0 - smoothstep(uLit - 9.0, uLit, distance(vInCity.xz, uHome));
          totalEmissiveRadiance += diffuseColor.rgb * lamps * reaches * on * uNight * mix(2.6, 1.25, white);
        }`);
  };
  material.customProgramCacheKey = () => `${kind}, under lamps`;
  return material;
}

/** Colours that wash the walls of each place, and where they stand on its plot. */
const WASH: Record<string, Spot[]> = {
  home: [[-3, 7, 8, WARM, 0.55], [5, 6, 7, 0xffcf8a, 0.4], [7, -4, 7, 0xff9a5c, 0.35]],
  school: [[0, 9, 11, WARM, 0.75], [-7, 1, 11, 0xffb96a, 0.65], [4, -7, 10, 0xff9a4c, 0.55], [9, 4, 9, 0xffc26b, 0.6]],
  university: [[-4, 6, 9, 0xffc460, 0.8], [4, 6, 9, 0xffc460, 0.8], [0, -6, 9, 0x7f8dff, 0.6], [7, 0, 7, 0xff9d4d, 0.5], [-7, 0, 7, 0xff9d4d, 0.5]],
  offices: [[-1.85, 5, 8, 0xffcf8a, 0.8], [4, 5, 7, 0xffcf8a, 0.6], [-7, -2, 7, 0xffd9a0, 0.45], [7, -2, 7, 0xffc98a, 0.45], [0, -7, 7, 0xffd9a0, 0.4]],
  lab: [[-4.5, 5, 7, 0x8c9cff, 0.6], [2, 4.5, 9, 0xffd9a0, 0.7], [7.5, 0, 6, 0xffc98a, 0.5]],
  'coffee-shop': [[0, 5, 8, 0xffa94e, 0.8], [6, -0.6, 5, 0xffc67d, 0.6], [-5, 2, 6, 0xff8f5a, 0.4]],
  station: [[-4, 5, 8, 0xffc983, 0.8], [4, 5, 8, 0xffc983, 0.8], [0, -4, 9, 0xff8f5a, 0.5]],
  'secret-lair': [[0, 0, 7, 0x9a4dff, 0.8]],
  'clock-tower': [[0, 0, 11, 0xffb347, 0.95], [5, 5, 6, 0xff6f91, 0.5], [-5, 5, 6, 0x4fd6e0, 0.5], [5, -5, 6, 0xb57bff, 0.5], [-5, -5, 6, 0xffd24f, 0.5]],
  cinema: [[0, 6.2, 9.6, 0xffd9a8, 0.62], [-6, 3, 7, 0xffb08a, 0.42], [6, 3, 7, 0xffb08a, 0.42], [0, -7, 8, 0x7d8bff, 0.45]],
  shop: [[-2.6, 5, 6, 0xffc67d, 0.75], [2.6, 5, 6, 0xffc67d, 0.75], [0, 3.4, 5, 0xffe0ae, 0.4]],
  'basketball-court': [[-5, 0, 10, 0xffeccf, 0.85], [5, 0, 10, 0xffeccf, 0.85], [0, -6.5, 8, 0xffc98a, 0.45], [8.5, 0, 6, 0xffc98a, 0.35]],
  newspaper: [[-3.4, 5.4, 6.5, 0xffd08a, 0.8], [3.4, 5.4, 6.5, 0xffd08a, 0.8], [0, 6, 5, 0xffe6bd, 0.5], [-7, -1, 6, 0xff9d5c, 0.4], [7, -1, 6, 0xff9d5c, 0.4]],
  museum: [[-4, 6, 8, 0xffd58a, 0.9], [4, 6, 8, 0xffd58a, 0.9], [-7, -2, 7, 0xc77dff, 0.6], [7, -2, 7, 0xff8f6b, 0.6]],
  'signal-tower': [[0, 1, 8, 0xff5247, 0.85], [-3, 4, 6, 0xff9b4a, 0.5]],
  harbour: [
    // Along the quay, under the cranes and in the yard
    ...[-19, -8, 3, 14].map((x) => [x, -3, 12, 0xffbb6e, 0.42] as const),
    [8, 2, 14, 0xffe0ad, 0.4],
    [6, -10, 12, 0xffa24a, 0.4],
    [-6.6, -5, 8, 0xffc983, 0.4],
    // The dive station and the pier
    [-15, -4.5, 9, 0x4fd9ff, 0.75],
    ...[4.6, 11, 17.4, 23.8].map((z) => [-15, z, 8, 0xffc470, 0.5] as const),
    [-18.9, 14, 13, 0xcfe2ff, 0.55],
    [-11.9, 15, 8, 0x4fd9ff, 0.6],
    [-5, 37.5, 8, 0xff5a4a, 0.4],
    [43, 25, 8, 0x39f08c, 0.35],
  ],
  airport: [
    [-22, -7.5, 15, 0xffb866, 1.15],
    [-8, -7.5, 15, 0xffb866, 1.15],
    [6.8, -10, 12, 0xcfdcff, 0.75],
    [21.6, -8.5, 13, 0xffc675, 1.25],
    // Under the tall lamps
    [-29, 1, 15, 0xfff0d4, 0.6],
    [-10, 3, 16, 0xfff0d4, 0.6],
    [9, 3, 17, 0xfff0d4, 0.75],
    [27, 2, 14, 0xfff0d4, 0.55],
    [12, -21, 9, 0xffd9a0, 0.6],
    // The runway: a soft light all along
    ...[-34, -20, -6, 8, 22, 36, 50, 64, 77].map((x) => [x, 19.2, 13, x > 70 ? 0x9fd0ff : 0xffe6bd, 0.4] as const),
  ],
  'night-market': [[-4, 4, 6, 0xff5f7e, 0.9], [0, 4, 6, 0xffb63f, 0.9], [4, 4, 6, 0x4fe0c1, 0.8], [-4, -2, 6, 0xd077ff, 0.8], [0, -2, 6, 0xff8c42, 0.8], [4, -2, 6, 0x5aa9ff, 0.8]],
};

const css = (c: Colour, alpha: number) => `rgba(${(c >> 16) & 255},${(c >> 8) & 255},${c & 255},${alpha})`;

function paintMap(spots: Spot[]) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const draw = canvas.getContext('2d')!;
  draw.fillStyle = '#000';
  draw.fillRect(0, 0, size, size);
  draw.globalCompositeOperation = 'lighter';
  const scale = size / SIDE;
  for (const [x, z, reach, colour, power] of spots) {
    const [cx, cy, r] = [(x - MIDDLE[0] + SIDE / 2) * scale, (z - MIDDLE[1] + SIDE / 2) * scale, reach * scale];
    const pool = draw.createRadialGradient(cx, cy, 0, cx, cy, r);
    // Bright under the lamp, then a long soft edge
    for (const t of [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1]) pool.addColorStop(t, css(colour, (power * (1 - t) ** 1.5 * (1 + 0.4 * t)) / 1.05));
    draw.fillStyle = pool;
    draw.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.flipY = false;
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

/** All halos are one drawing: soft round points that add their light to what is behind them. */
function halos(sparks: Spark[]) {
  const g = new THREE.BufferGeometry();
  const colour = new THREE.Color();
  g.setAttribute('position', new THREE.Float32BufferAttribute(sparks.flatMap(([x, y, z]) => [x, y, z]), 3));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(sparks.flatMap(([, , , , c]) => colour.set(c).convertLinearToSRGB().toArray()), 3));
  g.setAttribute('kind', new THREE.Float32BufferAttribute(sparks.flatMap(([, , , size, , way = 0], i) => [size, way, (i * 0.618) % 1]), 3));
  const height = { value: 1 };
  const time = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: { ...shared, uHeight: height, uTime: time },
    vertexShader: /* glsl */ `
      attribute vec3 tint; attribute vec3 kind;
      uniform float uHeight, uTime, uNight, uLit, uDark, uTree, uTreeOwn, uWasOwn, uSwap; uniform vec3 uTreeA, uTreeB, uWasA, uWasB; uniform vec2 uHome;
      varying vec3 vTint;
      void main() {
        vec3 p = position;
        float t = uTime + kind.z * 40.0;
        float shine = 1.0;
        float lamps = uNight;
        vec3 own = tint;
        float grow = 1.0;
        if (kind.y > 3.5) { shine = (0.72 + 0.28 * sin(t * 1.7)) * smoothstep(uTree + 0.1, uTree - 0.5, p.y) * (1.0 + 1.6 * smoothstep(uTree - 2.2, uTree - 0.3, p.y) * step(uTree, 100.0)); lamps = uDark;
          // The star on top keeps its gold
          if (kind.x < 4.0) {
            float turn = step(0.5, fract(kind.z * 1.618));
            vec3 next = mix(mix(uTreeA, uTreeB, turn), tint, uTreeOwn);
            vec3 before = mix(mix(uWasA, uWasB, turn), tint, uWasOwn);
            float fresh = smoothstep(p.y - 0.4, p.y + 0.4, uSwap);
            own = mix(before, next, fresh);
            // Two colours alone have to outshine the baubles
            grow = 1.0 + 0.9 * (1.0 - mix(uWasOwn, uTreeOwn, fresh));
            shine *= 1.0 + 1.5 * exp(-pow((uSwap - p.y) * 1.2, 2.0));
          }
        }
        else if (kind.y > 2.5) { p += vec3(sin(t * 0.31), sin(t * 0.47) * 0.6, cos(t * 0.27)) * 1.3; shine = smoothstep(-0.1, 0.9, sin(t * 0.9)); }
        else if (kind.y > 1.5) shine = 0.15 + 0.85 * smoothstep(-0.2, 0.3, sin(uTime * 2.0));
        else if (kind.y > 0.5) shine = 0.72 + 0.28 * sin(t * 1.7);
        vec4 at = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        gl_PointSize = clamp(kind.x * grow * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 0.1), 2.0, uHeight * 0.16);
        // Up close a halo would hide what it hangs in front of
        shine *= smoothstep(1.0, 9.0, -at.z);
        vTint = own * shine * lamps * (1.0 - smoothstep(uLit - 6.0, uLit, distance(p.xz, uHome)));
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        float core = smoothstep(0.24, 0.08, d);
        gl_FragColor = vec4(vTint * (0.42 * soft * soft + 0.75 * core) + core * 0.3 * dot(vTint, vec3(0.33)), 1.0);
      }`,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = 5;
  const size = new THREE.Vector2();
  points.onBeforeRender = (renderer) => {
    height.value = renderer.getDrawingBufferSize(size).y;
  };
  return { points, move: (s: number) => (time.value = s) };
}

/** The lights the Christmas tree can wear: its own five colours first, then pairs. */
const DRESSES = [null, [0xff9a2a, 0xffb648], [0x1f6bff, 0x7fd0ff], [0xff2a1f, 0xffb02a], [0xa03cff, 0xff4fb4]] as const;

export interface Night {
  /** The next colours for the Christmas tree. */
  dress(): void;
  /** How high the new colours have climbed. */
  climb(height: number): void;
  group: THREE.Group;
  move(seconds: number): void;
  /** The clock tower goes into the ground, from 0 to 1, and `deep` metres in all. What hangs on it goes along. */
  sink(share: number, deep: number): void;
  /** `power` runs from 0 by day to 1 at night. `opened` is how far the opening has come, from 0 to 1. */
  set(power: number, opened: number): void;
  /** For the midnight show: how bright the lamps are, how high the tree is lit, and the light of the fireworks. */
  stage(lamps: number, tree: number, flash: THREE.Color, lit?: number, around?: THREE.Vector3): void;
  /** How much of the snow on the ground and the roofs there is. */
  thaw(snow: number): void;
}

/** `extra` brings the lights of a season along. */
export function buildNight(places: Place[], land: Land, extra?: { spots: Spot[]; sparks: Spark[] } | null): Night {
  const group = new THREE.Group();
  const spots: Spot[] = [...(extra?.spots ?? [])];
  const sparks: Spark[] = [...(extra?.sparks ?? [])];
  shared.uSnow.value = extra ? 1 : 0;
  const field = places.find((p) => p.id === 'airport');
  if (field) {
    const turn = THREE.MathUtils.degToRad(field.turn);
    shared.uField.value.set(...field.position, Math.cos(turn), Math.sin(turn));
  }
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /** From a spot on a plot to a spot in the city. */
  const from = (place: Place) => {
    const a = THREE.MathUtils.degToRad(place.turn);
    return (x: number, z: number) => [place.position[0] + x * Math.cos(a) + z * Math.sin(a), place.position[1] - x * Math.sin(a) + z * Math.cos(a)] as const;
  };

  /* ---------- street lamps ---------- */
  const posts: THREE.Matrix4[] = [];
  const step = new THREE.Object3D();
  const rail = land.rail.getSpacedPoints(300);
  const clear = (x: number, z: number) =>
    !harbourGround(x, z) &&
    !rail.some((p) => Math.hypot(p.x - x, p.z - z) < 2) &&
    !posts.some((m) => Math.hypot(m.elements[12]! - x, m.elements[14]! - z) < 5.5) &&
    !places.some((p) => {
      const [dx, dz] = [x - p.position[0], z - p.position[1]];
      if (p.id === 'airport') return dx > -46 && dx < 96 && dz > -25 && dz < 34;
      // Nothing stands between the street and the posters of the cinema
      if (p.id === 'cinema' && p.open) {
        const a = (p.turn * Math.PI) / 180;
        const [across, ahead] = [dx * Math.cos(a) - dz * Math.sin(a), dx * Math.sin(a) + dz * Math.cos(a)];
        if (Math.abs(across) < 6 && ahead > 0 && ahead < 17) return true;
      }
      // Nor between the railway and the boards of the station
      if (p.id === 'station' && p.open) {
        const a = (p.turn * Math.PI) / 180;
        const [across, ahead] = [dx * Math.cos(a) - dz * Math.sin(a), dx * Math.sin(a) + dz * Math.cos(a)];
        if (Math.abs(across) < 7 && ahead > 0 && ahead < 17) return true;
      }
      // The shop takes less room than the other plots, but its window stays free
      if (p.id === 'shop') return Math.abs(dx) < 6 && dz > -5 && dz < 8;
      // The way through the gate of the station stays free, and the station lights it
      if (p.id === 'signal-tower') return Math.hypot(dx, dz) < 14;
      return Math.hypot(dx, dz) < (plotOf(p.id) > 13 ? 14 : 8);
    });
  const lineOf = (road: THREE.Curve<THREE.Vector3>, half: number, every: number, both: boolean) => {
    const n = Math.floor(road.getLength() / every);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const p = road.getPointAt(t);
      const d = road.getTangentAt(t);
      const side = both && i % 2 ? -1 : 1;
      const [x, z] = [p.x + d.z * half * side, p.z - d.x * half * side];
      if (!clear(x, z)) continue;
      const base = heightAt(x, z);
      step.position.set(x, base, z);
      // The arm reaches out over the road
      step.rotation.set(0, Math.atan2(p.x - x, p.z - z), 0);
      step.updateMatrix();
      posts.push(step.matrix.clone());
      const [lx, lz] = [THREE.MathUtils.lerp(x, p.x, 0.42), THREE.MathUtils.lerp(z, p.z, 0.42)];
      spots.push([lx, lz, 8.5, WARM, 1.05]);
      sparks.push([lx, base + 3.62, lz, 3.1, 0xffbd6e]);
    }
  };
  lineOf(land.ring, 2.75, 7.5, true);
  land.streets.forEach((s) => lineOf(s, 1.95, 7, true));
  const pole = mergeGeometries([
    new THREE.CylinderGeometry(0.07, 0.11, 3.7, 6).translate(0, 1.85, 0),
    new THREE.CylinderGeometry(0.2, 0.24, 0.3, 8).translate(0, 0.15, 0),
    new THREE.BoxGeometry(0.08, 0.08, 1.15).translate(0, 3.7, 0.5),
    new THREE.BoxGeometry(0.34, 0.08, 0.6).translate(0, 3.74, 1.05),
  ]);
  const lamps = new THREE.InstancedMesh(pole, underLamps(new THREE.MeshStandardMaterial({ color: 0x3d4650, roughness: 0.6 })), posts.length);
  posts.forEach((m, i) => lamps.setMatrixAt(i, m));
  lamps.frustumCulled = false;
  lamps.castShadow = true;
  const lit = new THREE.MeshBasicMaterial();
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 0.08, 0.52).translate(0, 3.66, 1.05), lit, posts.length);
  posts.forEach((m, i) => heads.setMatrixAt(i, m));
  heads.frustumCulled = false;
  group.add(lamps, heads);

  /* ---------- the shore ---------- */
  land.shore.forEach(([x, z, wx, wz], i) => {
    // The surf has a faint blue-green glow, as warm seas do on some nights
    if (i % 5 === 0) spots.push([wx, wz, 8, 0x1fc7c9, 0.4]);
    if (i % 9 === 4 && clear(x, z)) {
      spots.push([x, z, 5, 0xffa659, 0.6]);
      sparks.push([x, 0.7, z, 1.5, 0xffb56b]);
    }
  });

  /* ---------- the places ---------- */
  const bulbs: { at: THREE.Vector3; colour: Colour }[] = [];
  const wires: number[] = [];
  /** Which bulbs, wires and lamps hang on the clock tower. */
  let tower: Record<'spark' | 'bulb' | 'wire' | 'x' | 'z' | 'lamp' | 'bulbEnd' | 'wireEnd' | 'end', number> | null = null;
  const string = (a: THREE.Vector3, b: THREE.Vector3, sag: number, gap = 0.9) => {
    const n = Math.max(3, Math.round(a.distanceTo(b) / gap));
    let last = a;
    for (let i = 1; i <= n; i++) {
      const p = a.clone().lerp(b, i / n);
      p.y -= Math.sin((i / n) * Math.PI) * sag;
      wires.push(last.x, last.y, last.z, p.x, p.y, p.z);
      last = p;
      if (i === n) break;
      const colour = PARTY[bulbs.length % PARTY.length]!;
      bulbs.push({ at: p, colour });
      sparks.push([p.x, p.y - 0.1, p.z, 1.7, colour, 1]);
    }
  };
  for (const place of places) {
    const at = from(place);
    const put = (x: number, y: number, z: number) => {
      const [px, pz] = at(x, z);
      return new THREE.Vector3(px, y, pz);
    };
    const shine = (x: number, y: number, z: number, size: number, colour: Colour, way = 0) => {
      const p = put(x, y, z);
      sparks.push([p.x, p.y, p.z, size, colour, way]);
    };
    if (!place.nightOnly) (WASH[place.id] ?? []).forEach(([x, z, r, c, power]) => spots.push([...at(x, z), r, c, power * (place.open ? 1 : 0.8)]));
    switch (place.id) {
      case 'clock-tower':
        // Strings of coloured bulbs from the tower to posts around the square
        const first = { spark: sparks.length, bulb: bulbs.length, wire: wires.length / 3, x: place.position[0], z: place.position[1] };
        for (let i = 0; i < 8; i++) {
          // The Christmas tree and the crib need the front of the square
          if (extra && (i < 2 || i === 7)) continue;
          const a = ((i + 0.5) * Math.PI) / 4;
          const foot = put(Math.sin(a) * 7.4, 3.4, Math.cos(a) * 7.4);
          string(put(Math.sin(a) * 1.8, 8.6, Math.cos(a) * 1.8), foot, 0.9);
          wires.push(foot.x, 0, foot.z, foot.x, 3.4, foot.z);
        }
        tower = { ...first, lamp: sparks.length, bulbEnd: bulbs.length, wireEnd: wires.length / 3, end: 0 };
        // The bell has its own light, and so do the corners of the balcony and the door
        shine(0, 17, 0, 3, 0xffa53d);
        for (const [x, z] of [[2.12, 2.12], [-2.12, 2.12], [2.12, -2.12], [-2.12, -2.12]] as const) shine(x, 12.4, z, 1.5, 0xffc56b);
        for (const x of [-1.25, 1.25]) shine(x, 2.05, 2.5, 1.6, 0xffc56b);
        tower.end = sparks.length;
        break;
      case 'night-market':
        for (const x of [-5.9, -2, 2, 5.9]) string(put(x, 3.1, -4.6), put(x, 3.1, 4), 0.5, 0.8);
        for (const z of [-4.8, -0.5, 4.2]) string(put(-6, 3.2, z), put(6, 3.2, z), 0.4, 0.8);
        break;
      case 'coffee-shop':
        for (const [x, y, z] of CAFE_LAMPS) shine(x, y - 0.06, z, 1.7, 0xffc56b);
        break;
      case 'station':
        for (const [x, y, z] of STATION_LAMPS) shine(x, y, z, 1.7, 0xffc56b);
        break;
      case 'cinema':
        // The bulbs of its sign are its own (cinema/front.ts)
        shine(0, 12.05, 3.2, 2.2, 0xff4338, 2);
        break;
      case 'shop':
        for (const [x, y, z] of LAMPS) shine(x, y - 0.06, z, 1.7, 0xffd08a);
        break;
      case 'newspaper':
        for (const [x, y, z] of PRESS_LAMPS) shine(x, y - 0.12, z, 1.7, 0xffd08a);
        break;
      case 'basketball-court':
        for (const [x, z] of POLES) shine(x, POLE_TOP + 0.2, z, 3.6, 0xf3f6ff);
        break;
      case 'signal-tower':
        // On the mast, which stands at the back of the plot
        const up = heightAt(...place.position);
        shine(2.9, up + 22.4, -3.2, 3.6, 0xff4338, 2);
        for (const y of [8, 12, 16]) shine(2.9, up + y + 0.4, -2.2, 1.4, 0xff6a50);
        break;
      case 'offices':
        shine(...BEACON, 1.5, 0xff5247, 2);
        break;
      case 'harbour':
        if (!place.open) break;
        for (const [z, side] of [[4.6, 1], [11, -1], [17.4, 1], [23.8, -1]] as const) shine(-15 + side * 1.06, 2.5, z, 2.2, 0xffc470);
        // Lamps under the long arms of the cranes, and red ones on top so that nothing flies into them
        for (const x of CRANES) {
          for (const z of [-4, 1.4, 6]) shine(x, 8, z, 2.4, 0xfff0d4);
          shine(x, 11.4, -1.4, 2, 0xff4338, 2);
        }
        for (const { at: [x, y, z], colour } of beacons) shine(x, y, z, 5, colour, 2);
        for (let i = 0; i < 12; i++) shine(-15 + Math.sin(i * 0.5236) * 3.3, 2.75, -5 + Math.cos(i * 0.5236) * 3.3, 1.2, 0x7fe6ff, 1);
        for (let x = -20; x < 21; x += 5.8) shine(x, 0.5, -0.3, 1.2, 0xffb35c);
        string(put(-9.4, 2.35, -6.4), put(-3.8, 2.35, -6.4), 0.3, 0.7);
        break;
      case 'airport':
        // Along both edges of the runway: red where it ends, white elsewhere
        for (let x = -39; x <= 69; x += 6) for (const z of [14.15, 24.25]) shine(x, 0.48, z, 2.3, x < -30 ? 0xff5a4a : 0xffe9c4);
        for (let x = -36; x <= 66; x += 4) shine(x, 0.24, 19.2, 1.3, x < -28 ? 0xff5a4a : 0xf4f8ff);
        for (const z of [-3.6, -1.8, 0, 1.8, 3.6]) shine(66.6, 0.3, 19.2 + z, 2, 0x49ff8b);
        // Blue round the turning place, green along the ways to the stands
        for (let a = 0; a < 12; a++) shine(77 + Math.cos(a * 0.5236) * 7.8, 0.3, 19.2 + Math.sin(a * 0.5236) * 7.8, 1.7, 0x4aa8ff);
        for (const tx of [-24.6, -5.2, 11]) for (const z of [9.6, 11.4, 13.2, 15]) {
          shine(tx, 0.24, z, 1.2, 0x5affa0);
          for (const dx of [-2.7, 2.7]) if (z > 11) shine(tx + dx, 0.3, z, 1.5, 0x4aa8ff);
        }
        // Rows over the beach that lead planes in, one after the other
        for (let i = 0; i < 5; i++) for (const dz of [-1.4, -0.7, 0, 0.7, 1.4]) shine(86 + i * 3.2, 0.62, 19.2 + dz * (1 - i * 0.06), 2, 0xfff6dd, i % 2 ? 0 : 1);
        for (let i = 0; i < 4; i++) shine(51 + i * 0.85, 0.36, 25.95, 1.1, i < 2 ? 0xffffff : 0xff4b42);
        shine(7.35, 19.5, -11.82, 2.8, 0xff4338, 2);
        for (const x of [-17.35, -12.25]) shine(x, 2.25, -7.25, 1.6, 0xffc56b);
        for (const x of [-24.6, -14.8, -5]) shine(x, 5.2, -7.6, 2.1, 0xffcb7d);
        for (const x of [18.6, 21.6, 24.6]) shine(x, 4.3, -9.4, 1.8, 0xffc470);
        for (const [x, z] of [[-32.2, -6.2], [1.8, -6.2], [16.4, -5.9]] as const) for (const dx of [-0.55, 0, 0.55]) shine(x + dx, 7.65, z, 2.3, 0xfff0d4);
        // Fairy lights along the terrace and round the little tree, in the season
        if (extra) {
          for (const from of [-29.6, -10]) for (let i = 0; i <= 18; i++) shine(from + i * 0.55, 5.05 - Math.abs(Math.sin(i * 0.7)) * 0.22, -8.1, 0.8, PARTY[i % PARTY.length]!, i % 3 === 0 ? 1 : 0);
          for (let i = 0; i < 16; i++) shine(-9.2 + Math.cos(i * 2.4) * 0.9 * (1 - i / 16), 0.75 + (i / 16) * 1.9, -5.4 + Math.sin(i * 2.4) * 0.9 * (1 - i / 16), 0.7, PARTY[i % PARTY.length]!, 1);
          shine(-9.2, 2.9, -5.4, 1.8, 0xffd36b);
        }
        break;
    }
  }

  // Fireflies among the trees at the back
  for (let i = 0; i < 70; i++) {
    const t = land.trees[Math.floor(random() * land.trees.length)]!;
    sparks.push([t.x + random() * 2 - 1, t.y + 2.6 + random() * 1.6, t.z + 1.4, 1.5, random() > 0.4 ? 0xd9ff6b : 0xffd86b, 3]);
  }

  const glass = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 7, 5), new THREE.MeshBasicMaterial({ toneMapped: false }), bulbs.length);
  bulbs.forEach(({ at, colour }, i) => {
    glass.setMatrixAt(i, new THREE.Matrix4().makeTranslation(at.x, at.y - 0.1, at.z));
    glass.setColorAt(i, new THREE.Color(colour));
  });
  glass.frustumCulled = false;
  const wire = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)), new THREE.LineBasicMaterial({ color: 0x4a4f5c, transparent: true, opacity: 0.45 }));
  const glow = halos(sparks);
  group.add(glass, wire, glow.points);

  const home = places.find((p) => p.id === 'home');
  const doorstep = new THREE.Vector2(...(home?.position ?? [0, 0]));
  shared.uHome.value.copy(doorstep);
  const snow = shared.uSnow.value;
  shared.uLamps.value = paintMap(spots);

  let level = 1;
  let given: [number, number] = [0, 1];
  let reach = Infinity;
  let worn = 0;
  let sunk = 0;
  const night: Night = {
    group,
    dress() {
      worn = (worn + 1) % DRESSES.length;
      shared.uWasA.value.copy(shared.uTreeA.value);
      shared.uWasB.value.copy(shared.uTreeB.value);
      shared.uWasOwn.value = shared.uTreeOwn.value;
      shared.uSwap.value = -1;
      const pair = DRESSES[worn];
      shared.uTreeOwn.value = pair ? 0 : 1;
      if (pair) [shared.uTreeA, shared.uTreeB].forEach((u, i) => u.value.set(pair[i]!).convertLinearToSRGB());
    },
    climb: (height) => void (shared.uSwap.value = height),
    move: glow.move,
    sink(share, deep) {
      if (!tower || share === sunk) return;
      sunk = share;
      // The strings go slack: each hangs from its post down to the grass
      const slack = (x: number, y: number, z: number) => (y < 0.01 ? y : THREE.MathUtils.lerp(y, Math.max(0.5, (Math.hypot(x - tower!.x, z - tower!.z) - 5.6) * 1.9), share));
      const [points, lines] = [glow.points.geometry.attributes.position as THREE.BufferAttribute, wire.geometry.attributes.position as THREE.BufferAttribute];
      for (let i = tower.spark; i < tower.end; i++) {
        const [x, y, z] = sparks[i]!;
        points.setY(i, i < tower.lamp ? slack(x, y, z) : y - share * deep);
      }
      for (let i = tower.wire; i < tower.wireEnd; i++) lines.setY(i, slack(wires[i * 3]!, wires[i * 3 + 1]!, wires[i * 3 + 2]!));
      const place = new THREE.Matrix4();
      for (let i = tower.bulb; i < tower.bulbEnd; i++) {
        const { at } = bulbs[i]!;
        glass.setMatrixAt(i, place.makeTranslation(at.x, slack(at.x, at.y - 0.1, at.z), at.z));
      }
      points.needsUpdate = lines.needsUpdate = glass.instanceMatrix.needsUpdate = true;
    },
    thaw: (share) => void (shared.uSnow.value = snow * share),
    stage(lamps, tree, flash, lit = Infinity, around) {
      if (around) shared.uHome.value.set(around.x, around.z);
      else shared.uHome.value.copy(doorstep);
      level = lamps;
      reach = lit;
      shared.uTree.value = tree;
      shared.uFlash.value.copy(flash);
      night.set(...given);
    },
    set(power, opened) {
      given = [power, opened];
      shared.uDark.value = power;
      shared.uNight.value = power * level;
      shared.uLit.value = reach < 1000 ? reach : opened >= 1 ? 1000 : THREE.MathUtils.smoothstep(opened, 0.25, 1) * 150;
      lit.color.set(0x9aa0a4).lerp(new THREE.Color(0xffd79a), power * level * (opened < 0.6 ? 0 : 1));
      glow.points.visible = power > 0.02;
      // The strings hang on buildings that are still on their way up
      glass.visible = wire.visible = opened > 0.55;
    },
  };
  return night;
}
