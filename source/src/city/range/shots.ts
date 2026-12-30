import * as THREE from 'three';
import type { Load } from '../../range';
import type { Field, Target } from './field';

/** Everything that flies towards a target. The rules are those of Sahan's page: rockets go straight, missiles turn. */

export type Sort = 'round' | 'rocket' | 'missile';
const RULE = { round: { fast: 190, harm: 1, lasts: 1.4 }, rocket: { fast: 95, harm: 4, lasts: 3 }, missile: { fast: 125, harm: 8, lasts: 6 } } as const;
interface Shot { sort: Sort; body: THREE.Object3D | null; at: THREE.Vector3; way: THREE.Vector3; fast: number; age: number; drop: number; goal: Target | null; load: Load | null; small: boolean }

const X = new THREE.Vector3(1, 0, 0);
const ROUNDS = 60;

export class Shots {
  private live: Shot[] = [];
  private streaks = new THREE.InstancedMesh(new THREE.BoxGeometry(3.4, 0.1, 0.1), new THREE.MeshBasicMaterial({ color: 0xffd98a, toneMapped: false }), ROUNDS);
  private rocket = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 8).rotateZ(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5b636c, metalness: 0.6, roughness: 0.4 }));
  private small = new THREE.Mesh(new THREE.OctahedronGeometry(0.3), new THREE.MeshBasicMaterial({ color: 0xffcc44 }));

  constructor(private field: Field, private heard: (what: 'hit' | 'ground', at: THREE.Vector3) => void) {
    this.streaks.frustumCulled = false;
    this.streaks.count = 0;
    field.scene.add(this.streaks);
  }

  /** `body` is what is seen flying. A missile from the bay falls a little before it lights. */
  send(sort: Sort, from: THREE.Vector3, way: THREE.Vector3, goal: Target | null = null, { body = null as THREE.Object3D | null, load = null as Load | null, small = false } = {}) {
    const seen = sort === 'rocket' ? this.rocket.clone() : small ? this.small.clone() : body;
    if (seen) this.field.scene.add(seen);
    this.live.push({ sort, body: seen, at: from.clone(), way: way.clone().normalize(), fast: sort === 'missile' ? (small ? 45 : 18) : RULE[sort].fast, age: 0, drop: load && !small ? 0.4 : 0, goal, load, small });
  }

  private nearest(at: THREE.Vector3) {
    let best: Target | null = null;
    for (const t of this.field.targets) if (t.standing && (!best || t.at.distanceTo(at) < best.at.distanceTo(at))) best = t;
    return best;
  }

  private harm(s: Shot, t: Target) {
    if (s.load?.id === 'pulse') return 0;
    const armour = t.kind !== 'hulk' || s.load?.id === 'lancer' ? 1 : s.sort === 'round' ? 0.1 : 0.5;
    return (s.load?.harm ?? RULE[s.sort].harm) * armour;
  }

  /** Four small ones out of one, each with a target of its own. */
  private split(s: Shot) {
    const open = this.field.targets.filter((t) => t.standing).sort((a, b) => a.at.distanceTo(s.at) - b.at.distanceTo(s.at));
    this.field.bursts.flame(s.at, 0xffd070, 5, 0.3, 12);
    const side = new THREE.Vector3().crossVectors(s.way, THREE.Object3D.DEFAULT_UP).normalize();
    for (let i = 0; i < 4; i++) this.send('missile', s.at, s.way.clone().addScaledVector(side, i % 2 ? 0.7 : -0.7).setY(s.way.y + (i < 2 ? 0.45 : 0.1)), open.length ? open[i % open.length]! : null, { load: s.load, small: true });
  }

  step(dt: number) {
    const { field } = this;
    const { bursts } = field;
    const over = new Set<Shot>();
    for (const s of [...this.live]) {
      if (s.drop > 0) {
        s.drop -= dt;
        s.at.y -= (3 + (0.4 - s.drop) * 14) * dt;
        s.at.addScaledVector(s.way, 14 * dt);
        s.body?.position.copy(s.at);
        continue;
      }
      s.age += dt;
      if (s.sort === 'missile') {
        s.fast = Math.min(s.fast + 75 * dt, s.load?.fast ?? RULE.missile.fast);
        if (s.goal && !s.goal.standing) s.goal = this.nearest(s.at);
        if (s.goal && s.age > 0.2) s.way.lerp(s.goal.at.clone().sub(s.at).normalize(), Math.min(1, dt * ((s.load?.turn ?? 4) + s.age * 3))).normalize();
        if (s.load?.id === 'hive' && !s.small && s.age > 0.55) {
          this.split(s);
          over.add(s);
          continue;
        }
      }
      // In small steps, so that a fast one cannot jump over its target
      let struck: Target | undefined;
      let floor = false;
      const steps = Math.max(1, Math.ceil((s.fast * dt) / 1.6));
      for (let i = 0; i < steps && !struck && !floor; i++) {
        s.at.addScaledVector(s.way, (s.fast * dt) / steps);
        struck = field.targets.find((t) => t.standing && t.at.distanceToSquared(s.at) < t.wide * t.wide);
        floor = s.at.y < Math.max(0, field.ground(s.at.x, s.at.z));
      }
      if (s.sort !== 'round') {
        bursts.flame(s.at, 0xffa030, 1.5, 0.14);
        bursts.smoke(s.at, 0xb9b2ae, s.small ? 0.5 : 0.9, 1.3, 0.4);
      }
      if (struck || floor || s.age > RULE[s.sort].lasts) {
        over.add(s);
        if (!struck && !floor) continue;
        if (s.load?.id === 'pulse') field.freeze(s.at);
        else if (s.sort === 'round') bursts.flame(s.at, 0xffc060, 1.3, 0.12, 4);
        else bursts.blast(s.at, 0.45);
        if (floor && !struck) bursts.smoke(s.at, field.ground(s.at.x, s.at.z) > 0 ? 0xb39c74 : 0xdfeaf0, 1.4, 0.8, 0.5, new THREE.Vector3(0, 4, 0));
        if (struck) field.hit(struck, this.harm(s, struck));
        if (s.sort !== 'round') this.heard(struck ? 'hit' : 'ground', s.at);
      }
    }
    this.live = this.live.filter((s) => (over.has(s) ? (s.body?.removeFromParent(), false) : true));
    let n = 0;
    const [m, turn, one] = [new THREE.Matrix4(), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)];
    for (const s of this.live) {
      turn.setFromUnitVectors(X, s.way);
      if (s.body) {
        s.body.position.copy(s.at);
        s.body.quaternion.copy(turn);
      } else if (n < ROUNDS) this.streaks.setMatrixAt(n++, m.compose(s.at, turn, one));
    }
    this.streaks.count = n;
    this.streaks.instanceMatrix.needsUpdate = true;
  }

  clear() {
    this.live.forEach((s) => s.body?.removeFromParent());
    this.live = [];
    this.streaks.count = 0;
  }
  dispose() {
    this.clear();
    for (const o of [this.streaks, this.rocket, this.small]) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
    this.streaks.dispose();
  }
}
