import * as THREE from 'three';
import type { Massing } from '../massing';
import { BRASS, ease, horn, type Piece, plinth, STEEL, world } from './kit';

const BONE = '#b59a72';
const DARK = '#3a2f25';

/** A Triceratops skull that points to +x, 2.3 m from the frill to the beak. */
export function hornedSkull(m: Massing) {
  // The skull points to the right. Each ring is where, how high the middle is, how tall and how wide
  const rings = [[-0.35, 1.42, 0.3, 0.34], [-0.1, 1.42, 0.33, 0.38], [0.2, 1.36, 0.32, 0.34], [0.5, 1.26, 0.28, 0.24], [0.8, 1.16, 0.25, 0.19], [1.02, 1.08, 0.22, 0.14], [1.2, 1.0, 0.16, 0.08], [1.3, 0.92, 0.08, 0.035]] as const;
  m.loft(rings.map(([x, y, h, w]) => Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2;
    return [x, y + Math.sin(a) * h, Math.cos(a) * w * (Math.sin(a) > 0 ? 1 - 0.25 * Math.sin(a) : 1)] as [number, number, number];
  }).reverse()), BONE);
  // The lower jaw, with its row of teeth
  m.loft(([[-0.2, 1.02, 0.1, 0.2], [0.2, 0.92, 0.11, 0.17], [0.7, 0.8, 0.09, 0.11], [1.02, 0.74, 0.09, 0.06], [1.18, 0.8, 0.05, 0.025]] as const).map(([x, y, h, w]) => Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return [x, y + Math.sin(a) * h, Math.cos(a) * w] as [number, number, number];
  }).reverse()), BONE);
  for (const s of [-1, 1]) for (let i = 0; i < 11; i++) m.box(0.032, 0.09, 0.03, 0.02 + i * 0.058, 0.96 - i * 0.014, s * (0.19 - i * 0.008), '#d8c7a4');
  // The great frill: a shield that opens backwards, with bony points along its edge
  const shield = new THREE.LatheGeometry([[0, 0], [0.45, 0.05], [0.86, 0.2], [1.02, 0.34], [1.0, 0.39], [0.82, 0.27], [0.42, 0.12], [0, 0.08]].map(([r, y]) => new THREE.Vector2(r, y)), 40);
  const tip = (g: THREE.BufferGeometry) => g.scale(1, 1, 0.92).rotateZ(1.02).translate(-0.42, 1.62, 0);
  m.mesh(tip(shield), 0, 0, 0, BONE);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    if (Math.cos(a) < -0.62) continue;
    m.mesh(tip(new THREE.ConeGeometry(0.085, 0.17, 7).scale(1, 1, 0.6).rotateZ(-Math.PI / 2).translate(1.06, 0.37, 0).rotateY(a)), 0, 0, 0, '#a78b63');
  }
  // Eyes, nostrils and the openings of the cheeks
  for (const s of [-1, 1]) {
    m.mesh(new THREE.TorusGeometry(0.105, 0.032, 8, 22), 0.22, 1.47, s * 0.315, BONE).mesh(new THREE.SphereGeometry(0.1, 16, 12).scale(1, 1, 0.35), 0.22, 1.47, s * 0.3, DARK);
    m.mesh(new THREE.SphereGeometry(0.1, 14, 10).scale(1.25, 0.9, 0.3), 0.9, 1.12, s * 0.158, DARK).mesh(new THREE.SphereGeometry(0.1, 14, 10).scale(1.2, 0.7, 0.35), -0.12, 1.22, s * 0.36, DARK);
    horn(m, [[0.14, 1.62, s * 0.2], [0.38, 1.95, s * 0.3], [0.78, 2.12, s * 0.36], [1.2, 2.1, s * 0.34]], 0.12, 0.012, '#8f7552', 18);
  }
  horn(m, [[0.86, 1.33, 0], [0.97, 1.5, 0], [1.1, 1.62, 0]], 0.09, 0.014, '#8f7552', 8);
}

export const DEEP: Piece[] = [
  {
    id: 'tools', floor: 'b2', at: [-20.4, -4.4, 90], view: { far: 2.5, up: 1.72, look: 1.22, side: -0.2 }, size: [1.6, 1.7, 1.1], top: 2.05,
    build({ m, glow, pane, part }) {
      plinth(m, 1.5, 0.86, 0.95, '#6b6054');
      m.box(1.36, 0.06, 0.8, 0, 0.86, 0, '#a98a5c');
      for (const x of [-0.69, 0.69]) for (const z of [-0.41, 0.41]) m.box(0.025, 0.7, 0.025, x, 0.86, z, BRASS);
      m.box(1.42, 0.03, 0.86, 0, 1.56, 0, STEEL);
      glow.box(1.2, 0.012, 0.03, 0, 1.545, 0.3, '#fff0d2');
      pane.box(1.38, 0.7, 0.01, 0, 0.86, 0.41, '#ffffff').box(0.01, 0.7, 0.82, 0.69, 0.86, 0, '#ffffff').box(0.01, 0.7, 0.82, -0.69, 0.86, 0, '#ffffff');
      // Small blades of quartz in two rows, and three points cut from bone
      const blades = Array.from({ length: 9 }, (_, i) => {
        const at: [number, number, number] = [-0.5 + (i % 5) * 0.25 + (i > 4 ? 0.12 : 0), 0.97, i > 4 ? 0.2 : -0.04];
        return part(at, (p) => {
          const g = new THREE.CylinderGeometry(0.012, 0.05 + (i % 3) * 0.008, 0.15 + (i % 4) * 0.015, 5, 1).toNonIndexed();
          g.scale(1, 1, 0.34).rotateZ(i % 2 ? 0.25 : -0.2);
          g.computeVertexNormals();
          p.of('gloss').mesh(g, 0, 0, 0, ['#e9e4dc', '#d9d6d2', '#f1ece2'][i % 3]!);
        });
      });
      for (let i = 0; i < 3; i++) horn(m, [[-0.3 + i * 0.3, 0.94, -0.3], [-0.2 + i * 0.3, 0.95, -0.27], [-0.06 + i * 0.3, 0.94, -0.28]], 0.02, 0.004, '#c5a878', 6, 8);
      return (on, _, s) => blades.forEach((b, i) => {
        const up = ease(on * 1.8 - i * 0.09);
        b.position.y = 0.97 + up * (0.22 + 0.02 * Math.sin(s * 1.4 + i));
        b.rotation.set(-Math.PI / 2 * (1 - up), s * 0.6 * up + i, 0, 'YXZ');
      });
    },
  },
  {
    id: 'ammonite', floor: 'b2', at: [20, 6.2, -90], view: { far: 3.7, up: 1.7, look: 1.42, side: -0.15 }, size: [2, 2.4, 1.4], top: 2.6,
    build({ m, part }) {
      plinth(m, 1.9, 0.5, 1.1, '#6b6054');
      m.rod([0, 0.5, -0.1], [0, 0.95, -0.1], 0.04, STEEL);
      const [turns, grow] = [3.6, Math.log(2.05) / (Math.PI * 2)];
      const far = (a: number) => 0.62 * Math.exp((a - turns * Math.PI * 2) * grow);
      const wide = (2.05 - 1) / (2.05 + 1);
      const half = (side: 1 | -1) => (p: import('../massing').Massing) => {
        const steps = 230;
        const rings = Array.from({ length: steps + 1 }, (_, k) => {
          const a = (k / steps) * turns * Math.PI * 2;
          const [r, w] = [far(a), far(a) * wide * (1 + 0.075 * Math.sin(a * 24))];
          return Array.from({ length: 11 }, (_, i) => {
            const b = (i / 10) * Math.PI;
            const out = r + Math.cos(b) * w;
            return [Math.cos(a) * out, Math.sin(a) * out, side * Math.sin(b) * w * 0.95] as [number, number, number];
          });
        });
        if (side === -1) rings.forEach((r) => r.reverse());
        p.loft(rings, '#96734a');
        // Inside: a wall between each chamber, which the animal closed as it grew
        for (let i = 0; i < 56; i++) {
          const a = 3 + i * 0.29;
          if (a > (turns - 0.75) * Math.PI * 2) break;
          const [r, w] = [far(a), far(a) * wide];
          const points = [-0.92, -0.4, 0.2, 0.92].map((n, j) => {
            const b = a - [0, 0.1, 0.12, 0][j]!;
            return [Math.cos(b) * (r + n * w), Math.sin(b) * (r + n * w), side * 0.004] as [number, number, number];
          });
          p.tube(points, 0.008 + r * 0.01, '#f0dfba', 8);
        }
        const rim = (edge: 1 | -1) => Array.from({ length: 90 }, (_, k) => {
          const a = 1 + (k / 89) * (turns * Math.PI * 2 - 1);
          return [Math.cos(a) * far(a) * (1 + edge * wide), Math.sin(a) * far(a) * (1 + edge * wide), side * 0.002] as [number, number, number];
        });
        p.tube(rim(1), 0.012, '#f0dfba', 200);
      };
      const [front, back] = [part([0, 1.5, 0], half(1)), part([0, 1.5, 0], half(-1))];
      return (on, _, s) => {
        const open = ease(on);
        // The front half swings away like a door
        front.position.set(-0.86 * open, 1.5, 0.12 * open);
        front.rotation.y = -Math.PI * 0.94 * open;
        back.position.x = 0.5 * open;
        back.rotation.y = 0.05 * Math.sin(s * 0.6) * open;
      };
    },
  },
  {
    id: 'asteroid', floor: 'b2', at: [20, -5.4, -90], view: { far: 3.6, up: 1.75, look: 1.5 }, size: [2.2, 2.4, 1.4], top: 2.6,
    build({ m, part, lamp }) {
      m.cylinder(0.62, 0.7, 0.5, 0, 0, 0, '#6b6054', 36).cylinder(0.64, 0.64, 0.05, 0, 0.5, 0, STEEL, 36).rod([0, 0.55, 0], [0, 0.98, 0], 0.03, BRASS);
      m.mesh(new THREE.TorusGeometry(0.72, 0.014, 8, 60, Math.PI * 1.1).rotateZ(-1.2), 0, 1.55, 0, BRASS);
      const earth = part([0, 1.55, 0], (p) => p.mesh(world(0.56, 2.2), 0, 0, 0, '#2f6f94'));
      const rock = part([0, 0, 0], (p) => {
        const g = new THREE.IcosahedronGeometry(0.075, 2);
        const q = g.attributes.position!;
        for (let i = 0; i < q.count; i++) { const k = 1 + 0.22 * Math.sin(q.getX(i) * 60 + q.getY(i) * 47); q.setXYZ(i, q.getX(i) * k * 1.2, q.getY(i) * k, q.getZ(i) * k); }
        g.computeVertexNormals();
        p.mesh(g, 0, 0, 0, '#5b4b3e');
      });
      const soft = { transparent: true, opacity: 0, depthWrite: false } as const;
      const tail = lamp([0, 0, 0], (p) => p.mesh(new THREE.ConeGeometry(0.085, 0.75, 16, 1, true).translate(0, 0.42, 0), 0, 0, 0, '#ffa04d'), { ...soft, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
      const flash = lamp([0, 0, 0], (p) => p.globe(1, 0, 0, 0, '#ffe0a8'), { ...soft, blending: THREE.AdditiveBlending });
      const smoke = lamp([0, 1.55, 0], (p) => p.globe(0.6, 0, 0, 0, '#2b241f'), soft);
      const ring = lamp([0, 1.55, 0], (p) => p.mesh(new THREE.TorusGeometry(1, 0.02, 8, 60), 0, 0, 0, '#ff9b50'), soft);
      const hit = new THREE.Vector3(-0.3, 0.32, 0.36).normalize();
      const [from, at] = [new THREE.Vector3(-1.5, 2.75, 1.15), hit.clone().multiplyScalar(0.57).add(new THREE.Vector3(0, 1.55, 0))];
      const way = from.clone().sub(at).normalize();
      tail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way);
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), hit);
      return (on, t, s) => {
        const c = on > 0.02 ? t % 11 : 0;
        const fall = Math.min(1, c / 2.4);
        rock.visible = on < 0.02 || fall < 1;
        rock.position.lerpVectors(from, at, fall * fall);
        rock.rotation.set(s * 0.8, s, 0);
        tail.position.copy(rock.position);
        tail.material.opacity = rock.visible ? 0.8 * fall : 0;
        const after = c - 2.4;
        flash.position.copy(at);
        flash.scale.setScalar(0.05 + Math.max(0, after) * 0.5);
        flash.material.opacity = after > 0 ? Math.max(0, 1 - after * 1.4) : 0;
        const spread = Math.max(0, Math.min(1, after / 3.4)) * Math.PI * 0.95;
        ring.position.copy(hit).multiplyScalar(Math.cos(spread) * 0.58).add(earth.position);
        ring.scale.setScalar(Math.max(0.01, Math.sin(spread) * 0.59));
        ring.material.opacity = after > 0 ? Math.max(0, 1 - after / 3.4) : 0;
        smoke.material.opacity = after > 0 ? 0.8 * ease(after / 3.5) * (1 - ease((c - 9) / 2)) : 0;
      };
    },
  },
];
