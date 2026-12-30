import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { airframe, type Rack } from './airframe.js';

/*
 * Makes Sahan's drone light enough for the city: its two hundred parts are joined into a dozen, and only what moves
 * stays on its own. The nose points to +z. Over the city its racks are empty. They are only filled for the target range.
 */

const { clamp } = THREE.MathUtils;
/** Its wings are 20 m wide on Sahan's page. The city is drawn small, so the drone is drawn a little large. */
const SCALE = 9 / 20;

/** What the metal reflects: the sky above, the sea and the land below. */
function reflections(renderer: THREE.WebGLRenderer) {
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 128 });
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, 128);
  for (const [at, colour] of [[0, '#6180a8'], [0.47, '#ccc7bf'], [0.53, '#6f8a94'], [1, '#33444c']] as const) g.addColorStop(at, colour);
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#fff6e0';
  x.beginPath();
  x.arc(180, 30, 11, 0, Math.PI * 2);
  x.fill();
  const flat = new THREE.CanvasTexture(c);
  flat.mapping = THREE.EquirectangularReflectionMapping;
  const make = new THREE.PMREMGenerator(renderer);
  const made = make.fromEquirectangular(flat);
  flat.dispose();
  make.dispose();
  return made;
}

/** Joins everything below `root` that has the same paint, except what is in `moving`. */
function join(root: THREE.Object3D, moving: Set<THREE.Object3D>) {
  root.updateMatrixWorld(true);
  const back = root.matrixWorld.clone().invert();
  const same = new Map<string, { material: THREE.Material; shapes: THREE.BufferGeometry[] }>();
  const gone: THREE.Mesh[] = [];
  const visit = (o: THREE.Object3D) => {
    if (o !== root && moving.has(o)) return;
    o.children.forEach(visit);
    const m = o as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
    if (!m.isMesh || m.material.transparent) return;
    // Small lamps differ only in colour, so they share one paint
    const lamp = m.material.type === 'MeshBasicMaterial';
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    if (lamp || !m.material.vertexColors) g.deleteAttribute('color');
    if (lamp) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: g.attributes.position!.count }, () => m.material.color.toArray()).flat()), 3));
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(back, m.matrixWorld));
    const key = lamp ? 'lamp' : m.material.uuid;
    if (!same.has(key)) same.set(key, { material: lamp ? new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) : m.material, shapes: [] });
    same.get(key)!.shapes.push(g);
    gone.push(m);
  };
  visit(root);
  gone.forEach((m) => m.removeFromParent());
  for (const { material, shapes } of same.values()) {
    const all = new THREE.Mesh(mergeGeometries(shapes), material);
    shapes.forEach((g) => g.dispose());
    root.add(all);
  }
}

export function buildDrone(renderer: THREE.WebGLRenderer | null, name: string) {
  const sky = renderer && reflections(renderer);
  const a = airframe(sky?.texture ?? null, name);
  const group = new THREE.Group();
  a.ac.scale.setScalar(SCALE);
  group.add(a.ac);
  // Its wheels are only out for the landing
  a.LG.visible = false;
  const hinges = [...a.ail, ...a.flp, ...a.vt.map((v) => v.p)];
  const moving = new Set<THREE.Object3D>([...hinges, a.prop, a.turP, a.WST, a.LG, ...a.navs, a.bcn]);
  hinges.forEach((o) => join(o, moving));
  join(a.turT, moving);
  join(a.turP, new Set([a.turT]));
  join(a.BLD, moving);
  join(a.prop, new Set([a.BLD]));
  a.hp.forEach((h) => join(h.o, moving));
  join(a.WST, new Set(a.hp.map((h) => h.o)));
  join(a.LG, moving);
  join(a.ac, moving);
  const paints = new Set<THREE.MeshStandardMaterial>();
  a.ac.traverse((o) => {
    const m = o as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
    // Its shadow would stay behind: the city's shadows are only drawn when the light changes
    o.castShadow = o.receiveShadow = false;
    if (m.isMesh && m.material.isMeshStandardMaterial) paints.add(m.material);
  });
  a.WST.visible = false;
  const shine = new Map([...paints].map((p) => [p, p.envMapIntensity]));

  const [aim, turned] = [new THREE.Vector3(), new THREE.Quaternion()];
  return {
    group,
    racks: a.hp as Rack[],
    eye: (into: THREE.Vector3) => a.turT.getWorldPosition(into),
    /** Fills or empties the racks. */
    armed(on: boolean) {
      a.WST.visible = on;
    },
    wheels(on: boolean) {
      a.LG.visible = on;
    },
    /** 0 by day, 1 at night: it reflects less. */
    dark(k: number) {
      shine.forEach((much, p) => (p.envMapIntensity = much * (1 - 0.86 * k)));
    },
    /** Turns the propeller, the rudders and the sensor ball, as on Sahan's page. */
    move(step: number, seconds: number, stick: { p: number; r: number }, engine: number, look?: THREE.Vector3) {
      a.prop.rotation.z += step * (6 + engine * 46);
      a.disc.material.opacity = clamp(engine * 0.22, 0, 0.2);
      a.ail[0]!.rotation.x = stick.r * 0.5;
      a.ail[1]!.rotation.x = -stick.r * 0.5;
      a.vt.forEach((t) => (t.p.rotation.x = stick.p * 0.5));
      a.bcn.visible = seconds % 1.2 < 0.15;
      if (!look) return;
      a.turP.getWorldPosition(aim);
      aim.subVectors(look, aim).normalize().applyQuaternion(group.getWorldQuaternion(turned).invert());
      a.turP.rotation.y = Math.atan2(aim.x, aim.z);
      a.turT.rotation.x = Math.asin(clamp(-aim.y, -1, 1));
    },
    dispose() {
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        m.geometry.dispose();
        for (const x of [m.material].flat() as THREE.MeshStandardMaterial[]) {
          x.map?.dispose();
          x.roughnessMap?.dispose();
          x.dispose();
        }
      });
      sky?.dispose();
    },
  };
}
export type Drone = ReturnType<typeof buildDrone>;
