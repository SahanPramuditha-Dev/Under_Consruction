import * as THREE from 'three';
import { Massing } from '../massing';
import { plates } from '../plates';
import type { Finish } from '../surfaces';
import { push, soft } from './smooth';

/*
 * Behind one of the racks in the lair is a lift to the hangar. The rack rolls aside along the wall, and the doors open.
 * Everything stands at one angle of the round room, with z towards the middle.
 */

const { clamp, degToRad } = THREE.MathUtils;
/** When the rack begins to roll, when it stands still, and when the doors behind it are open, in seconds. Its sound uses the same times. */
export const RACK = [0.55, 3.75, 5.2] as const;
const [ROLL, REST, WIDE] = RACK;
/** How far the rack has rolled, from 0 to 1. */
const gone = (open: number) => soft(open * WIDE, ROLL, REST);
const ANGLE = -146;
const AWAY = 12.4;
const DOOR = { wide: 1.02, high: 2.04, r: 6.12 };

const IRON = '#343a48';
const PALE = '#5d6679';
const INK = '#171a24';
const RUBBER = '#1d1f29';
const RED = '#b03328';
const WHITE = '#c9ced8';
const YELLOW = '#d8a73a';

/** Which part of the rock is left out for the door. */
export const inLiftDoor = (angle: number, y: number) => y < 2.3 && Math.abs(angle - ANGLE) < 5.4;
/** The angle of the rack: `open` from 0 to 1. Its bolts let go first, which gives it a small nudge back. The doors only start when it is out of the way. */
export const rackAt = (open: number) => ANGLE + AWAY * gone(open) - 0.4 * push(open * WIDE - 0.12, 0.2) * (1 - gone(open));

export function addLift({ scene, finish, paint, glow, tone }: { scene: THREE.Scene; finish: Finish; paint: THREE.Material; glow: THREE.Texture; tone(into: THREE.Color): THREE.Color }) {
  const at = (r: number) => {
    const g = new THREE.Group();
    g.position.set(Math.sin(degToRad(ANGLE)) * r, 0, -Math.cos(degToRad(ANGLE)) * r);
    g.rotation.y = -degToRad(ANGLE);
    return g;
  };
  const made = (into: THREE.Object3D, draw: (m: Massing) => void) => {
    const m = new Massing(finish);
    draw(m);
    into.add(m.build(paint, paint));
  };

  /* The rack, turning round the middle of the room */
  const rail = new THREE.Group();
  const rack = at(5.75);
  rail.add(rack);
  made(rack, (p) => {
    p.box(0.92, 2.1, 0.62, 0, 0.03, 0, INK).box(0.98, 0.07, 0.68, 0, 2.13, 0, IRON);
    for (let i = 0; i < 8; i++) p.box(0.8, 0.19, 0.04, 0, 0.16 + i * 0.235, 0.31, i % 3 ? IRON : PALE).box(0.02, 0.11, 0.05, -0.36, 0.2 + i * 0.235, 0.33, WHITE);
    for (const x of [-0.36, 0.36]) for (const z of [-0.2, 0.2]) p.mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 12).rotateZ(Math.PI / 2), x, 0.04, z, RUBBER);
    for (const [k, c] of [RUBBER, RED].entries()) p.tube([[0.44, 1.9 - k * 0.3, 0.12], [0.55, 1.3 - k * 0.2, 0.14], [0.52, 0.5, 0.12], [0.44, 0.14, 0.1]], 0.016, c, 16);
  });
  scene.add(rail);

  /* The frame, the two leaves and the cabin */
  const door = at(DOOR.r);
  const { wide, high } = DOOR;
  made(door, (p) => {
    for (const s of [-1, 1]) {
      p.box(0.62, high + 0.62, 0.16, s * (wide / 2 + 0.31), 0, -0.02, INK).box(0.1, high + 0.06, 0.26, s * (wide / 2 + 0.05), 0, 0.02, PALE);
      for (let k = 0; k < 6; k++) p.mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 6).rotateX(Math.PI / 2), s * (wide / 2 + 0.52), 0.25 + k * 0.42, 0.07, PALE);
    }
    p.box(wide + 0.02, 0.62, 0.16, 0, high, -0.02, INK).box(wide + 0.2, 0.1, 0.26, 0, high, 0.02, PALE);
    // The little panel with its button, beside the door
    p.box(0.12, 0.26, 0.04, wide / 2 + 0.22, 1.06, 0.09, PALE).cylinder(0.02, 0.02, 0.02, wide / 2 + 0.22, 1.1, 0.11, INK, 10);
    for (let k = 0; k < 9; k++) p.box(0.09, 0.012, 0.16, -0.4 + k * 0.1, 0.0, 0.2, k % 2 ? INK : YELLOW);
    // The rail the rack rolls on
    p.box(0.03, 0.012, 0.03, 0, 0, 0, INK);
  });
  scene.add(door);
  const leaves = [-1, 1].map((side) => {
    const leaf = new THREE.Group();
    made(leaf, (p) => {
      p.box(wide / 2, high, 0.05, (side * wide) / 4, 0, -0.06, IRON);
      for (let k = 0; k < 3; k++) p.box(wide / 2 - 0.12, high / 3 - 0.12, 0.015, (side * wide) / 4, 0.06 + (k * high) / 3, -0.03, PALE);
      p.box(0.012, high, 0.055, side * 0.008, 0, -0.057, YELLOW);
    });
    door.add(leaf);
    return { leaf, side };
  });
  const lining = plates();
  lining.repeat.set(2, 1.4);
  const walls = new THREE.MeshBasicMaterial({ map: lining, side: THREE.BackSide });
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(wide + 0.36, high + 0.12, 1.3).translate(0, high / 2, -0.76), walls);
  const strip = new THREE.MeshBasicMaterial();
  const lampBox = new THREE.BoxGeometry(0.05, high - 0.3, 0.05);
  const strips = [-1, 1].map((s) => {
    const m = new THREE.Mesh(lampBox, strip);
    m.position.set(s * (wide / 2 + 0.1), high / 2, -1.3);
    return m;
  });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.position.set(0, 0.03, 0.9);
  // Light that comes out along the edges of the rack before anybody knows why
  const leak = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3), new THREE.MeshBasicMaterial({ map: glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  leak.position.set(0, 1.15, 0.1);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.04), new THREE.MeshBasicMaterial());
  lamp.position.set(0, high + 0.22, 0.08);
  door.add(cabin, ...strips, halo, leak, lamp);

  const me = {
    open: 0,
    to: 0,
    granted: false,
    show(s: number, light: number) {
      rail.rotation.y = -degToRad(rackAt(me.open) - ANGLE);
      const apart = soft(me.open * WIDE, REST + 0.1, WIDE);
      leaves.forEach(({ leaf, side }) => (leaf.position.x = (side * wide * 0.97 * apart) / 2));
      const hum = 0.6 + 0.4 * Math.sin(s * 1.9);
      walls.color.setRGB(1, 0.93, 0.8).multiplyScalar(0.15 + 0.75 * apart);
      strip.color.setRGB(1, 0.86, 0.62).multiplyScalar(0.4 + 1.2 * apart);
      halo.material.color.setRGB(1, 0.8, 0.5).multiplyScalar(0.75 * apart);
      tone(leak.material.color).multiplyScalar(clamp(light, 0, 1) * (0.35 + 0.25 * hum) * (1 - gone(me.open)));
      (me.granted ? lamp.material.color.set(0x54f09a) : lamp.material.color.set(0xff3b2e)).multiplyScalar(0.3 + light);
    },
    dispose: () => lining.dispose(),
  };
  return me;
}
