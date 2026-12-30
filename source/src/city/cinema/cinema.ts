import * as THREE from 'three';
import { FILMS_AT } from '../../cinema';
import { LIGHT, letGo } from '../massing';
import { keepSound, type Sound } from '../sound';
import { buildHall, EYE, floor, MINE, ROWS, SCREEN, type Hall } from './hall';
import { LEADER, Reel } from './reel';
import type { Film } from '../../cinema';
import type { Voice } from './voice';

/*
 * An evening at the cinema: down the aisle, into the best seat, the lights go out row by row, the curtain opens,
 * 3, 2, 1, the film, the credits, and the lights come on again. Everything before and after the film follows one clock.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, lerp } = THREE.MathUtils;
const ease = (t: number) => t ** 3 * (t * (t * 6 - 15) + 10);
const soft = (v: number, from: number, to: number) => ease(clamp((v - from) / (to - from), 0, 1));
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** When everything happens before the film, in seconds after the doors. */
const CUES = { walk: [0, 5.6], sit: [5, 7], dim: 6.7, row: 0.5, curtain: [8.7, 11.9], beam: 11.5, leader: 12, film: 12 + LEADER } as const;
/** Someone who already sits there starts here. */
const SEATED = 6.4;
/** How long the lights and the curtain take after the film. */
const AFTER = 3.4;

type Part = 'before' | 'film' | 'credits' | 'after';
export type Out = { letter?: boolean } | null;

export class Cinema {
  private page = $('hall');
  private canvas = $<HTMLCanvasElement>('hall-view');
  private veil = $('hall-veil');
  private renderer: THREE.WebGLRenderer | null = null;
  private hall: Hall | null = null;
  private camera = new THREE.PerspectiveCamera(46, 1, 0.08, 60);
  private reel = new Reel();
  private board = new THREE.CanvasTexture(this.reel.canvas);
  private video: HTMLVideoElement | null = null;
  private moving: THREE.VideoTexture | null = null;
  private built: Promise<void> | null = null;
  private film!: Film;
  private part: Part = 'before';
  private s = 0;
  /** Seconds into the film or its credits. */
  private t = 0;
  private last = 0;
  private frameId = 0;
  private done: ((out: Out) => void) | null = null;
  private paused = false;
  private failed = false;
  private leaving = false;
  private close = false;
  private closeness = 0;
  private sideways = matchMedia('(orientation: landscape) and (pointer: coarse) and (max-height: 600px)');
  private turn = { x: 0, y: 0, toX: 0, toY: 0, held: false };
  private pace = { sum: 0, count: 0, ratio: 1 };
  private row = -1;
  private told = new Set<string>();
  private tiny = Object.assign(document.createElement('canvas'), { width: 6, height: 4 }).getContext('2d', { willReadFrequently: true })!;
  private sampled = 0;
  private quiet = 0;

  constructor(private still: boolean, private sound: Sound, private voice: () => Voice | null, private o: { showing(film: string): void }) {
    this.board.colorSpace = THREE.NoColorSpace;
    this.board.generateMipmaps = false;
    this.board.minFilter = THREE.LinearFilter;
    $('hall-leave').addEventListener('click', () => void this.leave(null));
    $('hall-out').addEventListener('click', () => void this.leave(null));
    $('hall-letter').addEventListener('click', () => void this.leave({ letter: true }));
    $('hall-again').addEventListener('click', () => this.play(this.film));
    $('hall-skip').addEventListener('click', () => this.skip());
    $('hall-play').addEventListener('click', () => this.pause(!this.paused));
    $('hall-close').addEventListener('click', () => this.lean(!this.close));
    $('hall-sound').addEventListener('click', () => {
      $('sound').click();
      keepSound(this.sound.on);
      this.hear();
    });
    const bar = $<HTMLInputElement>('hall-time');
    bar.addEventListener('input', () => this.seek(Number(bar.value)));
    addEventListener('keydown', (e) => {
      if (!this.done || e.ctrlKey || e.metaKey || e.altKey) return;
      const on = e.target as Element;
      if (e.key === 'Escape') this.close ? this.lean(false) : void this.leave(null);
      else if (e.key === ' ' && !on.closest?.('button, a, input') && this.part === 'film') this.pause(!this.paused);
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && this.part === 'film' && !on.closest?.('input')) this.seek(this.t + (e.key === 'ArrowRight' ? 5 : -5));
      else if (e.key === 'Tab') {
        this.stir();
        const all = [...this.page.querySelectorAll<HTMLElement>('button, a, input')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
        const at = all.indexOf(document.activeElement as HTMLElement);
        if (at >= 0 && (e.shiftKey ? at > 0 : at < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    for (const type of ['pointermove', 'pointerdown', 'focusin'] as const) this.page.addEventListener(type, () => this.stir());
    addEventListener('resize', () => this.done && this.size());
    // A phone turned sideways shows the film as large as it goes, and turned back it returns to the seat
    this.sideways.addEventListener('change', (e) => this.done && this.part === 'film' && this.lean(e.matches));
    // A film doesn't run on in a tab nobody looks at
    document.addEventListener('visibilitychange', () => document.hidden && this.done && this.part === 'film' && this.pause(true));
    this.listen(this.canvas);
  }

  /** The buttons go away while nobody moves, so nothing lies over the film. */
  private stir() {
    this.quiet = 0;
    this.page.classList.remove('is-quiet');
  }

  private listen(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    let from: { x: number; y: number; id: number; far: number } | null = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (from) return;
      from = { x: e.clientX, y: e.clientY, id: e.pointerId, far: 0 };
      this.turn.held = true;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from.id) return;
      const across = Math.min(innerWidth, 1000);
      from.far += Math.hypot(e.clientX - from.x, e.clientY - from.y);
      this.turn.toX = clamp(this.turn.toX + ((e.clientX - from.x) / across) * 1.8, -1.9, 1.9);
      this.turn.toY = clamp(this.turn.toY + ((e.clientY - from.y) / across) * 1.4, -0.35, 0.7);
      [from.x, from.y] = [e.clientX, e.clientY];
    });
    const release = (tap: boolean) => {
      if (from && tap && from.far < 8 && this.part === 'film') this.pause(!this.paused);
      from = null;
      this.turn.held = false;
    };
    canvas.addEventListener('pointerup', () => release(true));
    canvas.addEventListener('pointercancel', () => release(false));
  }

  /* ---------- in and out ---------- */

  /** Builds the hall and starts to fetch the film, while the ticket is printed. */
  prepare(film: Film) {
    this.fetch(film);
    return (this.built ??= this.build());
  }

  private async build() {
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    this.hall = buildHall();
    await wait(0);
    this.size();
    this.pose(0);
    this.hall.step(0);
    await renderer.compileAsync(this.hall.scene, this.camera);
    renderer.render(this.hall.scene, this.camera);
  }

  /** Nobody went in after all. */
  forget() {
    if (!this.built || this.done) return;
    void this.built.catch(() => null).then(() => !this.done && this.end(null));
  }

  private fetch(film: Film) {
    if (this.film === film && this.video && !this.failed) return;
    this.drop();
    this.film = film;
    this.failed = false;
    this.reel.load(film);
    const v = (this.video = document.createElement('video'));
    // A film from another address may only be painted onto the screen if that address allows it
    v.crossOrigin = 'anonymous';
    v.playsInline = true;
    v.preload = 'auto';
    v.muted = !this.sound.on;
    v.addEventListener('error', () => v === this.video && (this.failed = true));
    v.addEventListener('ended', () => v === this.video && this.part === 'film' && this.roll());
    v.addEventListener('volumechange', () => this.hear());
    v.src = `${__CITY_PREVIEW__ ? FILMS_AT.replace(/^\//, '') : FILMS_AT}${film.file}`;
    this.moving = new THREE.VideoTexture(v);
    this.moving.colorSpace = THREE.NoColorSpace;
  }

  private drop() {
    if (this.video) {
      this.video.pause();
      this.video.removeAttribute('src');
      this.video.load();
    }
    this.moving?.dispose();
    this.video = this.moving = null;
  }

  private async dark(on: boolean) {
    this.veil.hidden = false;
    void this.veil.offsetWidth;
    this.veil.classList.toggle('is-on', on);
    await wait(this.still ? 200 : 620);
    if (!on) this.veil.hidden = true;
  }

  /** `covered` runs when nothing of the city can be seen any more, and `done` when it can be again. */
  async show(film: Film, covered: () => void, done: (out: Out) => void) {
    if (this.still) await this.dark(true);
    this.done = done;
    try {
      await this.prepare(film);
    } catch (error) {
      console.error(error);
      return this.end(null);
    }
    this.sound.space(true, false);
    this.page.hidden = false;
    this.lean(false);
    Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, held: false });
    this.start(this.still ? CUES.film : 0);
    this.size();
    this.last = 0;
    this.draw(0);
    this.frameId = requestAnimationFrame(this.frame);
    if (this.still) {
      covered();
      return void (await this.dark(false));
    }
    await this.page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 620, easing: 'ease-in-out' }).finished.catch(() => null);
    covered();
  }

  /** Another film for someone who is still in their seat. */
  play(film: Film) {
    if (!this.hall || this.leaving) return;
    this.fetch(film);
    this.o.showing(film.id);
    if (this.video) this.video.currentTime = 0;
    this.start(this.still ? CUES.film : SEATED);
  }

  private start(at: number) {
    this.s = at;
    this.t = 0;
    this.paused = false;
    this.row = -1;
    this.told.clear();
    this.leaving = false;
    this.to('before');
    this.reel.clear();
    this.board.needsUpdate = true;
    this.hall!.picture(this.board);
    $('hall-title').textContent = this.film.title;
    $('hall-line').textContent = this.film.line;
    $('hall-skip').focus({ preventScroll: true });
  }

  private to(part: Part) {
    this.part = part;
    this.page.dataset.part = part;
    this.stir();
    this.hear();
    this.marks();
  }

  private hear() {
    const on = this.sound.on;
    if (this.video) this.video.muted = !on;
    $('hall-sound').setAttribute('aria-pressed', String(on));
    $('hall-sound').querySelector('span')!.textContent = on ? 'Sound on' : 'Sound off';
    // Under a film with its own sound the projector is hardly there
    this.voice()?.run(on && !this.paused && this.part !== 'after' && (this.part !== 'before' || this.s > CUES.beam), this.part === 'film' && this.video ? 0.08 : 0.4);
  }

  private marks() {
    const play = $('hall-play');
    play.setAttribute('aria-label', this.paused ? 'Play' : 'Pause');
    play.dataset.on = this.paused ? '' : '1';
    $<HTMLInputElement>('hall-time').max = String(this.long);
  }
  private get long() {
    return this.video ? this.video.duration || this.film.long : this.film.long;
  }

  /** On to the film, or from the film to its end. */
  private skip() {
    if (this.part === 'before') {
      this.s = Math.max(this.s, CUES.film);
      this.seat = { from: this.camera.position.clone(), look: this.camera.quaternion.clone(), at: performance.now() };
    } else if (this.part === 'film') this.roll();
    else if (this.part === 'credits') this.lightsUp();
  }
  private seat: { from: THREE.Vector3; look: THREE.Quaternion; at: number } | null = null;

  private pause(on: boolean) {
    if (this.part !== 'film') return;
    this.paused = on;
    if (this.video) on ? this.video.pause() : void this.video.play().catch(() => this.pause(true));
    this.stir();
    this.hear();
    this.marks();
  }

  private seek(to: number) {
    this.t = clamp(to, 0, Math.max(0, this.long - 0.1));
    if (this.video) this.video.currentTime = this.t;
    this.stir();
  }

  /** Closer to the screen, until it fills the window. */
  private lean(on: boolean) {
    this.close = on;
    $('hall-close').setAttribute('aria-pressed', String(on));
    $('hall-close').textContent = on ? 'Back to my seat' : 'Fill the screen';
    Object.assign(this.turn, { toX: 0, toY: 0 });
  }

  private begin() {
    this.to('film');
    if (this.sideways.matches) this.lean(true);
    this.t = 0;
    $('hall-play').focus({ preventScroll: true });
    if (!this.video) return;
    this.hall!.picture(this.moving!);
    this.video.currentTime = 0;
    // Someone who prefers less motion presses Play themselves
    if (this.still) return this.pause(true);
    void this.video.play().catch(() => {
      // Some browsers only allow it without sound
      if (!this.video) return;
      this.video.muted = true;
      this.video.play().catch(() => this.pause(true));
    });
  }

  private roll() {
    this.video?.pause();
    this.paused = false;
    this.hall!.picture(this.board);
    this.t = 0;
    this.lean(false);
    this.to('credits');
    $('hall-skip').focus({ preventScroll: true });
  }

  private lightsUp() {
    this.t = 0;
    this.row = -1;
    this.to('after');
    this.voice()?.curtain();
    const f = this.film;
    $('hall-text').textContent = f.text;
    $('hall-made').textContent = '';
    $('hall-links').replaceChildren(...[...(f.full ? [{ label: 'Watch the full version', href: f.full }] : [])].map(({ label, href }) => Object.assign(document.createElement('a'), { className: 'button', textContent: label, href, target: '_blank', rel: 'noopener' })));
    document.querySelectorAll<HTMLElement>('#hall-next [data-film]').forEach((b) => (b.hidden = b.dataset.film === f.id));
    $('hall-title').focus({ preventScroll: true });
  }

  private async leave(out: Out) {
    if (this.leaving || !this.done) return;
    this.leaving = true;
    this.video?.pause();
    this.voice()?.run(false);
    await this.dark(true);
    this.end(out);
  }

  private end(out: Out) {
    cancelAnimationFrame(this.frameId);
    this.drop();
    if (this.hall) {
      letGo(this.hall.scene);
      this.hall.dispose();
    }
    this.hall = null;
    this.built = null;
    this.board.dispose();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = null;
    // A canvas that lost its drawing context cannot get a new one
    const fresh = this.canvas.cloneNode() as HTMLCanvasElement;
    this.canvas.replaceWith(fresh);
    this.listen(fresh);
    this.page.hidden = true;
    this.sound.space(false);
    this.leaving = false;
    const { done } = this;
    this.done = null;
    if (!done) return;
    done(out);
    void this.dark(false);
  }

  /* ---------- drawing ---------- */

  private size() {
    if (!this.renderer) return;
    this.camera.aspect = innerWidth / innerHeight;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.5 : 1.75) * this.pace.ratio);
    this.renderer.setSize(innerWidth, innerHeight, false);
  }

  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame);
    const gap = this.last ? (now - this.last) / 1000 : 0;
    if (document.hidden) return void (this.last = 0);
    if (this.still && this.last && gap < 0.1) return;
    this.last = now;
    this.keepPace(gap);
    const step = Math.min(gap, this.still ? 0.2 : 0.06);
    this.run(step);
    this.draw(step);
  };

  /** A softer picture when the graphics card cannot keep up. */
  private keepPace(gap: number) {
    if (gap > 0.4 || !gap || this.still) return;
    this.pace.sum += gap;
    if (++this.pace.count < 45) return;
    const each = this.pace.sum / this.pace.count;
    this.pace.sum = this.pace.count = 0;
    if (each > 0.024 && this.pace.ratio > 0.55) {
      this.pace.ratio = Math.max(0.55, this.pace.ratio * 0.82);
      this.size();
    }
  }

  private once(what: string, at: number, act: () => void) {
    if (this.s < at || this.told.has(what)) return;
    this.told.add(what);
    // What was skipped makes no noise
    if (this.s < at + 0.5) act();
  }

  private run(step: number) {
    const hall = this.hall!;
    const voice = this.sound.on ? this.voice() : null;
    this.quiet += step;
    if (this.quiet > 2.8 && this.part === 'film' && !this.paused && !this.page.querySelector('.hall-bar :focus-visible')) this.page.classList.add('is-quiet');
    if (this.part === 'before') {
      this.s += step;
      const { s } = this;
      this.once('sit', CUES.sit[1] - 0.4, () => voice?.sit());
      this.once('curtain', CUES.curtain[0], () => voice?.curtain());
      this.once('beam', CUES.beam, () => this.hear());
      for (let i = 0; i < 3; i++) this.once(`n${i}`, CUES.leader + i, () => voice?.count(i === 2));
      hall.house = [...Array(ROWS)].map((_, i) => 1 - soft(s, CUES.dim + i * CUES.row, CUES.dim + i * CUES.row + 1));
      const row = Math.floor((s - CUES.dim) / CUES.row);
      if (row > this.row && row < ROWS && s >= CUES.dim) voice?.dim();
      this.row = Math.max(this.row, row);
      hall.curtain = soft(s, ...CUES.curtain);
      hall.beam = soft(s, CUES.beam, CUES.beam + 0.5);
      if (s >= CUES.leader && s < CUES.film) {
        this.reel.leader(s - CUES.leader);
        this.board.needsUpdate = true;
      }
      if (s < CUES.film) return;
      // The last number waits until there is something to show
      if (this.video && !this.failed && this.video.readyState < 3) {
        this.s = CUES.film;
        this.page.classList.add('is-waiting');
        return;
      }
      this.page.classList.remove('is-waiting');
      return this.begin();
    }
    if (this.part === 'film') {
      if (this.failed) {
        this.reel.sorry();
        hall.picture(this.board);
        this.board.needsUpdate = true;
        this.t += step;
        if (this.t > 4) this.lightsUp();
        return;
      }
      this.t = this.video?.currentTime ?? 0;
      const bar = $<HTMLInputElement>('hall-time');
      if (document.activeElement !== bar || !this.paused) bar.value = String(this.t);
      bar.style.setProperty('--at', String(this.t / this.long));
      if (Number(bar.max) !== this.long) bar.max = String(this.long);
      return;
    }
    this.t += step;
    if (this.part === 'credits') {
      this.reel.credits(this.t);
      this.board.needsUpdate = true;
      if (this.t >= this.reel.creditsLast) this.lightsUp();
      return;
    }
    const k = this.still ? AFTER : this.t;
    hall.house = [...Array(ROWS)].map((_, i) => Math.max(hall.house[i]!, soft(k, 0.2 + (ROWS - 1 - i) * 0.35, 1.5 + (ROWS - 1 - i) * 0.35)));
    hall.curtain = Math.min(hall.curtain, 1 - soft(k, 0.1, AFTER));
    hall.beam = Math.min(hall.beam, 1 - soft(k, 0, 0.7));
  }

  /** What colours the picture has now, to light the seats with. */
  private sample() {
    if (!this.hall || ++this.sampled % (LIGHT ? 5 : 3)) return;
    const from = this.part === 'film' && this.video && !this.failed ? this.video : this.reel.canvas;
    let all: Uint8ClampedArray;
    try {
      this.tiny.drawImage(from, 0, 0, 6, 4);
      all = this.tiny.getImageData(0, 0, 6, 4).data;
    } catch {
      all = new Uint8ClampedArray(96).fill(90);
    }
    const c = new THREE.Color();
    this.hall.colours.forEach((into, part) => {
      let [r, g, b] = [0, 0, 0];
      for (let y = 0; y < 4; y++) for (let x = part * 2; x < part * 2 + 2; x++) {
        const i = (y * 6 + x) * 4;
        [r, g, b] = [r + all[i]!, g + all[i + 1]!, b + all[i + 2]!];
      }
      into.lerp(c.setRGB(r / 2040, g / 2040, b / 2040, THREE.SRGBColorSpace), 0.55);
    });
  }

  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  private facing = new THREE.Quaternion();
  private aimed = new THREE.Matrix4();
  private static UP = new THREE.Vector3(0, 1, 0);

  /** Where the camera is: on the aisle, in the seat, or close to the screen. */
  private pose(step: number) {
    const { eye, look, camera, turn } = this;
    const pull = this.still || !step ? 1 : 1 - Math.exp(-step * 5);
    if (!turn.held && this.part !== 'after') {
      turn.toX *= 1 - 0.25 * (1 - Math.exp(-step * 2));
      turn.toY *= 1 - 0.25 * (1 - Math.exp(-step * 2));
    }
    turn.x += (turn.toX - turn.x) * pull;
    turn.y += (turn.toY - turn.y) * pull;
    this.closeness += ((this.close ? 1 : 0) - this.closeness) * (this.still ? 1 : 1 - Math.exp(-step * 3.4));
    const aspect = innerWidth / innerHeight;
    const s = this.part === 'before' ? this.s : 99;
    // Down the aisle at an even pace, and over the back of the seat into it
    const walk = soft(s, ...CUES.walk) * 0.45 + clamp(s / CUES.walk[1], 0, 1) * 0.55;
    const sit = soft(s, ...CUES.sit);
    const z = lerp(lerp(BACK, MINE + 1.35, walk), EYE.z, sit);
    const high = floor(BACK) + 1.72;
    const above = floor(MINE + 1.35) + 1.78;
    eye.set(Math.sin(walk * Math.PI) * 0.05, lerp(lerp(high, above, walk), EYE.y, sit) + Math.sin(sit * Math.PI) * 0.16 + (this.still ? 0 : Math.sin(s * 3.6) * 0.012 * (1 - sit) * (s < 20 ? 1 : 0)), z);
    // The screen with the heads of the seats in front of it
    look.set(0, lerp(3.3, SCREEN.y - 0.52, sit), SCREEN.z);
    // Wide enough for the whole screen, whatever the window looks like
    const away = EYE.z - SCREEN.z;
    const fit = (w: number, h: number, d: number) => 2 * Math.atan(Math.max(w / aspect, h) / 2 / d) * (180 / Math.PI);
    const seated = clamp(fit(SCREEN.w * 1.2, SCREEN.h * 1.52, away), 20, 96);
    let lens = lerp(aspect < 1 ? 66 : 50, seated, sit);
    if (this.closeness > 0.001) {
      const c = ease(this.closeness);
      const d = 6.4;
      eye.lerp(new THREE.Vector3(0, SCREEN.y, SCREEN.z + d), c);
      look.lerp(new THREE.Vector3(0, SCREEN.y, SCREEN.z), c);
      lens = lerp(lens, fit(SCREEN.w * 1.005, SCREEN.h * 1.005, d), c);
    }
    this.aimed.lookAt(eye, look, Cinema.UP);
    this.facing.setFromRotationMatrix(this.aimed);
    camera.position.copy(eye);
    camera.quaternion.copy(this.facing);
    if (this.seat) {
      const k = clamp((performance.now() - this.seat.at) / 1100, 0, 1);
      camera.position.lerpVectors(this.seat.from, eye, ease(k));
      camera.quaternion.slerpQuaternions(this.seat.look, this.facing, ease(k));
      if (k === 1) this.seat = null;
    }
    camera.rotateOnWorldAxis(Cinema.UP, turn.x);
    camera.rotateX(turn.y);
    this.fov += (lens - this.fov) * (step && this.seat ? pull : 1);
    camera.fov = this.fov;
    camera.updateProjectionMatrix();
  }
  private fov = 50;

  private draw(step: number) {
    const { hall, renderer } = this;
    if (!hall || !renderer) return;
    this.sample();
    this.pose(step);
    hall.step(this.last / 1000);
    renderer.render(hall.scene, this.camera);
  }
}

/** Just inside the doors. */
const BACK = 9.35;
