import type * as THREE from 'three';

/** One place under a wing, with what hangs there: a fuel tank (T), a bomb (B) or a missile (M). */
export interface Rack { o: THREE.Group; t: 'T' | 'B' | 'M'; on: boolean; p: THREE.Vector3; a: THREE.Group }
export interface Airframe {
  ac: THREE.Group;
  /** Right and left aileron, and the flaps. */
  ail: THREE.Group[];
  flp: THREE.Group[];
  /** The moving edges of the tail. */
  vt: { p: THREE.Group; s: number }[];
  prop: THREE.Group;
  BLD: THREE.Group;
  disc: THREE.Mesh<THREE.CircleGeometry, THREE.MeshBasicMaterial>;
  turP: THREE.Group;
  turT: THREE.Group;
  LG: THREE.Group;
  WST: THREE.Group;
  hp: Rack[];
  store(kind: 'T' | 'B' | 'M'): THREE.Group;
  navs: THREE.Mesh[];
  bcn: THREE.Mesh;
}
export function airframe(reflections: THREE.Texture | null, name: string): Airframe;
