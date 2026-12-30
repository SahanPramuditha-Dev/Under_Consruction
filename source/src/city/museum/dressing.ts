import * as THREE from 'three';
import type { Massing } from '../massing';
import type { FloorId, Spot3 } from './hall';
import { BLACK, BRASS, OAK, STEEL, STONE, TEAK } from './kit';

/** What makes a room a museum: benches, plants, ropes, banners and glass cases full of small things. y = 0 is the floor. */
type Build = (m: Massing, glow: Massing, pane: Massing) => void;

export const bench = (m: Massing, x: number, z: number, turn: number, shade = '#7d8f80', long = 2.2) =>
  m.at(x, 0, z, turn, (s) => s.of('fabric').soft(long, 0.16, 0.6, 0, 0.34, 0, shade).of('wood').box(long - 0.06, 0.07, 0.56, 0, 0.27, 0, OAK).of('metal').box(0.05, 0.27, 0.5, -long / 2 + 0.25, 0, 0, STEEL).box(0.05, 0.27, 0.5, long / 2 - 0.25, 0, 0, STEEL).of());

const LEAF = ['#4f7a45', '#5f8a4a', '#43683f'];
export const plant = (m: Massing, x: number, z: number, kind = 0, size = 1) =>
  m.at(x, 0, z, kind * 47, (s) => s.scaled(size, (t) => {
    t.of('gloss').turned([[0.2, 0], [0.27, 0.06], [0.33, 0.5], [0.3, 0.52], [0.27, 0.46], [0, 0.45]], 0, 0, 0, ['#e6dfd0', '#5a6a6e', '#a8583c'][kind % 3]!).of();
    if (kind % 3 === 0) t.of('leaf').fronds(11, 1.15, 0.17, 0, 0.5, 0, LEAF[0]!, 1.1).fronds(7, 0.8, 0.14, 0, 0.72, 0, LEAF[1]!, 1.4).of();
    else if (kind % 3 === 1) t.tube([[0, 0.45, 0], [0.04, 0.95, 0.02], [0, 1.35, 0]], 0.03, '#6f543c', 8).bush(0.44, 0, 1.55, 0, LEAF[2]!, 70);
    else for (let i = 0; i < 9; i++) { const a = i * 2.4; t.of('leaf').rod([Math.cos(a) * 0.07, 0.45, Math.sin(a) * 0.07], [Math.cos(a) * (0.16 + (i % 3) * 0.09), 1.1 + (i % 4) * 0.14, Math.sin(a) * (0.16 + (i % 3) * 0.09)], 0.045, LEAF[i % 3]!, 0.006, 6).of(); }
  }));

/** Brass posts with a rope from one to the next. */
export function ropes(m: Massing, points: [x: number, z: number][], shade = '#7c2f38') {
  points.forEach(([x, z], i) => {
    m.cylinder(0.14, 0.16, 0.03, x, 0, z, BRASS, 18).rod([x, 0, z], [x, 0.9, z], 0.018, BRASS).ball(0.035, x, 0.92, z, BRASS);
    const next = points[i + 1];
    if (next) m.of('fabric').tube([[x, 0.86, z], [(x + next[0]) / 2, 0.64, (z + next[1]) / 2], [next[0], 0.86, next[1]]], 0.018, shade, 14).of();
  });
}

/** Small things for the cases. Each stands on y = 0 and is about 20 cm wide. */
type Small = (m: Massing) => void;
const coin = (shade: string): Small => (m) => m.of('metal').mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 26).rotateX(Math.PI / 2 - 0.35), 0, 0.065, 0, shade).of().box(0.06, 0.03, 0.05, 0, 0, 0, BLACK);
const pot = (shade: string, slim = 1): Small => (m) => m.turned([[0.03, 0], [0.075 * slim, 0.05], [0.09 * slim, 0.11], [0.045, 0.18], [0.055, 0.21]], 0, 0, 0, shade, 20);
const stone = (shade: string): Small => (m) => m.of('stone').mesh(new THREE.IcosahedronGeometry(0.085, 1).scale(1.25, 0.8, 0.95), 0, 0.065, 0, shade).of();
const shell: Small = (m) => m.mesh(new THREE.TorusGeometry(0.05, 0.032, 10, 22), 0, 0.085, 0, '#c9a06c').ball(0.034, 0, 0.085, 0.012, '#a97f50').box(0.05, 0.02, 0.05, 0, 0, 0, BLACK);
const tooth: Small = (m) => m.of('gloss').mesh(new THREE.ConeGeometry(0.035, 0.2, 14).rotateZ(0.16), 0, 0.12, 0, '#d8c39a').of().box(0.08, 0.03, 0.06, 0, 0, 0, BLACK);
const egg: Small = (m) => m.of('stone').mesh(new THREE.SphereGeometry(0.075, 18, 14).scale(1.4, 0.95, 1), 0, 0.075, 0, '#a58d6d').of();
const watch: Small = (m) => m.of('metal').mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 28).rotateX(1.2), 0, 0.09, 0, BRASS).of().mesh(new THREE.CylinderGeometry(0.063, 0.063, 0.032, 28).rotateX(1.2), 0, 0.0905, 0.001, '#f5efe0').tube([[0, 0.16, -0.02], [0.08, 0.05, 0.06], [0.14, 0.012, 0.1]], 0.007, BRASS, 10);
const lock: Small = (m) => m.of('metal').soft(0.13, 0.12, 0.05, 0, 0, 0, '#7d6a48').tube([[-0.04, 0.11, 0], [-0.04, 0.18, 0], [0, 0.21, 0], [0.04, 0.18, 0], [0.04, 0.11, 0]], 0.011, STEEL, 16).of().cylinder(0.012, 0.012, 0.004, 0, 0.055, 0.026, BLACK, 10);
const glassHour: Small = (m) => m.of('wood').cylinder(0.06, 0.06, 0.018, 0, 0, 0, TEAK).cylinder(0.06, 0.06, 0.018, 0, 0.2, 0, TEAK).of('gloss').turned([[0.045, 0.018], [0.047, 0.06], [0.008, 0.11], [0.047, 0.16], [0.045, 0.2]], 0, 0, 0, '#e8dcb8').of().rod([0.052, 0.01, 0], [0.052, 0.21, 0], 0.005, TEAK).rod([-0.052, 0.01, 0], [-0.052, 0.21, 0], 0.005, TEAK);
const valve: Small = (m) => m.of('gloss').turned([[0.034, 0.05], [0.042, 0.09], [0.036, 0.17], [0, 0.2]], 0, 0, 0, '#c9d3d4').of().cylinder(0.034, 0.036, 0.05, 0, 0, 0, BLACK, 18).box(0.03, 0.08, 0.03, 0, 0.07, 0, STEEL);
const tape: Small = (m) => m.of('gloss').tilted(0.2, 0.125, 0.018, 0, 0.07, 0, -0.3, '#3b3f44').of().tilted(0.15, 0.055, 0.02, 0, 0.082, 0, -0.3, '#d8a13e');
const phone: Small = (m) => m.of('gloss').tilted(0.075, 0.2, 0.035, 0, 0.1, 0, -0.18, '#3a4654').of().tilted(0.05, 0.05, 0.037, 0, 0.145, -0.008, -0.18, '#a8b88a').rod([0.026, 0.19, -0.02], [0.028, 0.25, -0.03], 0.007, BLACK);
const plane: Small = (m) => m.rod([0, 0, 0], [0, 0.1, 0], 0.005, STEEL).of('gloss').rod([-0.13, 0.11, 0], [0.12, 0.12, 0], 0.012, '#c9402f', 0.018).box(0.05, 0.006, 0.3, 0.03, 0.125, 0, '#e9e4d8').box(0.03, 0.005, 0.1, -0.115, 0.115, 0, '#e9e4d8').box(0.035, 0.05, 0.006, -0.115, 0.115, 0, '#c9402f').of();
const badge = (a: string, b: string): Small => (m) => m.of('fabric').mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.01, 30).rotateX(1.25), 0, 0.085, 0, a).mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.012, 30).rotateX(1.25), 0, 0.086, 0, b).of().ball(0.022, 0.02, 0.105, 0.012, '#f3ead6');
const beads = (shade: string): Small => (m) => { for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; m.of('gloss').ball(0.012, Math.cos(a) * 0.08, 0.012, Math.sin(a) * 0.055, i % 3 ? shade : BRASS); } m.of(); };
const lampOil: Small = (m) => m.of('metal').turned([[0.05, 0], [0.012, 0.03], [0.012, 0.12], [0.07, 0.135], [0.075, 0.15], [0.02, 0.155], [0.014, 0.22], [0.022, 0.24], [0, 0.26]], 0, 0, 0, BRASS, 20).of();
const elephant: Small = (m) => {
  m.of('wood').mesh(new THREE.SphereGeometry(0.075, 18, 14).scale(1.25, 0.95, 0.8), -0.01, 0.125, 0, '#3a2a20').ball(0.048, 0.09, 0.15, 0, '#3a2a20').tube([[0.125, 0.145, 0], [0.155, 0.09, 0], [0.15, 0.04, 0], [0.17, 0.025, 0]], 0.014, '#3a2a20', 12);
  for (const x of [-0.055, 0.045]) for (const z of [-0.035, 0.035]) m.rod([x, 0, z], [x, 0.1, z], 0.02, '#3a2a20');
  for (const z of [-1, 1]) m.mesh(new THREE.SphereGeometry(0.04, 12, 10).scale(0.8, 1.1, 0.25), 0.075, 0.15, z * 0.05, '#4a3628').rod([0.12, 0.13, z * 0.02], [0.17, 0.115, z * 0.03], 0.006, '#efe6d0', 0.002);
  m.of();
};

const THINGS: Record<FloorId, Small[]> = {
  b2: [shell, tooth, stone('#6f5a48'), egg, shell, stone('#8b8f7a'), tooth],
  b1: [watch, lock, glassHour, coin('#b08d4e'), pot('#9a5a3c'), lock, watch],
  g: [valve, tape, phone, valve, tape, watch, phone],
  l1: [plane, badge('#2f4a78', '#101a30'), stone('#55504c'), badge('#b8443a', '#1c2c4a'), plane, coin('#c8ccd0'), stone('#7c7a74')],
  l2: [pot('#c56a3a'), pot('#28465e', 0.8), coin('#c9a24a'), pot('#e8e0cf'), beads('#2f7f86'), pot('#7a3a2c', 1.1), coin('#a8743a')],
  l3: [elephant, lampOil, beads('#2f5fae'), coin('#a8743a'), pot('#a8583c'), beads('#9a2f3c'), elephant],
};
/** A glass case on a cupboard, with five to seven small things and their cards. */
export function vitrine(m: Massing, glow: Massing, pane: Massing, id: FloorId, x: number, z: number, turn: number, from = 0, long = 1.9) {
  const legs = id === 'l1' || id === 'g' ? STEEL : TEAK;
  const inside = (t: Massing, build: (s: Massing) => void) => t.at(x, 0, z, turn, build);
  inside(m, (s) => {
    s.of('wood').box(long, 0.78, 0.6, 0, 0.08, 0, legs === TEAK ? TEAK : STONE).of().box(long - 0.1, 0.08, 0.5, 0, 0, 0, BLACK).box(long + 0.04, 0.04, 0.64, 0, 0.86, 0, legs).box(long - 0.06, 0.012, 0.54, 0, 0.9, 0, '#efe8da').box(long + 0.02, 0.03, 0.62, 0, 1.37, 0, legs);
    for (const a of [-1, 1]) for (const b of [-1, 1]) s.box(0.022, 0.47, 0.022, a * (long / 2 - 0.012), 0.9, b * 0.297, legs);
    const n = Math.floor((long - 0.2) / 0.28);
    for (let i = 0; i < n; i++) {
      const px = -long / 2 + 0.24 + (i * (long - 0.48)) / (n - 1);
      s.at(px, 0.912 + (i % 2) * 0.05, -0.05, (i * 31) % 50 - 25, (t) => t.scaled(1.15, THINGS[id][(i + from) % THINGS[id].length]!));
      if (i % 2) s.box(0.22, 0.05, 0.22, px, 0.912, -0.05, legs);
      s.tilted(0.09, 0.05, 0.006, px, 0.935, 0.2, -0.6, '#fbf9f4');
    }
  });
  inside(glow, (s) => s.box(long - 0.16, 0.012, 0.03, 0, 1.355, 0.22, '#fff1d2'));
  inside(pane, (s) => s.box(long, 0.46, 0.01, 0, 0.9, 0.3, '#ffffff').box(long, 0.46, 0.01, 0, 0.9, -0.3, '#ffffff').box(0.01, 0.46, 0.6, long / 2, 0.9, 0, '#ffffff').box(0.01, 0.46, 0.6, -long / 2, 0.9, 0, '#ffffff'));
}

/** A long banner on the face of a post, looking at the opening. */
const banner = (m: Massing, x: number, y: number, z: number, turn: number, shade: string, edge: string) =>
  m.at(x, y, z, turn, (s) => s.of('fabric').box(0.62, 1.9, 0.012, 0, -1.9, 0.05, shade).box(0.62, 0.05, 0.014, 0, -1.84, 0.052, edge).box(0.62, 0.05, 0.014, 0, -0.12, 0.052, edge).of('metal').rod([-0.38, 0, 0.05], [0.38, 0, 0.05], 0.014, BRASS).of());

const HUE: Record<FloorId, [string, string]> = {
  b2: ['#7c3f22', '#e0b274'], b1: ['#24404f', '#d9b765'], g: ['#c4553d', '#f3e6c8'], l1: ['#20355c', '#cfd9e6'], l2: ['#7c2f38', '#d9b765'], l3: ['#c07a2a', '#7c2f26'],
};

/** Everything loose on one floor. */
export const dress = (id: FloorId, h: number, posts: Spot3[]): Build => (m, glow, pane) => {
  const [shade, edge] = HUE[id];
  const top = h - 0.4 - Math.max(1.05, h * 0.21) - 0.24;
  for (const [x, turn, z] of posts) banner(m, x, Math.min(top, 3.6), z, turn, shade, edge);
  const seat = { b2: '#8a5a3a', b1: '#6f3b2c', g: '#7d8f80', l1: '#3f5a86', l2: '#8a2f38', l3: '#b9863c' }[id];
  // Along the walk round the railing
  for (const s of id === 'b2' ? [] : [-1, 1]) if (!(id === 'g' && s > 0)) bench(m, s * 4.6, s < 0 ? -10.5 : 10.55, 0, seat);
  if (id !== 'b2') for (const [i, [x, z]] of ([[-8.5, -13.2], [8.3, -13.2], [-8.3, 15], [8.3, 15]] as const).entries()) if (!(id === 'b1' && z > 0) && !((id === 'l1' || id === 'l3') && z > 0 && x < 0)) plant(m, x, z, i + id.length + (id === 'l1' ? 1 : 0), 1.05);
  else for (const [x, z] of [[-13.4, -10.6], [15.2, 10.4]] as const) m.of('leaf').fronds(13, 1.5, 0.2, x, 0.1, z, '#566a42', 1.1).of().of('stone').mesh(new THREE.IcosahedronGeometry(0.42, 1).scale(1.4, 0.5, 1.2), x, 0.1, z, '#4b433c').of();
  const cases: Record<FloorId, [x: number, z: number, turn: number, long?: number][]> = {
    b2: [[-17.2, 0.62, 0], [20.6, 0.98, 0], [19.6, -8.45, 0]],
    b1: [[-17.4, 8.4, 180, 2.5], [19.6, 1.05, 180, 2.5], [19.6, 9.7, 0, 2.5]],
    g: [[-17.2, 8.45, 180, 2.5], [-17.2, -8.4, 0], [19, -8.4, 0, 2.2]],
    l1: [[19.6, 8.4, 180, 2.5], [19.6, -8.4, 0]],
    l2: [[-10.6, -9.6, 0], [10.6, -9.6, 0]],
    l3: [[-20.4, -7.6, 180, 2.5], [18.8, -4.85, 0, 2.2]],
  };
  if (id === 'l3') bench(m, 18.6, -10.7, 90, seat, 2.6), plant(m, 23, -15.2, 2, 1.2), plant(m, 23, -6.2, 0, 1.1), bench(m, 10, 13.2, 0, seat), bench(m, 18, 13.2, 0, seat), plant(m, 14, 13.4, 1, 1.2);
  if (id === 'g') bench(m, 9.5, 13.2, 0, seat), bench(m, 19.5, 8.2, 0, seat);
  if (id === 'l1') bench(m, 6, 13.4, 0, seat), bench(m, 14, 13.4, 0, seat), plant(m, 10, 13.6, 1, 1.25), plant(m, 21, 13.6, 2, 1.2);
  // Tall screens behind the sculptures, so they stand against a calm wall and not against the light
  if (id === 'l2') for (const [x, w] of [[0, 6.4], [11.7, 8.2], [-12.4, 4.4]] as const) m.of('plaster').box(w, 5.1, 0.2, x, 0, 15.4, '#6a3a35').of('wood').box(w + 0.1, 0.09, 0.26, x, 5.1, 15.4, OAK).box(w + 0.02, 0.16, 0.24, x, 0, 15.4, '#3b2a24').of(), glow.box(w - 0.5, 0.02, 0.04, x, 5.07, 15.26, '#ffe6bd');
  // Warm painted panels behind the mask and the book
  if (id === 'l3') for (const [x, w, shade] of [[-11, 5.6, '#c9973f'], [11.3, 6.4, '#2f5d56']] as const) m.of('plaster').box(w, 4.1, 0.1, x, 0.2, -15.9, shade).of('wood').box(w + 0.12, 0.09, 0.16, x, 4.3, -15.9, OAK).box(w + 0.04, 0.09, 0.14, x, 0.12, -15.9, OAK).of();
  cases[id].forEach(([x, z, turn, long], i) => vitrine(m, glow, pane, id, x, z, turn, i * 2, long));
};
