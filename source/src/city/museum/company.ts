import * as THREE from 'three';
import { crowd } from '../crowd/line';
import { floorOf, type FloorId, type Hall } from './hall';
import { before } from './route';

const { clamp } = THREE.MathUtils;

/*
 * Real visitors who are in the Museum at the same moment. Each stands at the exhibit they are looking at, on a gold ring.
 */

/** Where to stand at the stops that are not in `PIECES`, in the picture that is seen from there. */
const OWN: Record<string, [floor: FloorId, x: number, z: number, turn: number, next: [x: number, z: number]]> = {
  lobby: ['g', 0.6, -8.4, 0, [0.8, 0]], rex: ['b2', 4.7, 5.2, -2.5, [0.65, -0.35]], flyer: ['l1', -2.2, 8, Math.PI, [0.7, 0]],
  foundryx: ['l3', 22.4, -2.5, 1.9, [0, 0.65]], champs: ['l3', 22.4, 3.2, 1.9, [0, 0.65]],
};
interface One { body: THREE.Group; stop: string; floor: FloorId; size: number; gone: boolean }

export class Company {
  readonly group = new THREE.Group();
  private all = new Map<string, One>();
  private old: One[] = [];
  private ring = new THREE.RingGeometry(0.42, 0.52, 40).rotateX(-Math.PI / 2);
  private gold = new THREE.MeshBasicMaterial({ color: 0xffc861, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false });
  private follow = () => {
    this.sort();
    this.changed();
  };

  /** `changed` is called when a visitor comes, goes or walks on. */
  constructor(private hall: Hall, private changed: () => void) {
    hall.scene.add(this.group);
    crowd.changed.add(this.follow);
    this.sort();
  }

  /** Who is at the same exhibit, or anywhere else in here. */
  at(stop: string) {
    const here = [...crowd.others.values()].filter((v) => v.at === 'museum');
    return { beside: here.filter((v) => v.what === stop).length, others: here.length };
  }

  private sort() {
    for (const [id, one] of this.all) {
      const v = crowd.others.get(id);
      if (v?.at === 'museum' && v.what === one.stop) continue;
      one.gone = true;
      this.old.push(one);
      this.all.delete(id);
    }
    for (const v of crowd.others.values()) {
      if (v.at !== 'museum' || this.all.has(v.id)) continue;
      const n = [...this.all.values()].filter((o) => o.stop === v.what).length;
      const spot = n < 3 && this.spot(v.what, n);
      if (!spot) continue;
      const [floor, x, z, turn] = spot;
      const body = this.hall.crowd.human([...v.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7));
      const ring = new THREE.Mesh(this.ring, this.gold);
      ring.position.y = 0.03;
      ring.renderOrder = 2;
      body.add(ring);
      body.position.set(x, floorOf(floor).y, z);
      body.rotation.y = turn;
      this.group.add(body);
      this.all.set(v.id, { body, stop: v.what, floor, size: 0, gone: false });
    }
  }
  private spot(stop: string, n: number): [FloorId, number, number, number] | null {
    const own = OWN[stop];
    if (own) return [own[0], own[1] + n * own[4][0], own[2] + n * own[4][1], own[3]];
    const p = this.hall.made.find((m) => m.piece.id === stop)?.piece;
    if (!p) return null;
    // In front of the exhibit on its right, because the words take the left of the picture
    const { eye, look } = before(p, 0);
    const [dx, dz] = [look[0] - eye[0], look[2] - eye[2]];
    const far = Math.hypot(dx, dz);
    const [fx, fz] = [dx / far, dz / far];
    const off = Math.max(1.9, p.view.far - p.size[2] / 2 - 0.45 + n * 0.25);
    const side = clamp(p.size[0] / 2 + 0.35, off * 0.52, off * 0.66) + n * 0.6;
    const [x, z] = [eye[0] + fx * off - fz * side, eye[2] + fz * off + fx * side];
    return [p.floor, x, z, Math.atan2(p.at[0] - x, p.at[1] - z)];
  }

  move(floors: FloorId[], camera: THREE.Vector3, s: number, step: number) {
    this.old = this.old.filter((o) => {
      if (o.size > 0.02 && step) return true;
      o.body.removeFromParent();
      return false;
    });
    for (const o of [...this.all.values(), ...this.old]) {
      o.size = step ? o.size + ((o.gone ? 0 : 1) - o.size) * (1 - Math.exp(-step * 5)) : o.gone ? 0 : 1;
      o.body.scale.setScalar(Math.max(0.001, o.size));
      o.body.children.at(-1)!.scale.setScalar(1 + 0.07 * Math.sin(s * 2));
      // Not in front of someone's eyes
      const { x, y, z } = o.body.position;
      o.body.visible = floors.includes(o.floor) && (Math.hypot(x - camera.x, z - camera.z) > 1.5 || Math.abs(camera.y - y - 1.5) > 2);
    }
  }
  stop() {
    crowd.changed.delete(this.follow);
    this.group.removeFromParent();
    this.ring.dispose();
    this.gold.dispose();
  }
}
