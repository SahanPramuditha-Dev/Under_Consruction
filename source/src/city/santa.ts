import * as THREE from 'three';
import { homeFinish, GOLD } from './furniture';
import { atOnce, Massing } from './massing';
import { finished } from './surfaces';

const COAT = '#8b5e3c';
const RED = '#d42a2f';
const WHITE = '#f4f7fb';
/** Where each reindeer runs, in pairs in front of the sleigh. */
const TEAM = [0, 1, 2].flatMap((pair) => [-0.52, 0.52].map((x) => ({ x, y: 0.3 + pair * 0.1, z: 3 + pair * 1.75, late: pair * 0.9 + (x > 0 ? 0.55 : 0) })));
const LEGS = [[-0.12, 0.36, 0], [0.12, 0.36, 0.5], [-0.12, -0.34, 2.9], [0.12, -0.34, 3.4]] as const;

export interface Sleigh {
  group: THREE.Group;
  /** Moves everything to how it looks at a moment. `effort` is 1 at full gallop and less while they hover. */
  pose(seconds: number, effort: number, wave: number): void;
  /** Holds something up in his hand, on the other side, instead of waving. */
  carry(on: boolean): void;
  /** Where that hand is, in the city. */
  hand(into: THREE.Vector3): THREE.Vector3;
}

/** The sleigh flies towards +z. The reindeer share their parts, so the whole team is only a few drawings. */
export function buildSleigh(dress: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial = (m) => m): Sleigh {
  const group = new THREE.Group();
  const paint = dress(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0xffffff, emissiveIntensity: 0 })));
  const shape = (build: (m: Massing) => void) => {
    const m = new Massing(homeFinish);
    build(m);
    return atOnce(() => (m.build(paint, paint).children[0] as THREE.Mesh).geometry);
  };

  const cart = new THREE.Group();
  cart.add(new THREE.Mesh(shape((m) => {
    m.of('gloss').soft(1.3, 0.55, 2.2, 0, 0.45, 0, '#c4252b', 0.4).soft(1.3, 1, 0.3, 0, 0.7, -0.95, '#c4252b', 0.4).box(1.36, 0.08, 2.1, 0, 0.98, 0.05, GOLD);
    for (const x of [-0.55, 0.55]) m.of('metal').tube([[x, 0.12, -1.3], [x, 0.1, 0.9], [x, 0.3, 1.45], [x, 0.7, 1.45]], 0.05, GOLD).rod([x, 0.12, -0.6], [x, 0.5, -0.6], 0.035, GOLD).rod([x, 0.12, 0.6], [x, 0.5, 0.6], 0.035, GOLD);
    // A full sack, with a few presents looking out
    m.of('fabric').globe(0.55, 0, 1.25, -0.55, '#8a5a34').rod([0, 1.6, -0.55], [0.05, 1.95, -0.6], 0.2, '#8a5a34', 0.26).of('paint').box(0.3, 0.3, 0.3, 0.38, 1.35, -0.6, '#2f7a4b').box(0.32, 0.06, 0.32, 0.38, 1.47, -0.6, GOLD).box(0.26, 0.34, 0.26, -0.38, 1.4, -0.5, '#3f6fc0').box(0.28, 0.36, 0.06, -0.38, 1.4, -0.5, WHITE);
  }), paint));
  const santa = new THREE.Group();
  santa.position.set(0, 1, 0.3);
  santa.add(new THREE.Mesh(shape((m) => {
    m.of('fabric').globe(0.44, 0, 0.22, 0, RED).of('paint').cylinder(0.45, 0.45, 0.09, 0, 0.1, 0, '#2b2f36', 18).box(0.14, 0.11, 0.05, 0, 0.09, 0.44, GOLD);
    m.globe(0.23, 0, 0.8, 0.02, '#d9a07c').globe(0.045, 0, 0.8, 0.25, '#c9705a').of('fabric').globe(0.2, 0, 0.66, 0.13, WHITE).globe(0.13, -0.1, 0.74, 0.16, WHITE).globe(0.13, 0.1, 0.74, 0.16, WHITE);
    m.of('gloss').globe(0.026, -0.08, 0.87, 0.23, '#2b2f36').globe(0.026, 0.08, 0.87, 0.23, '#2b2f36');
    m.of('fabric').cylinder(0.24, 0.25, 0.09, 0, 0.92, 0, WHITE, 18).rod([0, 0.98, 0], [0.12, 1.38, -0.18], 0.22, RED, 0.03).globe(0.08, 0.13, 1.39, -0.2, WHITE);
    // The hand that holds the reins
    m.rod([-0.34, 0.42, 0.05], [-0.28, 0.2, 0.5], 0.12, RED, 0.1).globe(0.12, -0.28, 0.19, 0.52, WHITE).globe(0.09, -0.27, 0.18, 0.6, '#2b2f36');
  }), paint));
  const arm = new THREE.Group();
  arm.position.set(0.34, 0.45, 0.02);
  arm.add(new THREE.Mesh(shape((m) => m.of('fabric').rod([0, 0, 0], [0.12, 0.5, 0.05], 0.12, RED, 0.1).globe(0.12, 0.13, 0.52, 0.05, WHITE).globe(0.1, 0.15, 0.62, 0.05, '#2b2f36')), paint));
  santa.add(arm);
  cart.add(santa);
  group.add(cart);

  const copies = (g: THREE.BufferGeometry, n: number) => {
    const mesh = new THREE.InstancedMesh(g, paint, n);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    group.add(mesh);
    return mesh;
  };
  const bodies = copies(shape((m) => m.of('fabric').pillow(0.36, 0.42, 1, 0, 0, 0, COAT, 0, 0.5).globe(0.09, 0, 0.12, -0.5, WHITE).of('gloss').box(0.4, 0.07, 0.12, 0, 0.02, 0.2, '#b5262b').globe(0.05, 0, -0.18, 0.28, GOLD)), 6);
  const heads = copies(shape((m) => {
    m.of('fabric').rod([0, 0, 0], [0, 0.4, 0.2], 0.12, COAT, 0.09).pillow(0.2, 0.2, 0.42, 0, 0.45, 0.34, COAT, 0.2, 0.5).of('gloss').globe(0.045, 0, 0.42, 0.55, '#2b2f36').globe(0.024, -0.09, 0.52, 0.34, '#1b1d20').globe(0.024, 0.09, 0.52, 0.34, '#1b1d20');
    for (const e of [-1, 1]) m.of('fabric').rod([e * 0.08, 0.52, 0.2], [e * 0.24, 0.58, 0.14], 0.05, COAT, 0.015, 6).of('wood').tube([[e * 0.06, 0.55, 0.2], [e * 0.25, 0.8, 0.1], [e * 0.22, 1.05, 0.2]], 0.025, '#d9c29a').rod([e * 0.22, 0.77, 0.12], [e * 0.36, 0.92, 0.26], 0.02, '#d9c29a').rod([e * 0.24, 0.92, 0.15], [e * 0.34, 1.05, 0.05], 0.016, '#d9c29a');
  }), 6);
  const thighs = copies(shape((m) => m.of('fabric').rod([0, 0.04, 0], [0, -0.34, 0], 0.085, COAT, 0.05, 8)), 24);
  const shins = copies(shape((m) => m.of('fabric').rod([0, 0.02, 0], [0, -0.3, 0], 0.048, '#74492d', 0.035, 7).of('gloss').rod([0, -0.29, 0], [0, -0.36, 0.02], 0.045, '#2b2f36', 0.05, 7)), 24);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3a30, toneMapped: false }));
  group.add(nose);

  const REIN = 14;
  const rein = new Float32Array(2 * REIN * 2 * 3);
  const reins = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(rein, 3)), new THREE.LineBasicMaterial({ color: 0x6b3d22 }));
  reins.frustumCulled = false;
  group.add(reins);

  const [root, part, limb, foot] = [0, 1, 2, 3].map(() => new THREE.Object3D()) as [THREE.Object3D, THREE.Object3D, THREE.Object3D, THREE.Object3D];
  const place = (o: THREE.Object3D, under: THREE.Matrix4 | null, into: THREE.InstancedMesh, i: number) => {
    o.updateMatrix();
    if (under) o.matrix.premultiply(under);
    into.setMatrixAt(i, o.matrix);
    return o.matrix;
  };
  const tip = new THREE.Vector3();
  let carrying = false;
  /** How far into their gallop they are. It adds up, so a change of pace never makes the legs jump. */
  let [stride, posed] = [0, 0];
  return {
    group,
    carry(on) {
      carrying = on;
      santa.scale.x = on ? -1 : 1;
    },
    hand: (into) => arm.localToWorld(into.set(0.15, 0.62, 0.05)),
    pose(s, effort, wave) {
      stride += THREE.MathUtils.clamp(s - posed, 0, 0.1) * (4.2 + effort * 3.6);
      posed = s;
      TEAM.forEach(({ x, y, z, late }, i) => {
        const beat = stride + late;
        // The back rises and falls, and tips forwards and back, with every leap
        root.position.set(x, y + 0.55 + Math.sin(beat) * 0.13 * (0.35 + effort * 0.65), z + Math.cos(beat) * 0.05);
        root.rotation.set(Math.cos(beat) * 0.17 * (0.3 + effort * 0.7), 0, Math.sin(beat * 0.5) * 0.03);
        const body = place(root, null, bodies, i);
        part.position.set(0, 0.12, 0.42);
        part.rotation.set(-Math.cos(beat + 0.5) * 0.2 * (0.4 + effort * 0.6) + 0.06, Math.sin(s * 0.7 + i) * 0.12, 0);
        const head = place(part, body, heads, i);
        if (i === 5) nose.position.copy(tip.set(0, 0.44, 0.6).applyMatrix4(head));
        LEGS.forEach(([lx, lz, phase], k) => {
          const swing = Math.sin(beat + phase);
          limb.position.set(lx, -0.14, lz);
          limb.rotation.set(-swing * (0.3 + 0.62 * effort) - (lz > 0 ? 0.25 : -0.2) * effort, 0, 0);
          const upper = place(limb, body, thighs, i * 4 + k);
          foot.position.set(0, -0.33, 0);
          // The knee folds while the leg comes forward and straightens as it reaches out
          foot.rotation.set((lz > 0 ? 1 : 0.8) * Math.max(0, Math.cos(beat + phase)) * (0.5 + 0.85 * effort) + 0.12, 0, 0);
          place(foot, upper, shins, i * 4 + k);
        });
      });
      for (const mesh of [bodies, heads, thighs, shins]) mesh.instanceMatrix.needsUpdate = true;

      cart.rotation.set(Math.sin(s * 1.7) * 0.03, 0, Math.sin(s * 1.15) * 0.05);
      cart.position.y = Math.sin(s * 1.7 + 1) * 0.06;
      santa.rotation.set(Math.sin(s * 2.1) * 0.04, Math.sin(s * 0.6) * 0.2 * wave, Math.sin(s * 1.3) * 0.05);
      // He lifts his arm to wave, and rests it between
      if (carrying) arm.rotation.set(0.15, 0, -0.62 + Math.sin(s * 1.9) * 0.07);
      else arm.rotation.set(0.5 * (1 - wave), 0, THREE.MathUtils.lerp(-1.5, -0.25 + Math.sin(s * 8.5) * 0.42, wave));

      let at = 0;
      for (const side of [-1, 1]) {
        const point = (t: number, axis: number) => axis === 0 ? THREE.MathUtils.lerp(side * 0.18, side * 0.5, Math.min(1, t * 1.6)) : axis === 1 ? 1.2 + cart.position.y * (1 - t) - Math.sin(t * Math.PI) * (0.16 + 0.06 * Math.sin(s * 9)) + Math.sin(t * 13 - s * 11) * 0.03 + t * 0.12 : 0.9 + t * 5.9;
        for (let i = 0; i < REIN; i++) for (const k of [i, i + 1]) for (let axis = 0; axis < 3; axis++) rein[at++] = point(k / REIN, axis);
      }
      reins.geometry.attributes.position!.needsUpdate = true;
    },
  };
}

/** Gold sparks that stay behind in the air and sink as they fade. */
export function buildTrail(count = 260, size = 0.7) {
  const [at, born] = [new Float32Array(count * 3), new Float32Array(count * 2).fill(-100)];
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(at, 3)).setAttribute('born', new THREE.BufferAttribute(born, 2));
  const u = { uTime: { value: 0 }, uHeight: { value: 1 }, uSize: { value: size } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec2 born; uniform float uTime, uHeight, uSize; varying vec3 vTint;
      void main() {
        float age = (uTime - born.x) / (1.6 + born.y * 1.8);
        vec3 p = position;
        p.y -= age * age * uSize * 2.2;
        vec4 at = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        float alive = step(0.0, age) * step(age, 1.0);
        float shine = alive * (1.0 - age) * (0.55 + 0.45 * sin(uTime * 14.0 + born.y * 60.0));
        gl_PointSize = alive * clamp(uSize * (0.5 + born.y) * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 0.05), 1.5, 26.0);
        vTint = mix(vec3(1.0, 0.5, 0.1), vec3(1.0, 0.78, 0.4), born.y) * shine;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTint;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        gl_FragColor = vec4(vTint * (soft * soft + smoothstep(0.3, 0.1, d)), 1.0);
      }`,
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;
  points.renderOrder = 7;
  const view = new THREE.Vector2();
  points.onBeforeRender = (renderer) => (u.uHeight.value = renderer.getDrawingBufferSize(view).y);
  let next = 0;
  return {
    points,
    /** Leaves one spark behind, up to `spread` away from the spot. */
    drop(spot: THREE.Vector3, spread: number, seconds: number) {
      for (let k = 0; k < 3; k++) at[next * 3 + k] = spot.getComponent(k) + (Math.random() - 0.5) * 2 * spread;
      born[next * 2] = seconds;
      born[next * 2 + 1] = Math.random();
      next = (next + 1) % count;
      g.attributes.position!.needsUpdate = g.attributes.born!.needsUpdate = true;
    },
    move: (seconds: number) => (u.uTime.value = seconds),
  };
}

/** Rooftops Santa stops at: where, and how high the roof is. */
export interface Stop {
  x: number;
  z: number;
  top: number;
}

/** Even speed first, then slower and slower to a stop, so nothing jerks at the roof. */
const EVEN = 0.62;
/** How much longer than at even speed a way with a stop at one end takes. */
const EASE = 2 / (1 + EVEN);
const slowing = (k: number) => {
  const v = 2 / (1 + EVEN);
  const t = THREE.MathUtils.clamp(k, 0, 1);
  return t < EVEN ? v * t : v * (t - ((t - EVEN) ** 2) / (2 * (1 - EVEN)));
};

const CRUISE = 7.5;
const HOVER = 5;
const SIZE = 1.15;
/** Their effort while they wait over a roof. */
const IDLE = 0.4;

/** Santa's round over the city: a wide circle, down to a roof, a present, and off again. A different roof each time. */
export class Santa {
  group = new THREE.Group();
  /** An unseen box that is easier to click than the sleigh itself. */
  hit: THREE.Mesh;
  /** Set while a show decides where he flies. It answers how much larger he is, or false to leave him alone. */
  guest: ((into: THREE.Vector3, ahead: THREE.Vector3) => number | false) | null = null;
  private sleigh: Sleigh;
  private trail = buildTrail();
  private gift: THREE.Group;
  private round = 0;
  private began = 0;
  private legs!: { down: THREE.Curve<THREE.Vector3>; off: THREE.Curve<THREE.Vector3>; downFor: number; offFor: number; stop: Stop };
  private last = -1;
  private bank = 0;
  private heading = 0;
  private readonly facing = new THREE.Vector3();
  private looped = -10;
  private now = 0;
  private dropped = false;

  constructor(private stops: Stop[], dress: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial) {
    this.sleigh = buildSleigh(dress);
    this.sleigh.group.scale.setScalar(SIZE);
    this.hit = new THREE.Mesh(new THREE.BoxGeometry(5, 5, 11), new THREE.MeshBasicMaterial({ visible: false }));
    this.hit.position.set(0, 1, 2.6);
    this.hit.userData.santa = true;
    this.sleigh.group.add(this.hit);
    const m = new Massing(homeFinish).of('paint').box(0.7, 0.6, 0.7, 0, 0, 0, '#c62f36').box(0.12, 0.62, 0.72, 0, 0, 0, GOLD).box(0.72, 0.62, 0.12, 0, 0, 0, GOLD).globe(0.12, -0.1, 0.68, 0, GOLD).globe(0.12, 0.1, 0.68, 0, GOLD);
    const paper = dress(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })));
    this.gift = m.build(paper, paper);
    this.gift.visible = false;
    this.group.add(this.sleigh.group, this.trail.points, this.gift);
    this.plan();
  }

  /** The way for the next round, from the far side of the island and back to it. */
  private plan() {
    const stop = this.stops[(this.round * 3) % this.stops.length]!;
    const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const above = v(stop.x, stop.top + 2.6, stop.z);
    const right = this.round % 2 ? -1 : 1;
    // Behind the hills he turns round in a wide loop, because the next round begins on the other side
    const start = v(8 - right * 16, 33, -80);
    const end = v(8 + right * 16, 33, -80);
    this.legs = {
      stop,
      down: new THREE.CatmullRomCurve3([start, v(8 - right * 36, 32, -70), v(8 - right * 52, 27, -36), v(8 - right * 62, 24, 8), v((stop.x - right * 40) / 2, Math.max(19, stop.top + 8), Math.max(30, stop.z + 22)), v(stop.x - right * 7, stop.top + 5, stop.z + 5), above], false, 'centripetal'),
      off: new THREE.CatmullRomCurve3([above, v(stop.x + right * 8, stop.top + 5, stop.z - 2), v((stop.x + right * 52) / 1.6, 22, stop.z / 2 + 6), v(8 + right * 60, 27, -20), v(8 + right * 34, 31, -50), v(8 + right * 6, 32, -58), v(8 - right * 14, 32.5, -69), v(8 - right * 13, 33, -83), v(8 + right * 2, 33, -87), end], false, 'centripetal'),
      downFor: 0,
      offFor: 0,
    };
    this.legs.down.arcLengthDivisions = this.legs.off.arcLengthDivisions = 1500;
    this.legs.downFor = (this.legs.down.getLength() / CRUISE) * EASE;
    this.legs.offFor = (this.legs.off.getLength() / CRUISE) * EASE;
    this.dropped = false;
  }

  /** Someone clicked him. */
  greet() {
    if (this.now - this.looped > 3.4) this.looped = this.now;
  }

  /** Starts his round again from behind the hills. */
  again() {
    this.began = this.now;
    this.plan();
  }

  get position() {
    return this.sleigh.group.position;
  }

  /** He holds a letter up, and this is where his hand is. */
  carry(on: boolean) {
    this.sleigh.carry(on);
  }

  hand(into: THREE.Vector3) {
    this.sleigh.group.updateMatrixWorld();
    return this.sleigh.hand(into);
  }

  move(s: number) {
    const g = this.sleigh.group;
    if (!this.began) this.began = s - 9;
    const step = Math.min(0.1, Math.max(0, s - this.now));
    this.now = s;
    const ahead = new THREE.Vector3();
    let effort = 1;
    let wave = THREE.MathUtils.smoothstep(Math.sin(s * 0.45), 0.25, 0.6);
    const { down, off, downFor, offFor, stop } = this.legs;
    const t = s - this.began;
    const guest = this.guest?.(g.position, ahead) || 0;
    g.scale.setScalar(SIZE * (guest || 1));
    if (guest) wave = 1;
    else if (t < downFor) {
      const u = slowing(t / downFor);
      down.getPointAt(u, g.position);
      ahead.copy(g.position).add(down.getTangentAt(u));
      effort = THREE.MathUtils.lerp(IDLE, 1, THREE.MathUtils.smoothstep(downFor - t, 0, 4));
    } else if (t < downFor + HOVER) {
      const u = (t - downFor) / HOVER;
      g.position.copy(down.getPointAt(1));
      g.position.y += Math.sin(u * Math.PI * 2) * Math.sin(u * Math.PI) * 0.45;
      const turn = THREE.MathUtils.smootherstep(u, 0, 1);
      ahead.copy(down.getTangentAt(1)).lerp(off.getTangentAt(0), turn).add(g.position);
      effort = IDLE;
      wave = 1;
      this.deliver(u, stop, s);
    } else {
      const u = 1 - slowing(1 - Math.min(1, (t - downFor - HOVER) / offFor));
      off.getPointAt(u, g.position);
      ahead.copy(g.position).add(off.getTangentAt(u));
      effort = THREE.MathUtils.lerp(IDLE, 1, THREE.MathUtils.smoothstep(t - downFor - HOVER, 0, 3));
      this.gift.visible = false;
      if (u >= 1) {
        ahead.copy(g.position).add(off.getTangentAt(1));
        this.round++;
        this.began = s - (t - downFor - HOVER - offFor);
        this.plan();
        const begun = slowing((s - this.began) / this.legs.downFor);
        this.legs.down.getPointAt(begun, g.position);
        ahead.copy(g.position).add(this.legs.down.getTangentAt(begun));
      }
    }
    // The end of one round and the start of the next don't point the same way to the last degree
    if (!guest && step && this.facing.lengthSq()) ahead.sub(g.position).normalize().lerp(this.facing, Math.exp(-step * 5)).add(g.position);
    this.facing.copy(ahead).sub(g.position).normalize();
    // He leans into the bends
    const heading = Math.atan2(ahead.x - g.position.x, ahead.z - g.position.z);
    const turned = Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading));
    this.heading = heading;
    if (step) this.bank += (THREE.MathUtils.clamp((-turned / step) * 0.55, -0.42, 0.42) - this.bank) * Math.min(1, step * 2.5);
    g.lookAt(ahead);
    g.rotateZ(this.bank);
    const loop = (s - this.looped) / 2.8;
    if (loop < 1) {
      const a = THREE.MathUtils.smootherstep(loop, 0, 1) * Math.PI * 2;
      const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion);
      g.position.addScaledVector(forward, Math.sin(a) * 5.5).add(new THREE.Vector3(0, (1 - Math.cos(a)) * 5.5, 0));
      g.rotateX(-a);
      wave = 1;
    }
    this.sleigh.pose(s, effort, wave);
    // Sparks from the runners and the hooves
    const each = 1 / (loop < 1 ? 85 : 20 + effort * 34);
    if (s - this.last > 1) this.last = s;
    while (this.last < s) {
      this.last += each;
      g.updateMatrixWorld();
      this.trail.drop(new THREE.Vector3((Math.random() - 0.5) * 1.2, 0.1, -1.4 + (Math.random() < 0.3 ? 5 * Math.random() : 0)).applyMatrix4(g.matrixWorld), 0.35, s);
    }
    this.trail.move(s);
  }

  /** The present leaves the sleigh, turns as it falls and goes in through the roof in a puff of sparks. */
  private deliver(u: number, stop: Stop, s: number) {
    const fall = (u - 0.3) / 0.34;
    this.gift.visible = fall > 0 && fall < 1;
    if (this.gift.visible) {
      this.gift.position.set(stop.x, THREE.MathUtils.lerp(stop.top + 2.7, stop.top - 0.3, fall ** 1.7), stop.z);
      this.gift.rotation.set(fall * 1.3, fall * 5, 0);
      this.gift.scale.setScalar(1.15 - 0.45 * Math.max(0, fall - 0.7) / 0.3);
    }
    if (fall >= 1 && !this.dropped) {
      this.dropped = true;
      for (let i = 0; i < 46; i++) this.trail.drop(new THREE.Vector3(stop.x, stop.top + 0.5, stop.z), 1.3, s + Math.random() * 0.25);
    }
  }
}

