import * as THREE from 'three';
import { BASE, EVENTS, PLANES, STOPS, type Plane } from '../../blackbird';
import { photos, stamp, stamps, keepPhoto } from './case';
import type { Cockpit } from './cockpit';
import { Globe } from './globe';
import { SCENES, type PlaceId, type Scenery } from './places';
import { Follow, push, soft } from './smooth';
import { buildMissile, buildTanker, MOUTH, type Missile, type Tanker } from './tanker';
import type { Voice } from './voice';
import { GOLD, type World } from './world';

/*
 * The flight round the world, from the moment it is above the clouds. It never cuts: the jet goes into a cloud, the world
 * is changed while everything is white, and it comes out somewhere else. It cruises at Mach 2, breaks away with a bang when a
 * place is chosen, and in the middle of the cloud the way there is shown from space. It slows down again when that place comes out of the cloud. The camera keeps its own slow movement all the time.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, degToRad, lerp } = THREE.MathUtils;
export type Eye = 'outside' | 'cockpit' | 'satellite';
type Doing = 'cruise' | 'place' | 'leg' | 'fuel' | 'missile';
type Goal = PlaceId | 'fuel' | 'home';

/** Into the cloud, the least time in it, and out again, in seconds. */
const [IN, HOLD, OUT] = [2.7, 1.1, 3];
/** With the rush it takes longer: the bang, when the cloud comes, and when everything is white. */
const RUSH = { bang: 1.8, mist: 3.1, in: 4.8 } as const;
/** The way seen from space: how it opens and how it closes again, in seconds. */
const MAP = { open: 1.7, shut: 1.5, rest: 0.35 } as const;
/** The speed between two places' worth of clouds, and how gently it slows down, in seconds. */
const CRUISE = 2;
const EASE = 1.9;
/** How fast the camera wanders round the jet, in degrees a second. */
export const DRIFT = 0.9;
/** The pilot's eyes, in the jet's own place. */
const SEAT = new THREE.Vector3(-9.75, 1.02, 0);
/** How far each place has already gone by when somebody arrives, so that there is something to see ahead. */
const START: Record<PlaceId, number> = { himalayas: 1500, sahara: 6000, aurora: 5000, tokyo: -3500, arctic: 8800, space: 0 };

export interface Crew {
  plane: Plane;
  world: World;
  renderer: THREE.WebGLRenderer;
  cockpit: () => Cockpit;
  camera: THREE.PerspectiveCamera;
  inner: THREE.PerspectiveCamera;
  voice: () => Voice | null;
  radio(text: string): void;
  /** Something else is on the screen now, and so are its words. */
  changed(): void;
  still: boolean;
  tall: () => number;
}

export class Flight {
  doing: Doing = 'cruise';
  place: PlaceId | null = null;
  eye: Eye = 'outside';
  /** Set when it has reached the clouds over the city. */
  private goal: Goal | null = null;
  private then: PlaceId | null = null;
  private t = 0;
  /** Runs on without a break, also when another chapter begins, so that waves, lights and flames never start again. */
  private clock = 0;
  /** It has just come out of the cloud, which still thins out. */
  private clearing = false;
  private legs = 0;
  private met = { fuel: false, missile: false };
  /** While everything is white: has the next place been asked for, and is it there? */
  private asked = false;
  private ready = false;
  private readyAt = 0;
  /** This leg has the rush, the bang has been heard, and the cloud has begun to open. */
  private rush = false;
  private banged = false;
  private opened = false;
  /** The Earth from space, whether it is ready for this leg, when it was opened, and when the next place may come. */
  private globe: Globe | null = null;
  private mapped = false;
  private mapAt = -1;
  private mapEnd = 0;
  /** The last place on the map. */
  private past: { id?: PlaceId; name: string; at: readonly [number, number] } = BASE;
  private pace = new Follow(CRUISE);
  private feet = new Follow(80000);
  private scenery: Scenery | null = null;
  private yaw = new Follow(138);
  private up = new Follow(13);
  private away = new Follow(46);
  private lens = new Follow(45);
  private roll = new Follow(0);
  private speed = new Follow(950);
  private heat = new Follow(0);
  private warm = new Follow(0.6);
  private power = new Follow(1);
  private mid = [0, 0, 0].map((x) => new Follow(x)) as [Follow, Follow, Follow];
  private drift = 0;
  private tint = new THREE.Color(1, 0.84, 0.68);
  private from = new THREE.Color(1, 0.84, 0.68);
  private to = new THREE.Color(1, 0.84, 0.68);
  private seated = false;
  private blink = 0;
  private look = new THREE.Vector3();
  private at = new THREE.Vector3();

  private tanker: Tanker | null = null;
  private side = [new Follow(9), new Follow(-6)] as const;
  private wish = { z: 9, y: -6 };
  private held = 0;
  private tank = 0;
  private keys = new Set<string>();

  private missile: Missile | null = null;
  private throttle = new Follow(0.35);
  private lead = 0;
  private beep = 0;
  private won = 0;
  private closed = false;

  constructor(private crew: Crew) {
    // Where the climb has left the camera
    const buttons = STOPS.map((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.stop = s.id;
      b.textContent = s.name;
      b.addEventListener('click', () => this.fly(s.id));
      return b;
    });
    $('bird-stops').replaceChildren(...buttons);
    this.mark();
  }

  /** Takes over the camera from the climb. */
  begin(yaw: number, up: number, away: number, lens: number, clock: number) {
    this.clock = clock;
    // It goes on round the jet at the pace of the climb
    this.drift = yaw - 138;
    this.yaw.set(yaw, DRIFT);
    this.up.set(up);
    this.away.set(away);
    this.lens.set(lens);
  }

  /* ---------- where to ---------- */

  get busy() {
    return this.doing === 'leg' || this.doing === 'fuel' || this.doing === 'missile';
  }
  fly(to: PlaceId) {
    if (this.busy || to === this.place) return;
    this.crew.voice()?.tap();
    this.legs++;
    this.then = to;
    if (!this.crew.still && !this.met.missile && this.legs >= 3) return this.startMissile();
    this.leave(!this.crew.still && this.legs >= 2 && this.thirsty ? 'fuel' : to);
  }
  /** Whether the tanker comes now. It flies far below space, so it waits for a trip that has nothing to do with it. */
  private get thirsty() {
    return !this.met.fuel && this.place !== 'space' && this.then !== 'space';
  }
  private leave(goal: Goal) {
    this.goal = goal;
    this.clearing = false;
    this.enter('leg');
    [this.asked, this.ready, this.banged, this.opened, this.mapped] = [false, false, false, false, false];
    [this.mapAt, this.mapEnd] = [-1, 0];
    this.rush = goal !== 'fuel' && !this.crew.still;
    this.from.copy(this.to);
    if (goal === 'fuel') this.crew.radio(EVENTS.low);
    else {
      const stop = STOPS.find((s) => s.id === goal);
      if (stop) this.crew.radio(`${EVENTS.next} ${stop.title}.`);
    }
    // The pictures of the Earth start loading as soon as they will be needed
    if (this.rush) this.globe ??= new Globe(this.crew.renderer, this.crew.plane, $('bird-map'));
    if (this.crew.still) void this.change().then(() => this.arrive());
  }
  private enter(doing: Doing) {
    this.doing = doing;
    this.t = 0;
    this.crew.changed();
    this.mark();
  }
  /** Which places have been seen, and where it is now. */
  private mark() {
    const seen = stamps();
    for (const b of $('bird-stops').children as Iterable<HTMLButtonElement>) {
      const id = b.dataset.stop!;
      b.classList.toggle('is-seen', seen.includes(id));
      b.toggleAttribute('aria-current', id === this.place && !this.busy);
      b.disabled = this.busy;
    }
  }

  /** Everything is white now: one world goes, and the next one comes. */
  private async change() {
    const { world, renderer, camera } = this.crew;
    this.asked = true;
    this.drift = 0;
    // One more picture first, so that the screen really is white while the machine is busy
    await new Promise((done) => setTimeout(done, 60));
    if (this.closed) return;
    const { goal } = this;
    const id = goal && goal !== 'fuel' && goal !== 'home' ? goal : null;
    this.scenery = id ? SCENES[id](world.u, world.map) : null;
    world.visit(this.scenery);
    if (id) world.gone = START[id];
    this.tanker?.group.removeFromParent();
    if (goal === 'fuel') {
      this.tanker ??= buildTanker();
      this.tanker.mirror(world.sky());
      world.scene.add(this.tanker.group);
    }
    const mood = this.scenery?.mood ?? GOLD;
    this.to.set(mood.shade).lerp(new THREE.Color(mood.lit), mood.moon ? 0.35 : 0.8);
    if (this.scenery && !this.scenery.deck && this.scenery.wisp === 0) this.to.setRGB(0.5, 0.62, 0.8);
    if (!this.rush) this.speed.set(this.scenery?.speed ?? (goal === 'fuel' ? 230 : 950));
    await renderer.compileAsync(world.scene, camera).catch(() => null);
    const stop = STOPS.find((s) => s.id === id);
    if (this.rush && stop && this.globe) {
      const mapped = await this.globe.plan({ from: this.past.at, to: stop.at, names: [this.past.name, stop.name], dark: !!mood.moon, space: stop.id === 'space' ? 'up' : this.past.id === 'space' ? 'down' : undefined }, camera).catch(() => false);
      this.mapped = mapped;
      this.past = stop;
    }
    if (this.closed) return;
    this.ready = true;
    this.readyAt = this.t;
  }
  private arrive() {
    const { goal } = this;
    if (goal === 'fuel') {
      this.met.fuel = true;
      Object.assign(this.wish, { z: 9, y: -6 });
      this.side[0].set(9);
      this.side[1].set(-6);
      [this.held, this.tank] = [0, 0];
      this.place = null;
      this.clearing = true;
      this.enter('fuel');
      return;
    }
    if (!goal || goal === 'home') return;
    this.place = goal;
    this.clearing = true;
    stamp(goal);
    this.enter('place');
    this.crew.voice()?.arrive();
    if (stamps().length === STOPS.length && this.legs >= 1 && !this.told) {
      this.told = true;
      setTimeout(() => !this.closed && !this.busy && this.crew.radio(EVENTS.all), 2600);
    }
  }
  private told = stamps().length === STOPS.length;

  /** Nothing but white can be seen now. */
  hidden = false;
  /** Whether the way is seen from space now. */
  get mapping() {
    return this.doing === 'leg' && this.mapAt >= 0 && this.t < this.mapEnd;
  }
  /** Ends the tanker, the missile or the way over the map. */
  skip() {
    if (this.mapping) this.mapEnd = Math.min(this.mapEnd, this.t + MAP.shut);
    else if (this.doing === 'fuel') this.fuelled();
    else if (this.doing === 'missile') this.escaped();
  }

  /* ---------- the views ---------- */

  see(eye: Eye) {
    if (eye === this.eye) return;
    this.crew.voice()?.tap();
    this.eye = eye;
    this.crew.changed();
  }

  /** What is on the screen now, small enough to keep. */
  photo(canvas: HTMLCanvasElement) {
    const { place } = this;
    if (!place || this.doing !== 'place') return null;
    const c = document.createElement('canvas');
    [c.width, c.height] = [720, 428];
    const k = Math.max(c.width / canvas.width, c.height / canvas.height);
    const [w, h] = [c.width / k, c.height / k];
    // The drawing has to be fresh, because the browser clears it after showing it
    this.draw(0, { x: 0, y: 0 }, true);
    c.getContext('2d')!.drawImage(canvas, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h, 0, 0, c.width, c.height);
    const src = c.toDataURL('image/webp', 0.72);
    keepPhoto(place, src);
    return { src, stop: STOPS.find((s) => s.id === place)!, count: Object.keys(photos()).length };
  }

  /* ---------- the tanker ---------- */

  /** A finger or the mouse moves the jet. Says whether it was for that. */
  steer(dx: number, dy: number) {
    if (this.doing !== 'fuel' || this.tank > 0) return false;
    this.wish.z = clamp(this.wish.z - dx * 26, -14, 14);
    this.wish.y = clamp(this.wish.y - dy * 26, -10, 3);
    return true;
  }
  key(name: string, down: boolean) {
    if (!name.startsWith('Arrow') || (this.doing !== 'fuel' && this.doing !== 'missile')) return false;
    down ? this.keys.add(name) : this.keys.delete(name);
    return true;
  }
  private drawFuel(step: number) {
    const { voice } = this.crew;
    const { t, wish, side, keys } = this;
    if (!this.tank) {
      const go = 6 * step;
      wish.z += ((keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0)) * go;
      wish.y = clamp(wish.y + ((keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0)) * go, -10, 3);
      // Whoever doesn't manage it gets a little help, and more as time goes on
      const help = clamp((t - 14) / 10, 0, 1) * 0.9 * step;
      wish.z -= wish.z * help;
      wish.y -= wish.y * help;
    } else {
      wish.z -= wish.z * Math.min(1, step * 3);
      wish.y -= wish.y * Math.min(1, step * 3);
    }
    // The air is never quite still
    const rough = this.tank ? 0.05 : 0.32;
    const z = side[0].to(wish.z + rough * Math.sin(t * 1.3), 0.7, step);
    const y = side[1].to(wish.y + rough * Math.sin(t * 1.9 + 1), 0.7, step);
    const off = Math.hypot(z, y);
    const good = off < 1.25;
    if (!this.tank) {
      this.held = clamp(this.held + (good ? step : -step * 1.5), 0, 1.7);
      if (this.held >= 1.7) {
        this.tank = 0.001;
        voice()?.contact();
        this.crew.radio(EVENTS.contact);
        this.crew.changed();
      }
    } else {
      this.tank = Math.min(1, this.tank + step / 5.5);
      if (this.tank >= 1) return this.fuelled();
    }
    $('bird-gauge').style.setProperty('--full', String(this.tank || this.held / 1.7));
    $('bird-gauge').classList.toggle('is-good', good);
  }
  private fuelled() {
    this.crew.voice()?.clunk();
    this.crew.radio(EVENTS.full);
    this.leave(this.then!);
  }

  /* ---------- the missile ---------- */

  private startMissile() {
    this.met.missile = true;
    this.clearing = false;
    this.missile ??= buildMissile();
    this.crew.world.scene.add(this.missile.group, this.missile.smoke);
    this.throttle.set(0.35);
    $<HTMLInputElement>('bird-lever').value = '35';
    [this.lead, this.beep, this.won] = [330, 0, 0];
    this.see('outside');
    this.enter('missile');
    this.crew.radio(EVENTS.missile);
    $('bird-lever').focus({ preventScroll: true });
  }
  private drawMissile(step: number) {
    const { voice } = this.crew;
    const lever = $<HTMLInputElement>('bird-lever');
    if (this.keys.size) lever.value = String(clamp(+lever.value + ((this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('ArrowDown') ? 1 : 0)) * 70 * step, 0, 100));
    let push = +lever.value / 100;
    if (this.won) push = 1;
    // The pilot does it if nobody else will
    else if (this.t > 11) lever.value = String(Math.min(100, +lever.value + 80 * step));
    const power = this.throttle.to(push, 0.6, step);
    // It comes closer at first, and falls behind once the jet is faster
    const gain = this.won ? 95 + (this.t - this.won) * 60 : lerp(-105, 90, power);
    this.lead = Math.max(46 + 5 * Math.sin(this.t * 3), this.lead + gain * step * (gain < 0 ? clamp(this.lead / 200, 0.4, 1.2) : 1));
    this.beep -= step;
    if (this.beep <= 0 && !this.won) {
      voice()?.warn();
      this.beep = clamp(this.lead / 700, 0.16, 0.8);
    }
    if (!this.won && this.t > 4 && power > 0.86 && this.lead > 115) {
      this.won = this.t;
      this.crew.radio(EVENTS.away);
      this.crew.changed();
    }
    if (this.won && this.t > this.won + 3.4) this.escaped();
  }
  private path = (t: number, into: THREE.Vector3) => {
    const fall = this.won ? Math.max(0, t - this.won) : 0;
    // It curves up behind the jet from below
    const low = 5 + this.lead * 0.07 + fall ** 2 * 14;
    return into.set(18 + this.lead, -low + 3 * Math.sin(t * 2.1), 5 * Math.sin(t * 0.9) + 21 + this.lead * 0.07);
  };
  private escaped() {
    this.missile?.group.removeFromParent();
    this.missile?.smoke.removeFromParent();
    this.leave(this.thirsty ? 'fuel' : this.then!);
  }

  /* ---------- pictures ---------- */

  /** Flies back into the clouds. How white it is comes from outside, because the city's own film goes on from there. */
  home = 0;
  homeTint = new THREE.Color();

  draw(step: number, turn: { x: number; y: number }, plain = false) {
    const { world, renderer, camera, inner, still } = this.crew;
    const tall = this.crew.tall();
    if (!plain) this.t += step;
    if (!plain) this.clock += step;
    const { t, doing, clock } = this;
    if (doing === 'fuel') this.drawFuel(step);
    else if (doing === 'missile') this.drawMissile(step);

    /* The cloud between two places */
    let mist = 0;
    const into = this.rush ? RUSH.in : IN;
    if (this.doing === 'leg') {
      if (!this.asked && this.t >= into) void this.change();
      const out = this.ready ? this.t - Math.max(this.readyAt, into + HOLD, this.mapEnd ? this.mapEnd + MAP.rest : 0) : -1;
      mist = still ? 0 : this.ready ? 1 - soft(out, 0, OUT) : soft(this.t, this.rush ? RUSH.mist : 0.3, into - 0.05);
      this.tint.copy(this.from).lerp(this.to, this.ready ? soft(this.t - this.readyAt, 0, Math.max(0.5, into + HOLD - this.readyAt)) : 0);
      if (this.rush && out > 0 && !this.opened) {
        // It comes out fast and slows down. What it covers meanwhile is taken off, so that the place is seen from the right spot
        this.opened = true;
        const cruise = this.scenery?.speed ?? 950;
        this.speed.set(this.dash(cruise));
        world.gone = START[this.goal as PlaceId] - (this.dash(cruise) - cruise) * EASE;
      }
      if (!still && out > OUT * 0.62) this.arrive();
    } else if (!still) {
      mist = this.clearing ? 1 - soft(this.t + OUT * 0.62, 0, OUT) : 0;
    }
    if (this.home) {
      mist = Math.max(mist, this.home);
      this.tint.copy(this.homeTint);
    }

    /* The way there, from space */
    this.hidden = mist > 0.995 && !this.mapping;
    if (this.doing === 'leg' && this.ready && this.mapped && this.mapAt < 0 && t >= into + 0.3) {
      this.mapAt = t;
      this.mapEnd = t + this.globe!.long;
      this.crew.changed();
    }
    const map = this.mapping;
    if (this.mapAt >= 0 && !map && this.mapped) {
      this.mapped = false;
      this.globe!.hide();
      this.crew.changed();
    }

    /* The jet */
    const cruising = this.scenery?.speed ?? (this.tanker?.group.parent ? 230 : 950);
    const leaving = this.doing === 'leg' && !this.ready;
    /** From the moment of the bang until the next place opens. */
    const rushing = this.rush && this.doing === 'leg' && this.t >= RUSH.bang && !this.opened;
    if (rushing && !this.banged) {
      this.banged = true;
      this.crew.voice()?.boom();
    }
    const gather = this.rush && leaving ? soft(this.t, 0.2, RUSH.bang) : 0;
    const fast = this.doing === 'missile' ? cruising * lerp(0.8, 1.5, this.throttle.now) : rushing ? this.dash(cruising) : leaving ? cruising * 1.25 : cruising;
    const speed = this.speed.to(fast, rushing ? 0.9 : this.opened ? EASE : 1.4, step) * (1 - 0.5 * this.home);
    const bank = this.doing === 'leg' ? (leaving ? 0.34 : -0.12) : this.doing === 'missile' ? 0.3 * Math.sin(t * 0.9) : this.doing === 'fuel' ? 0 : 0.05 * Math.sin(clock * 0.33);
    const roll = this.roll.to(this.eye === 'satellite' ? bank * 0.3 : bank, 1.5, step);
    const beside = !!this.tanker?.group.parent;
    const fuel = this.doing === 'fuel' || (this.doing === 'leg' && beside && !(this.rush && this.t > 0.2));
    const power = this.power.to(fuel ? 0.12 : this.doing === 'missile' ? 0.35 + 0.95 * this.throttle.now : rushing ? 1.75 : gather ? 0.62 + 0.5 * gather : 0.62, rushing ? 0.45 : 0.8, step);
    const { top } = PLANES[this.crew.plane];
    const mach = fuel ? 0.82 : this.doing === 'missile' ? lerp(CRUISE, top, this.throttle.now) : rushing ? top : CRUISE + 0.2 * gather;
    this.pace.to(mach, still ? 0.001 : rushing ? 0.95 : 1.5, still ? 1 : step);
    this.feet.to(beside && !this.rush ? 25000 : (this.scenery?.high ?? 80000), still ? 0.001 : 1.2, still ? 1 : step);
    /** How much faster than usual it is, from 0 to 1. */
    const surge = clamp((this.pace.now - CRUISE - 0.25) / (top - CRUISE - 0.25), 0, 1);
    world.holder.rotation.set(roll, 0, -0.03 + 0.14 * this.home);
    if (beside && this.rush && this.doing === 'leg') {
      // Down and away from under the tanker, which falls behind at once
      this.side[0].to(0, 0.9, step);
      this.side[1].to(-7, 0.9, step);
    }
    world.holder.position.set(0, beside ? this.side[1].now : 0, beside ? this.side[0].now : 0);
    const heat = this.heat.to(this.eye === 'satellite' ? 1 : 0, 0.7, step);
    const { voice } = this.crew;
    // So far away there is hardly anything to hear
    this.hush.to(map ? 1 : 0, 0.9, step);
    voice()?.fly(0.5 * (0.4 + 0.6 * power) * (1 - 0.6 * this.home) * (1 - 0.72 * this.hush.now), Math.min(1.4, 0.65 * (fuel ? 0.5 : 1) + 0.7 * surge));

    if (this.tanker?.group.parent) {
      const off = Math.hypot(this.side[0].now, this.side[1].now);
      const sway = 0.25 * Math.sin(clock * 0.7);
      const out = this.doing === 'fuel' && this.tank > 0 ? 1 : 0;
      this.boom.to(out, 0.5, step);
      this.tanker.set(this.at.set(MOUTH.x, MOUTH.y + sway * (1 - this.boom.now), MOUTH.z), lerp(0.1, 1, this.boom.now), off < 1.25, 0);
      const late = this.rush && this.doing === 'leg' ? Math.max(0, this.t - RUSH.bang + 0.2) : 0;
      this.tanker.group.position.x += 30 * late + 130 * late ** 2;
      this.tanker.group.position.y += 40 * late + 70 * late ** 2;
    }

    /* The camera */
    const v = this.scenery?.view ?? [138, 13, 46];
    this.drift += step * (this.doing === 'place' || this.doing === 'cruise' ? DRIFT : 0);
    let goal = { yaw: v[0] + this.drift, up: v[1], away: v[2], lens: 45, slow: 2.2, mid: [0, 0, 0] };
    if (leaving) goal = { ...goal, yaw: this.yaw.now, up: 9, away: 42 };
    // It gathers its strength close by, and then it leaves the camera behind for a moment
    if (this.rush && leaving) {
      const left = soft(this.t, RUSH.bang - 0.15, RUSH.bang + 1.1);
      goal = { ...goal, away: lerp(40, 66, left), lens: lerp(43, 56, left), slow: 1.1 };
    }
    if (fuel) goal = { yaw: 180, up: 19, away: 48, lens: 49, slow: 1.7, mid: [-9, 4.4, 0] };
    if (this.doing === 'fuel' && this.tank > 0) goal = { yaw: 220, up: 8, away: 54, lens: 44, slow: 2.6, mid: [-12, 4, 0] };
    if (this.doing === 'missile') goal = { yaw: this.won ? 24 : 15, up: 12, away: 66, lens: 44, slow: 3, mid: [24, -5, -5] };
    if (this.eye === 'satellite') goal = { ...goal, up: 87, away: 210, lens: fuel ? 24 : 17, slow: 1.5, mid: fuel ? [-12, 0, 0] : [0, 0, 0] };
    // The short way round
    goal.yaw += Math.round((this.yaw.now - goal.yaw) / 360) * 360;
    const time = still ? 0.001 : goal.slow;
    const s = still ? 1 : step;
    const [yaw, up, away] = [this.yaw.to(goal.yaw, time, s), this.up.to(goal.up, time, s), this.away.to(goal.away, time, s) * (1 + 0.6 * tall)];
    const lens = this.lens.to(goal.lens, time, s) + 8 * tall;
    this.mid.forEach((m, i) => m.to(goal.mid[i]!, time, s));
    const a = degToRad(yaw) - turn.x * 0.8;
    const e = clamp(degToRad(up) + turn.y * 0.8, this.scenery || fuel ? -0.12 : -0.35, 1.53);
    this.look.set(this.mid[0].now, this.mid[1].now, this.mid[2].now);
    const after = this.doing === 'leg' && this.rush ? this.t - RUSH.bang : -1;
    // The bang is one push from below, not a shake
    const kick = still ? 0 : 0.5 * push(after, 0.42);
    this.at.set(-Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)).multiplyScalar(away).add(this.look);
    this.at.y += kick;

    if (this.missile?.group.parent) {
      this.missile.set(t, this.path, speed, this.won ? 1 - soft(t, this.won + 0.4, this.won + 1.4) : 1, this.smoke.copy(world.u.uShade.value).lerp(world.u.uLit.value, 0.7), 1 - heat * 0.6, this.at);
    }

    const { scenery } = this;
    world.set({
      t: clock, step, speed: speed * (still ? 0.05 : 1), mist: clamp(mist, 0, 1), tint: this.tint,
      wisp: Math.max(scenery?.wisp ?? 0.28, Math.max(mist, 0.5 * surge) * (scenery?.wisp === 0 ? 0 : 1)), deck: scenery ? scenery.deck : -800,
      cone: (1 - heat) * (this.seated || !this.rush || this.doing !== 'leg' || this.ready ? 0 : soft(this.t, 0.5, RUSH.bang) * (0.94 + 0.06 * Math.sin(this.t * 9))), burst: soft(after, 0, 1.1), power,
      warm: this.warm.to(fuel ? 0 : 0.6 + surge * (this.crew.plane === 'darkstar' ? 1.5 : 0.7), still ? 0.001 : 0.8, still ? 1 : step), heat,
    });

    /* Into the cockpit and out of it behind a short flash of the glass */
    const wants = this.eye === 'cockpit';
    if (wants !== this.seated) {
      this.blink = Math.min(1, this.blink + (still ? 1 : step * 3.4));
      if (this.blink >= 1) this.seated = wants;
    } else this.blink = Math.max(0, this.blink - (still ? 1 : step * 2.4));
    $('bird-glint').style.opacity = this.blink.toFixed(3);

    renderer.clear();
    if (map) {
      const since = t - this.mapAt;
      const cover = Math.max(1 - soft(since, 0, MAP.open), soft(t, this.mapEnd - MAP.shut, this.mapEnd - 0.05));
      return this.globe!.draw(since, cover, this.to, camera, tall);
    }
    if (this.seated) {
      const cockpit = this.crew.cockpit();
      const { holder } = world;
      holder.updateMatrixWorld();
      const eye = holder.localToWorld(this.at.copy(SEAT));
      this.head.setFromEuler(this.nod.set(-0.1 + turn.y * 0.8, Math.PI / 2 + turn.x * 0.8, 0, 'YXZ')).premultiply(holder.quaternion);
      for (const c of [camera, inner]) {
        c.clearViewOffset();
        c.position.copy(eye);
        c.quaternion.copy(this.head);
        c.fov = 62 + 22 * tall + (c === camera ? 9 * surge : 0);
        c.updateProjectionMatrix();
        c.updateMatrixWorld();
      }
      const jet = holder.children[0]!;
      jet.visible = false;
      renderer.render(world.scene, camera);
      jet.visible = true;
      cockpit.group.position.copy(eye);
      cockpit.group.quaternion.copy(holder.quaternion).multiply(this.quarter);
      Object.assign(cockpit.state, { mach: this.mach, top, high: this.high, power: Math.min(1, power), roll, pitch: 0 });
      const mood = scenery?.mood ?? GOLD;
      const way = this.at.copy(world.u.uWay.value).multiplyScalar(4).add(eye);
      cockpit.set(t, (mood.moon ? 0.16 : 0.85) * (1 - mist * 0.3), this.light.set(mood.sun), way);
      renderer.clearDepth();
      renderer.render(cockpit.scene, inner);
      return;
    }
    camera.near = 2;
    camera.far = 600000;
    camera.position.copy(this.at);
    camera.up.set(0, 1, 0);
    camera.lookAt(this.look);
    camera.fov = lens;
    // The words take the lower left corner, or the lower part of a phone
    const w = innerWidth;
    this.shift.to(this.eye === 'satellite' || this.busy ? 0 : 1, 1.2, s);
    camera.setViewOffset(w, innerHeight, -w * 0.05 * this.shift.now * (1 - tall), innerHeight * 0.1 * tall * this.shift.now, w, innerHeight);
    camera.updateMatrixWorld();
    renderer.render(world.scene, camera);
  }
  private boom = new Follow(0);
  private hush = new Follow(0);
  private shift = new Follow(0);
  private smoke = new THREE.Color();
  private light = new THREE.Color();
  private head = new THREE.Quaternion();
  private nod = new THREE.Euler();
  private quarter = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);

  /** How fast everything goes by during the rush. */
  private dash(cruise: number) {
    return cruise * (this.crew.plane === 'darkstar' ? 5 : 3) + 500;
  }
  get mach() {
    return this.pace.now;
  }
  get high() {
    return Math.round(this.feet.now / 1000) * 1000;
  }
  /** What the tank says while it fills. */
  get filling() {
    return this.tank > 0;
  }
  get escapedIt() {
    return this.won > 0;
  }

  close() {
    this.closed = true;
    this.tanker?.group.removeFromParent();
    this.tanker?.dispose();
    this.missile?.group.removeFromParent();
    this.missile?.smoke.removeFromParent();
    this.missile?.dispose();
    this.globe?.dispose();
    $('bird-stops').replaceChildren();
    $('bird-glint').style.opacity = '';
  }
}
