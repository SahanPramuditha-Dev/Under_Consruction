import * as THREE from 'three';
import { LIGHT } from '../massing';
import { jetRoom, SHINE, type Jet } from './jet';
import type { Scenery } from './places';

/*
 * The sky above the clouds, in metres. The jet stays near the middle with its nose to -x, and the world moves past it.
 * One shader makes the sky, and the clouds fade into the same colours, so there is never an edge.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;

/** The light of one part of the world. */
export interface Mood {
  zenith: THREE.ColorRepresentation;
  horizon: THREE.ColorRepresentation;
  sun: THREE.ColorRepresentation;
  /** Where the sun or the moon stands. */
  way: readonly [number, number, number];
  /** Clouds in the light and in the shade. */
  lit: THREE.ColorRepresentation;
  shade: THREE.ColorRepresentation;
  stars: number;
  strong: number;
  /** The moon is smaller than the sun, and has no glow round it. */
  moon?: boolean;
  /** Close to space the air is only a thin line. */
  thin?: number;
  /** How round the world is. */
  bend?: number;
}
export const GOLD: Mood = { zenith: 0x1b4a86, horizon: 0xffb98a, sun: 0xffd9a0, way: [-0.62, 0.17, 0.5], lit: 0xffe2c2, shade: 0x6f7fae, stars: 0.12, strong: 1 };

export const SKY = /* glsl */ `
  uniform vec3 uZenith, uHorizon, uSun, uWay;
  uniform float uDip, uThin, uGlare;
  vec3 skyAt(vec3 d) {
    float up = max(d.y + uDip, 0.0) * uThin;
    float near = pow(max(dot(normalize(d), uWay), 0.0), 3.0);
    vec3 c = mix(uHorizon * (0.55 + 0.6 * near), uZenith, smoothstep(0.0, 0.42, pow(up, 0.62)));
    c = mix(c, uHorizon * 0.75, exp(-up * 16.0) * 0.55);
    float s = max(dot(normalize(d), uWay), 0.0);
    return c + uSun * uGlare * (0.28 * pow(s, 14.0) + 0.5 * pow(s, 180.0));
  }`;

/** Hills of cloud that repeat without a seam: height, and how steep it is in both directions. */
function billows() {
  const N = LIGHT ? 256 : 512;
  const height = new Float32Array(N * N);
  let dice = 9;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  // Round heads like a cauliflower: the nearest of many scattered points decides, large ones first
  for (const [cells, strong] of [[5, 1], [11, 0.55], [23, 0.27], [47, 0.13]] as const) {
    const px = Float32Array.from({ length: cells * cells }, random);
    const py = Float32Array.from({ length: cells * cells }, random);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const [u, v] = [(x / N) * cells, (y / N) * cells];
      const [i, j] = [Math.floor(u), Math.floor(v)];
      let sum = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const k = ((j + b + cells) % cells) * cells + ((i + a + cells) % cells);
        const d = (i + a + px[k]! - u) ** 2 + (j + b + py[k]! - v) ** 2;
        // Neighbours melt together a little instead of meeting in a sharp fold
        sum += Math.exp(-d * 9);
      }
      height[y * N + x]! += strong * Math.sqrt(clamp(1 + Math.log(sum + 1e-6) / 9 * 1.6, 0, 1));
    }
  }
  let [low, high] = [Infinity, -Infinity];
  height.forEach((h) => ((low = Math.min(low, h)), (high = Math.max(high, h))));
  const data = new Uint16Array(N * N * 4);
  const half = THREE.DataUtils.toHalfFloat;
  const h = (x: number, y: number) => (height[((y + N) % N) * N + ((x + N) % N)]! - low) / (high - low);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = (y * N + x) * 4;
    data[o] = half(h(x, y));
    data[o + 1] = half(((h(x + 1, y) - h(x - 1, y)) * N) / 2);
    data[o + 2] = half(((h(x, y + 1) - h(x, y - 1)) * N) / 2);
    data[o + 3] = half(1);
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

/** Rings round the middle, close together near the jet and far apart at the horizon. */
export function rings(first: number, last: number, around: number, many: number) {
  const at: number[] = [0, 0, 0];
  const index: number[] = [];
  for (let j = 0; j < many; j++) {
    const r = first * (last / first) ** (j / (many - 1));
    for (let i = 0; i < around; i++) {
      const a = ((i + (j % 2) / 2) / around) * Math.PI * 2;
      at.push(Math.cos(a) * r, 0, Math.sin(a) * r);
      const [p, q] = [1 + j * around + i, 1 + j * around + ((i + 1) % around)];
      if (!j) index.push(0, q, p);
      else j % 2 ? index.push(p - around, q - around, p, q - around, q, p) : index.push(p - around, q, p, p - around, q - around, q);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), last);
  return g;
}

/**
 * A net of points for a ground with hills. Its middle follows the jet, but only in whole steps of the net, so every point
 * stays on its spot of the land and no hill changes its shape on the way past. Each square is twice as coarse as the one
 * inside it, and before a point leaves its square it slides onto the coarser net, so nothing jumps.
 */
const CELLS = LIGHT ? 40 : 64;
export function land(first: number, last = 95000) {
  const at: number[] = [];
  const index: number[] = [];
  for (let cell = first, level = 0; ; cell *= 2, level++) {
    const from = at.length / 3;
    const row = CELLS * 2 + 1;
    for (let j = -CELLS; j <= CELLS; j++) for (let i = -CELLS; i <= CELLS; i++) at.push(i, cell, j);
    const [a, b] = [-CELLS / 2 + 1, CELLS / 2 - 3];
    for (let j = -CELLS; j < CELLS; j++) for (let i = -CELLS; i < CELLS; i++) {
      if (level && i >= a && i <= b && j >= a && j <= b) continue;
      const p = from + (j + CELLS) * row + i + CELLS;
      // The corners are cut in turns, or all slopes would lean the same way
      (i + j) & 1 ? index.push(p, p + row, p + 1, p + 1, p + row, p + row + 1) : index.push(p, p + row, p + row + 1, p, p + row + 1, p + 1);
    }
    if (cell * CELLS > last) break;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), last * 2);
  return g;
}
/** `onLand` gives the place of a point of that net beside the jet. `wide` is then the distance to its neighbours. */
export const LAND = /* glsl */ `
  float wide;
  vec2 onLand(vec3 g) {
    float cell = g.y;
    float off = mod(uGone, cell * 2.0);
    vec2 at = g.xz * cell + vec2(off, 0.0);
    float k = smoothstep(0.55, ${(1 - 8 / CELLS).toFixed(3)}, max(abs(at.x), abs(at.y)) / (cell * ${CELLS.toFixed(1)}));
    at -= fract(g.xz * 0.5) * 2.0 * k * cell;
    wide = cell * (1.0 + k);
    return at;
  }
  float lod(float size) { return max(0.0, log2(wide * ${LIGHT ? '256.0' : '512.0'} / size)); }`;

function puffPicture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const pen = c.getContext('2d')!;
  let dice = 21;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    const [turn, r] = [random() * Math.PI * 2, random() ** 0.6 * 74];
    const [x, y, size] = [128 + Math.cos(turn) * r, 128 + Math.sin(turn) * r * 0.62, 16 + random() * 34];
    const g = pen.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    pen.fillStyle = g;
    pen.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
}

export function buildWorld(jet: Jet, renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const junk: { dispose(): void }[] = [];
  const u = {
    uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uWay: { value: new THREE.Vector3(0, 1, 0) },
    uLit: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uStars: { value: 0 },
    uGone: { value: 0 }, uMist: { value: 0 }, uMistColour: { value: new THREE.Color(1, 1, 1) }, uT: { value: 0 },
    uDeck: { value: -600 }, uBend: { value: 1 / 2.2e6 }, uDip: { value: 0 }, uThin: { value: 1 }, uGlare: { value: 1 }, uHeat: { value: 0 },
  };

  /* The sky */
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `${SKY}
      uniform float uStars, uMist, uT, uHeat; uniform vec3 uMistColour, uLit, uShade; varying vec3 vD;
      float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vD);
        vec3 c = skyAt(d);
        // Below the horizon there is cloud everywhere
        c = mix(c, mix(uShade, uLit, 0.55), smoothstep(-0.01, -0.12, d.y + uDip));
        float disc = smoothstep(uGlare > 0.5 ? 0.99965 : 0.99985, uGlare > 0.5 ? 0.9998 : 0.9999, dot(d, uWay));
        c += uSun * disc * 3.0;
        if (uStars > 0.01) {
          vec3 q = d * 190.0, cell = floor(q);
          float r = hash(cell);
          float s = smoothstep(0.42, 0.0, length(fract(q) - 0.5 - 0.3 * (vec3(hash(cell + 3.0), hash(cell + 7.0), hash(cell + 11.0)) - 0.5)));
          c += vec3(0.9, 0.95, 1.0) * step(0.988, r) * s * uStars * smoothstep(0.02, 0.5, d.y + uDip) * (0.4 + 0.6 * fract(r * 977.0));
        }
        c = mix(c, vec3(0.02, 0.015, 0.09), uHeat);
        gl_FragColor = vec4(mix(c, uMistColour, uMist), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);

  /* The sea of clouds */
  const map = billows();
  junk.push(map);
  const deck = new THREE.Mesh(land(13), new THREE.ShaderMaterial({
    uniforms: { ...u, uMap: { value: map } },
    vertexShader: /* glsl */ `
      uniform sampler2D uMap; uniform float uGone, uDeck, uBend;
      varying vec3 vAt; varying float vHigh;
      ${LAND}
      float lift(vec2 p, float far) {
        float a = textureLod(uMap, p / 21000.0, lod(21000.0)).x;
        p = mat2(0.8, 0.6, -0.6, 0.8) * p;
        float b = textureLod(uMap, p / 5200.0 + 0.37, lod(5200.0)).x * (1.0 - smoothstep(9000.0, 26000.0, far));
        float c = textureLod(uMap, p / 1300.0 + 0.71, max(1.0, lod(1300.0))).x * (1.0 - smoothstep(1500.0, 5000.0, far));
        return a * a * 760.0 + b * a * 340.0 + c * b * 70.0;
      }
      void main() {
        vec3 p = vec3(onLand(position), 0.0).xzy;
        float far = length(p.xz);
        vec2 q = vec2(p.x - uGone, p.z);
        vHigh = lift(q, far);
        p.y = uDeck - 420.0 + vHigh - far * far * uBend;
        vAt = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${SKY}
      uniform sampler2D uMap; uniform float uGone, uMist, uHeat; uniform vec3 uLit, uShade, uMistColour;
      varying vec3 vAt; varying float vHigh;
      void main() {
        vec2 q = vec2(vAt.x - uGone, vAt.z);
        float far = distance(vAt, cameraPosition);
        mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
        vec2 r = turn * q;
        vec3 a = texture2D(uMap, q / 21000.0).xyz, b = texture2D(uMap, r / 5200.0 + 0.37).xyz, c = texture2D(uMap, r / 1300.0 + 0.71).xyz;
        vec2 slope = 2.0 * a.x * a.yz * 760.0 / 21000.0 + ((b.yz * a.x * 340.0 / 5200.0 + c.yz * b.x * 45.0 / 1300.0) * turn);
        // Small curls on the big heads, for the clouds the jet flies close to
        float near = 1.0 - smoothstep(900.0, 5200.0, far), close = 1.0 - smoothstep(300.0, 1700.0, far);
        vec3 d = texture2D(uMap, q / 410.0 + 0.19).xyz, e = texture2D(uMap, r / 127.0 + 0.53).xyz;
        slope += near * (0.4 + 0.6 * c.x) * d.yz * 10.0 / 410.0 + close * (0.3 + 0.7 * d.x) * (e.yz * 1.5 / 127.0) * turn;
        vec3 n = normalize(vec3(-slope.x, 0.95, -slope.y));
        vec3 way = normalize(vec3(uWay.x, uWay.y + 0.12, uWay.z));
        float light = smoothstep(-0.25, 0.95, dot(n, way));
        // Hollows are darker, and thin edges let the light through
        float hollow = smoothstep(0.05, 0.7, a.x * 0.62 + b.x * 0.3 + c.x * 0.1 + near * (d.x - 0.5) * 0.16 + close * (e.x - 0.5) * 0.07);
        vec3 col = mix(uShade * (0.5 + 0.5 * hollow), uLit, light * (0.35 + 0.65 * hollow));
        vec3 view = normalize(vAt - cameraPosition);
        // Cloud is soft: its edges and the drifting vapour between the heads let light through
        float thin = pow(1.0 - clamp(dot(n, -view), 0.0, 1.0), 2.0);
        float drift = texture2D(uMap, r / 2600.0 + 0.11).x * texture2D(uMap, q / 900.0).x;
        col = mix(col, mix(uShade, uLit, 0.72), clamp(thin * 0.45 + drift * 0.5 * (1.0 - hollow * 0.5), 0.0, 0.62));
        col += uSun * pow(max(dot(view, uWay), 0.0), 6.0) * 0.3 * hollow;
        vec3 air = skyAt(normalize(vec3(view.x, max(view.y, -uDip) + 0.004, view.z)));
        col = mix(col, air, 1.0 - exp(-pow(far / 24000.0, 1.3)));
        col = mix(col, vec3(0.03, 0.02, 0.12) + vec3(0.1, 0.04, 0.2) * dot(col, vec3(0.33)), uHeat);
        gl_FragColor = vec4(mix(col, uMistColour, uMist), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  deck.frustumCulled = false;
  deck.renderOrder = -5;
  scene.add(deck);

  /* Wisps that fly past close by */
  const puffMap = puffPicture();
  junk.push(puffMap);
  const many = LIGHT ? 36 : 70;
  const wisps = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: { ...u, uPuff: { value: puffMap }, uThick: { value: 0 } }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uGone; varying vec2 vUv; varying float vSee;
      void main() {
        vUv = uv;
        vec4 mid = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float big = length(instanceMatrix[0].xyz);
        // They come round again out of sight
        mid.x = mod(mid.x + uGone + 1500.0, 3000.0) - 1500.0;
        vec4 p = viewMatrix * mid;
        vSee = smoothstep(18.0, 130.0, -p.z) * smoothstep(1500.0, 1000.0, abs(mid.x));
        // Long in the direction of flight
        vec3 along = normalize(mat3(viewMatrix) * vec3(1.0, 0.0, 0.0));
        vec2 dir = normalize(along.xy + 1e-4);
        float pull = 1.0 + 1.6 * length(along.xy);
        p.xy += dir * position.x * big * pull + vec2(-dir.y, dir.x) * position.y * big;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uPuff; uniform float uThick, uMist, uHeat; uniform vec3 uLit, uShade, uMistColour; varying vec2 vUv; varying float vSee;
      void main() {
        float a = texture2D(uPuff, vUv).a;
        gl_FragColor = vec4(mix(mix(uShade, uLit, 0.35 + 0.65 * vUv.y), uMistColour * (0.72 + 0.62 * vUv.y), uMist), min(1.0, a * vSee * uThick * (1.0 + 0.8 * uMist)) * (1.0 - uHeat));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), many);
  {
    let dice = 4;
    const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
    const o = new THREE.Object3D();
    for (let i = 0; i < many; i++) {
      const turn = random() * Math.PI * 2;
      const away = 70 + random() * 330;
      o.position.set(random() * 3000, Math.sin(turn) * away * 0.7, Math.cos(turn) * away);
      o.scale.setScalar(80 + random() * 170);
      o.updateMatrix();
      wisps.setMatrixAt(i, o.matrix);
    }
  }
  wisps.frustumCulled = false;
  wisps.renderOrder = 8;
  scene.add(wisps);

  /* The ring of cloud at the speed of sound */
  const coneGeo = new THREE.CylinderGeometry(1, 1, 1, 72, 24, true).rotateZ(Math.PI / 2);
  const cone = new THREE.Mesh(coneGeo, new THREE.ShaderMaterial({
    uniforms: { ...u, uForm: { value: 0 }, uBurst: { value: 0 }, uMap: { value: map } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uForm, uBurst; varying vec2 vUv; varying vec3 vN, vV;
      void main() {
        // 0 at the front edge, 1 where it fades away behind
        float k = position.x + 0.5;
        vUv = vec2(uv.x, k);
        float r = (2.6 + 10.5 * pow(k, 0.62)) * (0.55 + 0.45 * uForm) + uBurst * (10.0 + 26.0 * k);
        float x = 0.5 + 9.0 * k * (0.6 + 0.4 * uForm) + uBurst * 20.0 * k;
        vec2 around = position.yz;
        vec4 p = modelViewMatrix * vec4(x, around.x * r, around.y * r, 1.0);
        vN = normalize(normalMatrix * vec3(-0.75, around));
        vV = normalize(-p.xyz);
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uForm, uBurst, uT; uniform vec3 uLit; uniform sampler2D uMap; varying vec2 vUv; varying vec3 vN, vV;
      void main() {
        float n = texture2D(uMap, vec2(vUv.x * 3.0, vUv.y * 0.35 - uT * 0.9)).x * 0.6 + texture2D(uMap, vec2(vUv.x * 7.0, vUv.y * 0.8 - uT * 1.7)).x * 0.5;
        float edge = 1.0 - abs(dot(normalize(vN), normalize(vV)));
        float a = smoothstep(0.0, 0.05, vUv.y) * pow(1.0 - vUv.y, 1.3) * (0.18 + 0.82 * pow(edge, 1.6)) * (0.35 + 0.9 * n);
        gl_FragColor = vec4(mix(vec3(1.0), uLit, 0.4), clamp(a * 2.1, 0.0, 0.92) * uForm * (1.0 - uBurst));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  cone.renderOrder = 7;
  cone.frustumCulled = false;

  /* The jet in the middle */
  const holder = new THREE.Group();
  holder.rotation.order = 'YZX';
  holder.add(jet.group, cone);
  scene.add(holder);
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  const fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 0.8);
  scene.add(sun, sun.target, fill);

  /** The jet mirrors the sky it flies in. */
  let mirrored: THREE.WebGLRenderTarget | null = null;
  const room = jetRoom(renderer);
  junk.push(room);
  let night = false;
  const mirror = () => {
    const s = new THREE.Scene();
    const g = new THREE.SphereGeometry(20, 32, 20);
    const m = new THREE.ShaderMaterial({
      uniforms: u, side: THREE.BackSide,
      vertexShader: 'varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `${SKY} uniform vec3 uShade, uLit; varying vec3 vD; void main() { vec3 d = normalize(vD); vec3 c = skyAt(d); gl_FragColor = vec4(mix(mix(uShade, uLit, 0.3) * 0.7, c, smoothstep(-0.08, 0.02, d.y)), 1.0); }`,
    });
    s.add(new THREE.Mesh(g, m));
    const maker = new THREE.PMREMGenerator(renderer);
    const next = maker.fromScene(s, 0.01, 0.1, 100);
    maker.dispose();
    g.dispose();
    m.dispose();
    mirrored?.dispose();
    mirrored = next;
    jet.mirror(room.texture, SHINE);
    // A breath of the colour of the place, and no more
    const tint = new THREE.Color(1, 1, 1).lerp(u.uSun.value, night ? 0.08 : 0.16);
    jet.own(1, night ? 0.5 : 0.4, tint.multiplyScalar(night ? 0.95 : 1.12), night ? 1.3 : 2.8);
  };

  const linear = (c: THREE.ColorRepresentation, into: THREE.Color) => into.set(c);
  const mood = (m: Mood) => {
    linear(m.zenith, u.uZenith.value);
    linear(m.horizon, u.uHorizon.value);
    linear(m.sun, u.uSun.value);
    linear(m.lit, u.uLit.value);
    linear(m.shade, u.uShade.value);
    u.uWay.value.set(...m.way).normalize();
    u.uStars.value = m.stars;
    u.uGlare.value = m.moon ? 0.25 : 1;
    u.uThin.value = m.thin ?? 1;
    u.uBend.value = m.bend ?? 1 / 2.2e6;
    u.uDip.value = m.bend ? 2 * Math.sqrt(58000 * m.bend) : 0.02;
    sun.color.set(m.sun);
    sun.position.copy(u.uWay.value).multiplyScalar(100);
    sun.intensity = 2.6 * m.strong;
    fill.color.set(m.zenith).lerp(new THREE.Color(m.horizon), 0.4);
    fill.groundColor.set(m.shade);
    fill.intensity = m.moon ? 1.6 : 1.5;
    night = !!m.moon;
    mirror();
  };
  mood(GOLD);

  let here: Scenery | null = null;
  const me = {
    scene, holder, u, mood, map,
    /** Everything of one place, or only clouds. It is swapped while nothing can be seen but white. */
    visit(next: Scenery | null) {
      if (here) {
        scene.remove(here.group);
        here.dispose();
      }
      here = next;
      // Small numbers stay exact on the graphics card
      me.gone = 0;
      if (next) scene.add(next.group);
      mood(next?.mood ?? GOLD);
    },
    /** What the jet mirrors, for others who fly beside it. */
    sky: () => mirrored?.texture ?? null,
    /** How far it has flown, in metres. */
    gone: 0,
    /** Brings the jet here after the hangar has let go of it. */
    take() {
      holder.add(jet.group);
      jet.group.position.set(0, 0, 0);
      jet.group.rotation.set(0, 0, 0);
      jet.group.scale.setScalar(1);
      jet.wheels(0);
      mirror();
    },
    /** `mist` is how much of everything is hidden by cloud, `wisp` how thick the pieces are that fly past. */
    set({ t, step, speed, mist, tint, wisp, deck: high, cone: form, burst, power, warm, heat = 0 }: { t: number; step: number; speed: number; mist: number; tint: THREE.Color; wisp: number; deck: number | null; cone: number; burst: number; power: number; warm: number; heat?: number }) {
      me.gone = (me.gone + speed * step) % 5.46e6;
      u.uGone.value = me.gone;
      u.uT.value = t;
      u.uMist.value = mist;
      u.uMistColour.value.copy(tint);
      u.uDeck.value = high ?? 0;
      deck.visible = high !== null;
      u.uHeat.value = heat;
      here?.move(t, me.gone);
      (wisps.material as THREE.ShaderMaterial).uniforms.uThick!.value = wisp;
      wisps.visible = wisp > 0.01;
      cone.visible = form > 0.01 && burst < 0.99;
      cone.material.uniforms.uForm!.value = form;
      cone.material.uniforms.uBurst!.value = burst;
      jet.burn(t, power, 0, Math.max(0.3, power));
      jet.lights(t, 0.25, 0);
      jet.u.uWarm.value = warm;
      jet.u.uHeat.value = heat;
    },
    dispose() {
      holder.remove(jet.group);
      here?.dispose();
      mirrored?.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        (m.material as THREE.Material | undefined)?.dispose?.();
      });
      junk.forEach((x) => x.dispose());
    },
  };
  return me;
}
export type World = ReturnType<typeof buildWorld>;
export { clamp, lerp, smoothstep };
