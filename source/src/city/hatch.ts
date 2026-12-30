import * as THREE from 'three';
import { Massing } from './massing';
import type { Finish } from './surfaces';

/*
 * The way into the secret lair: a steel hatch in a ring of old concrete, with a keypad on a post.
 * It is there only at night, when a purple light breathes out from under the lid.
 */

const CONCRETE = '#a7a9b2';
const WORN = '#8b8d97';
const STEEL = '#76809a';
const EDGE = '#a9b3c8';
const DARK = '#23262f';
const YELLOW = '#f2bd45';
const RED = '#cf4335';
const SAND = '#b5a57d';
const WOOD = '#8a6340';

const RIM = 0.95;
const HOLE = 1.32;
export const HATCH_VIEW = { target: [0.35, 0.95, 0.25], from: [0.16, 0.62, 1], size: [7.4, 5.6] } as const;

export const hatchFinish: Finish = { bevel: 0.03, colours: { [CONCRETE]: 'stone', [WORN]: 'stone', [STEEL]: 'metal', [EDGE]: 'metal', [DARK]: 'metal', [YELLOW]: 'paint', [RED]: 'gloss', [SAND]: 'fabric', [WOOD]: 'wood' } };

export function hatchOutside(m: Massing) {
  // A ring with a hole in it, so people can see down
  m.turned([[HOLE, 0.05], [HOLE, RIM], [HOLE + 0.08, RIM + 0.05], [1.92, RIM + 0.05], [2.02, RIM - 0.06], [2.3, 0], [HOLE, 0]], 0, 0, 0, CONCRETE, 40);
  m.turned([[2.2, 0], [2.2, 0.16], [3.1, 0.1], [3.2, 0]], 0, 0, 0, WORN, 28);
  for (let i = 0; i < 12; i++) m.at(0, 0, 0, i * 30 + 15, (p) => p.cylinder(0.055, 0.055, 0.05, 0, RIM + 0.05, 1.72, EDGE, 6));
  // Yellow and black, on the side people come from
  for (let i = -3; i <= 3; i++) m.at(0, 0, 0, i * 9, (p) => p.tilted(0.17, 0.5, 0.03, 0, 0.48, 2.17, -0.29, i % 2 ? DARK : YELLOW));
  // Steel plates on top, a rail to hold on to, and two steps up
  for (let i = 0; i < 24; i++) m.at(0, 0, 0, i * 15 + 7.5, (p) => p.box(0.34, 0.025, 0.34, 0, RIM + 0.05, 1.66, i % 2 ? STEEL : DARK));
  m.mesh(new THREE.TorusGeometry(1.99, 0.03, 6, 48).rotateX(Math.PI / 2), 0, RIM - 0.12, 0, EDGE).mesh(new THREE.TorusGeometry(2.12, 0.035, 6, 48).rotateX(Math.PI / 2), 0, 0.42, 0, EDGE);
  m.at(0, 0, 0, 44, (p) => {
    p.box(1.0, 0.3, 0.42, 0, 0, 2.62, STEEL).box(1.0, 0.6, 0.4, 0, 0, 2.24, STEEL);
    for (const [y, z] of [[0.3, 2.62], [0.6, 2.24]] as const) for (let k = -3; k <= 3; k++) p.box(0.05, 0.016, 0.32, k * 0.14, y, z, EDGE);
    for (const s of [-1, 1]) p.tube([[s * 0.56, 0, 2.7], [s * 0.56, 1.0, 2.6], [s * 0.56, 1.55, 2.05], [s * 0.56, 1.5, 1.8], [s * 0.56, RIM, 1.76]], 0.035, YELLOW, 18);
  });
  // Lamps on the ring, in little cages
  for (const a of [80, 135, 225, 280]) m.at(0, 0, 0, a, (p) => {
    p.cylinder(0.1, 0.12, 0.08, 0, RIM + 0.05, 1.86, DARK, 12).mesh(new THREE.SphereGeometry(0.075, 12, 8), 0, RIM + 0.19, 1.86, 1, true);
    for (const t of [0, 90]) p.at(0, RIM + 0.13, 1.86, t, (q) => q.mesh(new THREE.TorusGeometry(0.11, 0.012, 5, 16, Math.PI), 0, 0, 0, EDGE));
  });
  // A periscope, sandbags and a crate that somebody left
  m.cylinder(0.2, 0.26, 0.2, 2.35, 0.05, -1.55, WORN, 16).cylinder(0.1, 0.1, 1.75, 2.35, 0.2, -1.55, STEEL, 16).cylinder(0.14, 0.14, 0.1, 2.35, 1.5, -1.55, EDGE, 16);
  for (const [x, y, z, t] of [[-3.0, 0, 0.35, 78], [-2.88, 0, 1.0, 66], [-2.55, 0, 1.6, 48], [-2.96, 0.25, 0.68, 72], [-2.72, 0.25, 1.3, 56], [-2.86, 0.49, 0.98, 64]] as const) m.at(x, y, z, t, (p) => p.pillow(0.72, 0.29, 0.42, 0, 0.14, 0, SAND, 0, 0.6));
  m.at(3.05, 0, -0.45, 24, (p) => {
    p.box(0.74, 0.56, 0.56, 0, 0.06, 0, WOOD);
    for (const x of [-0.3, 0.3]) p.box(0.07, 0.6, 0.6, x, 0.04, 0, STEEL);
    p.tube([[0.1, 0.66, 0.1], [0.3, 0.7, 0], [0.12, 0.72, -0.16], [-0.12, 0.7, -0.02], [0.1, 0.72, 0.12]], 0.03, DARK, 24);
  });
  // The board in front of it all
  m.at(-1.75, 0, 2.55, 24, (p) => p.box(0.07, 1.0, 0.05, -0.38, 0, 0, WOOD).box(0.07, 1.0, 0.05, 0.38, 0, 0, WOOD).box(1.24, 0.5, 0.05, 0, 0.6, 0.03, WOOD));
  // The hinge at the back
  m.box(0.9, 0.34, 0.3, 0, RIM, -1.72, STEEL).rod([-0.6, RIM + 0.26, -1.66], [0.6, RIM + 0.26, -1.66], 0.09, EDGE);
  // The post with the keypad
  m.at(2.55, 0, 1.25, -14, (p) => {
    p.cylinder(0.34, 0.4, 0.14, 0, 0.08, 0, WORN, 16).box(0.2, 1.3, 0.16, 0, 0.14, 0, STEEL).tilted(0.86, 1.06, 0.2, 0, 1.72, 0.05, -0.24, STEEL).tilted(0.74, 0.94, 0.04, 0, 1.735, 0.16, -0.24, DARK);
    p.tilted(0.96, 0.05, 0.42, 0, 2.27, 0, -0.24, EDGE);
    p.tube([[0, 0.6, -0.08], [-0.3, 0.25, -0.25], [-0.62, 0.14, -0.62]], 0.045, DARK, 14);
  });
  // An old vent and a little rubble, as if nobody had been here for years
  m.cylinder(0.24, 0.24, 0.8, -2.5, 0, -1.5, STEEL, 14).cylinder(0.4, 0.4, 0.09, -2.5, 0.86, -1.5, STEEL, 14).cylinder(0.12, 0.4, 0.12, -2.5, 0.95, -1.5, STEEL, 14);
  for (const [x, z, r] of [[-2.9, 0.9, 0.24], [-2.6, 1.25, 0.15], [2.4, -1.9, 0.3], [2.85, -1.5, 0.17]] as const) m.ball(r, x, r * 0.5, z, WORN);
}

const lid = (m: Massing) => {
  // Its hinge is where x, y and z are 0
  m.turned([[0, 0.2], [1.1, 0.2], [1.5, 0.13], [1.66, 0], [1.6, -0.06], [0, -0.06]].reverse() as [number, number][], 0, 0, 1.66, STEEL, 40);
  for (let i = 0; i < 8; i++) m.at(0, 0, 1.66, i * 45, (p) => p.tilted(0.14, 0.06, 0.95, 0, 0.19, 0.94, 0.12, EDGE));
  m.cylinder(0.3, 0.36, 0.2, 0, 0.18, 1.66, EDGE, 20);
  for (let i = 0; i < 16; i++) m.at(0, 0, 1.66, i * 22.5 + 11, (p) => p.cylinder(0.035, 0.035, 0.04, 0, 0.09, 1.52, EDGE, 6));
  // Underneath: a thick plug with ribs, a rubber seal, bolts that slide out, and the wheel for whoever is inside
  m.turned([[0, -0.3], [0.96, -0.3], [1.14, -0.24], [1.22, -0.06]], 0, 0, 1.66, DARK, 40);
  m.mesh(new THREE.TorusGeometry(1.4, 0.05, 8, 48).rotateX(Math.PI / 2), 0, -0.07, 1.66, WORN).mesh(new THREE.TorusGeometry(0.98, 0.035, 6, 40).rotateX(Math.PI / 2), 0, -0.3, 1.66, EDGE);
  for (let i = 0; i < 8; i++) m.at(0, 0, 1.66, i * 45 + 22.5, (p) => {
    p.box(0.1, 0.09, 0.62, 0, -0.38, 0.6, STEEL).box(0.2, 0.12, 0.2, 0, -0.2, 1.24, STEEL);
    p.mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.36, 12).rotateX(Math.PI / 2), 0, -0.15, 1.4, EDGE);
  });
  m.cylinder(0.16, 0.2, 0.16, 0, -0.45, 1.66, EDGE, 18).mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 32).rotateX(Math.PI / 2), 0, -0.5, 1.66, RED);
  for (let i = 0; i < 3; i++) m.at(0, 0, 1.66, i * 120, (p) => p.rod([0, -0.5, 0], [0, -0.5, 0.4], 0.028, RED, 0.028, 6));
};

/** The end of the periscope, which looks around by itself. */
const scope = (m: Massing) => m.box(0.26, 0.3, 0.42, 0, 0, 0.06, STEEL).box(0.32, 0.05, 0.5, 0, 0.3, 0.08, EDGE).mesh(new THREE.BoxGeometry(0.17, 0.16, 0.03), 0, 0.16, 0.28, 1, true);

/** A look down the shaft, worked out for every point of its mouth: rings of light, a ladder and the floor far below. */
const shaftVertex = /* glsl */ `
  varying vec3 vSpot; varying vec3 vFrom;
  void main() { vSpot = position; vFrom = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const shaftFragment = /* glsl */ `
  uniform float uOpen; uniform float uT; uniform float uDim;
  varying vec3 vSpot; varying vec3 vFrom;
  const float R = ${HOLE.toFixed(2)}; const float DEEP = 9.0;
  float line(float v, float w) { return smoothstep(w + fwidth(v), w, abs(v)); }
  /** A thin line at every whole number of v. It fades where the lines come too close together to draw. */
  float comb(float v, float w) {
    float f = fwidth(v);
    return smoothstep(w + f, w, abs(fract(v + 0.5) - 0.5)) * (1.0 - smoothstep(0.15, 0.45, f));
  }
  void main() {
    vec3 d = normalize(vSpot - vFrom);
    float a = max(dot(d.xz, d.xz), 1e-5), b = dot(vSpot.xz, d.xz), c = dot(vSpot.xz, vSpot.xz) - R * R;
    float t = (-b + sqrt(max(b * b - a * c, 0.0))) / a;
    vec3 p = vSpot + d * t;
    float low = -p.y;
    vec3 violet = vec3(0.55, 0.2, 1.0), cyan = vec3(0.12, 0.72, 1.0);
    vec3 col;
    if (low > DEEP) {
      p = vSpot + d * (DEEP / max(-d.y, 1e-4));
      float r = length(p.xz);
      float grate = max(comb(p.x * 4.0, 0.06), comb(p.z * 4.0, 0.06));
      col = (1.0 - 0.6 * uDim) * cyan * (0.85 - 0.4 * r / R) * (0.5 + 0.5 * grate) + (1.0 - uDim) * cyan * line(r - R * 0.86, 0.03);
    } else {
      float turn = atan(p.x, p.z);
      // Every light ring shines on the wall above and below it
      float k = low / 2.43 - 0.82;
      float off = (fract(k + 0.5) - 0.5) * 2.43;
      float wide = fwidth(k) * 2.43;
      vec3 tone = mix(violet, cyan, smoothstep(2.0, DEEP, low) * (1.0 - uDim));
      float lamp = 1.0 - 0.25 * step(0.97, fract(uT * 0.13 + floor(k + 0.5) * 0.37));
      float plate = 0.82 + 0.18 * fract(sin(floor(turn * 3.82) * 12.9 + floor(low / 0.75) * 78.2) * 43758.5);
      float seam = max(comb(low / 0.75, 0.012), comb(turn * 3.82, 0.012));
      col = tone * (0.07 + 0.42 * exp(-abs(off) * (2.2 + 1.6 * uDim))) * (1.0 - 0.35 * uDim) * plate * (1.0 - 0.6 * seam) * lamp;
      col += mix(tone, vec3(1.0), 0.55) * smoothstep(0.03 + wide, 0.03, abs(off)) * 1.1 * lamp;
      // The ladder on this side, as it is further down, and thick cables across from it
      if (p.z > 0.0) {
        float bar = max(line(abs(p.x) - 0.27, 0.03), comb(low / 0.3, 0.075) * step(abs(p.x), 0.27));
        col = mix(col, vec3(0.75, 0.55, 0.25) * (0.25 + 0.7 * exp(-abs(off) * 2.2)), bar);
      }
      float wire = max(line(turn - 2.06, 0.05), line(turn - 1.9, 0.032));
      col = mix(col, vec3(0.02, 0.02, 0.03), wire * 0.85);
      col += tone * 0.35 * smoothstep(0.7, 0.0, low);
    }
    gl_FragColor = vec4(col * uOpen, 1.0);
    #include <colorspace_fragment>
  }`;

function board(words: string[]) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [512, 208];
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const paint = () => {
    const draw = c.getContext('2d')!;
    draw.fillStyle = '#e0ddd0';
    draw.fillRect(0, 0, 512, 208);
    draw.strokeStyle = '#a8392f';
    draw.lineWidth = 12;
    draw.strokeRect(12, 12, 488, 184);
    draw.fillStyle = '#26272c';
    draw.textAlign = 'center';
    draw.font = '700 56px "Hanken Grotesk Variable", system-ui, sans-serif';
    words.forEach((w, i) => draw.fillText(w, 256, 92 + i * 64, 450));
    map.needsUpdate = true;
  };
  paint();
  void document.fonts.load('700 56px "Hanken Grotesk Variable"').then(paint, () => null);
  return map;
}

const wheel = (m: Massing) => {
  m.mesh(new THREE.TorusGeometry(0.72, 0.065, 10, 44).rotateX(Math.PI / 2), 0, 0, 0, RED);
  for (let i = 0; i < 5; i++) m.at(0, 0, 0, i * 72, (p) => p.rod([0, 0, 0], [0, 0, 0.7], 0.045, RED));
  m.cylinder(0.13, 0.13, 0.14, 0, -0.05, 0, EDGE, 16);
};

function glowMap(stops: [number, number][]) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const draw = c.getContext('2d')!;
  const r = draw.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([at, a]) => r.addColorStop(at, `rgba(255,255,255,${a})`));
  draw.fillStyle = r;
  draw.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export type LockState = 'wait' | 'wrong' | 'right';

export function buildHatch(body: THREE.Material, glass: THREE.Material) {
  const group = new THREE.Group();
  const made = (draw: (m: Massing) => void) => {
    const m = new Massing(hatchFinish);
    draw(m);
    return m.build(body, glass);
  };
  const cover = made(lid);
  cover.position.set(0, RIM + 0.1, -1.66);
  const turning = made(wheel);
  turning.position.set(0, 0.46, 1.66);
  cover.add(turning);

  const soft = glowMap([[0, 1], [0.3, 0.55], [0.65, 0.14], [1, 0]]);
  const light = (map: THREE.Texture, colour: number, w: number, h = w) => {
    const material = new THREE.MeshBasicMaterial({ map, color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0 });
    return { material, mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), material) };
  };
  // On the ground, round the lid and down in the shaft
  const pool = light(soft, 0x8a3dff, 15);
  pool.mesh.rotation.x = -Math.PI / 2;
  pool.mesh.position.y = 0.24;
  const seam = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.035, 8, 60).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xb06bff, fog: false }));
  seam.position.y = RIM + 0.07;
  const [uOpen, uT, uDim] = [{ value: 0.3 }, { value: 0 }, { value: 0 }];
  const deep = new THREE.Mesh(new THREE.CircleGeometry(HOLE + 0.01, 44).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { uOpen, uT, uDim }, vertexShader: shaftVertex, fragmentShader: shaftFragment }));
  deep.position.y = RIM - 0.02;
  deep.visible = false;

  // Two dampers hold the lid. Each is a tube on the ring and a rod that slides out of it.
  const bright = new THREE.MeshStandardMaterial({ color: 0xb9c0cc, roughness: 0.25, metalness: 0.7 });
  const dull = new THREE.MeshStandardMaterial({ color: 0x3a4050, roughness: 0.5, metalness: 0.5 });
  const pin = (r: number, material: THREE.Material) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12).translate(0, 0.5, 0), material);
  const dampers = [-1, 1].map((side) => {
    const [tube, rod] = [pin(0.075, dull), pin(0.04, bright)];
    group.add(tube, rod);
    return { side, tube, rod };
  });
  const [foot, tip, way] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const stretch = () => dampers.forEach(({ side, tube, rod }) => {
    foot.set(side * 1.42, RIM + 0.02, -0.62);
    tip.set(side * 1.3, -0.1, 1.25).applyEuler(cover.rotation).add(cover.position);
    way.copy(tip).sub(foot);
    const long = way.length();
    for (const part of [tube, rod]) {
      part.position.copy(foot);
      part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.clone().normalize());
      part.visible = cover.rotation.x < -0.05;
    }
    tube.scale.y = Math.min(0.95, long * 0.62);
    rod.scale.y = long;
  });
  stretch();

  const eye = made(scope);
  eye.position.set(2.35, 1.92, -1.55);
  const says = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.44), new THREE.MeshStandardMaterial({ map: board(['Nothing to', 'see here']), roughness: 0.8 }));
  says.rotation.y = THREE.MathUtils.degToRad(24);
  says.position.set(-1.75, 0.85, 2.55);
  says.translateZ(0.062);
  // The caged lamps shine warm on the ring, and so does the lamp over the keypad on the ground
  const warm = [80, 135, 225, 280].map((a) => {
    const l = light(soft, 0xffb35c, 2.3);
    l.mesh.rotation.x = -Math.PI / 2;
    l.mesh.position.set(Math.sin(THREE.MathUtils.degToRad(a)) * 1.86, RIM + 0.1, Math.cos(THREE.MathUtils.degToRad(a)) * 1.86);
    return l;
  });
  const [spill, front] = [light(soft, 0x4fd9ff, 4.2), light(soft, 0xffc27a, 6.5, 4.6)];
  spill.mesh.rotation.x = front.mesh.rotation.x = -Math.PI / 2;
  spill.mesh.position.set(2.5, 0.27, 2.2);
  front.mesh.position.set(-0.3, 0.26, 3.4);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0x9a4dff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0 }));
  halo.scale.setScalar(9);
  halo.position.y = 1.4;

  // The keypad's own light. The page draws the keys large, these are the ones on the post.
  const keys = document.createElement('canvas');
  [keys.width, keys.height] = [96, 128];
  const map = new THREE.CanvasTexture(keys);
  map.colorSpace = THREE.SRGBColorSpace;
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshBasicMaterial({ map, fog: false }));
  pad.position.set(2.55, 1.735, 1.25);
  pad.rotation.set(-0.24, THREE.MathUtils.degToRad(-14), 0, 'YXZ');
  pad.translateZ(0.19);
  const padLight = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.35 }));
  padLight.scale.setScalar(2.1);
  padLight.position.copy(pad.position);
  const lamp = (state: LockState) => {
    const draw = keys.getContext('2d')!;
    const colour = { wait: '#4fd9ff', wrong: '#ff4b3e', right: '#54f09a' }[state];
    draw.fillStyle = '#0b0e15';
    draw.fillRect(0, 0, 96, 128);
    draw.fillStyle = colour;
    draw.fillRect(10, 8, 76, 18);
    for (let i = 0; i < 12; i++) draw.fillRect(12 + (i % 3) * 26, 36 + Math.floor(i / 3) * 22, 20, 15);
    map.needsUpdate = true;
    padLight.material.color.set(colour);
  };
  lamp('wait');

  group.add(...[...warm, spill, front].map((l) => l.mesh), eye, says, cover, pool.mesh, seam, deep, halo, pad, padLight);
  let open = 0;
  return {
    group,
    lamp,
    /** `turn` spins the wheel and `lift` opens the lid, each from 0 to 1. */
    open(turn: number, lift: number) {
      open = lift;
      turning.rotation.y = -turn * Math.PI * 3;
      cover.rotation.x = -lift * 1.95;
      seam.visible = lift < 0.02;
      deep.visible = lift > 0.01;
      uOpen.value = 0.35 + 0.75 * lift;
      stretch();
    },
    /** The light at the bottom goes out as someone falls towards it, from 0 to 1. */
    dim: (share: number) => void (uDim.value = share),
    /** It breathes slowly. `glow` is how dark it is outside, and `near` how close someone is. */
    move(seconds: number, glow: number, near: number) {
      uT.value = seconds;
      eye.rotation.y = Math.sin(seconds * 0.35) * 1.3 + Math.sin(seconds * 0.13) * 0.8;
      const breath = 0.5 + 0.5 * Math.sin((seconds * Math.PI * 2) / 5.2);
      const power = Math.max(glow, open);
      warm.forEach((l) => (l.material.opacity = 0.55 * glow));
      [spill.material.opacity, front.material.opacity] = [0.3 * glow, 0.26 * glow];
      pool.material.opacity = power * (0.16 + 0.24 * breath + open * 0.25);
      halo.material.opacity = power * (0.1 + 0.3 * breath) * (1 - near * 0.75) + open * 0.2;
      (seam.material as THREE.MeshBasicMaterial).color.setHex(0xb06bff).multiplyScalar(0.45 + 0.75 * breath);
    },
  };
}
export type Hatch = ReturnType<typeof buildHatch>;
