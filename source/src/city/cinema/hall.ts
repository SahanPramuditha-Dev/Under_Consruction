import * as THREE from 'three';
import { LIGHT, Massing } from '../massing';
import { finished, type Finish } from '../surfaces';

/*
 * Inside the cinema: rows of red seats that go down to a screen behind a curtain. People come in at the back, on the
 * aisle in the middle, which ends at the best seat. The screen lies at -z.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const VELVET = '#a11d2f';
const PLUM = '#6d1626';
const SHELL = '#23262e';
const TEAL = '#155a60';
const DEEP = '#0f3f47';
const BRASS = '#d9a441';
const RUG = '#3a1a35';
const RUNNER = '#8f1f30';
const NIGHT = '#191a2b';
const CREAM = '#f1dfba';

const finish: Finish = { bevel: 0.03, plain: 0.05, colours: { [VELVET]: 'fabric', [PLUM]: 'fabric', [SHELL]: 'metal', [TEAL]: 'plaster', [DEEP]: 'plaster', [BRASS]: 'metal', [RUG]: 'fabric', [RUNNER]: 'fabric', [NIGHT]: 'plaster', [CREAM]: 'plaster' } };

export const SCREEN = { w: 9.6, h: 5.4, y: 3.95, z: -9.6 } as const;
const WIDE = 7.4;
const BACK = 10;
/** The row people sit in, and the rows before and behind it. */
export const MINE = 1.2;
const PITCH = 1.02;
/** The floor climbs in steps, one for each row. */
export const floor = (z: number) => Math.max(0, Math.round((z - MINE) / PITCH) + 5) * 0.17;
export const EYE = new THREE.Vector3(0, floor(MINE) + 1.42, MINE + 0.02);
const PROJECTOR = new THREE.Vector3(0, 6.35, BACK - 0.3);

/** Rows of lights on the walls, from the back to the front. */
export const ROWS = 5;
const rowAt = (i: number) => 8.2 - i * 3.55;

function seat(m: Massing) {
  m.soft(0.54, 0.15, 0.5, 0, 0.42, 0, VELVET, 0.4);
  m.at(0, 0.5, 0.27, 0, (p) => p.tilted(0.55, 0.68, 0.13, 0, 0.3, 0.05, 0.16, VELVET).tilted(0.5, 0.56, 0.05, 0, 0.3, 0.14, 0.16, SHELL));
  m.soft(0.5, 0.13, 0.15, 0, 1.06, 0.36, VELVET, 0.45);
  for (const s of [-1, 1]) m.box(0.07, 0.5, 0.42, s * 0.33, 0.12, 0.04, SHELL).box(0.09, 0.05, 0.44, s * 0.33, 0.62, 0.0, PLUM);
}

function room(m: Massing) {
  // The floor, step by step, with a runner down the middle as far as the best seat
  for (let i = -5; i <= 8; i++) {
    const z = MINE + i * PITCH;
    const y = floor(z);
    m.box(WIDE * 2, 0.2, PITCH, 0, y - 0.2, z, RUG);
    if (i > 0) m.box(1.2, 0.012, PITCH, 0, y, z, RUNNER).box(1.24, 0.03, 0.03, 0, y - 0.01, z - PITCH / 2 + 0.01, BRASS);
    for (const s of [-1, 1]) m.box(0.9, 0.012, PITCH, s * 6.75, y, z, RUNNER);
  }
  m.box(WIDE * 2, 0.2, 6.6, 0, -0.2, -7.4, RUG);
  // Walls in panels, with ribs that run up and over
  for (const s of [-1, 1]) {
    m.box(0.2, 8, 20.6, s * (WIDE + 0.1), -0.2, 0, TEAL).box(0.12, 1.15, 20.4, s * WIDE, 0, 0, DEEP).box(0.16, 0.07, 20.4, s * (WIDE - 0.02), 2.2, 0, BRASS);
    for (let i = 0; i < 6; i++) {
      const z = rowAt(i) + 1.77;
      if (Math.abs(z) < BACK) m.box(0.34, 7.6, 0.5, s * (WIDE - 0.12), 0, z, DEEP).box(0.1, 7.4, 0.12, s * (WIDE - 0.3), 0, z, BRASS);
    }
    // A shell for each wall lamp
    for (let i = 0; i < ROWS; i++) for (const k of [-1, 0, 1]) m.at(s * (WIDE - 0.08), 3.9, rowAt(i), 0, (p) => p.at(0, 0, k * 0.17, 0, (q) => q.box(0.16, 0.5 - Math.abs(k) * 0.14, 0.13, -s * 0.06, 0, 0, BRASS)));
  }
  for (let i = 0; i < 6; i++) m.box(WIDE * 2, 0.34, 0.5, 0, 7.35, rowAt(i) + 1.77, DEEP);
  m.box(WIDE * 2, 0.2, 21, 0, 7.6, 0, NIGHT);
  // The back wall with the doors, and the window of the projector over them
  m.box(WIDE * 2, 8, 0.2, 0, 0, BACK + 0.2, TEAL).box(2.6, 2.7, 0.1, 0, floor(9.4), BACK + 0.08, PLUM).box(1.3, 0.62, 0.12, 0, 6.05, BACK + 0.06, BRASS).box(1.14, 0.46, 0.14, 0, 6.13, BACK + 0.06, SHELL);
  // The frame of the stage: three steps of cream and brass round the curtain
  const [w, top] = [SCREEN.w / 2 + 0.75, SCREEN.y + SCREEN.h / 2 + 0.42];
  for (const [i, c] of [CREAM, BRASS, CREAM].entries()) {
    const z = SCREEN.z + 1.15 - i * 0.16;
    const g = i * -0.26;
    for (const s of [-1, 1]) m.box(0.3, top + 0.24 + g, 0.3, s * (w + 0.5 + g), 0.0, z, c);
    m.box((w + 0.5 + g) * 2 + 0.3, 0.3, 0.3, 0, top + g + 0.2, z, c);
  }
  for (const s of [-1, 1]) m.box(WIDE - w - 0.6, 7.7, 0.2, s * ((WIDE + w + 0.6) / 2), 0, SCREEN.z + 1.1, DEEP);
  m.box(WIDE * 2, 7.7 - top - 0.4, 0.2, 0, top + 0.4, SCREEN.z + 1.1, DEEP);
  // The stage and its lip
  m.box(w * 2 + 1.5, 0.75, 2.4, 0, 0, SCREEN.z + 0.6, SHELL).box(w * 2 + 1.6, 0.08, 2.5, 0, 0.75, SCREEN.z + 0.62, BRASS);
}

/** Popcorn that somebody left on an armrest in the next row. */
function popcorn(m: Massing) {
  for (let i = 0; i < 12; i++) m.at(0, 0, 0, i * 30, (p) => p.tilted(0.052, 0.24, 0.012, 0, 0.12, 0.094, 0.12, i % 2 ? '#fff4dc' : '#d0332f'));
  m.cylinder(0.105, 0.08, 0.2, 0, 0.0, 0, '#fff4dc', 16);
  for (let i = 0; i < 26; i++) m.ball(0.024 + m.random() * 0.012, (m.random() - 0.5) * 0.19, 0.225 + m.random() * 0.045, (m.random() - 0.5) * 0.19, m.random() > 0.35 ? '#fff0c4' : '#ffd778');
}

const flatVertex = 'varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const NOISE = 'float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); } float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }';

export interface Hall {
  scene: THREE.Scene;
  /** How bright each row of lights is, from the back to the front. */
  house: number[];
  /** 0 is closed, 1 is open. */
  curtain: number;
  /** How bright the projector is, and the colours of the picture's left, middle and right. */
  beam: number;
  colours: THREE.Color[];
  picture(map: THREE.Texture): void;
  step(seconds: number): void;
  dispose(): void;
}

export function buildHall(): Hall {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05040a);
  const paint = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }));
  const none = new THREE.MeshBasicMaterial();
  const make = (draw: (m: Massing) => void) => {
    const m = new Massing(finish);
    draw(m);
    return m.build(paint, none);
  };
  scene.add(make(room));

  /* seats */
  const spots: [number, number][] = [];
  for (let i = -5; i <= 7; i++) for (let x = -8; x <= 8; x++) {
    const at = x * 0.725;
    // Behind the best seat there is the aisle
    if (i > 0 && Math.abs(at) < 0.8) continue;
    spots.push([at, MINE + i * PITCH]);
  }
  const shape = make(seat).children[0] as THREE.Mesh<THREE.BufferGeometry>;
  shape.geometry.setDrawRange(0, Infinity);
  const seats = new THREE.InstancedMesh(shape.geometry, paint, spots.length);
  const place = new THREE.Matrix4();
  spots.forEach(([x, z], i) => {
    // The rows bend a little towards the screen at their ends
    place.makeRotationY(-x * 0.018).setPosition(x, floor(z), z - x * x * 0.006);
    seats.setMatrixAt(i, place);
  });
  scene.add(seats);
  const corn = make(popcorn);
  corn.position.set(1.09, floor(MINE - PITCH) + 0.67, MINE - PITCH - 0.02);
  scene.add(corn);

  /* light */
  const fill = new THREE.HemisphereLight(0xffd9b0, 0x3a2030, 0.8);
  scene.add(fill);
  const lamps = [8, 3.6, -2.6].map((z) => {
    const l = new THREE.PointLight(0xffb469, 0, 16, 1.5);
    l.position.set(0, 5.9, z);
    scene.add(l);
    return l;
  });
  const back = (LIGHT ? [0] : [-2.8, 2.8]).map((x) => {
    const l = new THREE.PointLight(0xffffff, 0, 24, 1.35);
    l.position.set(x, SCREEN.y - 0.2, SCREEN.z + 1.6);
    scene.add(l);
    return l;
  });

  // The glow of every wall lamp on its panel, up and down
  const glows = [...Array(ROWS)].map((_, i) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uOn: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: flatVertex,
      fragmentShader: `varying vec2 vAt; uniform float uOn; void main() {
        vec2 p = (vAt - 0.5) * 2.0; float up = abs(p.y);
        float fan = exp(-pow(p.x / (0.1 + up * 0.62), 2.0) * 2.2) * pow(1.0 - up, 1.6) * smoothstep(0.02, 0.13, up);
        float heart = exp(-dot(p * vec2(7.0, 6.0), p * vec2(7.0, 6.0)));
        gl_FragColor = vec4((vec3(1.0, 0.6, 0.24) * fan * 0.95 + vec3(1.0, 0.82, 0.55) * heart * 0.8) * uOn, 1.0); }`,
    });
    for (const s of [-1, 1]) {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.4), mat);
      g.position.set(s * (WIDE - 0.03), 4.15, rowAt(i));
      g.rotation.y = -s * Math.PI / 2;
      scene.add(g);
    }
    return mat.uniforms.uOn!;
  });
  // A line of light under the ceiling, and small ones at the steps, which stay on
  const cove = new THREE.MeshBasicMaterial({ color: 0xffb060 });
  for (const s of [-1, 1]) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 19), cove);
    line.position.set(s * (WIDE - 0.36), 7.28, 0.6);
    scene.add(line);
  }
  const small = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0xffb45e }), 16);
  for (let i = 0; i < 8; i++) for (const s of [0, 1]) small.setMatrixAt(i * 2 + s, place.makeTranslation(s ? 0.68 : -0.68, floor(MINE + (i + 1) * PITCH) - 0.07, MINE + (i + 0.5) * PITCH + 0.0));
  scene.add(small);

  /* the screen */
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  blank.needsUpdate = true;
  const show = { uMap: { value: blank as THREE.Texture }, uOn: { value: 0 }, uHouse: { value: 1 } };
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.w, SCREEN.h), new THREE.ShaderMaterial({
    uniforms: show, vertexShader: flatVertex,
    // The picture keeps its own colours, so it is written as it comes
    fragmentShader: `varying vec2 vAt; uniform sampler2D uMap; uniform float uOn; uniform float uHouse; void main() {
      vec3 c = texture2D(uMap, vAt).rgb * uOn;
      vec2 e = min(vAt, 1.0 - vAt) * vec2(16.0, 9.0);
      c *= 0.86 + 0.14 * smoothstep(0.0, 1.6, min(e.x, e.y));
      gl_FragColor = vec4(c + vec3(0.3, 0.27, 0.25) * uHouse * (1.0 - c) * 0.55, 1.0); }`,
  }));
  screen.position.set(0, SCREEN.y, SCREEN.z);
  const black = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.w + 1.8, SCREEN.h + 2.4), new THREE.MeshBasicMaterial({ color: 0x020203 }));
  black.position.set(0, SCREEN.y - 0.4, SCREEN.z - 0.05);
  scene.add(black, screen);

  /* the curtain: two halves of heavy cloth that gather at the sides */
  const cloth = { uOpen: { value: 0 }, uTime: { value: 0 }, uHouse: { value: 1 }, uShine: { value: new THREE.Color(0, 0, 0) }, uSway: { value: 0 } };
  const half = SCREEN.w / 2 + 0.62;
  const tall = SCREEN.h + 1.25;
  const curtain = new THREE.ShaderMaterial({
    uniforms: cloth, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uOpen; uniform float uTime; uniform float uSway; attribute float side; varying vec3 vNormal2; varying float vDeep; varying vec2 vAt; varying float vFold;
      void main() {
        // u is 0 at the wall and 1 in the middle, v is 0 at the foot
        float u = uv.x, v = uv.y;
        float shut = 1.0 - uOpen * 0.88;
        // The foot follows a little later than the rail
        float wide = shut + uOpen * (1.0 - uOpen) * (1.0 - v) * 0.34;
        float folds = 11.0 * 6.2832;
        float deep = mix(0.085, 0.24, uOpen);
        float wave = sin(u * folds + sin(v * 3.0 + u * 9.0) * 0.25 + uSway * sin(v * 4.0 - uTime * 3.0));
        float x = u * wide * ${half.toFixed(2)};
        vec3 p = vec3(side * (${half.toFixed(2)} - x), (v - 0.5) * ${tall.toFixed(2)}, wave * deep + sin(v * 5.0 + uTime * 0.7 + u * 7.0) * 0.012);
        float slope = cos(u * folds) * folds * deep / max(0.2, wide * ${half.toFixed(2)});
        vNormal2 = normalize(vec3(side * slope * 0.55, 0.0, 1.0));
        vDeep = wave * 0.5 + 0.5; vAt = vec2(u, v); vFold = p.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uHouse; uniform vec3 uShine; varying vec3 vNormal2; varying float vDeep; varying vec2 vAt; varying float vFold;
      void main() {
        vec3 n = normalize(vNormal2);
        float up = vAt.y;
        // Lamps at the edge of the stage shine up at it in pools
        float pool = 0.62 + 0.38 * cos(vFold * 2.6);
        float foot = exp(-up * 2.7) * (0.7 + 0.5 * pool);
        float top = smoothstep(0.55, 1.0, up) * 0.32;
        float side = 0.5 + 0.5 * dot(n, normalize(vec3(-0.35, 0.0, 0.8)));
        vec3 red = mix(vec3(0.3, 0.012, 0.03), vec3(0.78, 0.05, 0.09), vDeep);
        vec3 light = vec3(1.0, 0.72, 0.42) * (foot * 1.5 + top + 0.24) * uHouse + uShine * 0.5 + 0.012;
        vec3 c = red * light * (0.25 + 1.1 * side) * (0.4 + 0.6 * vDeep);
        // Velvet is lighter at the edge of a fold
        c += vec3(0.5, 0.08, 0.1) * pow(1.0 - abs(n.z), 2.0) * light * 0.3;
        // A gold hem
        float hem = smoothstep(0.075, 0.07, up) * (0.75 + 0.25 * sin(vFold * 90.0));
        c = mix(c, vec3(0.85, 0.56, 0.18) * light * (0.35 + 0.8 * vDeep), hem);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1, 1, LIGHT ? 130 : 220, 14);
    g.setAttribute('side', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position!.count).fill(s), 1));
    const c = new THREE.Mesh(g, curtain);
    c.position.set(0, SCREEN.y - 0.1, SCREEN.z + 0.55);
    c.frustumCulled = false;
    scene.add(c);
  }
  // The short one over the top that never moves
  const swag = new THREE.PlaneGeometry(half * 2, 1, 200, 10);
  const p = swag.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const [u, v] = [p.getX(i) / half, p.getY(i) + 0.5];
    const arc = Math.abs(Math.sin(u * Math.PI * 3.5));
    p.setXYZ(i, p.getX(i), (v - 1) * (0.45 + 0.5 * arc), Math.sin(u * 60) * 0.04 + arc * 0.14 * (1 - v));
  }
  swag.computeVertexNormals();
  const swagPaint = new THREE.MeshStandardMaterial({ color: 0xb01f32, roughness: 0.85, side: THREE.DoubleSide, emissive: 0x3a0610, emissiveIntensity: 1 });
  const over = new THREE.Mesh(swag, swagPaint);
  over.position.set(0, SCREEN.y + SCREEN.h / 2 + 0.62, SCREEN.z + 0.85);
  scene.add(over);

  /* the beam: thin slices of light on the way to the screen, with dust in them */
  const light = { uTime: { value: 0 }, uOn: { value: 0 }, uC: { value: [new THREE.Color(), new THREE.Color(), new THREE.Color()] } };
  const slices = LIGHT ? 14 : 26;
  const g = new THREE.BufferGeometry();
  const [at, uv, index]: [number[], number[], number[]] = [[], [], []];
  for (let i = 0; i < slices; i++) {
    const k = lerp(0.18, 0.94, i / (slices - 1));
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      at.push(lerp(PROJECTOR.x, (x * SCREEN.w) / 2, k), lerp(PROJECTOR.y, SCREEN.y + (y * SCREEN.h) / 2, k), lerp(PROJECTOR.z, SCREEN.z, k));
      uv.push((x + 1) / 2, (y + 1) / 2);
    }
    index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)).setIndex(index);
  const beam = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: light, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vAt; varying vec3 vSpot; void main() { vAt = uv; vSpot = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${NOISE} varying vec2 vAt; varying vec3 vSpot; uniform float uTime; uniform float uOn; uniform vec3 uC[3]; void main() {
      vec3 c = vAt.x < 0.5 ? mix(uC[0], uC[1], vAt.x * 2.0) : mix(uC[1], uC[2], vAt.x * 2.0 - 1.0);
      vec2 e = min(vAt, 1.0 - vAt); float edge = smoothstep(0.0, 0.2, e.x) * smoothstep(0.0, 0.25, e.y);
      float smoke = 0.45 + 0.9 * noise(vSpot * vec3(0.9, 1.1, 0.5) + vec3(uTime * 0.12, -uTime * 0.05, uTime * 0.07));
      // Nothing of it lies on the picture itself
      float far = smoothstep(${(SCREEN.z + 1).toFixed(1)}, ${(SCREEN.z + 9).toFixed(1)}, vSpot.z);
      gl_FragColor = vec4(c * edge * smoke * far * uOn * ${(0.62 / slices).toFixed(4)}, 1.0); }`,
  }));
  beam.frustumCulled = false;
  beam.renderOrder = 3;
  scene.add(beam);

  const hall: Hall = {
    scene, house: Array(ROWS).fill(1), curtain: 0, beam: 0, colours: [0, 1, 2].map(() => new THREE.Color(0, 0, 0)),
    picture: (map) => void (show.uMap.value = map),
    step(s) {
      const { house } = hall;
      const mean = house.reduce((a, b) => a + b, 0) / ROWS;
      house.forEach((v, i) => (glows[i]!.value = v));
      lamps[0]!.intensity = 24 * house[0]!;
      lamps[1]!.intensity = 24 * (house[1]! + house[2]!) / 2;
      lamps[2]!.intensity = 24 * (house[3]! + house[4]!) / 2;
      fill.intensity = 0.035 + 0.75 * mean;
      cove.color.setRGB(1, 0.5, 0.18).multiplyScalar(0.03 + 0.97 * mean);
      const [l, m, r] = hall.colours as [THREE.Color, THREE.Color, THREE.Color];
      const power = hall.beam * smoothstep(hall.curtain, 0.05, 0.8);
      if (back.length > 1) {
        back[0]!.color.copy(l).lerp(m, 0.4);
        back[1]!.color.copy(r).lerp(m, 0.4);
      } else back[0]!.color.copy(m);
      back.forEach((b) => (b.intensity = (46 / back.length) * power));
      cloth.uOpen.value = hall.curtain;
      cloth.uTime.value = light.uTime.value = s;
      cloth.uSway.value = 1.2 * hall.curtain * (1 - hall.curtain) * 4;
      cloth.uHouse.value = 0.05 + 0.95 * house[ROWS - 1]!;
      cloth.uShine.value.copy(m).multiplyScalar(power * 0.5);
      swagPaint.emissiveIntensity = 0.1 + 0.9 * house[ROWS - 1]!;
      show.uOn.value = clamp(hall.beam, 0, 1);
      show.uHouse.value = mean;
      light.uOn.value = hall.beam;
      light.uC.value.forEach((c, i) => c.copy(hall.colours[i]!));
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      seats.dispose();
      small.dispose();
      blank.dispose();
    },
  };
  return hall;
}
