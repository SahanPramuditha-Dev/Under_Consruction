import * as THREE from 'three';
import { LOADS, type Load } from '../../range';
import type { Parts, StuffName } from './model';

/** What the Nightjar carries to the target range, with the shapes from Sahan's page. Over the city it flies without them. */

type P3 = readonly [number, number, number];
interface Tools {
  holder(at: P3, into?: THREE.Object3D): THREE.Group;
  node(draw: (p: Parts) => void, into: THREE.Object3D): unknown;
}
const WHITE = { c: 0xe8ecef, r: 0.45, m: 0.2 };
const NOSE = { c: 0xc8321e, r: 0.45, m: 0.1 };

function round(p: Parts, body: StuffName | { c: number; r: number; m: number }, nose: typeof WHITE | StuffName, r: number, long: number) {
  p.tube(r, r, long, body, [0, 0, 0], 10).tube(0.01, r, 0.3, nose, [long / 2 + 0.15, 0, 0], 10).tube(r * 1.03, r * 1.03, 0.08, 'trim', [0.4, 0, 0], 10);
  p.box(0.22, 0.34, 0.015, 'metal', [-long / 2 + 0.12, 0, 0], [Math.PI / 4, 0, 0]).box(0.22, 0.34, 0.015, 'metal', [-long / 2 + 0.12, 0, 0], [-Math.PI / 4, 0, 0]);
}

export function buildArms({ holder, node }: Tools) {
  const all = holder([0, 0, 0]);
  // The gun under the chin: a ring, a yoke that tilts, and six barrels that spin
  const turret = holder([3.5, -1.02, 0], all);
  const cradle = holder([0, -0.2, 0], turret);
  const spinner = holder([0.42, 0, 0], cradle);
  node((p) => {
    p.add(new THREE.CylinderGeometry(0.3, 0.3, 0.14, 12), 'metal', [0, 0.08, 0]);
    for (const z of [-0.22, 0.22]) p.box(0.24, 0.34, 0.06, 'dark', [0, -0.1, z]);
  }, turret);
  node((p) => {
    p.box(0.62, 0.24, 0.32, 'dark', [0.02, 0, 0]).add(new THREE.CylinderGeometry(0.17, 0.17, 0.34, 12), 'dark', [-0.18, -0.2, 0], [Math.PI / 2, 0, 0]);
    p.box(0.12, 0.2, 0.1, 'brass', [-0.02, -0.12, 0.1]).tube(0.045, 0.045, 0.5, 'lens', [0.14, 0.15, 0], 8).tube(0.13, 0.13, 0.16, 'metal', [0.38, 0, 0]);
  }, cradle);
  node((p) => {
    for (let i = 0; i < 6; i++) {
      const [y, z] = [Math.cos((i * Math.PI) / 3) * 0.085, Math.sin((i * Math.PI) / 3) * 0.085];
      p.tube(0.028, 0.028, 1.3, 'metal', [0.65, y, z], 8, 0.5).tube(0.036, 0.036, 0.09, 'dark', [1.33, y, z], 8, 0.5);
    }
    for (const x of [0.12, 0.7, 1.2]) p.tube(0.128, 0.128, 0.05, 'metal', [x, 0, 0]);
  }, spinner);

  // Rocket pods at the tips, and two missiles under each wing
  node((p) => {
    for (const s of [-1, 1]) {
      for (const d of [1.75, 2.15]) p.box(0.5, 0.22, 0.07, 'dark', [-0.55, -0.28, s * d]);
      p.box(0.45, 0.2, 0.07, 'dark', [-0.7, -0.26, s * 2.65]).tube(0.2, 0.2, 1.15, 'dark', [-0.6, -0.52, s * 2.65]).tube(0.205, 0.205, 0.1, 'trim', [-0.15, -0.52, s * 2.65]);
      for (let i = 0; i < 7; i++) p.tube(0.045, 0.045, 0.04, 'rubber', [-0.01, -0.52 + Math.cos((i * Math.PI) / 3) * (i < 6 ? 0.12 : 0), s * 2.65 + Math.sin((i * Math.PI) / 3) * (i < 6 ? 0.12 : 0)], 8);
      // The frame inside the side doors
      p.box(1.9, 0.05, 0.1, 'metal', [0.1, -0.3, s * 1.0]);
      for (const x of [-0.8, -0.2, 0.4, 1]) p.box(0.04, 0.46, 0.04, 'metal', [x, -0.48, s * 1.02]);
    }
  }, all);
  const missiles = [-1.75, 1.75, -2.15, 2.15].map((z) => {
    const g = holder([-0.4, -0.48, z], all);
    node((p) => round(p, WHITE, NOSE, 0.09, 1.35), g);
    return g;
  });
  // Four slots behind the doors. All loads are there, and only the chosen one is seen.
  const bay = [[-1, 0.12], [1, 0.12], [-1, -0.14], [1, -0.14]].map(([s, y]) => {
    const g = holder([0.1, -0.48 + y!, s! * 1.08], all);
    const kinds = LOADS.map((load) => {
      const one = holder([0, 0, 0], g);
      node((p) => round(p, { c: load.colour, r: 0.5, m: 0.35 }, { c: load.id === 'pulse' ? 0x9fdcff : 0x15181c, r: 0.4, m: 0.3 }, 0.085, 1.5), one);
      return one;
    });
    return { g, side: s!, kinds };
  });
  return {
    all, turret, cradle, spinner, missiles, bay,
    load(which: Load) {
      bay.forEach(({ kinds }) => kinds.forEach((k, i) => (k.visible = LOADS[i] === which)));
    },
  };
}
export type Arms = ReturnType<typeof buildArms>;
