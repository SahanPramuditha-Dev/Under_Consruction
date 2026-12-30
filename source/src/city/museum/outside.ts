import * as THREE from 'three';
import type { Sign } from '../home';
import type { Massing } from '../massing';
import type { Finish } from '../surfaces';

/** The Museum from the street: pale stone, six columns, tall glass, and a glass roof that lights the hall inside. */
const STONE = '#eee3cc';
const PALE = '#f8f1e2';
const DEEP = '#cbbb9c';
const STEEL = '#3b4147';
const BRASS = '#b48a48';
const PAVING = '#d6ccb8';
const LEAF = '#5f8a4a';
const RED = '#a8473a';
const BLUE = '#2f5f7a';
const FOSSIL = '#b79a72';

export const museumOutsideFinish: Finish = {
  bevel: 0.03,
  plain: 0.08,
  colours: { [STONE]: 'stone', [PALE]: 'plaster', [DEEP]: 'stone', [PAVING]: 'stone', [STEEL]: 'metal', [BRASS]: 'metal', [LEAF]: 'leaf', [RED]: 'fabric', [BLUE]: 'fabric', [FOSSIL]: 'stone' },
};

const FRONT = 2.9;
export const museumSigns: Sign[] = [
  { text: 'MUSEUM', at: [0, 6.02, FRONT + 1.3], size: [4.4, 0.66], colour: '#5b4a30' },
  { text: 'T. REX', at: [-5.06, 3.9, FRONT + 0.36], size: [0.98, 0.34], colour: '#fff3dc' },
  { text: 'FLIGHT', at: [5.06, 3.9, FRONT + 0.36], size: [0.98, 0.34], colour: '#fff3dc' },
];

export function museumOutside(m: Massing) {
  // Paving, a low base and steps the width of the columns
  m.box(12.8, 0.12, 12.4, 0, 0, 0, PAVING).box(12.2, 0.7, 8.6, 0, 0.1, -1.2, DEEP);
  for (let i = 0; i < 4; i++) m.box(8.4, 0.18 * (4 - i) + 0.08, 0.4, 0, 0.1, FRONT + 0.4 + i * 0.36, i % 2 ? STONE : PALE);
  for (const s of [-1, 1]) m.box(0.5, 0.95, 1.9, s * 4.45, 0.1, FRONT + 0.95, STONE).box(0.62, 0.1, 2, s * 4.45, 1.05, FRONT + 0.95, PALE);

  // The walls, with a line of stone round them
  m.box(11.6, 4.9, 7.6, 0, 0.8, -1.4, STONE).box(11.84, 0.22, 7.84, 0, 0.8, -1.4, DEEP).box(11.8, 0.14, 7.8, 0, 3.1, -1.4, PALE);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const z = -4.3 + i * 1.9;
    m.box(0.12, 2, 0.95, s * 5.82, 1.05, z, PALE).box(0.2, 0.1, 1.15, s * 5.86, 0.98, z, DEEP);
    m.box(0.1, 1.2, 0.95, s * 5.82, 3.75, z, PALE);
  }
  m.window(9, 0.9, 0, 3.95, 2.42);

  // Tall glass between steel posts, behind the columns
  m.box(7.7, 4.1, 0.1, 0, 0.85, 2.42, STEEL);
  for (let i = 0; i < 6; i++) m.window(1.12, 2.9, -3.1 + i * 1.24, 0.95, 2.5);
  for (const s of [-1, 1]) m.rod([s * 0.09, 1.7, 2.62], [s * 0.09, 2.5, 2.62], 0.025, BRASS);

  // Six columns with a foot and a head
  for (let i = 0; i < 6; i++) {
    const x = -3.85 + i * 1.54;
    m.box(0.72, 0.16, 0.72, x, 0.8, FRONT + 0.32, PALE);
    m.turned([[0.34, 0], [0.34, 0.08], [0.27, 0.16], [0.275, 1.6], [0.235, 4.05], [0.3, 4.14], [0.35, 4.3]], x, 0.96, FRONT + 0.32, PALE, 20);
    m.box(0.76, 0.16, 0.76, x, 5.24, FRONT + 0.32, PALE);
  }

  // The beam over them, with small teeth under its edge
  m.box(12, 1, 8.9, 0, 5.4, -0.9, PALE).box(9, 0.96, 0.5, 0, 5.42, FRONT + 0.98, PALE).box(12.4, 0.2, 9.3, 0, 6.4, -0.9, STONE).box(9.4, 0.2, 0.9, 0, 6.4, FRONT + 1.0, STONE);
  for (let i = 0; i < 30; i++) m.box(0.15, 0.13, 0.14, -4.35 + i * 0.3, 6.27, FRONT + 1.28, STONE);
  m.box(11.6, 0.34, 0.2, 0, 6.6, FRONT + 0.42, PALE).box(11.6, 0.34, 0.2, 0, 6.6, -5.2, PALE);
  for (const s of [-1, 1]) m.box(0.2, 0.34, 8.4, s * 5.75, 6.6, -0.9, PALE);

  // The glass roof over the opening
  m.box(6.2, 0.4, 5.6, 0, 6.6, -1, STEEL);
  const [w, d, up] = [2.9, 2.6, 1.35];
  const roof = new THREE.BufferGeometry();
  const [a, b, c, e, r, t] = [[-w, 0, d], [w, 0, d], [w, 0, -d], [-w, 0, -d], [-w + 1.3, up, 0], [w - 1.3, up, 0]] as [number, number, number][];
  roof.setAttribute('position', new THREE.Float32BufferAttribute([a, b, t, a, t, r, c, e, r, c, r, t, b, c, t, e, a, r].flat() as number[], 3));
  roof.computeVertexNormals();
  m.mesh(roof, 0, 7, -1, 0.9, true);
  const at = (p: readonly number[]) => [p[0]!, p[1]! + 7.01, p[2]! - 1] as [number, number, number];
  for (const [p, q] of [[a!, r!], [e!, r!], [b!, t!], [c!, t!], [r!, t!]] as const) m.rod(at(p), at(q), 0.05, STEEL);
  for (let i = 1; i < 6; i++) {
    const x = -w + (i * w * 2) / 6;
    const top = Math.max(-w + 1.3, Math.min(w - 1.3, x));
    const high = Math.min(1, (w - Math.abs(x)) / 1.3) * up;
    for (const s of [-1, 1]) m.rod(at([x, 0, s * d]), at([x === top ? x : x, high, x === top ? 0 : s * d * (1 - high / up)]), 0.03, STEEL);
  }

  // Two long banners
  for (const [s, shade] of [[-1, RED], [1, BLUE]] as const) {
    m.rod([s * 4.5, 5.0, FRONT + 0.3], [s * 5.62, 5.0, FRONT + 0.3], 0.03, BRASS);
    m.hanging(1.05, 3.4, s * 5.06, 5, FRONT + 0.3, shade, 2, 0.02);
  }

  // An ammonite of stone in the garden, clipped hedges, benches and lamps
  const coil: [number, number, number][] = [];
  for (let i = 0; i <= 60; i++) {
    const turn = (i / 60) * Math.PI * 5;
    const out = 0.07 * Math.exp(turn * 0.155);
    coil.push([-5.2 + Math.cos(turn) * out, 1.12 + Math.sin(turn) * out, 5.1]);
  }
  for (let i = 0; i < 60; i++) {
    const thick = (n: number) => 0.035 * Math.exp((n / 60) * Math.PI * 5 * 0.155);
    m.rod(coil[i]!, coil[i + 1]!, thick(i), FOSSIL, thick(i + 1), 10);
  }
  m.box(0.9, 0.36, 0.6, -5.2, 0.1, 5.1, STEEL);
  for (const s of [-1, 1]) {
    m.box(0.6, 0.55, 5.6, s * 6.05, 0.1, -2, LEAF);
    m.bush(0.5, s * 5.5, 0.55, 3.9, LEAF, 70, undefined, 1, 1);
    m.rod([s * 3.4, 0.1, 5.7], [s * 3.4, 2.2, 5.7], 0.04, STEEL).ball(0.17, s * 3.4, 2.32, 5.7, '#fff2d0');
  }
  m.of('wood').box(1.6, 0.08, 0.45, 5.1, 0.5, 5.3, '#a9794a').of();
  for (const x of [4.5, 5.7]) m.box(0.08, 0.4, 0.4, x, 0.1, 5.3, STEEL);
}
