import * as THREE from 'three';
import { BLACK, BRASS, ease, type Piece, plinth, STEEL, world } from './kit';

const GOLD = '#d3a648';
const FOIL = '#b98f45';
const WHITE = '#eceae4';
const PANEL = '#22365f';

export const SPACE: Piece[] = [
  {
    id: 'sputnik', floor: 'l1', at: [-20, 3, 90], view: { far: 4, up: 1.75, look: 1.62 }, size: [2.6, 2.7, 1.6], top: 2.75,
    build({ m, part, lamp }) {
      m.cylinder(0.5, 0.6, 0.6, 0, 0, 0, '#cfd4d8', 36).cylinder(0.52, 0.52, 0.05, 0, 0.6, 0, STEEL, 36).rod([0, 0.6, 0], [0, 1.4, 0], 0.022, STEEL);
      const ball = part([0, 1.72, 0], (p) => {
        // Two halves of polished metal, a ring of bolts between them, and four long aerials
        p.of('metal').globe(0.36, 0, 0, 0, '#d5d9dc').mesh(new THREE.TorusGeometry(0.362, 0.012, 8, 60).rotateY(Math.PI / 2), 0, 0, 0, '#9aa0a5');
        for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; p.ball(0.011, 0, Math.cos(a) * 0.374, Math.sin(a) * 0.374, '#7e858a'); }
        for (const y of [-1, 1]) for (const z of [-1, 1]) p.mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.05, 18).rotateZ(-Math.PI / 2), 0.31, y * 0.13, z * 0.13, '#aab0b4').rod([0.31, y * 0.14, z * 0.14], [-1.15, y * 0.62, z * 0.62], 0.011, '#c3c8cb', 0.005, 8);
        p.of();
      });
      ball.rotation.set(0, -0.35, 0.18);
      const earth = part([0.82, 0.98, 0.42], (p) => p.mesh(world(0.2, 4.4), 0, 0, 0, '#2f6f94'));
      m.rod([0.5, 0.62, 0.25], [0.82, 0.8, 0.42], 0.012, STEEL);
      m.mesh(new THREE.TorusGeometry(0.29, 0.003, 6, 70).rotateX(1.25), 0.82, 0.98, 0.42, BRASS);
      const moon = lamp([0, 0, 0], (g) => g.ball(0.02, 0, 0, 0, '#ffe5a5'));
      const wave = [0, 1, 2].map(() => lamp([0, 1.72, 0], (g) => g.mesh(new THREE.TorusGeometry(1, 0.008, 6, 60), 0, 0, 0, '#8fd0ff'), { transparent: true, opacity: 0, depthWrite: false }));
      return (on, _, s, step) => {
        earth.rotation.y += step * 0.25;
        ball.rotation.y = -0.35 + 0.1 * Math.sin(s * 0.4);
        const a = s * (0.5 + on);
        moon.position.set(0.82 + Math.cos(a) * 0.29, 0.98 + Math.sin(a) * 0.29 * Math.cos(1.25), 0.42 + Math.sin(a) * 0.29 * Math.sin(1.25));
        wave.forEach((w, i) => { const k = (s * 0.55 + i / 3) % 1; w.scale.setScalar(0.4 + k * 0.85); w.material.opacity = on * 0.55 * (1 - k); });
      };
    },
  },
  {
    id: 'apollo', floor: 'l1', at: [-12.45, -12.9, 0], view: { far: 5.9, up: 1.85, look: 1.9, side: 0.12 }, size: [4.2, 3.9, 3.6], top: 4.1,
    build({ m, part, glow }) {
      m.cylinder(2.2, 2.35, 0.24, 0, 0, 0, '#cfd4d8', 56).cylinder(2.22, 2.22, 0.04, 0, 0.24, 0, STEEL, 56);
      for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.55; m.rod([Math.cos(a) * 1.3, 0.28, Math.sin(a) * 1.3], [Math.cos(a) * 1.15, 0.62, Math.sin(a) * 1.15], 0.06, STEEL); }
      // The blunt shield that met the air first, burnt brown
      m.mesh(new THREE.LatheGeometry([[0, 0.42], [0.8, 0.46], [1.4, 0.58], [1.84, 0.78], [1.93, 0.92], [1.88, 1.02]].map(([r, y]) => new THREE.Vector2(r, y)), 64), 0, 0, 0, '#4d3323');
      const cone = (y: number) => 1.88 + ((0.42 - 1.88) * (y - 1.02)) / 2.5;
      const wall = (from: number, to: number, start: number, long: number, shade: string, out = 0, inner = false) => {
        const line = [from, to].map((y) => new THREE.Vector2(cone(y) + out, y));
        const g = new THREE.LatheGeometry(inner ? line.reverse() : line, Math.max(6, Math.round((long / (Math.PI * 2)) * 64)), start, long);
        return g;
      };
      const gap = 0.36;
      const [low, high] = [1.32, 2.42];
      // LatheGeometry starts its turn at +z, which is where the hatch is
      m.of('metal').mesh(wall(1.02, low, 0, Math.PI * 2, ''), 0, 0, 0, '#8d6d4d').mesh(wall(high, 3.52, 0, Math.PI * 2, ''), 0, 0, 0, '#9a7a58').mesh(wall(low, high, gap, Math.PI * 2 - gap * 2, ''), 0, 0, 0, '#93734f').of();
      m.mesh(wall(1.0, 3.4, 0, Math.PI * 2, '', -0.07, true), 0, 0, 0, '#565b5e');
      m.cylinder(0.38, 0.42, 0.3, 0, 3.52, 0, '#6b5a48', 36).cylinder(0.3, 0.3, 0.05, 0, 3.82, 0, STEEL, 36);
      for (const y of [1.3, 1.9, 2.44, 3.0]) for (const [a, l] of y === 1.9 ? [[gap, Math.PI * 2 - gap * 2]] : [[0, Math.PI * 2]]) m.mesh(wall(y, y + 0.025, a!, l!, '', 0.012), 0, 0, 0, '#5d4531');
      for (let i = 0; i < 22; i++) { const a = gap + 0.14 + (i / 22) * (Math.PI * 2 - gap * 2); m.rod([Math.sin(a) * (cone(1.06) + 0.01), 1.06, Math.cos(a) * (cone(1.06) + 0.01)], [Math.sin(a) * (cone(3.4) + 0.01), 3.4, Math.cos(a) * (cone(3.4) + 0.01)], 0.008, '#6b4f37', 0.008, 5); }
      // Windows, and the small engines that steered it
      for (const s of [-1, 1]) {
        const a = s * 0.72;
        const r = cone(2.35) + 0.015;
        m.at(Math.sin(a) * r, 2.35, Math.cos(a) * r, (a * 180) / Math.PI, (w) => w.tilted(0.36, 0.3, 0.05, 0, 0, 0, -0.53, '#3f3a35').of('gloss').tilted(0.27, 0.21, 0.07, 0, 0, 0, -0.53, '#11161b').of());
        for (const k of [0, 0.1]) { const b = s * (1.15 + k); const q = cone(1.45) + 0.01; m.mesh(new THREE.SphereGeometry(0.045, 12, 8), Math.sin(b) * q, 1.45, Math.cos(b) * q, BLACK); }
      }
      // Three seats side by side, and a panel full of switches above them
      for (const x of [-0.52, 0, 0.52]) m.of('fabric').tilted(0.42, 0.09, 0.95, x, 1.42, 0.1, 0.22, '#c9c3b4').tilted(0.42, 0.62, 0.1, x, 1.62, -0.42, -0.35, '#d5cfc0').of().tilted(0.05, 0.02, 0.9, x - 0.1, 1.48, 0.1, 0.22, '#7a4a35').tilted(0.05, 0.02, 0.9, x + 0.1, 1.48, 0.1, 0.22, '#7a4a35');
      m.tilted(1.35, 0.5, 0.06, 0, 2.2, -0.3, 0.5, '#6d757a');
      for (let i = 0; i < 40; i++) glow.tilted(0.03, 0.03, 0.01, -0.6 + (i % 10) * 0.133, 2.06 + Math.floor(i / 10) * 0.095, -0.34 + Math.floor(i / 10) * 0.052, 0.5, ['#ffcf73', '#9fe0b0', '#ff8f6b', '#e6eef2'][(i * 7) % 4]!);
      glow.box(0.7, 0.02, 0.04, 0, 2.62, 0.25, '#ffe9c4');
      const hatch = part([Math.sin(-gap) * cone(1.87), 0, Math.cos(gap) * cone(1.87)], (p) => {
        const back = [-Math.sin(-gap) * cone(1.87), 0, -Math.cos(gap) * cone(1.87)] as const;
        p.of('metal').mesh(wall(low + 0.01, high - 0.01, -gap, gap * 2, ''), ...back, '#8f7050').mesh(wall(low + 0.01, high - 0.01, -gap, gap * 2, '', -0.05, true), ...back, '#a9aeb1').of();
        const r = cone(1.95) + 0.02;
        p.at(back[0], 1.95, back[2] + r, 0, (w) => w.of('gloss').tilted(0.22, 0.22, 0.04, 0, 0, 0, -0.53, '#11161b').of());
      });
      return (on) => void (hatch.rotation.y = -1.9 * ease(on));
    },
  },
  {
    id: 'voyager', floor: 'l1', at: [12.45, -12.7, 0], view: { far: 5.6, up: 1.85, look: 1.95, side: 0.2 }, size: [4.6, 3.6, 2.6], top: 3.85,
    build({ m, part, lamp }) {
      m.cylinder(0.75, 0.9, 0.5, 0, 0, 0, '#cfd4d8', 40).cylinder(0.77, 0.77, 0.04, 0, 0.5, 0, STEEL, 40).rod([0, 0.5, 0], [0, 1.45, 0], 0.04, STEEL);
      const craft = part([0, 1.75, 0], (p) => {
        // Ten sides, with the great dish above
        p.of('metal').mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.24, 10), 0, 0, 0, '#34383b');
        for (let i = 0; i < 10; i++) { const a = ((i + 0.5) / 10) * Math.PI * 2; p.at(Math.sin(a) * 0.425, 0, Math.cos(a) * 0.425, (a * 180) / Math.PI, (q) => q.box(0.2, 0.17, 0.02, 0, -0.085, 0, i % 3 ? FOIL : WHITE)); }
        const dish = new THREE.LatheGeometry([[0, 0], [0.4, 0.045], [0.8, 0.17], [1.08, 0.32], [1.1, 0.34], [1.08, 0.35], [0.8, 0.2], [0.4, 0.075], [0, 0.03]].map(([r, y]) => new THREE.Vector2(r, y)), 56);
        p.of('plaster').mesh(dish.rotateX(0.5), 0, 0.2, 0.05, WHITE).of();
        for (let i = 0; i < 3; i++) { const a = i * 2.09 + 0.3; const v = new THREE.Vector3(Math.cos(a) * 0.62, 0.12, Math.sin(a) * 0.62).applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.5); const f = new THREE.Vector3(0, 0.72, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.5); p.rod([v.x, v.y + 0.2, v.z + 0.05], [f.x, f.y + 0.2, f.z + 0.05], 0.011, '#c8ccce'); if (!i) p.mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.07, 20).rotateX(0.5), f.x, f.y + 0.2, f.z + 0.05, WHITE); }
        // One arm for the cameras, one for the power, and a long thin one to feel magnetic fields
        const truss = (from: [number, number, number], to: [number, number, number], w: number, steps: number, shade: string) => {
          const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
          const at = (k: number, c: number) => { const v = a.clone().lerp(b, k); const t = c * 2.094; return [v.x, v.y + Math.cos(t) * w, v.z + Math.sin(t) * w] as [number, number, number]; };
          for (let c = 0; c < 3; c++) { p.rod(at(0, c), at(1, c), 0.006, shade, 0.006, 5); for (let i = 0; i < steps; i++) p.rod(at(i / steps, c), at((i + 1) / steps, (c + 1) % 3), 0.004, shade, 0.004, 4); }
        };
        truss([0.42, 0, 0], [1.32, 0.02, 0.1], 0.05, 9, '#c8ccce');
        p.box(0.2, 0.2, 0.18, 1.4, -0.08, 0.1, '#e4e2dc').of('metal').mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 18).rotateX(Math.PI / 2), 1.4, 0.19, 0.2, '#4c5054').mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 16).rotateX(Math.PI / 2), 1.52, 0.02, 0.2, '#4c5054').of();
        p.rod([-0.42, 0, 0], [-0.75, -0.06, 0], 0.02, '#8d9397');
        for (let i = 0; i < 3; i++) { p.of('metal').mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 18).rotateZ(Math.PI / 2 + 0.17), -0.88 - i * 0.26, -0.085 - i * 0.045, 0, '#3a3e41'); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; p.at(-0.88 - i * 0.26, -0.085 - i * 0.045, 0, 0, (q) => q.box(0.2, 0.05, 0.008, 0, Math.cos(a) * 0.1 - 0.025, Math.sin(a) * 0.1, '#565b5f')); } p.of(); }
        truss([-0.25, -0.05, -0.35], [-2.0, 0.62, -0.75], 0.045, 18, '#d8b469');
        for (const s of [-1, 1]) p.rod([0.1, -0.1, 0.3], [0.1 + s * 1.15, -0.85, 0.75], 0.008, '#c8ccce', 0.005, 6);
      });
      // The gold record, larger than life so its lines can be seen
      const record = part([1.02, 1.05, 0.72], (p) => {
        p.of('metal').mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.012, 64).rotateX(Math.PI / 2), 0, 0, 0, GOLD).mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.016, 40).rotateX(Math.PI / 2), 0, 0, 0, '#efd38c').mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 14).rotateX(Math.PI / 2), 0, 0, 0, STEEL);
        for (let i = 0; i < 11; i++) p.mesh(new THREE.TorusGeometry(0.115 + i * 0.017, 0.0022, 5, 70), 0, 0, 0.0065, '#a77a28');
        p.of().box(0.09, 0.012, 0.004, 0.0, 0.045, 0.008, '#7d5a1c').box(0.05, 0.008, 0.004, 0.0, -0.045, 0.008, '#7d5a1c');
      });
      m.box(0.34, 0.6, 0.26, 1.02, 0, 0.66, '#cfd4d8').rod([1.02, 0.6, 0.62], [1.02, 1.05, 0.68], 0.018, STEEL);
      const ring = lamp([1.02, 1.05, 0.7], (g) => g.mesh(new THREE.TorusGeometry(0.325, 0.007, 8, 64), 0, 0, 0, '#ffd77d'), { transparent: true, opacity: 0 });
      return (on, _, s, step) => {
        record.rotation.z -= step * on * 1.74;
        craft.rotation.y = -0.3 + 0.12 * Math.sin(s * 0.25);
        ring.material.opacity = on * (0.6 + 0.4 * Math.sin(s * 4));
      };
    },
  },
  {
    id: 'raavana', floor: 'l1', at: [20.2, 4, -90], view: { far: 2.7, up: 1.72, look: 1.48 }, size: [1.6, 2.1, 1.1], top: 2.15,
    build({ m, part, lamp }) {
      plinth(m, 1.0, 0.86, 0.9, '#cfd4d8');
      m.rod([0, 0.86, 0], [0, 1.15, 0], 0.016, STEEL);
      const cube = part([0, 1.5, 0], (p) => {
        // A cube of 10 cm, shown three times as large: solar cells on its sides, and aerials that unfold
        p.of('metal').box(0.3, 0.33, 0.3, 0, -0.165, 0, '#c9cdd0').of();
        for (const a of [-1, 1]) for (const b of [-1, 1]) p.of('metal').box(0.026, 0.35, 0.026, a * 0.145, -0.175, b * 0.145, '#9ba1a6').of();
        for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * 90, (q) => {
          q.of('gloss');
          for (const x of [-0.062, 0.062]) for (const y of [-0.075, 0.075]) if (k || x > 0 || y < 0) q.box(0.115, 0.138, 0.006, x, y - 0.069, 0.152, PANEL).box(0.1, 0.004, 0.007, x, y - 0.02, 0.153, '#8fa3c9').box(0.1, 0.004, 0.007, x, y + 0.02, 0.153, '#8fa3c9');
          if (!k) q.of('metal').mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.05, 26).rotateX(Math.PI / 2), -0.062, 0.075, 0.17, BLACK).of('gloss').mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.004, 22).rotateX(Math.PI / 2), -0.062, 0.075, 0.197, '#3a5b86');
          q.of();
        });
        p.of('gloss').box(0.2, 0.006, 0.2, 0, 0.166, 0, PANEL).of();
      });
      const aerials = [0, 1, 2, 3].map((i) => {
        const a = new THREE.Group();
        const line = part([0, 0, 0], (p) => p.of('metal').box(0.014, 0.004, 0.44, 0, 0, 0.22, '#d8c07a'));
        a.add(line);
        a.position.set(Math.sin((i * Math.PI) / 2) * 0.15, -0.165, Math.cos((i * Math.PI) / 2) * 0.15);
        a.rotation.y = (i * Math.PI) / 2;
        cube.add(a);
        return line;
      });
      const pulse = lamp([0, 1.5, 0], (g) => g.mesh(new THREE.TorusGeometry(1, 0.006, 6, 60).rotateX(Math.PI / 2), 0, 0, 0, '#ffd77d'), { transparent: true, opacity: 0, depthWrite: false });
      return (on, _, s, step) => {
        const open = ease(on);
        cube.rotation.y += step * (0.18 + on * 0.5);
        cube.position.y = 1.5 + 0.02 * Math.sin(s);
        aerials.forEach((l) => (l.rotation.x = -1.5 + open * 1.65));
        const k = (s * 0.5) % 1;
        pulse.scale.setScalar(0.25 + k * 0.5);
        pulse.material.opacity = on * 0.5 * (1 - k);
      };
    },
  },
];
