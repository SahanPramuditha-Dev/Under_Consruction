import * as THREE from 'three';

/** Fire, smoke and flying pieces. Two clouds of points and one set of splinters, so a big bang costs three draws. */

const MANY = 420;
class Cloud {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private data = { position: new Float32Array(MANY * 3), tint: new Float32Array(MANY * 3), size: new Float32Array(MANY), strength: new Float32Array(MANY) };
  private life = Array.from({ length: MANY }, () => ({ age: 9, long: 1, from: 0, grow: 0, alpha: 0, way: new THREE.Vector3() }));
  private next = 0;
  constructor(blending: THREE.Blending) {
    const g = new THREE.BufferGeometry();
    for (const [name, array] of Object.entries(this.data)) g.setAttribute(name, new THREE.BufferAttribute(array, array.length / MANY).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending, uniforms: { tall: { value: 600 } },
      vertexShader: 'attribute vec3 tint; attribute float size; attribute float strength; uniform float tall; varying vec4 c; void main() { c = vec4(tint, strength); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = strength > 0.0 ? min(size * tall * projectionMatrix[1][1] * 0.5 / max(-p.z, 0.5), 420.0) : 0.0; }',
      fragmentShader: 'varying vec4 c; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; float a = c.a * (1.0 - smoothstep(0.15, 1.0, r)); if (a < 0.004) discard; gl_FragColor = vec4(c.rgb, a);\n#include <colorspace_fragment>\n}',
    }));
    this.points.frustumCulled = false;
  }
  add(at: THREE.Vector3, colour: number, size: number, long: number, grow: number, alpha: number, way?: THREE.Vector3) {
    const i = this.next;
    this.next = (i + 1) % MANY;
    at.toArray(this.data.position, i * 3);
    new THREE.Color(colour).toArray(this.data.tint, i * 3);
    const l = this.life[i]!;
    Object.assign(l, { age: 0, long, from: size, grow, alpha });
    l.way.copy(way ?? new THREE.Vector3());
  }
  step(dt: number) {
    const { position, size, strength } = this.data;
    this.life.forEach((l, i) => {
      if (l.age > l.long) return void (strength[i] = 0);
      l.age += dt;
      size[i] = l.from + l.grow * l.age;
      strength[i] = l.alpha * Math.max(0, 1 - l.age / l.long);
      position[i * 3]! += l.way.x * dt;
      position[i * 3 + 1]! += l.way.y * dt;
      position[i * 3 + 2]! += l.way.z * dt;
    });
    for (const a of Object.values(this.points.geometry.attributes)) (a as THREE.BufferAttribute).needsUpdate = true;
  }
}

const BITS = 90;
export class Bursts {
  readonly group = new THREE.Group();
  private fire = new Cloud(THREE.AdditiveBlending);
  private grey = new Cloud(THREE.NormalBlending);
  private bits = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.14, 0.45), new THREE.MeshStandardMaterial({ roughness: 0.9 }), BITS);
  private flying = Array.from({ length: BITS }, () => ({ at: new THREE.Vector3(0, -99, 0), way: new THREE.Vector3(), spin: new THREE.Euler(), age: 99 }));
  private nextBit = 0;

  constructor() {
    this.bits.frustumCulled = false;
    this.bits.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < BITS; i++) {
      this.bits.setColorAt(i, new THREE.Color(0xffffff));
      this.bits.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    this.group.add(this.grey.points, this.fire.points, this.bits);
  }
  /** How many pixels high the picture is, so that a metre stays a metre. */
  size(tall: number) {
    this.fire.points.material.uniforms.tall!.value = this.grey.points.material.uniforms.tall!.value = tall;
  }
  flame(at: THREE.Vector3, colour: number, size: number, long: number, grow = 0, way?: THREE.Vector3) {
    this.fire.add(at, colour, size, long, grow, 1, way);
  }
  smoke(at: THREE.Vector3, colour: number, size: number, long: number, alpha = 0.4, way?: THREE.Vector3) {
    this.grey.add(at, colour, size, long, size * 1.6, alpha, way);
  }
  blast(at: THREE.Vector3, big: number) {
    const near = () => new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 7, (Math.random() - 0.5) * 9).multiplyScalar(big);
    this.flame(at, 0xffd9a0, 11 * big, 0.22, 30 * big);
    for (let i = 0; i < 12 * big; i++) this.flame(at, i % 2 ? 0xff7a20 : 0xffb347, (2 + Math.random() * 3) * big, 0.5 + Math.random() * 0.4, 5 * big, near());
    for (let i = 0; i < 12 * big; i++) this.smoke(at, i % 3 ? 0x4b4643 : 0x2d2a29, (2 + Math.random() * 2.4) * big, 1.6 + Math.random() * 1.6, 0.6, near().multiplyScalar(0.6));
  }
  ring(at: THREE.Vector3) {
    this.flame(at, 0x9fd8ff, 14, 0.3, 40);
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * Math.PI * 2;
      this.flame(at, 0x55bbff, 4, 0.9, 3, new THREE.Vector3(Math.cos(a) * 70, 0, Math.sin(a) * 70));
    }
  }
  pieces(at: THREE.Vector3, colour: number) {
    const c = new THREE.Color(colour);
    for (let k = 0; k < 16; k++) {
      const i = this.nextBit;
      this.nextBit = (i + 1) % BITS;
      const f = this.flying[i]!;
      f.age = 0;
      f.at.copy(at);
      f.way.set((Math.random() - 0.5) * 22, 6 + Math.random() * 14, (Math.random() - 0.5) * 22);
      this.bits.setColorAt(i, c);
    }
    this.bits.instanceColor!.needsUpdate = true;
  }
  step(dt: number, ground: (x: number, z: number) => number) {
    this.fire.step(dt);
    this.grey.step(dt);
    const m = new THREE.Matrix4();
    this.flying.forEach((f, i) => {
      if (f.age > 5) return;
      f.age += dt;
      f.way.y -= 20 * dt;
      f.at.addScaledVector(f.way, dt);
      const floor = Math.max(ground(f.at.x, f.at.z), 0) + 0.1;
      if (f.at.y < floor) {
        f.at.y = floor;
        f.way.set(0, 0, 0);
      } else f.spin.set(f.spin.x + dt * 9, f.spin.y + dt * 5, 0);
      const s = f.age > 5 ? 0 : 1 - THREE.MathUtils.smoothstep(f.age, 4, 5);
      this.bits.setMatrixAt(i, m.compose(f.at, new THREE.Quaternion().setFromEuler(f.spin), new THREE.Vector3(s, s, s)));
    });
    this.bits.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    for (const { points } of [this.fire, this.grey]) {
      points.geometry.dispose();
      points.material.dispose();
    }
    this.bits.geometry.dispose();
    this.bits.material.dispose();
    this.bits.dispose();
  }
}
