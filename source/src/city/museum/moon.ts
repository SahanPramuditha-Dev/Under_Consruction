import * as THREE from 'three';
import type { Massing, Point } from '../massing';
import { BRASS, type Piece, STEEL, world } from './kit';

/*
 * The landing on the Moon, and the planets under the ceiling.
 * Lunar module: about 7 m tall, https://www.si.edu/object/lunar-module-2-apollo:nasm_A19711598000
 * How the planets turn: https://sos.noaa.gov/datasets/planet-rotations/
 */
const [FOIL, GOLD, SILVER, GREY, DUST] = ['#c98f35', '#e0b04e', '#c9ced1', '#7d8488', '#8f8e8a'];
const { clamp, smoothstep } = THREE.MathUtils;

/** Grey ground with craters, round at the edge. */
function ground(r: number) {
  const made = new THREE.RingGeometry(0.001, r, 96, 34).rotateX(-Math.PI / 2);
  const p = made.attributes.position!;
  const craters = [[-3.4, 1.8, 0.7], [2.6, 3.2, 0.85], [3.9, -0.6, 0.5], [-1.5, 4.1, 0.45], [0.8, 4.6, 0.32], [-4.4, -1.4, 0.6], [4.4, 1.7, 0.3], [-2.6, 3.3, 0.25], [1.4, 3.0, 0.22]] as const;
  for (let i = 0; i < p.count; i++) {
    const [x, z] = [p.getX(i), p.getZ(i)];
    let y = 0.2 + 0.03 * Math.sin(x * 2.1 + z) + 0.022 * Math.sin(z * 3.7 - x * 1.3) + 0.012 * Math.sin(x * 9 + z * 7);
    for (const [a, b, c] of craters) { const d = Math.hypot(x - a, z - b) / c; if (d < 1.5) y += d < 1 ? -0.13 * (1 - d * d) + 0.05 * d * d : 0.05 * (1 - (d - 1) * 2); }
    p.setY(i, y * smoothstep(r - Math.hypot(x, z), 0, 0.35) + 0.02);
  }
  made.computeVertexNormals();
  return made;
}

function lander(m: Massing) {
  const eight = (r: number, y: number, cut = 0.42): Point[] => { const a = r * cut; return ([[r, a], [a, r], [-a, r], [-r, a], [-r, -a], [-a, -r], [a, -r], [r, -a]] as const).map(([x, z]) => [x, y, z] as Point); };
  // The lower half, wrapped in gold foil
  m.of('metal').loft([eight(2.1, 1.55), eight(2.14, 1.6), eight(2.14, 3.02), eight(2.1, 3.08)], FOIL);
  for (let i = 0; i < 90; i++) { const side = i % 4; const [u, y] = [(m.random() - 0.5) * 1.7, 1.7 + m.random() * 1.2]; m.mesh(new THREE.PlaneGeometry(0.3 + m.random() * 0.3, 0.22 + m.random() * 0.2).rotateZ(m.random() * 3).rotateX((m.random() - 0.5) * 0.3).translate(u, y, 2.155).rotateY(side * 1.5708), 0, 0, 0, i % 3 ? GOLD : '#b07a2a'); }
  for (let i = 0; i < 4; i++) m.mesh(new THREE.BoxGeometry(1.25, 1.36, 0.02).rotateY(0.7854 + i * 1.5708), Math.sin(0.7854 + i * 1.5708) * 2.16, 2.32, Math.cos(0.7854 + i * 1.5708) * 2.16, i % 2 ? '#4a4d50' : '#b98a3a');
  m.turned([[0.3, 1.6], [0.36, 1.35], [0.62, 0.95], [0.78, 0.7]], 0, 0, 0, '#5b5046', 36).turned([[0.76, 0.7], [0.6, 0.95], [0.34, 1.35], [0.28, 1.6]], 0, 0, 0, '#2a2624', 36);
  // Four legs with round feet
  for (let i = 0; i < 4; i++) m.at(0, 0, 0, i * 90, (l) => {
    l.of('metal').rod([0, 2.95, 2.05], [0, 0.5, 4.05], 0.085, GOLD, 0.065, 14).rod([0, 1.45, 3.27], [0, 0.62, 3.95], 0.055, SILVER, 0.055, 12);
    for (const s of [-1, 1]) l.rod([s * 0.95, 1.65, 2.1], [0, 1.35, 3.36], 0.04, GOLD).rod([s * 0.95, 2.95, 2.1], [0, 1.5, 3.24], 0.03, '#54595e');
    l.turned([[0, 0.24], [0.3, 0.25], [0.45, 0.36], [0.44, 0.38], [0.28, 0.3], [0, 0.3]], 0, 0, 4.1, GOLD, 30).ball(0.09, 0, 0.42, 4.1, SILVER);
    if (!i) { for (let k = 0; k < 9; k++) l.rod([-0.2, 0.75 + k * 0.245, 4.0 - k * 0.2], [0.2, 0.75 + k * 0.245, 4.0 - k * 0.2], 0.018, SILVER); for (const s of [-1, 1]) l.rod([s * 0.2, 0.7, 4.05], [s * 0.2, 2.85, 2.28], 0.02, SILVER); l.box(0.85, 0.05, 0.75, 0, 3.02, 2.2, GREY); for (const s of [-1, 1]) l.rod([s * 0.4, 3.07, 2.5], [s * 0.4, 3.75, 2.5], 0.016, SILVER).rod([s * 0.4, 3.75, 2.5], [s * 0.4, 3.75, 1.95], 0.016, SILVER); }
  });
  // The upper half, where two people stood
  m.of('metal').mesh(new THREE.CylinderGeometry(1.12, 1.12, 1.5, 40).rotateX(Math.PI / 2), 0, 4.3, 0.75, '#a9afb2').mesh(new THREE.BoxGeometry(2.0, 2.1, 1.7), 0, 4.2, -0.35, '#8f969a').mesh(new THREE.BoxGeometry(1.5, 1.9, 0.9), 0, 4.15, -1.45, '#4a4d50');
  for (const s of [-1, 1]) m.mesh(new THREE.SphereGeometry(0.72, 26, 18), s * 1.35, 3.9, -0.35, '#7d8488').mesh(new THREE.BoxGeometry(0.5, 0.9, 1.0), s * 1.2, 4.7, -0.3, '#5b6064');
  m.loft([[1.5, 3.32, 1.05], [1.52, 3.95, 1.0], [1.52, 4.3, 0.98], [1.5, 5.18, 0.72]].map(([z, y, w]) => [[-w!, y!, 0.9], [w!, y!, 0.9], [w! * 0.72, y!, z! + 0.1], [-w! * 0.72, y!, z! + 0.1]] as Point[]).map((r) => r.toReversed()), '#9aa1a5');
  // The hatch, the two windows and what steers it
  m.of().mesh(new THREE.BoxGeometry(0.8, 0.8, 0.04), 0, 3.72, 1.63, '#3a3e41').mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 18), 0.26, 3.72, 1.67, SILVER);
  for (const s of [-1, 1]) { const w = new THREE.Shape(); w.moveTo(s * 0.36, 0); w.lineTo(s * 0.36, 0.36); w.lineTo(0, 0.36); m.of('gloss').mesh(new THREE.ExtrudeGeometry(w, { depth: 0.03, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.01, bevelSegments: 1 }).rotateX(-0.12), s * 0.3, 4.5, 1.62, '#4d5a66').of(); }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const [a, b] = [x * 1.55, z > 0 ? 1.0 : -1.5]; m.of('metal').rod([x * 0.9, 4.25, b * 0.8], [a, 4.3, b], 0.05, SILVER); for (const [dx, dy, dz] of [[1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]] as const) { const d = new THREE.Vector3(dx * x, dy, dz * z); m.mesh(new THREE.CylinderGeometry(0.03, 0.085, 0.2, 14).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d)), a + d.x * 0.15, 4.3 + d.y * 0.15, b + d.z * 0.15, '#5b5046'); } }
  // Aerials on the roof
  m.cylinder(0.42, 0.5, 0.35, 0, 5.2, -0.3, '#54595e', 28).rod([-0.75, 5.2, -0.5], [-0.75, 5.95, -0.5], 0.03, SILVER).rod([0.85, 5.1, 0.4], [0.85, 6.1, 0.55], 0.012, SILVER);
  m.mesh(new THREE.LatheGeometry([[0, 0], [0.2, 0.03], [0.36, 0.12], [0.37, 0.14], [0.2, 0.05], [0, 0.02]].map(([r, y]) => new THREE.Vector2(r, y)), 26).rotateX(1.0), -0.75, 6.0, -0.48, '#e9e6de').of();
}

function astronaut(m: Massing) {
  const [suit, shade, trim] = ['#eceae4', '#cfccc4', '#c4553d'];
  m.of('fabric');
  for (const s of [-1, 1]) {
    m.rod([s * 0.14, 0.95, 0], [s * 0.18, 0.5, 0.05], 0.13, suit, 0.115, 16).rod([s * 0.18, 0.5, 0.05], [s * 0.19, 0.12, 0], 0.115, suit, 0.125, 16).soft(0.19, 0.16, 0.36, s * 0.19, 0, 0.05, '#8f9498');
    m.mesh(new THREE.TorusGeometry(0.118, 0.02, 8, 24).rotateX(Math.PI / 2), s * 0.18, 0.5, 0.05, shade).mesh(new THREE.TorusGeometry(0.128, 0.02, 8, 24).rotateX(Math.PI / 2), s * 0.19, 0.2, 0, shade);
  }
  m.soft(0.56, 0.72, 0.36, 0, 0.88, 0, suit, 0.4).box(0.3, 0.16, 0.05, 0, 1.16, 0.18, '#aab0b4').ball(0.028, -0.08, 1.24, 0.21, '#c4553d').ball(0.028, 0.08, 1.24, 0.21, '#2f5f8a');
  m.box(0.1, 0.06, 0.012, 0.18, 1.42, 0.18, '#2f4a78');
  // The right arm salutes and the left one hangs
  m.rod([0.27, 1.45, 0], [0.5, 1.24, 0.1], 0.1, suit, 0.088, 14).rod([0.5, 1.24, 0.1], [0.27, 1.62, 0.3], 0.088, suit, 0.075, 14).ball(0.075, 0.24, 1.68, 0.32, '#8f9498');
  m.rod([-0.27, 1.45, 0], [-0.42, 1.16, 0.04], 0.1, suit, 0.088, 14).rod([-0.42, 1.16, 0.04], [-0.46, 0.9, 0.16], 0.088, suit, 0.075, 14).ball(0.08, -0.47, 0.84, 0.19, '#8f9498');
  for (const [x, y, z] of [[0.5, 1.24, 0.1], [-0.42, 1.16, 0.04]] as const) m.ball(0.092, x, y, z, shade);
  m.rod([0.37, 1.45, 0.21], [0.33, 1.52, 0.25], 0.084, trim, 0.084, 14);
  m.soft(0.5, 0.72, 0.26, 0, 0.98, -0.3, suit, 0.25).soft(0.46, 0.16, 0.24, 0, 1.7, -0.3, shade, 0.3).of();
  m.of('gloss').mesh(new THREE.SphereGeometry(0.2, 28, 20), 0, 1.78, 0.02, '#f4f2ec').mesh(new THREE.SphereGeometry(0.196, 28, 18, 0.45, 2.24, 0.85, 1.25).scale(1, 1, 1.09), 0, 1.78, 0.02, '#c98a2c').of('metal').mesh(new THREE.TorusGeometry(0.17, 0.022, 8, 28).rotateX(Math.PI / 2), 0, 1.6, 0.01, SILVER).of();
  for (const s of [-1, 1]) m.tube([[s * 0.1, 1.2, 0.18], [s * 0.24, 1.1, 0.24], [s * 0.3, 1.25, 0.02], [s * 0.2, 1.3, -0.2]], 0.018, '#aab0b4', 18);
}

const landing: Piece = {
  id: 'moon', floor: 'l1', at: [-17.3, 10.3, 90], view: { far: 7.4, up: 1.85, look: 2.75, side: 0.26, shift: 0.16 }, size: [8, 6.6, 8], top: 6.4,
  build({ m, part, group, lamp }) {
    const surface = new THREE.Mesh(ground(5.5), new THREE.MeshStandardMaterial({ color: DUST, roughness: 1 }));
    surface.receiveShadow = true;
    group.add(surface);
    m.of('metal').mesh(new THREE.TorusGeometry(5.52, 0.045, 8, 120).rotateX(Math.PI / 2), 0, 0.045, 0, BRASS).of('stone');
    for (let i = 0; i < 46; i++) { const a = m.random() * 6.28; const r = 1.2 + m.random() * 4; m.mesh(new THREE.IcosahedronGeometry(0.04 + m.random() ** 3 * 0.24, 1).scale(1.3, 0.75, 1), Math.cos(a) * r, 0.22, Math.sin(a) * r, i % 3 ? '#7f7e7a' : '#a3a29d'); }
    m.of();
    m.at(0, 0, -0.6, 0, (l) => l.scaled(0.93, lander));
    // Footprints from the ladder
    for (let i = 0; i < 13; i++) { const [x, z] = [0.35 + i * 0.13 + (i % 2) * 0.2, 3.9 + Math.sin(i * 0.4) * 0.35]; m.at(x, 0.232, z, 74, (f) => { for (let k = 0; k < 5; k++) f.box(0.12, 0.008, 0.028, 0, 0, -0.12 + k * 0.055, '#5f5e5b'); }); }
    const walker = part([2.55, 0.2, 3.5], astronaut);
    walker.rotation.y = 0.25;
    // A box of instruments, and a rock in a bag
    m.at(-2.9, 0.2, 3.3, 24, (b) => { b.of('metal').box(0.55, 0.3, 0.42, 0, 0.12, 0, SILVER).mesh(new THREE.BoxGeometry(1.1, 0.02, 0.5).rotateX(-0.5), 0, 0.62, -0.1, '#22365f').rod([0.2, 0.4, 0.05], [0.2, 0.95, 0.05], 0.012, GOLD).of(); for (let i = 0; i < 5; i++) b.mesh(new THREE.BoxGeometry(0.008, 0.024, 0.5).rotateX(-0.5), -0.44 + i * 0.22, 0.62, -0.1, SILVER); });
    const lights = lamp([0, 0, -0.6], (g) => { for (const s of [-1, 1]) g.mesh(new THREE.BoxGeometry(0.2, 0.2, 0.01), s * 0.33, 4.36, 1.52, '#ffdf9a'); });
    return (on, t, s) => {
      // Down there everything weighs a sixth, so a jump is slow and high
      const k = (t % 2.7) / 2.2;
      walker.position.y = 0.2 + on * (k < 1 ? 0.5 * 4 * k * (1 - k) : 0);
      walker.rotation.z = on * 0.05 * Math.sin(s * 1.4);
      lights.material.color.setScalar(0.12 + 0.88 * on);
    };
  },
};

/** Stripes and spots of a gas planet, as colours on its corners. */
function gas(r: number, stripes: string[], seed: number) {
  const g = new THREE.SphereGeometry(r, 64, 48);
  const p = g.attributes.position!;
  const out = new Float32Array(p.count * 3);
  const shades = stripes.map((s) => new THREE.Color(s));
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i) / r, p.getY(i) / r, p.getZ(i) / r];
    const f = clamp((y + 1) / 2 + 0.012 * Math.sin(Math.atan2(z, x) * 7 + y * 30 + seed), 0, 0.999) * (shades.length - 1);
    c.copy(shades[Math.floor(f)]!).lerp(shades[Math.floor(f) + 1]!, smoothstep(f % 1, 0.25, 0.75));
    if (seed === 1 && Math.hypot((Math.atan2(z, x) - 1.2) * 0.8, (y + 0.36) * 2) < 0.24) c.set('#b8553a');
    out.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return g;
}

/** Name, how large here, where it hangs, how far it leans, and how many of its turns fit in one of ours. */
const WORLDS: { x: number; y: number; r: number; lean: number; turns: number; make: () => THREE.BufferGeometry; ring?: boolean }[] = [
  { x: -5.9, y: 3.4, r: 0.16, lean: 0, turns: 0.017, make: () => world(0.16, 2.2, '#8f8a84', '#a39d95', '#7a756f') },
  { x: -5.1, y: 4.3, r: 0.27, lean: 0.05, turns: -0.004, make: () => gas(0.27, ['#d9b06a', '#ecd29a', '#d8a95c', '#f0dcae', '#cf9f56'], 3) },
  { x: -4.1, y: 3.5, r: 0.29, lean: 0.41, turns: 1, make: () => world(0.29, 4.4) },
  { x: -3.2, y: 4.5, r: 0.2, lean: 0.44, turns: 0.97, make: () => world(0.2, 1.4, '#b8583a', '#c97048', '#8f4630') },
  { x: -1.1, y: 3.95, r: 0.98, lean: 0.05, turns: 2.42, make: () => gas(0.98, ['#a8886a', '#d9c3a0', '#b07a52', '#efe2c8', '#c08a5c', '#e8d6b4', '#a86f4a', '#e0caa4', '#9a7c62'], 1) },
  { x: 2.0, y: 4.0, r: 0.8, lean: 0.47, turns: 2.25, ring: true, make: () => gas(0.8, ['#c9ae7a', '#e6d2a0', '#d4b980', '#efe0b8', '#cfb27a'], 2) },
  { x: 4.3, y: 4.2, r: 0.46, lean: 1.71, turns: -1.4, make: () => gas(0.46, ['#8fc4c8', '#a6d6d8', '#9acdd0'], 5) },
  { x: 5.8, y: 3.7, r: 0.44, lean: 0.49, turns: 1.49, make: () => gas(0.44, ['#2f5fae', '#4a7cc8', '#3a68b8', '#6a98d8', '#2f58a4'], 6) },
];
const planets: Piece = {
  id: 'planets', floor: 'l1', at: [0, -13.6, 0], view: { far: 7, up: 1.7, look: 2.9, side: 0.1, shift: 0.05 }, size: [13, 5.4, 2.2], top: 5.35,
  build({ m, group }) {
    const stuff = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
    const balls = WORLDS.map(({ x, y, r, lean, make, ring }) => {
      const arm = new THREE.Group();
      arm.position.set(x, y, 0);
      arm.rotation.z = -lean;
      const ball = new THREE.Mesh(make(), stuff);
      arm.add(ball);
      group.add(arm);
      m.rod([x, y + r * 0.9, 0], [x, 7.6, 0], 0.006, STEEL);
      if (ring) for (const [a, b, shade, dull] of [[1.18, 1.42, '#b89f70', 0.85], [1.45, 1.9, '#dcc692', 0.95], [1.97, 2.2, '#c4ab78', 0.7]] as const) arm.add(new THREE.Mesh(new THREE.RingGeometry(r * a, r * b, 90).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: shade, side: THREE.DoubleSide, transparent: true, opacity: dull, roughness: 0.9 })));
      return ball;
    });
    let turn = 0;
    return (on, _, __, step) => {
      turn += step * (0.08 + on * 1.1);
      balls.forEach((b, i) => (b.rotation.y = turn * WORLDS[i]!.turns));
    };
  },
};
export const MOON: Piece[] = [landing, planets];
