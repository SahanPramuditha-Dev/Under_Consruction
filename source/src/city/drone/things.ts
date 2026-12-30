import * as THREE from 'three';
import type { ThingId } from '../../drone';
import type { Hidden } from './daily';
import { WARM } from '../spy/vision';

/*
 * What the patrol looks for: small things that stand in the city only while the drone flies. What is out tonight, and
 * where, is decided in daily.ts.
 */

const { lerp } = THREE.MathUtils;
/** How large each one is, and how warm. */
const LOOK: Record<ThingId, { size: number; heat: number }> = {
  fire: { size: 1.7, heat: 1 }, boat: { size: 3, heat: 0.35 }, lamp: { size: 2.6, heat: 0.45 }, cat: { size: 1.3, heat: 0.8 }, kite: { size: 2, heat: 0 }, wifi: { size: 1.4, heat: 0.55 },
  suitcase: { size: 1.5, heat: 0 }, dog: { size: 1.5, heat: 0.85 }, stick: { size: 1.4, heat: 0 }, bike: { size: 1.7, heat: 0 }, turtle: { size: 1.6, heat: 0.6 }, balloons: { size: 2.6, heat: 0 }, duck: { size: 3.2, heat: 0 },
};

export interface Thing {
  id: ThingId;
  /** Its middle, in the city. */
  at: THREE.Vector3;
  size: number;
  found: boolean;
}

function soft() {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 1], [0.22, 0.65], [0.55, 0.16], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function buildThings(scene: THREE.Scene, plan: readonly Hidden[]) {
  const group = new THREE.Group();
  scene.add(group);
  const map = soft();
  const paint = (colour: number, own = 0) => new THREE.MeshStandardMaterial({ color: colour, roughness: 0.8, emissive: colour, emissiveIntensity: own, side: THREE.DoubleSide });
  const mesh = (into: THREE.Object3D, shape: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(shape, material);
    m.position.set(x, y, z);
    into.add(m);
    return m;
  };
  const glow = (into: THREE.Object3D, colour: number, size: number, x: number, y: number, z: number) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    into.add(s);
    return s;
  };
  const moves: ((s: number) => void)[] = [];
  const places = new Map(plan.map(({ id, spot }) => [id, spot.at]));
  const make: Record<ThingId, (o: THREE.Group) => void> = {
  /* Logs, stones and a fire */
  fire(o) {
    const wood = paint(0x4a2f1d);
    for (let i = 0; i < 5; i++) mesh(o, new THREE.CylinderGeometry(0.09, 0.11, 1.1, 7).rotateZ(1.25).rotateY((i * Math.PI) / 2.5), wood, 0, 0.2, 0);
    const stone = paint(0x6d6a66);
    for (let i = 0; i < 9; i++) mesh(o, new THREE.DodecahedronGeometry(0.17), stone, Math.cos(i * 0.698) * 0.78, 0.06, Math.sin(i * 0.698) * 0.78);
    const flames = [0xff7a1f, 0xffb43d, 0xffe08a].map((c, i) => mesh(o, new THREE.ConeGeometry(0.38 - i * 0.1, 1.15 - i * 0.25, 9, 1, true).translate(0, 0.5 - i * 0.1, 0), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false, side: THREE.DoubleSide }), 0, 0.15, 0));
    const light = glow(o, 0xff8a3a, 6, 0, 0.7, 0);
    const smoke = [0, 1, 2, 3].map(() => {
      const s = glow(o, 0x9a948c, 1, 0, 1, 0);
      s.material.blending = THREE.NormalBlending;
      return s;
    });
    moves.push((s) => {
      flames.forEach((f, i) => f.scale.set(1 + 0.12 * Math.sin(s * 9 + i * 2), 1 + 0.22 * Math.sin(s * 11 + i * 1.7), 1 + 0.12 * Math.cos(s * 8 + i)));
      light.material.opacity = 0.62 + 0.12 * Math.sin(s * 13) + 0.08 * Math.sin(s * 7.3);
      smoke.forEach((p, i) => {
        const k = (s * 0.22 + i / 4) % 1;
        p.position.set(k * 1.7, 1 + k * 5, k * 0.6);
        p.scale.setScalar(0.7 + k * 2.4);
        p.material.opacity = 0.2 * Math.sin(k * Math.PI);
      });
    });
  },

  /* A rowing boat with a lantern on a pole */
  boat(o) {
    const hull = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(0.72, 0.62, 2);
    mesh(o, hull, paint(0xb5472f, 0.05), 0, 0.42, 0);
    mesh(o, new THREE.TorusGeometry(1, 0.05, 6, 32).rotateX(Math.PI / 2).scale(0.72, 1, 2), paint(0xe9dcc0, 0.08), 0, 0.42, 0);
    for (const z of [-0.8, 0.1, 0.95]) mesh(o, new THREE.BoxGeometry(1.15, 0.06, 0.26), paint(0x9a6b3f), 0, 0.34, z);
    for (const x of [-1, 1]) mesh(o, new THREE.CylinderGeometry(0.03, 0.03, 2.3, 6).rotateZ(x * 1.15), paint(0xc79a62), x * 0.95, 0.42, 0.3);
    mesh(o, new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), paint(0x5c4630), 0, 1, -1.4);
    mesh(o, new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd58a, toneMapped: false }), 0, 1.72, -1.4);
    const light = glow(o, 0xffc36b, 4.4, 0, 1.72, -1.4);
    const [x, y, z] = places.get('boat')!;
    moves.push((s) => {
      o.position.set(x + Math.sin(s * 0.05) * 3, y + Math.sin(s * 1.1) * 0.08, z + Math.cos(s * 0.04) * 3);
      o.rotation.set(Math.sin(s * 0.9) * 0.05, s * 0.04, Math.sin(s * 1.3) * 0.08);
      light.material.opacity = 0.72 + 0.06 * Math.sin(s * 5);
    });
  },

  /* A street lamp that can't decide */
  lamp(o) {
    const iron = paint(0x3d4650);
    mesh(o, new THREE.CylinderGeometry(0.07, 0.11, 3.4, 8), iron, 0, 1.7, 0);
    mesh(o, new THREE.BoxGeometry(0.9, 0.08, 0.12), iron, 0.4, 3.4, 0);
    const bulb = mesh(o, new THREE.BoxGeometry(0.42, 0.1, 0.2), new THREE.MeshBasicMaterial({ toneMapped: false }), 0.68, 3.32, 0) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    const light = glow(o, 0xffe2b0, 5, 0.68, 3.2, 0);
    const pool = mesh(o, new THREE.PlaneGeometry(6, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 0.68, 0.16, 0) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    moves.push((s) => {
      // Mostly on, with short gaps that never come evenly. Slower than three times a second, so that nobody's eyes suffer.
      const on = Math.sin(s * 2.1) + Math.sin(s * 3.7 + 1) + 0.8 * Math.sin(s * 5.3 + 2) > -0.35 ? 1 : 0.08;
      bulb.material.color.set(0xffe9c4).multiplyScalar(0.1 + on);
      light.material.opacity = 0.8 * on;
      pool.material.opacity = 0.5 * on;
    });
  },

  /* A cat that would like to come down */
  cat(o) {
    const [fur, white] = [paint(0xc9793a, 0.03), paint(0xf0e6d8, 0.03)];
    mesh(o, new THREE.SphereGeometry(0.3, 16, 12).scale(0.8, 1.05, 1.15), fur, 0, 0.3, 0);
    mesh(o, new THREE.SphereGeometry(0.17, 12, 10), white, 0, 0.3, 0.22);
    const head = new THREE.Group();
    head.position.set(0, 0.68, 0.2);
    o.add(head);
    mesh(head, new THREE.SphereGeometry(0.2, 14, 12), fur);
    for (const x of [-0.11, 0.11]) mesh(head, new THREE.ConeGeometry(0.07, 0.14, 4), fur, x, 0.2, 0);
    for (const x of [-0.07, 0.07]) mesh(head, new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc8ff8a, toneMapped: false }), x, 0.04, 0.18);
    const tail = mesh(o, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(0.1, 0.05, -0.45), new THREE.Vector3(0.3, 0.45, -0.5)), 10, 0.05, 6), fur, 0, 0.14, -0.28);
    moves.push((s) => {
      head.rotation.y = Math.sin(s * 0.7) * 0.9;
      tail.rotation.y = Math.sin(s * 1.9) * 0.35;
    });
  },

  /* A kite with its tail */
  kite(o) {
    const sail = new THREE.Shape([[0, 1.1], [0.72, 0.25], [0, -0.95], [-0.72, 0.25]].map(([x, y]) => new THREE.Vector2(x, y)));
    const flat = new THREE.Group();
    flat.rotation.set(-1.2, 0.5, 0.2);
    flat.position.y = 0.35;
    o.add(flat);
    mesh(flat, new THREE.ShapeGeometry(sail), paint(0xe2322a, 0.22));
    mesh(flat, new THREE.BoxGeometry(0.05, 2.05, 0.05), paint(0xf3dfb0, 0.1), 0, 0.07, 0.02);
    mesh(flat, new THREE.BoxGeometry(1.44, 0.05, 0.05), paint(0xf3dfb0, 0.1), 0, 0.25, 0.02);
    const bows = [0, 1, 2, 3, 4].map((i) => mesh(o, new THREE.ConeGeometry(0.13, 0.3, 4).rotateZ(Math.PI / 2), paint(i % 2 ? 0xffc93d : 0xf6f0e4, 0.2), 0.4 + i * 0.36, 0.2, 0.75 + Math.sin(i * 1.3) * 0.3));
    moves.push((s) => {
      flat.rotation.x = -1.2 + 0.1 * Math.sin(s * 2.3) * Math.max(0, Math.sin(s * 0.5));
      bows.forEach((b, i) => (b.rotation.y = Math.sin(s * 3 + i) * 0.5));
    });
  },

  /* A box with two aerials that calls out a name that isn't its own */
  wifi(o) {
    mesh(o, new THREE.BoxGeometry(0.9, 0.36, 0.6), paint(0x20252b), 0, 0.24, 0);
    for (const x of [-0.33, 0.33]) mesh(o, new THREE.CylinderGeometry(0.03, 0.035, 0.95, 6).rotateZ(-x * 0.7), paint(0x11151a), x * 1.25, 0.85, -0.2);
    const led = mesh(o, new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3a3a, toneMapped: false }), 0.28, 0.45, 0.2);
    const light = glow(o, 0xff4a4a, 2.2, 0.28, 0.5, 0.2);
    const rings = [0, 1, 2].map(() => mesh(o, new THREE.TorusGeometry(1, 0.025, 6, 40).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff6a5a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), 0, 1.1, 0) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>);
    moves.push((s) => {
      const on = s % 1.1 < 0.5;
      led.visible = light.visible = on;
      rings.forEach((r, i) => {
        const k = (s * 0.4 + i / 3) % 1;
        r.scale.setScalar(lerp(0.3, 2.4, k));
        r.material.opacity = 0.5 * (1 - k);
      });
    });
  },

  /* A yellow suitcase with a ticket */
  suitcase(o) {
    const [shell, trim] = [paint(0xf0b429, 0.12), paint(0x3a3f45)];
    mesh(o, new THREE.BoxGeometry(1.15, 0.85, 0.42), shell, 0, 0.55, 0);
    for (const x of [-0.36, 0, 0.36]) mesh(o, new THREE.BoxGeometry(0.07, 0.8, 0.47), trim, x, 0.55, 0);
    for (const x of [-0.42, 0.42]) mesh(o, new THREE.CylinderGeometry(0.08, 0.08, 0.36, 10).rotateX(Math.PI / 2), trim, x, 0.08, 0);
    mesh(o, new THREE.TorusGeometry(0.2, 0.035, 6, 16, Math.PI), trim, 0, 0.98, 0);
    const tag = mesh(o, new THREE.PlaneGeometry(0.2, 0.36), paint(0xffffff, 0.2), 0.36, 0.85, 0.3);
    o.rotation.set(0, 0.7, 0.05);
    moves.push((s) => (tag.rotation.z = Math.sin(s * 2.1) * 0.35));
  },

  /* A dog that waits */
  dog(o) {
    const [fur, dark, white] = [paint(0xb98046, 0.04), paint(0x4a3222), paint(0xf4ead9, 0.04)];
    mesh(o, new THREE.SphereGeometry(0.32, 16, 12).scale(0.85, 1.25, 0.9), fur, 0, 0.45, 0).rotation.x = -0.35;
    mesh(o, new THREE.SphereGeometry(0.2, 12, 10), white, 0, 0.5, 0.2);
    for (const x of [-0.14, 0.14]) mesh(o, new THREE.CylinderGeometry(0.06, 0.07, 0.55, 8), fur, x, 0.28, 0.24);
    const head = new THREE.Group();
    head.position.set(0, 1, 0.18);
    o.add(head);
    mesh(head, new THREE.SphereGeometry(0.24, 14, 12), fur);
    mesh(head, new THREE.BoxGeometry(0.18, 0.15, 0.24), white, 0, -0.06, 0.24);
    mesh(head, new THREE.SphereGeometry(0.05, 8, 6), dark, 0, 0, 0.37);
    for (const x of [-0.2, 0.2]) mesh(head, new THREE.SphereGeometry(0.11, 10, 8).scale(0.5, 1.4, 0.8), dark, x, 0.02, 0);
    mesh(o, new THREE.TorusGeometry(0.19, 0.035, 6, 20).rotateX(Math.PI / 2 - 0.2), paint(0xd23a2e, 0.15), 0, 0.82, 0.12);
    const tail = new THREE.Group();
    tail.position.set(0, 0.22, -0.28);
    o.add(tail);
    mesh(tail, new THREE.CylinderGeometry(0.03, 0.06, 0.5, 7).translate(0, 0.22, 0).rotateX(-0.9), fur);
    moves.push((s) => {
      tail.rotation.y = Math.sin(s * 9) * 0.5 * Math.max(0, Math.sin(s * 0.8) + 0.5);
      head.rotation.set(0, Math.sin(s * 0.6) * 0.7, Math.sin(s * 0.45) * 0.15);
    });
  },

  /* A USB stick, far too large, like everything one should not touch */
  stick(o) {
    const lean = new THREE.Group();
    lean.rotation.set(-0.5, 0.6, 0);
    lean.position.y = 0.45;
    o.add(lean);
    mesh(lean, new THREE.BoxGeometry(0.62, 1.05, 0.22), paint(0xd23a2e, 0.18));
    mesh(lean, new THREE.BoxGeometry(0.42, 0.46, 0.14), paint(0xc9d0d6, 0.12), 0, 0.72, 0);
    for (const x of [-0.1, 0.1]) mesh(lean, new THREE.BoxGeometry(0.09, 0.12, 0.02), paint(0x23272c), x, 0.8, 0.075);
    mesh(lean, new THREE.PlaneGeometry(0.42, 0.5), paint(0xfaf6ea, 0.25), 0, -0.08, 0.115);
    const light = glow(o, 0x59ff9a, 1.6, 0, 0.5, 0.35);
    moves.push((s) => (light.material.opacity = 0.35 + 0.3 * Math.sin(s * 2.4)));
  },

  /* A red bicycle on its stand */
  bike(o) {
    const [red, dark, steel] = [paint(0xd8342a, 0.14), paint(0x23272c), paint(0xc9d0d6, 0.08)];
    const bar = (a: [number, number], b: [number, number], r = 0.045, m = red) => {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      mesh(o, new THREE.CylinderGeometry(r, r, Math.hypot(dx, dy), 7), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0).rotation.z = Math.atan2(-dx, dy);
    };
    const wheels = [-0.8, 0.8].map((x) => {
      const w = new THREE.Group();
      w.position.set(x, 0.5, 0);
      o.add(w);
      mesh(w, new THREE.TorusGeometry(0.48, 0.055, 8, 28), dark);
      for (let i = 0; i < 4; i++) mesh(w, new THREE.CylinderGeometry(0.012, 0.012, 0.94, 4).rotateZ((i * Math.PI) / 4), steel);
      return w;
    });
    bar([-0.8, 0.5], [-0.25, 1.1]);
    bar([-0.8, 0.5], [-0.1, 0.45]);
    bar([-0.1, 0.45], [-0.3, 1.25]);
    bar([-0.1, 0.45], [0.55, 1.1]);
    bar([-0.25, 1.1], [0.55, 1.12]);
    bar([0.8, 0.5], [0.52, 1.38]);
    mesh(o, new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6).rotateX(Math.PI / 2), steel, 0.52, 1.38, 0);
    mesh(o, new THREE.BoxGeometry(0.36, 0.08, 0.2), dark, -0.31, 1.29, 0);
    o.rotation.set(0.14, -0.5, 0);
    moves.push((s) => (wheels[1]!.rotation.z = s * 0.4));
  },

  /* A sea turtle */
  turtle(o) {
    const [skin, shell] = [paint(0x8a9a5b, 0.05), paint(0x5c4a2c, 0.04)];
    mesh(o, new THREE.SphereGeometry(0.72, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.86, 0.55, 1.1), shell, 0, 0.14, 0);
    for (const [x, z] of [[0, 0], [0, 0.4], [0, -0.42], [0.34, 0.2], [-0.34, 0.2], [0.34, -0.22], [-0.34, -0.22]] as const) mesh(o, new THREE.CylinderGeometry(0.15, 0.17, 0.05, 6), paint(0x8b7440, 0.05), x, 0.5 - (x * x + z * z * 0.7) * 0.75, z).rotation.set(z * 0.8, 0, -x * 0.9);
    mesh(o, new THREE.SphereGeometry(0.2, 12, 10).scale(0.9, 0.85, 1.2), skin, 0, 0.24, 0.95);
    const fins = [[0.78, 0.45, -0.6, 1], [-0.78, 0.45, 0.6, 1], [0.55, -0.7, 0.7, 0.6], [-0.55, -0.7, -0.7, 0.6]].map(([x, z, turn, k]) => {
      const f = mesh(o, new THREE.SphereGeometry(0.42 * k!, 12, 8).scale(1, 0.18, 0.42), skin, x!, 0.12, z!);
      f.rotation.y = turn!;
      return f;
    });
    o.rotation.y = 0.9;
    moves.push((s) => fins.forEach((f, i) => (f.rotation.z = Math.max(0, Math.sin(s * 0.9 + i)) * 0.14)));
  },

  /* A bunch of balloons */
  balloons(o) {
    mesh(o, new THREE.CylinderGeometry(0.05, 0.05, 0.3, 6), paint(0x3a3f45), 0, 0.15, 0);
    const all = [0xe2322a, 0xffc93d, 0x2f8fd8, 0x4bb36a, 0xe86fa8].map((c, i) => {
      const a = i * 1.257;
      const one = new THREE.Group();
      o.add(one);
      const at = [Math.cos(a) * 0.5, 1.9 + (i % 2) * 0.42, Math.sin(a) * 0.5] as const;
      mesh(one, new THREE.SphereGeometry(0.36, 16, 14).scale(1, 1.18, 1), paint(c, 0.25), ...at);
      const string = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.25, 0), new THREE.Vector3(at[0] * 0.3, 1, at[2] * 0.3), new THREE.Vector3(at[0], at[1] - 0.42, at[2]));
      mesh(one, new THREE.TubeGeometry(string, 8, 0.012, 4), paint(0xf4ead9, 0.2));
      return one;
    });
    moves.push((s) => all.forEach((b, i) => b.rotation.set(Math.sin(s * 0.9 + i) * 0.1, 0, Math.cos(s * 0.7 + i * 1.3) * 0.1)));
  },

  /* A rubber duck, larger than it should be */
  duck(o) {
    const [yellow, orange] = [paint(0xffc91f, 0.22), paint(0xff7a1f, 0.2)];
    mesh(o, new THREE.SphereGeometry(1, 24, 16).scale(0.95, 0.72, 1.25), yellow, 0, 0.45, 0);
    mesh(o, new THREE.ConeGeometry(0.45, 0.9, 12).rotateX(-0.9), yellow, 0, 0.95, -1.05);
    for (const x of [-0.85, 0.85]) mesh(o, new THREE.SphereGeometry(0.5, 14, 10).scale(0.3, 0.6, 1), yellow, x, 0.62, -0.1);
    mesh(o, new THREE.SphereGeometry(0.62, 22, 16), yellow, 0, 1.62, 0.6);
    mesh(o, new THREE.SphereGeometry(0.32, 14, 8).scale(1.1, 0.32, 1.1), orange, 0, 1.5, 1.2);
    for (const x of [-0.27, 0.27]) mesh(o, new THREE.SphereGeometry(0.085, 10, 8), paint(0x15181c), x, 1.8, 1.08);
    const [x, y, z] = places.get('duck')!;
    moves.push((s) => {
      o.position.set(x + Math.sin(s * 0.04) * 2, y + Math.sin(s * 0.9) * 0.1, z + Math.cos(s * 0.05) * 2);
      o.rotation.set(Math.sin(s * 0.8) * 0.06, s * 0.07, Math.sin(s * 1.1) * 0.07);
    });
  },
  };
  const spots = new Map(plan.map(({ id }) => {
    const o = new THREE.Group();
    o.position.set(...places.get(id)!);
    group.add(o);
    make[id](o);
    return [id, o];
  }));

  /* Only the heat view shows these */
  const warm = plan.filter(({ id }) => LOOK[id].heat).map(({ id }) => {
    const { heat, size } = LOOK[id];
    const s = glow(group, 0xffffff, size * 1.5, 0, 0, 0);
    s.material.color.setRGB(heat, 0, 0);
    s.material.depthTest = false;
    s.layers.set(WARM);
    return { s, id };
  });

  const list: Thing[] = plan.map(({ id }) => ({ id, at: new THREE.Vector3(), size: LOOK[id].size, found: false }));
  return {
    list, group,
    step(seconds: number, heat: boolean) {
      moves.forEach((m) => m(seconds));
      list.forEach((t) => t.at.copy(spots.get(t.id)!.position).add(LIFT.set(0, t.size * 0.4, 0)));
      warm.forEach(({ s, id }) => {
        s.visible = heat;
        s.position.copy(spots.get(id)!.position).add(LIFT.set(0, LOOK[id].size * 0.3, 0));
      });
    },
    dispose() {
      group.removeFromParent();
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.geometry.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      map.dispose();
    },
  };
}
const LIFT = new THREE.Vector3();
export type Things = ReturnType<typeof buildThings>;
