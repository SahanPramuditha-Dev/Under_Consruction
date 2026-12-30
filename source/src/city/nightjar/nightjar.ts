import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ABOUT, CALL, PARTS, RIDE, TRIPS, type View } from '../../nightjar';
import type { Guest, World } from '../guest';
import { searchlight } from '../night';
import { Flow } from '../blackbird/smooth';
import type { Sound } from '../sound';
import type { Hidden } from '../drone/daily';
import { Call } from './call';
import { buildHangar, FLOOR, type Hangar } from './hangar';
import { buildNightjar, HEIGHT, LENGTH, ROTOR, WHEELS, type Nightjar as Model } from './model';
import { buildPad, PAD, type Pad } from './pad';
import { Voice } from './voice';
import type { Range } from '../range/range';
import type { Weapon } from '../../range';

/*
 * The Nightjar: its hangar beside the lair, the way out through the ground, and the slow flight over the city at night.
 * The city lends its scene and its graphics card, so nothing is drawn twice. The hangar is a scene of its own.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, lerp, smoothstep, smootherstep } = THREE.MathUtils;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const follow = (now: number, to: number, quick: number, dt: number) => now + (to - now) * (1 - Math.exp(-dt * quick));
/** The shorter way round from one angle to another. */
const round = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** How large it is in the city. The bus and the car are drawn at 0.62 and the drone at 0.45, so next to them this one is as large as it should be. */
const SIZE = 0.45;
/** The way over the city, higher than the roofs and round the towers. */
const WAY = new THREE.CatmullRomCurve3(([
  [62, 16, 12], [56, 17, -10], [47, 24, -29], [22, 21, -51], [-4, 16, -55], [-25, 18, -46], [-43, 18, -28], [-51, 17, -4], [-52, 17, 22], [-42, 16, 46], [-18, 15, 45], [10, 17, 42], [12, 17, 25],
  [-9, 16, 18], [-17, 17, -1], [-9, 18, -17], [9, 20, -21], [24, 19, -10], [36, 16, 6], [47, 17, 22],
] as const).map((p) => v3(...p)), true, 'centripetal');
const LONG = WAY.getLength();
const SPEED = 6.6;

/** Seconds after the platform sets off in the hangar, and after the city takes over. */
const RISE = { doors: [0.5, 4.2], lift: [2.4, 8.4], cut: 6.7 } as const;
const OUT = { open: [0.5, 2.9], up: [2.5, 6.6], away: 8.4, shut: [10.4, 13], lamps: 11.2, ride: 13.6 } as const;
/** The camera while the ground opens: how far round, how far away, how high, and where it looks. */
const SHOT = { turn: new Flow([[0, -1.1], [7, -0.85], [15, -0.4]]), away: new Flow([[0, 18], [6, 14.5], [9, 15.5], [15, 19]]), up: new Flow([[0, 6.8], [6, 3.4], [15, 2.8]]), look: new Flow([[0, 0], [6, 1.3], [8.6, 1.8]]) };

type At = 'dark' | 'hangar' | 'rise' | 'up' | 'ride' | 'home' | 'down' | 'range' | 'gone';

const coneVertex = 'varying float t; varying vec3 n, v; void main() { t = -position.y; vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = -p.xyz; gl_Position = projectionMatrix * p; }';
const coneFragment = 'uniform float power; varying float t; varying vec3 n, v; void main() { float soft = pow(abs(dot(normalize(n), normalize(v))), 2.0); gl_FragColor = vec4(0.8, 0.9, 1.0, power * soft * pow(1.0 - t, 1.5) * smoothstep(0.0, 0.03, t)); }';

export class Nightjar implements Guest {
  private page = $('nightjar');
  private surface = $('nightjar-view');
  private camera = new THREE.PerspectiveCamera(38, 1, 0.3, 900);
  private shine: THREE.WebGLRenderTarget;
  private heli: Model;
  private hangar: Hangar;
  private pad: Pad;
  private voice: Voice | null = null;
  private cone: THREE.Mesh<THREE.ConeGeometry, THREE.ShaderMaterial>;

  private at: At = 'dark';
  /** Seconds since it opened, and since this chapter began. */
  private s = 0;
  private t = 0;
  private power = 0;
  private powerTo = 0;
  private gear = 1;
  private lit = false;
  private view: View = 'render';
  private part: (typeof PARTS)[number] | null = null;
  private nose = false;
  /** Where the visitor looks from: round it, up and away. The second one is where that is heading. */
  private orbit = { turn: 0.72, up: 0.16, away: 22, look: v3(-1.2, 0.2, 0) };
  private to = { turn: 0.72, up: 0.16, away: 22, look: v3(-1.2, 0.2, 0) };
  private touched = false;
  private swing = { turn: 0, up: 0, away: 1 };
  private swingTo = { turn: 0, up: 0, away: 1 };
  /** The flight itself: where it is on its way, how fast, and where its nose points. */
  private along = 0;
  private going = v3();
  private yaw = PAD.turn;
  private camYaw = PAD.turn;
  private lean = { roll: 0, pitch: 0 };
  /** Where the searchlight points, and where the visitor wants it. */
  private spot = v3(PAD.x, 0, PAD.z);
  private pointer = { x: 0, y: 0, at: -100 };
  private over: string | null = null;
  private overFor = 0;
  private open = 0;
  private up = 0;
  private marks: { el: HTMLElement; at: THREE.Vector3 }[] = [];
  private ending = false;
  /** Where it goes when it leaves the hangar, and the target range once it is there. */
  private trip: (typeof TRIPS)[number]['id'] = 'city';
  private range: Range | null = null;
  private stops: (() => void)[] = [];
  /** Something the drone has found. Then it starts in the air, and the visitor flies. */
  private call: Call | null = null;

  constructor(private world: World, private sound: Sound, private leave: () => void, find?: Hidden) {
    const { renderer, scene } = world;
    const room = new RoomEnvironment();
    const maker = new THREE.PMREMGenerator(renderer);
    this.shine = maker.fromScene(room, 0.04);
    maker.dispose();
    room.dispose();
    this.heli = buildNightjar(this.shine.texture);
    this.heli.group.rotation.order = 'YZX';
    this.hangar = buildHangar(this.shine.texture);
    this.hangar.scene.add(this.heli.group);
    this.pad = buildPad();
    this.pad.group.visible = false;
    scene.add(this.pad.group);
    this.cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 36, 1, true).translate(0, -0.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { power: { value: 0 } }, vertexShader: coneVertex, fragmentShader: coneFragment }));
    this.cone.visible = false;
    scene.add(this.cone);
    this.listen();
    this.resize();
    this.hangar.doors(0);
    renderer.shadowMap.needsUpdate = true;
    const speak = () => this.speak();
    sound.changed.add(speak);
    this.stops.push(() => sound.changed.delete(speak));
    sound.space(true, false);
    this.speak();
    this.voice?.room(0.7);
    this.show('render');
    this.pick(null);
    this.page.hidden = false;
    this.go('dark');
    if (world.still) this.go('hangar');
    if (find) this.answer(find);
  }

  /** Whether the city's cars and people are in sight, and have to move. */
  get moving() {
    return this.at !== 'hangar' && this.at !== 'dark' && this.at !== 'range';
  }

  private go(at: At) {
    this.at = at;
    this.t = 0;
    this.page.dataset.at = at;
    const quiet = this.world.still;
    $('nightjar-act').textContent = at === 'ride' ? 'Land at the lair' : TRIPS[0].act;
    // Without movement there is no flight, only the hangar
    $('nightjar-act').hidden = quiet || !['hangar', 'ride', 'range'].includes(at);
    $('nightjar-range').hidden = quiet || at !== 'hangar';
    $('nightjar-leave').hidden = false;
    $('nightjar-leave').textContent = at === 'hangar' || at === 'dark' ? 'Back up' : at === 'ride' || at === 'range' ? 'Leave' : 'Skip';
    if (at === 'hangar') $('nightjar-title').focus({ preventScroll: true });
    if (at === 'ride') this.say('Night flight', 'Over the city', matchMedia('(pointer: coarse)').matches ? RIDE.touch : RIDE.mouse);
    if (at === 'up') this.say('Night flight', RIDE.start.title, RIDE.start.text);
    if (at === 'home') this.say('Night flight', RIDE.home.title, RIDE.home.text);
  }

  /** The drone has called: straight into the air, on the way to what it found. */
  private answer(find: Hidden) {
    const { heli, world } = this;
    this.call = new Call(world, find, $('nightjar-goal'));
    this.page.dataset.call = 'on';
    this.stops.push(() => {
      this.call?.dispose();
      delete this.page.dataset.call;
    });
    world.time('night');
    this.launch();
    const { x, z, turn } = this.call.start();
    heli.group.position.set(x, this.call.height(x, z), z);
    this.gear = 0;
    this.power = this.powerTo = 1;
    this.lit = true;
    this.camYaw = this.yaw = turn;
    this.spot.copy(heli.group.position).setY(0);
    this.voice?.room(0);
    this.go('ride');
    this.say(CALL.title, find.spot.where.replace(/^./, (c) => c.toUpperCase()), matchMedia('(pointer: coarse)').matches ? CALL.touch : CALL.mouse);
    $('nightjar-act').hidden = true;
    $('nightjar-act').textContent = $('nightjar-leave').textContent = CALL.act;
    this.surface.focus({ preventScroll: true });
  }

  private say(where: string, title: string, text: string) {
    const words = $('nightjar-words');
    $('nightjar-where').textContent = where;
    $('nightjar-title').textContent = title;
    $('nightjar-text').textContent = text;
    words.classList.remove('is-new');
    void words.offsetWidth;
    words.classList.add('is-new');
  }

  private speak() {
    if (this.sound.on) this.voice ??= new Voice();
    this.voice?.level(this.sound.on ? 0.9 : 0);
  }

  /* ---------- the hangar ---------- */

  private show(view: View) {
    this.view = view;
    this.heli.show(view);
    this.hangar.show(view);
    this.page.dataset.view = view;
    this.page.querySelectorAll<HTMLElement>('[data-look]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.look === view)));
    if (!this.part) this.pick(null);
  }

  private pick(part: (typeof PARTS)[number] | null) {
    this.part = part;
    this.page.querySelectorAll<HTMLElement>('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === part?.id)));
    const tall = this.camera.aspect < 1;
    if (part) {
      const from = v3(...part.from).normalize();
      this.to.look.fromArray(part.at);
      this.to.turn = this.orbit.turn + round(Math.atan2(from.z, from.x) - this.orbit.turn);
      this.to.up = Math.asin(from.y);
      this.to.away = part.away * (tall ? 1.35 : 1);
      this.touched = true;
      this.say('Nightjar', part.name, part.text);
    } else {
      this.to.look.set(-1.2, 0.2, 0);
      this.to.away = tall ? 24 : 21;
      this.say('Under the lair', 'Nightjar', ABOUT[this.view]);
    }
  }

  /** The names of the parts, or the sizes on the blueprint. */
  private nameThings() {
    const into = $('nightjar-names');
    into.replaceChildren();
    this.marks = PARTS.map((part) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.dataset.part = part.id;
      el.textContent = part.name;
      el.addEventListener('click', () => {
        this.voice?.click();
        this.pick(this.part === part ? null : part);
      });
      into.append(el);
      return { el, at: v3(...part.at) };
    });
    for (const [name, size, at] of [['Length', LENGTH, [-1.4, FLOOR + 0.05, 4.1]], ['Rotor', ROTOR, [-0.55, 3.7, 0]], ['Height', HEIGHT, [-10, -0.4, 0]]] as const) {
      const el = document.createElement('span');
      el.textContent = `${name} ${size.toFixed(1)} m`;
      into.append(el);
      this.marks.push({ el, at: v3(...at) });
    }
  }

  private stepHangar(dt: number) {
    const { orbit, to, heli, hangar } = this;
    if (this.at === 'dark' && this.t > 0.35) this.go('hangar');
    if (this.at === 'hangar' && !this.touched && !this.world.still) to.turn += dt * 0.09;
    const quick = this.world.still ? 1000 : 3.4;
    for (const k of ['turn', 'up', 'away'] as const) orbit[k] = follow(orbit[k], to[k], quick, dt);
    orbit.look.lerp(to.look, 1 - Math.exp(-dt * quick));
    let lift = 0;
    let shift = 0;
    if (this.at === 'rise') {
      hangar.doors(smootherstep(this.t, ...RISE.doors));
      lift = smootherstep(this.t, ...RISE.lift) * 13;
      this.powerTo = smoothstep(this.t, 0.4, 6) * 0.6;
      shift = lift * 0.8;
      if (this.t > RISE.cut) return void this.toCity();
    }
    hangar.lift.position.y = FLOOR + lift;
    heli.group.position.set(0, lift, 0);
    const cos = Math.cos(orbit.up);
    this.camera.position.set(Math.cos(orbit.turn) * cos, Math.sin(orbit.up), Math.sin(orbit.turn) * cos).multiplyScalar(orbit.away).add(orbit.look);
    // It never goes through the floor or the walls
    this.camera.position.set(clamp(this.camera.position.x, -17.2, 17.2), Math.max(FLOOR + 0.5, Math.min(this.camera.position.y, 7.6)), clamp(this.camera.position.z, -13.2, 13.2));
    this.camera.lookAt(orbit.look.x, orbit.look.y + shift, orbit.look.z);
    const lens = this.camera.aspect < 1 ? 60 : 38;
    if (this.camera.fov !== lens) this.lens(lens);
    if (this.power > 0.02 || lift > 0) this.world.renderer.shadowMap.needsUpdate = true;
  }

  private takeOff(trip: Nightjar['trip'] = 'city') {
    if (this.at !== 'hangar') return;
    this.trip = trip;
    if (trip === 'range') void import('../range/range').catch(() => null);
    this.show('render');
    this.pick(null);
    this.orbit.turn = round(this.orbit.turn);
    Object.assign(this.to, { turn: 0.55, up: 0.3, away: this.camera.aspect < 1 ? 25 : 20 });
    this.go('rise');
    this.voice?.click();
    this.voice?.doors(RISE.doors[1] - RISE.doors[0]);
    // Everything for the city goes to the graphics card while the hangar is still on the screen
    const { renderer, scene } = this.world;
    if (trip === 'range') return;
    this.world.time('night');
    void renderer.compileAsync(this.heli.group, this.camera, scene).catch(() => null);
    void renderer.compileAsync(this.pad.group, this.camera, scene).catch(() => null);
  }

  /* ---------- out of the ground ---------- */

  private async veil(change: () => void) {
    const veil = $('nightjar-veil');
    veil.classList.add('is-on');
    await wait(420);
    if (this.at === 'gone') return;
    change();
    await wait(140);
    veil.classList.remove('is-on');
  }

  /** Out of the hangar's scene into the city's. */
  private launch() {
    const { heli } = this;
    heli.group.scale.setScalar(SIZE);
    heli.nodes.forEach(({ solid }) => (solid.castShadow = false));
    heli.light(0.07, 0.6);
    this.world.scene.add(heli.group);
    this.world.renderer.shadowMap.needsUpdate = true;
  }
  private changing = false;
  private toCity() {
    if (this.changing) return;
    this.changing = true;
    if (this.trip === 'range') return void this.toRange();
    void this.veil(() => {
      this.changing = false;
      this.launch();
      this.yaw = this.camYaw = PAD.turn;
      this.going.set(0, 0, 0);
      this.go('up');
      this.voice?.room(0);
      this.voice?.doors(OUT.open[1] - OUT.open[0]);
    });
  }

  /** The island is far away, so the way there is one blink. */
  private async toRange() {
    $('nightjar-veil').classList.add('is-on');
    try {
      const [made] = await Promise.all([import('../range/range'), wait(420)]);
      if (this.at === 'gone' || this.ending) return;
      this.voice?.room(0);
      this.gear = 0;
      this.power = this.powerTo = 1;
      this.lit = true;
      const act = $('nightjar-act');
      this.range = new made.Range({
        heli: this.heli, voice: () => this.voice, size: this.world.size, touch: matchMedia('(pointer: coarse)').matches,
        say: (where, title, text) => this.say(where, title, text),
        phase: (play) => {
          this.page.dataset.play = play;
          act.textContent = play === 'done' ? 'Fly again' : 'Start';
          act.hidden = play === 'play';
          if (play === 'play') this.surface.focus({ preventScroll: true });
        },
      });
      this.go('range');
      act.textContent = 'Start';
      await wait(140);
      $('nightjar-veil').classList.remove('is-on');
    } catch (error) {
      console.warn('The target range could not be opened.', error);
      void this.end();
    }
  }

  /** Straight to the flight. */
  private hurry() {
    if (this.at !== 'up') return;
    const near = WAY.getPointAt(0);
    this.heli.group.position.copy(near);
    this.along = 0;
    this.open = this.up = 0;
    this.gear = 0;
    this.power = this.powerTo = 1;
    this.lit = true;
    this.camYaw = this.yaw = this.heading(WAY.getTangentAt(0));
    this.go('ride');
  }

  private heading = (d: THREE.Vector3) => Math.atan2(-d.z, d.x);
  private get stand() {
    return PAD.y - WHEELS * SIZE;
  }

  /** Flies towards a place without ever jerking. `with_` is how fast that place moves itself. */
  private steer(goal: THREE.Vector3, with_: THREE.Vector3, dt: number, most = 8.5) {
    const { position } = this.heli.group;
    const wish = goal.clone().sub(position).multiplyScalar(0.75).add(with_).clampLength(0, most);
    const change = wish.sub(this.going).multiplyScalar(1 - Math.exp(-dt * 1.5)).clampLength(0, 5 * dt);
    this.going.add(change);
    position.addScaledVector(this.going, dt);
    return change.divideScalar(Math.max(dt, 1e-4));
  }

  private stepCity(dt: number) {
    const { heli, t } = this;
    const { position } = heli.group;
    let push = v3();
    let turnTo = this.yaw;
    let shot = 0;
    if (this.at === 'up') {
      this.open = smootherstep(t, ...OUT.open) * (1 - smootherstep(t, ...OUT.shut));
      this.up = smootherstep(t, ...OUT.up) * (1 - smootherstep(t, OUT.shut[0] - 0.4, OUT.shut[0] + 1.6));
      this.powerTo = lerp(0.6, 1, smoothstep(t, 4, 8));
      this.lit = t > OUT.lamps;
      if (t < OUT.away) position.set(PAD.x, this.stand - PAD.deep * (1 - this.up), PAD.z);
      else push = this.steer(v3(PAD.x, 11, PAD.z), v3(), dt, 2.8);
      this.gear = follow(this.gear, t > OUT.away + 2.2 ? 0 : 1, 2, dt);
      shot = 1 - smootherstep(t, OUT.away + 1.6, OUT.ride);
      if (t > OUT.ride) this.go('ride');
    }
    if (this.at === 'ride' && this.call) {
      const { ahead, turn } = this.call.hands;
      // Where the visitor pushes it. It climbs over roofs by itself
      const wish = v3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).multiplyScalar(ahead * (ahead > 0 ? 12 : 6));
      const next = wish.clone().multiplyScalar(0.7).add(position);
      const flat = Math.hypot(position.x - 14, position.z - 14);
      // Out at sea it turns round
      if (flat > 150) wish.add(v3(14 - position.x, 0, 14 - position.z).setLength((flat - 150) * 0.6));
      push = this.steer(v3(position.x, this.call.height(next.x, next.z), position.z), wish, dt, 13);
      this.yawBy = follow(this.yawBy, turn * 1.15, 4, dt);
      this.yaw += this.yawBy * dt;
      turnTo = this.yaw;
    } else if (this.at === 'ride') {
      this.powerTo = 1;
      this.gear = follow(this.gear, 0, 2, dt);
      const tangent = WAY.getTangentAt(this.along);
      const goal = WAY.getPointAt(this.along);
      // The place it follows waits for it, so it can come from anywhere
      const behind = goal.distanceTo(position);
      const pace = SPEED * (1 - smoothstep(behind, 5, 14)) * smoothstep(t, 0, 3);
      this.along = (this.along + (pace * dt) / LONG) % 1;
      push = this.steer(goal, tangent.multiplyScalar(pace), dt);
      if (this.going.length() > 0.8) turnTo = this.heading(this.going);
    }
    if (this.at === 'home') {
      const flat = Math.hypot(position.x - PAD.x, position.z - PAD.z);
      const near = 1 - smoothstep(flat, 2, 15);
      push = this.steer(v3(PAD.x, lerp(17, flat < 0.7 ? this.stand - 0.5 : 8, near), PAD.z), v3(), dt, lerp(9.5, 2.3, near));
      turnTo = near > 0.55 ? PAD.turn : this.heading(this.going);
      this.gear = follow(this.gear, flat < 22 ? 1 : 0, 1.4, dt);
      this.open = follow(this.open, flat < 24 ? 1 : 0, 1.2, dt);
      if (this.open > 0.985) this.open = 1;
      if (this.open === 1) this.up = Math.min(1, this.up + dt / 3);
      if (position.y <= this.stand && this.up === 1) {
        position.y = this.stand;
        this.going.set(0, 0, 0);
        this.go('down');
      } else if (this.up < 1) position.y = Math.max(position.y, 5);
    }
    if (this.at === 'down') {
      // The way home may have ended in this very frame, so its time does not count here
      const t = this.t;
      this.powerTo = 0;
      this.lit = t < 0.9;
      this.up = 1 - smootherstep(t, 1.4, 4.2);
      this.open = 1 - smootherstep(t, 3.4, 5.4);
      position.set(PAD.x, this.stand - PAD.deep * (1 - this.up), PAD.z);
      heli.group.visible = this.open > 0.98;
      turnTo = PAD.turn;
      if (t > 5.8) return void this.end();
    }
    // Its nose follows the way, and it leans into the turns
    const before = this.yaw;
    this.yaw += round(turnTo - this.yaw) * (1 - Math.exp(-dt * 1.5));
    const turning = this.call ? this.yawBy : (this.yaw - before) / Math.max(dt, 1e-4);
    const speed = Math.hypot(this.going.x, this.going.z);
    const flying = this.at === 'down' ? 0 : 1;
    this.lean.roll = follow(this.lean.roll, clamp(-turning * speed * 0.085, -0.42, 0.42) * flying, 2.2, dt);
    this.lean.pitch = follow(this.lean.pitch, (-speed * 0.014 - push.length() * 0.004) * flying, 2, dt);
    const sway = flying * Math.min(1, position.y / 8);
    heli.group.rotation.set(this.lean.roll + Math.sin(this.s * 0.9) * 0.014 * sway, this.yaw, this.lean.pitch + Math.sin(this.s * 1.3) * 0.008 * sway);
    this.pad.set(this.s, this.open, this.up, this.at === 'up' || this.at === 'home' || this.at === 'down' ? this.power ** 2 * (1 - smoothstep(position.y, 2.5, 11)) * smoothstep(this.up, 0.7, 1) : 0);
    this.look(dt, shot);
    this.shineDown(dt);
    this.help(dt);
    // The city's own camera goes along, because snow, names and small things ask it where people are
    this.world.near.camera.position.copy(this.camera.position);
    this.world.near.target.copy(position);
    this.voice?.rotor(this.power, speed / 9);
  }

  private yawBy = 0;
  private closeBy = 0;
  /** Whether the light has reached what the drone found. */
  get helped() {
    return !!this.call?.done;
  }
  private help(dt: number) {
    const { call, heli } = this;
    if (!call) return;
    if (call.step(this.s, dt, this.spot, heli.group.position)) {
      this.voice?.click();
      this.say('Done', 'Well flown', call.words);
      $('nightjar-act').hidden = false;
      $('nightjar-leave').hidden = true;
    }
  }

  private look(dt: number, shot: number) {
    // It does not follow the helicopter into the ground
    const position = this.heli.group.position.clone();
    if (this.at === 'down') position.y = this.stand;
    const { swing, swingTo, camera } = this;
    for (const k of ['turn', 'up', 'away'] as const) swing[k] = follow(swing[k], swingTo[k], 5, dt);
    this.camYaw += round(this.yaw - this.camYaw) * (1 - Math.exp(-dt * 0.95));
    const tall = camera.aspect < 1;
    if (this.nose && this.at === 'ride') {
      this.heli.group.updateMatrixWorld();
      camera.position.copy(this.heli.group.localToWorld(v3(6.5, -0.2, 0)));
      const a = this.yaw + swing.turn;
      const down = -0.32 + swing.up;
      camera.lookAt(v3(Math.cos(a) * Math.cos(down), Math.sin(down), -Math.sin(a) * Math.cos(down)).add(camera.position));
      return this.lens(tall ? 66 : 54);
    }
    const a = this.camYaw + Math.PI + swing.turn;
    // Near what the drone found, it looks down on both
    this.closeBy = this.call ? follow(this.closeBy, 1 - smoothstep(Math.hypot(this.call.at.x - position.x, this.call.at.z - position.z), 13, 34), 1.2, dt) : 0;
    const up = clamp(0.34 + swing.up + this.closeBy * 0.42, -0.1, 1.35);
    const away = (tall ? 18.5 : 13.6) * swing.away * (1 + this.closeBy * 0.35);
    const eye = v3(Math.cos(a) * Math.cos(up), Math.sin(up), -Math.sin(a) * Math.cos(up)).multiplyScalar(away).add(position);
    const ahead = 4.2 * Math.cos(clamp(swing.turn, -Math.PI, Math.PI)) ** 2;
    const aim = v3(Math.cos(this.camYaw) * ahead, -0.9, -Math.sin(this.camYaw) * ahead).add(position);
    if (this.call) aim.lerp(this.call.at, this.closeBy * 0.5);
    if (shot > 0) {
      const wide = tall ? 1.45 : 1;
      const [turn, far] = [SHOT.turn.at(this.t), SHOT.away.at(this.t) * wide];
      const from = v3(PAD.x + Math.cos(turn) * far, SHOT.up.at(this.t), PAD.z + Math.sin(turn) * far);
      const look = v3(PAD.x, Math.max(SHOT.look.at(this.t), position.y), PAD.z);
      eye.lerp(from, shot);
      aim.lerp(look, shot);
    }
    eye.y = Math.max(0.9, eye.y);
    camera.position.copy(eye);
    camera.lookAt(aim);
    this.lens(lerp(tall ? 54 : 46, 40, shot));
  }

  /** The searchlight follows the pointer. When nobody points, it looks at the nearest building by itself. */
  private shineDown(dt: number) {
    const { heli, camera, world } = this;
    const { position } = heli.group;
    // Close to its own hatch it needs no light
    const on = !this.lit || this.at === 'down' ? 0 : this.at === 'home' ? smoothstep(position.y, 6, 12) : 1;
    const from = heli.group.localToWorld(heli.nose.clone());
    const wish = v3();
    let nearest: World['buildings'][number] | null = null;
    let best = 1e9;
    for (const b of world.buildings) {
      const ahead = v3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).multiplyScalar(7).add(position);
      const far = Math.hypot(b.group.position.x - ahead.x, b.group.position.z - ahead.z) - Math.max(...b.reach) * 0.4;
      if (far < best) [best, nearest] = [far, b];
    }
    const pointed = this.at === 'ride' && this.s - this.pointer.at < 7;
    if (pointed) {
      const ray = v3(this.pointer.x, this.pointer.y, 0.5).unproject(camera).sub(camera.position).normalize();
      const far = ray.y < -0.02 ? Math.min(80, (camera.position.y - 1.5) / -ray.y) : 80;
      wish.copy(camera.position).addScaledVector(ray, far);
    } else if (this.call) {
      // Near enough, the light finds it by itself
      const { at } = this.call;
      if (Math.hypot(at.x - position.x, at.z - position.z) < 19) wish.copy(at);
      else wish.copy(position).add(v3(Math.cos(this.yaw) * 13, -position.y, -Math.sin(this.yaw) * 13));
    } else if (nearest && best < 24 && this.at === 'ride') {
      wish.copy(nearest.group.position).setY(nearest.group.position.y + Math.min(nearest.height * 0.45, 5));
      // It moves slowly over the walls
      wish.x += Math.sin(this.s * 0.6) * nearest.reach[0] * 0.22;
      wish.z += Math.cos(this.s * 0.47) * nearest.reach[1] * 0.22;
    } else if (this.at === 'home' && Math.hypot(position.x - PAD.x, position.z - PAD.z) < 16) {
      wish.set(PAD.x, 0, PAD.z);
    } else wish.copy(position).add(v3(Math.cos(this.yaw) * 9, -position.y, -Math.sin(this.yaw) * 9));
    const reach = wish.clone().sub(from);
    if (reach.length() > 34) wish.copy(from).add(reach.setLength(34));
    this.spot.lerp(wish, 1 - Math.exp(-dt * (pointed ? 7 : 1.8)));
    const way = this.spot.clone().sub(from);
    const long = way.length();
    way.normalize();
    const angle = 0.15;
    searchlight.uBeam.value = follow(searchlight.uBeam.value, on, 5, dt);
    searchlight.uBeamAt.value.copy(from);
    searchlight.uBeamWay.value.copy(way);
    searchlight.uBeamWide.value = Math.cos(angle);
    this.cone.visible = searchlight.uBeam.value > 0.01;
    this.cone.position.copy(from);
    this.cone.quaternion.setFromUnitVectors(v3(0, -1, 0), way);
    const drawn = Math.min(long * 1.05, 30);
    this.cone.scale.set(Math.tan(angle) * drawn, drawn, Math.tan(angle) * drawn);
    this.cone.material.uniforms.power!.value = 0.2 * searchlight.uBeam.value;
    // What the light is on now, once it has rested there for a moment
    if (this.at !== 'ride' || this.call) return;
    let here: World['buildings'][number] | null = null;
    for (const b of world.buildings) {
      if (b.place.nightOnly) continue;
      const [x, z] = [this.spot.x - b.group.position.x, this.spot.z - b.group.position.z];
      const a = b.group.rotation.y;
      const [u, w] = [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];
      if (Math.abs(u) < b.reach[0] / 2 + 1 && Math.abs(w) < b.reach[1] / 2 + 1) here = b;
    }
    this.overFor = here && here.place.id !== this.over ? this.overFor + dt : 0;
    if (here && this.overFor > 0.55 && this.t > 3.5) {
      this.over = here.place.id;
      this.overFor = 0;
      this.say('In the searchlight', here.place.name, document.querySelector(`[data-article="${here.place.id}"] .summary`)?.textContent ?? '');
    }
  }

  private land() {
    if (this.at !== 'ride') return;
    this.nose = false;
    this.eyes();
    this.swingTo = { turn: round(this.swing.turn) * 0.2, up: 0, away: 1 };
    this.go('home');
  }

  private back() {
    if (this.ending) return;
    if (this.at === 'rise') this.t = Math.max(this.t, RISE.cut);
    else if (this.at === 'up') this.hurry();
    else void this.end();
  }

  /** Fades out and gives the city back. */
  private async end() {
    if (this.ending) return;
    this.ending = true;
    $('nightjar-veil').classList.add('is-on');
    this.voice?.level(0, 0.4);
    await wait(this.world.still ? 0 : 430);
    this.leave();
  }

  /* ---------- the visitor ---------- */

  private act = () => (this.call ? void this.end() : this.at === 'ride' ? this.land() : this.at === 'range' ? this.range?.start() : this.takeOff());
  private eyes() {
    this.page.querySelectorAll<HTMLElement>('[data-seat]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.seat === 'nose') === this.nose)));
  }

  private listen() {
    const stop = new AbortController();
    this.stops.push(() => stop.abort());
    const with_ = { signal: stop.signal };
    this.nameThings();
    $('nightjar-act').addEventListener('click', this.act, with_);
    $('nightjar-leave').addEventListener('click', () => this.back(), with_);
    $('nightjar-range').addEventListener('click', () => this.takeOff('range'), with_);
    this.hands(with_);
    this.page.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-look], [data-paint], [data-seat], [data-load]');
      if (!b) return;
      this.voice?.click();
      if (b.dataset.look) this.show(b.dataset.look as View);
      if (b.dataset.paint) {
        this.heli.wear(+b.dataset.paint);
        if (this.view !== 'render') this.show('render');
        this.page.querySelectorAll<HTMLElement>('[data-paint]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      }
      if (b.dataset.load) {
        const on = this.range?.pack(b.dataset.load);
        this.page.querySelectorAll<HTMLElement>('[data-load]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.load === on)));
      }
      if (b.dataset.seat) {
        this.nose = b.dataset.seat === 'nose';
        Object.assign(this.swingTo, { turn: 0, up: 0 });
        this.eyes();
      }
    }, with_);
    this.eyes();
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') this.part ? this.pick(null) : this.at === 'ride' && !this.call ? this.land() : this.back();
      else if (e.key === 'Tab') {
        const all = [...this.page.querySelectorAll<HTMLElement>('button')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
        const on = all.indexOf(document.activeElement as HTMLElement);
        if (on >= 0 && (e.shiftKey ? on > 0 : on < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else if (!(this.call ?? this.range)?.key(e, true)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, { capture: true, ...with_ });

    const fingers = new Map<number, { x: number; y: number }>();
    let [travelled, apart] = [0, 0];
    const point = (e: PointerEvent) => Object.assign(this.pointer, { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2, at: this.s });
    this.surface.addEventListener('pointerdown', (e) => {
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.surface.setPointerCapture(e.pointerId);
      travelled = apart = 0;
    }, with_);
    this.surface.addEventListener('pointermove', (e) => {
      const from = fingers.get(e.pointerId);
      if (!from) return void (e.pointerType === 'mouse' && point(e));
      const [dx, dy] = [e.clientX - from.x, e.clientY - from.y];
      travelled += Math.abs(dx) + Math.abs(dy);
      Object.assign(from, { x: e.clientX, y: e.clientY });
      if (fingers.size > 1) {
        const [a, b] = [...fingers.values()] as [{ x: number; y: number }, { x: number; y: number }];
        const now = Math.hypot(a.x - b.x, a.y - b.y);
        if (apart) this.zoom(apart / now);
        apart = now;
        return;
      }
      const across = Math.min(innerWidth, 1000);
      if (this.at === 'range') return this.range?.drag(dx / across, dy / across);
      if (this.at === 'hangar') {
        this.touched = true;
        this.to.turn += (dx / across) * 4.2;
        this.to.up = clamp(this.to.up + (dy / across) * 3, -0.12, 1.2);
      } else if (this.at === 'ride') {
        this.swingTo.turn -= (dx / across) * 4.2;
        this.swingTo.up = clamp(this.swingTo.up + (dy / across) * 2.6 * (this.nose ? 1 : 1), this.nose ? -0.7 : -0.4, this.nose ? 0.5 : 0.95);
      }
    }, with_);
    for (const type of ['pointerup', 'pointercancel'] as const) this.surface.addEventListener(type, (e) => {
      if (type === 'pointerup' && fingers.size === 1 && travelled < 9) point(e);
      fingers.delete(e.pointerId);
      apart = 0;
    }, with_);
    this.surface.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0012));
    }, { passive: false, ...with_ });
  }

  /** What the hands hold on the range: the weapons, and on a phone a stick and two buttons for up and down. */
  private hands(with_: { signal: AbortSignal }) {
    addEventListener('keyup', (e) => void (this.call ?? this.range)?.key(e, false), with_);
    addEventListener('blur', () => (this.call ?? this.range)?.letGo(), with_);
    const hold = (el: HTMLElement, on: (e: PointerEvent) => void, off: () => void) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        on(e);
      }, with_);
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(type, off, with_);
    };
    this.page.querySelectorAll<HTMLElement>('[data-arm]').forEach((b) => {
      const id = b.dataset.arm as Weapon;
      hold(b, () => this.range?.press(id, true), () => this.range?.press(id, false));
      // A keyboard or a screen reader presses it without a pointer
      b.addEventListener('click', (e) => {
        if (e.detail) return;
        this.range?.press(id, true);
        setTimeout(() => this.range?.press(id, false), 400);
      }, with_);
    });
    this.page.querySelectorAll<HTMLElement>('[data-climb]').forEach((b) => hold(b, () => this.range?.thumb({ climb: +b.dataset.climb! }), () => this.range?.thumb({ climb: 0 })));
    const stick = $('range-stick');
    const knob = stick.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      const r = stick.getBoundingClientRect();
      const half = r.width / 2;
      const [x, y] = [(e.clientX - r.left - half) / half, (e.clientY - r.top - half) / half];
      const much = Math.max(1, Math.hypot(x, y));
      knob.style.transform = `translate(${(x / much) * half * 0.6}px, ${(y / much) * half * 0.6}px)`;
      const push = { ahead: -y / much, turn: -x / much };
      if (this.call) this.call.push(push);
      else this.range?.thumb(push);
    };
    hold(stick, move, () => {
      knob.style.transform = '';
      this.call?.push({ ahead: 0, turn: 0 });
      this.range?.thumb({ ahead: 0, turn: 0 });
    });
    stick.addEventListener('pointermove', (e) => stick.hasPointerCapture(e.pointerId) && move(e), with_);
  }

  private zoom(by: number) {
    if (this.at === 'hangar') {
      this.touched = true;
      this.to.away = clamp(this.to.away * by, 6, this.camera.aspect < 1 ? 42 : 27);
    } else if (this.at === 'ride') this.swingTo.away = clamp(this.swingTo.away * by, 0.55, 2.6);
  }

  /* ---------- the picture ---------- */

  resize() {
    const { w, h } = this.world.size();
    this.camera.aspect = w / h;
    this.lens(this.camera.fov);
    this.range?.resize();
  }
  private lens(fov: number) {
    const { w, h } = this.world.size();
    this.camera.fov = fov;
    // The words get a part of the picture to themselves
    const beside = this.at === 'dark' || this.at === 'hangar' || this.at === 'rise';
    if (w > 720) this.camera.setViewOffset(w, h, beside ? -w * 0.07 : 0, beside ? h * 0.02 : 0, w, h);
    else this.camera.setViewOffset(w, h, beside ? w * 0.04 : 0, h * (beside ? 0.17 : 0.13), w, h);
  }

  step(dt: number) {
    this.s += dt;
    this.t += dt;
    this.power = follow(this.power, this.powerTo, this.powerTo > this.power ? 1.1 : 0.7, dt);
    if (['dark', 'hangar', 'rise'].includes(this.at)) this.stepHangar(dt);
    else if (this.at === 'range') this.range?.step(dt);
    else if (this.at !== 'gone') this.stepCity(dt);
    this.heli.move(this.s, dt, { power: this.power, gear: this.gear, lit: this.lit });
    this.heli.eye.rotation.y = Math.sin(this.s * 0.6) * 0.7;
    if (['rise', 'hangar'].includes(this.at)) this.voice?.rotor(this.power, 0);
  }

  draw() {
    if (this.at === 'range') return void this.range?.draw(this.world.renderer);
    const inside = ['dark', 'hangar', 'rise'].includes(this.at);
    this.camera.updateMatrixWorld();
    this.world.renderer.render(inside ? this.hangar.scene : this.world.scene, this.camera);
    const { w, h } = this.world.size();
    this.call?.mark(this.camera, this.heli.group.position, w, h);
    if (!inside) return;
    const on = v3();
    for (const { el, at } of this.marks) {
      on.copy(at).project(this.camera);
      el.style.transform = `translate(${Math.round(((on.x + 1) / 2) * w)}px, ${Math.round(((1 - on.y) / 2) * h)}px) translate(-50%, -50%)`;
      el.classList.toggle('is-off', on.z > 1 || Math.abs(on.x) > 0.96 || Math.abs(on.y) > 0.92);
    }
  }

  stop() {
    this.at = 'gone';
    this.stops.forEach((f) => f());
    this.page.hidden = true;
    $('nightjar-veil').classList.remove('is-on');
    $('nightjar-names').replaceChildren();
    searchlight.uBeam.value = 0;
    this.world.scene.remove(this.heli.group, this.pad.group, this.cone);
    this.range?.dispose();
    this.heli.dispose();
    this.hangar.dispose();
    this.pad.dispose();
    this.cone.geometry.dispose();
    this.cone.material.dispose();
    this.shine.dispose();
    this.voice?.close();
    this.sound.space(false);
    this.world.renderer.shadowMap.needsUpdate = true;
  }
}
