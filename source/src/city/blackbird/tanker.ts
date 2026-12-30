import * as THREE from 'three';
import { LIGHT } from '../massing';

/*
 * What the jet meets on the way: the tanker with its boom, and a missile with its trail of smoke. Both in metres, with
 * their noses to -x, like the jet.
 */

const { clamp, lerp } = THREE.MathUtils;
type P2 = readonly [number, number];

/** Where the fuel goes in, in the jet's own place: on its back, behind the cockpit. */
export const MOUTH = new THREE.Vector3(-5.4, 0.95, 0);

/** A wing or a fin: outline from above as front and back edge at each station, thick in the middle. */
function blade(stations: readonly { z: number; y: number; front: number; back: number; thick: number }[]) {
  const shape: P2[] = [[0, 0], [0.06, 0.62], [0.22, 1], [0.45, 0.92], [0.75, 0.45], [1, 0.02], [0.75, -0.3], [0.45, -0.55], [0.22, -0.62], [0.06, -0.42]];
  const at: number[] = [];
  const index: number[] = [];
  const n = shape.length;
  stations.forEach((s) => shape.forEach(([k, h]) => at.push(lerp(s.front, s.back, k), s.y + (h * s.thick) / 2, s.z)));
  for (let j = 0; j < stations.length - 1; j++) for (let i = 0; i < n; i++) {
    const [a, b] = [j * n + i, j * n + ((i + 1) % n)];
    index.push(a, a + n, b, b, a + n, b + n);
  }
  for (const j of [0, stations.length - 1]) for (let i = 1; i < n - 1; i++) index.push(j * n, j * n + (j ? i + 1 : i), j * n + (j ? i : i + 1));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  g.dispose();
  return flat;
}
const tube = (points: readonly P2[], around = LIGHT ? 20 : 36) => new THREE.LatheGeometry(points.map(([x, r]) => new THREE.Vector2(r, x)), around).rotateZ(Math.PI / 2).scale(-1, 1, 1);

/** Panels, doors and windows of the body. Across is the length, and up is once round it. */
function skin() {
  const c = document.createElement('canvas');
  [c.width, c.height] = [2048, 512];
  const pen = c.getContext('2d')!;
  pen.fillStyle = '#aab1b8';
  pen.fillRect(0, 0, 2048, 512);
  let dice = 11;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) {
    pen.fillStyle = `rgb(${random() > 0.5 ? '255 255 255' : '20 28 36'} / ${random() * 0.05})`;
    pen.fillRect(Math.floor(random() * 32) * 64, Math.floor(random() * 16) * 32, 64 * Math.ceil(random() * 3), 32);
  }
  pen.strokeStyle = 'rgb(40 48 56 / 0.35)';
  for (let x = 0; x < 2048; x += 64) pen.strokeRect(x, -2, 64, 516);
  for (let y = 0; y < 512; y += 64) pen.strokeRect(-2, y, 2052, 64);
  return Object.assign(new THREE.CanvasTexture(c), { colorSpace: THREE.SRGBColorSpace, anisotropy: 4 });
}

export function buildTanker() {
  const group = new THREE.Group();
  const map = skin();
  const mat = (color: number, more: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.48, metalness: 0.25, side: THREE.DoubleSide, ...more });
  const [body, metal, dark, glass, gold, lamp, green] = [mat(0xffffff, { map }), mat(0xb4bac0), mat(0x2b3036, { roughness: 0.7 }), mat(0x0c1218, { roughness: 0.12, metalness: 0.6 }), mat(0xe0b15c, { roughness: 0.6, metalness: 0 }), mat(0xfff2d0, { emissive: 0xffe2a0, emissiveIntensity: 2 }), mat(0x38ff9a, { emissive: 0x20ff80, emissiveIntensity: 1.6 })];
  const add = (g: THREE.BufferGeometry, m: THREE.Material, into: THREE.Object3D = group) => {
    const mesh = new THREE.Mesh(g, m);
    into.add(mesh);
    return mesh;
  };
  /* x is 0 at the nose and grows to the tail, 41.5 m further */
  add(tube([[0, 0.02], [0.25, 0.42], [0.9, 0.88], [2, 1.36], [3.4, 1.68], [5.2, 1.84], [27, 1.84], [31, 1.62], [35, 1.16], [38.5, 0.62], [40.6, 0.26], [41.2, 0.02]]), body);
  // A second, lower belly, a gold line along the side, and the windows of the cockpit
  add(new THREE.SphereGeometry(1, 24, 14).scale(8.4, 1.05, 1.6).translate(17, -1.05, 0), metal);
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(25, 0.16, 0.04).translate(16.2, 0.12, s * 1.835), gold);
    for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.62, 0.46, 0.06).rotateY(s * (0.62 - i * 0.24)).rotateX(-s * 0.42).translate(1.95 + i * 0.7, 0.92 + i * 0.09, s * (0.78 + i * 0.32)), glass);
    /* The wing, 40 m from tip to tip */
    add(blade([{ z: s * 1.2, y: -0.75, front: 11.6, back: 21.4, thick: 1.15 }, { z: s * 6.6, y: -0.2, front: 15.6, back: 22, thick: 0.72 }, { z: s * 19.9, y: 1.15, front: 26.2, back: 29, thick: 0.26 }]), metal);
    // Engines, each on an arm of its own
    for (const [z, x, y] of [[8.2, 13.6, -1.65], [14.2, 18.2, -1.05]] as const) {
      const pod = new THREE.Group();
      pod.position.set(x, y, s * z);
      add(tube([[0.1, 0.62], [0, 0.74], [0.16, 0.86], [1.2, 0.93], [2.7, 0.84], [3.9, 0.56], [4.2, 0.44], [4.1, 0.38]], 28), metal, pod);
      add(tube([[0.18, 0.64], [0.75, 0.6], [0.76, 0.02]], 24), dark, pod);
      add(tube([[0.35, 0.02], [0.75, 0.2]], 12), metal, pod);
      add(tube([[4.0, 0.4], [3.4, 0.36], [4.6, 0.02]], 20), dark, pod);
      add(new THREE.BoxGeometry(3.4, 0.95, 0.24).translate(3.1, 0.98, 0), metal, pod);
      group.add(pod);
    }
    add(blade([{ z: s * 0.5, y: 0.7, front: 33.6, back: 37.8, thick: 0.42 }, { z: s * 6.1, y: 1.15, front: 37.6, back: 39.6, thick: 0.16 }]), metal);
  }
  add(blade([{ z: 0.9, y: 0, front: 31.6, back: 38.4, thick: 0.5 }, { z: 7.9, y: 0, front: 37.4, back: 40.4, thick: 0.18 }]).rotateX(-Math.PI / 2), metal);
  add(blade([{ z: 6.6, y: 0, front: 36.45, back: 39.86, thick: 0.25 }, { z: 7.3, y: 0, front: 36.95, back: 40.15, thick: 0.22 }]).rotateX(-Math.PI / 2), gold);
  // The place where the operator lies and looks out
  add(new THREE.SphereGeometry(1, 20, 12).scale(2.1, 0.55, 0.62).translate(33.4, -1.12, 0), metal);
  add(new THREE.BoxGeometry(0.1, 0.3, 0.7).rotateZ(0.5).translate(35.1, -1.18, 0), glass);
  // Two rows of lamps under the body tell the pilot where to go
  const rows = [-1, 1].map((s) => Array.from({ length: 5 }, (_, i) => add(new THREE.BoxGeometry(0.7, 0.05, 0.13).translate(8 + i * 1.5, -1.78, s * 0.42), lamp)));

  /* The boom: a long arm, a thinner one that slides out of it, and two small wings to steer it */
  const boom = new THREE.Group();
  boom.position.set(36.2, -0.85, 0);
  add(new THREE.CylinderGeometry(0.2, 0.17, 8.4, 14).rotateZ(Math.PI / 2).translate(4.2, 0, 0), metal, boom);
  add(new THREE.CylinderGeometry(0.21, 0.21, 0.5, 14).rotateZ(Math.PI / 2).translate(8.2, 0, 0), gold, boom);
  for (const s of [-1, 1]) add(blade([{ z: 0, y: 0, front: 6, back: 7.2, thick: 0.14 }, { z: 1.9, y: 0, front: 6.4, back: 7.3, thick: 0.08 }]).rotateX(-s * 0.75 + (s < 0 ? Math.PI : 0)), gold, boom);
  const arm = new THREE.Group();
  add(new THREE.CylinderGeometry(0.1, 0.1, 6.2, 12).rotateZ(Math.PI / 2).translate(3.1, 0, 0), metal, arm);
  add(new THREE.CylinderGeometry(0.15, 0.1, 0.5, 12).rotateZ(Math.PI / 2).translate(6.1, 0, 0), dark, arm);
  const tip = add(new THREE.TorusGeometry(0.26, 0.045, 8, 28).rotateY(Math.PI / 2).translate(6.3, 0, 0), lamp, arm);
  boom.add(arm);
  group.add(boom);
  group.traverse((o) => (o.frustumCulled = false));
  const reach = 5.35 + 6.35;
  const down = 0.6;

  return {
    group, tip,
    mirror(env: THREE.Texture | null) {
      [body, metal, glass].forEach((m) => ((m.envMap = env), (m.envMapIntensity = m === glass ? 1 : 0.65), (m.needsUpdate = true)));
    },
    /**
     * Puts it so that the open end of the boom is at `at` when `out` is 1. `out` is how far the thin arm has come out,
     * and `good` whether the jet is where it should be.
     */
    set(at: THREE.Vector3, out: number, good: boolean, sway: number) {
      boom.rotation.z = -down;
      boom.rotation.y = sway;
      arm.position.x = 2.4 + 2.95 * out;
      group.position.set(at.x - boom.position.x - Math.cos(down) * reach, at.y - boom.position.y + Math.sin(down) * reach, at.z);
      tip.material = good ? green : lamp;
      rows.flat().forEach((r, i) => (r.material = good || i % 5 === 2 ? green : lamp));
    },
    dispose() {
      map.dispose();
      group.traverse((o) => ((o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined)?.dispose());
      [body, metal, dark, glass, gold, lamp, green].forEach((m) => m.dispose());
    },
  };
}
export type Tanker = ReturnType<typeof buildTanker>;

export function buildMissile() {
  const group = new THREE.Group();
  const [white, dark, red] = [0xe9ebec, 0x30343a, 0xc4432f].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, side: THREE.DoubleSide, emissive: color, emissiveIntensity: 0.35 }));
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => group.add(new THREE.Mesh(g, m));
  add(tube([[0, 0.02], [0.6, 0.12], [1.8, 0.25], [2.2, 0.26], [10.4, 0.26], [10.6, 0.2]], 20), white!);
  add(tube([[2.3, 0.268], [2.7, 0.268]], 20), red!);
  add(tube([[10.55, 0.2], [10.2, 0.02]], 16), dark!);
  for (let i = 0; i < 4; i++) {
    const turn = Math.PI / 4 + (i * Math.PI) / 2;
    add(blade([{ z: 0.2, y: 0, front: 5.4, back: 7.6, thick: 0.08 }, { z: 1.3, y: 0, front: 7, back: 7.7, thick: 0.04 }]).rotateX(turn), white!);
    add(blade([{ z: 0.2, y: 0, front: 9.4, back: 10.4, thick: 0.08 }, { z: 0.85, y: 0, front: 9.9, back: 10.5, thick: 0.04 }]).rotateX(turn), red!);
  }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.36, 8, 16, 1, true).rotateZ(-Math.PI / 2).translate(14.5, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.7, 0.7), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  group.add(flame);
  group.traverse((o) => (o.frustumCulled = false));
  // A little larger than a real one, so that it can be seen from far away
  group.scale.setScalar(2.2);

  /* The smoke stays in the air where the missile was, so in the jet's world it runs away backwards */
  const N = 90;
  const at = new Float32Array((N + 1) * 6);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(at, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: N + 1 }, (_, i) => [i / N, 0, i / N, 1]).flat(), 2));
  geo.setIndex(Array.from({ length: N }, (_, i) => [i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3]).flat());
  const smoke = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms: { uLight: { value: new THREE.Color(1, 1, 1) }, uFade: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform vec3 uLight; uniform float uFade; varying vec2 vUv;
      void main() {
        float y = abs(vUv.y - 0.5) * 2.0;
        float a = pow(1.0 - y * y, 1.4) * (1.0 - smoothstep(0.35, 1.0, vUv.x)) * 0.85;
        gl_FragColor = vec4(uLight + vec3(1.6, 0.6, 0.1) * exp(-vUv.x * 90.0), a * uFade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  smoke.frustumCulled = false;
  smoke.renderOrder = 6;
  const [p, q, side, view] = [0, 1, 2, 3].map(() => new THREE.Vector3()) as [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3];

  return {
    group, smoke,
    /** `path` says where it is at a time, seen from the jet; `speed` is how fast the air goes by. */
    set(t: number, path: (t: number, into: THREE.Vector3) => THREE.Vector3, speed: number, burning: number, light: THREE.Color, fade: number, eye: THREE.Vector3) {
      path(t, p);
      path(t + 0.05, q);
      group.position.copy(p);
      // It flies as fast as the air it passes, and a little to the side
      const way = q.sub(p).multiplyScalar(20).add(side.set(-speed, 0, 0)).normalize();
      group.quaternion.setFromUnitVectors(side.set(-1, 0, 0), way);
      flame.visible = burning > 0.02;
      flame.scale.set(burning * (0.9 + 0.2 * Math.sin(t * 71)), 1, 1);
      const material = smoke.material;
      (material.uniforms.uLight!.value as THREE.Color).copy(light);
      material.uniforms.uFade!.value = fade;
      const long = 23;
      const spot = (i: number, into: THREE.Vector3) => {
        const age = ((i / N) ** 1.8) * 5;
        path(t - age, into);
        into.x += speed * age + long;
        return into;
      };
      for (let i = 0; i <= N; i++) {
        spot(i, p);
        spot(Math.min(i + 1, N + 1), q);
        const wide = 0.6 + 11 * clamp(((i / N) ** 1.8) * 5 * 0.5, 0, 1.6) ** 0.8;
        side.copy(q).sub(p).cross(view.copy(eye).sub(p)).normalize().multiplyScalar(wide);
        at.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
      }
      geo.attributes.position!.needsUpdate = true;
    },
    dispose() {
      group.traverse((o) => ((o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined)?.dispose());
      [white, dark, red, flame.material, smoke.material].forEach((m) => (m as THREE.Material).dispose());
      geo.dispose();
    },
  };
}
export type Missile = ReturnType<typeof buildMissile>;
