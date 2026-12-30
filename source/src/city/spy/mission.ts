import { BRIEFING, CODE, GOAL, NAME } from '../../spy';
import type { City } from '../city';
import type { Sound } from '../sound';
import { Room } from './room';
import { Console } from './screen';
import type { Signal } from './signals';
import { Space } from './space';
import { Trace } from './trace';
import { Voice } from './voice';

/*
 * The spy mission, one stage after another. Every stage can be skipped, and then the next one starts from the same
 * place as if it had been played. Pictures always change while they move, so there are no cuts.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Seconds for the race into space. */
const CHASE = 14;
const DONE = 'night-eye';
export class Mission {
  private page = $('spy');
  private room: Room | null = null;
  private space: Space | null = null;
  private voice: Voice | null = null;
  private left = true;
  private inside = false;
  private screen: Console;
  /** `to` is another place to go to than the tower. */
  private back: ((to?: string) => void) | null = null;
  /** Ends whatever the stage is waiting for. */
  private cut: () => void = () => {};
  private skipped: Promise<void> = Promise.resolve();
  private skipping = false;
  private act: (() => void) | null = null;
  private push = { x: 0, y: 0 };
  private keys = new Set<string>();
  /** What the letterbox gets, when somebody sends their report. */
  letter: { name: string; words: string } | null = null;

  constructor(private still: boolean, private sound: Sound, private city: City) {
    this.screen = new Console({ page: this.page, city, sound, still, keys: this.keys, write: (name, words) => {
      this.letter = { name, words };
      this.leave('letterbox');
    }, space: () => this.space!, voice: () => this.voice });
    this.sound.changed.add(() => this.speak());
    $('spy-leave').addEventListener('click', () => this.leave());
    $('spy-skip').addEventListener('click', () => this.skip());
    $('spy-act').addEventListener('click', () => this.act?.());
    // Before the page behind it hears them
    addEventListener('keydown', (e) => {
      if (!this.inside || e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.screen.key(e)) {
        // The report turns its pages, or closes
      } else if (e.key === 'Escape') this.leave();
      else if (e.key.startsWith('Arrow') && !(e.target as HTMLElement).closest('input, [role="tablist"]')) this.keys.add(e.key);
      else if (e.key.startsWith('Arrow')) return;
      else if (e.key === 'Tab') {
        const all = [...this.page.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input')].filter((b) => b.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
        const on = all.indexOf(document.activeElement as HTMLElement);
        if (on >= 0 && (e.shiftKey ? on > 0 : on < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    addEventListener('keyup', (e) => this.keys.delete(e.key));
    const layer = $('spy-space');
    let held: { id: number; x: number; y: number } | null = null;
    layer.addEventListener('pointerdown', (e) => {
      held = { id: e.pointerId, x: e.clientX, y: e.clientY };
      layer.setPointerCapture(e.pointerId);
    });
    layer.addEventListener('pointermove', (e) => {
      if (held?.id !== e.pointerId) return;
      const long = Math.min(innerWidth, innerHeight) * 0.22;
      this.push = { x: clamp((e.clientX - held.x) / long, -1, 1), y: clamp((e.clientY - held.y) / long, -1, 1) };
    });
    const free = () => {
      held = null;
      this.push = { x: 0, y: 0 };
    };
    layer.addEventListener('pointerup', free);
    layer.addEventListener('pointercancel', free);
  }

  /** Builds the control room and space, while the dish is still turning to the sky. */
  async prepare(room = true) {
    this.left = false;
    this.page.hidden = false;
    this.page.className = 'sky spy is-waiting';
    if (room) {
      this.room ??= new Room($<HTMLCanvasElement>('spy-room'), this.still);
      this.room.warm();
      await new Promise((r) => setTimeout(r, 30));
    }
    this.space ??= new Space({ layer: $('spy-space'), sound: this.sound, dark: true, time: '' });
    await this.space.warm();
  }

  /** The room takes over from the dark behind the door. `covered` runs once the city can't be seen any more. */
  async show(covered: () => void, back: (to?: string) => void) {
    this.back = back;
    this.inside = true;
    this.sound.hush(true);
    this.speak();
    this.room!.start();
    this.say('', '', '');
    this.page.classList.remove('is-waiting');
    $('spy-title').focus({ preventScroll: true });
    setTimeout(covered, 900);
    for (const stage of [this.briefing, this.breakIn, this.chase, this.steady, this.power, this.search, this.find, this.twist, this.end]) {
      this.skipping = false;
      this.skipped = new Promise((done) => (this.cut = () => {
        this.skipping = true;
        done();
      }));
      await stage.call(this);
      if (this.left) return;
    }
  }

  /** Straight to the control screen, without the mission. A friend's signal is decoded first. */
  async use(covered: () => void, back: (to?: string) => void, signal: Signal | null = null) {
    this.back = back;
    this.inside = true;
    this.sound.hush(true);
    this.speak();
    this.say('', '', '');
    this.page.classList.add('in-space', 'is-free');
    this.page.classList.remove('is-waiting');
    await new Promise((r) => setTimeout(r, this.still ? 0 : 900));
    if (this.left) return;
    covered();
    void this.space!.start();
    if (signal) {
      this.screen.use('messages');
      this.screen.received(signal);
    } else {
      this.screen.use('city');
      void this.screen.enhance(1.8);
    }
  }

  private speak() {
    if (this.sound.on && this.inside) {
      this.voice ??= new Voice();
      this.voice.level(0.8);
      this.voice.machines(this.room ? 0.5 : 0);
    } else this.voice?.level(0, 0.4);
  }

  private wait(seconds: number) {
    return Promise.race([new Promise<void>((r) => setTimeout(r, this.still ? Math.min(seconds, 1.2) * 1000 : seconds * 1000)), this.skipped]);
  }
  private or<T>(promise: Promise<T>) {
    return Promise.race([promise, this.skipped]);
  }
  private skip() {
    this.voice?.beep();
    this.cut();
  }

  private say(where: string, title: string, text: string, act = '') {
    const words = $('spy-words');
    words.classList.remove('is-new');
    void words.offsetWidth;
    words.classList.add('is-new');
    $('spy-where').textContent = where;
    $('spy-title').textContent = title;
    $('spy-text').textContent = text;
    const button = $('spy-act');
    button.hidden = !act;
    button.textContent = act;
  }
  /** A button that ends the wait. */
  private pressed() {
    return this.or(new Promise<void>((done) => (this.act = () => {
      this.act = null;
      this.voice?.beep();
      done();
    })));
  }

  /* ---------- the stages ---------- */

  private async briefing() {
    const room = this.room!;
    room.show({ kind: 'dark' });
    room.onLetter = () => this.voice?.key();
    this.voice?.alarm(true);
    void room.go(() => room.stand, 5.4);
    await this.wait(3.2);
    room.show({ kind: 'words', ...BRIEFING });
    $('spy-live').textContent = BRIEFING.text;
    await this.wait(Room.typing(BRIEFING.text) + 0.5);
    if (this.left || this.skipping) return;
    this.say(NAME, 'Will you take it?', 'Trace the signal, wake the satellite and find out who took it.', 'Accept the mission');
    $('spy-act').focus({ preventScroll: true });
    await this.pressed();
  }

  private async breakIn() {
    const room = this.room!;
    const box = $('trace');
    this.say('', '', '');
    this.voice?.beat(0.35);
    room.show({ kind: 'map' });
    this.page.classList.add('is-tracing');
    await Promise.race([room.go(() => room.close, 1.9), this.wait(1.9)]);
    let seconds = 45;
    while (!this.left && !this.skipping) {
      const game = new Trace({
        box: $('trace-map'), voice: this.voice, still: this.still, seconds, start: 'Dish', goal: 'Satellite',
        onTime(left, all) {
          $('trace-time').textContent = left.toFixed(1);
          box.style.setProperty('--left', String(left / all));
          box.classList.toggle('is-late', left < 10);
        },
        onSay: (words) => ($('trace-say').textContent = words),
      });
      $('trace-say').textContent = 'Pick the fastest way to the satellite. If a link flickers, it is a trap.';
      const won = await Promise.race([game.play(), this.skipped.then(() => null)]);
      game.drop();
      if (won !== false) break;
      this.voice?.beep(false);
      $('trace-say').textContent = 'They noticed us. Here is another way in, with a little more time.';
      await this.wait(1.9);
      seconds += 12;
    }
    if (this.left) return;
    this.voice?.good();
    this.voice?.alarm(false);
    room.peace(true);
    $('trace-say').textContent = 'Signal found.';
    await this.wait(0.9);
    this.page.classList.remove('is-tracing');
  }

  private async chase() {
    const [room, space] = [this.room, this.space!];
    this.voice?.alarm(false);
    this.voice?.beat(0.65);
    this.voice?.machines(0);
    this.page.classList.remove('is-tracing');
    if (room) {
      room.peace(true);
      room.show({ kind: 'sky' });
      this.voice?.lock();
      const way = room.go(room.through, 1.5);
      await this.wait(0.75);
      if (this.left) return;
      this.page.classList.add('in-space');
      void space.start();
      void way.then(() => this.wait(0.7)).then(() => {
        room.clear();
        if (this.room === room) this.room = null;
      });
    }
    space.wings = 0.05;
    space.tilt = { x: 0.6, y: 0.5, z: 0.9 };
    this.spin = { x: 0.55, y: 0.42, z: 0.8 };
    space.onFrame = (_, step) => {
      if (!this.steering) (['x', 'y', 'z'] as const).forEach((k) => (space.tilt[k] += this.spin[k] * step));
    };
    this.say('Dish locked', 'Follow the signal.', '');
    space.onChase = (share) => {
      this.voice?.wind(Math.sin(Math.min(1, share * 1.12) * Math.PI) * (1 - share * 0.6));
      this.voice?.beat(0.6 + share * 0.4);
    };
    if (this.still) await space.go(space.waiting, 0);
    else await this.or(space.chase(CHASE));
    space.onChase = null;
    this.voice?.wind(0);
    if (this.skipping && !this.left) void space.go(space.waiting, 1.6);
  }

  private steering = false;
  private spin = { x: 0, y: 0, z: 0 };
  private battery = 18;

  /** The satellite tumbles. Whoever steers it back into the ring for a moment has it under control. */
  private async steady() {
    const space = this.space!;
    const [hud, dot] = [$('spy-hud'), $('spy-dot')];
    this.voice?.beat(0.5);
    this.battery = 18;
    this.say('Contact', 'It is tumbling.', matchMedia('(pointer: coarse)').matches ? 'Drag to push it the other way, and hold the light inside the ring.' : 'Drag, or use the arrow keys, and hold the light inside the ring.');
    this.page.classList.add('is-steering');
    this.steering = true;
    const e = { x: 0.78, y: -0.56 };
    const v = { x: 0.34, y: 0.42 };
    let [held, long, puffed] = [0, 0, 0];
    const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
    const from = { x: wrap(space.tilt.x), y: wrap(space.tilt.y), z: wrap(space.tilt.z) };
    await this.or(new Promise<void>((done) => {
      space.onFrame = (s, step) => {
        long += step;
        const k = this.keys;
        const x = clamp(this.push.x + (k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0), -1, 1);
        const y = clamp(this.push.y + (k.has('ArrowDown') ? 1 : 0) - (k.has('ArrowUp') ? 1 : 0), -1, 1);
        // After a while the computer helps, more and more, so nobody gets stuck here
        const help = clamp((long - 14) / 16, 0, 1);
        const drag = 0.5 + help * 2.4;
        for (const [a, on, n] of [['x', x, 1.7], ['y', y, 2.3]] as const) {
          v[a] += (on * 1.5 + Math.sin(s * n + n) * 0.2 * (1 - help) - e[a] * (Math.abs(e[a]) > 0.92 ? 3 : help * 2.2)) * step;
          v[a] *= Math.exp(-drag * step);
          e[a] = clamp(e[a] + v[a] * step, -1.05, 1.05);
        }
        const far = Math.hypot(e.x, e.y);
        held = far < 0.24 ? held + step : Math.max(0, held - step * 2);
        if ((x || y) && s - puffed > 0.2) {
          puffed = s;
          this.voice?.thruster();
        }
        const calm = Math.exp(-long * 1.3);
        space.tilt.x = from.x * calm + e.y * 1.25;
        space.tilt.y = from.y * calm + e.x * 1.25;
        space.tilt.z = from.z * calm + (e.x - e.y) * 0.4;
        dot.style.translate = `${(e.x * 100).toFixed(1)}% ${(e.y * 100).toFixed(1)}%`;
        hud.style.setProperty('--held', String(clamp(held / 1.5, 0, 1)));
        hud.classList.toggle('is-in', far < 0.24);
        this.drain(step);
        if (held >= 1.5) done();
      };
    }));
    if (this.left) return;
    this.page.classList.remove('is-steering');
    // It comes to rest exactly where it should look
    space.onFrame = (_, step) => {
      const t = space.tilt;
      (['x', 'y', 'z'] as const).forEach((k) => (t[k] = wrap(t[k]) * Math.exp(-step * 1.6)));
      this.drain(step * 1.6);
    };
    this.voice?.lock();
  }

  private drain(step: number) {
    this.battery = Math.max(2, this.battery - step * 0.42);
    const now = Math.round(this.battery);
    $('spy-battery').textContent = `Battery ${now}%`;
    this.page.style.setProperty('--battery', String(now / 100));
  }

  private async power() {
    const space = this.space!;
    this.page.classList.add('has-battery');
    if (!this.skipping) {
      this.say('Steady', 'Almost out of power.', 'The battery is nearly empty. It needs the sun.', 'Open the solar panels');
      $('spy-act').focus({ preventScroll: true });
      await this.pressed();
    }
    if (this.left) return;
    this.say('Steady', 'Here comes the sun.', '');
    this.voice?.beat(0.25);
    this.voice?.motor(2.6);
    space.sunrise();
    void space.go(space.dawn, 6);
    let k = 0;
    const from = this.battery;
    const calm = space.onFrame;
    space.onFrame = (s, step) => {
      calm?.(s, 0);
      const t = space.tilt;
      (['x', 'y', 'z'] as const).forEach((a) => (t[a] *= Math.exp(-step * 1.6)));
      k = Math.min(1, k + step / 4.6);
      space.wings = 0.05 + 0.95 * k * k * (3 - 2 * k);
      const now = Math.round(from + (100 - from) * k * k);
      $('spy-battery').textContent = `Battery ${now}%`;
      this.page.style.setProperty('--battery', String(now / 100));
    };
    await this.wait(6.4);
    space.wings = 1;
    space.tilt = { x: 0, y: 0, z: 0 };
    this.voice?.good();
  }

  /** From space down to the city, where somebody sends a strange signal. */
  private async search() {
    const space = this.space!;
    const { screen } = this;
    this.voice?.beat(0.3);
    this.page.classList.remove('has-battery');
    if (!this.skipping) {
      this.say('Satellite online', 'It is ours again.', 'Now look down. Whoever took the signal is somewhere in the city.');
      space.closer = 0;
      void space.go(space.down, this.still ? 0 : 5);
      await this.wait(5.2);
      if (this.left) return;
    }
    const watch = screen.open();
    watch.world.time('night');
    watch.cut(-34, 14, 150);
    const from = this.clock();
    space.onFrame = () => (space.closer = clamp((this.clock() - from) / 2.4, 0, 1));
    await this.wait(2.2);
    if (this.left) return;
    this.say('Search', 'Find the source.', matchMedia('(pointer: coarse)').matches ? 'Something down there sends a strange signal. Drag the picture to where the signal gets stronger.' : 'Something down there sends a strange signal. Drag the picture, or use the arrow keys, to where the signal gets stronger.');
    screen.show();
    setTimeout(() => this.page.classList.contains('is-watching') && space.rest(), 800);
    void screen.enhance(2.4);
    this.voice?.beat(0.45);
    const goal = this.hatch.at;
    const news = $('sat-news');
    let [long, beat, held, told] = [0, 0, 0, -1];
    await this.or(new Promise<void>((done) => {
      screen.onPick = (t) => {
        if (t.id === 'secret-lair') done();
        return true;
      };
      screen.onTick = (step, w) => {
        long += step;
        const far = Math.hypot(w.aim.x - goal.x, w.aim.z - goal.z);
        const strong = clamp(1 - far / 125, 0.04, 1) ** 1.5;
        const shown = Math.round(strong * 100);
        if (shown !== told) news.textContent = `Signal ${(told = shown)}%${long > 40 && far > 30 ? '. Try the east of the city.' : long > 22 && far > 60 ? '. Try the other side of the city.' : ''}`;
        beat -= step;
        if (beat <= 0) {
          beat = 1.1 - strong * 0.95;
          this.voice?.tick(strong > 0.8);
        }
        held = far < 17 ? held + step : 0;
        if (held > 0.7) done();
      };
    }));
    screen.onTick = screen.onPick = null;
    news.textContent = '';
  }

  private get hatch() {
    return this.screen.open().get('secret-lair')!;
  }
  private clock = () => performance.now() / 1000;

  /** Two pictures of the same place, the hatch between them, and the number beside it. */
  private async find() {
    const { screen } = this;
    const watch = screen.open();
    const hatch = this.hatch;
    this.voice?.good();
    watch.travel(hatch.at.x, hatch.at.z, 46);
    this.say('Strong signal', 'This is on no map.', 'There should only be grass here. Compare this picture with the one from yesterday.', 'Compare the pictures');
    $('spy-act').focus({ preventScroll: true });
    await Promise.all([this.pressed(), this.wait(1.4)]);
    if (this.left) return;
    if (!this.skipping) {
      const shoot = (there: boolean) => {
        const was = hatch.object.visible;
        // Its shadow must go with it, or yesterday's grass shows that something stands there
        const shadows = watch.world.renderer.shadowMap;
        hatch.object.visible = there;
        shadows.needsUpdate = true;
        const from = watch.photo();
        hatch.object.visible = was;
        shadows.needsUpdate = true;
        const copy = Object.assign(document.createElement('canvas'), { width: from.width, height: from.height });
        copy.getContext('2d')!.drawImage(from, 0, 0);
        return copy;
      };
      const [before, now] = [shoot(false), shoot(true)];
      const pair = Object.assign(document.createElement('div'), { className: 'sat-pair sat-compare' });
      const line = document.createElement('i');
      const range = Object.assign(document.createElement('input'), { type: 'range', min: '0', max: '100', value: '64' });
      range.setAttribute('aria-label', 'Slide between yesterday and now');
      range.oninput = () => pair.style.setProperty('--at', `${range.value}%`);
      const label = (text: string) => Object.assign(document.createElement('span'), { textContent: text });
      pair.append(now, before, line, label('Yesterday'), label('Now'), range);
      pair.style.setProperty('--at', `${range.value}%`);
      $('sat').append(pair);
      this.voice?.shutter();
      this.say('Two pictures', 'Slide between them.', 'What is there now that was not there yesterday?', 'Lock on');
      range.focus({ preventScroll: true });
      await this.pressed();
      pair.remove();
      if (this.left) return;
    }
    this.say('', '', '');
    this.voice?.beat(0.55);
    void screen.lock(hatch);
    await this.wait(6.4);
    if (this.left || this.skipping) return void screen.unlock();
    screen.unlock();
    watch.painted = true;
    // On wide screens the number stands to the right of the words
    watch.travel(hatch.at.x - (innerWidth > 760 ? 2.8 : 0), hatch.at.z + 2.6, 15);
    void screen.enhance(1.4, 40);
    const right = () => new Promise<void>((done) => {
      const more = $('spy-more');
      const say = (wrong = false) => {
        this.say('Enhance', 'Read the number.', wrong ? 'Look again. Zoom in if you need to.' : 'Somebody painted it on the ground, where only a satellite can see it.');
        more.replaceChildren(...['1597', CODE, '1975'].map((n) => {
          const b = Object.assign(document.createElement('button'), { type: 'button', className: 'button', textContent: n });
          b.addEventListener('click', () => {
            this.voice?.beep(n === CODE);
            if (n === CODE) done();
            else say(true);
          });
          return b;
        }));
      };
      say();
    });
    await this.or(right());
    $('spy-more').replaceChildren();
  }

  private async twist() {
    if (this.skipping) return;
    this.voice?.beat(0.2);
    this.voice?.good();
    this.say(NAME, 'Nobody stole it.', `The signal comes from a secret lair under the city. Whoever built all this wanted to see if you would find it. Type ${CODE} on the computer down there.`, 'Understood');
    $('spy-act').focus({ preventScroll: true });
    await this.pressed();
    if (this.left || this.skipping) return;
    this.say(NAME, 'This message will self-destruct.', '');
    const count = $('spy-count');
    this.voice?.beat(0.8);
    this.voice?.alarm(true);
    count.hidden = false;
    for (let n = 5; n > 0 && !this.left && !this.skipping; n--) {
      count.textContent = String(n);
      this.voice?.tick(true);
      await this.wait(0.95);
    }
    this.voice?.alarm(false);
    this.voice?.beat(0);
    if (this.left) return void (count.hidden = true);
    this.voice?.thud();
    this.screen.static(() => (count.hidden = true));
    this.say('', '', '');
    await this.wait(1);
  }

  private async end() {
    $('spy-count').hidden = true;
    $('spy-more').replaceChildren();
    this.voice?.alarm(false);
    this.voice?.beat(0);
    this.screen.unlock();
    const watch = this.screen.open();
    watch.travel(4, 4, 190);
    try {
      localStorage.setItem(DONE, '1');
    } catch {}
    this.say('Mission complete', 'The satellite is yours, agent.', GOAL, 'Use the satellite');
    const other = (text: string, go: () => void) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'button', textContent: text });
      b.addEventListener('click', go);
      return b;
    };
    $('spy-more').replaceChildren(other('Go to the hatch', () => this.leave('secret-lair')), other('Back to the city', () => this.leave()));
    $('spy-act').focus({ preventScroll: true });
    $('spy-skip').hidden = true;
    await this.pressed();
    if (this.left) return;
    $('spy-more').replaceChildren();
    this.say('', '', '');
    this.screen.use('city');
  }

  /* ---------- on the way out ---------- */

  leave(to?: string) {
    if (this.left) return;
    this.left = true;
    const inside = this.inside;
    this.inside = false;
    this.cut();
    this.voice?.close();
    this.voice = null;
    this.keys.clear();
    // The city below goes back to its own camera while everything is dark for a moment
    const dark = this.page.classList.contains('is-watching') && !this.still;
    this.page.classList.remove('is-watching');
    $('sat').hidden = true;
    $('spy-count').hidden = true;
    $('spy-more').replaceChildren();
    if (dark) this.say('', '', '');
    document.querySelector('.sat-compare')?.remove();
    setTimeout(() => {
      this.screen.close();
      if (inside) this.back?.(to);
      this.page.classList.add('is-out');
    }, dark ? 560 : 0);
    setTimeout(() => {
      this.room?.clear();
      this.space?.clear();
      this.room = this.space = null;
      this.page.hidden = true;
      this.page.className = 'sky spy';
      $('spy-skip').hidden = false;
      // A canvas whose picture was given back can't be used again
      const old = $('spy-room');
      old.replaceWith(old.cloneNode() as HTMLElement);
      $('trace-map').replaceChildren();
      if (inside) this.sound.hush(false);
    }, (this.still ? 0 : 800) + (dark ? 560 : 0));
  }
}
