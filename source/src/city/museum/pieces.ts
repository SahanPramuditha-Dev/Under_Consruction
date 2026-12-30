import * as THREE from 'three';
import { Massing } from '../massing';
import type { Finish } from '../surfaces';
import { ART } from './art';
import { DEEP } from './deep';
import { ELECTRIC } from './electric';
import { FIRST } from './first';
import { GIANTS } from './giants';
import type { Kit, Move, Piece } from './kit';
import { LANKA } from './lanka';
import { MACHINES } from './machines';
import { MOON } from './moon';
import { SPACE } from './space';
import { STATUES } from './statues';
import { WIRED } from './wired';

export const PIECES: Piece[] = [...GIANTS, ...DEEP, ...FIRST, ...MACHINES, ...ELECTRIC, ...WIRED, ...MOON, ...SPACE, ...ART, ...STATUES, ...LANKA];

export interface Made { piece: Piece; group: THREE.Group; move: Move | null }

/** Gives a builder everything it needs, around a point of its own. */
export function kitFor(finish: Finish, stuff: THREE.Material, shine: THREE.Material, glass: THREE.Material, pointer: Kit['pointer'], rest: Kit['rest']) {
  const group = new THREE.Group();
  const add = (to: THREE.Object3D, m: Massing, glow: Massing, pane: Massing, small = false) => {
    const body = m.build(stuff, stuff);
    if (small) body.traverse((o) => (o.castShadow = false));
    to.add(body);
    for (const [extra, material] of [[glow, shine], [pane, glass]] as const) {
      const made = extra.build(material, material);
      made.traverse((o) => { o.castShadow = o.receiveShadow = false; if (material === glass) o.renderOrder = 2; });
      to.add(made);
    }
  };
  const [m, glow, pane] = [new Massing(finish), new Massing(), new Massing()];
  const kit: Kit = {
    m, glow, pane, group, pointer, rest,
    part(at, build) {
      const [a, b, c] = [new Massing(finish), new Massing(), new Massing()];
      build(a, b, c);
      const g = new THREE.Group();
      add(g, a, b, c, true);
      g.position.set(...at);
      group.add(g);
      return g;
    },
    lamp(at, build, options = {}) {
      const a = new Massing();
      build(a);
      const material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, ...options });
      const made = a.build(material, material);
      let mesh!: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
      made.traverse((o) => { if ((o as THREE.Mesh).isMesh && !mesh) mesh = o as typeof mesh; });
      mesh.castShadow = mesh.receiveShadow = false;
      mesh.position.set(...at);
      group.add(mesh);
      return mesh;
    },
    sheet(w, h, map, at, options = {}) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, ...options }));
      mesh.position.set(...at);
      group.add(mesh);
      return mesh;
    },
  };
  return { kit, finish() { add(group, m, glow, pane); return group; } };
}
