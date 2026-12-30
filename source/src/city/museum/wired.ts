import * as THREE from 'three';
import type { Massing, Point } from '../massing';
import { BLACK, board, BRASS, ease, FONT, OAK, type Piece, STEEL } from './kit';

/*
 * Colossus: https://en.wikipedia.org/wiki/Colossus_computer. A panel to set it on the left, racks of valves, and the paper tape on its "bedstead" on the right.
 * Radio in Sri Lanka since 16 December 1925: https://en.wikipedia.org/wiki/Radio_Ceylon
 */
const [GREY, DARK, LIT] = ['#5b6266', '#34393c', '#ffb14a'];

const colossus: Piece = {
  id: 'colossus', floor: 'g', at: [0.2, -14.2, 0], view: { far: 6.6, up: 1.75, look: 1.35, side: 0.16, shift: 0.12 }, size: [7.4, 2.9, 2.4], top: 3.05,
  build({ m, part, lamp }) {
    m.box(7.6, 0.08, 2.9, 0, 0, 0.2, STEEL);
    // Tall racks in two rows, full of panels
    for (let bay = 0; bay < 5; bay++) {
      const x = -2.75 + bay * 0.98;
      for (const s of [-1, 1]) m.box(0.06, 2.5, 0.12, x + s * 0.46, 0.08, -0.7, DARK);
      m.box(0.98, 0.07, 0.6, x, 2.56, -0.85, DARK).box(0.86, 2.44, 0.05, x, 0.1, -0.98, DARK);
      for (let r = 0; r < 9; r++) {
        const y = 0.2 + r * 0.265;
        m.of('metal').box(0.84, 0.235, 0.04, x, y, -0.7, (r + bay) % 3 ? GREY : '#6b7377').of();
        const kind = (r * 2 + bay) % 5;
        if (kind < 2) for (let i = 0; i < 16; i++) m.of('metal').cylinder(0.011, 0.011, 0.02, x - 0.37 + (i % 8) * 0.105, y + 0.05 + Math.floor(i / 8) * 0.1, -0.665, BRASS, 8).of();
        else if (kind === 2) for (let i = 0; i < 5; i++) m.mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.05, 16).rotateX(Math.PI / 2), x - 0.32 + i * 0.16, y + 0.12, -0.66, BLACK).box(0.008, 0.03, 0.01, x - 0.32 + i * 0.16, y + 0.12, -0.632, '#f4f1ea');
        else if (kind === 3) for (let i = 0; i < 9; i++) m.box(0.05, 0.13, 0.05, x - 0.36 + i * 0.09, y + 0.05, -0.655, '#8a5a34');
      }
    }
    for (let i = 0; i < 8; i++) m.tube([[-3.1 + i * 0.6, 2.6, -0.9], [-2.9 + i * 0.6, 2.78 + (i % 3) * 0.04, -0.95], [-2.5 + i * 0.6, 2.6, -0.9]], 0.02, BLACK, 14);
    // Rows of valves, which glow like small lamps
    const valves: Point[] = [];
    for (let bay = 0; bay < 5; bay++) for (let r = 0; r < 9; r++) if ((r * 2 + bay) % 5 === 4) for (let i = 0; i < 9; i++) valves.push([-2.75 + bay * 0.98 - 0.36 + i * 0.09, 0.2 + r * 0.265 + 0.05, -0.65]);
    for (let bay = 0; bay < 5; bay++) for (let i = 0; i < 10; i++) valves.push([-2.75 + bay * 0.98 - 0.38 + i * 0.085, 2.63, -0.78]);
    for (const [x, y, z] of valves) m.of('gloss').cylinder(0.024, 0.026, 0.09, x, y, z, '#b9c4c4', 12).of().cylinder(0.027, 0.027, 0.028, x, y - 0.01, z, BLACK, 12);
    const glow = lamp([0, 0, 0], (g) => { for (const [x, y, z] of valves) g.box(0.014, 0.05, 0.014, x, y + 0.022, z + 0.024, LIT); });
    const counts = lamp([0, 0, 0], (g) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 10; i++) g.mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 12).rotateX(Math.PI / 2), -1.95 + i * 0.075, 1.86 + r * 0.085, -0.62, '#ffe3a0'); });
    m.box(0.86, 0.42, 0.03, -1.62, 1.82, -0.65, BLACK);
    // The desk where it was set: a sloping board with rows of plugs and switches
    m.at(-2.55, 0.08, 0.55, 14, (d) => {
      d.box(1.5, 0.74, 0.55, 0, 0, 0, GREY).tilted(1.5, 0.05, 0.86, 0, 0.92, 0.04, 0.56, DARK);
      for (let r = 0; r < 6; r++) for (let i = 0; i < 14; i++) d.of('metal').mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 8).rotateX(0.56), -0.64 + i * 0.098, 1.12 - r * 0.075, -0.24 + r * 0.118, (r + i) % 4 ? BRASS : '#c4553d').of();
      for (let i = 0; i < 5; i++) d.tube([[-0.55 + i * 0.2, 1.08, -0.16], [-0.42 + i * 0.22, 1.16, 0.06], [-0.3 + i * 0.2, 0.92, 0.12]], 0.009, ['#c4553d', '#3b4147', '#d8a13e'][i % 3]!, 14);
    });
    // The typewriter that printed the counts
    m.at(-0.75, 0.08, 0.75, 0, (t) => {
      t.of('wood').box(0.95, 0.06, 0.6, 0, 0.66, 0, OAK); for (const a of [-1, 1]) for (const b of [-1, 1]) t.box(0.05, 0.66, 0.05, a * 0.43, 0, b * 0.26, OAK);
      t.of('gloss').soft(0.44, 0.14, 0.4, 0, 0.72, 0, BLACK).of('metal').mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 18).rotateZ(Math.PI / 2), 0, 0.89, -0.1, '#4a4f53').of();
      t.tilted(0.24, 0.24, 0.006, 0, 0.99, -0.13, -0.25, '#f7f2e2'); for (let i = 0; i < 7; i++) t.tilted(0.1 + (i % 3) * 0.03, 0.007, 0.008, -0.03, 0.93 + i * 0.026, -0.112 - i * 0.007, -0.25, '#3a3f42');
      for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) t.cylinder(0.014, 0.014, 0.012, -0.17 + i * 0.042 + r * 0.01, 0.83 - r * 0.018, 0.02 + r * 0.045, '#e9e4d6', 8);
    });
    // The bedstead: a frame full of wheels with a loop of paper tape
    const X = 2.95;
    for (const s of [-1, 1]) for (const z of [-0.45, 0.35]) m.of('metal').box(0.05, 2.3, 0.05, X + s * 0.72, 0.08, z, '#7d868b').of();
    for (const y of [0.3, 1.25, 2.33]) for (const z of [-0.45, 0.35]) m.of('metal').box(1.44, 0.05, 0.05, X, y, z, '#7d868b').of();
    for (const s of [-1, 1]) for (const y of [0.3, 2.33]) m.of('metal').box(0.05, 0.05, 0.8, X + s * 0.72, y, -0.05, '#7d868b').of();
    const spots: [number, number][] = [[-0.55, 2.1], [-0.3, 0.55], [-0.05, 2.1], [0.2, 0.55], [0.45, 2.1], [0.56, 0.85]];
    const wheels = spots.map(([x, y]) => part([X + x, y, 0.14], (p) => { p.of('metal').mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.045, 28).rotateX(Math.PI / 2), 0, 0, 0, '#c9ced1').mesh(new THREE.TorusGeometry(0.115, 0.01, 8, 30), 0, 0, 0.024, '#9aa0a5').of(); for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 10).rotateX(Math.PI / 2), Math.cos(a) * 0.065, Math.sin(a) * 0.065, 0, DARK); } }));
    const track: Point[] = [];
    spots.forEach(([x, y]) => { const top = y > 1.5; for (const a of top ? [Math.PI, Math.PI * 0.5, 0] : [Math.PI, Math.PI * 1.5, Math.PI * 2]) track.push([X + x + Math.cos(a) * 0.122, y + Math.sin(a) * 0.122, 0.14]); });
    track.push([X + 0.66, 1.5, 0.05], [X + 0.6, 2.24, -0.2], [X - 0.6, 2.25, -0.2], [X - 0.68, 2.0, 0.05]);
    const loop = new THREE.CatmullRomCurve3(track.map((p) => new THREE.Vector3(...p)), true, 'centripetal');
    const g = new THREE.PlaneGeometry(1, 1, 360, 1);
    const at = g.attributes.position!;
    const uv = g.attributes.uv!;
    const v = new THREE.Vector3();
    for (let i = 0; i < at.count; i++) { loop.getPointAt(Math.min(0.99999, uv.getX(i)), v); at.setXYZ(i, v.x, v.y, v.z + (uv.getY(i) - 0.5) * 0.04); }
    g.computeVertexNormals();
    const holes = board(1024, 32, (c) => { c.fillStyle = '#f0e6cb'; c.fillRect(0, 0, 1024, 32); c.fillStyle = '#4a4034'; for (let i = 0; i < 128; i++) for (let k = 0; k < 5; k++) if (Math.sin(i * 12.9 + k * 78.2) > 0) { c.beginPath(); c.arc(i * 8 + 4, 4 + k * 6, 2.1, 0, 7); c.fill(); } });
    holes.map.wrapS = THREE.RepeatWrapping;
    holes.map.repeat.x = 9;
    const tape = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: holes.map, side: THREE.DoubleSide, roughness: 0.8 }));
    m.box(0.26, 0.3, 0.3, X + 0.02, 1.32, -0.08, BLACK);
    const eye = lamp([X + 0.02, 1.47, 0.085], (l) => l.mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 20).rotateX(Math.PI / 2), 0, 0, 0, '#fff2c4'));
    wheels[0]!.parent!.add(tape);
    let run = 0;
    return (on, _, s, step) => {
      run += step * on;
      wheels.forEach((w, i) => (w.rotation.z = run * (i % 2 ? 15 : -15)));
      holes.map.offset.x = -run * 2.2;
      glow.material.color.setScalar(0.2 + on * (0.75 + 0.05 * Math.sin(s * 23)));
      counts.material.color.setScalar(on > 0.3 ? 0.45 + 0.55 * Math.abs(Math.sin(Math.floor(s * 9) * 7.7)) : 0.12);
      eye.material.color.setScalar(0.2 + 0.8 * on);
    };
  },
};

/** A set with a picture tube: the case, and where its glass is. */
interface Set { x: number; y: number; w: number; h: number; z: number; show: (c: CanvasRenderingContext2D, n: number) => void }

const screens: Piece = {
  id: 'screens', floor: 'g', at: [-19.2, -14.9, 0], view: { far: 5, up: 1.7, look: 1.32, side: 0.08, shift: 0.14, tall: { far: 5.3 } }, size: [6.6, 2.9, 1.3], top: 2.95,
  build({ m, glow, sheet, lamp }) {
    // Three shelves like steps: radios on top, televisions, then computers
    for (const [y, z, d] of [[0.72, 0.28, 0.72], [1.42, -0.28, 0.5], [2.1, -0.5, 0.42]] as const) m.of('wood').box(6.6, 0.05, d, 0, y - 0.05, z, OAK).of(), glow.box(6.3, 0.012, 0.02, 0, y - 0.064, z + d / 2 - 0.05, '#ffe2b0');
    for (const x of [-3.28, -1.1, 1.1, 3.28]) m.of('wood').box(0.05, 2.08, 0.42, x, 0, -0.5, OAK).box(0.05, 0.68, 0.72, x, 0, 0.28, OAK).of();
    const card = (x: number, y: number, z: number, year: string) => sheet(0.22, 0.085, board(200, 78, (c) => { c.fillStyle = '#fbf9f4'; c.fillRect(0, 0, 200, 78); c.fillStyle = '#26282b'; c.font = `650 50px ${FONT}`; c.textAlign = 'center'; c.fillText(year, 100, 56); }).map, [x, y, z], { toneMapped: true }).material.color.setScalar(0.8);
    // Radios
    m.at(-2.4, 2.1, -0.5, 0, (r) => {
      const arch = new THREE.Shape(); arch.moveTo(-0.2, 0); arch.lineTo(-0.2, 0.25); arch.absarc(0, 0.25, 0.2, Math.PI, 0, true); arch.lineTo(0.2, 0);
      r.of('wood').mesh(new THREE.ExtrudeGeometry(arch, { depth: 0.24, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -0.12), 0, 0.012, 0, '#6e3f22').of('fabric').cylinder(0.12, 0.12, 0.01, 0, 0, 0, '#c9a874').of();
      r.of('fabric').mesh(new THREE.CircleGeometry(0.13, 28), 0, 0.28, 0.136, '#c9a874').of('wood'); for (const x of [-0.07, 0, 0.07]) r.box(0.018, 0.25, 0.012, x, 0.155, 0.142, '#5a3219'); r.of();
      for (const x of [-0.1, 0, 0.1]) r.mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.03, 14).rotateX(Math.PI / 2), x, 0.06, 0.15, BLACK);
    });
    m.at(-0.85, 2.1, -0.5, 0, (r) => { r.of('gloss').soft(0.62, 0.36, 0.24, 0, 0, 0, '#8a3a2a').of('fabric').box(0.3, 0.24, 0.01, -0.12, 0.06, 0.122, '#e0cfa8').of().box(0.2, 0.09, 0.01, 0.17, 0.2, 0.122, '#f3e6c0').mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.03, 18).rotateX(Math.PI / 2), 0.12, 0.1, 0.135, '#efe6d0').mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.03, 18).rotateX(Math.PI / 2), 0.23, 0.1, 0.135, '#efe6d0'); });
    m.at(0.75, 2.1, -0.5, 0, (r) => { r.of('gloss').soft(0.36, 0.24, 0.1, 0, 0, 0, '#2f7f86').of('metal').box(0.17, 0.16, 0.008, -0.07, 0.04, 0.052, '#cfd4d6').of().mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 22).rotateX(Math.PI / 2), 0.1, 0.14, 0.055, '#f3ead6').of('metal').rod([0.14, 0.24, 0], [0.42, 0.62, -0.02], 0.005, '#c5cacd').tube([[-0.16, 0.23, 0], [-0.13, 0.31, 0], [0.1, 0.31, 0], [0.13, 0.23, 0]], 0.009, '#c5cacd', 16).of(); });
    m.at(2.3, 2.1, -0.5, 0, (r) => { r.of('gloss').soft(0.74, 0.27, 0.18, 0, 0, 0, '#33383c').of('metal'); for (const s of [-1, 1]) r.mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 28), s * 0.245, 0.135, 0.092, '#c5cacd').mesh(new THREE.CircleGeometry(0.092, 26), s * 0.245, 0.135, 0.092, '#191b1d').mesh(new THREE.SphereGeometry(0.03, 14, 8), s * 0.245, 0.135, 0.09, '#5b6266'); r.box(0.2, 0.12, 0.012, 0, 0.05, 0.092, '#6b7377').box(0.2, 0.03, 0.012, 0, 0.2, 0.092, '#c5cacd').tube([[-0.34, 0.26, 0], [-0.32, 0.36, 0], [0.32, 0.36, 0], [0.34, 0.26, 0]], 0.012, '#c5cacd', 18).of(); });
    // Televisions
    m.at(-2.3, 1.42, -0.28, 0, (t) => { t.of('wood').soft(0.66, 0.54, 0.4, 0, 0, 0, '#7a4a28').of('gloss').soft(0.5, 0.42, 0.03, -0.05, 0.07, 0.19, '#c9b78f').of(); for (const y of [0.16, 0.28, 0.4]) t.mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.03, 14).rotateX(Math.PI / 2), 0.265, y, 0.21, BRASS); for (const s of [-1, 1]) t.of('metal').rod([0, 0.54, -0.05], [s * 0.2, 0.68, -0.08], 0.005, '#c5cacd').of(); });
    m.at(0, 1.42, -0.28, 0, (t) => { t.of('gloss').soft(0.76, 0.54, 0.4, 0, 0, 0, '#d9742f').of().box(0.13, 0.4, 0.012, 0.29, 0.07, 0.2, '#3a3f42'); for (const y of [0.17, 0.29]) t.mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.03, 18).rotateX(Math.PI / 2), 0.29, y + 0.08, 0.215, '#d5d9dc'); });
    m.at(2.2, 1.42, -0.28, 0, (t) => { t.of('gloss').soft(0.8, 0.56, 0.4, 0, 0, 0, '#26292c').of(); for (let i = 0; i < 6; i++) t.box(0.04, 0.012, 0.01, 0.3, 0.42 - i * 0.03, 0.202, '#6b7377'); for (let i = 0; i < 4; i++) t.box(0.045, 0.03, 0.012, 0.3, 0.08 + i * 0.045, 0.202, '#8b9298'); });
    // Computers
    const keys = (c: Massing, w: number, y: number, z: number, shade: string, rows = 4) => { for (let r = 0; r < rows; r++) for (let i = 0; i < 13; i++) c.box((w / 13) * 0.82, 0.018, 0.026, -w / 2 + (i + 0.5) * (w / 13) + r * 0.004, y - r * 0.007, z + r * 0.033, shade); };
    m.at(-2.2, 0.72, 0.28, 0, (c) => { c.of('gloss').soft(0.62, 0.13, 0.5, 0, 0, 0, '#d8ccb0').soft(0.46, 0.38, 0.36, 0, 0.13, -0.06, '#cfc3a6').of(); keys(c, 0.46, 0.13, 0.13, '#4a4038'); });
    m.at(0, 0.72, 0.28, 0, (c) => { c.of('gloss').soft(0.52, 0.42, 0.34, 0, 0.02, -0.14, '#3a3f42').soft(0.52, 0.07, 0.24, 0, 0, 0.19, '#b8a58a').of(); keys(c, 0.44, 0.075, 0.13, '#3a2f28', 5); for (let i = 0; i < 4; i++) c.box(0.09, 0.006, 0.012, 0.06 + i * 0.0, 0.074, 0.09 + i * 0.008, ['#c4553d', '#d8a13e', '#4f7a45', '#2f5f8a'][i]!); });
    m.at(2.2, 0.72, 0.28, 0, (c) => { c.of('gloss').soft(0.36, 0.48, 0.36, -0.12, 0, -0.1, '#ddd5c2').soft(0.4, 0.045, 0.18, -0.1, 0, 0.22, '#ddd5c2').soft(0.075, 0.035, 0.11, 0.24, 0, 0.23, '#ddd5c2').of().box(0.13, 0.012, 0.01, -0.03, 0.11, 0.082, BLACK).tube([[0.24, 0.03, 0.17], [0.26, 0.012, 0.06], [0.1, 0.012, 0.0]], 0.005, '#b8b0a0', 14); keys(c, 0.35, 0.047, 0.165, '#efe9da'); });
    for (const [x, y, z, year] of [[-2.0, 2.15, -0.28, '1935'], [-0.35, 2.15, -0.28, '1950'], [1.12, 2.15, -0.28, '1962'], [2.86, 2.15, -0.28, '1984'], [-1.75, 1.47, -0.02, '1953'], [0.6, 1.47, -0.02, '1972'], [2.8, 1.47, -0.02, '1990'], [-1.68, 0.77, 0.62, '1977'], [0.46, 0.77, 0.62, '1982'], [2.72, 0.77, 0.62, '1984']] as const) card(x, y, z, year);
    // What is on tonight
    const sets: Set[] = [
      { x: -2.35, y: 1.7, w: 0.42, h: 0.33, z: -0.068, show(c, n) { c.fillStyle = '#cfd8d8'; c.fillRect(0, 0, 200, 150); c.fillStyle = '#2b3336'; for (let i = 0; i < 12; i++) { const a = i * 0.5236 + n * 0.7; c.save(); c.translate(100, 75); c.rotate(a); c.fillRect(0, -2, 62, 4); c.restore(); } c.beginPath(); c.arc(100, 75, 24, 0, 7); c.fill(); c.fillStyle = '#cfd8d8'; c.beginPath(); c.arc(100, 75, 17, 0, 7); c.fill(); } },
      { x: -0.08, y: 1.7, w: 0.5, h: 0.38, z: -0.074, show(c) { ['#e8e8e4', '#e0c93f', '#3fb6c0', '#4aa84a', '#c04fa8', '#c8402f', '#2f4fae'].forEach((s, i) => { c.fillStyle = s; c.fillRect(i * 28.6, 0, 29, 112); }); c.fillStyle = '#16181b'; c.fillRect(0, 112, 200, 38); c.fillStyle = '#e8e8e4'; c.fillRect(60, 112, 40, 38); } },
      { x: 2.13, y: 1.72, w: 0.56, h: 0.42, z: -0.074, show(c, n) { const g = c.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#f2a45c'); g.addColorStop(0.55, '#f6d9a0'); g.addColorStop(0.56, '#2f7f86'); c.fillStyle = g; c.fillRect(0, 0, 200, 150); c.fillStyle = '#fff4d0'; c.beginPath(); c.arc(100, 62 + (n % 8) * 2.4, 22, 0, 7); c.fill(); c.fillStyle = '#2f7f86'; c.fillRect(0, 84, 200, 66); c.fillStyle = 'rgba(255,240,200,.6)'; for (let i = 0; i < 8; i++) c.fillRect(82 + Math.sin(n + i) * 9, 90 + i * 7, 36, 2); } },
      { x: -2.2, y: 1.05, w: 0.32, h: 0.24, z: 0.404, show(c, n) { c.fillStyle = '#07130c'; c.fillRect(0, 0, 200, 150); c.fillStyle = '#5fe08a'; c.font = '600 17px monospace'; ['READY.', '10 PRINT "HELLO"', '20 GOTO 10', 'RUN', 'HELLO', 'HELLO', 'HELLO'].slice(0, 2 + (n % 7)).forEach((l, i) => c.fillText(l, 12, 26 + i * 18)); } },
      { x: 0, y: 0.97, w: 0.42, h: 0.31, z: 0.313, show(c, n) { c.fillStyle = '#3a4fae'; c.fillRect(0, 0, 200, 150); c.fillStyle = '#8fa4f0'; c.fillRect(0, 0, 200, 12); c.fillRect(0, 138, 200, 12); c.fillRect(0, 0, 14, 150); c.fillRect(186, 0, 14, 150); c.fillStyle = '#ffffff'; const y = 40 + Math.abs(((n * 11) % 100) - 50); c.fillRect(24, y - 12, 6, 30); c.fillRect(170, 58, 6, 30); c.fillRect(30 + Math.abs(((n * 17) % 264) - 132), y, 7, 7); for (let i = 0; i < 8; i++) c.fillRect(99, 18 + i * 15, 2, 8); } },
      { x: 2.08, y: 1.03, w: 0.25, h: 0.185, z: 0.364, show(c, n) { c.fillStyle = '#f2f2ee'; c.fillRect(0, 0, 200, 150); c.fillStyle = '#16181b'; c.fillRect(0, 12, 200, 2); for (let i = 0; i < 4; i++) c.fillRect(12 + i * 30, 4, 20, 5); c.strokeStyle = '#16181b'; c.lineWidth = 3; c.strokeRect(40, 32, 120, 92); c.beginPath(); c.arc(100, 78, 28, 0, 7); c.stroke(); c.fillRect(88, 66, 5, 10); c.fillRect(107, 66, 5, 10); c.beginPath(); c.arc(100, 80, 14, 0.3, 2.84); c.stroke(); c.fillRect(20 + ((n * 9) % 130), 120, 8, 12); } },
    ];
    const lit = sets.map(({ x, y, w, h, z, show }) => {
      m.of('gloss').soft(w + 0.05, h + 0.05, 0.02, x, y - h / 2 - 0.025, z - 0.012, '#1c2224').of();
      const b = board(200, 150, (c, n) => show(c, n));
      return { b, mesh: sheet(w, h, b.map, [x, y, z], { transparent: true, opacity: 0 }) };
    });
    const dials = lamp([0, 0, 0], (g) => g.box(0.18, 0.07, 0.004, -0.68, 2.31, -0.372, '#ffcf7a').box(0.18, 0.018, 0.004, 2.3, 2.306, -0.4, '#ff5a3a').box(0.05, 0.012, 0.004, -2.4, 2.22, -0.355, '#ffcf7a'));
    let was = -1;
    return (on, t, s) => {
      lit.forEach(({ mesh }, i) => { const k = ease((t - i * 0.45) * 2.4) * on; mesh.material.opacity = k; mesh.scale.y = 0.04 + 0.96 * ease((t - i * 0.45 - 0.1) * 3); });
      dials.material.color.setScalar(0.18 + on * 0.82);
      const n = Math.floor(s * 5);
      if (n !== was && on > 0.05) { was = n; lit.forEach(({ b }) => b.draw(n)); }
    };
  },
};
export const WIRED: Piece[] = [colossus, screens];
