import * as THREE from 'three';
import { blade, crispLoft, hullBody, jetBody, JET_ENGINE, jetFan, jetFlap, jetGear, JET_HATCH, jetHatch, onHull, xLathe, type Hull } from './airport';
import { LIGHT, letGo, type Massing, type Point } from './massing';

/**
 * A letter's way to Sahan. A drone comes out of the ground beside the letterbox, locks the letter into a capsule, races
 * over the city to a jet that waits on the runway, lowers it in on a line, and the jet leaves through the clouds.
 * Everything is worked out from one clock: the picture is right at any moment, and nothing can drift apart.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const UP = v3(0, 1, 0);
/** Sets off and arrives gently. */
const soft = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from), 0, 1);
  return k ** 3 * (k * (k * 6 - 15) + 10);
};

const [WHITE, STEEL, GOLD, RED] = ['#f4f1e9', '#8f979f', '#e8b444', '#c8332b'];
const CYAN = 0x6fe9ff;

/* ---------- the drone, which looks to -x ---------- */

const [COAL, CARBON, RUBBER, EDGE] = ['#25272c', '#363a41', '#121316', '#5b6068'];
/** A camera drone's body: a long, flat box with soft edges. */
const SHELL: Hull = [[0.05, -0.56, 0.005, 0.62], [0.115, -0.52, 0.006, 0.62, 3], [0.15, -0.4, 0.01, 0.62, 3.6], [0.168, -0.1, 0.012, 0.6, 4], [0.165, 0.26, 0.012, 0.6, 4], [0.135, 0.48, 0.012, 0.62, 3.6], [0.06, 0.56, 0.01, 0.6, 3]];
/** The battery on its back. */
const PACK: Hull = [[0.06, -0.2, 0.1, 0.4, 3], [0.112, -0.16, 0.102, 0.42, 4], [0.116, 0.2, 0.102, 0.42, 4], [0.108, 0.46, 0.09, 0.42, 4], [0.06, 0.5, 0.085, 0.4, 3]];
const ROTORS = [[-0.5, 0.6], [-0.5, -0.6], [0.52, 0.56], [0.52, -0.56]] as const;
const ROTOR = 0.4;
const RIM = 0.155;

function droneBody(m: Massing) {
  const fine = LIGHT ? 24 : 36;
  hullBody(m, SHELL, 0, 0, 0, COAL, fine);
  hullBody(m, PACK, 0, 0, 0, CARBON, fine);
  // The battery's seams, its button and its four charge lights
  for (const x of [-0.05, 0.36]) m.box(0.006, 0.004, 0.2, x, 0.148, 0, RUBBER);
  m.cylinder(0.02, 0.02, 0.006, 0.28, 0.15, 0, EDGE, 14);
  for (let i = 0; i < 4; i++) m.box(0.01, 0.005, 0.01, 0.2, 0.15, -0.036 + i * 0.024, '#8ff0a8');
  for (const side of [-1, 1] as const) {
    // Two eyes at the front and two at the back, and slots for the fans
    onHull(m, SHELL, 0, side, [-0.545, -0.5], [48, 84], RUBBER, 0, 0.003);
    m.ball(0.019, -0.548, 0.035, side * 0.062, EDGE).ball(0.014, -0.556, 0.035, side * 0.062, RUBBER);
    m.ball(0.015, 0.545, 0.03, side * 0.05, RUBBER);
    for (let i = 0; i < 5; i++) onHull(m, SHELL, 0, side, [-0.12 + i * 0.05, -0.095 + i * 0.05], [76, 106], RUBBER, 0.02, 0.003);
    onHull(m, SHELL, 0, side, [-0.36, 0.42], [109, 112], EDGE, 0, 0.003);
    // The legs: carbon tubes with rubber feet
    for (const x of [-0.17, 0.17]) m.rod([x, -0.06, side * 0.12], [x * 1.25, -0.43, side * 0.29], 0.013, CARBON, 0.011, 8).ball(0.021, x, -0.065, side * 0.12, RUBBER).ball(0.018, x * 1.25, -0.43, side * 0.29, RUBBER);
    m.rod([-0.36, -0.435, side * 0.29], [0.36, -0.435, side * 0.29], 0.012, CARBON, 0.012, 8);
    for (const x of [-0.31, 0.31]) m.rod([x - 0.055, -0.435, side * 0.29], [x + 0.055, -0.435, side * 0.29], 0.019, RUBBER, 0.019, 8);
  }
  // The camera hangs in its gimbal under the nose
  m.cylinder(0.05, 0.055, 0.02, -0.42, -0.1, 0, RUBBER, 16).rod([-0.42, -0.11, 0], [-0.42, -0.14, 0.062], 0.013, EDGE, 0.013, 8).rod([-0.42, -0.135, 0.066], [-0.45, -0.185, 0.066], 0.014, EDGE, 0.014, 8);
  m.box(0.1, 0.075, 0.09, -0.455, -0.185, 0, CARBON);
  xLathe(m, [[0.004, -0.542], [0.027, -0.545], [0.034, -0.54], [0.034, -0.5]], 0, -0.185, 0, RUBBER, 18);
  xLathe(m, [[0.003, -0.5475], [0.02, -0.546]], 0, -0.185, 0, '#35506e', 16);
  // The scanner and the winch in its belly
  m.cylinder(0.05, 0.04, 0.03, 0, -0.105, 0, RUBBER, 18);
  // Two small aerials
  for (const side of [-1, 1]) m.rod([0.5, 0.05, side * 0.07], [0.57, 0.2, side * 0.1], 0.008, RUBBER, 0.006, 6);
  for (const [x, z] of ROTORS) {
    const side = Math.sign(z);
    const front = x < 0;
    // A folding arm: a hinge at the body, a flat tube that gets thinner, and the motor on its end
    const root: Point = [front ? -0.3 : 0.32, 0.015, side * 0.15];
    m.cylinder(0.052, 0.052, 0.09, root[0], root[1], root[2], CARBON, 18).cylinder(0.022, 0.022, 0.098, root[0], root[1], root[2], EDGE, 12);
    const [dx, dz] = [x - root[0], z - root[2]];
    const long = Math.hypot(dx, dz);
    const ring = (k: number): Point[] => {
      const [cx, cy, cz] = [root[0] + dx * k, lerp(root[1], 0.045, k), root[2] + dz * k];
      const [wide, thick] = [lerp(0.044, 0.028, k), lerp(0.032, 0.02, k)];
      return Array.from({ length: 12 }, (_, i) => {
        const a = (-side * i * Math.PI * 2) / 12;
        const c = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.6 * wide;
        return [cx + (c * dz * side) / long, cy + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.6 * thick, cz - (c * dx * side) / long];
      });
    };
    m.loft([0.05, 0.35, 0.7, 1].map(ring), COAL);
    m.cylinder(0.046, 0.04, 0.05, x, 0.045, z, COAL, 18).cylinder(0.05, 0.05, 0.045, x, 0.098, z, CARBON, 20).cylinder(0.0515, 0.0515, 0.006, x, 0.082, z, EDGE, 20).cylinder(0.036, 0.05, 0.012, x, 0.126, z, RUBBER, 20);
    // Its lamp: red in front, green at the back
    m.cylinder(0.026, 0.022, 0.014, x, 0.014, z, front ? '#ff4a3c' : '#4dff93', 14);
  }
}

/** One finger of the claws, hanging from its joint. It reaches round the capsule. */
function finger(m: Massing, side: number) {
  m.tube([[0, 0, 0], [0, -0.055, side * 0.07], [0, -0.15, side * 0.088], [0, -0.235, side * 0.045]], 0.011, CARBON, 14);
  m.ball(0.018, 0, 0, 0, EDGE).ball(0.015, 0, -0.235, side * 0.045, STEEL);
}
/** Where the claws are. */
const CLAWS = [-0.13, 0.13] as const;

/** Two slim blades, as on any camera drone. */
function rotor(m: Massing) {
  // Drawn like a propeller, then laid flat
  for (const turn of [0, Math.PI]) blade(m, turn, [0.012, ROTOR - 0.004], 0.062, RUBBER, '#c9ccd0', 0.42);
  xLathe(m, [[0.004, -0.02], [0.02, -0.016], [0.026, 0], [0.026, 0.012]], 0, 0, 0, CARBON, 14);
}

/** The lids and the ring in the ground beside the letterbox. */
const PIT = 1.02;
function pitRing(m: Massing) {
  m.mesh(new THREE.TorusGeometry(PIT, 0.05, 8, 40).rotateX(Math.PI / 2), 0, 0.03, 0, STEEL);
}
function pitLid(m: Massing) {
  m.mesh(new THREE.CylinderGeometry(PIT, PIT, 0.05, 28, 1, false, 0, Math.PI), 0, 0, 0, STEEL);
  for (const z of [-0.5, 0, 0.5]) m.box(0.34, 0.012, 0.05, 0.42, 0.024, z, GOLD);
}

/* ---------- the way ---------- */

/** A line with a speed for every part of it: [share of the way, units a second]. */
class Way {
  readonly long: number;
  readonly lasts: number;
  private when = [0];
  constructor(private line: THREE.CatmullRomCurve3, private pace: (s: number, long: number) => number) {
    line.arcLengthDivisions = 900;
    this.long = line.getLength();
    const n = 600;
    for (let i = 1; i <= n; i++) this.when.push(this.when[i - 1]! + this.long / n / Math.max(0.4, this.pace(((i - 0.5) / n) * this.long, this.long)));
    this.lasts = this.when[n]!;
  }
  /** How far it has come after so many seconds. */
  far(t: number) {
    const { when, long } = this;
    let [low, high] = [0, when.length - 1];
    if (t <= 0) return 0;
    if (t >= this.lasts) return long;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (when[mid]! <= t) low = mid;
      else high = mid;
    }
    return ((low + (t - when[low]!) / (when[high]! - when[low]!)) / (when.length - 1)) * long;
  }
  at(s: number, into = v3(0, 0, 0)) {
    return this.line.getPointAt(clamp(s / this.long, 0, 1), into);
  }
  along(s: number, into = v3(0, 0, 0)) {
    return this.line.getTangentAt(clamp(s / this.long, 0, 1), into);
  }
  /** How far along the way a place is. */
  near(p: THREE.Vector3) {
    let [best, far] = [0, Infinity];
    for (let i = 0; i <= 500; i++) {
      const d = this.at((i / 500) * this.long).distanceTo(p);
      if (d < far) [best, far] = [(i / 500) * this.long, d];
    }
    return best;
  }
}

/** A thin band of light behind something fast. It always turns its flat side to the camera. */
class Trail {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private at: THREE.BufferAttribute;
  constructor(private steps: number, private wide: number, colour: number, blending: THREE.Blending) {
    const g = new THREE.BufferGeometry();
    this.at = new THREE.BufferAttribute(new Float32Array(steps * 6), 3);
    const age = new Float32Array(steps * 2);
    const index: number[] = [];
    for (let i = 0; i < steps; i++) {
      age[i * 2] = age[i * 2 + 1] = i / (steps - 1);
      if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
    }
    g.setAttribute('position', this.at).setAttribute('age', new THREE.BufferAttribute(age, 1)).setIndex(index);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { uColour: { value: new THREE.Color(colour) }, uShow: { value: 0 } },
      vertexShader: 'attribute float age; varying float vAge; void main() { vAge = age; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uColour; uniform float uShow; varying float vAge; void main() { gl_FragColor = vec4(uColour, uShow * smoothstep(0.0, 0.06, vAge) * pow(1.0 - vAge, 1.6)); }',
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending,
    }));
    this.mesh.frustumCulled = false;
  }
  set(show: number, camera: THREE.Vector3, where: (k: number, into: THREE.Vector3) => void) {
    this.mesh.visible = show > 0.01;
    if (!this.mesh.visible) return;
    this.mesh.material.uniforms.uShow!.value = show;
    const [p, q, side] = [v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0)];
    for (let i = 0; i < this.steps; i++) {
      where(i / (this.steps - 1), p);
      where(i / (this.steps - 1) + 0.02, q);
      side.copy(q).sub(p).cross(camera.clone().sub(p));
      const l = side.length();
      side.multiplyScalar(l > 1e-6 ? (this.wide * 0.5) / l : 0);
      this.at.setXYZ(i * 2, p.x + side.x, p.y + side.y, p.z + side.z).setXYZ(i * 2 + 1, p.x - side.x, p.y - side.y, p.z - side.z);
    }
    this.at.needsUpdate = true;
  }
}

/* ---------- the sky above the clouds ---------- */

const NOISE = /* glsl */ `
  float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float clouds(vec2 p) { float a = 0.0, k = 0.5; for (int i = 0; i < ${LIGHT ? 4 : 5}; i++) { a += k * n2(p); p = p * 2.03 + 17.1; k *= 0.5; } return a; }`;

function buildHeights() {
  const u = { uShow: { value: 0 }, uNight: { value: 0 }, uIn: { value: 0 }, uT: { value: 0 }, uCloud: { value: new THREE.Color() } };
  const colours = /* glsl */ `
    uniform float uShow, uNight, uIn, uT; uniform vec3 uCloud;
    vec3 horizon() { return mix(vec3(0.88, 0.70, 0.54), vec3(0.075, 0.105, 0.22), uNight); }`;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(560, 32, 24), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vWay; void main() { vWay = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      ${colours} ${NOISE} varying vec3 vWay;
      void main() {
        vec3 d = normalize(vWay);
        float up = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(horizon(), mix(vec3(0.06, 0.26, 0.56), vec3(0.008, 0.016, 0.055), uNight), pow(up, 0.6));
        // The sun low over the clouds by day, the moon at night
        float s = max(0.0, dot(d, normalize(vec3(-0.78, 0.2, -0.6))));
        c += mix(vec3(1.0, 0.72, 0.38) * (pow(s, 7.0) * 0.32 + pow(s, 2600.0) * 2.0), vec3(0.7, 0.8, 1.0) * (pow(s, 24.0) * 0.12 + smoothstep(0.9994, 0.9996, s) * 0.95), uNight);
        vec2 q = vec2(atan(d.z, d.x) * 70.0, d.y * 95.0);
        float star = step(0.985, h2(floor(q))) * smoothstep(0.32, 0.0, length(fract(q) - 0.5));
        c += star * uNight * smoothstep(0.04, 0.3, d.y) * 0.8;
        gl_FragColor = vec4(mix(c, uCloud, uIn), uShow);
        #include <colorspace_fragment>
      }`,
  }));
  dome.renderOrder = -20;
  dome.frustumCulled = false;
  const deck = new THREE.Mesh(new THREE.CircleGeometry(540, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vAt; varying float vFar; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xyz; vFar = distance(w.xyz, cameraPosition); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
      ${colours} ${NOISE} varying vec3 vAt; varying float vFar;
      void main() {
        vec2 p = vAt.xz * 0.028;
        float a = clouds(p);
        // Lit from the side: where the cloud rises towards the sun it is bright
        float rise = a - clouds(p + vec2(-0.16, -0.12));
        float far = smoothstep(90.0, 460.0, vFar);
        vec3 light = mix(vec3(0.93, 0.90, 0.86), vec3(0.20, 0.25, 0.42), uNight);
        vec3 deep = mix(vec3(0.52, 0.60, 0.70), vec3(0.05, 0.07, 0.16), uNight);
        vec3 c = mix(deep, light, smoothstep(-0.10, 0.12, rise) * 0.75 + smoothstep(0.35, 0.7, a) * 0.25);
        c = mix(mix(c, horizon(), far), uCloud, uIn);
        gl_FragColor = vec4(c, uShow * max(smoothstep(0.22, 0.46, a), max(far, uIn)));
        #include <colorspace_fragment>
      }`,
  }));
  deck.renderOrder = 2;
  deck.frustumCulled = false;
  return { u, dome, deck };
}

function puffPicture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d')!;
  let dice = 11;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) {
    const [a, r] = [random() * Math.PI * 2, random() ** 0.7 * 34];
    const [x, y, size] = [64 + Math.cos(a) * r, 70 + Math.sin(a) * r * 0.6, 16 + random() * 16];
    const g = c.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, 'rgba(255,255,255,0.34)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

/* ---------- the show ---------- */

export interface DeliveryCues {
  scan: number;
  lock: number;
  go: number;
  /** The jet comes into view. */
  wait: number;
  roll: number;
  drop: number;
  shut: number;
  up: number;
  clouds: number;
  words: number;
  end: number;
}

export interface Shot {
  at: THREE.Vector3;
  look: THREE.Vector3;
  lens: number;
  lean: number;
}

export interface Delivery {
  group: THREE.Group;
  cues: DeliveryCues;
  /** The film starts with its own picture, and not from wherever the visitor stood. */
  cut?: boolean;
  /** Where the camera is. */
  view(t: number): Shot;
  /** Draws the moment. `night` runs from 0 to 1. Gives back how high above the city the picture is, from 0 to 1. */
  set(t: number, night: number, camera: THREE.Camera, sky: THREE.Color, fog: THREE.Fog): number;
  /** How loud the drone and the jet are for the camera, from 0 to 1, and how hard the drone works. */
  heard(camera: THREE.Camera): { drone: number; effort: number; jet: number };
  dispose(): void;
}

/** When the letter falls into the jet, how fast the jet is then, and where. */
/** Where the jet waits on the runway, how fast it gets and how long it needs for that. */
const WAITS = { x: 46, top: 29.5, ramp: 5.4 } as const;
/** Counted from the moment the capsule starts to go down: it is in, the drone leaves, the jet rolls. */
const [IN, LEAVE, ROLL] = [2.2, 2.9, 4.5];
const CLOUDS = 50;
const NIGHT_CLOUD = new THREE.Color(0.1, 0.125, 0.23);
/** The drone is a little larger than life, so it can be seen. */
const SIZE = 1.3;
/** How far the letter leans towards the visitor while it is scanned. */
const TILT = 0.9;
/** The capsule under the drone. */
const HOLD = -0.225 * SIZE;

export function buildDelivery({ make, home, airport, short, tall }: {
  /** Turns a drawing into a model with the city's paint. */
  make(draw: (m: Massing) => void): THREE.Group;
  home: THREE.Group;
  airport: THREE.Group;
  /** Only the letterbox part, for someone who has seen the rest. */
  short: boolean;
  tall: boolean;
}): Delivery {
  const group = new THREE.Group();
  home.updateWorldMatrix(true, false);
  airport.updateWorldMatrix(true, false);
  const H = (x: number, y: number, z: number) => home.localToWorld(v3(x, y, z));
  const A = (x: number, y: number, z: number) => airport.localToWorld(v3(x, y, z));
  const west = v3(-1, 0, 0).applyQuaternion(airport.quaternion);
  const glowing = (colour: number, opacity = 1) => new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false });
  const add = (into: THREE.Object3D, draw: (m: Massing) => void, x = 0, y = 0, z = 0) => {
    const part = make(draw);
    part.position.set(x, y, z);
    into.add(part);
    return part;
  };
  const disc = document.createElement('canvas');
  disc.width = disc.height = 64;
  const pen = disc.getContext('2d')!;
  const round = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  round.addColorStop(0, 'rgba(255,255,255,1)');
  round.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  round.addColorStop(1, 'rgba(255,255,255,0)');
  pen.fillStyle = round;
  pen.fillRect(0, 0, 64, 64);
  const spotMap = new THREE.CanvasTexture(disc);
  const flare = (into: THREE.Object3D, colour: number, size: number, x: number, y: number, z: number) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spotMap, color: colour, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    into.add(s);
    return s;
  };

  /* the drone */
  const drone = new THREE.Group();
  drone.rotation.order = 'YZX';
  drone.scale.setScalar(SIZE);
  add(drone, droneBody);
  const spins = ROTORS.map(([x, z]) => {
    const hub = new THREE.Group();
    hub.position.set(x, RIM, z);
    hub.rotation.z = -Math.PI / 2;
    const part = make(rotor);
    hub.add(part);
    drone.add(hub);
    const blur = new THREE.Mesh(new THREE.RingGeometry(0.05, ROTOR, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    blur.position.set(x, RIM + 0.004, z);
    drone.add(blur);
    return { part, blur };
  });
  const claws = CLAWS.flatMap((x) => [-1, 1].map((side) => {
    const claw = add(drone, (m) => finger(m, side), x, -0.075, side * 0.075);
    return { claw, side };
  }));
  const lights = ROTORS.map(([x, z]) => flare(drone, x < 0 ? 0xff4338 : 0x43ff8c, 0.3, x, 0, z));
  // The line that lowers the capsule into the jet
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 1, 6).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: 0x14161a }));
  const hook = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), cable.material);
  // The scanner's light: a flat fan that sweeps over the letter
  const fan = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.34, -1, 0, 0.34, -1, 0], 3)).setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25], 3));
  const beam = new THREE.Mesh(fan, Object.assign(glowing(CYAN, 0.55), { vertexColors: true }));
  const line = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.012, 0.012), glowing(CYAN));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: spotMap, color: 0x05080c, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  group.add(drone, cable, hook, beam, line, shadow);

  /* the letter and its capsule */
  const letter = add(group, (m) => {
    m.box(0.46, 0.012, 0.31, 0, 0, 0, '#fbf5e6').rod([-0.22, 0.014, -0.145], [0, 0.014, 0.02], 0.004, '#cbb98c', 0.004, 4).rod([0.22, 0.014, -0.145], [0, 0.014, 0.02], 0.004, '#cbb98c', 0.004, 4).cylinder(0.034, 0.034, 0.014, 0, 0.006, 0.02, RED, 14);
    for (let i = 0; i < 10; i++) m.box(0.03, 0.014, 0.018, -0.2 + i * 0.045, 0, 0.146, i % 2 ? '#2a5f9e' : RED).box(0.03, 0.014, 0.018, -0.2 + i * 0.045, 0, -0.146, i % 2 ? RED : '#2a5f9e');
  });
  const capsule = new THREE.Group();
  const shells = [-1, 1].map((side) => {
    const half = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.44, 24, 1, true, side > 0 ? 0 : Math.PI, Math.PI).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xa9f2ff, emissive: 0x2fc4e0, emissiveIntensity: 0.55, roughness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }));
    half.add(glass);
    capsule.add(half);
    return half;
  });
  const caps = [-1, 1].map((side) => add(capsule, (m) => {
    const end: [number, number][] = [[0.004, -0.115], [0.055, -0.105], [0.105, -0.07], [0.136, -0.015], [0.142, 0.02]];
    xLathe(m, side < 0 ? end : end.map(([r, x]): [number, number] => [r, -x]).reverse(), 0, 0, 0, WHITE, 28);
    xLathe(m, side < 0 ? [[0.144, -0.004], [0.146, 0.014], [0.144, 0.03]] : [[0.144, -0.03], [0.146, -0.014], [0.144, 0.004]], 0, 0, 0, GOLD, 28);
  }));
  // Inside it the letter is a roll of airmail paper
  const scroll = add(group, (m) => {
    xLathe(m, [[0.004, -0.17], [0.052, -0.17], [0.052, 0.17], [0.004, 0.17]], 0, 0, 0, '#fbf5e6', 20);
    for (const x of [-0.145, -0.115, 0.115, 0.145]) xLathe(m, [[0.0535, x - 0.01], [0.0535, x + 0.01]], 0, 0, 0, Math.abs(x) > 0.13 ? RED : '#2a5f9e', 20);
    xLathe(m, [[0.055, -0.018], [0.055, 0.018]], 0, 0, 0, RED, 20);
  });
  const core = flare(capsule, CYAN, 1.1, 0, 0, 0);
  group.add(capsule);

  /* the pit it comes out of */
  const pitAt = H(5.05, 0.02, 4.1);
  const pit = new THREE.Group();
  pit.position.copy(pitAt);
  pit.rotation.y = home.rotation.y;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(PIT, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x061014 }));
  hole.position.y = 0.075;
  const rim = new THREE.Mesh(new THREE.RingGeometry(PIT * 0.86, PIT, 40).rotateX(-Math.PI / 2), glowing(CYAN, 0));
  rim.position.y = 0.09;
  add(pit, pitRing, 0, 0.06, 0);
  const lids = [1, -1].map((side) => {
    // Each half hangs on its outer edge, and swings down
    const hinge = new THREE.Group();
    hinge.position.set(side * PIT, 0.11, 0);
    add(hinge, pitLid, -side * PIT).rotation.y = side > 0 ? 0 : Math.PI;
    pit.add(hinge);
    return { hinge, side };
  });
  const shine = new THREE.Mesh(new THREE.CylinderGeometry(PIT * 0.95, PIT * 0.8, 2.4, 28, 1, true).translate(0, 1.2, 0), new THREE.ShaderMaterial({
    uniforms: { uShow: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying float vUp; void main() { vUp = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uShow; varying float vUp; void main() { gl_FragColor = vec4(vec3(0.35, 0.86, 1.0) * uShow * pow(1.0 - vUp, 2.0) * 0.4, 1.0); }',
  }));
  pit.add(hole, rim, shine);
  group.add(pit);
  const base = home.rotation.y;

  /* the race */
  const mail = H(4.1, 1.03, 5.66);
  const float = H(4.25, 1.75, 6.0);
  const hover = H(4.25, 2.62, 6.0);
  const RACE = 8.4;
  const middle = (JET_HATCH.from + JET_HATCH.to) / 2;
  const line3 = new THREE.CatmullRomCurve3([
    hover, H(6.4, 3.9, 5.4), v3(-25, 5.3, 8), v3(-15, 6.5, 10.4), v3(-4.5, 6.5, 12.8), v3(4.5, 6.6, 16.5), v3(10.5, 6.8, 24), v3(11.5, 7.8, 34), v3(9, 9.2, 44), v3(8.6, 9.9, 53), v3(13, 9.2, 62), v3(24, 8.2, 69),
A(WAITS.x - 20, 7.2, 6.5), A(WAITS.x - 11.5, 5.8, 14), A(WAITS.x - 5.5, 4.6, 18.5), A(WAITS.x + middle, 4.1, 19.2),
  ], false, 'centripetal');
  const SWAP = 1.5;
  const way = new Way(line3, (s, long) => {
    const start = Math.sqrt(0.5 + 2 * 6.5 * s);
    const stop = Math.sqrt(0.3 + 2 * 3.6 * (long - s));
    // Quick, but slower round the tower than on the open ground
    return Math.min(start, stop, lerp(14, 16.5, smoothstep(s, long * 0.5, long * 0.72)));
  });
  const JOIN = RACE + way.lasts;
  const DROP = JOIN + SWAP;

  /* the jet */
  const jet = new THREE.Group();
  jet.rotation.order = 'YZX';
  add(jet, jetBody);
  const gear = add(jet, jetGear);
  const fans = [-1, 1].map((side) => add(jet, jetFan, JET_ENGINE[0] - 0.52, JET_ENGINE[1], side * JET_ENGINE[2]));
  const flaps = [-1, 1].map((side) => add(jet, jetFlap, 0.72, 0.985, side * 1.4));
  add(jet, (m) => jetHatch(m, 'hole'));
  const edge = add(jet, (m) => jetHatch(m, 'rim'));
  const lit = glowing(CYAN, 0.9);
  edge.traverse((o) => o instanceof THREE.Mesh && (o.material = lit));
  const doors = ([1, -1] as const).map((side) => {
    const hinge = new THREE.Group();
    hinge.position.set(0, JET_HATCH.y, side * JET_HATCH.z);
    const door = add(hinge, (m) => jetHatch(m, side), 0, -JET_HATCH.y, -side * JET_HATCH.z);
    door.traverse((o) => o instanceof THREE.Mesh && (o.material = Object.assign((o.material as THREE.Material).clone(), { side: THREE.DoubleSide, onBeforeCompile: (o.material as THREE.Material).onBeforeCompile, customProgramCacheKey: (o.material as THREE.Material).customProgramCacheKey })));
    jet.add(hinge);
    return { hinge, side };
  });
  const mouth = flare(jet, CYAN, 1.9, middle, 1.86, 0);
  const lamps = [flare(jet, 0xff4338, 0.95, 1.2, 1.4, 4.42), flare(jet, 0x49ff8b, 0.95, 1.2, 1.4, -4.42), flare(jet, 0xfff3d6, 2.4, -3.3, 0.55, 0), flare(jet, 0xffb35c, 1.3, 3.55, 1.5, 0.92), flare(jet, 0xffb35c, 1.3, 3.55, 1.5, -0.92)];
  const under = new THREE.Mesh(new THREE.PlaneGeometry(11, 9).rotateX(-Math.PI / 2), shadow.material.clone());
  group.add(jet, under);

  // How high the jet is, worked out once in small steps
  const STEP = 0.02;
  const speedAt = (r: number) => WAITS.top * smoothstep(r, 0, WAITS.ramp);
  const alongAt = (r: number) => {
    const k = clamp(r / WAITS.ramp, 0, 1);
    return WAITS.top * (WAITS.ramp * (k ** 3 - k ** 4 / 2) + Math.max(0, r - WAITS.ramp));
  };
  const climb = (r: number) => 0.46 * smoothstep(r, 3.4, 5.8) * (1 - 0.94 * smoothstep(r, 9, 13));
  const heights = [0];
  for (let r = 0; r < 40; r += STEP) heights.push(heights[heights.length - 1]! + Math.tan(climb(r)) * speedAt(r) * STEP);
  const heightAt = (r: number) => {
    const i = clamp(r / STEP, 0, heights.length - 2);
    return lerp(heights[Math.floor(i)]!, heights[Math.floor(i) + 1]!, i % 1);
  };
  /** The jet's place, counted from the moment the capsule starts to go down. */
  const jetAt = (s: number, into = v3(0, 0, 0)) => into.copy(A(WAITS.x - alongAt(s - ROLL), 0.1 + heightAt(s - ROLL), 19.2));
  let through: number = ROLL;
  while (heightAt(through - ROLL) < CLOUDS) through += 0.05;

  const wakes = [new Trail(30, 0.42, 0xffffff, THREE.NormalBlending), new Trail(30, 0.42, 0xffffff, THREE.NormalBlending)];
  const high = buildHeights();
  const puff = puffPicture();
  const puffs = new THREE.Group();
  let dice = 5;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (LIGHT ? 26 : 46); i++) {
    const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, opacity: 0, depthWrite: false, fog: false, rotation: (random() - 0.5) * 0.7 }));
    const s = through - 1.2 + random() * 13;
    const side = (random() - 0.5) * 120;
    p.position.copy(jetAt(s)).setY(CLOUDS - 4 + random() * 7);
    p.position.z += Math.abs(side) < 7 && s > through + 1 ? side * 4 : side;
    const size = 16 + random() * 26;
    p.scale.set(size * 1.7, size, 1);
    p.renderOrder = 3;
    puffs.add(p);
  }
  group.add(...wakes.map((t) => t.mesh), high.dome, high.deck, puffs);

  /* ---------- the clock ---------- */

  const cues: DeliveryCues = short
    ? { scan: 3.9, lock: 6.6, go: RACE, wait: 1e6, roll: 1e6, drop: 1e6, shut: 1e6, up: 1e6, clouds: 1e6, words: RACE + 2, end: RACE + 7.5 }
    : { scan: 3.9, lock: 6.6, go: RACE, wait: JOIN - 2.2, roll: DROP + ROLL - 0.8, drop: DROP, shut: DROP + IN, up: DROP + ROLL + 0.6, clouds: DROP + through - 0.6, words: DROP + through + 2.6, end: DROP + through + 13 };

  /* ---------- where things are ---------- */

  /** The drone's place, before anything else is decided about it. */
  const roughAt = (u: number, into: THREE.Vector3) => {
    if (u < RACE) {
      const [rise, over] = [soft(u, 1.3, 3.6), soft(u, 2.5, 4.5)];
      into.copy(pitAt).setY(pitAt.y - 1.3 + 3.5 * rise).lerp(hover, over);
      into.y += Math.sin(u * 2.2) * 0.03 * over * (1 - soft(u, RACE - 1.4, RACE));
      return into;
    }
    if (short) {
      const k = u - RACE;
      return into.copy(hover).add(v3(3.4 * k * k, 3 * k * k + 0.3 * k ** 3, 0.9 * k * k));
    }
    if (u <= JOIN) return way.at(way.far(u - RACE), into);
    // It stands still over the hatch while the capsule goes down. Then it climbs and flies off
    const s = u - DROP;
    jetAt(Math.min(s, 0), into).addScaledVector(west, -middle);
    into.y += lerp(4, 3.1, soft(s, -SWAP, 0)) + Math.sin(u * 2.2) * 0.025 * soft(s, -SWAP, 0) * (1 - soft(s, LEAVE, LEAVE + 1));
    const off = Math.max(0, s - LEAVE);
    const on = off ** 3 / (off + 1.2);
    into.addScaledVector(west, -2.6 * on).add(v3(0, 1.5 * on, -0.5 * off * on));
    return into;
  };

  // Every movement is worked out beforehand and evened out, so nothing starts, turns or stops with a jolt
  const RATE = 60;
  const even = (rough: Float32Array, wide: number, seconds: number) => {
    const n = rough.length / wide;
    const reach = Math.ceil(seconds * RATE * 2.6);
    const weights = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-(((i - reach) / (seconds * RATE)) ** 2) / 2));
    const sum = weights.reduce((a, b) => a + b, 0);
    const out = new Float32Array(rough.length);
    for (let i = 0; i < n; i++) for (let j = -reach; j <= reach; j++) {
      const from = clamp(i + j, 0, n - 1) * wide;
      for (let k = 0; k < wide; k++) out[i * wide + k]! += (rough[from + k]! * weights[j + reach]!) / sum;
    }
    return out;
  };
  const read = (all: Float32Array, wide: number, u: number, k: number) => {
    const at = clamp(u * RATE, 0, all.length / wide - 1.001);
    const i = Math.floor(at);
    return lerp(all[i * wide + k]!, all[(i + 1) * wide + k]!, at - i);
  };
  const GONE = short ? RACE + 5 : DROP + LEAVE + 5;
  const spot = v3(0, 0, 0);
  const route = new Float32Array(Math.ceil(GONE * RATE) * 3);
  for (let i = 0; i < route.length / 3; i++) roughAt(i / RATE, spot).toArray(route, i * 3);
  const calm = even(route, 3, 0.17);
  const droneAt = (u: number, into: THREE.Vector3) => into.set(read(calm, 3, u, 0), read(calm, 3, u, 1), read(calm, 3, u, 2));

  const [here, ahead, behind, look] = [v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0)];
  const turnOf = (d: THREE.Vector3) => Math.atan2(d.z, -d.x);
  /** How the drone lies in the air: which way it looks, how it leans into a turn, and how low its nose is. */
  const lie = (() => {
    const n = calm.length / 3;
    const rough = new Float32Array(n * 3);
    const hold = home.rotation.y + Math.PI * 0.5 - 0.35;
    let turn = hold;
    for (let i = 0; i < n; i++) {
      const u = i / RATE;
      droneAt(u, here);
      droneAt(u + 0.1, ahead);
      droneAt(Math.max(0, u - 0.1), behind);
      const v = ahead.clone().sub(behind).divideScalar(0.2);
      const bend = ahead.add(behind).addScaledVector(here, -2).divideScalar(0.01);
      const flat = Math.hypot(v.x, v.z);
      const go = soft(u, RACE - 1.5, RACE + 0.6);
      // Standing still, it keeps looking where it looked
      const to = go === 0 ? hold : u < RACE + 0.6 ? turnOf(way.along(2)) : flat > 1.2 ? turnOf(v) : turn;
      const wish = lerp(hold, hold + Math.atan2(Math.sin(to - hold), Math.cos(to - hold)), go);
      turn += Math.atan2(Math.sin(wish - turn), Math.cos(wish - turn));
      const some = Math.max(flat, 0.5);
      rough[i * 3] = turn;
      rough[i * 3 + 1] = u < RACE ? 0 : clamp(((v.x * bend.z - v.z * bend.x) / some) * 0.024, -0.62, 0.62);
      rough[i * 3 + 2] = u < RACE ? -0.1 * soft(u, RACE - 1, RACE - 0.2) : clamp(0.008 * flat + ((v.x * bend.x + v.z * bend.z) / some) * 0.014, -0.2, 0.3);
    }
    return even(rough, 3, 0.24);
  })();

  const [p, q, near3] = [v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0)];
  /** The camera before it is evened out. One picture flows into the next, without a cut. */
  function film(u: number): Shot {
    const mix = (a: Shot, b: Shot, k: number): Shot => ({ at: a.at.clone().lerp(b.at, k), look: a.look.clone().lerp(b.look, k), lens: lerp(a.lens, b.lens, k), lean: lerp(a.lean, b.lean, k) });
    // A tall screen cuts off the sides, so there the camera stands further back
    const pull = (at: THREE.Vector3, to: THREE.Vector3, back = 1.45) => at.sub(to).multiplyScalar(tall ? back : 1).add(to);
    const garden = (): Shot => {
      const k = soft(u, 0, 6.6);
      const to = H(lerp(4.7, 4.35, k), lerp(1.1, 1.95, soft(u, 1.2, 4.4)), lerp(5.4, 5.9, k));
      const at = pull(H(lerp(8.8, 7.2, k), lerp(3.4, 4.5, k), lerp(11.8, 10, k)), to, 1.6);
      // Follows it into the sky, then comes back to the house
      if (short && u > RACE) to.lerp(droneAt(Math.min(u, RACE + 1.5), here), 0.85 * soft(u, RACE, RACE + 1.2) * (1 - soft(u, RACE + 1, RACE + 3.4)));
      return { at, look: to, lens: lerp(38, 33, k) + (tall ? 9 : 0), lean: 0 };
    };
    const chase = (): Shot => {
      const s = way.far(u - RACE);
      const far = tall ? 10 : 6.4;
      // It follows an average of the way, so it cuts the corners a little
      const mean = (from: number, to: number) => {
        const sum = v3(0, 0, 0);
        for (let i = 0; i <= 8; i++) sum.add(way.at(lerp(from, to, i / 8), near3));
        return sum.divideScalar(9);
      };
      const at = mean(s - far - 4, s - far + 4);
      if (s < far) at.addScaledVector(way.along(0), s - far);
      at.y += tall ? 3.2 : 2.3;
      look.copy(mean(s, s + 8));
      way.along(Math.max(0, s - 2), ahead);
      way.along(Math.min(way.long, s + 2), behind);
      let bend = turnOf(behind) - turnOf(ahead);
      bend = Math.atan2(Math.sin(bend), Math.cos(bend));
      // Towards the end it looks at the jet as well
      const both = soft(u, JOIN - 3, JOIN - 0.6);
      // It keeps an eye on the drone, most of all at the start and on a narrow screen
      look.lerp(droneAt(u, near3), tall ? 0.95 : 0.55);
      const to = look.clone().lerp(jetAt(u - DROP).add(v3(0, 1.4, 0)), both * 0.22);
      at.y += both * 0.7;
      return { at, look: to, lens: lerp(46, 56, smoothstep(s, 0, 24)) - 8 * both, lean: clamp(bend * 0.13, -0.1, 0.1) };
    };
    if (short || u < RACE - 0.4) return garden();
    if (u < RACE + 2.8) {
      const shot = mix(garden(), chase(), soft(u, RACE - 0.4, RACE + 2.8));
      shot.look.lerp(droneAt(u, near3), 0.8 * soft(u, RACE - 0.4, RACE + 0.8) * (1 - soft(u, RACE + 1.6, RACE + 2.8)));
      return shot;
    }
    if (u < JOIN - 3.4) return chase();
    // Beside the jet, from the sea's side, with the airport behind it
    const s = u - DROP;
    const r = s - ROLL;
    const j = jetAt(s).clone();
    const steep = climb(r);
    const frame = (x: number, y: number, z: number, lx: number, ly: number, lens: number, back?: number): Shot => {
      const to = j.clone().add(v3(0, ly, 0)).addScaledVector(west, lx);
      return { at: pull(j.clone().addScaledVector(west, x).add(v3(0, y, z)), to, back), look: to, lens, lean: 0 };
    };
    const close = frame(3.9 - s * 0.22, 4.6 - 0.1 * s, 7.4 - 0.12 * s, 0.4, 2.4, 35);
    if (s < 0.6) {
      const shot = mix(chase(), close, soft(s, -SWAP - 3.4, 0.6));
      // On the way over it keeps the drone in the picture
      shot.look.lerp(droneAt(u, near3), 0.75 * soft(s, -SWAP - 3.4, -SWAP - 1.6) * (1 - soft(s, -SWAP - 0.4, 0.6)));
      return shot;
    }
    if (r < -0.6) return close;
    // Low behind the wing for the take-off, then up with it
    const rear = frame(-9.6 + 0.5 * Math.max(0, r - 2.5), 1.7 - 2.2 * Math.sin(steep) * smoothstep(r, 4, 6.8), 6.2, 1.6, 1.5 + 1.2 * Math.sin(steep), 44, 1.7);
    if (r < 3.6) return mix(close, rear, soft(r, -0.6, 3.6));
    const over = Math.max(0, s - through);
    const swing = -0.62 + over * 0.022;
    const glide = frame(Math.sin(swing) * 13.5, 2.1 + 0.05 * over, Math.cos(swing) * 13.5, 0.4, 1.7, 40, 1.9);
    return mix(rear, glide, soft(s, through + 0.2, through + 5));
  }
  const reel = (() => {
    const n = Math.ceil((cues.end + 0.5) * RATE);
    const rough = new Float32Array(n * 8);
    for (let i = 0; i < n; i++) {
      const { at, look: to, lens, lean } = film(i / RATE);
      at.toArray(rough, i * 8);
      to.toArray(rough, i * 8 + 3);
      rough[i * 8 + 6] = lens;
      rough[i * 8 + 7] = lean;
    }
    return even(rough, 8, 0.42);
  })();
  const seen: Shot = { at: v3(0, 0, 0), look: v3(0, 0, 0), lens: 0, lean: 0 };
  function view(t: number): Shot {
    const k = (i: number) => read(reel, 8, t, i);
    seen.at.set(k(0), k(1), k(2));
    seen.look.set(k(3), k(4), k(5));
    return Object.assign(seen, { lens: k(6), lean: k(7) });
  }

  let turned = 0;
  let before = 0;

  let moment = 0;
  function set(t: number, night: number, camera: THREE.Camera, sky: THREE.Color, fog: THREE.Fog) {
    moment = t;
    const u = t;
    const eyeAt = camera.position;
    const s = u - DROP;

    // The ground opens, and closes behind it
    const open = soft(u, 0.6, 2) * (1 - soft(u, 4.2, 5.6));
    lids.forEach(({ hinge, side }) => (hinge.rotation.z = side * open * 1.7));
    pit.visible = u < RACE + 2;
    const ring = soft(u, 0.2, 0.8) * (1 - soft(u, 5, 6.2));
    (rim.material as THREE.MeshBasicMaterial).opacity = ring * (0.65 + 0.35 * Math.sin(u * 9));
    shine.material.uniforms.uShow!.value = open * (0.7 + 0.5 * night);
    shine.visible = hole.visible = open > 0.001;

    // The drone
    droneAt(u, here);
    const flying = u >= RACE;
    drone.visible = u > 1.2 && (short ? u < RACE + 4 : s < LEAVE + 5);
    drone.position.copy(here);
    drone.rotation.set(read(lie, 3, u, 1), read(lie, 3, u, 0), read(lie, 3, u, 2));
    const grip = Math.max(1 - soft(u, 6.9, 7.7), short ? 0 : soft(s, -0.5, 0.1) * (1 - soft(s, LEAVE, LEAVE + 1)));
    claws.forEach(({ claw, side }) => (claw.rotation.x = -side * 0.85 * grip * soft(u, 3.8, 5)));
    turned += clamp(t - before, 0, 0.1) * 46;
    before = t;
    const power = soft(u, 1, 2);
    spins.forEach(({ part, blur }, i) => {
      part.rotation.x = turned * (i % 2 ? 1 : -1);
      blur.material.opacity = 0.2 * power;
    });
    // Steady lamps on its arms, and now and then a flash
    lights.forEach((l) => (l.material.opacity = (0.35 + 0.4 * night + (u % 1.4 < 0.1 ? 0.5 : 0)) * power));
    shadow.visible = drone.visible && here.y < 9 && (!flying || s < LEAVE + 1.5);
    const lower = !short && s > -0.8 && s < LEAVE + 0.6 ? jetAt(s, near3).y + 1.72 : 0.21;
    shadow.position.set(here.x, lower, here.z);
    (shadow.material as THREE.MeshBasicMaterial).opacity = 0.42 * smoothstep(u, 2, 3) * clamp(1 - (here.y - lower) / 9, 0, 1) * (1 - 0.5 * night);

    // The letter slides out of the box and lies still in the air while the light goes over it
    const out = soft(u, 3.5, 4.5);
    const lift = soft(u, 3.9, 5.2);
    const taken = soft(u, 6, 6.9);
    letter.visible = u > 3.5 && taken < 0.62;
    capsule.visible = u > 5.8 && (short ? u < RACE + 4 : s < IN + 0.9);
    scroll.visible = taken > 0.25 && capsule.visible;
    const scan = smoothstep(u, 4.8, 5.2) * (1 - smoothstep(u, 6, 6.4));
    const sweep = Math.sin((u - 4.8) * 5) * 0.17;
    p.copy(mail).lerp(q.copy(mail).add(H(0, 0, 0.55).sub(H(0, 0, 0))), out).lerp(float, lift);
    p.y += Math.sin(u * 3.1) * 0.02 * lift;
    beam.visible = line.visible = scan > 0.01;
    if (beam.visible) {
      const [cos, sin] = [Math.cos(base), Math.sin(base)];
      beam.position.copy(here).add(near3.set(0, -0.3, 0));
      const down = beam.position.y - p.y - 0.02;
      beam.scale.set(1, down, 1);
      beam.rotation.set(0, base, 0);
      const across = sweep * Math.cos(TILT);
      beam.rotation.x = -Math.atan2(across, down);
      line.position.copy(p).add(near3.set(sin * across, 0.03 - sweep * Math.sin(TILT), cos * across));
      line.rotation.y = base;
      beam.material.opacity = 0.5 * scan;
      line.material.opacity = scan;
    }
    letter.position.copy(p);
    // It shows its face to the visitor
    letter.rotation.set(TILT * lift * (1 - taken), base, 0, 'YXZ');

    // The capsule: two halves of light close round it, and the ends lock
    drone.updateMatrixWorld();
    const held = near3.set(0, HOLD / SIZE, 0);
    drone.localToWorld(held);
    if (u < 7.6) capsule.position.copy(p).lerp(held, soft(u, 6.6, 7.5));
    else capsule.position.copy(held);
    // Down into the hatch on its line, and the line goes up again without it
    cable.visible = hook.visible = !short && s > 0 && s < IN + 1;
    if (!short && s > 0) {
      const floor = jetAt(0, q).y + 1.22;
      capsule.position.y = lerp(held.y, floor, soft(s, 0.1, IN));
      const top = here.y - 0.12 * SIZE;
      const end = lerp(capsule.position.y + 0.15, top, soft(s, IN + 0.15, IN + 1));
      cable.position.set(here.x, top, here.z);
      cable.scale.y = Math.max(0.001, top - end);
      hook.position.set(here.x, end, here.z);
    }
    const along = soft(u, 6.6, 7.5);
    const facing = base + Math.atan2(Math.sin(drone.rotation.y - base), Math.cos(drone.rotation.y - base)) * along;
    if (along < 1) capsule.rotation.set(0, facing, 0, 'YZX');
    else capsule.rotation.copy(drone.rotation);
    const shut = soft(u, 6, 6.8);
    shells.forEach((half, i) => {
      half.position.z = (i ? 1 : -1) * 0.34 * (1 - shut);
      ((half.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 0.36 * shut;
    });
    caps.forEach((cap, i) => {
      cap.position.x = (i ? 1 : -1) * (0.215 + 0.4 * (1 - soft(u, 6, 6.95)));
      cap.scale.setScalar(Math.max(0.001, soft(u, 5.8, 6.4)));
    });
    // The paper rolls itself up, and the roll goes into the capsule
    letter.scale.set(lerp(1, 0.74, taken), 1 + taken * 5, 1 - 0.95 * smoothstep(taken, 0, 0.6));
    scroll.position.copy(capsule.position);
    scroll.rotation.copy(capsule.rotation);
    const full = smoothstep(taken, 0.25, 0.75);
    scroll.scale.set(lerp(1.3, 1, full), 0.15 + 0.85 * full, 0.15 + 0.85 * full);
    const click = Math.exp(-(((u - 6.95) / 0.2) ** 2));
    core.material.opacity = shut * (0.3 + 0.25 * night) + click * 0.7 + 0.2 * smoothstep(s, -0.4, 0);
    core.scale.setScalar(1 + click * 1.4);

    // The jet
    jet.visible = !short && u > RACE + 1;
    if (jet.visible) {
      jetAt(s, jet.position);
      const r = s - ROLL;
      const nose = Math.max(climb(r + 0.35), 0.13 * smoothstep(r, 2.6, 3.6) * (1 - smoothstep(r, 4.6, 5.8)));
      jet.rotation.set(0.05 * Math.sin(r * 0.8) * smoothstep(r, 6, 9), airport.rotation.y, -nose);
      const wheels = 1 - smoothstep(r, 5.4, 6.9);
      gear.visible = wheels > 0.02;
      gear.scale.y = Math.max(0.02, wheels);
      gear.position.y = (1 - wheels) * 1.1;
      flaps.forEach((f) => (f.rotation.z = -0.32 * (1 - smoothstep(r, 7, 8.8))));
      fans.forEach((f) => (f.rotation.x = turned * 0.8));
      const wide = soft(s, -3.6, -2) * (1 - soft(s, IN + 0.8, IN + 1.9));
      doors.forEach(({ hinge, side }) => (hinge.rotation.x = side * wide * 1.95));
      lit.opacity = wide * (0.6 + 0.4 * Math.sin(u * 14));
      const caught = Math.exp(-(((s - IN + 0.05) / 0.25) ** 2));
      mouth.material.opacity = 0.3 * wide + 0.7 * caught;
      mouth.scale.setScalar(1.6 + caught * 1.4);
      lamps.forEach((l, i) => (l.material.opacity = i < 2 ? 0.25 + 0.6 * night : i === 2 ? (0.5 + 0.5 * night) * (1 - smoothstep(r, 7, 9)) : 0.55 * smoothstep(r, -1, 1)));
      under.visible = jet.position.y < 16;
      under.position.set(jet.position.x, 0.19, jet.position.z);
      under.rotation.y = airport.rotation.y;
      (under.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - jet.position.y / 16) * (1 - 0.5 * night);
    } else under.visible = false;

    // Into the clouds, and out on top of them
    const cloud = high.u.uCloud.value.setRGB(0.8, 0.82, 0.84).lerp(NIGHT_CLOUD, night);
    const cover = short ? 0 : smoothstep(s, through - 3, through - 1);
    const inside = short ? 0 : smoothstep(eyeAt.y, CLOUDS - 9, CLOUDS - 1) * (1 - smoothstep(eyeAt.y, CLOUDS + 1.5, CLOUDS + 9));
    const above = short ? 0 : smoothstep(eyeAt.y, CLOUDS - 2, CLOUDS + 2);
    high.dome.visible = high.deck.visible = puffs.visible = cover > 0;
    if (cover > 0) {
      Object.assign(high.u.uShow, { value: cover });
      high.u.uNight.value = night;
      high.u.uIn.value = inside;
      high.dome.material.uniforms.uShow!.value = cover;
      high.dome.position.copy(eyeAt);
      high.deck.position.set(eyeAt.x, CLOUDS, eyeAt.z);
      puffs.children.forEach((o) => {
        const m = (o as THREE.Sprite).material;
        m.color.copy(cloud).multiplyScalar(1.12);
        m.opacity = cover * 0.8 * smoothstep(o.position.distanceTo(eyeAt), 5, 26) * (1 - inside);
      });
      sky.lerp(cloud, Math.max(inside, above));
      fog.color.copy(cloud);
      fog.near = fog.near * (2 / fog.near) ** inside;
      const clear = lerp(fog.far, 900, above);
      fog.far = clear * (12 / clear) ** inside;
    }
    wakes.forEach((wake, i) => wake.set(short ? 0 : 0.5 * smoothstep(s, through + 0.6, through + 2.4) * (1 - 0.55 * night), eyeAt, (k, into) => {
      jetAt(s - 0.13 - k * 1.5, into);
      into.y += JET_ENGINE[1];
      into.z += (i ? 1 : -1) * JET_ENGINE[2];
    }));
    return above;
  }

  return {
    group, cues, view, set,
    heard(camera) {
      const from = (o: THREE.Object3D, reach: number) => (o.visible ? 1 / (1 + (o.position.distanceTo(camera.position) / reach) ** 2) : 0);
      const t = moment;
      const fast = clamp((droneAt(t + 0.05, look).distanceTo(droneAt(t - 0.05, ahead)) * 10) / 16, 0, 1);
      const over = 1 - smoothstep(t, cues.end - 3, cues.end);
      return {
        drone: smoothstep(t, 0.9, 2.2) * from(drone, 8) * over,
        effort: fast,
        jet: short ? 0 : (0.3 + 0.7 * smoothstep(t, cues.roll, cues.roll + 3)) * from(jet, 16) * (1 - 0.5 * smoothstep(t, cues.clouds, cues.clouds + 3)) * over,
      };
    },
    dispose() {
      letGo(group);
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          for (const m of [o.material].flat() as THREE.Material[]) if (m instanceof THREE.ShaderMaterial || m instanceof THREE.MeshBasicMaterial) m.dispose();
        } else if (o instanceof THREE.Sprite) o.material.dispose();
      });
      spotMap.dispose();
      puff.dispose();
    },
  };
}
