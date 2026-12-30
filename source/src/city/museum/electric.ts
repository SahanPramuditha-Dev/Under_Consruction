import * as THREE from 'three';
import { encode } from './enigma';
import { BLACK, board, BRASS, ease, FONT, OAK, type Piece, plinth, STEEL, TEAK } from './kit';

const IVORY = '#e9e2d2';
const GREY = '#b9b4a8';

/** What the visitor typed on the Enigma. */
export const typed = { words: '', since: 0 };
/** The month's message, or whatever else its stand should say. */

const glass = (c: CanvasRenderingContext2D, w: number, h: number, back: string) => {
  c.fillStyle = back;
  c.fillRect(0, 0, w, h);
};

export const ELECTRIC: Piece[] = [
  {
    id: 'telephone', floor: 'g', at: [-20.4, 4, 90], view: { far: 3.2, up: 1.72, look: 1.25 }, size: [2.6, 2, 1.1], top: 1.98,
    build({ m, part, lamp }) {
      plinth(m, 2.5, 0.92, 0.9);
      const station = (p: import('../massing').Massing) => {
        p.of('wood').box(0.5, 0.05, 0.42, 0, 0, 0, TEAK).box(0.05, 0.42, 0.06, -0.19, 0.05, -0.05, OAK).box(0.05, 0.42, 0.06, 0.19, 0.05, -0.05, OAK).box(0.46, 0.05, 0.07, 0, 0.47, -0.05, OAK);
        p.of('metal').mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.1, 28).rotateX(Math.PI / 2), 0, 0.27, -0.03, BRASS);
        p.of('wood').mesh(new THREE.LatheGeometry([[0.035, 0], [0.045, 0.07], [0.075, 0.13], [0.125, 0.17], [0.115, 0.172], [0.065, 0.125], [0.03, 0.06]].map(([r, y]) => new THREE.Vector2(r, y)), 28).rotateX(Math.PI / 2), 0, 0.27, 0.02, TEAK);
        p.of('metal').rod([0, 0.34, -0.03], [0, 0.47, -0.05], 0.012, BRASS);
        for (const s of [-1, 1]) p.of('metal').cylinder(0.012, 0.016, 0.05, s * 0.12, 0.05, 0.13, BRASS, 12).mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 20), s * 0.07, 0.1, -0.12, '#9c4a30');
        p.of();
      };
      const [a, b] = [part([-0.86, 0.92, 0], station), part([0.86, 0.92, 0], station)];
      const line = new THREE.CatmullRomCurve3([[-0.86, 1.41, -0.05], [-0.45, 1.33, -0.03], [0, 1.3, 0], [0.45, 1.33, -0.03], [0.86, 1.41, -0.05]].map((p) => new THREE.Vector3(...(p as [number, number, number]))));
      m.of('metal').tube(line.points.map((p) => p.toArray() as [number, number, number]), 0.009, '#9c5a34', 40).of();
      const beads = Array.from({ length: 7 }, () => lamp([0, 0, 0], (g) => g.ball(0.022, 0, 0, 0, '#ffd98a')));
      return (on, _, s) => {
        beads.forEach((d, i) => {
          const k = (s * 0.42 + i * 0.028) % 1;
          d.visible = on > 0.05;
          d.position.copy(line.getPoint(k));
          d.scale.setScalar(on * (1 - i * 0.11));
        });
        const shake = on * Math.max(0, Math.sin(s * 2.6)) * 0.02;
        a.rotation.z = shake * Math.sin(s * 60);
        b.rotation.z = -shake * Math.sin(s * 57);
      };
    },
  },
  {
    id: 'bulb', floor: 'g', at: [-20.4, -4.4, 90], view: { far: 2.6, up: 1.72, look: 1.4 }, size: [1.3, 2.2, 1], top: 2.2,
    build({ m, pane, lamp, part, sheet }) {
      plinth(m, 1.1, 0.92, 0.85);
      m.of('wood').cylinder(0.22, 0.25, 0.08, 0, 0.92, 0, TEAK, 36).cylinder(0.1, 0.15, 0.1, 0, 1.0, 0, OAK, 28).of('metal').cylinder(0.062, 0.062, 0.09, 0, 1.1, 0, BRASS, 24).of();
      pane.mesh(new THREE.LatheGeometry([[0.05, 0], [0.058, 0.08], [0.1, 0.2], [0.165, 0.33], [0.185, 0.44], [0.16, 0.55], [0.09, 0.63], [0.02, 0.665], [0.012, 0.72], [0, 0.725]].map(([r, y]) => new THREE.Vector2(r, y)), 36), 0, 1.17, 0, '#ffffff');
      m.rod([-0.02, 1.19, 0], [-0.045, 1.45, 0], 0.006, STEEL).rod([0.02, 1.19, 0], [0.045, 1.45, 0], 0.006, STEEL).cylinder(0.02, 0.035, 0.12, 0, 1.17, 0, '#cfd8d8', 14);
      const wire = lamp([0, 1.45, 0], (g) => g.tube([[-0.045, 0, 0], [-0.075, 0.12, 0], [-0.04, 0.24, 0], [0, 0.26, 0], [0.04, 0.24, 0], [0.075, 0.12, 0], [0.045, 0, 0]], 0.0075, '#ffffff', 40));
      const halo = board(128, 128, (c) => {
        const g = c.createRadialGradient(64, 64, 2, 64, 64, 63);
        for (const [at, a] of [[0, 0.95], [0.18, 0.5], [0.5, 0.14], [1, 0]] as const) g.addColorStop(at, `rgba(255,190,104,${a})`);
        c.fillStyle = g;
        c.fillRect(0, 0, 128, 128);
      });
      const shine = sheet(2.3, 2.3, halo.map, [0, 1.6, 0.02], { transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      m.of('wood').box(0.24, 0.04, 0.16, 0.36, 0.92, 0.22, TEAK).of('metal').box(0.02, 0.05, 0.05, 0.3, 0.96, 0.22, BRASS).of();
      const blade = part([0.42, 0.97, 0.22], (p) => p.of('metal').box(0.15, 0.012, 0.03, -0.075, 0, 0, '#c98d5a').of('gloss').ball(0.024, -0.15, 0.01, 0, BLACK));
      return (on, _, s) => {
        const flicker = on * (0.94 + 0.06 * Math.sin(s * 31) * Math.sin(s * 7));
        wire.material.color.setRGB(0.12 + flicker * 1.6, 0.09 + flicker * 0.95, 0.07 + flicker * 0.34);
        shine.material.opacity = flicker;
        blade.rotation.z = -0.9 + 0.9 * ease(on * 3);
      };
    },
  },
  {
    id: 'mouse', floor: 'g', at: [-12.45, -13.6, 0], view: { far: 2.5, up: 1.86, look: 1.15 }, size: [1.9, 1.9, 1.1], top: 1.98,
    build({ m, part, sheet, pointer }) {
      m.of('wood').box(1.8, 0.05, 0.95, 0, 0.88, 0, OAK).box(1.7, 0.1, 0.85, 0, 0.78, 0, TEAK).of();
      for (const x of [-0.82, 0.82]) for (const z of [-0.4, 0.4]) m.box(0.05, 0.78, 0.05, x, 0, z, STEEL);
      // The round screen of the time
      m.of('gloss').soft(0.66, 0.6, 0.42, -0.42, 0.98, -0.2, IVORY, 0.16).cylinder(0.1, 0.16, 0.06, -0.42, 0.93, -0.2, GREY).of();
      m.mesh(new THREE.TorusGeometry(0.225, 0.022, 10, 48), -0.42, 1.28, 0.015, STEEL);
      let [x, y] = [0, 0];
      const face = board(256, 256, (c) => {
        glass(c, 256, 256, '#0e2018');
        c.strokeStyle = 'rgba(126,240,170,.28)';
        for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(i * 43, 0); c.lineTo(i * 43, 256); c.moveTo(0, i * 43); c.lineTo(256, i * 43); c.stroke(); }
        const [a, b] = [128 + x * 86, 128 - y * 86];
        c.fillStyle = '#9dffc4';
        c.beginPath();
        c.moveTo(a, b); c.lineTo(a, b + 30); c.lineTo(a + 8, b + 23); c.lineTo(a + 20, b + 21);
        c.fill();
      });
      sheet(0.43, 0.43, face.map, [-0.42, 1.28, 0.018]).geometry = new THREE.CircleGeometry(0.214, 40) as unknown as THREE.PlaneGeometry;
      // The mouse: a block of wood, two wheels at right angles under it, and one red button
      const block = part([0.4, 0.93, 0.12], (p) => {
        p.of('wood').soft(0.2, 0.125, 0.29, 0, 0.022, 0, '#b5814a', 0.16).of('gloss').cylinder(0.021, 0.021, 0.024, 0.055, 0.142, -0.1, '#c23a2c', 18).of('metal');
        p.mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 24).rotateZ(Math.PI / 2), 0.103, 0.05, 0.03, '#a9adb0').mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 24).rotateX(Math.PI / 2), -0.02, 0.05, 0.148, '#a9adb0').of();
        p.tube([[0, 0.08, 0.14], [0, 0.07, 0.24], [0.1, 0.02, 0.32], [0.28, 0.012, 0.3]], 0.009, BLACK, 24);
      });
      return (_, __, ___, step) => {
        const k = 1 - Math.exp(-step * 9) || (step ? 0 : 1);
        x += (pointer.x - x) * k;
        y += (pointer.y - y) * k;
        block.position.set(0.4 + x * 0.26, 0.93, 0.12 - y * 0.2);
        face.draw(0);
      };
    },
  },
  {
    id: 'hydro', floor: 'g', at: [19.6, 3.6, -90], view: { far: 5, up: 1.9, look: 1.3, side: 0.14 }, size: [3.8, 2.6, 1.8], top: 2.75,
    build({ m, part, lamp }) {
      m.box(3.9, 0.1, 1.7, 0, 0, 0, STEEL).box(3.8, 0.55, 1.6, 0, 0.1, 0, '#e2d9c8');
      // A green hill with a lake on top
      const hill = Array.from({ length: 9 }, (_, i) => {
        const k = i / 8;
        const r = 1.05 * (1 - k * 0.62);
        return Array.from({ length: 22 }, (_, j) => {
          const a = (j / 22) * Math.PI * 2;
          const n = 1 + 0.09 * Math.sin(a * 3 + k * 4) + 0.05 * Math.sin(a * 7);
          return [-0.98 + Math.cos(a) * r * 0.86 * n, 0.65 + ease(k) * 1.42, -0.05 + Math.sin(a) * r * 0.72 * n] as [number, number, number];
        }).reverse();
      });
      m.of('grass').loft(hill, '#6f9150').of();
      for (const [x, y, z] of [[-1.5, 1.05, 0.35], [-1.2, 1.35, 0.4], [-1.62, 1.2, -0.2], [-0.6, 0.98, 0.52], [-1.1, 0.9, 0.62], [-0.32, 0.88, 0.3]] as const) m.rod([x, y - 0.08, z], [x, y + 0.08, z], 0.012, '#6f543c').bush(0.1, x, y + 0.14, z, '#4f7a3f', 26, undefined, 1, 1);
      m.of('stone').box(0.62, 0.16, 0.08, -0.92, 2.02, 0.26, '#c9c2b4').of();
      const wet = { transparent: true, opacity: 0.85 } as const;
      lamp([-0.98, 2.08, -0.05], (g) => g.cylinder(0.33, 0.33, 0.03, 0, 0, 0, '#5fb0c6', 28), wet);
      // The pipe down the hill
      m.of('metal').tube([[-0.66, 2.04, 0.14], [-0.3, 1.78, 0.28], [0.12, 1.2, 0.36], [0.42, 0.92, 0.36]], 0.055, '#8b9196', 40).of();
      for (const [x, y] of [[-0.24, 1.7], [0.0, 1.38], [0.2, 1.1]] as const) m.box(0.16, 0.05, 0.16, x, y - 0.1, 0.33, '#c9c2b4');
      // The power house, open in front
      m.box(1.2, 0.05, 0.95, 1.05, 0.65, 0, '#c9c2b4').box(1.2, 0.86, 0.05, 1.05, 0.7, -0.45, '#f1e7d3').box(0.05, 0.86, 0.95, 1.63, 0.7, 0, '#f1e7d3').roof(1.36, 0.34, 1.12, 1.05, 1.56, 0, '#a4513a');
      const wheel = part([0.72, 1.04, 0.2], (p) => {
        p.of('metal').mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 30).rotateX(Math.PI / 2), 0, 0, 0, '#9aa0a5').rod([0, 0, 0], [0, 0, -0.4], 0.025, STEEL);
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          for (const s of [-1, 1]) p.mesh(new THREE.SphereGeometry(0.045, 10, 8).scale(1, 0.7, 0.75), Math.cos(a) * 0.21, Math.sin(a) * 0.21, s * 0.026, '#c08c48');
        }
      });
      m.of('metal').mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.34, 28).rotateX(Math.PI / 2), 0.72, 1.04, -0.2, '#3f6c58').box(0.4, 0.2, 0.36, 0.72, 0.7, -0.2, STEEL).of();
      // Poles, a wire, and the lamps of a village
      const wire: [number, number, number][] = [[1.63, 1.5, 0.2], [1.72, 1.56, 0.55]];
      m.rod([1.72, 0.65, 0.55], [1.72, 1.62, 0.55], 0.02, TEAK).rod([0.1, 0.65, 0.68], [0.1, 1.34, 0.68], 0.018, TEAK).tube([...wire, [1.0, 1.36, 0.62], [0.1, 1.32, 0.68]], 0.005, BLACK, 30);
      for (const x of [0.35, 0.8, 1.25]) m.box(0.26, 0.17, 0.2, x, 0.65, 0.66, '#f6efe0').roof(0.32, 0.11, 0.26, x, 0.82, 0.66, '#b5533a');
      const homes = lamp([0, 0, 0], (g) => { for (const x of [0.35, 0.8, 1.25]) for (const s of [-1, 1]) g.box(0.055, 0.07, 0.01, x + s * 0.06, 0.69, 0.765, '#ffd07a'); g.ball(0.04, 0.1, 1.28, 0.68, '#ffd07a'); });
      const drops = Array.from({ length: 12 }, () => lamp([0, 0, 0], (g) => g.ball(0.022, 0, 0, 0, '#c8eef5')));
      return (on, _, s, step) => {
        wheel.rotation.z -= step * on * 9;
        homes.material.color.setScalar(0.16 + ease(on * 1.6 - 0.6) * 1.1);
        drops.forEach((d, i) => {
          const k = (s * 1.2 + i / 12) % 1;
          d.visible = on > 0.1;
          d.position.set(0.42 + k * 0.5, 0.92 - k * k * 0.22, 0.34 + Math.sin(i * 9) * 0.03);
        });
      };
    },
  },
  {
    id: 'enigma', floor: 'g', at: [12.45, -13.6, 0], view: { far: 1.95, up: 2.02, look: 1.13 }, size: [1.5, 1.9, 1.1], top: 1.95,
    build({ m, part, sheet }) {
      plinth(m, 1.25, 0.86, 1.0);
      m.at(0, 0.86, 0.02, 0, (g) => {
        g.of('wood').box(0.86, 0.2, 0.78, 0, 0, 0, OAK).box(0.86, 0.72, 0.05, 0, 0.18, -0.42, OAK).box(0.8, 0.012, 0.72, 0, 0.2, 0, BLACK).of('metal').box(0.8, 0.02, 0.17, 0, 0.21, -0.27, '#4a4d50').box(0.2, 0.07, 0.012, 0, 0.72, -0.39, BRASS).of();
        // Plugs in front
        for (let i = 0; i < 26; i++) g.of('metal').mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 8).rotateX(Math.PI / 2), -0.36 + (i % 13) * 0.06, 0.07 + Math.floor(i / 13) * 0.06, 0.395, '#8d9194').of();
      });
      const rotors = [-0.16, 0, 0.16].map((x) => part([x, 1.09, -0.25], (p) => {
        p.of('metal').mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 26).rotateZ(Math.PI / 2), 0, 0, 0, '#b9bcbe').mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.014, 26).rotateZ(Math.PI / 2), 0.034, 0, 0, '#75797c');
        for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; p.box(0.03, 0.004, 0.006, 0, 0, 0, BLACK); p.mesh(new THREE.BoxGeometry(0.03, 0.006, 0.006), 0, Math.cos(a) * 0.076, Math.sin(a) * 0.076, BLACK); }
        p.of();
      }));
      const rows = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'];
      let [lit, down] = ['', ''];
      const keys = board(1024, 660, (c) => {
        glass(c, 1024, 660, '#17191a');
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        for (const top of [0, 1]) rows.forEach((row, r) => [...row].forEach((l, i) => {
          const [x, y] = [512 + (i - (row.length - 1) / 2) * 104, (top ? 70 : 390) + r * 100];
          const on = top ? l === lit : l === down;
          if (on && top) { const g = c.createRadialGradient(x, y, 8, x, y, 78); g.addColorStop(0, 'rgba(255,196,84,.95)'); g.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = g; c.fillRect(x - 80, y - 80, 160, 160); }
          c.beginPath();
          c.arc(x, y, 37, 0, 7);
          c.fillStyle = top ? (on ? '#ffe2a0' : '#2b2d2c') : on ? '#8f8a7e' : '#ddd6c6';
          c.fill();
          c.lineWidth = 5;
          c.strokeStyle = top ? '#4b4c49' : '#8b8d8f';
          c.stroke();
          c.fillStyle = top ? (on ? '#3a2407' : '#a5a192') : '#1c1d1e';
          c.font = `600 38px ${FONT}`;
          c.fillText(l, x, y + 3);
        }));
      });
      const face = sheet(0.78, 0.503, keys.map, [0, 1.078, 0.115]);
      face.rotation.x = -Math.PI / 2;
      let last = '';
      return (_, __, s) => {
        const { out, turn } = encode(typed.words);
        const recent = performance.now() - typed.since < 900;
        const now = recent && out ? out.at(-1)! : '';
        const key = now + typed.words;
        if (key !== last) {
          last = key;
          lit = now;
          down = now ? typed.words.at(-1)!.toUpperCase() : '';
          keys.draw(0);
        }
        rotors.forEach((r, i) => { const to = (turn[i]! / 26) * Math.PI * 2; r.rotation.x += (to - r.rotation.x) * 0.25; });
        void s;
      };
    },
  },
  {
    id: 'creeper', floor: 'g', at: [19.6, -13.3, -28], view: { far: 3, up: 1.72, look: 1.32 }, size: [2.4, 2.1, 1.2], top: 2.12,
    build({ m, sheet }) {
      m.of('wood').box(2.5, 0.06, 0.85, 0, 0.74, 0, TEAK).of();
      for (const x of [-1.15, 1.15]) m.box(0.06, 0.74, 0.76, x, 0, 0, STEEL);
      const say = "I'M THE CREEPER : CATCH ME IF YOU CAN";
      const screens = [-0.8, 0, 0.8].map((x, i) => {
        // Three terminals, joined by one line
        m.of('gloss').soft(0.64, 0.52, 0.46, x, 0.98, -0.12, IVORY, 0.12).box(0.6, 0.06, 0.26, x, 0.8, 0.26, GREY).box(0.3, 0.18, 0.3, x, 0.8, -0.12, GREY).of();
        for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++) m.box(0.042, 0.018, 0.045, x - 0.236 + k * 0.0525, 0.86, 0.19 + r * 0.062, k === 9 ? '#b85b3c' : '#4a4d50');
        let t = 0;
        const b = board(320, 240, (c, now) => {
          t = now;
          glass(c, 320, 240, '#0a1510');
          c.font = "600 19px ui-monospace, Menlo, Consolas, monospace";
          c.fillStyle = '#7dffa6';
          const put = (line: string, y: number, colour = '#7dffa6') => { c.fillStyle = colour; c.fillText(line, 16, y); };
          put(`MACHINE ${i + 1}`, 32, '#4fae74');
          // It prints its line, then hops on. Reaper follows, and removes it for good
          const mine = t - 1 - i * 3.2;
          const hunted = t - 11 - i * 2.2;
          if (t > 0 && mine > 0 && hunted < 0) {
            const n = Math.min(say.length, Math.floor(mine * 16));
            put(say.slice(0, Math.min(n, 17)), 92);
            if (n > 17) put(say.slice(18, n), 120);
          }
          if (t > 0 && hunted > 0) {
            put('REAPER IS HERE', 92, '#ffb35c');
            if (hunted > 0.9) put('CREEPER DELETED', 120, '#ffb35c');
          }
          if (Math.floor(t * 2) % 2 || !t) c.fillRect(16, 196, 13, 20);
        });
        sheet(0.5, 0.375, b.map, [x, 1.245, 0.114]);
        return b;
      });
      m.tube([[-0.8, 0.82, -0.4], [-0.4, 0.78, -0.48], [0, 0.82, -0.4], [0.4, 0.78, -0.48], [0.8, 0.82, -0.4]], 0.014, BLACK, 40);
      let frame = 0;
      return (on, t) => { if (frame++ % 4 === 0) screens.forEach((b) => b.draw(on > 0.02 ? (t % 19) + 0.01 : 0)); };
    },
  },
  {
    id: 'morris', floor: 'g', at: [20.6, -5.2, -90], view: { far: 3.7, up: 1.72, look: 1.5 }, size: [2.8, 2.7, 1], top: 2.85,
    build({ m, pane, sheet, part }) {
      plinth(m, 2.7, 0.5, 0.8);
      m.of('gloss').box(2.6, 1.56, 0.1, 0, 0.98, -0.2, BLACK).of().rod([-0.9, 0.5, -0.2], [-0.9, 1, -0.2], 0.03, STEEL).rod([0.9, 0.5, -0.2], [0.9, 1, -0.2], 0.03, STEEL);
      // Each dot stands for 100 of the 60,000 computers. One in ten was hit
      const [across, down] = [30, 20];
      const chance = (i: number) => (Math.sin(i * 78.233 + 4.1) * 43758.5453) % 1;
      const order = Array.from({ length: 600 }, (_, i) => i).sort((a, b) => chance(a) - chance(b)).slice(0, 60);
      const hit = new Map(order.map((i, n) => [i, n] as const));
      const map = board(1000, 600, (c, t) => {
        glass(c, 1000, 600, '#0c1218');
        const n = t > 0 ? Math.min(60, Math.floor(1.6 ** Math.min(9, t * 1.1))) : 0;
        const fixed = Math.max(0, Math.floor((t - 10.5) * 22));
        for (let i = 0; i < across * down; i++) {
          const [x, y] = [48 + (i % across) * 31, 118 + Math.floor(i / across) * 21];
          const k = hit.get(i);
          const sick = k !== undefined && k < n;
          c.fillStyle = sick ? (k < fixed ? '#5ddc93' : '#ff6a4d') : '#365064';
          c.beginPath();
          c.arc(x, y, sick ? 7.5 : 4.6, 0, 7);
          c.fill();
        }
        c.font = `600 38px ${FONT}`;
        c.fillStyle = '#eef3f6';
        c.fillText(!t ? '60,000 computers online, 1988' : fixed ? 'The fix goes out by phone and mail' : `${(n * 100).toLocaleString('en')} computers hit`, 44, 66);
        c.font = `450 24px ${FONT}`;
        c.fillStyle = '#93a7b5';
        c.fillText('Each dot is 100 computers', 44, 572);
      });
      sheet(2.46, 1.476, map.map, [0, 1.76, -0.145]);
      // A floppy disk in a small case
      const disk = part([0, 0.72, 0.2], (p) => p.of('gloss').box(0.3, 0.3, 0.012, 0, -0.15, 0, BLACK).of('metal').box(0.14, 0.09, 0.016, 0.02, 0.05, 0, '#b9bec2').of().box(0.23, 0.14, 0.015, 0, -0.14, 0, '#f3efe4').box(0.17, 0.012, 0.017, 0, -0.06, 0, '#c6533c'));
      for (const s of [-1, 1]) pane.box(0.01, 0.42, 0.3, s * 0.24, 0.5, 0.2, '#ffffff');
      pane.box(0.48, 0.42, 0.01, 0, 0.5, 0.35, '#ffffff').box(0.48, 0.01, 0.3, 0, 0.92, 0.2, '#ffffff');
      let frame = 0;
      return (on, t, s) => {
        if (frame++ % 3 === 0) map.draw(on > 0.02 ? (t % 16) + 0.01 : 0);
        disk.rotation.y = 0.35 * Math.sin(s * 0.7);
      };
    },
  },
  {
    id: 'month', floor: 'g', at: [12.2, 12.4, 180], view: { far: 2.4, up: 1.66, look: 1.25 }, size: [1.8, 2, 1.8], top: 2.0,
    build({ m, part, sheet }) {
      m.cylinder(0.32, 0.4, 0.34, 0, 0.55, 0, '#f3ede1', 36).cylinder(0.35, 0.35, 0.03, 0, 0.89, 0, BRASS, 36);
      const phone = part([0, 0.92, 0], (p) => {
        // A car phone of its time: a heavy base, a handset across it and a curled cord
        p.of('gloss').soft(0.44, 0.12, 0.34, 0, 0, 0, '#2c2f33', 0.2).soft(0.4, 0.4, 0.13, 0, 0.1, -0.08, '#34383c', 0.2).of();
        for (let i = 0; i < 12; i++) p.box(0.034, 0.012, 0.026, -0.052 + (i % 3) * 0.052, 0.12, 0.02 + Math.floor(i / 3) * 0.036, '#d9dcdd');
        p.of('gloss').soft(0.1, 0.42, 0.09, -0.27, 0.12, 0.02, '#23262a', 0.3).soft(0.12, 0.1, 0.12, -0.27, 0.1, 0.05, '#23262a', 0.3).soft(0.12, 0.1, 0.12, -0.27, 0.46, 0.05, '#23262a', 0.3).of();
        const curl = Array.from({ length: 90 }, (_, i) => [-0.27 + (i / 89) * 0.12 + Math.cos(i * 0.9) * 0.014, 0.11 - Math.sin((i / 89) * Math.PI) * 0.07 + Math.sin(i * 0.9) * 0.014, 0.12] as [number, number, number]);
        p.tube(curl, 0.005, BLACK, 260).rod([0.17, 0.46, -0.1], [0.17, 0.86, -0.1], 0.012, BLACK, 0.006);
      });
      let shown = -1;
      const words = 'Merry Christmas';
      const glassy = board(384, 192, (c, n) => {
        glass(c, 384, 192, n ? '#b8cf6a' : '#7d8b53');
        c.fillStyle = '#1f2a10';
        c.font = '600 26px ui-monospace, Menlo, Consolas, monospace';
        c.fillText('3 DEC 1992', 24, 48);
        c.font = '700 36px ui-monospace, Menlo, Consolas, monospace';
        c.fillText(n ? words.slice(0, n - 1) : '', 24, 118);
      });
      sheet(0.33, 0.165, glassy.map, [0, 1.36, -0.012]);
      return (on, t, s) => {
        const n = on > 0.02 ? 1 + Math.min(words.length, Math.floor(Math.max(0, t - 0.8) * 9)) : 0;
        if (n !== shown) glassy.draw((shown = n));
        phone.position.y = 0.92 + (on > 0.02 && t < 0.8 ? 0.004 * Math.sin(s * 90) : 0);
      };
    },
  },
];
