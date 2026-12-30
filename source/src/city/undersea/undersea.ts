import * as THREE from 'three';
import { LIGHT, letGo } from '../massing';
import type { Sound } from '../sound';
import { forget } from './life';
import { depthAt, END, floor, route, STOPS } from './route';
import { Deep } from './voice';
import { sea } from './water';
import { buildWorld, pointScale, type World } from './world';

/*
 * The undersea tour: a page-wide window into the sea, with the submarine in it. It plays by itself.
 * Visitors can look around, call out with the sonar, go to the next part or come up at any moment.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp } = THREE.MathUtils;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
/** How long the bubbles take to cover the picture, and to leave it again. */
const COVER = 950;
/** How long a sonar call shows names. */
const CALL = 6;

export class Undersea {
  private page = $('deep');
  private canvas = $<HTMLCanvasElement>('deep-view');
  private veil = $('deep-veil');
  private renderer: THREE.WebGLRenderer | null = null;
  private world: World | null = null;
  private camera = new THREE.PerspectiveCamera(52, 1, 0.5, 460);
  private voice: Deep | null = null;
  private done: (() => void) | null = null;
  private t = 0;
  private s = 40;
  private last = 0;
  private frameId = 0;
  private tall = 0;
  private busy = false;
  private paused = false;
  private stop = -1;
  /** How far the visitor has turned the view, and whether they hold it now. */
  private turn = { x: 0, y: 0, atX: 0, atY: 0, held: false, free: 0 };
  private called = -100;
  private tags: HTMLElement[] = [];
  private pace = { sum: 0, count: 0, ratio: 1 };
  private depth: number[] = [];

  constructor(private still: boolean, private sound: Sound) {
    $('deep-leave').addEventListener('click', () => void this.surface());
    $('deep-next').addEventListener('click', () => void this.go(this.stop + 1));
    $('deep-sonar').addEventListener('click', () => this.call());
    STOPS.forEach((stop, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', stop.name);
      b.title = stop.name;
      b.addEventListener('click', () => void this.go(i));
      $('deep-stops').append(b);
    });
    // Before the page behind it hears them, and wherever the focus is after a drag
    addEventListener('keydown', (e) => {
      if (!this.done || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') void this.surface();
      else if (e.key === 'ArrowRight') void this.go(this.stop + 1);
      else if (e.key === 'ArrowLeft') void this.go(this.stop - 1);
      else if (e.key === ' ' && !(e.target as Element).closest?.('button')) this.paused = !this.paused;
      else if (e.key === 'Tab') {
        // The page behind it is covered, so the keyboard stays here
        const all = [...this.page.querySelectorAll<HTMLElement>('button:not([hidden])')];
        const at = all.indexOf(document.activeElement as HTMLElement);
        if (at >= 0 && (e.shiftKey ? at > 0 : at < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]!.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    this.sound.changed.add(() => this.speak());
    this.listen(this.canvas);
    addEventListener('resize', () => this.done && this.size());
  }

  /** Lets someone turn the view by dragging. */
  private listen(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    let from: { x: number; y: number; id: number } | null = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (from) return;
      from = { x: e.clientX, y: e.clientY, id: e.pointerId };
      this.turn.held = true;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from.id) return;
      const across = Math.min(innerWidth, 900);
      this.turn.x = clamp(this.turn.x - ((e.clientX - from.x) / across) * 3.4, -Math.PI, Math.PI);
      this.turn.y = clamp(this.turn.y + ((e.clientY - from.y) / across) * 2, -0.75, 0.85);
      from.x = e.clientX;
      from.y = e.clientY;
      if (this.still) this.draw();
    });
    const release = () => {
      from = null;
      this.turn.held = false;
      this.turn.free = 0;
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  /** No two bubbles alike: they are painted once for the size of the window. */
  private paintBubbles() {
    const c = $<HTMLCanvasElement>('deep-foam');
    const [w, h] = [innerWidth, innerHeight * 1.52];
    if (c.width === Math.round(w) && c.height === Math.round(h)) return;
    c.width = Math.round(w);
    c.height = Math.round(h);
    const draw = c.getContext('2d')!;
    const many = Math.round((w * h) / 9000);
    for (let i = 0; i < many; i++) {
      const [x, y, r] = [Math.random() * w, Math.random() * h, 4 + Math.random() ** 3 * 62];
      const inside = draw.createRadialGradient(x, y, r * 0.55, x, y, r);
      inside.addColorStop(0, 'rgba(225,252,255,.03)');
      inside.addColorStop(0.86, 'rgba(225,252,255,.2)');
      inside.addColorStop(1, 'rgba(240,255,255,.62)');
      draw.fillStyle = inside;
      draw.beginPath();
      draw.arc(x, y, r, 0, Math.PI * 2);
      draw.fill();
      draw.fillStyle = 'rgba(255,255,255,.75)';
      draw.beginPath();
      draw.ellipse(x - r * 0.42, y - r * 0.46, r * 0.17, r * 0.09, -0.8, 0, Math.PI * 2);
      draw.fill();
    }
  }

  /** The bubbles rise over the picture, or leave it at the top. */
  private async bubbles(cover: boolean) {
    this.paintBubbles();
    this.veil.className = cover ? 'deep-veil is-rising' : 'deep-veil is-leaving';
    this.veil.hidden = false;
    if (cover) this.voice?.bubbles(12);
    await wait(this.still ? 260 : COVER);
    if (!cover) this.veil.hidden = true;
  }

  /** The sea is heard while sound is on. */
  private speak() {
    if (!this.done) return;
    if (this.sound.on) this.voice ??= new Deep();
    this.voice?.level(this.sound.on ? 0.8 : 0);
  }

  /** Starts the tour. `covered` runs as soon as nothing of the city can be seen, and `done` when the tour is over and it can be seen again. */
  async show(covered: () => void, done: () => void) {
    this.done = done;
    this.speak();
    this.sound.space(true, false);
    await this.bubbles(true);
    covered();
    this.page.hidden = false;
    $('deep-title').focus({ preventScroll: true });
    try {
      await this.build();
    } catch (error) {
      console.error(error);
      return this.end();
    }
    this.t = 0;
    this.stop = -1;
    Object.assign(this.turn, { x: 0, y: 0, atX: 0, atY: 0, held: false });
    this.size();
    this.draw();
    // A moment for the graphics card, while the bubbles still cover everything
    await wait(120);
    this.last = 0;
    if (!this.still) this.frameId = requestAnimationFrame(this.frame);
    else this.t = this.quiet(0);
    this.draw();
    await this.bubbles(false);
  }

  private async build() {
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    let from = performance.now();
    this.world = await buildWorld(async () => {
      if (performance.now() - from < 14) return;
      await wait(0);
      from = performance.now();
    });
    // Everything is prepared now, so nothing has to be when it swims into view
    this.world.scene.traverse((o) => (o.visible = true));
    await renderer.compileAsync(this.world.scene, this.camera);
    this.tags = this.world.names.map(({ name }) => {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = name;
      $('deep-names').append(tag);
      return tag;
    });
  }

  private size() {
    if (!this.renderer || !this.world) return;
    const [w, h] = [innerWidth, innerHeight];
    this.tall = clamp((1.2 - w / h) / 0.7, 0, 1);
    this.camera.fov = 52 + 16 * this.tall;
    this.camera.aspect = w / h;
    // On a tall screen the words take the lower part, so the picture sits higher
    this.camera.setViewOffset(w, h, 0, h * 0.09 * this.tall, w, h);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.6 : 1.75) * this.pace.ratio);
    this.renderer.setSize(w, h, false);
    pointScale(this.world, h * this.renderer.getPixelRatio(), this.camera.fov);
    if (this.still) this.draw();
  }

  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame);
    const gap = this.last ? (now - this.last) / 1000 : 0;
    this.last = now;
    const step = Math.min(gap, 0.05);
    this.s += step;
    if (!this.paused && !this.busy) this.t += step;
    this.keepPace(gap);
    if (this.t >= END && !this.busy) void this.surface();
    this.draw(step);
  };

  /** A softer picture when the graphics card cannot keep up. */
  private keepPace(gap: number) {
    if (this.busy || gap > 0.4 || !gap) return;
    this.pace.sum += gap;
    if (++this.pace.count < 45) return;
    const each = this.pace.sum / this.pace.count;
    this.pace.sum = this.pace.count = 0;
    if (each > 0.024 && this.pace.ratio > 0.55) {
      this.pace.ratio = Math.max(0.55, this.pace.ratio * 0.82);
      this.size();
    }
  }

  private spot = new THREE.Vector3();
  private middle = new THREE.Vector3();
  private round = new THREE.Spherical();

  private draw(step = 0) {
    const { world, camera, renderer, turn } = this;
    if (!world || !renderer) return;
    const t = clamp(this.t, 0, END);
    world.step(t, this.s, camera, this.tall);

    // After a while the view swims back to where it was
    if (!turn.held) {
      turn.free += step;
      if (turn.free > 3.5) {
        const back = Math.exp(-step * 0.55);
        turn.x *= back;
        turn.y *= back;
      }
    }
    const soft = this.still ? 1 : 1 - Math.exp(-step * 5);
    turn.atX += (turn.x - turn.atX) * soft;
    turn.atY += (turn.y - turn.atY) * soft;
    if (Math.abs(turn.atX) + Math.abs(turn.atY) > 0.0005) {
      camera.getWorldDirection(this.spot);
      this.middle.copy(world.boat.group.position);
      this.spot.copy(camera.position).sub(this.middle);
      this.round.setFromVector3(this.spot);
      this.round.theta += turn.atX;
      this.round.phi = clamp(this.round.phi - turn.atY, 0.35, 2.5);
      // The nose and the tail stay out of the camera
      this.round.radius = Math.max(this.round.radius, 25);
      camera.position.setFromSpherical(this.round).add(this.middle);
      const away = Math.min(1, (Math.abs(turn.atX) + Math.abs(turn.atY)) * 1.6);
      camera.getWorldDirection(this.spot);
      route(t, this.depth);
      this.spot.set(this.middle.x + this.depth[6]! * (1 - away), this.middle.y + this.depth[7]! * (1 - away), this.middle.z + this.depth[8]! * (1 - away));
      camera.position.y = clamp(camera.position.y, floor(camera.position.x, camera.position.z) + 3, -1.2);
      camera.lookAt(this.spot);
    } else camera.position.y = clamp(camera.position.y, floor(camera.position.x, camera.position.z) + 2.4, -1);

    this.words(t);
    this.showNames(t);
    renderer.render(world.scene, camera);
    this.voice?.at(t, this.metres);
  }

  private metres = 0;
  private words(t: number) {
    const metres = Math.max(0, depthAt(t)[0]!);
    const near = metres < 100 ? Math.round(metres) : Math.round(metres / 10) * 10;
    if (near !== this.metres || !$('deep-where').textContent) {
      this.metres = near;
      $('deep-where').textContent = `${near.toLocaleString('en-US')} m deep`;
    }
    const at = STOPS.findLastIndex((stop) => stop.at <= t + 0.01);
    [...$('deep-stops').children].forEach((b, i) => (b as HTMLElement).style.setProperty('--done', String(clamp((t - STOPS[i]!.at) / ((STOPS[i + 1]?.at ?? END) - STOPS[i]!.at), 0, 1))));
    if (at === this.stop) return;
    this.stop = at;
    const { title, text } = STOPS[at]!;
    const box = $('deep-words');
    box.classList.remove('is-new');
    void box.offsetWidth;
    box.classList.add('is-new');
    $('deep-title').textContent = title;
    $('deep-text').textContent = text;
    const next = STOPS[at + 1];
    $('deep-next').querySelector('b')!.textContent = next?.name ?? '';
    $('deep-next').hidden = !next;
    [...$('deep-stops').children].forEach((b, i) => (i === at ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  }

  /** With reduced motion the tour stands still, at the best moment of each part. */
  private quiet(i: number) {
    return STOPS[i]!.at + [5, 14, 8, 15, 10, 9, 8, 6, 12][i]!;
  }

  /** Goes to another part, behind bubbles. */
  private async go(i: number) {
    if (this.busy || i < 0 || !this.world) return;
    if (i >= STOPS.length) return this.surface();
    this.busy = true;
    await this.bubbles(true);
    this.t = this.still ? this.quiet(i) : STOPS[i]!.at + 0.5;
    this.paused = false;
    Object.assign(this.turn, { x: 0, y: 0, atX: 0, atY: 0 });
    this.draw();
    this.busy = false;
    await this.bubbles(false);
  }

  /** Sends a call through the water. What it touches says its name. */
  private call() {
    if (this.s - this.called < 1.2) return;
    this.called = this.s;
    this.voice?.ping();
    if (this.still) {
      this.draw();
      return void setTimeout(() => {
        this.called = -100;
        this.draw();
      }, 5000);
    }
  }

  private showNames(t: number) {
    const since = this.s - this.called;
    sea.uPing.value = since < CALL && !this.still ? since * 42 : -1;
    const taken: { x: number; y: number }[] = [];
    this.world!.names.forEach((n, i) => {
      const tag = this.tags[i]!;
      let on = false;
      if (since >= 0 && since < CALL && t > n.from && t < n.to && n.at.visible) {
        n.at.getWorldPosition(this.spot);
        const reached = this.still || this.spot.distanceTo(this.world!.boat.group.position) < since * 42;
        this.spot.y += n.up ?? 0;
        const far = this.spot.distanceTo(this.camera.position);
        this.spot.project(this.camera);
        const [x, y] = [((this.spot.x + 1) / 2) * innerWidth, ((1 - this.spot.y) / 2) * innerHeight];
        on = reached && far < 170 && this.spot.z < 1 && Math.abs(this.spot.x) < 0.9 && this.spot.y < 0.9 && this.spot.y > -0.45 && !taken.some((o) => Math.abs(o.x - x) < 120 && Math.abs(o.y - y) < 34);
        if (on) {
          taken.push({ x, y });
          tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
        }
      }
      tag.classList.toggle('is-on', on);
    });
  }

  /** Ends the tour, wherever it is. */
  private async surface() {
    if (this.busy || !this.world) return;
    this.busy = true;
    await this.bubbles(true);
    this.end();
  }

  private end() {
    cancelAnimationFrame(this.frameId);
    if (this.world) {
      letGo(this.world.scene);
      this.world.dispose();
    }
    forget();
    this.world = null;
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = null;
    // A canvas that lost its drawing context cannot get a new one
    const fresh = this.canvas.cloneNode() as HTMLCanvasElement;
    this.canvas.replaceWith(fresh);
    this.listen(fresh);
    this.tags.forEach((tag) => tag.remove());
    this.tags = [];
    this.voice?.close();
    this.voice = null;
    this.page.hidden = true;
    this.busy = false;
    this.called = -100;
    this.sound.space(false);
    const done = this.done;
    this.done = null;
    done?.();
    void this.bubbles(false);
  }
}
