import * as THREE from 'three';
import { CALL } from '../../nightjar';
import type { Hidden } from '../drone/daily';
import { buildThings, type Things } from '../drone/things';
import type { World } from '../guest';

/*
 * The drone has found something and calls the Nightjar. The visitor flies there and holds the searchlight on it, so that
 * whoever is on the way sees where to go. This is the place, the marker that leads there, and the visitor's hands.
 */

const { clamp } = THREE.MathUtils;
/** Seconds the light has to rest on it. */
const HOLD = 2.4;
/** How far the light may be off, and from how far away it counts. */
const NEAR = 2.8;
const REACH = 31;

export class Call {
  readonly at = new THREE.Vector3();
  done = false;
  private held = 0;
  private things: Things;
  private keys = new Set<string>();
  private thumb = { ahead: 0, turn: 0 };
  /** Whether the visitor has flown yet. */
  flown = false;

  constructor(private world: World, private find: Hidden, private marker: HTMLElement) {
    this.things = buildThings(world.scene, [find]);
    this.at.set(...find.spot.at);
    marker.hidden = false;
    marker.classList.remove('is-done');
  }
  get words() {
    return CALL.lit[this.find.id];
  }
  get clue() {
    return this.find.spot.where;
  }

  /** Where the flight begins: some way off, towards the middle of the island, with the nose towards it. */
  start() {
    const from = new THREE.Vector3(8, 0, 8).sub(this.at).setY(0);
    if (from.length() < 6) from.set(1, 0, 1);
    from.setLength(46).add(this.at);
    return { x: from.x, z: from.z, turn: Math.atan2(-(this.at.z - from.z), this.at.x - from.x) };
  }
  /** Above the roofs under it and ahead of it. */
  height(x: number, z: number) {
    let top = 9;
    for (const { group, height, reach } of this.world.buildings) {
      const far = Math.hypot(group.position.x - x, group.position.z - z) - Math.max(...reach) / 2;
      top = Math.max(top, (group.position.y + height + 5.5) * (1 - THREE.MathUtils.smoothstep(far, 7, 18)));
    }
    return top;
  }

  key(e: KeyboardEvent, down: boolean) {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(k)) return false;
    if (down) this.keys.add(k);
    else this.keys.delete(k);
    return true;
  }
  letGo() {
    this.keys.clear();
    this.thumb = { ahead: 0, turn: 0 };
  }
  push(to: Partial<Call['thumb']>) {
    Object.assign(this.thumb, to);
  }
  /** From -1 to 1. Left is positive. */
  get hands() {
    const on = (...k: string[]) => (k.some((x) => this.keys.has(x)) ? 1 : 0);
    const ahead = clamp(on('ArrowUp', 'w') - on('ArrowDown', 's') + this.thumb.ahead, -1, 1);
    const turn = clamp(on('ArrowLeft', 'a') - on('ArrowRight', 'd') + this.thumb.turn, -1, 1);
    if (ahead || turn) this.flown = true;
    return { ahead, turn };
  }

  /** Says true once, when the light has rested on it long enough. */
  step(seconds: number, dt: number, light: THREE.Vector3, heli: THREE.Vector3) {
    this.things.step(seconds, false);
    // A boat and a duck drift
    this.at.copy(this.things.list[0]!.at);
    if (this.done) return false;
    const off = Math.hypot(light.x - this.at.x, light.z - this.at.z);
    const lit = off < NEAR + this.at.y * 0.12 && heli.distanceTo(this.at) < REACH;
    this.held = clamp(this.held + (lit ? dt : -dt), 0, HOLD);
    this.marker.style.setProperty('--held', String(this.held / HOLD));
    if (this.held < HOLD) return false;
    this.done = true;
    this.marker.classList.add('is-done');
    return true;
  }

  /** The marker stands on it, or at the edge of the screen on the side where it is. */
  mark(camera: THREE.Camera, heli: THREE.Vector3, w: number, h: number) {
    const p = V.copy(this.at).setY(this.at.y + 1).project(camera);
    const ahead = p.z < 1 ? 1 : -1;
    let [x, y] = [p.x * ahead * (w / 2), -p.y * ahead * (h / 2)];
    const box = [w / 2 - 50, h / 2 - 60] as const;
    const away = ahead < 0 || Math.abs(x) > box[0] || Math.abs(y) > box[1];
    if (away) {
      const k = Math.min(box[0] / (Math.abs(x) || 1e-3), box[1] / (Math.abs(y) || 1e-3));
      [x, y] = [x * k, y * k];
    }
    this.marker.classList.toggle('is-away', away);
    this.marker.style.setProperty('--turn', `${Math.atan2(y, x)}rad`);
    this.marker.style.transform = `translate(${Math.round(w / 2 + x)}px, ${Math.round(h / 2 + y)}px) translate(-50%, -50%)`;
    const far = Math.hypot(heli.x - this.at.x, heli.z - this.at.z) * 8;
    const text = this.done ? '' : `${Math.round(far / 10) * 10} m`;
    if (this.marker.lastElementChild!.textContent !== text) this.marker.lastElementChild!.textContent = text;
  }

  dispose() {
    this.things.dispose();
    this.marker.hidden = true;
  }
}
const V = new THREE.Vector3();
