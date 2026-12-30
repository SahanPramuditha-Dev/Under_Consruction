import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLACES, TARGETS, type Kind } from '../../range';
import { Bursts } from './bursts';

/*
 * The island of the target range, its targets, and what happens when one is hit. Everything is in metres, the pad is
 * the middle, and the sea is at 0. Whoever flies here (the Nightjar now, others later) only needs `targets`,
 * `ground` and `hit`.
 */

const { lerp, smoothstep } = THREE.MathUtils;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export interface Target {
  kind: Kind;
  /** Where it is now, at the middle of what has to be hit. */
  at: THREE.Vector3;
  standing: boolean;
  /** How much it still takes, how close a shot must come, and what it is worth. */
  holds: number;
  wide: number;
  points: number;
  /** Seconds it still stands frozen in the air. */
  frozen: number;
}
interface Inner extends Target { group: THREE.Group; whole: THREE.Object3D; wreck: THREE.Object3D | null; home: THREE.Vector3; round: number; turn: number }

/** Always the same chance, so the island looks the same every time. */
function chance(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
const HILLS = [[-46, 42, 36, 17], [58, 54, 30, 12], [-88, -30, 26, 9], [100, -40, 24, 10], [6, -62, 30, 5]] as const;
/** How high the island is at a place, or how deep the sea. */
export function ground(x: number, z: number) {
  const a = Math.atan2(z, x);
  const shore = 128 + Math.sin(a * 3 + 1) * 13 + Math.sin(a * 5 - 0.6) * 7 + Math.cos(a * 2) * 10;
  const far = Math.hypot(x, z * 1.16);
  const land = 1 - smoothstep(far, shore - 42, shore + 22);
  let y = -7 + land * 10.4;
  for (const [hx, hz, wide, high] of HILLS) y += high * Math.exp(-((x - hx) ** 2 + (z - hz) ** 2) / (wide * wide * 0.72)) * land;
  y += (Math.sin(x * 0.09 + 1.3) * Math.sin(z * 0.11) + Math.sin(x * 0.21 - z * 0.16) * 0.45) * 1.3 * land;
  // Level where the helicopter starts
  return lerp(y, 3.4, 1 - smoothstep(Math.hypot(x, z), 17, 34));
}

const sky = /* glsl */ `
  uniform vec3 sun; varying vec3 way;
  void main() {
    vec3 d = normalize(way);
    float up = max(d.y, 0.0);
    vec3 c = mix(vec3(1.0, 0.62, 0.36), vec3(0.62, 0.55, 0.66), smoothstep(0.0, 0.16, up));
    c = mix(c, vec3(0.18, 0.28, 0.50), smoothstep(0.10, 0.62, up));
    float near = max(dot(d, sun), 0.0);
    c += vec3(1.0, 0.55, 0.22) * (pow(near, 6.0) * 0.28 + pow(near, 60.0) * 0.5) + vec3(1.0, 0.86, 0.62) * smoothstep(0.9990, 0.9995, near) * 2.0;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const sea = /* glsl */ `
  uniform vec3 sun; uniform vec3 mist; uniform float time; varying vec3 at; varying float deep;
  void main() {
    vec3 look = normalize(cameraPosition - at);
    float far = length(cameraPosition - at);
    float calm = 1.0 - smoothstep(60.0, 420.0, far);
    vec2 p = at.xz;
    vec2 slope = vec2(cos(p.x * 0.33 + p.y * 0.12 + time * 1.1) + 0.6 * cos(p.x * 0.81 - p.y * 0.62 - time * 1.7), cos(p.y * 0.37 - p.x * 0.15 + time * 0.9) + 0.6 * cos(p.y * 0.93 + p.x * 0.48 + time * 1.5));
    vec3 n = normalize(vec3(-slope.x * 0.05 * (0.3 + calm), 1.0, -slope.y * 0.05 * (0.3 + calm)));
    vec3 water = mix(vec3(0.10, 0.42, 0.44), vec3(0.02, 0.10, 0.19), smoothstep(0.4, 6.0, deep));
    float bounce = pow(1.0 - max(dot(n, look), 0.0), 4.0);
    vec3 c = mix(water, vec3(0.72, 0.50, 0.45), clamp(bounce, 0.0, 0.75));
    c += vec3(1.0, 0.62, 0.32) * pow(max(dot(reflect(-look, n), sun), 0.0), 90.0) * 1.3;
    float wave = deep + 0.35 * sin(time * 0.8 + p.x * 0.06) + 0.16 * slope.x;
    c = mix(c, vec3(0.93, 0.90, 0.86), (1.0 - smoothstep(0.18, 0.55, abs(wave - 0.55))) * 0.8);
    c = mix(c, mist, smoothstep(240.0, 900.0, far));
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const MIST = new THREE.Color().setRGB(1, 0.62, 0.36);

/** Joins coloured shapes into one. */
class Shape {
  private all: THREE.BufferGeometry[] = [];
  add(g: THREE.BufferGeometry, colour: number, at: [number, number, number] = [0, 0, 0], turn: [number, number, number] = [0, 0, 0]) {
    const flat = (g.index ? g.toNonIndexed() : g).applyMatrix4(new THREE.Matrix4().compose(v3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), v3(1, 1, 1)));
    for (const name of Object.keys(flat.attributes)) if (name !== 'position') flat.deleteAttribute(name);
    flat.computeVertexNormals();
    const c = new THREE.Color(colour);
    const n = flat.attributes.position!.count;
    flat.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => [c.r, c.g, c.b][i % 3]!), 3));
    this.all.push(flat);
    return this;
  }
  box(w: number, h: number, d: number, colour: number, at?: [number, number, number], turn?: [number, number, number]) {
    return this.add(new THREE.BoxGeometry(w, h, d), colour, at, turn);
  }
  done() {
    return mergeGeometries(this.all);
  }
}
const [RED, CREAM, WOOD, STEEL, ORANGE, DARK, CHAR] = [0xc8321e, 0xf2eadb, 0x7a5636, 0x6e767e, 0xd9531e, 0x23272c, 0x1c1a19];

function board() {
  const s = new Shape();
  for (const x of [-1.7, 1.7]) s.box(0.24, 4.6, 0.24, WOOD, [-0.25, -1.4, x]).box(0.2, 3.6, 0.2, WOOD, [-1.2, -1.9, x], [0, 0, -0.62]);
  const rings = [[3, CREAM], [2.4, RED], [1.75, CREAM], [1.1, RED], [0.45, CREAM]] as const;
  rings.forEach(([r, c], i) => s.add(new THREE.CylinderGeometry(r, r, 0.24 + i * 0.05, 28), c, [0, 0, 0], [0, 0, Math.PI / 2]));
  return s.done();
}
/** The empty shell of an old armoured car, painted so that it is easy to see. */
function hulk(colour: number, belt: number) {
  const s = new Shape();
  s.box(6.4, 1.3, 3, colour, [0, 0, 0]).box(5.2, 0.6, 3.3, colour, [0, 0.8, 0]).add(new THREE.CylinderGeometry(1.1, 1.45, 1, 8), colour, [-0.3, 1.6, 0]);
  s.box(3.6, 0.3, 0.3, colour, [2.3, 1.7, 0]).box(0.5, 0.42, 0.42, belt, [4.1, 1.7, 0]).box(1.1, 0.06, 3.32, belt, [1.4, 1.13, 0]);
  for (const z of [-1.75, 1.75]) for (let i = 0; i < 4; i++) s.add(new THREE.CylinderGeometry(0.72, 0.72, 0.6, 12), DARK, [-2.3 + i * 1.55, -0.65, z], [Math.PI / 2, 0, 0]);
  return s.done();
}
function flyer() {
  const s = new Shape();
  s.add(new THREE.ConeGeometry(0.8, 4.6, 6), ORANGE, [0.4, 0, 0], [0, 0, -Math.PI / 2]);
  s.add(new THREE.ConeGeometry(2.6, 3.2, 3).scale(1, 1, 0.07), ORANGE, [-0.6, 0, 0], [Math.PI / 2, 0, -Math.PI / 2]);
  s.box(1.3, 1.3, 0.12, CREAM, [-1.9, 0.6, 0]).box(0.4, 0.08, 3.4, CREAM, [-1.5, 0.12, 0]);
  return s.done();
}
function raft() {
  const s = new Shape();
  s.box(6.4, 0.5, 6.4, WOOD, [0, -2.8, 0]);
  for (const x of [-2.6, 2.6]) for (const z of [-2.2, 0, 2.2]) s.add(new THREE.CylinderGeometry(0.55, 0.55, 1.8, 10), STEEL, [x, -3.2, z], [Math.PI / 2, 0, 0]);
  s.box(0.2, 5.4, 0.2, WOOD, [0, -0.2, 0]);
  for (let i = 0; i < 5; i++) s.box(0.12, 0.9, 4.4, i % 2 ? CREAM : RED, [0, -1.7 + i * 0.9, 0]).box(4.4, 0.9, 0.12, i % 2 ? CREAM : RED, [0, -1.7 + i * 0.9, 0]);
  return s.done();
}

export class Field {
  readonly scene = new THREE.Scene();
  readonly bursts = new Bursts();
  readonly sun = new THREE.DirectionalLight(0xffc48c, 3.1);
  readonly ground = ground;
  /** Called when a target falls. */
  fell: ((t: Target) => void) | null = null;
  private all: Inner[] = [];
  private junk: { dispose(): void }[] = [];
  private time = { value: 0 };
  private sock: THREE.Object3D;

  constructor(shadows: boolean) {
    const { scene, sun, junk } = this;
    const way = v3(-0.62, 0.3, -0.72).normalize();
    scene.fog = new THREE.Fog(MIST, 160, 900);
    scene.add(new THREE.HemisphereLight(0xb9c4e6, 0x6b5a45, 1.5), sun, sun.target, this.bursts.group);
    sun.position.copy(way).multiplyScalar(90);
    sun.castShadow = shadows;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 10, far: 200 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.12;

    const put = <G extends THREE.BufferGeometry, M extends THREE.Material>(g: G, m: M, into: THREE.Object3D = scene) => {
      const mesh = new THREE.Mesh(g, m);
      into.add(mesh);
      junk.push(g, m);
      return mesh;
    };
    const uniforms = { sun: { value: way }, time: this.time, mist: { value: MIST } };
    const dome = put(new THREE.SphereGeometry(1400, 24, 16), new THREE.ShaderMaterial({ uniforms, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: sky }));
    dome.renderOrder = -1;

    // The sea knows how deep it is, for the pale water and the foam along the shore
    const water = new THREE.PlaneGeometry(420, 420, 110, 110).rotateX(-Math.PI / 2);
    const deep = new Float32Array(water.attributes.position!.count);
    for (let i = 0; i < deep.length; i++) {
      const [x, z] = [water.attributes.position!.getX(i), water.attributes.position!.getZ(i)];
      deep[i] = -ground(x, z);
      // Its rim reaches the horizon
      if (Math.max(Math.abs(x), Math.abs(z)) > 209) water.attributes.position!.setXYZ(i, x * 6.5, 0, z * 6.5);
    }
    water.setAttribute('depth', new THREE.BufferAttribute(deep, 1));
    put(water, new THREE.ShaderMaterial({ uniforms, vertexShader: 'attribute float depth; varying vec3 at; varying float deep; void main() { at = (modelMatrix * vec4(position, 1.0)).xyz; deep = depth; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0); }', fragmentShader: sea })).frustumCulled = false;

    const plain = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, flatShading: true });
    const land = new THREE.PlaneGeometry(330, 330, 96, 96).rotateX(-Math.PI / 2);
    const rnd = chance(71);
    const p = land.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i) + (rnd() - 0.5) * 1.8, p.getZ(i) + (rnd() - 0.5) * 1.8];
      p.setXYZ(i, x, ground(x, z), z);
    }
    const island = land.toNonIndexed();
    land.dispose();
    island.computeVertexNormals();
    const colours: number[] = [];
    const [sand, grass, dry, rock, c] = [new THREE.Color(0xd8bd8c), new THREE.Color(0x64733f), new THREE.Color(0x8d8650), new THREE.Color(0x77706a), new THREE.Color()];
    const ip = island.attributes.position!;
    for (let i = 0; i < ip.count; i += 3) {
      const y = (ip.getY(i) + ip.getY(i + 1) + ip.getY(i + 2)) / 3;
      const steep = 1 - island.attributes.normal!.getY(i);
      c.copy(sand).lerp(dry, smoothstep(y, 1.6, 3)).lerp(grass, smoothstep(y + rnd() * 2, 3.6, 6)).lerp(rock, Math.max(smoothstep(steep, 0.08, 0.2), smoothstep(y, 14, 18)));
      c.multiplyScalar(0.92 + rnd() * 0.16);
      for (let k = 0; k < 3; k++) colours.push(c.r, c.g, c.b);
    }
    island.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
    put(island, plain).receiveShadow = true;

    this.plant(rnd, plain);
    // The pad, a hut without people, lamps, and tracks to the boards
    const home = new Shape();
    home.add(new THREE.CylinderGeometry(13, 13.6, 0.5, 40), 0x4a4e54, [0, 3.45, 0]).add(new THREE.TorusGeometry(10.4, 0.22, 4, 48), CREAM, [0, 3.72, 0], [Math.PI / 2, 0, 0]);
    home.box(1, 0.06, 7, CREAM, [-2, 3.73, 0]).box(1, 0.06, 7, CREAM, [2, 3.73, 0]).box(3.2, 0.06, 1, CREAM, [0, 3.73, 0]);
    home.box(9, 3.4, 5.4, 0x8a8578, [-21, 5, -14]).box(9.8, 0.4, 6.2, 0x3a3f45, [-21, 6.9, -14]).box(4.4, 1, 0.1, 0x9fd4e6, [-21, 5.4, -11.25]).box(3.4, 5, 3.4, 0x8a8578, [-24, 9, -14.6]).box(4, 1.3, 4, 0x9fd4e6, [-24, 11.8, -14.6]).box(4.6, 0.35, 4.6, ORANGE, [-24, 12.7, -14.6]);
    for (let i = 0; i < 6; i++) home.add(new THREE.CylinderGeometry(0.75, 0.75, 1.9, 10), i % 2 ? RED : 0x3d6d8a, [-13.5 - (i % 3) * 1.7, 4.4, -18 - (i > 2 ? 1.7 : 0)]);
    home.add(new THREE.CylinderGeometry(0.12, 0.16, 8, 8), CREAM, [15, 7.2, -11]);
    const camp = put(home.done(), plain);
    camp.castShadow = camp.receiveShadow = true;
    const cloth = new Shape();
    for (let i = 0; i < 4; i++) cloth.add(new THREE.CylinderGeometry(0.72 - i * 0.12, 0.6 - i * 0.12, 1, 10, 1, true), i % 2 ? CREAM : ORANGE, [0.5 + i, 0, 0], [0, 0, Math.PI / 2]);
    this.sock = put(cloth.done(), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 }));
    this.sock.position.set(15, 11, -11);

    // The targets share their shapes
    const shapes = { board: board(), hulk: hulk(ORANGE, CREAM), flyer: flyer(), raft: raft() };
    const burnt = hulk(CHAR, CHAR);
    junk.push(...Object.values(shapes), burnt);
    this.all = PLACES.map(({ kind, at: [x, z], wide = 0, high = 0 }, i) => {
      const rule = TARGETS[kind];
      const group = new THREE.Group();
      const whole = new THREE.Mesh(shapes[kind], plain);
      const wreck = kind === 'hulk' ? new THREE.Mesh(burnt, plain) : null;
      whole.castShadow = whole.receiveShadow = true;
      group.add(whole);
      if (wreck) group.add(wreck);
      scene.add(group);
      const y = kind === 'raft' ? 3.4 : Math.max(ground(x, z), 0) + (kind === 'board' ? 3.5 : kind === 'hulk' ? 1.4 : high);
      if (kind === 'hulk') group.rotation.y = i * 2.1;
      if (kind === 'board') group.rotation.y = Math.atan2(z, -x);
      return { kind, at: group.position, group, whole, wreck, home: v3(x, y, z), round: wide, turn: i * 1.9, standing: true, holds: rule.holds, wide: rule.wide, points: rule.points, frozen: 0 };
    });
    this.reset();
  }

  private plant(rnd: () => number, plain: THREE.Material) {
    const tree = new Shape().add(new THREE.CylinderGeometry(0.22, 0.4, 3, 6), WOOD, [0, 1.5, 0]).add(new THREE.ConeGeometry(2.3, 3.4, 7), 0x3f5a34, [0, 4, 0]).add(new THREE.ConeGeometry(1.6, 2.8, 7), 0x4d6a3b, [0, 5.8, 0]).done();
    const stone = new Shape().add(new THREE.DodecahedronGeometry(1), 0x7d766e).done();
    const m = new THREE.Matrix4();
    const scatter = (g: THREE.BufferGeometry, many: number, fits: (y: number) => boolean, size: () => THREE.Vector3) => {
      const mesh = new THREE.InstancedMesh(g, plain, many);
      for (let i = 0, tries = 0; i < many && tries < many * 60; tries++) {
        const [x, z] = [(rnd() - 0.5) * 270, (rnd() - 0.5) * 250];
        const y = ground(x, z);
        if (!fits(y) || Math.hypot(x, z) < 46 || PLACES.some(({ at, kind }) => kind !== 'flyer' && Math.hypot(x - at[0], z - at[1]) < 13)) continue;
        mesh.setMatrixAt(i++, m.compose(v3(x, y - 0.2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 6.3, 0)), size()));
      }
      this.scene.add(mesh);
      this.junk.push(g, mesh);
    };
    scatter(tree, 150, (y) => y > 4 && y < 13, () => v3(1, 1, 1).multiplyScalar(0.8 + rnd() * 0.8));
    scatter(stone, 90, (y) => y > -1.6 && (y < 2.6 || y > 11), () => v3(0.7 + rnd() * 1.8, 0.5 + rnd() * 1.1, 0.7 + rnd() * 1.8));
  }

  get targets(): readonly Target[] {
    return this.all;
  }
  get left() {
    return this.all.filter((t) => t.standing).length;
  }
  reset() {
    this.all.forEach((t) => {
      Object.assign(t, { standing: true, holds: TARGETS[t.kind].holds, frozen: 0 });
      t.whole.visible = t.group.visible = true;
      if (t.wreck) t.wreck.visible = false;
      t.group.position.copy(t.home);
    });
  }
  /** A shot that costs the target `harm`. True if it falls. */
  hit(target: Target, harm: number) {
    const t = target as Inner;
    if (!t.standing || harm <= 0) return false;
    t.holds -= harm;
    if (t.holds > 0.001) return false;
    t.standing = false;
    if (t.wreck) t.wreck.visible = true;
    t.whole.visible = false;
    this.bursts.blast(t.at, 1);
    this.bursts.pieces(t.at, t.kind === 'flyer' || t.kind === 'hulk' ? ORANGE : t.kind === 'raft' ? WOOD : CREAM);
    this.fell?.(t);
    return true;
  }
  /** Flyers near this place hang still for a while. */
  freeze(at: THREE.Vector3, wide = 70) {
    this.bursts.ring(at);
    for (const t of this.all) if (t.standing && t.at.distanceTo(at) < wide) t.frozen = 6;
  }
  step(dt: number) {
    this.time.value += dt;
    const s = this.time.value;
    this.sock.rotation.set(0, Math.sin(s * 0.5) * 0.3, -0.12 + Math.sin(s * 2.1) * 0.05);
    for (const t of this.all) {
      t.frozen = Math.max(0, t.frozen - dt);
      if (t.kind === 'raft') {
        t.group.position.y = t.home.y + Math.sin(s * 0.9 + t.turn) * 0.25;
        t.group.rotation.set(Math.sin(s * 0.8 + t.turn) * 0.04, t.turn, Math.cos(s * 0.7 + t.turn) * 0.04);
      }
      if (t.kind !== 'flyer' || !t.standing) continue;
      if (!t.frozen) t.turn += (dt * 17) / t.round;
      const a = t.turn;
      t.group.position.set(t.home.x + Math.cos(a) * t.round, t.home.y + Math.sin(a * 2) * 5, t.home.z + Math.sin(a) * t.round);
      t.group.rotation.set(t.frozen ? Math.sin(s * 9) * 0.1 : 0.35, -a - Math.PI / 2, 0, 'YXZ');
      // Smoke in the sky makes them easy to find
      if (!t.frozen && Math.floor(s * 7) !== Math.floor((s - dt) * 7)) this.bursts.smoke(t.at, 0xffb08a, 1.4, 1.8, 0.4);
    }
    this.bursts.step(dt, ground);
  }
  /** Shadows are only drawn round this place. */
  follow(at: THREE.Vector3) {
    this.sun.target.position.copy(at);
    this.sun.position.set(-0.62, 0.3, -0.72).normalize().multiplyScalar(90).add(at);
  }
  dispose() {
    this.bursts.dispose();
    this.sun.shadow.dispose();
    this.junk.forEach((x) => x.dispose());
  }
}
