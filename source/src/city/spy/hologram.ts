import * as THREE from 'three';

/*
 * The analysis of a target: a line of light sweeps along it, and behind the line only its glowing edges are left.
 * The edges are worked out once for each shape and kept.
 */

const EDGE = 0x9fe2ff;
const kept = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry | null>();
/** Shapes with more corners than this get only a grid of light, because finding their edges would stop the picture. */
const MOST = 150000;

/** The large parts come first in a shape, and the small ones are left out from far away, so the edges only follow the large ones. */
function edgesOf(geometry: THREE.BufferGeometry) {
  if (kept.has(geometry)) return kept.get(geometry)!;
  const all = geometry.index ? geometry.index.count : geometry.attributes.position!.count;
  const count = Math.min(all, geometry.drawRange.count);
  let made: THREE.BufferGeometry | null = null;
  if (count < MOST) {
    const part = new THREE.BufferGeometry();
    part.setAttribute('position', geometry.attributes.position!);
    if (geometry.index) part.setIndex(new THREE.BufferAttribute(geometry.index.array.slice(0, count), 1));
    else part.setIndex([...Array(count).keys()]);
    made = new THREE.EdgesGeometry(part, 38);
  }
  kept.set(geometry, made);
  return made;
}

const uniforms = () => ({ from: { value: new THREE.Vector3() }, way: { value: new THREE.Vector3(1, 0, 0) }, sweep: { value: 0 }, power: { value: 1 }, seconds: { value: 0 } });
type Uniforms = ReturnType<typeof uniforms>;
const vertex = 'varying vec3 vL; varying vec3 vW; varying vec3 vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = NORMAL; vL = position; gl_Position = projectionMatrix * viewMatrix * w; }';

/** Things that are drawn over a target: copies of its shapes that share its geometry and move with it. */
function twins(root: THREE.Object3D, make: (mesh: THREE.Mesh) => THREE.Object3D | null) {
  const list: THREE.Object3D[] = [];
  const meshes: THREE.Mesh[] = [];
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    const m = mesh.material as THREE.Material & { visible: boolean; blending: THREE.Blending };
    if (mesh.isMesh && m && !(mesh as unknown as THREE.InstancedMesh).isInstancedMesh && !mesh.userData.twin && m.visible && !(m.transparent && m.opacity < 0.5) && m.blending !== THREE.AdditiveBlending && !(m as THREE.ShaderMaterial).isShaderMaterial) meshes.push(mesh);
  });
  for (const mesh of meshes) {
    const twin = make(mesh);
    if (!twin) continue;
    twin.userData.twin = true;
    twin.castShadow = twin.receiveShadow = false;
    mesh.add(twin);
    list.push(twin);
  }
  return list;
}

export class Hologram {
  private u: Uniforms = uniforms();
  private list: THREE.Object3D[] = [];
  private lines: THREE.ShaderMaterial;
  private fill: THREE.ShaderMaterial;
  /** From 0 to 1: how far the line of light has come. */
  share = 0;
  private half = 1;

  constructor() {
    this.lines = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: vertex.replace('NORMAL', 'vec3(0.0)'),
      fragmentShader: `varying vec3 vW; varying vec3 vN; uniform vec3 from, way; uniform float sweep, power; void main() { float d = sweep - dot(vW - from, way); if (d < 0.0) discard; float near = exp(-d * 1.6); gl_FragColor = vec4(mix(vec3(${new THREE.Color(EDGE).toArray().map((x) => (x * 0.46).toFixed(3)).join(', ')}), vec3(1.0), near) * power, 1.0); #include <colorspace_fragment>\n }`.replace(' #include', '\n#include'),
    });
    this.fill = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false,
      vertexShader: vertex.replace('NORMAL', 'normalize(mat3(modelMatrix) * normal)'),
      fragmentShader: /* glsl */ `
        varying vec3 vL; varying vec3 vW; varying vec3 vN; uniform vec3 from, way; uniform float sweep, power, seconds;
        void main() {
          float d = sweep - dot(vW - from, way);
          if (d < -0.6) discard;
          float line = exp(-abs(d) * 5.0);
          if (d < 0.0) { gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * power, line * power); return; }
          float rim = 1.0 - abs(normalize(vN).y);
          vec3 c = vec3(0.012, 0.055, 0.12) + vec3(0.03, 0.17, 0.3) * rim + vec3(0.7, 0.95, 1.0) * line;
          // A fine net over it, so round shapes that have no edges can be read too
          vec3 g = abs(fract(vL / 0.6 - 0.5) - 0.5) / max(fwidth(vL / 0.6), 1e-4);
          c += vec3(0.05, 0.2, 0.3) * (1.0 - min(min(g.x, min(g.y, g.z)), 1.0)) * (1.0 - smoothstep(0.15, 0.6, fwidth(vL.x / 0.6) + fwidth(vL.z / 0.6)));
          gl_FragColor = vec4(c, 0.9 * power);
          #include <colorspace_fragment>
        }`,
    });
  }

  /** Works out the edges beforehand, so the lock itself doesn't stumble. */
  static ready(root: THREE.Object3D) {
    twins(root, (m) => {
      edgesOf(m.geometry);
      return null;
    });
  }

  /** Seen through water. */
  set through(on: boolean) {
    this.fill.depthTest = !on;
  }
  put(root: THREE.Object3D) {
    this.off();
    this.list = twins(root, (m) => {
      const pair = new THREE.Group();
      const fill = new THREE.Mesh(m.geometry, this.fill);
      fill.userData.twin = true;
      fill.renderOrder = 6;
      pair.add(fill);
      const edges = edgesOf(m.geometry);
      if (edges) {
        const line = new THREE.LineSegments(edges, this.lines);
        line.renderOrder = 7;
        pair.add(line);
      }
      return pair;
    });
    this.share = 0;
  }
  move(seconds: number, middle: THREE.Vector3, way: THREE.Vector3, half: number, power: number) {
    this.half = half;
    this.u.from.value.copy(middle).addScaledVector(way, -half);
    this.u.way.value.copy(way);
    this.u.sweep.value = this.share * this.half * 2 + (this.share >= 1 ? 50 : 0);
    this.u.power.value = power;
    this.u.seconds.value = seconds;
  }
  get on() {
    return this.list.length > 0;
  }
  off() {
    this.list.forEach((o) => o.removeFromParent());
    this.list = [];
  }
  clear() {
    this.off();
    this.lines.dispose();
    this.fill.dispose();
  }
}

/** Makes a thing glow in the heat view. */
export function warmth(root: THREE.Object3D, material: THREE.Material) {
  return twins(root, (m) => {
    const twin = new THREE.Mesh(m.geometry, material);
    twin.renderOrder = 5;
    twin.visible = false;
    return twin;
  });
}
