import * as THREE from 'three';
import { BLACK, board, BRASS, ease, FONT, gear, OAK, type Piece, plinth, STEEL, TEAK } from './kit';

const BRICK = '#8f5540';
const GRANITE = '#8c867b';
const EARTH = '#7b5b3e';
const BRONZE = '#a5753a';
const IRON = '#30363b';
const GREEN = '#2f5b48';

const BLUE = '#4f9fb8';

export const MACHINES: Piece[] = [
  {
    id: 'bisokotuwa', floor: 'b1', at: [-19.2, 3.2, 90], view: { far: 5.9, up: 1.8, look: 1.35, side: 0.12 }, size: [4.8, 2.9, 2], top: 3.0,
    build({ m, lamp, part }) {
      m.box(5, 0.16, 2, 0, 0, 0, STEEL).box(4.8, 0.3, 1.8, 0, 0.16, 0, GRANITE);
      // The bank of the reservoir, cut open so the well can be seen
      const bank = new THREE.Shape([[-1.5, 0], [1.75, 0], [0.7, 1.95], [-0.62, 1.95]].map(([x, y]) => new THREE.Vector2(x, y)));
      m.mesh(new THREE.ExtrudeGeometry(bank, { depth: 0.8, bevelEnabled: false }), 0, 0.46, -0.85, EARTH);
      m.of('grass').box(1.4, 0.07, 0.86, 0.04, 2.4, -0.45, '#7f9a55').of();
      for (let i = 0; i < 7; i++) m.of('stone').box(0.36, 0.12, 0.84, -1.42 + i * 0.13, 0.5 + i * 0.27, -0.44, i % 2 ? '#9b958a' : GRANITE).of();
      // The square well, lined with thin slabs. Its front is left open
      for (let r = 0; r < 9; r++) {
        const y = 0.5 + r * 0.24;
        for (const s of [-1, 1]) if (!(r < 2)) m.of('stone').box(0.13, 0.225, 0.98, s * 0.46, y, -0.02, (r + (s > 0 ? 1 : 0)) % 2 ? '#a39d91' : '#938d81').of();
        for (let k = 0; k < 2; k++) m.of('stone').box(0.38, 0.225, 0.1, -0.2 + k * 0.4, y, -0.46, (r + k) % 2 ? '#a8a296' : '#979184').of();
      }
      m.box(0.92, 0.1, 1, 0, 0.42, 0, '#7d776c');
      // The two tunnels
      for (const s of [-1, 1]) m.of('stone').box(1.35, 0.12, 0.72, s * 1.13, 0.95, -0.05, GRANITE).box(1.35, 0.08, 0.72, s * 1.13, 0.44, -0.05, GRANITE).box(1.35, 0.44, 0.1, s * 1.13, 0.52, -0.42, '#857f74').of();
      // Fields and young rice below the bank
      m.of('grass').box(0.72, 0.09, 1.7, 2.04, 0.46, 0, '#7d9a4c').of();
      for (let i = 0; i < 24; i++) m.of('leaf').fronds(3, 0.16, 0.02, 1.78 + (i % 4) * 0.17, 0.54, -0.7 + Math.floor(i / 4) * 0.28, '#8fb552', 1.2).of();
      const water = { transparent: true, opacity: 0.72 } as const;
      lamp([-1.86, 0.46, 0], (g) => g.box(1.0, 1.5, 1.66, 0, 0, 0, BLUE), { ...water, opacity: 0.6 });
      const well = lamp([0, 0.52, 0], (g) => g.box(0.78, 1, 0.8, 0, 0, 0, BLUE), water);
      const run = [-1, 1].map((s) => lamp([s * 1.13, 0.52, 0], (g) => g.box(1.35, 0.18, 0.6, 0, 0, 0, BLUE), water));
      const gate = part([-0.62, 0.52, 0], (p) => p.of('wood').box(0.07, 0.5, 0.7, 0, 0, 0, TEAK).of().box(0.05, 1.9, 0.09, 0, 0.45, 0.2, OAK).box(0.05, 1.9, 0.09, 0, 0.45, -0.2, OAK));
      const drops = Array.from({ length: 16 }, () => lamp([0, 0, 0], (g) => g.ball(0.032, 0, 0, 0, '#d9f3f7')));
      return (on, _, s) => {
        const open = ease(on);
        gate.position.y = 0.52 + open * 0.44;
        well.scale.y = 0.12 + open * (0.72 + 0.02 * Math.sin(s * 4));
        run[0]!.scale.y = 0.3 + 1.2 * open;
        run[1]!.scale.y = 0.15 + 0.85 * open;
        drops.forEach((d, i) => {
          const k = (s * 0.17 + i / 16) % 1;
          d.visible = open > 0.3;
          const x = -1.9 + k * 3.7;
          // It climbs in the well, loses its force there, and leaves calmly
          const up = Math.max(0, 1 - Math.abs(x) / 0.42);
          d.position.set(x, 0.62 + up * 0.55 + 0.02 * Math.sin(s * 5 + i), 0.28 + 0.1 * Math.sin(i * 7));
        });
      };
    },
  },
  {
    id: 'antikythera', floor: 'b1', at: [-12.45, -13.6, 0], view: { far: 2.35, up: 1.66, look: 1.42, side: 0.16 }, size: [1.5, 2.1, 1], top: 2.12,
    build({ m, pane, part }) {
      plinth(m, 1.3, 0.94, 0.85, '#c9b79d');
      // A wooden case, open in front, with the bronze wheels behind glass
      for (const s of [-1, 1]) m.of('wood').box(0.05, 0.92, 0.3, s * 0.42, 0.94, 0, TEAK).box(0.89, 0.05, 0.3, 0, s > 0 ? 1.83 : 0.94, 0, TEAK).of();
      m.of('wood').box(0.84, 0.86, 0.03, 0, 0.97, -0.13, '#533420').of();
      pane.box(0.8, 0.84, 0.008, 0, 0.98, 0.15, '#ffffff');
      const wheels: [x: number, y: number, r: number, teeth: number, z: number, speed: number, shade: string][] = [
        [0, 1.41, 0.3, 112, -0.06, 1, BRONZE], [0.27, 1.62, 0.085, 32, -0.06, -3.5, '#c08c48'], [-0.29, 1.62, 0.085, 32, -0.03, -3.5, '#8b6a35'], [0.02, 1.41, 0.17, 64, 0.0, -1.75, '#bb8a4c'],
        [0.25, 1.4, 0.075, 28, 0.0, 4, '#98713a'], [-0.27, 1.13, 0.11, 40, -0.05, -2.8, '#c08c48'], [0.27, 1.13, 0.12, 44, -0.05, -2.6, '#8b6a35'], [0.0, 1.41, 0.06, 20, 0.05, 6, '#d2a35c'],
      ];
      const turning = wheels.map(([x, y, r, teeth, z, speed, shade]) => {
        const p = part([x, y, z], (g) => g.of('metal').mesh(gear(r, teeth, 0.016, r > 0.2 ? 4 : 3), 0, 0, 0, shade).mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 12).rotateX(Math.PI / 2), 0, 0, 0, '#e0b770'));
        return { p, speed };
      });
      // The dial of the sky, with a hand for the Sun and one for the Moon
      m.of('metal').mesh(new THREE.TorusGeometry(0.355, 0.012, 8, 64), 0, 1.41, 0.1, BRASS).of();
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const l = i % 5 ? 0.02 : 0.045;
        m.rod([Math.cos(a) * 0.352, 1.41 + Math.sin(a) * 0.352, 0.105], [Math.cos(a) * (0.352 - l), 1.41 + Math.sin(a) * (0.352 - l), 0.105], 0.003, '#e8c788', 0.003, 4);
      }
      const sun = part([0, 1.41, 0.118], (g) => g.box(0.012, 0.3, 0.006, 0, 0, 0, '#e3b25f').ball(0.026, 0, 0.27, 0, '#f0c25f'));
      const moon = part([0, 1.41, 0.13], (g) => g.box(0.01, 0.24, 0.006, 0, 0, 0, '#cfd2d4').ball(0.022, 0, 0.21, 0, '#e8ebee'));
      const handle = part([0.445, 1.41, 0], (g) => g.rod([0, 0, 0], [0.09, 0, 0], 0.014, BRASS).rod([0.09, 0, 0], [0.09, 0.14, 0], 0.012, BRASS).rod([0.09, 0.14, 0], [0.18, 0.14, 0], 0.018, OAK));
      let go = 0;
      return (on, _, __, step) => {
        go += step * on * 0.42;
        for (const { p, speed } of turning) p.rotation.z = go * speed;
        sun.rotation.z = -go;
        moon.rotation.z = -go * 5.2;
        handle.rotation.x = go * 4;
      };
    },
  },
  {
    id: 'press', floor: 'b1', at: [-4.2, -13.2, 0], view: { far: 4.4, up: 1.75, look: 1.42, side: 0.35 }, size: [2.4, 2.8, 1.8], top: 2.95,
    build({ m, part, sheet }) {
      m.of('wood').box(2.2, 0.08, 1.5, 0, 0, 0, TEAK);
      for (const s of [-1, 1]) m.box(0.2, 2.5, 0.26, s * 0.62, 0.08, -0.2, OAK).box(0.32, 0.12, 0.9, s * 0.62, 0.08, -0.05, TEAK);
      m.box(1.6, 0.3, 0.34, 0, 2.3, -0.2, OAK).box(1.44, 0.2, 0.3, 0, 1.86, -0.2, TEAK).box(1.75, 0.09, 0.42, 0, 2.6, -0.2, TEAK);
      // The bed with rails, and the block of metal letters on it
      m.box(1.15, 0.12, 1.4, 0, 0.88, 0.1, OAK).box(0.08, 0.8, 0.08, -0.45, 0.08, 0.66, OAK).box(0.08, 0.8, 0.08, 0.45, 0.08, 0.66, OAK).of();
      m.of('metal').box(0.72, 0.07, 0.52, 0, 1.0, -0.2, '#5a5d60').of();
      for (let r = 0; r < 9; r++) for (let i = 0; i < 12; i++) if ((i * 7 + r * 5) % 11) m.box(0.036, 0.016, 0.03, -0.29 + i * 0.053, 1.07, -0.41 + r * 0.052, '#85898c');
      // Two leather ink balls and a stack of paper
      for (const x of [0.36, 0.52]) m.of('fabric').globe(0.09, x, 1.09, 0.5, BLACK).of('wood').cylinder(0.02, 0.026, 0.16, x, 1.15, 0.5, OAK).of();
      m.box(0.42, 0.05, 0.32, -0.32, 1.0, 0.56, '#efe6d2');
      const plate = part([0, 1.42, -0.2], (p) => {
        p.of('wood').box(0.76, 0.1, 0.54, 0, 0, 0, TEAK).of('metal').cylinder(0.065, 0.065, 0.62, 0, 0.1, 0, '#74706a', 20);
        const turns = Array.from({ length: 60 }, (_, i) => [Math.cos(i * 0.55) * 0.068, 0.28 + i * 0.0072, Math.sin(i * 0.55) * 0.068] as [number, number, number]);
        p.tube(turns, 0.012, '#98938b', 240).of();
      });
      const bar = part([0, 1.68, -0.2], (p) => p.of('metal').cylinder(0.1, 0.1, 0.1, 0, -0.05, 0, IRON, 20).of('wood').rod([0, 0, 0], [0.2, 0, 1.02], 0.028, OAK, 0.022));
      const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      const page = board(512, 680, (c) => {
        c.fillStyle = '#f4ecd9';
        c.fillRect(0, 0, 512, 680);
        c.fillStyle = '#231d16';
        c.textAlign = 'center';
        c.font = "700 58px Georgia, 'Times New Roman', serif";
        c.fillText('Museum News', 256, 104);
        c.fillRect(48, 132, 416, 4);
        c.font = "400 30px Georgia, 'Times New Roman', serif";
        c.fillText(today, 256, 184);
        c.fillRect(48, 206, 416, 2);
        c.font = "italic 34px Georgia, 'Times New Roman', serif";
        c.fillText('A visitor pulled the bar', 256, 270);
        c.fillText('and printed this page.', 256, 314);
        c.textAlign = 'left';
        for (let i = 0; i < 9; i++) for (const x of [52, 268]) c.fillRect(x, 362 + i * 31, i === 8 ? 110 : 192 - ((i * 37) % 22), 9);
      });
      const print = sheet(0.6, 0.8, page.map, [0, 1.1, 0.5], { transparent: true, opacity: 0 });
      return (on, t) => {
        const c = Math.min(1, t / 4.2);
        const down = on > 0.02 ? Math.sin(Math.min(1, c * 1.4) * Math.PI) : 0;
        plate.position.y = 1.42 - 0.33 * ease(down);
        plate.rotation.y = 0;
        bar.rotation.y = 0.35 - 1.0 * ease(down);
        const out = ease((t - 3) / 1.6) * on;
        print.material.opacity = Math.min(1, out * 2);
        print.position.set(0.12 * out, 1.12 + 0.62 * out, 0.2 + 1.1 * out);
        print.rotation.x = -1.4 + 1.32 * out;
        print.rotation.y = 0.3 * out;
      };
    },
  },
  {
    id: 'watt', floor: 'b1', at: [18.9, -2.6, -90], view: { far: 6.2, up: 1.85, look: 1.75, side: -0.3 }, size: [4.8, 3.6, 2], top: 3.75,
    build({ m, part, lamp }) {
      m.box(5, 0.12, 1.9, 0, 0, 0, STEEL);
      m.box(4.8, 0.36, 1.7, 0, 0.12, 0, BRICK);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 16; i++) m.box(0.28, 0.1, 0.02, -2.25 + i * 0.3 + (r % 2) * 0.1, 0.14 + r * 0.115, 0.855, (i + r) % 3 ? '#9b5f48' : '#7f4a37');
      // The iron column that carries the beam
      m.of('metal').box(0.7, 0.14, 0.9, 0, 0.48, 0, GREEN);
      for (const s of [-1, 1]) m.rod([0.26, 0.6, s * 0.3], [0, 2.7, s * 0.2], 0.05, GREEN).rod([-0.26, 0.6, s * 0.3], [0, 2.7, s * 0.2], 0.05, GREEN).box(0.28, 0.14, 0.12, 0, 2.64, s * 0.22, GREEN);
      m.rod([0, 2.72, -0.3], [0, 2.72, 0.3], 0.045, BRASS).of();
      // The cylinder, and beside it the condenser in its bath of cold water
      m.of('metal').cylinder(0.3, 0.3, 1.05, -1.72, 0.6, 0, IRON, 32).cylinder(0.37, 0.37, 0.09, -1.72, 0.52, 0, GREEN, 32).cylinder(0.37, 0.37, 0.09, -1.72, 1.62, 0, GREEN, 32);
      for (const y of [0.85, 1.1, 1.35]) m.cylinder(0.31, 0.31, 0.03, -1.72, y, 0, BRASS, 32);
      m.tube([[-1.42, 0.8, 0.05], [-1.2, 0.8, 0.05], [-1.02, 0.76, 0.05], [-0.98, 0.62, 0.05]], 0.055, BRASS, 16).cylinder(0.13, 0.13, 0.4, -0.94, 0.5, 0.05, BRASS, 20).of();
      m.of('wood').box(0.66, 0.42, 0.03, -0.92, 0.48, 0.42, OAK).box(0.66, 0.42, 0.03, -0.92, 0.48, -0.32, OAK).box(0.03, 0.42, 0.74, -1.24, 0.48, 0.05, OAK).box(0.03, 0.42, 0.74, -0.6, 0.48, 0.05, OAK).of();
      lamp([-0.92, 0.8, 0.05], (g) => g.box(0.6, 0.02, 0.68, 0, 0, 0, BLUE), { transparent: true, opacity: 0.75 });
      // The bearing of the great wheel
      for (const s of [-1, 1]) m.of('metal').box(0.3, 0.82, 0.1, 1.72, 0.48, s * 0.3, GREEN).of();
      const beam = part([0, 2.72, 0], (p) => {
        const g = new THREE.Shape([[-1.86, -0.07], [-0.4, -0.19], [0.4, -0.19], [1.86, -0.07], [1.86, 0.07], [0.4, 0.19], [-0.4, 0.19], [-1.86, 0.07]].map(([x, y]) => new THREE.Vector2(x, y)));
        p.of('metal').mesh(new THREE.ExtrudeGeometry(g, { depth: 0.14, bevelEnabled: false }).translate(0, 0, -0.07), 0, 0, 0, GREEN).box(3.4, 0.03, 0.17, 0, -0.015, 0, BRASS);
        for (const x of [-1.72, 0, 1.72]) p.mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.24, 18).rotateX(Math.PI / 2), x, 0, 0, BRASS);
      });
      const wheel = part([1.72, 1.36, -0.12], (p) => {
        p.of('metal').mesh(new THREE.TorusGeometry(0.8, 0.065, 12, 64), 0, 0, 0, IRON);
        for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; p.rod([0, 0, 0], [Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0], 0.035, GREEN, 0.026); }
        p.mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 20).rotateX(Math.PI / 2), 0, 0, 0, BRASS).rod([0, 0, 0], [0, 0, 0.42], 0.045, IRON);
      });
      const crank = part([1.72, 1.36, 0.16], (p) => p.of('metal').box(0.1, 0.36, 0.06, 0, -0.06, 0, IRON).mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 14).rotateX(Math.PI / 2), 0, 0.25, 0.05, BRASS));
      const rod = part([0, 0, 0.2], (p) => p.of('metal').box(0.07, 1, 0.045, 0, 0, 0, '#878c90'));
      const piston = part([-1.72, 1.7, 0], (p) => p.of('metal').rod([0, -0.8, 0], [0, 1.02, 0], 0.032, '#c4c8cb').cylinder(0.08, 0.08, 0.07, 0, 0.98, 0, BRASS, 18));
      const steam = Array.from({ length: 7 }, () => lamp([0, 0, 0], (g) => g.globe(0.1, 0, 0, 0, '#f2eee6'), { transparent: true, opacity: 0, depthWrite: false }));
      let a = 0.6;
      const place = () => {
        const pin = [1.72 - Math.sin(a) * 0.25, 1.36 + Math.cos(a) * 0.25] as const;
        const lean = Math.asin((Math.cos(a) * 0.25) / 1.72);
        beam.rotation.z = lean;
        wheel.rotation.z = crank.rotation.z = a;
        const end = [Math.cos(lean) * 1.72, 2.72 + Math.sin(lean) * 1.72] as const;
        const [dx, dy] = [end[0] - pin[0], end[1] - pin[1]];
        rod.position.set(pin[0], pin[1], 0.2);
        rod.scale.y = Math.hypot(dx, dy);
        rod.rotation.z = -Math.atan2(dx, dy);
        piston.position.y = 1.7 - Math.sin(lean) * 1.72;
      };
      place();
      return (on, _, s, step) => {
        a += step * on * 2.3;
        place();
        steam.forEach((d, i) => {
          const k = (s * 0.42 + i / 7) % 1;
          d.position.set(-1.95 - k * 0.3 + 0.08 * Math.sin(i * 5 + s), 1.72 + k * 1.2, 0.2);
          d.scale.setScalar(0.5 + k * 1.9);
          d.material.opacity = on * 0.3 * Math.sin(k * Math.PI);
        });
      };
    },
  },
];

/** The bookcase in Basement 1, and the workshop behind it. */
export const SECRET = { x: 12.4, y: -5, w: 1.9, h: 2.5 } as const;
