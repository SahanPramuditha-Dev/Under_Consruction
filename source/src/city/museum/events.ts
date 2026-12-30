import * as THREE from 'three';
import { EVENTS, type Hung } from '../../museum';
import { darkens } from './kit';
import { mapOf } from './label';
import { W } from './hall';

const FILES: Record<Hung['picture'], () => Promise<{ default: string }>> = {
  'foundryx-badge': () => import('../../photos/events/foundryx-badge.webp?url'),
  sign: () => import('../../photos/events/sign.webp?url'),
};

/** The photos in their frames, each with a small label beside it. */
export async function eventPictures() {
  const group = new THREE.Group();
  const onWall = (w: number, h: number, map: THREE.Texture, y: number, z: number, x = 0.12) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), darkens(new THREE.MeshBasicMaterial({ map, toneMapped: false })));
    mesh.position.set(W - x, 20 + y, z);
    mesh.rotation.y = -Math.PI / 2;
    group.add(mesh);
  };
  await Promise.all(EVENTS.map(async ({ picture, label, z, w, h }) => {
    onWall(0.62, 0.26, mapOf(label), 0.98, z + w / 2 + 0.5, 0.1);
    const map = await new THREE.TextureLoader().loadAsync((await FILES[picture]()).default).catch(() => null);
    if (!map) return;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    onWall(w, h, map, 1.78, z);
  }));
  return group;
}
