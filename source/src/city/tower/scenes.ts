import * as THREE from 'three';
import type { SceneId } from '../../tower';
import { Massing, type Shade } from '../massing';
import type { Finish } from '../surfaces';

/**
 * The small scenes inside the clock, like the figures of an old town clock. Each stands on half of a round table:
 * x from -0.8 to 0.8, z from 0.05 at the back to 0.95 in front, and up to 1.1 high, and is shown a little larger. They have their own stage light,
 * so they look the same at any hour and add no lamps to the city.
 */
export interface Scene {
  group: THREE.Group;
  /** Moves what moves, with the time in seconds. */
  move?(s: number): void;
}

const finish: Finish = { bevel: 0.016, colours: {} };

/* ---------- the light on the stage ---------- */

export const stage = { floor: { value: 0 }, middle: { value: new THREE.Vector3() } };

const paint = new THREE.ShaderMaterial({
  vertexColors: true,
  side: THREE.DoubleSide,
  vertexShader: /* glsl */ `
    varying vec3 vShade; varying vec3 vFace; varying vec3 vEye;
    void main() {
      vShade = color;
      vFace = normalMatrix * normal;
      vec4 at = modelViewMatrix * vec4(position, 1.0);
      vEye = -at.xyz;
      gl_Position = projectionMatrix * at;
    }`,
  fragmentShader: /* glsl */ `
    varying vec3 vShade; varying vec3 vFace; varying vec3 vEye;
    void main() {
      vec3 n = normalize(vFace) * (gl_FrontFacing ? 1.0 : -1.0);
      vec3 e = normalize(vEye);
      vec3 l = normalize(vec3(-0.5, 0.8, 0.62));
      float key = max(dot(n, l) * 0.85 + 0.15, 0.0);
      vec3 sky = mix(vec3(0.24, 0.27, 0.42), vec3(0.72, 0.72, 0.78), n.y * 0.5 + 0.5);
      vec3 c = vShade * (sky * 0.8 + key * vec3(1.75, 1.5, 1.18));
      c += vec3(1.0, 0.86, 0.66) * (pow(max(dot(n, normalize(l + e)), 0.0), 46.0) * 0.22 + pow(1.0 - max(dot(n, e), 0.0), 3.0) * 0.07);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

/** Shapes laid flat on the table, away from the light. The stencil keeps overlapping ones from getting darker. */
const shadow = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  stencilWrite: true,
  stencilRef: 7,
  stencilFunc: THREE.NotEqualStencilFunc,
  stencilZPass: THREE.ReplaceStencilOp,
  uniforms: { floor: stage.floor, middle: stage.middle },
  vertexShader: /* glsl */ `
    uniform float floor; varying vec3 vAt;
    void main() {
      vec4 at = modelMatrix * vec4(position, 1.0);
      float high = max(at.y - floor, 0.0);
      at.xyz += vec3(0.42, 0.0, -0.4) * high;
      at.y = floor + 0.004;
      vAt = at.xyz;
      gl_Position = projectionMatrix * viewMatrix * at;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 middle; varying vec3 vAt;
    void main() {
      if (distance(vAt.xz, middle.xz) > 1.2) discard;
      gl_FragColor = vec4(0.02, 0.02, 0.06, 0.34);
    }`,
});

const shining = (colour: number, power = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(power), fog: false });
const lamp = shining(0xffc46a, 1.5);

/** Builds a part. Everything that stands or moves on the stage throws a shadow on it. */
function part(draw: (m: Massing) => void, throws = true) {
  const m = new Massing(finish);
  draw(m);
  const group = m.build(paint, lamp);
  for (const mesh of [...group.children] as THREE.Mesh[]) {
    mesh.castShadow = mesh.receiveShadow = false;
    if (throws) mesh.add(new THREE.Mesh(mesh.geometry, shadow));
  }
  return group;
}

/** The painted sheet behind a scene, from the horizon up, and the ground in front of it. */
function set(horizon: string, high: string, ground: Shade, more?: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement('canvas');
  const [w, h] = [512, 384];
  [canvas.width, canvas.height] = [w, h];
  const c = canvas.getContext('2d')!;
  const sky = c.createLinearGradient(0, h, 0, 0);
  sky.addColorStop(0.05, horizon);
  sky.addColorStop(0.85, high);
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  more?.(c, w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 1.62), new THREE.MeshBasicMaterial({ map, fog: false }));
  sheet.position.set(0, 0.79, 0.02);
  const floor = part((m) => m.mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.05, 48, 1, false, -Math.PI / 2, Math.PI), 0, -0.025, 0.02, ground), false);
  group.add(sheet, floor);
  return group;
}

const hills = (colours: string[], base: number, tall: number) => (c: CanvasRenderingContext2D, w: number, h: number) =>
  colours.forEach((colour, i) => {
    c.fillStyle = colour;
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) c.lineTo(x, h - base + i * 26 - Math.abs(Math.sin(x / (92 - i * 14) + i * 1.9)) * tall * (1 - i * 0.2) - Math.sin(x / 37 + i) * 6);
    c.lineTo(w, h);
    c.fill();
  });
const starry = (many: number) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.fillStyle = '#fff4d8';
  for (let i = 0; i < many; i++) {
    c.globalAlpha = 0.35 + ((i * 37) % 60) / 100;
    c.beginPath();
    c.arc((i * 151.7) % w, ((i * 83.3) % (h * 0.72)), 1 + ((i * 7) % 3) * 0.7, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
};

/** Something that hangs from the top of the stage on a thread, and sways. */
function hanging(x: number, y: number, z: number, thing: THREE.Object3D) {
  const pivot = new THREE.Group();
  pivot.position.set(x, 1.55, z);
  thing.position.y = y - 1.55;
  pivot.add(part((m) => m.rod([0, 0, 0], [0, y - 1.55, 0], 0.003, '#d9c79a', 0.003, 5), false), thing);
  return pivot;
}
const sway = (thing: THREE.Object3D, s: number, much = 0.04, pace = 1.1) => (thing.rotation.z = Math.sin(s * pace + thing.position.x * 5) * much);
const cloud = (size: number, shade = '#f3f1ea') => part((m) => m.scaled(size, (k) => k.globe(0.17, 0, 0, 0, shade).globe(0.13, 0.19, -0.03, 0.02, shade).globe(0.12, -0.19, -0.04, 0, shade).globe(0.1, 0.07, 0.09, -0.04, shade)), false);
const palm = (m: Massing, x: number, z: number, high: number) => {
  m.tube([[x, 0, z], [x + 0.03, high * 0.5, z], [x + 0.09, high, z]], 0.018, '#8a6646');
  for (let i = 0; i < 9; i++) m.at(x + 0.09, high, z, i * 40 + 11, (k) => k.tube([[0, 0, 0], [0, 0.05, 0.1], [0, 0.015, 0.19], [0, -0.07, 0.26]], 0.014, i % 2 ? '#4f8a45' : '#69a050', 8));
};
const tree = (m: Massing, x: number, z: number, size: number, shade = '#5f9550') => m.cylinder(0.012 * size, 0.018 * size, 0.14 * size, x, 0, z, '#7a5638', 8).globe(0.11 * size, x, 0.2 * size, z, shade).globe(0.08 * size, x + 0.06 * size, 0.27 * size, z + 0.02, shade);

/* ---------- the scenes ---------- */

const SCENES: Record<SceneId, () => Scene> = {
  night() {
    const group = set('#34487a', '#101a3d', '#3d5a4c', starry(70));
    group.add(part((m) => {
      m.box(0.62, 0.34, 0.4, -0.12, 0, 0.42, '#f1e2c4').box(0.66, 0.03, 0.44, -0.12, 0, 0.42, '#b9a27c');
      m.roof(0.78, 0.24, 0.56, -0.12, 0.34, 0.42, '#b4533a');
      m.box(0.08, 0.2, 0.08, 0.06, 0.46, 0.34, '#a08a70');
      m.box(0.12, 0.22, 0.03, -0.12, 0, 0.625, '#6b4329').window(0.13, 0.13, -0.31, 0.12, 0.62).window(0.13, 0.13, 0.08, 0.12, 0.62);
      for (const x of [-0.31, 0.08]) m.box(0.16, 0.02, 0.05, x, 0.1, 0.63, '#fff3d6').box(0.012, 0.13, 0.02, x, 0.12, 0.685, '#fff3d6').box(0.13, 0.012, 0.02, x, 0.18, 0.685, '#fff3d6');
      palm(m, 0.46, 0.4, 0.62);
      palm(m, -0.68, 0.3, 0.46);
      for (let i = 0; i < 7; i++) m.box(0.018, 0.09, 0.018, 0.2 + i * 0.08, 0, 0.8, '#e9dcc0');
      m.box(0.52, 0.016, 0.012, 0.44, 0.055, 0.8, '#e9dcc0');
      for (let i = 0; i < 4; i++) m.cylinder(0.05, 0.05, 0.012, -0.12 + (i % 2 ? 0.02 : -0.02), 0, 0.7 + i * 0.09, '#a9a08c', 10);
    }));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 28, 20), shining(0xfff0c4, 1.1));
    const things = [hanging(0.4, 0.98, 0.18, moon)];
    for (const [x, y, z] of [[-0.55, 0.9, 0.3], [-0.2, 1.06, 0.22], [0.12, 0.88, 0.5], [0.68, 0.72, 0.42]] as const) {
      const star = new THREE.Shape();
      for (let i = 0; i < 10; i++) star[i ? 'lineTo' : 'moveTo'](Math.sin((i * Math.PI) / 5) * (i % 2 ? 0.02 : 0.05), Math.cos((i * Math.PI) / 5) * (i % 2 ? 0.02 : 0.05));
      things.push(hanging(x, y, z, new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: false }), shining(0xffd982, 1.2))));
    }
    group.add(...things);
    return { group, move: (s) => things.forEach((t) => sway(t, s, 0.05)) };
  },

  school() {
    const group = set('#ffe0b0', '#8fc4dc', '#c99a62', (c, w, h) => {
      // A blackboard on the wall
      c.fillStyle = '#e9d9b8';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#7b5433';
      c.fillRect(96, 66, 320, 176);
      c.fillStyle = '#2e4b41';
      c.fillRect(106, 76, 300, 156);
      c.strokeStyle = c.fillStyle = '#e8efe6';
      c.lineWidth = 5;
      c.lineCap = 'round';
      c.font = '600 58px "Hanken Grotesk Variable", sans-serif';
      c.fillText('1 2 3', 132, 146);
      c.beginPath();
      c.moveTo(290, 196); c.lineTo(290, 150); c.lineTo(325, 118); c.lineTo(360, 150); c.lineTo(360, 196); c.closePath();
      c.moveTo(316, 196); c.lineTo(316, 168); c.lineTo(334, 168); c.lineTo(334, 196);
      c.moveTo(136, 192); c.lineTo(248, 192);
      c.stroke();
    });
    group.add(part((m) => {
      // Desk and chair
      m.box(0.78, 0.035, 0.36, -0.12, 0.4, 0.5, '#b87a43');
      for (const [x, z] of [[-0.47, 0.35], [0.23, 0.35], [-0.47, 0.65], [0.23, 0.65]] as const) m.box(0.035, 0.4, 0.035, x, 0, z, '#7b4e2c');
      m.box(0.7, 0.09, 0.02, -0.12, 0.31, 0.35, '#9c6536');
      // Books, a pencil and an apple
      m.at(-0.32, 0.435, 0.5, 14, (k) => k.box(0.22, 0.03, 0.16, 0, 0, 0, '#c2412f').box(0.2, 0.026, 0.15, 0.01, 0.03, 0, '#2f6f9c').box(0.18, 0.024, 0.14, -0.01, 0.056, 0, '#e2b03f'));
      m.rod([-0.08, 0.447, 0.6], [0.1, 0.447, 0.56], 0.01, '#efb832', 0.01, 6).globe(0.045, 0.08, 0.475, 0.47, '#c93a2c').rod([0.08, 0.51, 0.47], [0.09, 0.54, 0.47], 0.005, '#5a3c22');
      // The bag leans on the desk
      m.at(0.48, 0, 0.62, -14, (k) => {
        k.soft(0.34, 0.4, 0.17, 0, 0, 0, '#2c5f94', 0.4).soft(0.26, 0.17, 0.08, 0, 0.04, 0.1, '#3a78b4', 0.4).soft(0.33, 0.14, 0.19, 0, 0.27, 0.01, '#244f7d', 0.4);
        k.tube([[-0.05, 0.4, 0], [-0.04, 0.46, 0], [0.04, 0.46, 0], [0.05, 0.4, 0]], 0.011, '#1c3d62').box(0.035, 0.1, 0.012, -0.07, 0.19, 0.115, '#e6b84c').box(0.035, 0.1, 0.012, 0.07, 0.19, 0.115, '#e6b84c');
      });
      m.turned([[0, 0], [0.04, 0], [0.042, 0.15], [0.02, 0.18], [0.024, 0.18], [0.024, 0.21], [0, 0.21]], 0.22, 0, 0.82, '#ef8a3a', 16);
      for (const x of [-0.45, -0.31]) m.soft(0.09, 0.07, 0.2, x, 0, 0.84, '#f7f4ec', 0.45).box(0.092, 0.014, 0.2, x, 0, 0.84, '#c9c4b6');
    }));
    const bell = part((m) => m.turned([[0.012, 0.13], [0.04, 0.12], [0.055, 0.05], [0.085, 0], [0.08, 0]], 0, -0.13, 0, '#e0ab45', 20).ball(0.016, 0, -0.14, 0, '#8a5a22'), false);
    const hung = hanging(0.62, 1.02, 0.35, bell);
    group.add(hung);
    return { group, move: (s) => (hung.rotation.z = Math.sin(s * 5) * 0.14 * Math.max(0, Math.sin(s * 0.7))) };
  },

  bike() {
    const group = set('#ffd3a0', '#7fb8d2', '#8db25f', hills(['#9cc0a2', '#7faf7a'], 74, 60));
    group.add(part((m) => {
      m.box(1.9, 0.008, 0.34, 0, 0, 0.6, '#c9a374');
      tree(m, -0.72, 0.26, 1.7);
      tree(m, 0.7, 0.22, 1.3, '#75a552');
      for (let i = 0; i < 8; i++) m.box(0.022, 0.15, 0.022, -0.86 + i * 0.245, 0, 0.36, '#f0e6cf');
      for (const y of [0.05, 0.1]) m.box(1.74, 0.018, 0.012, 0, y, 0.36, '#f0e6cf');
    }));
    const RED = '#cf3b2e';
    const bike = part((m) => {
      const [seat, crank, head, back, front] = [[-0.1, 0.46, 0], [-0.04, 0.17, 0], [0.2, 0.44, 0], [-0.29, 0.17, 0], [0.29, 0.17, 0]] as const;
      for (const [a, b] of [[seat, crank], [crank, head], [seat, back], [crank, back], [[-0.09, 0.42, 0], [0.19, 0.41, 0]]] as const) m.rod(a, b, 0.014, RED);
      m.rod(head, front, 0.013, '#dfe3e6').rod(head, [0.18, 0.52, 0], 0.012, '#dfe3e6').tube([[0.12, 0.53, -0.13], [0.18, 0.54, -0.07], [0.19, 0.53, 0], [0.18, 0.54, 0.07], [0.12, 0.53, 0.13]], 0.011, '#dfe3e6');
      for (const z of [-0.13, 0.13]) m.rod([0.13, 0.53, z], [0.07, 0.53, z], 0.016, '#2b2f36');
      m.soft(0.17, 0.045, 0.09, -0.12, 0.46, 0, '#2b2f36').box(0.16, 0.1, 0.17, 0.33, 0.4, 0, '#b88a52').ball(0.022, 0.2, 0.555, 0.05, '#e9bf57');
      m.tube([[-0.47, 0.2, 0], [-0.41, 0.33, 0], [-0.29, 0.37, 0], [-0.17, 0.32, 0]], 0.012, RED);
    });
    bike.position.set(0, 0.015, 0.6);
    const wheel = () => part((m) => {
      m.mesh(new THREE.TorusGeometry(0.155, 0.015, 8, 36), 0, 0, 0, '#2b2f36').mesh(new THREE.TorusGeometry(0.137, 0.006, 6, 30), 0, 0, 0, '#dfe3e6').rod([0, 0, -0.03], [0, 0, 0.03], 0.016, '#dfe3e6');
      for (let i = 0; i < 10; i++) m.rod([0, 0, 0], [Math.cos((i * Math.PI) / 5) * 0.138, Math.sin((i * Math.PI) / 5) * 0.138, 0], 0.003, '#dfe3e6', 0.003, 4);
    });
    const pedals = part((m) => m.mesh(new THREE.TorusGeometry(0.045, 0.009, 6, 20), 0, 0, 0.02, '#dfe3e6').rod([0, 0, 0.03], [0, 0.085, 0.03], 0.008, '#dfe3e6').rod([0, 0, -0.03], [0, -0.085, -0.03], 0.008, '#dfe3e6').box(0.05, 0.014, 0.05, 0, 0.08, 0.06, '#2b2f36').box(0.05, 0.014, 0.05, 0, -0.092, -0.06, '#2b2f36'));
    const wheels = [wheel(), wheel()];
    wheels[0]!.position.set(-0.29, 0.17, 0);
    wheels[1]!.position.set(0.29, 0.17, 0);
    pedals.position.set(-0.04, 0.17, 0);
    bike.add(...wheels, pedals);
    group.add(bike);
    const clouds = [hanging(-0.4, 1, 0.16, cloud(0.8)), hanging(0.42, 0.9, 0.2, cloud(0.65))];
    group.add(...clouds);
    return {
      group,
      move(s) {
        wheels.forEach((w) => (w.rotation.z = -s * 3.4));
        pedals.rotation.z = -s * 1.7;
        bike.position.x = Math.sin(s * 0.5) * 0.05;
        bike.position.y = 0.015 + Math.abs(Math.sin(s * 3.4)) * 0.006;
        clouds.forEach((c) => sway(c, s, 0.05, 0.7));
      },
    };
  },

  computer() {
    const group = set('#7a5a80', '#352c4d', '#8b5c3b', (c, w, h) => {
      c.fillStyle = '#5b4a6d';
      c.fillRect(0, 0, w, h);
      // An evening window
      c.fillStyle = '#e8d6b8';
      c.fillRect(300, 50, 140, 150);
      const sky = c.createLinearGradient(0, 60, 0, 190);
      sky.addColorStop(0, '#1f2f5c');
      sky.addColorStop(1, '#d98a6a');
      c.fillStyle = sky;
      c.fillRect(310, 60, 120, 130);
      c.fillStyle = '#e8d6b8';
      c.fillRect(366, 60, 7, 130);
      c.fillRect(310, 121, 120, 7);
    });
    group.add(part((m) => {
      m.box(1.24, 0.04, 0.5, 0, 0.32, 0.5, '#a9683a').box(0.32, 0.32, 0.42, -0.42, 0, 0.48, '#8d5530').box(0.04, 0.32, 0.42, 0.56, 0, 0.48, '#8d5530');
      for (const y of [0.04, 0.17]) m.box(0.27, 0.11, 0.02, -0.42, y, 0.7, '#b8764a').ball(0.013, -0.42, y + 0.055, 0.715, '#e6c274');
      const CASE = '#23272e';
      m.box(0.2, 0.014, 0.14, -0.04, 0.36, 0.44, CASE).box(0.04, 0.12, 0.03, -0.04, 0.37, 0.41, CASE).box(0.56, 0.35, 0.025, -0.04, 0.44, 0.45, CASE);
      m.box(0.19, 0.42, 0.36, 0.42, 0.36, 0.44, CASE).box(0.165, 0.38, 0.01, 0.42, 0.38, 0.62, '#11141a');
      m.box(0.4, 0.018, 0.13, -0.06, 0.36, 0.66, CASE);
      for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) m.box(0.025, 0.012, 0.022, -0.232 + i * 0.0313, 0.376, 0.617 + r * 0.029, i === 1 && r < 3 && r ? '#d23f31' : '#4a515c');
      m.box(0.13, 0.004, 0.16, 0.23, 0.36, 0.66, '#3a3f49').soft(0.045, 0.028, 0.075, 0.23, 0.364, 0.66, '#14171c', 0.45);
      m.turned([[0.035, 0], [0.04, 0.07], [0.036, 0.07], [0.03, 0.01]], -0.42, 0.36, 0.64, '#c4452f', 16);
      m.cylinder(0.05, 0.06, 0.02, -0.56, 0.36, 0.36, '#2b2f36').rod([-0.56, 0.37, 0.36], [-0.5, 0.62, 0.36], 0.009, '#2b2f36').cylinder(0.03, 0.08, 0.08, -0.47, 0.59, 0.38, '#d9a441', 18);
    }));
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [200, 120];
    const c = canvas.getContext('2d')!;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.318), new THREE.MeshBasicMaterial({ map, fog: false }));
    screen.position.set(-0.04, 0.617, 0.464);
    group.add(screen);
    // Two fans turn behind the glass of the case
    const fans = [0.48, 0.66].map((y) => {
      const fan = new THREE.Group();
      fan.position.set(0.42, y, 0.628);
      fan.add(new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.007, 8, 32), shining(0x46c8ff, 1.3)));
      for (let i = 0; i < 7; i++) {
        const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.05).translate(0.008, 0.032, 0), shining(0x2a7fb8));
        blade.rotation.z = (i * Math.PI * 2) / 7;
        fan.add(blade);
      }
      group.add(fan);
      return fan;
    });
    let shown = -1;
    const draw = (step: number) => {
      if (step === shown) return;
      shown = step;
      const typed = Math.min(5, Math.floor((step % 26) / 2));
      c.fillStyle = '#0d2f52';
      c.fillRect(0, 0, 200, 120);
      c.fillStyle = '#9fe8ff';
      c.font = '700 26px monospace';
      c.fillText('hello'.slice(0, typed), 16, 42);
      if (step % 2) c.fillRect(18 + typed * 15.6, 22, 12, 24);
      map.needsUpdate = true;
    };
    draw(13);
    return {
      group,
      move(s) {
        draw(Math.floor(s * 2.6));
        fans.forEach((f) => (f.rotation.z = -s * 5));
      },
    };
  },

  carrier() {
    const group = set('#cfe6ea', '#6ba9cc', '#2d7a94', (c, w, h) => {
      c.fillStyle = '#4c93ad';
      c.fillRect(0, h - 70, w, 70);
    });
    const wave = (z: number, high: number, shade: string) => part((m) => {
      const line: [number, number][] = [[-1.05, 0]];
      for (let i = 0; i <= 64; i++) line.push([-1.05 + (i / 64) * 2.1, high + Math.sin((i / 64) * Math.PI * 14) * 0.018]);
      line.push([1.05, 0]);
      m.mesh(new THREE.ExtrudeGeometry(new THREE.Shape(line.map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.05, bevelEnabled: false }), 0, 0, z, shade);
    }, false);
    const waves = [wave(0.22, 0.13, '#3f93ad'), wave(0.7, 0.1, '#3b8ba8'), wave(0.8, 0.055, '#5bb0c4')];
    waves.forEach((w, i) => w.scale.set([0.96, 0.7, 0.52][i]!, 1, 1));
    const GREY = '#9aa6ae';
    const ship = part((m) => {
      const ring = (y: number, w: number, from: number, to: number) => [[from, y, 0], [from + 0.05, y, w], [to - 0.24, y, w], [to, y, 0], [to - 0.24, y, -w], [from + 0.05, y, -w]] as const;
      m.loft([ring(0, 0.07, -0.56, 0.5), ring(0.1, 0.1, -0.6, 0.6), ring(0.16, 0.11, -0.62, 0.66)], GREY);
      m.box(1.24, 0.025, 0.3, -0.02, 0.16, 0, '#5d6870').at(0.02, 0.187, 0.02, 7, (k) => k.box(0.95, 0.004, 0.012, 0, 0, 0, '#f4efe0'));
      for (let i = 0; i < 9; i++) m.box(0.06, 0.004, 0.01, -0.52 + i * 0.12, 0.186, -0.06, '#f4efe0');
      // The island, with its mast and radar
      m.box(0.22, 0.09, 0.07, 0.1, 0.185, -0.1, GREY).box(0.14, 0.07, 0.065, 0.12, 0.275, -0.1, '#b2bcc2').box(0.145, 0.022, 0.07, 0.12, 0.3, -0.1, '#27333c').rod([0.08, 0.34, -0.1], [0.08, 0.5, -0.1], 0.007, '#6f7b84').rod([0.05, 0.43, -0.1], [0.11, 0.43, -0.1], 0.005, '#6f7b84').box(0.06, 0.05, 0.012, 0.17, 0.35, -0.1, '#6f7b84');
      const jet = (x: number, z: number, turn: number) => m.at(x, 0.198, z, turn, (k) => k.rod([-0.055, 0.012, 0], [0.065, 0.012, 0], 0.012, '#dfe5e8', 0.003, 8).box(0.045, 0.005, 0.12, -0.015, 0.008, 0, '#c6ced3').box(0.02, 0.005, 0.06, -0.05, 0.01, 0, '#c6ced3').box(0.02, 0.032, 0.004, -0.045, 0.014, 0, '#c6ced3'));
      jet(-0.44, 0.02, 12);
      jet(-0.24, -0.08, 30);
      jet(-0.1, -0.09, 30);
      m.rod([-0.6, 0.18, 0], [-0.6, 0.3, 0], 0.005, '#6f7b84').box(0.08, 0.05, 0.004, -0.555, 0.25, 0, '#c93a2c');
    });
    ship.position.set(0, 0.07, 0.48);
    ship.rotation.y = 0.14;
    ship.scale.setScalar(1.12);
    const flying = part((m) => m.rod([-0.07, 0, 0], [0.08, 0, 0], 0.015, '#eef2f4', 0.003, 8).box(0.055, 0.006, 0.16, -0.015, 0, 0, '#d2dadf').box(0.025, 0.006, 0.08, -0.06, 0, 0, '#d2dadf').box(0.025, 0.04, 0.005, -0.055, 0.005, 0, '#c93a2c'), false);
    const plane = hanging(0.35, 0.82, 0.5, flying);
    const clouds = [hanging(-0.5, 0.98, 0.16, cloud(0.75)), hanging(0.55, 1.06, 0.16, cloud(0.55))];
    group.add(...waves, ship, plane, ...clouds);
    return {
      group,
      move(s) {
        ship.rotation.z = Math.sin(s * 0.9) * 0.03;
        ship.position.y = 0.07 + Math.sin(s * 1.2) * 0.012;
        waves.forEach((w, i) => (w.position.x = Math.sin(s * 0.8 + i * 2) * 0.05));
        plane.position.x = 0.1 + Math.sin(s * 0.45) * 0.34;
        flying.rotation.set(Math.cos(s * 0.45) * 0.2, Math.cos(s * 0.45) >= 0 ? 0 : Math.PI, 0.12);
        clouds.forEach((c) => sway(c, s, 0.04, 0.6));
      },
    };
  },

  court() {
    const group = set('#ffbf83', '#5f7fae', '#b8623d', (c, w, h) => {
      hills(['#7c7f9a', '#5d7a6b'], 60, 40)(c, w, h);
      c.fillStyle = '#ffe3a6';
      c.beginPath();
      c.arc(140, 236, 34, 0, 7);
      c.fill();
    });
    group.add(part((m) => {
      m.mesh(new THREE.TorusGeometry(0.42, 0.01, 4, 40, Math.PI).rotateX(-Math.PI / 2).scale(1, 0.4, 1), 0.3, 0.002, 0.92, '#f6ead2').box(1.5, 0.006, 0.02, 0, 0, 0.3, '#f6ead2');
      m.box(0.2, 0.05, 0.2, 0.44, 0, 0.36, '#4a5560').rod([0.44, 0.04, 0.36], [0.44, 0.7, 0.36], 0.022, '#4a5560').rod([0.44, 0.68, 0.36], [0.2, 0.74, 0.46], 0.016, '#4a5560').rod([0.44, 0.54, 0.36], [0.2, 0.64, 0.46], 0.012, '#4a5560');
      m.at(0.17, -0.12, 0.48, -28, (k) => {
        k.box(0.48, 0.34, 0.02, 0, 0.7, 0, '#f7f4ec').box(0.18, 0.012, 0.006, 0, 0.9, 0.012, '#c93a2c').box(0.18, 0.012, 0.006, 0, 0.78, 0.012, '#c93a2c').box(0.012, 0.13, 0.006, -0.085, 0.78, 0.012, '#c93a2c').box(0.012, 0.13, 0.006, 0.085, 0.78, 0.012, '#c93a2c');
        k.mesh(new THREE.TorusGeometry(0.09, 0.009, 8, 28).rotateX(Math.PI / 2), 0, 0.76, 0.12, '#e2572b');
        for (let i = 0; i < 12; i++) {
          const [a, b] = [(i * Math.PI) / 6, ((i + 1) * Math.PI) / 6];
          for (const [from, to] of [[a, b], [b, a]] as const) k.rod([Math.cos(from) * 0.088, 0.755, 0.12 + Math.sin(from) * 0.088], [Math.cos(to) * 0.05, 0.62, 0.12 + Math.sin(to) * 0.05], 0.0025, '#fbf6ea', 0.0025, 4);
        }
      });
      m.box(0.42, 0.03, 0.14, -0.56, 0.13, 0.3, '#a9683a');
      for (const x of [-0.72, -0.4]) m.box(0.03, 0.13, 0.12, x, 0, 0.3, '#4a5560');
      m.soft(0.14, 0.09, 0.1, -0.64, 0.16, 0.3, '#2f6f9c').turned([[0.02, 0], [0.022, 0.08], [0.01, 0.1], [0, 0.11]], -0.47, 0.16, 0.3, '#5bb0c4', 12);
    }));
    const ball = part((m) => {
      m.globe(0.062, 0, 0, 0, '#dd7a2f');
      const line = () => new THREE.TorusGeometry(0.0622, 0.0025, 5, 36);
      m.mesh(line(), 0, 0, 0, '#3b2416').mesh(line().rotateY(Math.PI / 2), 0, 0, 0, '#3b2416').mesh(line().rotateX(Math.PI / 2), 0, 0, 0, '#3b2416');
    });
    group.add(ball);
    // Up in an arc, through the ring, and it bounces back to where it started
    const [start, ring] = [new THREE.Vector3(-0.42, 0.34, 0.8), new THREE.Vector3(0.17, 0.64, 0.48).add(new THREE.Vector3(0, 0, 0.12).applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(-28)))];
    const move = (s: number) => {
      const t = s % 4.2;
      const { position: p } = ball;
      if (t < 1.1) {
        const k = t / 1.1;
        p.lerpVectors(start, ring, k).setY(THREE.MathUtils.lerp(start.y, ring.y, k) + Math.sin(k * Math.PI) * 0.3);
      } else if (t < 1.5) p.copy(ring).setY(ring.y - (ring.y - 0.062) * ((t - 1.1) / 0.4) ** 2);
      else {
        const k = Math.min(1, (t - 1.5) / 2.1);
        const hop = (k * 3) % 1;
        p.lerpVectors(ring, start, k).setY(k === 1 ? 0.062 : 0.062 + 4 * hop * (1 - hop) * [0.3, 0.2, 0.12][Math.min(2, Math.floor(k * 3))]!);
        if (t > 3.6) p.y = THREE.MathUtils.lerp(0.062, start.y, THREE.MathUtils.smoothstep(t, 3.6, 4.1));
      }
      ball.rotation.z = -s * 4;
      ball.rotation.x = s * 1.3;
    };
    move(0.5);
    return { group, move };
  },

  train() {
    const group = set('#fbe6c0', '#82bcd0', '#5f9150', hills(['#9fc1bd', '#7daa84', '#5f9560'], 112, 96));
    group.add(part((m) => {
      // Tea bushes in rows, and a bridge of stone arches
      for (let r = 0; r < 4; r++) for (let i = 0; i < 15 - r * 2; i++) m.globe(0.045, -0.7 + r * 0.09 + i * 0.1, 0.02, 0.62 + r * 0.095, (i + r) % 3 ? '#4d8a3f' : '#5f9c4a');
      const line: [number, number][] = [[-1, 0], [-1, 0.42], [1, 0.42], [1, 0]];
      const wall = new THREE.Shape(line.map(([x, y]) => new THREE.Vector2(x, y)));
      for (let i = 0; i < 6; i++) {
        const [x, r] = [-0.8 + i * 0.32, 0.115];
        const hole = new THREE.Path();
        hole.moveTo(x - r, 0);
        hole.lineTo(x - r, 0.2);
        hole.absarc(x, 0.2, r, Math.PI, 0, true);
        hole.lineTo(x + r, 0);
        wall.holes.push(hole);
      }
      m.mesh(new THREE.ExtrudeGeometry(wall, { depth: 0.16, bevelEnabled: false }), 0, 0, 0.3, '#c9b48e');
      m.box(2, 0.022, 0.2, 0, 0.42, 0.38, '#a48f6b').box(2, 0.03, 0.02, 0, 0.44, 0.285, '#c9b48e').box(2, 0.03, 0.02, 0, 0.44, 0.475, '#c9b48e');
      tree(m, 0.72, 0.72, 1.5, '#4f8a45');
    }));
    const train = new THREE.Group();
    const car = (x: number, engine: boolean) => {
      const c = part((m) => {
        m.box(0.3, 0.13, 0.11, 0, 0.035, 0, engine ? '#b9382b' : '#2f6fa8').box(0.31, 0.03, 0.115, 0, 0.055, 0, engine ? '#e8b84a' : '#dfe6ea').soft(0.31, 0.04, 0.115, 0, 0.155, 0, engine ? '#8f2a21' : '#dfe6ea', 0.4);
        for (let i = 0; i < 4; i++) m.window(0.045, 0.045, -0.105 + i * 0.07, 0.1, 0.0);
        for (let i = 0; i < 4; i++) m.window(0.045, 0.045, -0.105 + i * 0.07, 0.1, 0.004);
        for (const wx of [-0.1, 0.1]) m.mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.12, 14).rotateX(Math.PI / 2), wx, 0.024, 0, '#2b2f36');
      });
      c.position.x = x;
      train.add(c);
    };
    [0, -0.33, -0.66].forEach((x, i) => car(x, !i));
    train.position.set(0, 0.45, 0.38);
    const clouds = [hanging(-0.45, 1.1, 0.14, cloud(0.8)), hanging(0.38, 1, 0.14, cloud(0.6))];
    group.add(train, ...clouds);
    const cars = [...train.children];
    const move = (s: number) => {
      const front = -1 + ((s * 0.24) % 3.1);
      // Each carriage comes out from behind the edge of the stage, and goes behind the other one
      cars.forEach((c, i) => {
        const x = front - i * 0.33;
        c.position.x = x;
        c.position.y = Math.sin(s * 9 + i) * 0.002;
        c.visible = Math.abs(x) < 0.84;
      });
      clouds.forEach((c) => sway(c, s, 0.05, 0.6));
    };
    move(5);
    return { group, move };
  },

  coffee() {
    const group = set('#f0b98a', '#6d5a7e', '#a5714a', (c, w, h) => {
      c.fillStyle = '#6a4a43';
      c.fillRect(0, 0, w, h);
      // The front of a café, with lit windows and a striped awning
      c.fillStyle = '#ffd68f';
      c.fillRect(70, 130, 150, 130);
      c.fillRect(292, 130, 150, 130);
      c.fillStyle = '#4c332f';
      for (const x of [142, 364]) c.fillRect(x, 130, 7, 130);
      for (let i = 0; i < 16; i++) {
        c.fillStyle = i % 2 ? '#f6ecd8' : '#c04a35';
        c.fillRect(i * 32, 78, 32, 40);
        c.beginPath();
        c.arc(i * 32 + 16, 118, 16, 0, Math.PI);
        c.fill();
      }
    });
    group.add(part((m) => {
      m.cylinder(0.27, 0.27, 0.025, 0, 0.4, 0.55, '#c98a52', 36).cylinder(0.022, 0.022, 0.4, 0, 0, 0.55, '#2b2f36', 12).cylinder(0.13, 0.15, 0.02, 0, 0, 0.55, '#2b2f36', 24);
      const chair = (x: number, z: number, turn: number, shade: string) => m.at(x, 0, z, turn, (k) => {
        k.soft(0.22, 0.035, 0.21, 0, 0.24, 0, shade, 0.4);
        for (const [a, b] of [[-0.09, -0.085], [0.09, -0.085], [-0.09, 0.085], [0.09, 0.085]] as const) k.rod([a, 0, b], [a * 0.9, 0.25, b * 0.9], 0.01, '#6b4329');
        for (const a of [-0.09, 0, 0.09]) k.rod([a, 0.26, -0.09], [a, 0.48, -0.12], 0.009, '#6b4329');
        k.soft(0.23, 0.05, 0.025, 0, 0.47, -0.12, '#6b4329', 0.4);
      });
      chair(-0.45, 0.5, 78, '#2f7f7c');
      chair(0.45, 0.5, -78, '#d9a441');
      chair(0, 0.2, 0, '#c04a35');
      for (const [x, z, shade] of [[-0.13, 0.6, '#f7f1e2'], [0.13, 0.6, '#f7f1e2'], [0, 0.44, '#f7f1e2']] as const) m.cylinder(0.055, 0.045, 0.008, x, 0.425, z, shade, 22).turned([[0.022, 0], [0.038, 0.02], [0.042, 0.055], [0.037, 0.055], [0.03, 0.02]], x, 0.432, z, shade, 20).cylinder(0.036, 0.036, 0.002, x, 0.474, z, '#4a2c1a', 20).tube([[x + 0.04, 0.475, z], [x + 0.065, 0.465, z], [x + 0.036, 0.445, z]], 0.005, shade);
      m.cylinder(0.05, 0.05, 0.01, 0.02, 0.425, 0.7, '#e9dcc0', 18).globe(0.028, 0.02, 0.45, 0.7, '#d59a56');
      m.turned([[0.06, 0], [0.085, 0.12], [0.075, 0.12]], -0.7, 0, 0.3, '#b5623d', 16);
      for (let i = 0; i < 7; i++) m.at(-0.7, 0.11, 0.3, i * 51, (k) => k.tube([[0, 0, 0], [0, 0.13, 0.04], [0, 0.2, 0.12]], 0.013, i % 2 ? '#4f8a45' : '#69a050', 8));
    }));
    // Steam, and a string of bulbs over the table
    const mist = new THREE.MeshBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: 0.2, depthWrite: false, fog: false });
    const puffs = Array.from({ length: 9 }, (_, i) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 8), mist);
      p.userData.from = [[-0.13, 0.6], [0.13, 0.6], [0, 0.44]][i % 3];
      p.userData.late = i / 9;
      return p;
    });
    const bulb = shining(0xffce7a, 1.6);
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), bulb);
      b.position.set(-0.8 + i * 0.2, 0.93 + ((i - 4) / 4) ** 2 * 0.12, 0.3);
      group.add(b);
    }
    group.add(part((m) => m.tube(Array.from({ length: 9 }, (_, i) => [-0.8 + i * 0.2, 0.952 + ((i - 4) / 4) ** 2 * 0.12, 0.3] as const), 0.004, '#2b2f36'), false), ...puffs);
    const move = (s: number) => puffs.forEach((p) => {
      const t = (s * 0.35 + p.userData.late) % 1;
      const [x, z] = p.userData.from as [number, number];
      p.position.set(x + Math.sin(t * 7 + p.userData.late * 9) * 0.014, 0.49 + t * 0.2, z);
      p.scale.setScalar(Math.sin(t * Math.PI) * (0.6 + t));
    });
    move(1);
    return { group, move };
  },

  rain() {
    const group = set('#8a93a8', '#3b4560', '#4c5968', hills(['#5f6a82', '#4f5a70'], 70, 40));
    group.add(part((m) => {
      m.rod([-0.42, 0, 0.36], [-0.42, 0.78, 0.36], 0.014, '#23282f').tube([[-0.42, 0.78, 0.36], [-0.4, 0.86, 0.38], [-0.32, 0.86, 0.42], [-0.29, 0.82, 0.43]], 0.011, '#23282f').cylinder(0.03, 0.055, 0.05, -0.29, 0.77, 0.43, '#23282f', 14).cylinder(0.04, 0.05, 0.04, -0.42, 0, 0.36, '#23282f', 14);
      m.window(0.05, 0.03, -0.29, 0.745, 0.43);
      // A bench, with an umbrella over the small bag on it
      m.box(0.6, 0.025, 0.16, 0.14, 0.18, 0.56, '#8a5a34').box(0.6, 0.06, 0.02, 0.14, 0.28, 0.47, '#8a5a34').box(0.6, 0.06, 0.02, 0.14, 0.36, 0.465, '#8a5a34');
      for (const x of [-0.12, 0.4]) m.box(0.025, 0.18, 0.15, x, 0, 0.56, '#23282f').rod([x, 0.18, 0.47], [x, 0.43, 0.455], 0.01, '#23282f');
      m.soft(0.16, 0.12, 0.09, 0.05, 0.205, 0.56, '#2c5f94').tube([[0, 0.3, 0.56], [0.02, 0.36, 0.56], [0.08, 0.36, 0.56], [0.1, 0.3, 0.56]], 0.006, '#244f7d');
      const puddle = (x: number, z: number, r: number) => m.mesh(new THREE.CylinderGeometry(r, r, 0.004, 24).scale(1.6, 1, 0.8), x, 0.004, z, '#8fa3bd');
      puddle(-0.2, 0.8, 0.09);
      puddle(0.5, 0.78, 0.06);
    }));
    const umbrella = part((m) => {
      const top = new THREE.SphereGeometry(0.27, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.42).scale(1, 0.72, 1);
      m.mesh(top.toNonIndexed(), 0, 0.3, 0, '#d23f31').rod([0, 0, 0], [0, 0.52, 0], 0.008, '#e6d9bd').tube([[0, 0.01, 0], [0, -0.03, 0.01], [0, -0.03, 0.04], [0, 0, 0.045]], 0.009, '#6b4329');
    });
    umbrella.position.set(0.1, 0.24, 0.58);
    umbrella.rotation.set(0.05, 0, -0.16);
    const clouds = [hanging(-0.3, 1.02, 0.35, cloud(1.15, '#7c879c')), hanging(0.32, 1.06, 0.3, cloud(1.3, '#8b95a9'))];
    // Rain falls as long as someone looks at it
    const many = 90;
    const points = new Float32Array(many * 6);
    const drops = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(points, 3)), new THREE.LineBasicMaterial({ color: 0xc9d8ee, transparent: true, opacity: 0.55, fog: false }));
    drops.frustumCulled = false;
    group.add(umbrella, ...clouds, drops);
    const move = (s: number) => {
      for (let i = 0; i < many; i++) {
        const [x, z] = [-0.82 + ((i * 0.618034) % 1) * 1.64, 0.12 + ((i * 0.754878) % 1) * 0.78];
        // Under the umbrella it stays dry
        const low = Math.hypot(x - 0.17, z - 0.58) < 0.27 ? 0.6 : 0;
        const y = 1.15 - ((s * 1.5 + ((i * 0.569) % 1) * 1.15) % (1.15 - low));
        points.set([x, y, z, x + 0.006, y + 0.05, z], i * 6);
      }
      drops.geometry.attributes.position!.needsUpdate = true;
      clouds.forEach((c) => sway(c, s, 0.03, 0.5));
      umbrella.rotation.z = -0.16 + Math.sin(s * 1.3) * 0.02;
    };
    move(1);
    return { group, move };
  },

  city() {
    const group = set('#3f5688', '#101a3d', '#39705f', starry(60));
    group.add(part((m) => {
      m.mesh(new THREE.TorusGeometry(0.4, 0.028, 4, 48).rotateX(-Math.PI / 2).scale(1.35, 0.15, 0.62), 0, 0.004, 0.55, '#c9b48e');
      // The clock tower in the middle, as small as a chess piece
      m.at(0, 0, 0.55, 0, (k) => {
        k.box(0.17, 0.03, 0.17, 0, 0, 0, '#cdb48a').box(0.13, 0.13, 0.13, 0, 0.03, 0, '#cdb48a').box(0.1, 0.36, 0.1, 0, 0.16, 0, '#ecd9b4').box(0.16, 0.02, 0.16, 0, 0.5, 0, '#cdb48a').box(0.125, 0.14, 0.125, 0, 0.52, 0, '#ecd9b4').box(0.15, 0.018, 0.15, 0, 0.66, 0, '#cdb48a').box(0.1, 0.07, 0.1, 0, 0.678, 0, '#ecd9b4');
        k.at(0, 0.748, 0, 45, (r) => r.cylinder(0.005, 0.095, 0.15, 0, 0, 0, '#a8482f', 4)).ball(0.012, 0, 0.91, 0, '#d9a441');
        k.window(0.03, 0.06, 0, 0.25, 0.0).box(0.04, 0.07, 0.02, 0, 0.03, 0.065, '#5f3a26');
      });
      const house = (x: number, z: number, w: number, h: number, wall: string, roof: string, turn = 0) => m.at(x, 0, z, turn, (k) => {
        k.box(w, h, 0.14, 0, 0, 0, wall).roof(w + 0.05, 0.08, 0.2, 0, h, 0, roof);
        for (let i = 0; i < Math.round(w / 0.07); i++) for (let r = 0; r < Math.floor(h / 0.08); r++) k.window(0.028, 0.036, -w / 2 + 0.04 + i * 0.07, 0.025 + r * 0.075, 0.03);
      });
      house(-0.36, 0.42, 0.19, 0.12, '#f1e2c4', '#b4533a', 14);
      house(0.36, 0.4, 0.22, 0.18, '#dfe5e8', '#3f6f8f', -14);
      house(-0.58, 0.66, 0.15, 0.11, '#e8c9a0', '#8f4a34', 24);
      house(0.58, 0.68, 0.16, 0.12, '#cfe0d2', '#2f7f7c', -24);
      house(-0.2, 0.26, 0.2, 0.22, '#e9dcc0', '#a8482f', 6);
      house(0.19, 0.24, 0.17, 0.26, '#d9cfe6', '#5b4a7d', -6);
      for (const [x, z, k] of [[-0.45, 0.82, 0.75], [0.43, 0.85, 0.65], [-0.74, 0.44, 0.9], [0.76, 0.46, 0.85], [-0.12, 0.84, 0.5], [0.2, 0.8, 0.5]] as const) tree(m, x, z, k);
    }));
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.048, 28), shining(0xffe7b0, 1.25));
    dial.position.set(0, 0.59, 0.615);
    const ink = shining(0x2b211a);
    const hands = [0.036, 0.024].map((long, i) => {
      const h = new THREE.Mesh(new THREE.PlaneGeometry(0.005 + i * 0.002, long).translate(0, long / 2, 0), ink);
      h.position.set(0, 0.59, 0.617);
      return h;
    });
    const sparks = [0xffc24a, 0xff6f91, 0x5ad1e0].map((colour, i) => {
      const n = 26;
      const p = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)), new THREE.PointsMaterial({ color: colour, size: 0.03, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      p.position.set([-0.45, 0.42, -0.05][i]!, [0.92, 0.98, 1.1][i]!, 0.2);
      p.frustumCulled = false;
      return p;
    });
    group.add(dial, ...hands, ...sparks);
    const move = (s: number) => {
      hands[0]!.rotation.z = -s * 0.9;
      hands[1]!.rotation.z = -s * 0.075;
      sparks.forEach((p, i) => {
        const t = ((s + i * 0.9) % 2.7) / 2.7;
        const at = p.geometry.attributes.position as THREE.BufferAttribute;
        for (let k = 0; k < at.count; k++) {
          const [a, r] = [k * 2.39996, (0.35 + ((k * 0.618) % 1) * 0.65) * 0.24 * (1 - (1 - t) ** 3)];
          at.setXYZ(k, Math.cos(a) * r, Math.sin(a) * r - t * t * 0.09, 0);
        }
        at.needsUpdate = true;
        (p.material as THREE.PointsMaterial).opacity = (1 - t) ** 1.3;
      });
    };
    move(1);
    return { group, move };
  },

  next() {
    const group = set('#ffd9a8', '#5b6f9d', '#8d5f3f', (c, w, h) => {
      const sun = c.createRadialGradient(w / 2, h * 0.78, 10, w / 2, h * 0.78, 230);
      sun.addColorStop(0, 'rgb(255 244 210 / 0.95)');
      sun.addColorStop(1, 'rgb(255 214 150 / 0)');
      c.fillStyle = sun;
      c.fillRect(0, 0, w, h);
    });
    const curtain = (side: number) => {
      const c = part((m) => m.hanging(0.98, 1.24, side * 0.47, 1.26, 0, '#a82a36', 6, 0.045).hanging(0.98, 0.05, side * 0.47, 0.075, 0.004, '#e0b04e', 6, 0.045));
      c.position.z = 0.5;
      group.add(c);
      return c;
    };
    const curtains = [curtain(-1), curtain(1)];
    group.add(part((m) => {
      m.rod([-0.95, 1.2, 0.56], [0.95, 1.2, 0.56], 0.016, '#e0b04e');
    }, false));
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1.2), shining(0xffe6a6, 1.4));
    glow.position.set(0, 0.6, 0.4);
    group.add(glow);
    const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(40 * 3), 3)), new THREE.PointsMaterial({ color: 0xffe2a4, size: 0.014, transparent: true, opacity: 0.8, depthWrite: false, fog: false }));
    dust.frustumCulled = false;
    group.add(dust);
    const move = (s: number) => {
      const at = dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < 40; i++) at.setXYZ(i, -0.8 + ((i * 0.618) % 1) * 1.6 + Math.sin(s * 0.4 + i) * 0.04, 0.1 + ((i * 0.37 + s * 0.03) % 1), 0.15 + ((i * 0.754) % 1) * 0.7);
      at.needsUpdate = true;
      // They never quite close, and never open
      const gap = 0.03 + 0.022 * Math.sin(s * 0.8);
      curtains.forEach((c, i) => (c.position.x = i ? gap : -gap));
    };
    move(0);
    return { group, move };
  },

  gears() {
    const group = set('#e9dfc8', '#8fb0b8', '#a5714a', (c, w, h) => {
      // A drawing pinned to the workshop wall
      c.fillStyle = '#d9cbb0';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#24567f';
      c.fillRect(70, 70, 170, 130);
      c.strokeStyle = '#dcecf5';
      c.lineWidth = 3;
      for (const [x, y, r] of [[135, 135, 36], [190, 135, 20]] as const) {
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.moveTo(x + 7, y);
        c.arc(x, y, 7, 0, 7);
        c.moveTo(x - r - 8, y);
        c.lineTo(x + r + 8, y);
        c.stroke();
      }
    });
    group.add(part((m) => {
      m.box(1.5, 0.05, 0.42, 0, 0.26, 0.52, '#b87a43');
      for (const [x, z] of [[-0.68, 0.36], [0.68, 0.36], [-0.68, 0.68], [0.68, 0.68]] as const) m.box(0.06, 0.26, 0.06, x, 0, z, '#7b4e2c');
      m.box(0.86, 0.04, 0.12, 0.06, 0.31, 0.44, '#4a5560').box(0.05, 0.36, 0.05, -0.12, 0.33, 0.4, '#4a5560').box(0.05, 0.3, 0.05, 0.28, 0.33, 0.4, '#4a5560');
      // A spanner, a screwdriver and a box for the parts
      m.box(0.2, 0.012, 0.025, -0.5, 0.31, 0.66, '#c3cbd0').cylinder(0.03, 0.03, 0.012, -0.6, 0.31, 0.66, '#c3cbd0', 6);
      m.rod([0.36, 0.325, 0.66], [0.46, 0.325, 0.66], 0.015, '#d23f31').rod([0.46, 0.325, 0.66], [0.58, 0.325, 0.66], 0.005, '#c3cbd0');
      m.box(0.2, 0.09, 0.14, -0.54, 0.31, 0.46, '#2f6f9c');
    }));
    const gear = (teeth: number, r: number, shade: string) => part((m) => {
      const line: THREE.Vector2[] = [];
      for (let i = 0; i < teeth * 4; i++) {
        const a = (i / (teeth * 4)) * Math.PI * 2;
        const at = i % 4 < 2 ? r + 0.018 : r - 0.018;
        line.push(new THREE.Vector2(Math.cos(a) * at, Math.sin(a) * at));
      }
      const wheel = new THREE.Shape(line);
      for (let i = 0; i < 5; i++) wheel.holes.push(new THREE.Path().absarc(Math.cos((i * Math.PI * 2) / 5) * r * 0.58, Math.sin((i * Math.PI * 2) / 5) * r * 0.58, r * 0.19, 0, Math.PI * 2, true) as THREE.Path);
      m.mesh(new THREE.ExtrudeGeometry(wheel, { depth: 0.045, bevelEnabled: false, curveSegments: 14 }), 0, 0, 0, shade).rod([0, 0, -0.06], [0, 0, 0.075], 0.022, '#4a5560');
    });
    // Neighbours turn opposite ways, and a smaller wheel turns faster
    const wheels = [[24, 0.22, -0.12, 0.66, '#d9a441'], [15, 0.1375, 0.28, 0.6, '#c43c2e'], [12, 0.11, 0.1, 0.92, '#5f8f9c']] as const;
    const made = wheels.map(([teeth, r, x, y, shade]) => {
      const g = gear(teeth, r, shade);
      g.position.set(x, y, 0.47);
      group.add(g);
      return g;
    });
    made[1]!.position.x = -0.12 + Math.sqrt((0.22 + 0.1375) ** 2 - 0.06 ** 2);
    made[2]!.position.set(-0.12 + Math.sqrt((0.22 + 0.11) ** 2 - 0.24 ** 2), 0.9, 0.47);
    return { group, move: (s) => made.forEach((g, i) => (g.rotation.z = (i ? -1 : 1) * ((s * 0.5 * 24) / wheels[i]![0]) + (i === 1 ? 0.12 : 0))) };
  },

  sewing() {
    const group = set('#e6ecee', '#9fb8c4', '#8c979d', (c, w, h) => {
      c.fillStyle = '#c8d3d8';
      c.fillRect(0, 0, w, h);
      // The windows of the hall, and lamps in a row
      c.fillStyle = '#eef8fb';
      for (let i = 0; i < 5; i++) c.fillRect(22 + i * 98, 96, 74, 84);
      c.fillStyle = '#fffbe8';
      for (let i = 0; i < 3; i++) c.fillRect(50 + i * 150, 40, 110, 12);
    });
    group.add(part((m) => {
      m.box(1.3, 0.04, 0.46, 0, 0.3, 0.5, '#d8c3a0');
      for (const x of [-0.56, 0.56]) m.box(0.05, 0.3, 0.05, x, 0, 0.5, '#4a5560').box(0.06, 0.03, 0.4, x, 0, 0.5, '#4a5560');
      m.box(0.72, 0.05, 0.2, 0.04, 0.34, 0.44, '#eef1f2').soft(0.13, 0.36, 0.16, 0.32, 0.38, 0.44, '#eef1f2', 0.3).soft(0.66, 0.13, 0.14, 0.07, 0.65, 0.44, '#eef1f2', 0.4).soft(0.12, 0.2, 0.13, -0.22, 0.54, 0.44, '#eef1f2', 0.35);
      m.box(0.3, 0.03, 0.004, 0.08, 0.7, 0.512, '#2f6f9c').cylinder(0.01, 0.01, 0.1, 0.14, 0.77, 0.44, '#4a5560', 8).turned([[0.045, 0], [0.028, 0.012], [0.028, 0.085], [0.04, 0.1]], 0.14, 0.78, 0.44, '#c43c2e', 18);
      m.tube([[0.14, 0.86, 0.46], [-0.05, 0.84, 0.52], [-0.22, 0.76, 0.525], [-0.22, 0.56, 0.52]], 0.003, '#c43c2e', 24);
      // Shirts, folded and ready
      for (let i = 0; i < 5; i++) m.soft(0.24, 0.035, 0.2, 0.49, 0.34 + i * 0.034, 0.62, ['#f4f1ea', '#5f8f9c', '#f4f1ea', '#d9a441', '#c43c2e'][i]!, 0.4);
      m.box(0.09, 0.012, 0.09, -0.22, 0.39, 0.44, '#9aa6ae');
    }));
    const cloth = part((m) => {
      m.box(0.5, 0.008, 0.2, 0, 0, 0, '#3f7fae');
      for (let i = 0; i < 16; i++) m.box(0.016, 0.003, 0.004, -0.24 + i * 0.032, 0.008, 0, '#f4f1ea');
    });
    const needle = part((m) => m.rod([0, 0, 0], [0, 0.15, 0], 0.006, '#8d989f', 0.009).box(0.04, 0.012, 0.03, 0, 0.03, 0, '#8d989f'));
    const wheel = part((m) => m.mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 28).rotateZ(Math.PI / 2), 0, 0, 0, '#4a5560').box(0.034, 0.03, 0.03, 0.004, 0.03, 0, '#d9a441'));
    wheel.position.set(0.42, 0.71, 0.44);
    group.add(cloth, needle, wheel);
    const move = (s: number) => {
      needle.position.set(-0.22, 0.42 + Math.abs(Math.sin(s * 7)) * 0.05, 0.44);
      cloth.position.set(-0.3 + ((s * 0.03) % 0.032), 0.404, 0.47);
      wheel.rotation.x = -s * 14;
    };
    move(0);
    return { group, move };
  },

  campus() {
    const group = set('#fbe9c8', '#86bdd4', '#7fa85a', hills(['#a5c4a8', '#83ad78'], 78, 50));
    group.add(part((m) => {
      const WALL = '#f1e7d2';
      m.box(1.2, 0.05, 0.36, 0, 0, 0.32, '#cdb99a').box(1.1, 0.42, 0.24, 0, 0.05, 0.28, WALL).box(1.16, 0.035, 0.3, 0, 0.47, 0.28, '#cdb99a');
      for (const x of [-0.46, -0.32, 0.32, 0.46]) for (const y of [0.1, 0.29]) m.window(0.085, 0.12, x, y, 0.35);
      // The porch with its columns
      for (let i = 0; i < 4; i++) m.box(0.5 + i * 0.03, 0.02, 0.1, 0, 0.055 - i * 0.018, 0.54 + i * 0.045, '#dccbab');
      for (const x of [-0.19, -0.065, 0.065, 0.19]) m.turned([[0.03, 0], [0.03, 0.02], [0.021, 0.035], [0.018, 0.36], [0.03, 0.38], [0.03, 0.4]], x, 0.07, 0.47, '#fbf6ea', 16);
      m.box(0.5, 0.04, 0.2, 0, 0.47, 0.42, '#fbf6ea').roof(0.54, 0.13, 0.22, 0, 0.51, 0.42, '#b4533a').box(0.11, 0.24, 0.02, 0, 0.07, 0.41, '#6b4329');
      m.box(0.2, 0.012, 0.3, 0, 0, 0.86, '#dccbab');
      tree(m, -0.66, 0.62, 1.5);
      tree(m, 0.68, 0.6, 1.35, '#6fa055');
      tree(m, -0.42, 0.8, 0.7, '#4f8a45');
      m.rod([0.42, 0, 0.74], [0.42, 0.72, 0.74], 0.008, '#dfe3e6').ball(0.014, 0.42, 0.73, 0.74, '#e0b04e');
    }));
    const flag = part((m) => {
      const g = new THREE.PlaneGeometry(0.2, 0.12, 12, 1);
      const p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 0.1) * 26) * 0.012 * ((p.getX(i) + 0.1) / 0.2));
      g.computeVertexNormals();
      m.mesh(g, 0.1, 0, 0, '#2f6f9c');
    });
    flag.position.set(0.425, 0.64, 0.74);
    const cap = part((m) => m.cylinder(0.05, 0.055, 0.045, 0, -0.045, 0, '#23282f', 20).at(0, 0, 0, 45, (k) => k.box(0.15, 0.012, 0.15, 0, 0, 0, '#23282f')).tube([[0, 0.014, 0], [0.06, 0.016, 0.03], [0.085, -0.01, 0.045], [0.087, -0.07, 0.046]], 0.005, '#e0b04e'), false);
    cap.rotation.set(0.3, 0.3, 0);
    const hung = hanging(-0.36, 0.88, 0.5, cap);
    const clouds = [hanging(0.3, 1.02, 0.16, cloud(0.7)), hanging(-0.62, 1.04, 0.14, cloud(0.5))];
    group.add(flag, hung, ...clouds);
    return {
      group,
      move(s) {
        flag.rotation.y = Math.sin(s * 1.6) * 0.3;
        flag.scale.y = 1 + Math.sin(s * 5) * 0.03;
        [hung, ...clouds].forEach((c) => sway(c, s, 0.05, 0.8));
      },
    };
  },

  shop() {
    const group = set('#f6e6cf', '#d9b48f', '#b98a5c', (c, w, h) => {
      c.fillStyle = '#ead7bd';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff3d8';
      c.fillRect(40, 60, 432, 8);
    });
    group.add(part((m) => {
      // A rail with clothes
      for (const x of [-0.74, 0.16]) m.rod([x, 0, 0.34], [x, 0.76, 0.34], 0.012, '#4a5560').box(0.03, 0.02, 0.24, x, 0, 0.34, '#4a5560');
      m.rod([-0.76, 0.76, 0.34], [0.18, 0.76, 0.34], 0.012, '#4a5560');
      ['#c43c2e', '#f4f1ea', '#2f7f7c', '#d9a441', '#5b4a7d', '#3f7fae'].forEach((shade, i) => {
        const x = -0.64 + i * 0.14;
        m.at(x, 0, 0.34, 62, (k) => {
          k.tube([[0, 0.74, 0], [0, 0.71, 0], [0.09, 0.665, 0]], 0.005, '#8a5a34').tube([[0, 0.71, 0], [-0.09, 0.665, 0]], 0.005, '#8a5a34', 4);
          if (i % 2) k.loft([[[-0.1, 0.66, 0.025], [0.1, 0.66, 0.025], [0.1, 0.66, -0.025], [-0.1, 0.66, -0.025]], [[-0.075, 0.48, 0.03], [0.075, 0.48, 0.03], [0.075, 0.48, -0.03], [-0.075, 0.48, -0.03]], [[-0.15, 0.2, 0.05], [0.15, 0.2, 0.05], [0.15, 0.2, -0.05], [-0.15, 0.2, -0.05]]], shade);
          else k.soft(0.2, 0.32, 0.055, 0, 0.35, 0, shade, 0.4).at(0, 0, 0, 0, (a) => a.rod([-0.09, 0.64, 0], [-0.17, 0.5, 0], 0.032, shade).rod([0.09, 0.64, 0], [0.17, 0.5, 0], 0.032, shade));
        });
      });
      // The counter, a parcel for the post, and the online store on a laptop
      m.box(0.5, 0.34, 0.26, 0.5, 0, 0.6, '#8a5a34').box(0.54, 0.03, 0.3, 0.5, 0.34, 0.6, '#f1e7d2');
      m.box(0.24, 0.012, 0.16, 0.42, 0.37, 0.6, '#c3cbd0').tilted(0.24, 0.16, 0.01, 0.42, 0.455, 0.51, -0.22, '#c3cbd0');
      m.box(0.15, 0.11, 0.13, 0.65, 0.37, 0.6, '#c99a62').box(0.024, 0.112, 0.132, 0.65, 0.37, 0.6, '#efe2c4');
      m.box(0.2, 0.15, 0.18, -0.02, 0, 0.72, '#c99a62').box(0.03, 0.152, 0.182, -0.02, 0, 0.72, '#efe2c4').box(0.15, 0.1, 0.14, -0.03, 0.15, 0.72, '#b98650').box(0.024, 0.102, 0.142, -0.03, 0.15, 0.72, '#efe2c4');
    }));
    const page = document.createElement('canvas');
    [page.width, page.height] = [120, 76];
    const c = page.getContext('2d')!;
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, 120, 76);
    c.fillStyle = '#23282f';
    c.fillRect(0, 0, 120, 12);
    ['#c43c2e', '#2f7f7c', '#d9a441', '#5b4a7d', '#3f7fae', '#b98650'].forEach((shade, i) => {
      c.fillStyle = shade;
      c.fillRect(8 + (i % 3) * 37, 18 + Math.floor(i / 3) * 29, 30, 23);
    });
    const map = new THREE.CanvasTexture(page);
    map.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ map, fog: false }));
    screen.position.set(0.42, 0.456, 0.518);
    screen.rotation.x = -0.22;
    const lamps = [-0.45, 0, 0.45].map((x) => {
      const l = part((m) => m.cylinder(0.02, 0.075, 0.06, 0, 0, 0, '#23282f', 20), false);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 10), shining(0xffd48a, 1.6));
      l.add(bulb);
      return hanging(x, 0.98, 0.5, l);
    });
    group.add(screen, ...lamps);
    return { group, move: (s) => lamps.forEach((l) => sway(l, s, 0.025, 0.9)) };
  },

  office() {
    const group = set('#ffcf9a', '#5d7fa8', '#5f6b75', (c, w, h) => {
      // A wide window over a city in the evening
      c.fillStyle = '#4b5a72';
      [64, 104, 78, 130, 92, 118, 70, 108].forEach((tall, i) => c.fillRect(i * 64, h - 100 - tall, 58, tall + 100));
      c.fillStyle = '#ffdf9a';
      for (let i = 0; i < 46; i++) if ((i * 7) % 5) c.fillRect(8 + (i % 23) * 22, h - 150 - Math.floor(i / 23) * 24, 7, 10);
      c.fillStyle = '#e8ecee';
      for (const x of [0, 168, 336, 504]) c.fillRect(x, 0, 9, h);
      c.fillRect(0, h - 88, w, 88);
    });
    group.add(part((m) => {
      m.box(1.3, 0.035, 0.44, 0, 0.32, 0.46, '#e9e2d4');
      for (const x of [-0.58, 0.58]) m.box(0.035, 0.32, 0.4, x, 0, 0.46, '#3a4149');
      for (const [x, turn] of [[-0.24, 10], [0.24, -10]] as const) m.at(x, 0.355, 0.42, turn, (k) => k.box(0.14, 0.01, 0.1, 0, 0, 0, '#23272e').box(0.025, 0.14, 0.02, 0, 0, -0.02, '#23272e').box(0.44, 0.27, 0.02, 0, 0.1, 0, '#23272e'));
      m.box(0.34, 0.014, 0.11, 0, 0.355, 0.6, '#23272e').soft(0.04, 0.025, 0.065, 0.24, 0.355, 0.6, '#23272e', 0.45).turned([[0.03, 0], [0.034, 0.065], [0.03, 0.065], [0.026, 0.01]], -0.32, 0.355, 0.6, '#f4f1ea', 18);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) m.box(0.022, 0.006, 0.02, -0.15 + i * 0.03, 0.368, 0.568 + r * 0.03, '#59616d');
      // An office chair, and a plant in the corner
      m.at(0.02, 0, 0.84, 0, (k) => k.soft(0.24, 0.05, 0.2, 0, 0.17, 0, '#2f7f7c', 0.45).cylinder(0.014, 0.014, 0.13, 0, 0.04, 0, '#23272e', 10));
      for (let i = 0; i < 5; i++) m.at(0.02, 0.03, 0.84, i * 72, (k) => k.rod([0, 0.015, 0], [0, 0, 0.11], 0.009, '#23272e').ball(0.014, 0, -0.012, 0.11, '#23272e'));
      m.turned([[0.05, 0], [0.07, 0.12], [0.06, 0.12]], 0.74, 0, 0.62, '#f4f1ea', 18);
      for (let i = 0; i < 9; i++) m.at(0.74, 0.11, 0.62, i * 40, (k) => k.tube([[0, 0, 0], [0, 0.16 + (i % 3) * 0.05, 0.03], [0, 0.24 + (i % 3) * 0.06, 0.1]], 0.012, i % 2 ? '#4f8a45' : '#69a050', 8));
    }));
    // Code runs up one screen after the other
    const shades = ['#7fd6ff', '#ffd27a', '#b8e08a', '#ff9d8a', '#c9b6ff'];
    const screens = [-1, 1].map((side) => {
      const canvas = document.createElement('canvas');
      [canvas.width, canvas.height] = [160, 96];
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.25), new THREE.MeshBasicMaterial({ map, fog: false }));
      const stand = new THREE.Group();
      stand.position.set(side * 0.24, 0.355, 0.42);
      stand.rotation.y = THREE.MathUtils.degToRad(side * -10);
      mesh.position.set(0, 0.235, 0.0115);
      stand.add(mesh);
      group.add(stand);
      return { c: canvas.getContext('2d')!, map, late: side > 0 ? 5 : 0 };
    });
    let shown = -1;
    const draw = (step: number) => {
      if (step === shown) return;
      shown = step;
      for (const { c, map, late } of screens) {
        c.fillStyle = '#151b26';
        c.fillRect(0, 0, 160, 96);
        for (let i = 0; i < 9; i++) {
          const n = step + i + late;
          c.fillStyle = shades[(n * 3) % 5]!;
          c.fillRect(8 + ((n * 7) % 4) * 9, 7 + i * 10, 22 + ((n * 29) % 40), 4);
          c.fillStyle = '#7d8899';
          if (n % 3) c.fillRect(74 + ((n * 7) % 4) * 9, 7 + i * 10, 14 + ((n * 17) % 34), 4);
        }
        map.needsUpdate = true;
      }
    };
    draw(0);
    return { group, move: (s) => draw(Math.floor(s * 1.6)) };
  },
};

export const buildScene = (id: SceneId) => SCENES[id]();
