import * as THREE from 'three';
import { LIGHT } from '../massing';
import { LAND, land, rings, SKY, type Mood } from './world';

/*
 * The six places of the flight. Each one is a ground that is made up from a few pictures of hills, dunes or ice, which the
 * graphics card combines on the way, a sky with its own light, and sometimes something that stands or glows in it.
 */

const { clamp, lerp } = THREE.MathUtils;

export type PlaceId = 'himalayas' | 'sahara' | 'aurora' | 'tokyo' | 'arctic' | 'space';
export interface Scenery {
  /** Everything that belongs to the place, ready to be put into the world. */
  group: THREE.Group;
  mood: Mood;
  /** How high the clouds lie, if there are any, how thick the wisps are, and how fast the ground goes by. */
  deck: number | null;
  wisp: number;
  speed: number;
  /** In feet, for the instruments. */
  high: number;
  /** Where the camera starts: round the jet, up, and how far away. */
  view: readonly [yaw: number, up: number, away: number];
  /** What brightens the heat view: how warm the ground is, from 0 to 1. */
  warmth: number;
  move(t: number, gone: number): void;
  dispose(): void;
}
type Uniforms = Record<string, { value: unknown }>;

const dice = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** A picture that repeats, with the height in red and how steep it is in green and blue. */
function relief(N: number, height: (u: number, v: number) => number, extra?: (u: number, v: number) => number) {
  const h = new Float32Array(N * N);
  let [low, high] = [Infinity, -Infinity];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const v = (h[y * N + x] = height(x / N, y / N));
    low = Math.min(low, v);
    high = Math.max(high, v);
  }
  const half = THREE.DataUtils.toHalfFloat;
  const data = new Uint16Array(N * N * 4);
  const at = (x: number, y: number) => (h[((y + N) % N) * N + ((x + N) % N)]! - low) / (high - low);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = (y * N + x) * 4;
    data[o] = half(at(x, y));
    data[o + 1] = half(((at(x + 1, y) - at(x - 1, y)) * N) / 2);
    data[o + 2] = half(((at(x, y + 1) - at(x, y - 1)) * N) / 2);
    data[o + 3] = half(extra ? extra(x / N, y / N) : 1);
  }
  const map = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.HalfFloatType);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

/** Soft noise that repeats after 1 in both directions. */
function noise(seed: number) {
  const random = dice(seed);
  const table = Float32Array.from({ length: 4096 }, random);
  return (u: number, v: number, cells: number) => {
    const [x, y] = [u * cells, v * cells];
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [fx, fy] = [x - i, y - j];
    const [sx, sy] = [fx * fx * fx * (fx * (fx * 6 - 15) + 10), fy * fy * fy * (fy * (fy * 6 - 15) + 10)];
    const g = (a: number, b: number) => {
      const k = ((((i + a) % cells) + cells) % cells) * 57 + ((((j + b) % cells) + cells) % cells) * 131 + cells * 17;
      const turn = table[k & 4095]! * Math.PI * 2;
      return Math.cos(turn) * (fx - a) + Math.sin(turn) * (fy - b);
    };
    return lerp(lerp(g(0, 0), g(1, 0), sx), lerp(g(0, 1), g(1, 1), sx), sy) * 1.5;
  };
}

/** Sharp ridges with valleys that run down from them. */
function ridges() {
  const n = noise(7);
  return relief(LIGHT ? 256 : 512, (u, v) => {
    const [wu, wv] = [u + 0.05 * n(u, v, 3), v + 0.05 * n(u + 0.31, v + 0.17, 3)];
    let [sum, strong, weight] = [0, 1, 1];
    for (let cells = 3; cells <= 96; cells *= 2) {
      let r = 1 - Math.abs(n(wu, wv, cells));
      r *= r * weight;
      weight = clamp(r * 1.7, 0, 1);
      sum += r * strong;
      strong *= 0.5;
    }
    return sum;
  });
}
/** Dunes with a long windward side and a steep one behind the crest. */
function dunes() {
  const n = noise(19);
  return relief(LIGHT ? 256 : 512, (u, v) => {
    const wave = (cells: number, bend: number, shift: number) => {
      const x = (u * cells + bend * n(u + shift, v, 3) + bend * 0.45 * n(u, v + shift, 7) + 100) % 1;
      const k = x < 0.7 ? x / 0.7 : 1 - (x - 0.7) / 0.3;
      return k * k * (3 - 2 * k) * 0.45 + k * 0.55;
    };
    return wave(6, 1.5, 0.1) * (0.65 + 0.5 * n(u, v, 4)) + 0.16 * wave(17, 1.4, 0.6) * (0.6 + 0.6 * n(u + 0.4, v, 6)) + 0.35 * n(u, v, 2);
  });
}
/** Plates of ice: how far it is to the next crack, and a tone of its own for each plate. */
function floes() {
  const random = dice(31);
  const cells = 9;
  const px = Float32Array.from({ length: cells * cells }, random);
  const py = Float32Array.from({ length: cells * cells }, random);
  const tone = Float32Array.from({ length: cells * cells }, random);
  const n = noise(5);
  let last = 0;
  const near = (u: number, v: number) => {
    const [x, y] = [(u + 0.012 * n(u, v, 24)) * cells, (v + 0.012 * n(u + 0.3, v, 24)) * cells];
    const [i, j] = [Math.floor(x), Math.floor(y)];
    let [a, b] = [9, 9];
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
      const k = ((j + q + cells) % cells) * cells + ((i + p + cells) % cells);
      const d = Math.hypot(i + p + px[k]! - x, j + q + py[k]! - y);
      if (d < a) [b, a, last] = [a, d, tone[k]!];
      else if (d < b) b = d;
    }
    return b - a;
  };
  return relief(LIGHT ? 256 : 512, near, (u, v) => (near(u, v), last));
}

const TURN = 'mat2(0.8, 0.6, -0.6, 0.8)';
/** Pieces that every ground uses. `hill` gives height and slope at a spot of the ground, `paint` its colour. */
function ground({ u, maps, hill, paint, cell, sea = false, size = 1, detail = 1 }: { u: Uniforms; maps: Record<string, THREE.Texture>; hill?: string; paint: string; /** How close together the points of the hills are near the jet. */ cell?: number; sea?: boolean; size?: number; detail?: number }) {
  const names = Object.keys(maps).map((k) => `uniform sampler2D ${k};`).join(' ');
  const shape = hill ?? 'return vec3(0.0);';
  const [around, many] = LIGHT ? [150, 110] : [260, 190];
  const mesh = new THREE.Mesh(cell ? land(cell) : rings(60, 90000, Math.round(around * detail), Math.round(many * detail)), new THREE.ShaderMaterial({
    uniforms: { ...u, ...Object.fromEntries(Object.entries(maps).map(([k, value]) => [k, { value }])) },
    vertexShader: /* glsl */ `
      ${names} uniform float uGone, uFloor, uBend;
      varying vec3 vAt; varying float vHigh;
      ${LAND}
      vec3 hill(vec2 p, float z, float far) { ${shape.replace(/texture2D\((\w+), ([^;]*?\/ ([\d.]+)[^;]*?)\)\.(xyzw|xyz)/g, 'textureLod($1, $2, lod($3)).$4')} }
      void main() {
        vec3 p = ${cell ? 'vec3(onLand(position), 0.0).xzy' : `position * ${size.toFixed(1)}`};
        float far = length(p.xz);
        vHigh = hill(vec2(p.x - uGone, p.z), p.z, far).x;
        ${sea ? 'vHigh = max(vHigh, 0.0);' : ''}
        p.y = uFloor + vHigh - far * far * uBend;
        vAt = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${SKY} ${names}
      uniform float uGone, uMist, uT, uHeat, uHaze, uWarmth; uniform vec3 uLit, uShade, uMistColour;
      varying vec3 vAt; varying float vHigh;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      vec3 hill(vec2 p, float z, float far) { ${shape} }
      void main() {
        vec2 p = vec2(vAt.x - uGone, vAt.z);
        vec3 view = vAt - cameraPosition;
        float far = length(view);
        view /= far;
        vec3 h = hill(p, vAt.z, far);
        vec3 col;
        ${paint}
        vec3 air = skyAt(normalize(vec3(view.x, max(view.y, -uDip) + 0.004, view.z)));
        col = mix(col, air, 1.0 - exp(-pow(far / uHaze, 1.3)));
        if (uHeat > 0.0) col = mix(col, vec3(0.03, 0.02, 0.12) + vec3(0.32, 0.1, 0.42) * (uWarmth + 0.5 * dot(col, vec3(0.33))), uHeat);
        gl_FragColor = vec4(mix(col, uMistColour, uMist), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = -6;
  return mesh;
}

/** Drawn before the jet. An order on the group itself would put it before the sky as well. */
function behind(group: THREE.Group) {
  group.traverse((o) => {
    if (!(o as THREE.Mesh).isMesh) return;
    o.frustumCulled = false;
    o.renderOrder = -5;
  });
}
function letGo(group: THREE.Group, maps: { dispose(): void }[]) {
  group.traverse((o) => {
    const m = o as THREE.Mesh;
    m.geometry?.dispose?.();
    (m.material as THREE.Material | undefined)?.dispose?.();
  });
  maps.forEach((m) => m.dispose());
}

const LIGHTING = `
  vec3 way = normalize(vec3(uWay.x, uWay.y + 0.05, uWay.z));`;

type Build = (u: Uniforms, billows: THREE.Texture) => Scenery;

const himalayas: Build = (u, billows) => {
  const map = ridges();
  const group = new THREE.Group();
  group.add(ground({
    u: { ...u, uFloor: { value: -4300 }, uHaze: { value: 30000 }, uWarmth: { value: 0.05 } }, maps: { uRidge: map, uPuffs: billows }, cell: 56,
    hill: `
      vec2 q = ${TURN} * p;
      vec3 a = texture2D(uRidge, p / 34000.0 + 0.13).xyz;
      vec3 b = texture2D(uRidge, q / 9700.0 + 0.4).xyz;
      vec3 c = texture2D(uRidge, p / 2700.0 + 0.7).xyz;
      float near = 1.0 - smoothstep(4000.0, 16000.0, far);
      // They fly along a valley
      float open = mix(0.52, 1.0, smoothstep(600.0, 8000.0, abs(z)));
      float big = a.x * a.x * (1.6 - 0.6 * a.x);
      float h = (big * 4700.0 + b.x * a.x * 1500.0 + c.x * b.x * 330.0 * near) * open;
      vec2 s = (3.2 * a.x - 1.8 * a.x * a.x) * a.yz * 4700.0 / 34000.0 + (b.yz * a.x * 1500.0 / 9700.0) * ${TURN} + a.yz * b.x * 1500.0 / 34000.0 + c.yz * b.x * 330.0 / 2700.0 * (0.35 + 0.65 * near);
      return vec3(h, s * open);`,
    paint: `${LIGHTING}
      vec3 e = texture2D(uRidge, p / 640.0).xyz;
      vec2 s = h.yz + e.yz * 60.0 / 640.0 * (1.0 - smoothstep(2500.0, 9000.0, far));
      vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
      float light = max(dot(n, way), 0.0);
      float snow = smoothstep(0.40, 0.56, n.y + 0.16 * (e.x - 0.4) + 0.00003 * (vHigh - 1600.0));
      vec3 rock = mix(vec3(0.045, 0.04, 0.05), vec3(0.13, 0.105, 0.1), e.x);
      vec3 base = mix(rock, vec3(0.86, 0.9, 1.0), snow);
      // The first light only reaches the high slopes
      float reach = smoothstep(500.0, 2300.0, vHigh);
      col = base * (uShade * 0.75 + uLit * light * 1.75 * mix(0.25, 1.0, reach));`,
  }));
  return {
    group, deck: -3150, wisp: 0.1, speed: 420, high: 80000, view: [150, 10, 48], warmth: 0.05,
    mood: { zenith: 0x27508f, horizon: 0xffa9a0, sun: 0xffb27a, way: [-0.35, 0.16, 0.85], lit: 0xffc4a0, shade: 0x5a6ba6, stars: 0.25, strong: 1 },
    move() {}, dispose: () => letGo(group, [map]),
  };
};

const sahara: Build = (u, billows) => {
  const map = dunes();
  const group = new THREE.Group();
  group.add(ground({
    u: { ...u, uFloor: { value: -900 }, uHaze: { value: 26000 }, uWarmth: { value: 0.75 } }, maps: { uDune: map, uPuffs: billows }, cell: 16,
    hill: `
      vec2 q = ${TURN} * p;
      vec3 a = texture2D(uPuffs, q / 30000.0).xyz;
      vec3 b = texture2D(uDune, p / 9000.0).xyz;
      vec3 c = texture2D(uDune, q / 1700.0 + 0.3).xyz;
      float near = 1.0 - smoothstep(3000.0, 9000.0, far);
      float h = a.x * 300.0 + b.x * 230.0 + c.x * 26.0 * near;
      return vec3(h, (a.yz * 300.0 / 30000.0) * ${TURN} + b.yz * 230.0 / 9000.0 + (c.yz * 26.0 / 1700.0) * ${TURN});`,
    paint: `${LIGHTING}
      vec3 e = texture2D(uDune, p / 260.0).xyz;
      vec2 s = h.yz * 1.1 + e.yz * 1.8 / 260.0 * (1.0 - smoothstep(600.0, 2600.0, far));
      vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
      float light = smoothstep(-0.02, 0.6, dot(n, way));
      vec3 sand = mix(vec3(0.62, 0.25, 0.085), vec3(0.8, 0.4, 0.16), texture2D(uPuffs, p / 14000.0).x);
      col = sand * (uShade * 1.3 + uLit * light * 1.05);
      col += uSun * 0.12 * pow(max(dot(reflect(view, n), uWay), 0.0), 8.0);`,
  }));
  return {
    group, deck: null, wisp: 0.04, speed: 300, high: 72000, view: [212, 12, 50], warmth: 0.75,
    mood: { zenith: 0x2f6fb5, horizon: 0xf6cfa0, sun: 0xffd08a, way: [0.72, 0.24, -0.62], lit: 0xffdcae, shade: 0x6d5a7a, stars: 0, strong: 1.1 },
    move() {}, dispose: () => letGo(group, [map]),
  };
};

const aurora: Build = (u, billows) => {
  const map = ridges();
  const group = new THREE.Group();
  group.add(ground({
    u: { ...u, uFloor: { value: -2300 }, uHaze: { value: 34000 }, uWarmth: { value: 0 } }, maps: { uRidge: map, uPuffs: billows }, cell: 36, sea: true,
    hill: `
      vec2 q = ${TURN} * p;
      vec3 a = texture2D(uRidge, p / 26000.0 + 0.5).xyz;
      vec3 b = texture2D(uRidge, q / 6100.0 + 0.2).xyz;
      float h = a.x * a.x * 1900.0 + b.x * a.x * 620.0 - 420.0;
      vec2 s = 2.0 * a.x * a.yz * 1900.0 / 26000.0 + (b.yz * a.x * 620.0 / 6100.0) * ${TURN};
      // The sea fills the valleys
      float land = smoothstep(0.0, 60.0, h);
      return vec3(h, s * land);`,
    paint: `${LIGHTING}
      vec3 e = texture2D(uRidge, p / 900.0).xyz;
      vec3 n = normalize(vec3(-h.y - e.y * 0.07, 1.0, -h.z - e.z * 0.07));
      // The shore is drawn for every point of the picture, so it has no corners
      float land = smoothstep(0.0, 14.0 + fwidth(h.x), h.x);
      float snow = smoothstep(0.42, 0.86, n.y + 0.14 * (e.x - 0.4));
      vec3 base = mix(vec3(0.12, 0.15, 0.2), vec3(0.75, 0.85, 1.0), snow);
      // Ice at the edge of the water
      base = mix(base, vec3(0.5, 0.62, 0.72), 0.6 * (1.0 - smoothstep(0.0, 60.0, h.x)));
      float glow = 0.75 + 0.25 * sin(uT * 0.5 + p.x * 0.0002);
      col = base * 0.6 * (uShade * 0.6 + uLit * max(dot(n, way), 0.0) * 0.9 + vec3(0.04, 0.3, 0.17) * glow * (0.4 + 0.6 * n.y));
      // The lights again, in the water
      float calm = 1.0 - smoothstep(2500.0, 12000.0, far);
      vec2 ripple = (texture2D(uPuffs, p / 1700.0 + uT * 0.002).yz + texture2D(uPuffs, p / 610.0 - uT * 0.004).yz) * 0.006 * calm;
      vec3 w = reflect(view, normalize(vec3(ripple.x, 1.0, ripple.y)));
      float rows = texture2D(uPuffs, vec2(atan(w.z, w.x) * 0.9 + uT * 0.003, 0.31)).x;
      vec3 water = vec3(0.004, 0.014, 0.028) + vec3(0.05, 0.46, 0.28) * glow * pow(clamp(1.0 - w.y, 0.0, 1.0), 3.0) * (0.25 + 0.95 * rows * rows);
      col = mix(water, col, land);`,
  }));
  const curtain = new THREE.PlaneGeometry(1, 1, LIGHT ? 200 : 420, 6);
  // Where the middle of each one is, which way it runs, how long it is, and when it moves
  const curtains = [[-26000, -9000, 1.15, 70000, 0], [-9000, -30000, 0.25, 90000, 2.1], [-15000, 27000, -0.3, 90000, 4.4], [30000, 6000, 1.4, 90000, 5.6]].map(([x, z, turn, long, phase]) => {
    const m = new THREE.Mesh(curtain, new THREE.ShaderMaterial({
      uniforms: { ...u, uFrom: { value: new THREE.Vector4(x, z, Math.cos(turn!), Math.sin(turn!)) }, uLong: { value: long }, uPhase: { value: phase }, uPuffs: { value: billows } },
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        uniform float uT, uLong, uPhase; uniform vec4 uFrom; varying vec2 vUv; varying float vFold; varying vec3 vAt;
        void main() {
          vUv = uv;
          float x = position.x * uLong;
          float bend = sin(x * 0.00011 + uPhase + uT * 0.05) * 4200.0 + sin(x * 0.00031 - uT * 0.09 + uPhase * 2.0) * 1300.0;
          vFold = cos(x * 0.00031 - uT * 0.09 + uPhase * 2.0);
          vec3 p = vec3(x, 2600.0 + (position.y + 0.5) * 13500.0 * (0.8 + 0.2 * sin(x * 0.0002 + uPhase)), bend + (position.y + 0.5) * 2400.0);
          p.xz = uFrom.xy + p.x * uFrom.zw + p.z * vec2(-uFrom.w, uFrom.z);
          vAt = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uT, uPhase, uMist, uHeat; uniform sampler2D uPuffs; varying vec2 vUv; varying float vFold; varying vec3 vAt;
        void main() {
          float s = vUv.x * 9.0 + uPhase;
          float rays = texture2D(uPuffs, vec2(s * 0.9 + uT * 0.006, 0.31 + uT * 0.004)).x * 0.6 + texture2D(uPuffs, vec2(s * 3.1 - uT * 0.012, 0.62)).x * 0.55;
          rays = pow(rays, 1.7);
          // The lower edge is uneven, and every ray fades away at a height of its own
          float up = vUv.y - 0.05 * texture2D(uPuffs, vec2(s * 0.45, 0.8)).x;
          float tall = smoothstep(0.0, 0.11, up) * exp(-max(up, 0.0) * (2.4 + 2.2 * (1.0 - rays))) * smoothstep(1.0, 0.35, vUv.y + 0.25 * (1.0 - rays));
          // Where a fold is seen from its side it must not turn into a hard line
          vec3 n = normalize(cross(dFdx(vAt), dFdy(vAt)));
          float side = abs(dot(n, normalize(vAt - cameraPosition)));
          tall *= smoothstep(0.0, 0.5, side);
          vec3 c = mix(vec3(0.12, 1.0, 0.5), vec3(0.16, 0.65, 0.75), smoothstep(0.12, 0.45, up));
          c = mix(c, vec3(0.75, 0.22, 0.85), smoothstep(0.35, 0.85, up));
          c += vec3(0.9, 0.3, 0.6) * smoothstep(0.07, 0.0, up) * 0.5;
          float ends = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
          float wave = 0.55 + 0.45 * sin(vUv.x * 14.0 - uT * 0.7 + uPhase * 3.0);
          gl_FragColor = vec4(c * rays * tall * ends * wave * (0.85 + 0.25 * vFold) * 1.35 * (1.0 - uMist) * (1.0 - uHeat), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    m.frustumCulled = false;
    m.renderOrder = -7;
    return m;
  });
  group.add(...curtains);
  return {
    group, deck: null, wisp: 0.03, speed: 300, high: 75000, view: [168, -2, 50], warmth: 0,
    mood: { zenith: 0x050a1e, horizon: 0x0e4a4a, sun: 0x9fc4ff, way: [0.3, 0.75, -0.5], lit: 0x5f7fc0, shade: 0x12264a, stars: 1.5, strong: 0.4, moon: true },
    move() {}, dispose: () => letGo(group, [map]),
  };
};

const tokyo: Build = (u, billows) => {
  /*
   * The city repeats, so that it never ends. Its streets lie at an angle to the way the jet flies: three blocks along for
   * every block across, and after LOOP metres one crossing lies exactly where another one was.
   */
  const [LOT, STREET, AVENUE] = [46, 138, 552];
  const LOOP = AVENUE * Math.sqrt(10) * 6;
  const [CO, SI] = [3 / Math.sqrt(10), 1 / Math.sqrt(10)];
  const group = new THREE.Group();
  const random = dice(77);
  const round = (2 * Math.PI) / LOOP;
  /** The motorway on stilts, the river and the coast, as lines across the map. The shaders know the same ones. */
  const highway = (x: number) => 260 + 520 * Math.sin(x * round * 2 + 0.6) + 170 * Math.sin(x * round * 5);
  const river = (z: number) => -2300 + 420 * Math.sin(z * 0.0011) + 150 * Math.sin(z * 0.0031 + 1);
  const coast = (x: number) => 2700 + 330 * Math.sin(x * round * 2) + 160 * Math.sin(x * round * 7 + 1);
  const bent = (x: number, z: number) => [150 * Math.sin(z * 0.0017 + x * round * 2) + 60 * Math.sin(z * 0.0041), 170 * Math.sin(x * round * 4 + 1) + 70 * Math.sin(x * round * 9 + z * 0.001)] as const;
  const BENT = `vec2(150.0 * sin(p.y * 0.0017 + turn * 2.0) + 60.0 * sin(p.y * 0.0041), 170.0 * sin(turn * 4.0 + 1.0) + 70.0 * sin(turn * 9.0 + p.y * 0.001))`;
  const HUBS = [[-3300, -900], [600, 900], [3600, -1500], [1900, -2900], [-900, -2500]] as const;
  group.add(ground({
    u: { ...u, uFloor: { value: -950 }, uHaze: { value: 21000 }, uWarmth: { value: 0.35 } }, maps: { uPuffs: billows }, detail: 0.5,
    paint: `
      const float LOOP = ${LOOP.toFixed(3)};
      // Everything is measured from the middle of the piece that repeats, so the numbers stay small and exact
      p.x = mod(p.x + LOOP * 0.5, LOOP) - LOOP * 0.5;
      float turn = p.x * ${round.toFixed(9)};
      // Old roads never run straight for long
      vec2 o = p + ${BENT};
      vec2 q = vec2(${CO.toFixed(8)} * o.x + ${SI.toFixed(8)} * o.y, ${(-SI).toFixed(8)} * o.x + ${CO.toFixed(8)} * o.y);
      // How much of the ground one point of the picture covers
      vec2 grain = vec2(far * 0.0011);
      vec2 flat2 = normalize(view.xz + 1e-5);
      vec2 along = vec2(${CO.toFixed(8)} * flat2.x + ${SI.toFixed(8)} * flat2.y, ${(-SI).toFixed(8)} * flat2.x + ${CO.toFixed(8)} * flat2.y);
      float slant = 1.0 / max(-view.y, 0.02);
      grain *= sqrt(1.0 + along * along * (slant * slant - 1.0));
      float dense = 0.0;
      ${HUBS.map(([x, z]) => `{ float dx = abs(p.x - ${x.toFixed(1)}); dx = min(dx, LOOP - dx); dense += exp(-(dx * dx + (p.y - ${z.toFixed(1)}) * (p.y - ${z.toFixed(1)})) / 1.7e6); }`).join('\n      ')}
      dense = min(1.0, 0.42 + 0.5 * dense + 0.3 * (texture2D(uPuffs, p / LOOP * 2.0).x - 0.5));
      float shore = 2700.0 + 330.0 * sin(turn * 2.0) + 160.0 * sin(turn * 7.0 + 1.0);
      float bay = smoothstep(0.0, 6.0 + grain.y, vAt.z - shore);
      float bed = abs(p.x - (-2300.0 + 420.0 * sin(vAt.z * 0.0011) + 150.0 * sin(vAt.z * 0.0031 + 1.0)));
      float stream = 1.0 - smoothstep(46.0, 50.0 + grain.x, bed);
      float park = smoothstep(0.87, 0.90, texture2D(uPuffs, p / LOOP * 4.0 + 0.4).x);

      // Roofs of the small houses, each one a little different, with light from the street on their sides
      vec2 house = q / vec2(15.333, 11.5);
      float tone = hash(floor(house));
      vec2 wall = abs(fract(house) - 0.5);
      float roofs = 1.0 - smoothstep(4.0, 9.0, max(grain.x, grain.y));
      vec3 roof = mix(vec3(0.014, 0.015, 0.022), vec3(0.034, 0.034, 0.042), tone * roofs + 0.5 * (1.0 - roofs));
      roof *= 1.0 - 0.6 * roofs * smoothstep(0.36, 0.46, max(wall.x, wall.y));
      col = roof;

      // Streets: a soft line of light, as wide as it is or as one point of the picture, whichever is more
      vec2 g = abs(mod(q + ${(STREET / 2).toFixed(1)}, ${STREET.toFixed(1)}) - ${(STREET / 2).toFixed(1)});
      vec2 b = abs(mod(q + ${(AVENUE / 2).toFixed(1)}, ${AVENUE.toFixed(1)}) - ${(AVENUE / 2).toFixed(1)});
      vec2 s1 = (1.0 - smoothstep(vec2(3.5), vec2(8.0) + grain, g)) * 5.5 / (5.5 + grain);
      vec2 s2 = (1.0 - smoothstep(vec2(5.0), vec2(12.0) + grain, b)) * 8.0 / (8.0 + grain);
      vec2 small = (1.0 - smoothstep(vec2(1.0), vec2(3.0) + grain, abs(mod(q + 23.0, 46.0) - 23.0))) * 2.0 / (2.0 + grain);
      vec3 sodium = vec3(1.0, 0.56, 0.23);
      vec3 street = sodium * (small.x + small.y) * 0.10 + sodium * (s1.x + s1.y) * 0.24 + vec3(1.0, 0.64, 0.32) * (s2.x + s2.y) * 0.42;
      // Lamps along them, and cars that keep to their side
      vec2 lampAt = smoothstep(0.32, 0.0, abs(fract(q.yx / 34.5) - 0.5)) * (1.0 - smoothstep(4.0, 12.0, grain.yx));
      street += vec3(1.0, 0.74, 0.44) * dot(s1, lampAt) * 0.5;
      for (int i = 0; i < 2; i++) {
        float line = i == 0 ? q.x : q.y, run = i == 0 ? q.y : q.x, w = i == 0 ? grain.x : grain.y, r = i == 0 ? grain.y : grain.x;
        float mid = mod(line + ${(AVENUE / 2).toFixed(1)}, ${AVENUE.toFixed(1)}) - ${(AVENUE / 2).toFixed(1)};
        float way = sign(mid);
        float lane = (1.0 - smoothstep(1.6, 3.4 + w, abs(abs(mid) - 6.0))) * 2.0 / (2.0 + w);
        float at = run / 23.0 + way * uT * 0.55;
        float car = smoothstep(0.35, 0.0, abs(fract(at) - 0.5)) * step(0.35, hash(vec2(floor(at), floor(line / ${AVENUE.toFixed(1)} + 0.5) + way)));
        car = mix(car, 0.3, smoothstep(4.0, 12.0, r));
        street += mix(vec3(1.0, 0.1, 0.05), vec3(1.0, 0.95, 0.85), step(0.0, way)) * lane * car * 1.7;
      }

      // Single lights. The farther away, the fewer and the larger they are, so none of them ever flickers
      vec3 lights = vec3(0.0);
      float level = max(0.0, log2(max(grain.x, grain.y) * 3.2 / 11.5));
      for (int i = 0; i < 2; i++) {
        float k = floor(level) + float(i);
        float size = 11.5 * exp2(k);
        float share = i == 0 ? 1.0 - fract(level) : fract(level);
        vec2 cell = floor(q / size);
        float one = hash(cell + k * 17.0);
        vec2 off = (fract(q / size) - 0.5 - 0.34 * (vec2(hash(cell + 3.0), hash(cell + 7.0)) - 0.5)) * size;
        vec2 dot2 = off / max(grain * 0.95, vec2(1.3));
        float shine = exp(-dot(dot2, dot2)) * step(0.62 - 0.35 * dense, one) * (0.3 + 0.7 * hash(cell + 9.0));
        vec3 c = mix(vec3(1.0, 0.68, 0.38), vec3(0.74, 0.87, 1.0), step(0.68, hash(cell + 4.0)));
        c = mix(c, 0.5 + 0.5 * cos(6.28 * (hash(cell + 2.0) + vec3(0.0, 0.33, 0.67))), step(0.965, hash(cell + 13.0)));
        lights += c * shine * share * (k > 0.5 ? 0.95 : 0.8);
      }
      col += (street + lights * dense) * (0.35 + 0.75 * dense) * (1.0 - 0.93 * park);
      col += vec3(0.5, 0.31, 0.18) * dense * dense * 0.055;
      col = mix(col, vec3(0.006, 0.013, 0.011) + sodium * 0.05 * smoothstep(0.7, 1.0, hash(floor(q / 23.0))) * roofs, park * 0.85);

      // The motorway on its stilts, lit from both sides
      float drive = abs(vAt.z - (260.0 + 520.0 * sin(turn * 2.0 + 0.6) + 170.0 * sin(turn * 5.0)));
      float hw = (1.0 - smoothstep(13.0, 16.0 + grain.y, drive)) * 14.0 / (14.0 + grain.y);
      col = mix(col, vec3(0.05, 0.04, 0.035), hw * 0.9);
      col += vec3(1.0, 0.6, 0.26) * (1.0 - smoothstep(0.8, 2.6 + grain.y, abs(drive - 13.0))) * 1.6 / (1.6 + grain.y * 0.7) * 0.9;

      // Water carries the lights of the shore in long soft streaks
      vec2 ripple = (texture2D(uPuffs, p / LOOP * 40.0 + uT * 0.004).yz + texture2D(uPuffs, p / LOOP * 97.0 - uT * 0.006).yz) * 0.012 * (1.0 - smoothstep(1500.0, 7000.0, far));
      vec3 w = reflect(view, normalize(vec3(ripple.x, 1.0, ripple.y)));
      vec3 water = vec3(0.004, 0.008, 0.018) + skyAt(vec3(w.x, abs(w.y), w.z)) * (0.05 + 0.6 * pow(1.0 - abs(w.y), 4.0));
      float glitter = texture2D(uPuffs, vec2(p.x / LOOP * 24.0, p.y / LOOP * 3.0 + uT * 0.002) + ripple * 1.5).x;
      water += vec3(1.0, 0.62, 0.32) * 0.10 * smoothstep(0.45, 0.95, glitter) * exp(-max(vAt.z - shore, 0.0) / 420.0);
      col = mix(col, water, max(bay, stream * (1.0 - 0.95 * max(s2.x, s2.y)) * (1.0 - hw)));
      // Lamps along the quay
      col += vec3(1.0, 0.8, 0.55) * (1.0 - smoothstep(2.0, 5.0 + grain.y, abs(vAt.z - shore))) * 3.0 / (3.0 + grain.y) * 0.8;`,
  }));

  /* The houses: a wide foot, a tower, sometimes a narrower one on top, and machines on the roof */
  const many = LIGHT ? 3200 : 13000;
  const place = new THREE.Object3D();
  const boxes: { m: THREE.Matrix4; what: [number, number, number, number] }[] = [];
  const box = (x: number, z: number, y: number, w: number, h: number, d: number, what: [number, number, number, number]) => {
    place.position.set(x, y, z);
    place.scale.set(w, h, d);
    place.rotation.y = -Math.atan2(SI, CO);
    place.updateMatrix();
    boxes.push({ m: place.matrix.clone(), what });
  };
  const LANDMARKS = [{ x: 700, z: -520 }, { x: -400, z: -1900 }];
  const apart = (a: number, b: number) => { const d = Math.abs(a - b) % LOOP; return Math.min(d, LOOP - d); };
  const lots: { x: number; z: number; a: number; b: number; centre: number }[] = [];
  const far = Math.ceil(LOOP / LOT);
  for (let i = -far; i < far; i++) for (let j = -far; j < far; j++) {
    const [a, b] = [(i + 0.5) * LOT, (j + 0.5) * LOT];
    const [ox, oz] = [CO * a - SI * b, SI * a + CO * b];
    // Where the bent roads have moved it to
    let [x, z] = [ox, oz];
    for (let n = 0; n < 6; n++) {
      const [bx, bz] = bent(x, z);
      [x, z] = [ox - bx, oz - bz];
    }
    if (x < -LOOP / 2 || x >= LOOP / 2 || z < -4600 || z > coast(x) - 45) continue;
    if (Math.abs(z - highway(x)) < 46 || Math.abs(x - river(z)) < 78 || LANDMARKS.some((l) => Math.hypot(apart(x, l.x), z - l.z) < 85)) continue;
    const centre = Math.max(0, ...HUBS.map(([cx, cz]) => 1 - Math.hypot(apart(x, cx), z - cz) / 1500));
    lots.push({ x, z, a, b, centre });
  }
  // The middle of the city and what lies near the flight comes first
  const worth = new Map(lots.map((l) => [l, random() * 1.5 + l.centre * 1.25 - Math.max(0, Math.abs(l.z) - 900) / 3000]));
  lots.sort((p, q) => worth.get(q)! - worth.get(p)!);
  for (const { x, z, a, b, centre } of lots) {
    if (boxes.length > many - 4) break;
    // Not on the avenues
    const free = (k: number) => { const d = Math.abs(((((k + AVENUE / 2) % AVENUE) + AVENUE) % AVENUE) - AVENUE / 2); return d < 30 ? 14 : 34; };
    const [w, d] = [Math.min(free(a), 17 + random() * 17), Math.min(free(b), 17 + random() * 17)];
    const tall = 10 + random() ** 4 * 64 + centre ** 1.5 * (14 + random() ** 2.4 * 235);
    const lit = 0.1 + random() ** 1.6 * 0.42;
    const [tint, sign, crown] = [random(), random(), centre > 0.2 && tall > 70 ? random() : 0];
    if (tall > 62) {
      box(x, z, 0, Math.min(40, w + 7), 9 + random() * 9, Math.min(40, d + 7), [0.7, tint, sign, 0]);
      const step = random() > 0.55 ? 0.6 + random() * 0.25 : 1;
      box(x, z, 0, w, tall * step, d, [lit, tint, 0, step === 1 ? crown : 0]);
      if (step < 1) box(x, z, tall * step, w * 0.72, tall * (1 - step), d * 0.72, [lit, tint, 0, crown]);
      box(x, z, tall, w * 0.32, 5, d * 0.4, [0, tint, 0, 0.99 * Number(tall > 120)]);
    } else {
      box(x, z, 0, w, tall, d, [lit, tint, sign, 0]);
      if (tall > 24) box(x + (random() - 0.5) * 6, z, tall, 6, 3.2, 5, [0, tint, 0, 0]);
    }
  }
  const towers = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.ShaderMaterial({
    uniforms: u as Record<string, THREE.IUniform>,
    vertexShader: /* glsl */ `
      uniform float uGone; attribute vec4 what; varying vec3 vP; flat varying vec3 vN, vSize, vOut; flat varying vec4 vWhat; flat varying float vFoot; varying float vFar;
      void main() {
        vec4 p = instanceMatrix * vec4(position, 1.0);
        float X = instanceMatrix[3].x;
        p.x += mod(X + uGone + ${(LOOP / 2).toFixed(3)}, ${LOOP.toFixed(3)}) - ${(LOOP / 2).toFixed(3)} - X;
        p.y -= 950.0;
        vSize = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vP = position * vSize; vN = normal; vWhat = what; vFoot = instanceMatrix[3].y;
        vOut = normalize(mat3(instanceMatrix) * (normal / (vSize * vSize)));
        vec4 v = viewMatrix * p;
        vFar = length(v.xyz);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${SKY} uniform float uMist, uT, uHeat; uniform vec3 uMistColour, uLit; varying vec3 vP; flat varying vec3 vN, vSize, vOut; flat varying vec4 vWhat; flat varying float vFoot; varying float vFar;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      // A pane from a to b, softened over the width of one point of the picture
      float pane(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) * (1.0 - smoothstep(b - w, b + w, x)); }
      void main() {
        float high = vP.y + vFoot;
        vec3 stone = mix(vec3(0.026, 0.028, 0.038), vec3(0.05, 0.045, 0.045), fract(vWhat.y * 13.0));
        vec3 col = stone * (0.5 + 0.9 * max(dot(vOut, uWay), 0.0));
        if (abs(vN.y) < 0.5) {
          float side = abs(vN.x) > 0.5 ? 1.0 : 0.0;
          float along = side > 0.5 ? vP.z : vP.x, wide = side > 0.5 ? vSize.z : vSize.x;
          // The light of the street climbs up the walls
          col += vec3(1.0, 0.58, 0.26) * 0.15 * exp(-high / 16.0);
          vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(0.74, 0.87, 1.0), step(0.6, fract(vWhat.y * 7.0)));
          // Windows. Far away several of them become one, so they never flicker
          float grain = vFar * 0.0011;
          float level = max(0.0, log2(grain * 2.6 / 3.6));
          vec3 glow = vec3(0.0);
          for (int i = 0; i < 2; i++) {
            float k = min(floor(level) + float(i), 4.0);
            float share = i == 0 ? 1.0 - fract(level) : fract(level);
            // Some houses have single windows, some have long rows
            vec2 size = vec2(fract(vWhat.y * 3.0) > 0.6 ? 7.2 : 3.4, 3.7) * exp2(k);
            vec2 g = vec2(along + wide * 0.5, vP.y) / size, cell = floor(g), f = fract(g);
            vec2 w = min(vec2(0.5), grain / size) + 0.02;
            float on = step(1.0 - vWhat.x, hash(cell + vWhat.y * 91.0 + side * 31.0 + k * 7.0));
            // Whole floors where somebody still works
            on = max(on, step(0.93, hash(vec2(cell.y, vWhat.y * 57.0 + k))) * step(20.0, vSize.y));
            float open = pane(f.x, 0.12, 0.88, w.x) * pane(f.y, 0.24, 0.80, w.y);
            glow += mix(warm, vec3(1.0, 0.86, 0.66), hash(cell + 5.0) * 0.6) * on * open * share * (0.12 + 0.88 * pow(hash(cell + 3.0), 2.0)) * (k > 0.5 ? 0.6 : 0.8);
          }
          float roofline = smoothstep(vSize.y, vSize.y - 2.0, vP.y);
          col += glow * roofline * step(0.05, vWhat.x);
          // A lit entrance, and signs that hang down the corner
          float street = 1.0 - smoothstep(4.0, 5.0 + grain, high);
          col += mix(warm, vec3(1.0), 0.2) * street * 0.34 * step(0.05, vWhat.x);
          float sign = step(0.84, vWhat.z) * pane(along / wide, 0.30, 0.30 + min(0.16, 2.6 / wide), grain / wide) * pane(high, 7.0, min(vSize.y - 2.0, 24.0), grain);
          vec3 neon = 0.5 + 0.5 * cos(6.28 * (vWhat.y * 5.0 + vec3(0.0, 0.33, 0.67)));
          col = mix(col, neon * neon * (0.75 + 0.45 * step(0.35, fract(high / 3.0))) * 1.1, sign);
          col += mix(vec3(0.45, 0.72, 1.0), vec3(1.0, 0.8, 0.5), step(0.96, vWhat.w)) * step(0.88, vWhat.w) * smoothstep(vSize.y - 4.0, vSize.y - 1.0, vP.y) * step(0.05, vWhat.x) * 1.1;
          // Edges catch a little of the sky
          col += uLit * 0.05 * smoothstep(0.9 + grain, 0.0, wide * 0.5 - abs(along));
        } else {
          vec2 r = abs(vP.xz / vSize.xz);
          float rim = max(r.x, r.y);
          col = stone * 1.25 + vec3(0.03, 0.026, 0.03) * smoothstep(0.42, 0.47, rim);
          // Red lamps that warn planes, slowly on and off
          float corner = smoothstep(0.40, 0.44, min(r.x, r.y));
          float beat = 0.5 + 0.5 * sin(uT * 2.2 + vWhat.y * 6.0);
          col += vec3(1.0, 0.07, 0.04) * corner * step(110.0, vSize.y + vFoot) * (0.25 + 0.75 * beat * beat) * 1.8;
        }
        col = mix(col, uHorizon * 0.62, 1.0 - exp(-pow(vFar / 21000.0, 1.3)));
        col = mix(col, vec3(0.03, 0.02, 0.12) + vec3(0.32, 0.1, 0.42) * (0.35 + dot(col, vec3(0.33))), uHeat);
        gl_FragColor = vec4(mix(col, uMistColour, uMist), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), boxes.length);
  const at = new Float32Array(boxes.length * 4);
  boxes.forEach(({ m, what }, i) => {
    towers.setMatrixAt(i, m);
    at.set(what, i * 4);
  });
  towers.geometry.setAttribute('what', new THREE.InstancedBufferAttribute(at, 4));
  towers.frustumCulled = false;
  towers.renderOrder = -5;
  group.add(towers);

  /* The two towers everybody knows */
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 6).translate(0, 0.5, 0);
  const beams: THREE.Matrix4[] = [];
  const beam = (a: THREE.Vector3, b: THREE.Vector3, r: number) => {
    const way = b.clone().sub(a);
    beams.push(new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize()), new THREE.Vector3(r, way.length(), r)));
  };
  const wide = (k: number) => 46 * (1 - k) ** 2.1 + 3.4;
  const leg = (k: number, i: number) => {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    return new THREE.Vector3(Math.cos(a) * wide(k) * 1.4, k * 300, Math.sin(a) * wide(k) * 1.4);
  };
  const floors = 17;
  for (let f = 0; f < floors; f++) for (let i = 0; i < 4; i++) {
    const [k, l] = [f / floors, (f + 1) / floors];
    beam(leg(k, i), leg(l, i), 2.3 - 1.4 * k);
    if (f) beam(leg(k, i), leg(k, i + 1), 0.9);
    beam(leg(k, i), leg(l, i + 1), 0.75);
    beam(leg(k, i + 1), leg(l, i), 0.75);
  }
  beam(new THREE.Vector3(0, 298, 0), new THREE.Vector3(0, 333, 0), 1.1);
  const glowing = (colour: (y: string) => string, high: number) => new THREE.ShaderMaterial({
    uniforms: u as Record<string, THREE.IUniform>, transparent: false,
    vertexShader: `varying float vY; void main() { vec4 p = vec4(position, 1.0);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\nvY = p.y / ${high.toFixed(1)}; gl_Position = projectionMatrix * modelViewMatrix * p; }`,
    fragmentShader: `uniform float uT, uMist, uHeat; uniform vec3 uMistColour; varying float vY; void main() { vec3 c = ${colour('vY')}; c = mix(c, vec3(0.5, 0.2, 0.45), uHeat); gl_FragColor = vec4(mix(c, uMistColour, uMist), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`,
  });
  const tower = new THREE.Group();
  const lattice = new THREE.InstancedMesh(beamGeo, glowing((y) => `mix(vec3(1.7, 0.62, 0.16), vec3(1.6, 0.3, 0.08), ${y})`, 333), beams.length);
  beams.forEach((m, i) => lattice.setMatrixAt(i, m));
  const decks = glowing(() => 'vec3(1.5, 1.25, 0.9)', 333);
  const [low, small] = [new THREE.Mesh(new THREE.BoxGeometry(27, 13, 27).translate(0, 150, 0), decks), new THREE.Mesh(new THREE.CylinderGeometry(7, 6, 7, 16).translate(0, 250, 0), decks)];
  tower.add(lattice, low, small);
  const tree = new THREE.Group();
  const line = [[34, 0], [27, 90], [19, 260], [14, 350], [24, 358], [22, 378], [12, 384], [11, 445], [17, 451], [15, 463], [6, 470], [5, 560], [2, 634], [0, 634]].map(([r, y]) => new THREE.Vector2(r, y));
  tree.add(new THREE.Mesh(new THREE.LatheGeometry(line, 28), glowing((y) => `mix(vec3(0.24, 0.36, 1.0), vec3(0.85, 0.95, 1.25), smoothstep(0.5, 0.62, ${y})) * (0.35 + 0.65 * step(0.35, fract(${y} * 46.0))) * (0.55 + 0.45 * smoothstep(0.0, 0.55, ${y}))`, 634)));
  /* The white bridge over the bay */
  const bridge = new THREE.Group();
  {
    const parts: THREE.Matrix4[] = [];
    const rod = (a: THREE.Vector3, b: THREE.Vector3, r: number) => {
      const way = b.clone().sub(a);
      parts.push(new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize()), new THREE.Vector3(r, way.length(), r)));
    };
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    // The cable hangs from two gates, 570 metres apart
    const cable = (z: number) => (Math.abs(z) < 285 ? 58 + 66 * (z / 285) ** 2 : Math.max(52, 124 - (Math.abs(z) - 285) * 0.42));
    for (const x of [-14, 14]) {
      for (const z of [-285, 285]) rod(V(x, 0, z), V(x * 0.8, 126, z), 3.2);
      for (let z = -450; z < 450; z += 30) {
        rod(V(x, cable(z), z), V(x, cable(z + 30), z + 30), 0.9);
        rod(V(x, 52, z), V(x, cable(z), z), 0.35);
      }
      rod(V(x, 52, -700), V(x, 52, 700), 1.5);
    }
    for (const z of [-285, 285]) for (const y of [44, 88, 122]) rod(V(-13, y, z), V(13, y, z), 2.4);
    const mesh = new THREE.InstancedMesh(beamGeo, glowing((y) => `mix(vec3(0.75, 0.85, 1.0), vec3(1.25, 1.2, 1.1), ${y})`, 126), parts.length);
    parts.forEach((m, i) => mesh.setMatrixAt(i, m));
    const road = new THREE.Mesh(new THREE.BoxGeometry(27, 2.4, 1500).translate(0, 49, 0), glowing(() => 'vec3(0.5, 0.3, 0.14)', 126));
    bridge.add(mesh, road);
  }
  const marks = [...LANDMARKS.map((l, i) => ({ g: [tower, tree][i]!, ...l })), { g: bridge, x: 1500, z: coast(1500) + 640 }];
  marks.forEach(({ g, z }) => {
    g.position.set(0, -950, z);
    behind(g);
    group.add(g);
  });
  return {
    group, deck: null, wisp: 0.03, speed: 95, high: 68000, view: [158, 17, 50], warmth: 0.35,
    mood: { zenith: 0x060a1c, horizon: 0x3a2b48, sun: 0xbfd2ff, way: [-0.5, 0.5, -0.6], lit: 0x6b78a8, shade: 0x1a2140, stars: 0.7, strong: 0.55, moon: true },
    move(_, gone) {
      marks.forEach(({ g, x }) => (g.position.x = ((((x + gone + LOOP / 2) % LOOP) + LOOP) % LOOP) - LOOP / 2));
    },
    dispose: () => letGo(group, [beamGeo]),
  };
};

const arctic: Build = (u, billows) => {
  const map = floes();
  const group = new THREE.Group();
  const LOOP = 26000;
  group.add(ground({
    u: { ...u, uFloor: { value: -800 }, uHaze: { value: 28000 }, uWarmth: { value: 0.02 } }, maps: { uIce: map, uPuffs: billows }, detail: 0.6,
    paint: `
      vec2 q = ${TURN} * p;
      vec4 a = texture2D(uIce, p / 6400.0), b = texture2D(uIce, q / 2100.0 + 0.3), c = texture2D(uIce, p / 560.0 + 0.6);
      float open = texture2D(uPuffs, q / 17000.0).x;
      float w = fwidth(p.x) * 0.0006;
      // Wide cracks in some parts of the sea, and hardly any in others
      float lead = smoothstep(0.02 + 0.10 * open * open, 0.035 + 0.10 * open * open + w, a.x) * smoothstep(0.03 * open, 0.045 * open + 0.004 + w, b.x);
      float bits = smoothstep(0.05, 0.09, c.x) * step(0.35, c.w);
      float edge = 1.0 - smoothstep(0.0, 0.06, a.x - 0.05);
      // The way an icebreaker made
      float path = abs(vAt.z - 420.0 - 60.0 * sin(p.x * 0.0011));
      float ship = mod(p.x, ${LOOP.toFixed(1)});
      float broken = (1.0 - smoothstep(13.0, 17.0, path)) * step(${(LOOP / 2).toFixed(1)}, ship);
      vec3 ice = mix(vec3(0.80, 0.88, 0.97), vec3(0.97, 0.98, 1.0), b.w * 0.6 + 0.4 * a.w);
      vec3 rough = vec3(0.0, texture2D(uIce, p / 560.0 + 0.6).yz * 0.012 + texture2D(uPuffs, q / 1900.0).yz * 0.016 + texture2D(uPuffs, q / 210.0).yz * 0.010);
      vec3 n = normalize(vec3(-rough.y, 1.0, -rough.z));
      float light = smoothstep(-0.05, 0.6, dot(n, uWay));
      ice *= uShade * 0.85 + uLit * light * 0.95;
      vec3 wave = normalize(vec3(0.05 * sin(p.x * 0.11 + uT) + 0.03 * sin(p.y * 0.31), 1.0, 0.05 * sin(p.y * 0.13 - uT * 0.8)));
      vec3 r = reflect(view, wave);
      vec3 water = vec3(0.008, 0.045, 0.085) + skyAt(vec3(r.x, abs(r.y), r.z)) * (0.06 + 0.7 * pow(1.0 - max(r.y, 0.0), 5.0));
      water += uSun * pow(max(dot(r, uWay), 0.0), 60.0) * 1.2;
      // Thin new ice in the still places
      water = mix(water, vec3(0.16, 0.3, 0.38), 0.55 * smoothstep(0.55, 0.8, b.w));
      col = mix(water, ice, lead);
      col = mix(col, ice, (1.0 - lead) * bits * 0.85);
      col = mix(col, mix(water, ice * 0.9, step(0.62, hash(floor(p / 5.0)))), broken * lead);
      col += vec3(0.08, 0.2, 0.25) * edge * (1.0 - lead) * 0.4;`,
  }));
  // The icebreaker itself
  const ship = new THREE.Group();
  const paint = (c: number, glow = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: glow });
  const hull = new THREE.Shape();
  hull.moveTo(-62, 0).quadraticCurveTo(-48, 11.5, -26, 12).lineTo(56, 12).lineTo(60, 8).lineTo(60, -8).lineTo(56, -12).lineTo(-26, -12).quadraticCurveTo(-48, -11.5, -62, 0);
  const box = (w: number, h: number, d: number, x: number, y: number, m: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, 0), m);
    ship.add(mesh);
  };
  const [red, white, dark, warm] = [paint(0xb5261d, 0.05), paint(0xf3f4f2, 0.1), paint(0x22303a), paint(0xffd58a, 1.4)];
  ship.add(new THREE.Mesh(new THREE.ExtrudeGeometry(hull, { depth: 13, bevelEnabled: false }).rotateX(-Math.PI / 2), red));
  box(46, 10, 19, 8, 13, white), box(40, 8, 17, 8, 23, white), box(18, 7, 24, -4, 31, white), box(17, 2, 23.4, -4.6, 33, dark), box(44, 1.4, 19.3, 8, 17, warm), box(7, 15, 7, 24, 31, red), box(1.6, 22, 1.6, -4, 38, dark), box(20, 0.6, 20, 48, 13.4, dark);
  behind(ship);
  group.add(ship);
  return {
    group, deck: null, wisp: 0.06, speed: 210, high: 78000, view: [198, 15, 50], warmth: 0.02,
    mood: { zenith: 0x3b77b8, horizon: 0xffe0c4, sun: 0xffe6bd, way: [-0.8, 0.2, -0.42], lit: 0xfff0dc, shade: 0x7f9cc8, stars: 0, strong: 1.1 },
    move(_, gone) {
      // It stands at the end of the channel it broke
      const p = LOOP / 2;
      const x = ((((p + gone + LOOP / 2) % LOOP) + LOOP) % LOOP) - LOOP / 2;
      const along = x - gone;
      ship.position.set(x - 55, -800, 420 + 60 * Math.sin(along * 0.0011));
      ship.visible = Math.abs(x) < 11000;
    },
    dispose: () => letGo(group, [map]),
  };
};

const space: Build = (u, billows) => {
  const map = ridges();
  const group = new THREE.Group();
  group.add(ground({
    u: { ...u, uFloor: { value: -58000 }, uHaze: { value: 420000 }, uWarmth: { value: 0.1 } }, maps: { uRidge: map, uPuffs: billows }, size: 6, detail: 0.7,
    paint: `${LIGHTING}
      vec2 q = ${TURN} * p;
      float land = smoothstep(0.71, 0.74, texture2D(uPuffs, q / 900000.0 + 0.21).x * 0.75 + texture2D(uRidge, p / 260000.0).x * 0.3);
      vec3 e = texture2D(uRidge, p / 70000.0).xyz;
      vec3 sea = mix(vec3(0.006, 0.05, 0.15), vec3(0.012, 0.16, 0.24), smoothstep(0.64, 0.71, texture2D(uPuffs, q / 900000.0 + 0.21).x * 0.75 + texture2D(uRidge, p / 260000.0).x * 0.3));
      sea += uSun * pow(max(dot(reflect(view, vec3(0.0, 1.0, 0.0)), uWay), 0.0), 24.0) * 0.9;
      vec3 soil = mix(vec3(0.05, 0.11, 0.035), vec3(0.25, 0.155, 0.075), smoothstep(0.55, 0.9, texture2D(uPuffs, p / 330000.0 + 0.6).x)) * (0.7 + 0.6 * e.x);
      col = mix(sea, soil, land);
      vec3 a = texture2D(uPuffs, p / 420000.0 + vec2(uT * 0.0004, 0.0)).xyz, b = texture2D(uPuffs, q / 97000.0).xyz, c = texture2D(uPuffs, p / 23000.0).xyz;
      float cloud = smoothstep(0.97, 1.18, a.x * 0.85 + b.x * 0.32 + c.x * 0.14);
      vec3 n = normalize(vec3(-(b.y + c.y * 0.4) * 0.06, 1.0, -(b.z + c.z * 0.4) * 0.06));
      col = mix(col * 1.1, vec3(0.95, 0.97, 1.0) * (0.45 + 0.6 * max(dot(n, way), 0.0)), cloud * 0.95);
      col += vec3(0.08, 0.2, 0.42) * 0.16;`,
  }));
  return {
    group, deck: null, wisp: 0, speed: 2600, high: 85000, view: [150, 21, 48], warmth: 0.1,
    mood: { zenith: 0x000104, horizon: 0x7fc0ff, sun: 0xfff2dc, way: [-0.55, 0.34, 0.6], lit: 0xffffff, shade: 0x2c4a78, stars: 1.6, strong: 1.2, thin: 7, bend: 1 / 2e6 },
    move() {}, dispose: () => letGo(group, [map]),
  };
};

export const SCENES: Record<PlaceId, Build> = { himalayas, sahara, aurora, tokyo, arctic, space };
