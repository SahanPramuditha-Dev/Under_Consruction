import * as THREE from 'three';
import type { Massing } from '../massing';
import { board, BRASS, ease, OAK, type Piece, STEEL, TEAK } from './kit';

/*
 * The large machines of Basement 1.
 * Rocket: 4 ft 8.5 in driving wheels, a boiler of 1 by 1.83 m with 25 copper tubes, cylinders at 38 degrees, https://en.wikipedia.org/wiki/Stephenson%27s_Rocket
 * Jacquard: https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/
 * Windmills: https://www.guinnessworldrecords.com/world-records/first-windmills
 */
const [YELLOW, CREAM, COPPER, IRON] = ['#e0a92e', '#efe7d2', '#b06a3c', '#2b2f33'];

/** A wheel with wooden spokes and an iron rim, flat in x and y, around its own middle. */
function wheel(m: Massing, r: number, spokes: number, shade = YELLOW) {
  m.of('metal').mesh(new THREE.TorusGeometry(r - 0.03, 0.036, 8, 56), 0, 0, 0, IRON).mesh(new THREE.CylinderGeometry(r - 0.02, r - 0.02, 0.09, 56, 1, true).rotateX(Math.PI / 2), 0, 0, 0, IRON);
  m.of('wood').mesh(new THREE.TorusGeometry(r - 0.09, 0.042, 8, 48), 0, 0, 0, shade);
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * Math.PI * 2; m.rod([Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0], [Math.cos(a) * (r - 0.1), Math.sin(a) * (r - 0.1), 0], 0.03, shade, 0.022, 8); }
  m.of('metal').mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 22).rotateX(Math.PI / 2), 0, 0, 0, IRON).mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.18, 16).rotateX(Math.PI / 2), 0, 0, 0, BRASS).of();
}
const lying = (r: number, long: number, sides = 40) => new THREE.CylinderGeometry(r, r, long, sides).rotateZ(Math.PI / 2);

const rocket: Piece = {
  id: 'rocket', floor: 'b1', at: [0.9, 13.6, 180], view: { far: 5.6, up: 1.75, look: 1.85, side: -0.34, shift: 0.16 }, size: [6.8, 4.4, 2.4], top: 3.1,
  build({ m, part, lamp }) {
    // Track on a bed of stones
    m.of('stone').box(7.6, 0.1, 2.7, -0.5, 0, 0, '#8d8577').of();
    for (let i = 0; i < 10; i++) m.of('wood').box(0.24, 0.09, 2.3, -4 + i * 0.78, 0.08, 0, '#5a4030').of();
    for (const s of [-1, 1]) m.of('metal').box(7.5, 0.05, 0.06, -0.5, 0.17, s * 0.72, '#6d747a').box(7.5, 0.045, 0.1, -0.5, 0.215, s * 0.72, '#8b9298').of();
    m.at(0, 0.26, 0, 0, (e) => {
      // Boiler in wooden strips, with brass bands
      e.of('gloss').mesh(lying(0.5, 1.83, 48), 0.18, 1.42, 0, YELLOW).of('metal');
      for (const x of [-0.7, -0.25, 0.2, 0.65, 1.07]) e.mesh(lying(0.508, 0.045, 48), x, 1.42, 0, BRASS);
      e.of('metal').mesh(lying(0.5, 0.05, 48), 1.12, 1.42, 0, IRON);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; e.ball(0.018, 1.15, 1.42 + Math.cos(a) * 0.44, Math.sin(a) * 0.44, '#54595e'); }
      // Safety valve and manhole on top
      e.cylinder(0.16, 0.18, 0.14, 0.25, 1.88, 0, COPPER, 24).cylinder(0.05, 0.06, 0.2, 0.25, 2.02, 0, BRASS, 16).rod([0.25, 2.18, 0], [-0.35, 2.12, 0], 0.014, BRASS).ball(0.05, -0.35, 2.08, 0, BRASS);
      // The firebox, a copper box behind the boiler, with pipes to it
      e.soft(0.62, 1.0, 0.92, -1.06, 0.62, 0, COPPER, 0.14).box(0.05, 0.34, 0.34, -1.39, 0.9, 0, IRON).of();
      for (const s of [-1, 1]) e.of('metal').tube([[-1.05, 0.74, s * 0.46], [-0.9, 0.72, s * 0.56], [-0.6, 0.86, s * 0.46]], 0.035, BRASS, 16).tube([[-1.05, 1.56, s * 0.42], [-0.9, 1.72, s * 0.46], [-0.6, 1.74, s * 0.34]], 0.035, BRASS, 16);
      // The tall white chimney, with a black crown
      e.of('gloss').turned([[0.24, 0], [0.24, 0.3], [0.175, 0.62], [0.165, 3.0]], 1.32, 1.05, 0, CREAM, 36).turned([[0.165, 0], [0.18, 0.1], [0.27, 0.19], [0.27, 0.22], [0.14, 0.22]], 1.32, 4.02, 0, IRON, 36).of('metal').mesh(lying(0.26, 0.22, 32), 1.2, 1.24, 0, IRON);
      for (const y of [1.72, 2.6, 3.4]) e.cylinder(0.182, 0.182, 0.035, 1.32, y, 0, BRASS, 32);
      for (const s of [-1, 1]) e.rod([0.75, 1.85, s * 0.22], [1.3, 3.1, s * 0.13], 0.015, IRON);
      // Frame, axle boxes and springs
      for (const s of [-1, 1]) {
        e.box(2.9, 0.09, 0.05, -0.12, 0.84, s * 0.56, IRON).box(0.16, 0.3, 0.09, 0.85, 0.58, s * 0.56, IRON).box(0.12, 0.44, 0.09, -0.95, 0.4, s * 0.56, IRON);
        for (let i = 0; i < 4; i++) e.box(0.62 - i * 0.13, 0.022, 0.05, 0.85, 0.94 + i * 0.024, s * 0.56, '#54595e');
        // Cylinders at 38 degrees, pushing straight at the front wheel
        const [cx, cy, a] = [-0.92, 2.1, -0.663];
        e.mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.52, 26).rotateZ(Math.PI / 2).rotateZ(a), cx, cy, s * 0.74, IRON);
        for (const k of [-1, 1]) e.mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.045, 26).rotateZ(Math.PI / 2).rotateZ(a), cx + Math.cos(a) * 0.27 * k, cy + Math.sin(a) * 0.27 * k, s * 0.74, BRASS);
        for (const k of [-1, 1]) e.rod([cx + 0.22 - k * 0.07, cy - 0.17 - k * 0.09, s * 0.74], [cx + 0.86 - k * 0.07, cy - 0.67 - k * 0.09, s * 0.74], 0.016, '#9aa0a5');
        e.box(0.5, 0.06, 0.05, -0.75, 1.72, s * 0.62, IRON).tube([[cx - 0.1, cy + 0.14, s * 0.72], [-0.3, 2.36, s * 0.4], [0.7, 2.3, s * 0.18], [1.18, 2.0, s * 0.1]], 0.032, COPPER, 26);
        e.rod([-1.3, 1.0, s * 0.62], [-1.3, 1.75, s * 0.62], 0.016, IRON);
      }
      e.mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 14).rotateX(Math.PI / 2), 0.85, 0.72, 0, IRON).mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 14).rotateX(Math.PI / 2), -0.95, 0.42, 0, IRON);
      e.of('wood').box(0.62, 0.06, 1.3, -1.6, 0.74, 0, OAK);
      // The tender: coal in front, and water in a barrel
      e.box(1.75, 0.12, 1.2, -2.95, 0.78, 0, YELLOW).box(1.75, 0.3, 0.05, -2.95, 0.9, 0.58, YELLOW).box(1.75, 0.3, 0.05, -2.95, 0.9, -0.58, YELLOW);
      e.mesh(new THREE.LatheGeometry([[0, -0.52], [0.36, -0.52], [0.45, -0.25], [0.47, 0], [0.45, 0.25], [0.36, 0.52], [0, 0.52]].map(([r, y]) => new THREE.Vector2(r, y)), 30).rotateZ(Math.PI / 2), -3.2, 1.36, 0, '#8a5a34').of('metal');
      for (const x of [-3.56, -3.36, -3.04, -2.84]) e.mesh(lying(x === -3.56 || x === -2.84 ? 0.435 : 0.474, 0.035, 36), x, 1.36, 0, IRON);
      e.of('stone');
      for (let i = 0; i < 34; i++) e.mesh(new THREE.IcosahedronGeometry(0.06 + e.random() * 0.05, 0), -2.55 + e.random() * 0.5, 0.94 + e.random() * 0.16, (e.random() - 0.5) * 1, i % 2 ? '#1c1e20' : '#2b2d30');
      e.of('metal').rod([-1.92, 0.84, 0], [-2.1, 0.84, 0], 0.025, IRON).of();
      for (const x of [-3.5, -2.4]) e.of('metal').mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 14).rotateX(Math.PI / 2), x, 0.45, 0, IRON).box(0.1, 0.34, 0.08, x, 0.46, 0.56, IRON).box(0.1, 0.34, 0.08, x, 0.46, -0.56, IRON).of();
    });
    const front = [-1, 1].map((s) => part([0.85, 0.98, s * 0.72], (p) => { wheel(p, 0.717, 12); p.of('metal').mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 14).rotateX(Math.PI / 2), 0.21, 0, s * 0.09, BRASS).of(); }));
    const small = ([[-0.95, 0.38, 10], [-3.5, 0.44, 10], [-2.4, 0.44, 10]] as const).flatMap(([x, r, n]) => [-1, 1].map((s) => ({ r, g: part([x, 0.26 + r + 0.02, s * 0.72], (p) => wheel(p, r, n)) })));
    const rods = [-1, 1].map((s) => ({ s, bar: part([0, 0, 0], (p) => p.of('metal').rod([0, 0, 0], [1.18, 0, 0], 0.026, '#aab0b4').mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 18).rotateX(Math.PI / 2), 1.18, 0, 0, BRASS).of()), head: part([0, 0, 0], (p) => p.of('metal').rod([0, 0, 0], [-0.62, 0, 0], 0.02, '#c5cacd').box(0.1, 0.16, 0.06, 0, -0.08, 0, IRON).of()) }));
    const fire = lamp([-1.4, 1.33, 0], (g) => g.box(0.012, 0.22, 0.22, 0, -0.11, 0, '#ff8a2a'));
    const puffs = Array.from({ length: 9 }, () => lamp([1.32, 4.5, 0], (g) => g.globe(0.16, 0, 0, 0, '#f4f2ec'), { transparent: true, opacity: 0, depthWrite: false }));
    let turn = 0;
    return (on, _, s, step) => {
      turn += step * on * 3.4;
      front.forEach((g, i) => (g.rotation.z = -turn - (i * Math.PI) / 2));
      small.forEach(({ r, g }) => (g.rotation.z = (-turn * 0.717) / r));
      rods.forEach(({ s: side, bar, head }, i) => {
        const a = -turn - (i * Math.PI) / 2;
        const [px, py] = [0.85 + Math.cos(a) * 0.21, 0.98 + Math.sin(a) * 0.21];
        // The far end slides along the line of the cylinder
        const [ux, uy] = [-0.788, 0.616];
        const [dx, dy] = [0.85 - px, 0.98 - py];
        const b = dx * ux + dy * uy;
        const far = -b + Math.sqrt(Math.max(0, b * b - (dx * dx + dy * dy - 1.18 ** 2)));
        const [hx, hy] = [0.85 + ux * far, 0.98 + uy * far];
        bar.position.set(hx, hy, side * 0.81);
        bar.rotation.z = Math.atan2(py - hy, px - hx);
        head.position.set(hx, hy, side * 0.76);
        head.rotation.z = Math.atan2(uy, ux) + Math.PI;
      });
      fire.material.color.setScalar(0.35 + on * (0.55 + 0.1 * Math.sin(s * 13)));
      // It is a low ceiling, so the smoke soon spreads out
      puffs.forEach((p, i) => { const k = (s * 0.32 + i / 9) % 1; p.position.set(1.32 - k * 1.5, 4.46 + ease(k * 3) * 0.02, Math.sin(i * 4) * k * 0.5); p.scale.set(0.5 + k * 3, 0.35 + k * 0.2, 0.5 + k * 3); p.material.opacity = on * 0.34 * (1 - k); });
    };
  },
};

/** The pattern a line of cards holds: true where there is a hole. */
const hole = (row: number, n: number) => (Math.sin(row * 1.9 + n * 2.7) + Math.cos(n * 1.3 - row * 0.7)) > 0.15;

const loom: Piece = {
  id: 'loom', floor: 'b1', at: [-11.9, 13.7, 180], view: { far: 4.9, up: 1.7, look: 1.8, side: 0.3 }, size: [2.9, 4, 2.4], top: 4.05,
  build({ m, part, sheet }) {
    m.box(3, 0.08, 2.6, 0, 0, 0, STEEL);
    const wood = (w: number, h: number, d: number, x: number, y: number, z: number, shade = '#80542f') => m.of('wood').box(w, h, d, x, y, z, shade).of();
    for (const s of [-1, 1]) {
      wood(0.13, 2.5, 0.13, s * 1.1, 0.08, -0.85); wood(0.13, 2.5, 0.13, s * 1.1, 0.08, 0.15); wood(0.13, 1.1, 0.13, s * 1.1, 0.08, 1.0);
      wood(0.12, 0.13, 2.1, s * 1.1, 0.62, 0.08); wood(0.12, 0.13, 1.15, s * 1.1, 2.45, -0.35); wood(0.12, 0.12, 0.95, s * 1.1, 1.08, 0.6);
      wood(0.09, 1.25, 0.09, s * 0.62, 2.58, -0.35); wood(0.09, 0.09, 1.0, s * 0.62, 3.7, -0.1);
    }
    wood(2.34, 0.14, 0.13, 0, 2.45, -0.85); wood(2.34, 0.14, 0.13, 0, 2.45, 0.15); wood(2.34, 0.12, 0.13, 0, 0.62, 1.0); wood(1.35, 0.1, 0.5, 0, 2.6, -0.35, TEAK); wood(1.35, 0.09, 0.09, 0, 3.72, -0.35);
    wood(1.7, 0.07, 0.34, 0, 0.66, 1.62, OAK); for (const s of [-1, 1]) wood(0.08, 0.58, 0.28, s * 0.72, 0.08, 1.62, OAK);
    // Rollers for the threads and for the cloth
    for (const [y, z, r, shade] of [[1.02, -1.0, 0.16, '#d8b46a'], [0.9, 0.98, 0.1, '#7c2f38']] as const) m.of('fabric').mesh(lying(r, 1.95, 30), 0, y, z, shade).of('wood').mesh(lying(r + 0.06, 0.05, 30), -1.0, y, z, TEAK).mesh(lying(r + 0.06, 0.05, 30), 1.0, y, z, TEAK).of();
    // Threads: many thin lines, flat enough to look like silk
    for (let i = 0; i < 64; i++) { const x = -0.88 + (i * 1.76) / 63; m.rod([x, 1.17, -1.0], [x, 1.2 + (i % 2) * 0.05, -0.32], 0.004, i % 4 ? '#e4c67e' : '#c9a04a', 0.004, 4).rod([x, 1.2 + (i % 2) * 0.05, -0.32], [x, 1.18, 0.1], 0.004, '#e4c67e', 0.004, 4); }
    const cloth = board(512, 256, (c) => {
      c.fillStyle = '#7c2f38'; c.fillRect(0, 0, 512, 256);
      for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) for (let q = 0; q < 8; q++) { c.save(); c.translate(32 + i * 64, 32 + k * 64); c.rotate(q * 0.785); c.fillStyle = q % 2 ? '#e4c67e' : '#c98a3a'; c.beginPath(); c.ellipse(0, -15, 5, 11, 0, 0, 7); c.fill(); c.restore(); }
    });
    const made = sheet(1.76, 0.86, cloth.map, [0, 1.15, 0.55], { toneMapped: true });
    made.rotation.x = -Math.PI / 2 + 0.05;
    made.material.color.setScalar(0.72);
    cloth.map.wrapS = cloth.map.wrapT = THREE.RepeatWrapping;
    // Cords go up to the hooks, and one card at a time decides which of them rise
    const cords = [0, 1].map((k) => part([0, 0, 0], (p) => { for (let i = 0; i < 30; i++) { const x = -0.86 + (i * 2 + k) * 0.0298; p.rod([x, 1.2, -0.32 + k * 0.06], [x * 0.55, 2.62, -0.35 + k * 0.05], 0.005, '#efe6d0', 0.005, 4).box(0.008, 0.16, 0.012, x, 0.96, -0.32 + k * 0.06, '#54595e'); } }));
    const beat = part([0, 2.3, 0.1], (p) => { for (const s of [-1, 1]) p.of('wood').box(0.07, 1.25, 0.05, s * 0.98, -1.25, 0, OAK); p.box(2.05, 0.1, 0.09, 0, -1.28, 0.02, OAK).box(2.05, 0.07, 0.07, 0, -1.0, 0.02, OAK).of(); for (let i = 0; i < 60; i++) p.box(0.006, 0.2, 0.012, -0.88 + i * 0.0298, -1.19, 0.01, '#8f8a80'); });
    const shuttle = part([0, 1.24, 0.17], (p) => p.of('wood').mesh(new THREE.SphereGeometry(0.05, 16, 10).scale(3, 0.6, 0.8), 0, 0, 0, '#c98a3a').of().mesh(lying(0.02, 0.14, 12), 0, 0.025, 0, '#7c2f38'));
    const box = part([0, 3.42, 0.34], (p) => { p.of('wood').box(1.1, 0.17, 0.17, 0, -0.085, 0, TEAK).of(); });
    // The chain of cards runs over the box and hangs down at the back and the front
    const N = 17;
    const cards = Array.from({ length: N }, (_, n) => part([0, 0, 0], (p) => {
      p.box(1.02, 0.115, 0.008, 0, -0.0575, 0, '#e9d9b0');
      for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) if (hole(n * 3 + row, i)) p.mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.0105, 8).rotateX(Math.PI / 2), -0.44 + i * 0.052, -0.032 + row * 0.032, 0, '#3a2a20');
      for (const s of [-1, 1]) p.rod([s * 0.4, -0.07, 0.006], [s * 0.4, 0.07, 0.006], 0.005, '#9a7a50', 0.005, 4);
    }));
    const line = new THREE.CatmullRomCurve3(([[2.62, 0.56], [2.95, 0.5], [3.28, 0.46], [3.46, 0.43], [3.53, 0.34], [3.46, 0.25], [3.36, 0.3], [3.15, 0.62], [2.85, 0.74], [2.64, 0.7]] as const).map(([y, z]) => new THREE.Vector3(0, y, z)), true);
    const [p, d] = [new THREE.Vector3(), new THREE.Vector3()];
    let at = 0;
    return (on, _, __, step) => {
      at += step * on * 0.9;
      const [n, k] = [Math.floor(at), at % 1];
      const go = n + ease(k * 2.2);
      cards.forEach((c, i) => { const u = (((i - go) / N) % 1 + 1) % 1; line.getPointAt(u, p); line.getTangentAt(u, d); c.position.copy(p); c.rotation.x = Math.atan2(d.z, d.y); });
      box.rotation.x = ease(k * 2.2) * (Math.PI / 2);
      cords.forEach((c, i) => (c.position.y = on * 0.1 * (n % 2 === i ? Math.sin(Math.min(1, k * 1.3) * Math.PI) : 0)));
      shuttle.position.x = (n % 2 ? -1 : 1) * THREE.MathUtils.lerp(-0.94, 0.94, ease((k - 0.3) * 3));
      beat.rotation.x = -on * 0.2 * Math.max(0, Math.sin((k - 0.68) * Math.PI * 3.1)) * (k > 0.68 ? 1 : 0);
      cloth.map.offset.y = (go * 0.03) % 1;
    };
  },
};

const windmill: Piece = {
  id: 'windmill', floor: 'b1', at: [20.2, 5.3, -90], view: { far: 4.6, up: 1.75, look: 1.95, side: 0.35 }, size: [3, 4.3, 3], top: 3.9,
  build({ m, part }) {
    m.cylinder(1.6, 1.7, 0.4, 0, 0, 0, '#b3a58c', 48).cylinder(1.5, 1.6, 0.06, 0, 0.4, 0, '#7f8f52', 48);
    for (let i = 0; i < 30; i++) { const a = m.random() * 6.28; const r = 0.75 + m.random() * 0.7; m.of('leaf').fronds(4, 0.09, 0.014, Math.cos(a) * r, 0.45, Math.sin(a) * r, i % 3 ? '#8a9a56' : '#c9a54e', 1.4); }
    // The mill stands on one great post, held by a cross of beams
    m.of('wood');
    for (const t of [0, Math.PI / 2]) m.mesh(new THREE.BoxGeometry(1.7, 0.1, 0.11).rotateY(t + 0.78), 0, 0.56, 0, '#6e4c30');
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.78; m.box(0.2, 0.12, 0.2, Math.cos(a) * 0.78, 0.44, Math.sin(-a) * 0.78, '#9c9484').rod([Math.cos(a) * 0.74, 0.6, Math.sin(-a) * 0.74], [Math.cos(a) * 0.09, 1.3, Math.sin(-a) * 0.09], 0.045, '#7a5636'); }
    m.cylinder(0.1, 0.12, 1.2, 0, 0.55, 0, '#5f4128', 16).of();
    const house = part([0, 1.42, 0], (p) => {
      p.of('wood').box(1.0, 1.35, 1.25, 0, 0, 0, '#e8e0cc');
      for (let i = 0; i < 11; i++) for (const s of [-1, 1]) p.box(0.012, 1.35, 1.27, s * 0.5, 0, 0, '#d8cfb8').box(1.02, 0.014, 0.012, 0, 0.1 + i * 0.12, s * 0.63, '#cfc5ab');
      p.roof(1.14, 0.55, 1.42, 0, 1.33, 0, '#7a5636');
      p.box(0.3, 0.52, 0.03, 0, 0.04, -0.63, TEAK).box(0.2, 0.2, 0.03, -0.28, 0.72, 0.63, '#3a4a50').box(0.2, 0.2, 0.03, 0.28, 0.72, 0.63, '#3a4a50');
      // Steps, and the long pole to turn it into the wind
      for (const s of [-1, 1]) p.rod([s * 0.2, 0, -0.66], [s * 0.2, -0.86, -1.3], 0.022, '#7a5636');
      for (let i = 0; i < 7; i++) p.box(0.4, 0.02, 0.08, 0, -0.1 - i * 0.115, -0.72 - i * 0.086, '#93693f');
      p.rod([0, -0.02, -0.6], [0, -0.8, -1.62], 0.03, '#6e4c30').of('metal').mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 18).rotateX(Math.PI / 2), 0, 1.08, 0.7, STEEL).of();
      p.of('fabric').soft(0.18, 0.22, 0.14, 0.32, -0.02, -0.75, '#d8c8a0').of();
    });
    const sails = part([0, 2.5, 0.84], (p) => {
      p.of('metal').mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 18).rotateX(Math.PI / 2), 0, 0, 0, STEEL).of();
      for (let i = 0; i < 4; i++) {
        const place = (geo: THREE.BufferGeometry, x: number, y: number, z: number) => geo.translate(x, y, z).rotateZ(i * 1.5708 + 0.35);
        p.of('wood').mesh(place(new THREE.BoxGeometry(0.05, 1.62, 0.04), 0, 0.81, 0), 0, 0, 0, '#5f4128');
        for (let k = 0; k < 10; k++) p.mesh(place(new THREE.BoxGeometry(0.36, 0.016, 0.018).rotateY(0.24), 0.17, 0.42 + k * 0.125, 0.02), 0, 0, 0, '#7a5636');
        p.mesh(place(new THREE.BoxGeometry(0.018, 1.16, 0.018), 0.34, 0.98, -0.02), 0, 0, 0, '#7a5636');
        p.of('fabric').mesh(place(new THREE.BoxGeometry(0.31, 1.13, 0.008).rotateY(0.24), 0.175, 0.985, 0.036), 0, 0, 0, '#f1e8d2').of();
      }
    });
    let turn = 0;
    return (on, _, s, step) => {
      turn += step * (0.12 + on * 1.5);
      sails.rotation.z = turn;
      house.rotation.z = 0.004 * on * Math.sin(s * 7);
    };
  },
};
export const FIRST: Piece[] = [rocket, loom, windmill];
