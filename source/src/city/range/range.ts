import * as THREE from 'three';
import { LOADS, PAR, SECOND, WEAPONS, WORDS, type Load, type Weapon } from '../../range';
import { buildArms, type Arms } from '../nightjar/arms';
import type { Nightjar } from '../nightjar/model';
import type { Voice } from '../nightjar/voice';
import { Field, type Target } from './field';
import { Shots } from './shots';

/*
 * The game on the target range: the visitor flies the Nightjar by hand, it aims at the target ahead, and the clock runs.
 * The city stands still meanwhile, because the island is a scene of its own.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const follow = (now: number, to: number, quick: number, dt: number) => now + (to - now) * (1 - Math.exp(-dt * quick));
const round = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const FAST = 27;
const SEES = 210;
const KEYS: Record<string, readonly ['ahead' | 'turn' | 'climb', number]> = {
  ArrowUp: ['ahead', 1], ArrowDown: ['ahead', -1], ArrowLeft: ['turn', 1], ArrowRight: ['turn', -1],
  KeyA: ['turn', 1], KeyD: ['turn', -1], KeyW: ['climb', 1], KeyS: ['climb', -1],
};
const SAVED = 'nightjar-range';

interface Lent {
  heli: Nightjar;
  voice: () => Voice | null;
  size: () => { w: number; h: number };
  touch: boolean;
  say: (where: string, title: string, text: string) => void;
  /** The game began, or ended. */
  phase: (play: 'ready' | 'play' | 'done') => void;
}

export class Range {
  readonly field: Field;
  readonly camera = new THREE.PerspectiveCamera(52, 1, 0.5, 3200);
  play: 'ready' | 'play' | 'done' = 'ready';
  private shots: Shots;
  private arms: Arms;
  private load: Load = LOADS[0];
  private left: Record<Weapon, number> = { gun: 0, rocket: 0, missile: 0, bay: 0 };

  private speed = { ahead: 0, turn: 0, climb: 0 };
  private keys = new Set<string>();
  private stick = { ahead: 0, turn: 0, climb: 0 };
  private yaw = 0;
  private camYaw = 0;
  private lean = { roll: 0, pitch: 0 };
  private swing = { turn: 0, up: 0, at: -9 };
  private s = 0;

  private lock: Target | null = null;
  private lockWay = v3();
  private lockWas = v3();
  private trigger = false;
  private spin = 0;
  private heat = 0;
  private hot = false;
  private wait = 0;
  private side = 1;
  private doors = 0;
  private queue = 0;
  private bayWait = 0;

  private time = 0;
  private score = 0;
  private noteFor = 0;
  private shake = 0;
  private shown = '';
  /** It explains armour only once. */
  private told = false;

  constructor(private lent: Lent) {
    const { heli } = lent;
    this.field = new Field(!lent.touch);
    this.shots = new Shots(this.field, (what, at) => lent.voice()?.boom((what === 'hit' ? 1 : 0.7) * (1 - smoothstep(at.distanceTo(heli.group.position), 20, 260))));
    this.arms = heli.carry(buildArms);
    this.arms.load(this.load);
    heli.group.scale.setScalar(1);
    heli.group.visible = true;
    heli.light(0.12, 0.75);
    heli.nodes.forEach(({ solid }) => (solid.castShadow = !lent.touch));
    heli.group.position.set(-150, 46, 62);
    this.yaw = this.camYaw = 0.4;
    this.field.scene.add(heli.group);
    this.field.fell = (t) => {
      if (this.play !== 'play') return;
      this.score += t.points;
      this.note(`${t.points} points`);
      lent.voice()?.boom(1 - smoothstep(t.at.distanceTo(heli.group.position), 20, 260));
      this.shake = Math.max(this.shake, 1 - smoothstep(t.at.distanceTo(heli.group.position), 14, 90));
      if (!this.field.left) this.finish();
    };
    this.fill();
    this.resize();
    lent.say(WORDS.where, WORDS.title, `${WORDS.text} ${lent.touch ? WORDS.touch : WORDS.keys}`);
    lent.phase('ready');
    this.board();
  }

  /* ---------- the game ---------- */

  start() {
    if (this.play === 'play') return;
    this.field.reset();
    this.shots.clear();
    this.fill();
    Object.assign(this, { time: 0, score: 0, heat: 0, hot: false, lock: null, play: 'play' });
    this.lent.phase('play');
    this.lent.voice()?.tone(1.5);
  }

  private finish() {
    this.play = 'done';
    this.trigger = false;
    const total = this.score + Math.max(0, Math.ceil(PAR - this.time)) * SECOND;
    let best = 0;
    try {
      best = +(localStorage.getItem(SAVED) ?? 0) || 0;
      if (total > best) localStorage.setItem(SAVED, String(total));
    } catch { /* Then there is only this one. */ }
    this.score = total;
    const last = total > best ? (best ? `Your best so far, ${total - best} more than before.` : 'That is the score to beat now.') : `Your best is ${best.toLocaleString('en')}.`;
    this.lent.say(WORDS.where, `${WORDS.clear} in ${clock(this.time)}`, `${total.toLocaleString('en')} points. ${last}`);
    this.lent.phase('done');
  }

  private fill() {
    for (const w of WEAPONS) this.left[w.id] = w.full;
    this.arms.missiles.forEach((m) => (m.visible = true));
    this.arms.bay.forEach(({ g }) => (g.visible = true));
    this.queue = 0;
  }

  /** What hides behind the doors, chosen before the start. */
  pack(id: string) {
    this.load = LOADS.find((l) => l.id === id) ?? this.load;
    this.arms.load(this.load);
    if (this.play !== 'play') this.lent.say(WORDS.where, this.load.name, this.load.text);
    return this.load.id;
  }

  private note(text: string, long = 1.8) {
    $('range-note').textContent = text;
    this.noteFor = long;
  }

  /* ---------- the hands ---------- */

  /** True if the key belongs to the helicopter. */
  key(e: KeyboardEvent, down: boolean) {
    if (e.code in KEYS) down ? this.keys.add(e.code) : this.keys.delete(e.code);
    else if (e.code === 'Space' || e.code === 'KeyG') {
      // On a button, the space bar still presses that button
      if (this.play !== 'play') return false;
      this.press('gun', down);
    } else if (e.code === 'KeyR' || e.code === 'KeyM' || e.code === 'KeyB') down && !e.repeat && this.press(e.code === 'KeyR' ? 'rocket' : e.code === 'KeyM' ? 'missile' : 'bay', true);
    else return false;
    return this.play === 'play';
  }
  letGo() {
    this.keys.clear();
    this.trigger = false;
    this.stick = { ahead: 0, turn: 0, climb: 0 };
  }
  thumb(to: Partial<Range['stick']>) {
    Object.assign(this.stick, to);
  }
  drag(dx: number, dy: number) {
    this.swing.turn = clamp(this.swing.turn - dx * 4, -3, 3);
    this.swing.up = clamp(this.swing.up + dy * 2.4, -0.3, 0.9);
    this.swing.at = this.s;
  }

  press(weapon: Weapon, down: boolean) {
    if (weapon === 'gun') return void (this.trigger = down && this.play === 'play');
    if (!down || this.play !== 'play') return;
    if (this.left[weapon] - (weapon === 'bay' ? this.queue : 0) <= 0) return this.note(WORDS.empty);
    const { group } = this.lent.heli;
    if (weapon === 'bay') return void this.queue++;
    this.left[weapon]--;
    group.updateMatrixWorld();
    if (weapon === 'rocket') {
      this.side = -this.side;
      const from = group.localToWorld(v3(0.2, -0.52, this.side * 2.65));
      const way = this.aimFrom(from, 95);
      way.add(v3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.025));
      this.shots.send('rocket', from, way);
      this.field.bursts.smoke(from, 0xd8d2cc, 1.2, 0.7, 0.5);
    } else {
      const next = this.arms.missiles[3 - this.left.missile]!;
      this.fly(next, null);
    }
    this.lent.voice()?.launch();
  }

  /** A missile leaves its place, and an equal one flies. */
  private fly(place: THREE.Object3D, load: Load | null) {
    const { group } = this.lent.heli;
    const body = place.clone();
    const from = place.getWorldPosition(v3());
    place.visible = false;
    const goal = load?.id === 'kestrel' ? [...this.field.targets].filter((t) => t.standing).sort((a, b) => b.at.y - a.at.y)[0] ?? null : this.lock;
    this.shots.send('missile', from, v3(1, 0, 0).applyQuaternion(group.quaternion), goal, { body, load });
  }

  /* ---------- the flight ---------- */

  private axis(name: 'ahead' | 'turn' | 'climb') {
    let sum = this.stick[name];
    for (const k of this.keys) if (KEYS[k]![0] === name) sum += KEYS[k]![1];
    return clamp(sum, -1, 1);
  }

  private flight(dt: number) {
    const { group } = this.lent.heli;
    const { speed, field, lean } = this;
    let [ahead, turn, climb] = [0, 0, 0];
    if (this.play === 'play') [ahead, turn, climb] = [this.axis('ahead'), this.axis('turn'), this.axis('climb')];
    else {
      // It finds the pad by itself, and waits above it
      const to = v3(0, 16, 0).sub(group.position);
      const far = Math.hypot(to.x, to.z);
      const off = far > 6 ? round(Math.atan2(-to.z, to.x) - this.yaw) : round(0.2 - this.yaw);
      turn = clamp(off * 1.6, -0.8, 0.8);
      ahead = far > 6 ? clamp(far / 40, 0, 0.75) * Math.max(0, Math.cos(off)) : -speed.ahead / FAST;
      climb = clamp(to.y / 12, -1, 1);
    }
    speed.ahead = follow(speed.ahead, (ahead > 0 ? ahead : ahead * 0.5) * FAST, 1.3, dt);
    speed.turn = follow(speed.turn, turn * 1.25, 3, dt);
    speed.climb = follow(speed.climb, climb * 11, 2.6, dt);
    this.yaw += speed.turn * dt;
    const p = group.position;
    p.x += Math.cos(this.yaw) * speed.ahead * dt;
    p.z -= Math.sin(this.yaw) * speed.ahead * dt;
    const out = Math.hypot(p.x, p.z);
    if (out > 215) {
      p.x *= 215 / out;
      p.z *= 215 / out;
    }
    // Hills lift it by themselves
    const ground = Math.max(0, field.ground(p.x, p.z), field.ground(p.x + Math.cos(this.yaw) * 14, p.z - Math.sin(this.yaw) * 14));
    p.y = Math.min(p.y + speed.climb * dt, 85);
    if (p.y < ground + 6) p.y = follow(p.y, ground + 6, 5, dt);
    p.y = Math.max(p.y, field.ground(p.x, p.z) + 4.4);
    lean.roll = follow(lean.roll, speed.turn * (0.12 + Math.abs(speed.ahead) * 0.011), 3, dt);
    lean.pitch = follow(lean.pitch, -speed.ahead * 0.009 - ahead * 0.06, 2.4, dt);
    group.rotation.set(-lean.roll + Math.sin(this.s * 0.9) * 0.01, this.yaw, lean.pitch + Math.sin(this.s * 1.3) * 0.008);
    group.updateMatrixWorld();
    if (this.play === 'play' && Math.hypot(p.x, p.z) < 15 && p.y < 15 && WEAPONS.some((w) => this.left[w.id] < w.full) && !this.trigger) {
      this.fill();
      this.note(WORDS.refill);
      this.lent.voice()?.click();
    }
  }

  /* ---------- aiming and firing ---------- */

  private look(dt: number) {
    const { group } = this.lent.heli;
    const ahead = v3(1, -0.12, 0).applyQuaternion(group.quaternion);
    let [best, least] = [null as Target | null, 1e9];
    for (const t of this.field.targets) {
      if (!t.standing) continue;
      const to = t.at.clone().sub(group.position);
      const far = to.length();
      const off = to.angleTo(ahead);
      if (far > SEES || off > 1) continue;
      const much = off + far / 260 - (t === this.lock ? 0.16 : 0);
      if (much < least) [best, least] = [t, much];
    }
    if (best !== this.lock) {
      this.lock = best;
      this.lockWay.set(0, 0, 0);
      if (best && this.play === 'play') this.lent.voice()?.tone();
    } else if (best) this.lockWay.copy(best.at).sub(this.lockWas).divideScalar(Math.max(dt, 1e-4)).clampLength(0, 40);
    if (best) this.lockWas.copy(best.at);
  }
  /** Which way to fire from here, a little ahead of a target that moves. */
  private aimFrom(from: THREE.Vector3, fast: number) {
    if (!this.lock) return v3(1, -0.1, 0).applyQuaternion(this.lent.heli.group.quaternion);
    const far = this.lock.at.distanceTo(from);
    return this.lock.at.clone().addScaledVector(this.lockWay, far / fast).sub(from).normalize();
  }

  private guns(dt: number) {
    const { arms, left, field } = this;
    const { group } = this.lent.heli;
    const { turret, cradle, spinner } = arms;
    const from = turret.getWorldPosition(v3());
    const l = this.aimFrom(from, 190).applyQuaternion(group.quaternion.clone().invert());
    turret.rotation.y = follow(turret.rotation.y, clamp(Math.atan2(-l.z, l.x), -1.9, 1.9), 9, dt);
    cradle.rotation.z = follow(cradle.rotation.z, clamp(Math.atan2(l.y, Math.hypot(l.x, l.z)), -1.1, 0.35), 9, dt);
    const firing = this.trigger && !this.hot && left.gun > 0 && this.play === 'play';
    this.spin = follow(this.spin, firing ? 1 : 0, firing ? 9 : 2, dt);
    spinner.rotation.x += this.spin * 38 * dt;
    if (firing && this.lock?.kind === 'hulk' && !this.told) {
      this.told = true;
      this.note(WORDS.armour, 3);
    }
    this.wait -= dt;
    if (firing && this.spin > 0.6) for (let n = 0; this.wait <= 0 && left.gun > 0 && n < 3; n++) {
      this.wait += 0.06;
      left.gun--;
      this.heat += 0.017;
      cradle.updateWorldMatrix(true, false);
      const muzzle = cradle.localToWorld(v3(1.85, 0, 0));
      const way = v3(1, 0, 0).transformDirection(cradle.matrixWorld);
      // Once it nearly points there it holds the target, so that aiming by hand is not needed
      const wish = this.aimFrom(muzzle, 190);
      if (way.angleTo(wish) < 0.14) way.copy(wish);
      way.add(v3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.022));
      this.shots.send('round', muzzle, way);
      field.bursts.flame(muzzle, 0xffc050, 0.9 + Math.random() * 0.9, 0.06);
      this.lent.voice()?.round();
    }
    if (this.wait < 0) this.wait = 0;
    if (this.trigger && !left.gun && !this.noteFor) this.note(WORDS.empty);
    if (this.heat >= 1 && !this.hot) {
      this.hot = true;
      this.note(WORDS.hot);
    }
    if (!firing) this.heat = Math.max(0, this.heat - dt * 0.4);
    if (this.heat < 0.35) this.hot = false;

    // The doors open first, then the missile drops, and they close again
    this.doors = clamp(this.doors + (this.queue ? dt / 0.45 : -dt / 0.8), 0, 1);
    this.lent.heli.bay(this.doors);
    this.bayWait -= dt;
    if (this.queue && this.doors === 1 && this.bayWait <= 0) {
      const { g } = arms.bay[4 - left.bay]!;
      left.bay--;
      this.queue--;
      this.bayWait = 0.4;
      this.fly(g, this.load);
      this.lent.voice()?.launch();
    }
  }

  /* ---------- the picture ---------- */

  resize() {
    const { w, h } = this.lent.size();
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 66 : 52;
    this.camera.updateProjectionMatrix();
  }

  private watch(dt: number) {
    const { swing, camera } = this;
    const { position } = this.lent.heli.group;
    if (this.s - swing.at > 1.4) {
      swing.turn = follow(round(swing.turn), 0, 2.4, dt);
      swing.up = follow(swing.up, 0, 2.4, dt);
    }
    this.camYaw += round(this.yaw - this.camYaw) * (1 - Math.exp(-dt * 2.6));
    const away = camera.aspect < 1 ? 31 : 25;
    const a = this.camYaw + Math.PI + swing.turn;
    const up = 0.34 + swing.up;
    const eye = v3(Math.cos(a) * Math.cos(up), Math.sin(up), -Math.sin(a) * Math.cos(up)).multiplyScalar(away).add(position);
    eye.y = Math.max(eye.y, this.field.ground(eye.x, eye.z) + 8, 2);
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const wild = this.shake ** 2 * 1.1;
    eye.add(v3(Math.sin(this.s * 61) * wild, Math.sin(this.s * 53) * wild, 0));
    camera.position.copy(eye);
    const reach = 15 * Math.max(0, Math.cos(swing.turn));
    camera.lookAt(position.x + Math.cos(this.camYaw) * reach, position.y + 0.6, position.z - Math.sin(this.camYaw) * reach);
    camera.updateMatrixWorld();
  }

  private board() {
    const { field, left } = this;
    const best = this.play === 'done' ? '' : ` / ${clock(PAR)}`;
    const text = `${clock(this.time)}${best}|${this.score.toLocaleString('en')}|${field.left}|${WEAPONS.map((w) => left[w.id]).join()}|${Math.round(this.heat * 20)}|${this.hot}`;
    if (text === this.shown) return;
    this.shown = text;
    const [time, score, stand] = text.split('|');
    $('range-time').textContent = time!;
    $('range-score').textContent = score!;
    $('range-left').textContent = stand!;
    document.querySelectorAll<HTMLElement>('[data-arm]').forEach((b) => {
      const id = b.dataset.arm as Weapon;
      b.querySelector('b')!.textContent = String(left[id]);
      b.classList.toggle('is-empty', !left[id] || (id === 'gun' && this.hot));
      if (id === 'gun') b.style.setProperty('--heat', String(Math.min(1, this.heat)));
    });
  }

  /** The frame round the target, or an arrow at the edge to the nearest one that is out of sight. */
  private mark() {
    const el = $('range-lock');
    const { group } = this.lent.heli;
    const away = this.lock ?? [...this.field.targets].filter((t) => t.standing).sort((a, b) => a.at.distanceTo(group.position) - b.at.distanceTo(group.position))[0];
    el.hidden = !away || this.play !== 'play';
    if (el.hidden || !away) return;
    const { w, h } = this.lent.size();
    const on = away.at.clone().project(this.camera);
    const far = Math.round(away.at.distanceTo(group.position));
    let [x, y] = [on.x, on.y];
    const behind = on.z > 1;
    if (behind) [x, y] = [-x, -y];
    const beyond = behind || Math.abs(x) > 0.88 || y > 0.8 || y < -0.52;
    if (beyond) {
      const k = 1 / Math.max(Math.abs(x) / 0.88, Math.abs(y) / (y > 0 ? 0.62 : 0.28), 0.001);
      [x, y] = [x * k, y * k];
    }
    el.classList.toggle('is-away', beyond);
    el.classList.toggle('is-locked', !beyond && away === this.lock);
    el.style.setProperty('--turn', `${Math.atan2(-y * h, x * w)}rad`);
    el.style.transform = `translate(${(((x + 1) / 2) * w).toFixed(1)}px, ${(((1 - y) / 2) * h).toFixed(1)}px) translate(-50%, -50%)`;
    el.lastElementChild!.textContent = `${far} m`;
  }

  step(dt: number) {
    this.s += dt;
    if (this.play === 'play') this.time += dt;
    if (this.noteFor && (this.noteFor = Math.max(0, this.noteFor - dt)) === 0) $('range-note').textContent = '';
    this.field.step(dt);
    this.flight(dt);
    this.look(dt);
    this.guns(dt);
    this.shots.step(dt);
    this.field.follow(this.lent.heli.group.position);
    this.watch(dt);
    this.board();
    this.mark();
    this.lent.voice()?.rotor(1, lerp(0.1, 1, Math.abs(this.speed.ahead) / FAST));
  }

  draw(renderer: THREE.WebGLRenderer) {
    this.field.bursts.size(renderer.domElement.height);
    if (!this.lent.touch) renderer.shadowMap.needsUpdate = true;
    renderer.render(this.field.scene, this.camera);
  }

  dispose() {
    $('range-lock').hidden = true;
    $('range-note').textContent = '';
    this.shots.dispose();
    this.field.dispose();
  }
}
