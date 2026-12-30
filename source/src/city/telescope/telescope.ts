import moonMap from './moon.webp?inline';
import data from './stars.json';
import { cross, dot, moonAt, moonTime, moonWords, planetAt, planets, skyAt, star, sunAt, sunTimes, today, unit, type Dir, type MoonNow } from './heavens';
import { patterns, type Pattern } from './patterns';

const RAD = Math.PI / 180;
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', hour: 'numeric', minute: '2-digit', hour12: true });
const date = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'long', day: 'numeric', month: 'long' });
/** Degrees across the view, for the whole sky and at its closest. */
const WIDE = 88;
const CLOSE = 0.35;
/** The Moon is drawn once at this size, then only turned and scaled. */
const DISC = 1200;
/** The part of the map that is kept: the near side and a little past its edges, in pixels for each degree. */
const MAP = 3686 / 360;

/** The colours of the sky for the height of the Sun in degrees: overhead, halfway down, and at the horizon near the Sun and away from it. */
const AIR: [height: number, ...colours: [number, number, number][]][] = [
  [-16, [6, 10, 19], [13, 21, 37], [34, 48, 74], [34, 48, 74]],
  [-8, [11, 20, 48], [38, 50, 92], [140, 88, 98], [62, 66, 104]],
  [-2, [33, 54, 108], [104, 104, 146], [240, 150, 92], [150, 122, 142]],
  [6, [52, 104, 172], [128, 166, 204], [248, 206, 150], [196, 200, 206]],
  [22, [40, 108, 188], [98, 160, 214], [190, 220, 236], [184, 216, 236]],
];
type Colour = [number, number, number];
const blend = (a: number, b: number, t: number) => a + (b - a) * t;
const mixed = (a: Colour, b: Colour, t: number) => [0, 1, 2].map((i) => blend(a[i]!, b[i]!, t)) as Colour;
const css = (c: Colour) => `rgb(${c.map(Math.round).join(' ')})`;
const smooth = (x: number, from: number, to: number) => {
  const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The sky's colours for one height of the Sun, in the order listed in AIR. */
function airAt(height: number) {
  const step = Math.max(0, Math.min(AIR.length - 2, AIR.findLastIndex(([h]) => h <= height)));
  const [low, high] = [AIR[step]!, AIR[step + 1]!];
  const part = Math.max(0, Math.min(1, (height - low[0]) / (high[0] - low[0])));
  return [1, 2, 3, 4].map((i) => mixed(low[i] as Colour, high[i] as Colour, part)) as [Colour, Colour, Colour, Colour];
}

const MINUTE = 60000;
const DAY = 1440 * MINUTE;
/** How long a whole day takes to play. */
const PLAY = 20000;

interface Target {
  id: string;
  name: string;
  pattern?: Pattern;
  /** The middle, and how many degrees across it is. */
  middle: Dir;
  size: number;
}

/** What the camera is doing. Angles are in degrees: the way round from north, height above the horizon, and width of view. */
interface Look {
  round: number;
  up: number;
  width: number;
}

/** A star's colour, from blue-white through white to orange. */
function tint(bv: number) {
  const stops: [number, number, number, number][] = [[-0.3, 170, 195, 255], [0.1, 220, 230, 255], [0.6, 255, 248, 235], [1.1, 255, 220, 175], [1.8, 255, 185, 130]];
  const i = Math.max(0, Math.min(stops.length - 2, stops.findIndex((s) => s[0] > bv) - 1));
  const at = bv >= 1.8 ? stops.length - 2 : i;
  const [a, b] = [stops[at]!, stops[at + 1]!];
  const t = Math.max(0, Math.min(1, (bv - a[0]) / (b[0] - a[0])));
  return `rgb(${[1, 2, 3].map((n) => Math.round(a[n]! + (b[n]! - a[n]!) * t)).join(' ')})`;
}

/** A soft round light, painted once for each colour. */
function softLight(colour: string, size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const fade = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [at, strength] of [[0, 1], [0.12, 0.55], [0.35, 0.16], [1, 0]] as const) fade.addColorStop(at, colour.replace(')', ` / ${strength})`));
  g.fillStyle = fade;
  g.fillRect(0, 0, size, size);
  return c;
}

/** The view through the telescope: the real sky over Sri Lanka, worked out here and drawn on a flat canvas. */
export class Telescope {
  private view = $<HTMLCanvasElement>('sky-view');
  private g = this.view.getContext('2d')!;
  private section = $('sky');
  private slider = $<HTMLInputElement>('sky-time');
  private stars: { at: Dir; mag: number; colour: string; glow: HTMLCanvasElement | null }[] = [];
  private dust: { at: Dir; size: number; strength: number }[] = [];
  private lines = new Map<string, Dir[][]>();
  private names = new Map<string, Dir>();
  private dustLight = softLight('rgb(170 185 225)', 128);
  private halo = softLight('rgb(255 240 210)', 128);
  private skyline: number[] = [];

  private day = today();
  private sun!: { dir: Dir; radius: number };
  private sunUp = 0;
  /** 0 in daylight, 1 when the sky is fully dark. */
  private dark = 1;
  private clouds: { round: number; up: number; size: number; strength: number }[] = [];
  private cloudLight = softLight('rgb(255 255 255)', 128);
  private glare = softLight('rgb(255 236 190)', 256);
  private at = 0;
  /** The time someone asked for. Some patterns are only up at another time, and the clock comes back here after. */
  private wanted = 0;
  /** True while the view keeps up with the real time. */
  private live = true;
  /** Time on its way to a moment someone chose. */
  private glide: { from: number; to: number; start: number } | null = null;
  /** The whole day passing by itself. `free` is false once someone turns the view, so it stops turning on its own. */
  private playing: { from: number; start: number; free: boolean } | null = null;
  /** Points along the Sun's path across the strip, from 0 at the top to 1 at the bottom, for every 10 minutes. */
  private path: number[] = [];
  private turn!: (d: Dir) => Dir;
  private moon!: MoonNow;
  private planets: { name: string; dir: Dir; mag: number }[] = [];
  private map: Promise<ImageData>;
  private disc: HTMLCanvasElement | null = null;
  private discAt = 0;

  private targets: Target[] = [];
  private chosen: Target | null = null;
  /** When the lines of the chosen pattern began to be drawn. */
  private drawn = 0;
  private look: Look = { round: 90, up: 40, width: WIDE };
  private move: { from: Look; to: Look; start: number; ms: number } | null = null;
  private opened = 0;
  private open = false;
  private stale = true;
  private last = 0;
  private size = { w: 1, h: 1, x: 0, y: 0 };
  private tags = new Map<string, HTMLButtonElement>();
  private onLeave = () => {};

  constructor(private still: boolean) {
    const { stars } = data;
    const glows = new Map<string, HTMLCanvasElement>();
    for (let i = 0; i < stars.length; i += 4) {
      const [ra, dec, mag, bv] = stars.slice(i, i + 4) as [number, number, number, number];
      const colour = tint(bv / 10);
      if (mag < 25 && !glows.has(colour)) glows.set(colour, softLight(colour));
      this.stars.push({ at: star(ra / 100, dec / 100), mag: mag / 10, colour, glow: mag < 25 ? glows.get(colour)! : null });
    }
    for (const [id, parts] of Object.entries(data.lines as Record<string, number[][]>)) {
      this.lines.set(id, parts.map((p) => Array.from({ length: p.length / 2 }, (_, i) => star(p[i * 2]! / 100, p[i * 2 + 1]! / 100))));
    }
    for (const [name, ra, dec] of data.names as [string, number, number][]) this.names.set(name, star(ra / 100, dec / 100));
    this.scatterDust();
    this.buildSkyline();
    this.gatherClouds();
    this.map = this.loadMap();
    this.listen();
  }

  /** The Milky Way, as many soft lights along the plane of the galaxy, brighter towards its centre. */
  private scatterDust() {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pole = star(192.86, 27.13);
    const centre = star(266.4, -28.94);
    const side = cross(pole, centre);
    for (let i = 0; i < 420; i++) {
      const l = random() * Math.PI * 2;
      const nearness = (1 + Math.cos(l)) / 2;
      if (random() > 0.45 + nearness * 0.55) continue;
      const b = (random() + random() + random() - 1.5) * (0.1 + nearness * 0.09);
      this.dust.push({
        at: unit([0, 1, 2].map((n) => (centre[n]! * Math.cos(l) + side[n]! * Math.sin(l)) * Math.cos(b) + pole[n]! * Math.sin(b)) as Dir),
        size: 5 + random() * 9,
        strength: (0.026 + nearness * 0.036) * (0.5 + random()),
      });
    }
  }

  /** Rooftops and trees along the horizon: a height in degrees for every tenth of a degree round. */
  private buildSkyline() {
    let seed = 42;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const line = Array.from({ length: 3600 }, (_, i) => 0.9 + Math.sin((i / 3600) * Math.PI * 14) * 0.35 + Math.sin((i / 3600) * Math.PI * 46) * 0.12);
    for (let i = 10; i < 3520; i += 8 + Math.floor(random() * 34)) {
      const house = random() < 0.4;
      const wide = house ? 22 + Math.floor(random() * 26) : 12 + Math.floor(random() * 38);
      const tall = house ? 1.1 + random() * 1.1 : wide * (0.035 + random() * 0.025);
      const bumps = 2 + random() * 3;
      for (let k = 0; k <= wide; k++) {
        const t = Math.abs(k / wide - 0.5) * 2;
        // A gabled roof with eaves, or the round, leafy head of a tree
        const h = house ? tall + (1 - t) * wide * 0.022 : 0.9 + tall * Math.sqrt(Math.max(0, 1 - t ** 2.4)) + Math.abs(Math.sin((k / wide) * Math.PI * bumps)) * 0.22 + random() * 0.07;
        if (!house || (k > 1 && k < wide - 1)) line[i + k] = Math.max(line[i + k]!, h);
      }
    }
    this.skyline = line;
  }

  /** A few fair-weather clouds for the day, each a handful of soft puffs with a flat base. */
  private gatherClouds() {
    let seed = 11;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 17; i++) {
      const [round, up, wide] = [i * 21.2 + random() * 12, 7 + random() ** 1.6 * 34, 5 + random() * 9];
      for (let k = 0; k < 11; k++) {
        const t = random() * 2 - 1;
        this.clouds.push({ round: round + (t * wide) / Math.cos(up * RAD), up: up + random() * wide * 0.28 * (1 - t * t), size: wide * (0.28 + (1 - Math.abs(t)) * 0.3), strength: 0.25 + random() * 0.3 });
      }
    }
  }

  private async loadMap() {
    const picture = new Image();
    picture.src = moonMap;
    await picture.decode();
    const c = document.createElement('canvas');
    c.width = picture.naturalWidth;
    c.height = picture.naturalHeight;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(picture, 0, 0);
    return g.getImageData(0, 0, c.width, c.height);
  }

  /* ---------- opening and closing ---------- */

  show(onLeave: () => void) {
    this.onLeave = onLeave;
    this.day = today();
    this.open = true;
    this.section.hidden = false;
    this.section.classList.remove('is-out');
    this.wanted = this.day.at;
    this.live = true;
    this.glide = this.playing = null;
    this.setTime(this.wanted);
    this.paintStrip();
    this.setPlaying(null);
    this.listTargets();
    this.resize();
    // By day, look towards the Sun. By night, towards the Moon if it is up.
    const start = this.targets.find((t) => (t.id === 'sun' && this.dark < 0.5) || (t.id === 'moon' && this.turn(t.middle)[2] > 0.25 && this.dark >= 0.5)) ?? this.highest();
    const aim = this.aim(start.middle, WIDE);
    this.look = { ...aim, up: Math.max(this.lowest(WIDE), Math.min(52, aim.up)) };
    this.move = null;
    this.choose(null);
    this.opened = performance.now();
    $('sky-title').focus({ preventScroll: true });
    requestAnimationFrame(this.frame);
  }

  private leave() {
    if (!this.open) return;
    this.open = false;
    this.section.classList.add('is-out');
    setTimeout(() => (this.section.hidden = true), this.still ? 0 : 700);
    this.onLeave();
  }

  /** Everything worth seeing today: the Moon, the Sun, then the patterns of the night from evening to morning. */
  private listTargets() {
    // From six in the evening round to the same time, keeping only the dark hours
    const hours = Array.from({ length: 48 }, (_, i) => this.day.start + ((i + 36) % 48) * 1800e3).filter((at) => this.sunHeight(at) < -12).map(skyAt);
    const found: (Target & { best: number })[] = [];
    for (const pattern of patterns) {
      const points = pattern.lines.flatMap((l) => this.lines.get(l)!.flat());
      const middle = unit(points.reduce((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]] as Dir, [0, 0, 0] as Dir));
      const size = 2 * Math.max(...points.map((p) => Math.acos(Math.min(1, dot(p, middle))))) / RAD;
      const heights = hours.map((turn) => Math.min(...points.map((p) => turn(p)[2])));
      const top = Math.max(...heights);
      if (top > 0.07) found.push({ id: pattern.id, name: pattern.name, pattern, middle, size, best: heights.indexOf(top) });
    }
    found.sort((a, b) => a.best - b.best);
    this.targets = [{ id: 'moon', name: 'The Moon', middle: this.moon.dir, size: 0.52 }, { id: 'sun', name: 'The Sun', middle: this.sun.dir, size: 0.53 }, ...found];
    this.tags.forEach((t) => t.remove());
    this.tags.clear();
    for (const t of this.targets) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tag tag--thing';
      el.textContent = t.name;
      el.addEventListener('click', () => this.choose(t));
      $('sky-names').append(el);
      this.tags.set(t.id, el);
    }
  }

  private highest() {
    return [...this.targets].filter((t) => t.pattern).sort((a, b) => this.turn(b.middle)[2] - this.turn(a.middle)[2])[0] ?? this.targets[0]!;
  }

  /* ---------- time ---------- */

  private setTime(ms: number) {
    this.at = Math.max(this.day.start, Math.min(this.day.end, ms));
    this.turn = skyAt(this.at);
    this.moon = moonAt(this.at);
    this.sun = sunAt(this.at);
    this.sunUp = Math.asin(this.turn(this.sun.dir)[2]) / RAD;
    this.dark = smooth(-this.sunUp, 3, 14);
    this.planets = planets.map(({ name, body }) => ({ name, ...planetAt(body, this.at) }));
    for (const t of this.targets) if (!t.pattern) t.middle = t.id === 'sun' ? this.sun.dir : this.moon.dir;
    const text = clock.format(this.at);
    this.slider.value = String(Math.round((this.at - this.day.start) / 60000));
    this.slider.setAttribute('aria-valuetext', text);
    this.placeHandle();
    $('sky-clock').textContent = text;
    $('sky-when').textContent = `Over Sri Lanka, ${date.format(this.at)}`;
    this.stale = true;
    if (!this.playing && !this.glide && Math.abs(this.at - this.discAt) > 45 * MINUTE) void this.paintMoon();
  }

  /** How high the lowest part of something is, as the sine of its angle above the horizon. */
  private height(t: Target, turn = this.turn) {
    if (!t.pattern) return turn(t.middle)[2];
    return Math.min(...t.pattern.lines.flatMap((l) => this.lines.get(l)!.flat()).map((p) => turn(p)[2]));
  }

  /** The strip under the time: the day in the sky's own colours, the Sun's path across it, and its key moments. */
  private paintStrip() {
    const { start } = this.day;
    const heights = Array.from({ length: 145 }, (_, i) => this.sunHeight(start + i * 10 * MINUTE));
    const top = Math.max(...heights);
    this.path = heights.map((h) => (h > 0 ? 0.66 - (h / top) * 0.44 : 0.66 + Math.min(1, -h / 60) * 0.16));
    // The handle can't pass the rounded ends, so everything is laid out between the places it can reach
    const across = (share: number) => `calc(var(--end) + ${share.toFixed(4)} * (100% - 2 * var(--end)))`;
    const colours = heights.filter((_, i) => i % 2 === 0).map((h, i) => {
      const [high, middle, warm] = airAt(h);
      return `${css(h > 8 || h < -10 ? mixed(high, middle, 0.6) : mixed(middle, warm, 0.7))} ${across(i / 72)}`;
    });
    $('sky-strip').style.setProperty('--day', `linear-gradient(to right, ${colours.join(', ')})`);
    $('sky-path').setAttribute('d', this.path.map((y, i) => `${i ? 'L' : 'M'}${i * 10} ${(y * 100).toFixed(1)}`).join(''));

    const { rise, set } = (this.suns = sunTimes(start));
    const moon = moonTime(start);
    const moments = [{ name: 'Sunrise', at: rise }, { name: 'Sunset', at: set }, ...(moon ? [moon] : [])].sort((a, b) => a.at - b.at);
    $('sky-ticks').replaceChildren(...moments.map((m) => {
      const tick = document.createElement('i');
      tick.dataset.of = m.name.startsWith('Moon') ? 'moon' : 'sun';
      tick.style.left = across((m.at - start) / DAY);
      return tick;
    }));
    $('sky-moments').replaceChildren(...moments.map((m) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.of = m.name.startsWith('Moon') ? 'moon' : 'sun';
      button.append(m.name, ' ', Object.assign(document.createElement('b'), { textContent: clock.format(m.at) }));
      // A few minutes on, so there is something to see above the rooftops
      button.addEventListener('click', () => this.visit(m.at + (m.name === 'Sunrise' ? 26 : m.name === 'Moonrise' ? 32 : -26) * MINUTE, m.name.startsWith('Moon') ? 'moon' : 'sun'));
      return button;
    }));
    this.placeHandle();
  }

  private placeHandle() {
    if (!this.path.length) return;
    const along = Math.max(0, Math.min(143.99, (this.at - this.day.start) / (10 * MINUTE)));
    const i = Math.floor(along);
    const handle = $('sky-handle');
    handle.style.setProperty('--along', String(along / 144));
    handle.style.top = `${(blend(this.path[i]!, this.path[i + 1]!, along - i) * 100).toFixed(1)}%`;
    handle.classList.toggle('is-moon', this.sunUp < -4);
    $('sky-now').setAttribute('aria-pressed', String(this.live));
  }

  /** Glides to a moment in the day, facing the Sun or Moon if one is given. */
  private visit(ms: number, face?: 'sun' | 'moon') {
    this.setPlaying(null);
    this.live = false;
    if (face) {
      if (this.chosen) this.choose(null);
      const [x, y] = skyAt(ms)((face === 'sun' ? sunAt(ms) : moonAt(ms)).dir);
      this.goTo({ round: Math.atan2(-y, x) / RAD, up: this.lowest(WIDE), width: WIDE }, 1500);
    }
    if (this.still) {
      this.setTime(ms);
      this.settle();
    } else this.glide = { from: this.at, to: ms, start: performance.now() };
  }

  /** What is left to do once time stops moving. */
  private settle() {
    this.glide = null;
    this.wanted = this.at;
    void this.paintMoon();
    this.say();
  }

  /** Puts the words for this moment on the page, but only when they change, so screen readers aren't flooded. */
  private say() {
    const words = this.words();
    if ($('sky-text').textContent !== words) $('sky-text').textContent = words;
  }

  private goLive() {
    // After midnight, now is in a new day
    const day = today();
    if (day.start !== this.day.start) {
      this.day = day;
      this.listTargets();
      this.paintStrip();
    }
    if (this.chosen?.pattern) this.stepBack();
    this.visit(Date.now());
    this.live = true;
    this.placeHandle();
  }

  private setPlaying(play: Telescope['playing']) {
    const before = this.playing;
    this.playing = play;
    const button = $('sky-play');
    button.classList.toggle('is-playing', !!play);
    button.querySelector('span')!.textContent = play ? 'Pause' : 'Play the day';
    if (before && !play) {
      // Stopped after midnight, the same hour is shown on the day it started from
      const day = today(before.from);
      const over = this.at >= day.start + DAY;
      this.day = day;
      if (over) this.setTime(this.at - DAY);
      this.settle();
    }
  }

  private play() {
    if (this.playing) return this.setPlaying(null);
    if (this.chosen) this.choose(null);
    this.glide = null;
    this.live = false;
    this.setPlaying({ from: this.at, start: performance.now(), free: !this.still });
    this.placeHandle();
  }

  /** Moves time on, if it is gliding, playing or keeping up with the clock. */
  private stepTime(now: number) {
    if (this.glide) {
      const { from, to, start } = this.glide;
      const t = Math.max(0, Math.min(1, (now - start) / 1500));
      this.setTime(blend(from, to, smooth(t, 0, 1)));
      this.say();
      if (t === 1) this.settle();
    } else if (this.playing) {
      const { from, start, free } = this.playing;
      const t = Math.max(0, Math.min(1, (now - start) / PLAY));
      const at = from + t * DAY;
      if (at > this.day.end) this.day = today(at);
      this.setTime(at);
      this.say();
      if (free) this.pan(at, Math.min(1, Math.max(0, now - this.last) / 900));
      if (t === 1) this.setPlaying(null);
    } else if (this.live && Date.now() - this.at > MINUTE / 2) this.setTime(this.wanted = Date.now());
  }

  /** While the day plays, the view follows the Sun from east to west, then turns back through the south by night. */
  private pan(at: number, share: number) {
    const { rise, set } = this.suns;
    const time = (((at - rise) % DAY) + DAY) % DAY;
    const long = set - rise;
    const day = time < long ? time / long : 1 - (time - long) / (DAY - long);
    this.move = null;
    const to = { round: blend(104, 256, day), up: this.lowest(WIDE) + 16 * Math.sin(Math.PI * day), width: WIDE };
    const turn = ((((to.round - this.look.round) % 360) + 540) % 360) - 180;
    this.look = { round: this.look.round + turn * share, up: blend(this.look.up, to.up, share), width: blend(this.look.width, to.width, share) };
  }
  private suns = { rise: 0, set: 0 };

  /** The lowest the view tips, so the ground stays a strip along the bottom behind the words. */
  private lowest(width: number) {
    const { w, h, y } = this.size;
    const scale = Math.min(w, h * 1.3) / 2 / (2 * Math.tan((width * RAD) / 4));
    return (2 * Math.atan((h * (w <= 760 ? 0.5 : 0.8) - y) / (2 * scale))) / RAD;
  }

  private sunHeight(ms: number) {
    return Math.asin(skyAt(ms)(sunAt(ms).dir)[2]) / RAD;
  }

  /** The time today when something stands highest. Patterns wait for the dark, and the Moon looks better in it. */
  private bestTime(t: Target) {
    let best = { at: this.at, up: -9 };
    for (let at = this.day.start; at <= this.day.end; at += 15 * 60000) {
      const turn = skyAt(at);
      const night = t.id !== 'sun' && this.sunHeight(at) < -12;
      if (t.pattern && !night) continue;
      const up = (t.pattern ? this.height(t, turn) : turn((t.id === 'sun' ? sunAt(at) : moonAt(at)).dir)[2]) + (t.id === 'moon' && !night ? -0.7 : 0);
      if (up > best.up) best = { at, up };
    }
    return best.at;
  }

  /* ---------- choosing ---------- */

  private choose(target: Target | null) {
    if (target) {
      this.setPlaying(null);
      if (this.glide) this.settle();
    }
    this.chosen = target;
    if (target && this.at !== this.wanted) this.setTime(this.wanted);
    if (target && (this.height(target) < 0.1 || (target.pattern && this.dark < 0.8))) {
      this.live = false;
      this.setTime(this.bestTime(target));
    }
    $('sky-title').textContent = target ? target.name : 'The sky over Sri Lanka';
    $('sky-text').textContent = this.words();
    $('sky-credit').hidden = target?.id !== 'moon';
    const at = target ? this.targets.indexOf(target) : -1;
    const n = this.targets.length;
    $('sky-next').querySelector('b')!.textContent = this.targets[(at + 1) % n]!.name;
    $('sky-previous').querySelector('b')!.textContent = this.targets[(Math.max(at, 0) - 1 + n) % n]!.name;
    this.tags.forEach((el, id) => el.setAttribute('aria-pressed', String(id === target?.id)));
    this.resize();
    if (target) {
      const { w, h } = this.size;
      const room = Math.min(1, (w < h ? w * 0.9 : h * 0.72) / Math.min(w, h * 1.3));
      const width = target.pattern ? Math.min(WIDE, Math.max(w < h ? 22 : 34, (target.size * 1.12) / room)) : ((target.id === 'sun' ? this.sun : this.moon).radius * 2) / RAD / (w < h ? 0.82 : 0.58);
      this.goTo(this.aim(target.middle, width), target.pattern ? 1500 : 2600);
      this.drawn = performance.now() + (this.still ? -5000 : 1100);
    }
    this.stale = true;
  }

  /** Chooses the Moon, or the pattern with a star nearest to a click. */
  private pick(x: number, y: number) {
    const { fixed, scale } = this.lens();
    const away = (d: Dir) => {
      const [a, b, z] = fixed(d);
      return z > 0 ? Math.hypot(a - x, b - y) : Infinity;
    };
    let best: { t: Target; far: number } | null = null;
    for (const t of this.targets) {
      if (t.pattern && this.dark < 0.5) continue;
      const far = t.pattern ? Math.min(...t.pattern.lines.flatMap((l) => this.lines.get(l)!.flat()).map(away)) : away(t.middle) - this.moon.radius * scale - 8;
      if (far < 32 && far < (best?.far ?? Infinity)) best = { t, far };
    }
    if (best && best.t !== this.chosen) this.choose(best.t);
  }

  /** Back to the wide view, facing the same way. */
  private stepBack() {
    this.choose(null);
    this.goTo({ ...this.look, up: Math.max(this.lowest(WIDE), Math.min(60, this.look.up)), width: WIDE }, 1200);
  }

  private step(by: number) {
    const n = this.targets.length;
    const at = this.chosen ? this.targets.indexOf(this.chosen) : by > 0 ? -1 : 0;
    this.choose(this.targets[(at + by + n) % n]!);
  }

  /** What to say about what is chosen, or about the sky at this hour. */
  private words() {
    const t = this.chosen;
    if (t?.pattern) return t.pattern.text;
    if (t?.id === 'moon') return this.moonText();
    if (t) {
      const { rise, set } = sunTimes(this.day.start);
      return `It rises at ${clock.format(rise)} and sets at ${clock.format(set)} today. This view is safe, but never point a real telescope at the Sun.`;
    }
    if (this.dark > 0.5) return 'Drag to look around, and choose a star pattern or the Moon.';
    if (this.dark > 0.02) return this.at - this.day.start > 12 * 3600e3 ? 'The Sun has set and the first stars are coming out.' : 'The last stars are fading. The Sun is on its way up.';
    return 'The stars are still up there, hidden by daylight. Move the time to sunset to see them come out.';
  }

  private moonText() {
    const { phase, lit, km, nextFull } = moonWords(this.at);
    const now = `${phase}, ${lit}% lit and about ${km.toLocaleString('en-GB')} km away.`;
    const next = phase === 'Full Moon' || !nextFull ? '' : ` The next full Moon is on ${nextFull}.`;
    return now + (this.dark < 0.5 ? ' It is up in daylight, so it looks pale.' : '') + next;
  }

  /* ---------- looking ---------- */

  private aim(d: Dir, width: number): Look {
    const [x, y, z] = this.turn(d);
    return { round: Math.atan2(-y, x) / RAD, up: Math.asin(z) / RAD, width };
  }

  private goTo(to: Look, ms: number) {
    const from = { ...this.look };
    to.round = from.round + ((((to.round - from.round) % 360) + 540) % 360) - 180;
    if (this.still) this.look = to;
    else this.move = { from, to, start: performance.now(), ms };
    this.stale = true;
  }

  private stepMove(now: number) {
    const m = this.move;
    if (!m) return;
    const t = Math.max(0, Math.min(1, (now - m.start) / m.ms));
    const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    // Between two close views the picture widens on the way, so people see where they are going
    const gap = Math.hypot(m.to.round - m.from.round, m.to.up - m.from.up);
    const between = Math.min(WIDE, Math.max(m.from.width, m.to.width, gap * 1.1));
    // Turn while the view is wide, and zoom in after
    const narrow = m.to.width < 5 ? Math.min(1, e * 1.7) : m.from.width < 5 ? Math.max(0, e * 1.7 - 0.7) : e;
    const mix = (a: number, b: number, k: number) => a + (b - a) * k;
    this.look.round = mix(m.from.round, m.to.round, narrow);
    this.look.up = mix(m.from.up, m.to.up, narrow);
    const plain = mix(Math.log(m.from.width), Math.log(m.to.width), e);
    this.look.width = Math.exp(plain + Math.max(0, Math.log(between) - Math.max(Math.log(m.from.width), Math.log(m.to.width))) * Math.sin(Math.PI * e));
    this.stale = true;
    if (t === 1) this.move = null;
  }

  private drag(dx: number, dy: number) {
    this.move = null;
    if (this.playing) this.playing.free = false;
    const per = this.look.width / Math.min(this.size.w, this.size.h * 1.3);
    this.look.round -= (dx * per) / Math.max(0.25, Math.cos(this.look.up * RAD));
    this.look.up = Math.max(this.lowest(this.look.width), Math.min(86, this.look.up + dy * per));
    this.stale = true;
  }

  private zoom(by: number) {
    this.move = null;
    this.look.width = Math.max(CLOSE, Math.min(110, this.look.width * by));
    if (this.playing) this.playing.free = false;
    if (!this.chosen) this.look.up = Math.max(this.look.up, this.lowest(this.look.width));
    this.stale = true;
  }

  private listen() {
    const c = this.view;
    const fingers = new Map<number, { x: number; y: number }>();
    c.addEventListener('pointerdown', (e) => {
      c.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    });
    c.addEventListener('pointermove', (e) => {
      const before = fingers.get(e.pointerId);
      if (!before) return;
      const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const [was, is] = [before, { x: e.clientX, y: e.clientY }].map((p) => Math.hypot(p.x - other.x, p.y - other.y)) as [number, number];
        if (is > 10) this.zoom(was / is);
      } else this.drag(e.clientX - before.x, e.clientY - before.y);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    });
    let down = { x: 0, y: 0, at: 0 };
    c.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY, at: performance.now() }));
    c.addEventListener('pointerup', (e) => {
      const tap = fingers.size === 1 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && performance.now() - down.at < 600;
      if (tap && !this.move) this.pick(e.clientX, e.clientY);
    });
    for (const type of ['pointerup', 'pointercancel'] as const) c.addEventListener(type, (e) => fingers.delete(e.pointerId));
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.003));
    }, { passive: false });
    this.slider.addEventListener('input', () => {
      const to = this.day.start + Number(this.slider.value) * MINUTE;
      this.setPlaying(null);
      this.live = false;
      this.glide = null;
      this.wanted = to;
      this.setTime(to);
      // Stay on what is being watched while the sky turns, until it sets
      if (this.chosen && this.turn(this.chosen.middle)[2] < 0.01) this.stepBack();
      else if (this.chosen && !this.move) this.look = this.aim(this.chosen.middle, this.look.width);
      this.say();
    });
    $('sky-now').addEventListener('click', () => this.goLive());
    $('sky-play').addEventListener('click', () => this.play());
    $('sky-next').addEventListener('click', () => this.step(1));
    $('sky-previous').addEventListener('click', () => this.step(-1));
    $('sky-leave').addEventListener('click', () => this.leave());
    addEventListener('keydown', (e) => {
      if (!this.open || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') {
        if (this.chosen) {
          this.stepBack();
        } else this.leave();
      } else if (e.target === this.slider) return;
      else if (e.key === 'ArrowRight') this.step(1);
      else if (e.key === 'ArrowLeft') this.step(-1);
      else if (e.key === '+' || e.key === '=') this.zoom(0.8);
      else if (e.key === '-') this.zoom(1.25);
    });
    addEventListener('resize', () => this.open && this.resize());
  }

  private resize() {
    const w = innerWidth;
    const h = innerHeight;
    const sharp = Math.min(2, devicePixelRatio);
    if (this.view.width !== Math.round(w * sharp) || this.view.height !== Math.round(h * sharp)) {
      this.view.width = Math.round(w * sharp);
      this.view.height = Math.round(h * sharp);
    }
    // The middle of the view sits clear of the words
    this.size = w <= 760 ? { w, h, x: w / 2, y: h * 0.33 } : { w, h, x: w * 0.56, y: h * 0.42 };
    this.stale = true;
  }

  /* ---------- drawing ---------- */

  private frame = (now: number) => {
    if (!this.open) return;
    requestAnimationFrame(this.frame);
    this.stepTime(now);
    this.stepMove(now);
    const joining = now - this.drawn < 1600;
    // Twinkling needs only a few pictures a second
    if (!this.stale && !joining && (this.still || now - this.last < 60)) return;
    this.last = now;
    this.stale = false;
    this.draw(now);
  };

  /** Works out where directions land on the screen, for the way the telescope points now. */
  private lens() {
    const { round, up, width } = this.look;
    const { w, h, x: cx, y: cy } = this.size;
    const [a, b] = [round * RAD, up * RAD];
    const f: Dir = [Math.cos(b) * Math.cos(a), -Math.cos(b) * Math.sin(a), Math.sin(b)];
    const r: Dir = [-Math.sin(a), -Math.cos(a), 0];
    const u = cross(r, f);
    const scale = Math.min(w, h * 1.3) / 2 / (2 * Math.tan((width * RAD) / 4));
    /** From a direction above the horizon to the screen. The third number is how far round it is: 1 ahead, -1 behind. */
    const flat = (d: Dir): [number, number, number] => {
      const z = dot(d, f);
      const k = (2 * scale) / Math.max(0.02, 1 + z);
      return [cx + dot(d, r) * k, cy - dot(d, u) * k, z];
    };
    return { flat, fixed: (d: Dir) => flat(this.turn(d)), scale };
  }

  private draw(now: number) {
    const { g, size: { w, h } } = this;
    const { flat, fixed, scale } = this.lens();
    const wide = Math.max(0, Math.min(1, (this.look.width - 8) / 60));
    const sharp = this.view.width / w;
    g.setTransform(sharp, 0, 0, sharp, 0, 0);

    // The sky, a little lighter near the ground
    const ground = flat([Math.cos(this.look.round * RAD), -Math.sin(this.look.round * RAD), 0])[1];
    const reach = Math.max(300, scale * 1.1);
    const air = g.createLinearGradient(0, ground - reach, 0, ground);
    const [top, middle, warm, cool] = airAt(this.sunUp);
    const [sx, sy] = this.turn(this.sun.dir);
    const facing = (1 + Math.cos(this.look.round * RAD - Math.atan2(-sy, sx))) / 2;
    air.addColorStop(0, css(top));
    air.addColorStop(0.6, css(middle));
    air.addColorStop(1, css(mixed(cool, warm, facing ** 2)));
    g.fillStyle = air;
    g.fillRect(0, 0, w, h);

    const onScreen = (x: number, y: number, room = 0) => x > -room && x < w + room && y > -room && y < h + room;
    if (wide * this.dark > 0) {
      g.globalCompositeOperation = 'lighter';
      for (const d of this.dust) {
        const [x, y, z] = fixed(d.at);
        const s = d.size * RAD * scale * 2;
        if (z < -0.3 || !onScreen(x, y, s)) continue;
        g.globalAlpha = d.strength * wide * this.dark ** 4;
        g.drawImage(this.dustLight, x - s, y - s, s * 2, s * 2);
      }
      g.globalCompositeOperation = 'source-over';
      g.globalAlpha = 1;
    }

    this.drawPatterns(now, fixed, wide);

    // Brighter stars are larger. Zooming in shows the faint ones better.
    const near = Math.min(1.7, Math.max(1, Math.sqrt(60 / this.look.width)));
    // As the sky darkens the brightest stars come out first
    const faintest = this.dark * 8 - 1.5;
    this.stars.forEach((s, i) => {
      if (s.mag > faintest) return;
      const out = Math.min(1, faintest - s.mag);
      const [x, y, z] = fixed(s.at);
      if (z < -0.2 || !onScreen(x, y, 40)) return;
      const twinkle = this.still ? 1 : 1 + Math.sin(now * 0.004 * (1 + (i % 5) * 0.23) + i * 1.7) * 0.16;
      const r = Math.max(0.45, (2.75 - s.mag * 0.42) * 0.85) * near;
      if (s.glow) {
        const big = r * (5.5 + (2.5 - s.mag)) * twinkle;
        g.globalAlpha = out;
        g.drawImage(s.glow, x - big, y - big, big * 2, big * 2);
      }
      g.globalAlpha = out * Math.max(0.28, Math.min(1, 1.25 - s.mag * 0.17)) * (s.mag < 4 ? Math.min(1, twinkle) : 1);
      g.fillStyle = s.colour;
      if (r < 0.9) g.fillRect(x - r, y - r, r * 2, r * 2);
      else {
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    });

    g.font = '500 13px "Hanken Grotesk Variable", system-ui, sans-serif';
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    for (const p of this.dark > 0.25 ? this.planets : []) {
      const [x, y, z] = fixed(p.dir);
      if (z < 0 || !onScreen(x, y, 40)) continue;
      const r = Math.max(2, 3.4 - p.mag * 0.5) * near;
      g.drawImage(this.halo, x - r * 6, y - r * 6, r * 12, r * 12);
      g.fillStyle = p.name === 'Mars' ? '#ffb489' : '#fff3d6';
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      this.write(p.name, x + r + 7, y, '#ffe3a6');
    }
    this.drawSun(fixed, scale);
    this.drawMoon(fixed, scale);
    this.drawClouds(flat, scale);
    if (this.chosen?.pattern) {
      const shown = Math.max(0, Math.min(1, (now - this.drawn - 900) / 500));
      for (const name of this.chosen.pattern.stars) {
        const [x, y] = fixed(this.names.get(name)!);
        g.globalAlpha = shown * this.dark;
        const before = x + 20 + g.measureText(name).width > w;
        g.textAlign = before ? 'right' : 'left';
        this.write(name, x + (before ? -11 : 11), y, '#f1f2f4');
      }
      g.globalAlpha = 1;
      g.textAlign = 'left';
    }
    this.drawGround(flat);
    this.openUp(now);
    this.placeTags(fixed);
  }

  private write(text: string, x: number, y: number, colour: string) {
    const { g } = this;
    g.lineWidth = 3;
    g.lineJoin = 'round';
    g.strokeStyle = 'rgb(8 12 22 / 0.75)';
    g.strokeText(text, x, y);
    g.fillStyle = colour;
    g.fillText(text, x, y);
  }

  private drawPatterns(now: number, fixed: (d: Dir) => [number, number, number], wide: number) {
    const { g } = this;
    g.lineCap = 'round';
    for (const t of this.targets) {
      if (!t.pattern) continue;
      const bright = t === this.chosen;
      if (!this.dark || (!bright && (this.chosen || wide === 0))) continue;
      const share = bright ? Math.max(0, Math.min(1, (now - this.drawn) / 1100)) : 1;
      g.strokeStyle = bright ? '#d9b776' : 'rgb(170 190 230)';
      g.globalAlpha = (bright ? 0.9 : 0.3 * wide) * this.dark;
      g.lineWidth = bright ? 1.6 : 1;
      for (const line of t.pattern.lines.flatMap((l) => this.lines.get(l)!)) {
        const spots = line.map(fixed);
        if (spots.some((s) => s[2] < 0)) continue;
        const parts = spots.length - 1;
        for (let i = 0; i < parts; i++) {
          // Lines are drawn one after another, and stop short of the stars they join
          const k = Math.max(0, Math.min(1, share * parts - i));
          const [a, b] = [spots[i]!, spots[i + 1]!];
          const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const gap = Math.min(length / 4, 6);
          if (!k || length < 1) continue;
          const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
          const to = gap + (length - gap * 2) * k;
          g.beginPath();
          g.moveTo(a[0] + ux * gap, a[1] + uy * gap);
          g.lineTo(a[0] + ux * to, a[1] + uy * to);
          g.stroke();
        }
      }
    }
    g.globalAlpha = 1;
  }

  /** Paints the Moon with its north at the top, lit from where the Sun really is. */
  private async paintMoon() {
    const { moon, at } = this;
    this.discAt = at;
    const map = await this.map;
    if (this.discAt !== at) return;
    const disc = document.createElement('canvas');
    disc.width = disc.height = DISC;
    const g = disc.getContext('2d')!;
    const out = g.createImageData(DISC, DISC);
    const back: Dir = [-moon.dir[0], -moon.dir[1], -moon.dir[2]];
    const lean = dot(moon.north, back);
    const up = unit(moon.north.map((n, i) => n - back[i]! * lean) as Dir);
    const right = cross(moon.dir, up);
    const [r, u, b, sun] = [right, up, back, moon.toSun].map(moon.own) as [Dir, Dir, Dir, Dir];
    const R = DISC / 2 - 2;
    for (let py = 0; py < DISC; py++) {
      const Y = (DISC / 2 - py - 0.5) / R;
      for (let px = 0; px < DISC; px++) {
        const X = (px + 0.5 - DISC / 2) / R;
        const rr = X * X + Y * Y;
        if (rr > 1.01) continue;
        const Z = Math.sqrt(Math.max(0, 1 - rr));
        const nx = r[0] * X + u[0] * Y + b[0] * Z;
        const ny = r[1] * X + u[1] * Y + b[1] * Z;
        const nz = r[2] * X + u[2] * Y + b[2] * Z;
        const mx = Math.max(0, Math.min(map.width - 2, map.width / 2 + (Math.atan2(ny, nx) / RAD) * MAP));
        const my = Math.max(0, Math.min(map.height - 2, (90 - Math.asin(Math.max(-1, Math.min(1, nz))) / RAD) * MAP));
        const [x0, y0] = [Math.floor(mx), Math.floor(my)];
        const [fx, fy] = [mx - x0, my - y0];
        const p = (y0 * map.width + x0) * 4;
        const light = Math.max(0, nx * sun[0] + ny * sun[1] + nz * sun[2]);
        // Dust sends light straight back, so a full Moon looks flat and evenly bright and not like a ball
        const lit = light ? (light / (light + Z + 0.02)) * 2 : 0;
        const o = (py * DISC + px) * 4;
        for (let c = 0; c < 3; c++) {
          const row = p + c;
          const below = row + map.width * 4;
          const v = ((map.data[row]! * (1 - fx) + map.data[row + 4]! * fx) * (1 - fy) + (map.data[below]! * (1 - fx) + map.data[below + 4]! * fx) * fy) / 255;
          // A little earthlight keeps the dark side just visible
          out.data[o + c] = 255 * Math.min(1, v ** 1.35 * (1.32 * lit * [1, 0.97, 0.91][c]!) + v * [0.02, 0.026, 0.038][c]!);
        }
        out.data[o + 3] = 255 * Math.max(0, Math.min(1, (1 - Math.sqrt(rr)) * R + 0.5));
      }
    }
    g.putImageData(out, 0, 0);
    this.disc = disc;
    const small = $<HTMLCanvasElement>('sky-moon').getContext('2d')!;
    small.clearRect(0, 0, 56, 56);
    small.imageSmoothingQuality = 'high';
    small.drawImage(disc, 0, 0, 56, 56);
    this.stale = true;
  }

  private drawMoon(fixed: (d: Dir) => [number, number, number], scale: number) {
    const { g, moon, size } = this;
    const [x, y, z] = fixed(moon.dir);
    if (z < 0) return;
    // In the wide view the real size would be a few pixels, so it is drawn a little larger there
    const r = Math.max(moon.radius * scale, 9);
    if (x < -r * 4 || x > size.w + r * 4 || y < -r * 4 || y > size.h + r * 4) return;
    const glow = r * (r > 60 ? 1.9 : 5);
    g.globalAlpha = (r > 60 ? 0.35 : 0.6) * this.dark;
    g.drawImage(this.halo, x - glow, y - glow, glow * 2, glow * 2);
    g.globalAlpha = 1;
    if (!this.disc) return;
    const ahead = unit(moon.dir.map((n, i) => n + moon.north[i]! * 0.002) as Dir);
    const [nx, ny] = fixed(ahead);
    g.save();
    g.translate(x, y);
    g.rotate(Math.atan2(nx - x, y - ny));
    g.imageSmoothingQuality = 'high';
    // The unlit part takes the colour of the sky in front of it, blue by day
    g.globalCompositeOperation = 'screen';
    g.globalAlpha = 0.62 + this.dark * 0.38;
    g.drawImage(this.disc, -r, -r, r * 2, r * 2);
    g.restore();
  }

  private drawSun(fixed: (d: Dir) => [number, number, number], scale: number) {
    const { g, sun, size: { w, h } } = this;
    const [x, y, z] = fixed(sun.dir);
    if (z < 0 || this.sunUp < -8) return;
    const close = this.chosen?.id === 'sun' ? 1 - smooth(this.look.width, 2, 14) : 0;
    // Close up it is seen as through a dark filter, so the disc shows and not the glare
    g.fillStyle = `rgb(14 9 6 / ${close * 0.9})`;
    if (close) g.fillRect(0, 0, w, h);
    const r = Math.max(sun.radius * scale, 13);
    const low = 1 - smooth(this.sunUp, 0, 18);
    const glow = Math.max(r * 2.4, h * 0.55 * (1 - close));
    g.globalCompositeOperation = 'screen';
    g.globalAlpha = 0.95 - close * 0.5;
    g.drawImage(this.glare, x - glow, y - glow, glow * 2, glow * 2);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    const face = g.createRadialGradient(x, y, 0, x, y, r);
    const heart = mixed(mixed([255, 252, 238], [255, 214, 140], low), [255, 226, 150], close);
    face.addColorStop(0, css(heart));
    face.addColorStop(0.7, css(mixed(heart, [255, 190, 96], close * 0.55)));
    face.addColorStop(1, css(mixed(heart, [226, 112, 36], Math.max(close * 0.85, low * 0.4))));
    g.fillStyle = face;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  }

  private drawClouds(flat: (d: Dir) => [number, number, number], scale: number) {
    const { g, size: { w, h } } = this;
    const show = (1 - this.dark) * smooth(this.look.width, 8, 40);
    if (!show) return;
    // They drift as the day goes by
    const drift = ((this.at - this.day.start) / 3600e3) * 5;
    for (const c of this.clouds) {
      const [a, b] = [(c.round + drift) * RAD, c.up * RAD];
      const [x, y, z] = flat([Math.cos(b) * Math.cos(a), -Math.cos(b) * Math.sin(a), Math.sin(b)]);
      const s = c.size * RAD * scale * 1.9;
      if (z < 0 || x < -s || x > w + s || y < -s || y > h + s) continue;
      g.globalAlpha = c.strength * show * (0.45 + 0.55 * smooth(this.sunUp, -4, 12));
      g.drawImage(this.cloudLight, x - s, y - s * 0.62, s * 2, s * 1.24);
    }
    g.globalAlpha = 1;
  }

  /** Rooftops and trees along the horizon, with the four directions. */
  private drawGround(flat: (d: Dir) => [number, number, number]) {
    const { g, size: { w, h } } = this;
    const { round } = this.look;
    const point = (angle: number, up: number) => flat([Math.cos(up * RAD) * Math.cos(angle * RAD), -Math.cos(up * RAD) * Math.sin(angle * RAD), Math.sin(up * RAD)]);
    if (point(round, 5)[1] > h + 60) return;
    g.beginPath();
    const first = Math.round((round - 88) * 10);
    for (let i = 0; i <= 1760; i++) {
      const [x, y] = point((first + i) / 10, this.skyline[(((first + i) % 3600) + 3600) % 3600]!);
      if (i) g.lineTo(x, y);
      else {
        g.moveTo(x, Math.max(h, y) + 400);
        g.lineTo(x, y);
      }
      if (i === 1760) g.lineTo(x, Math.max(h, y) + 400);
    }
    g.closePath();
    g.fillStyle = css(mixed([9, 13, 20], [44, 66, 54], smooth(this.sunUp, -8, 14)));
    g.fill();
    g.textAlign = 'center';
    for (const [name, angle] of [['North', 0], ['East', 90], ['South', 180], ['West', 270]] as const) {
      const [x, y, z] = point(angle, -1.2);
      if (z > 0.2 && x > 20 && x < w - 20) this.write(name, x, y, '#c5c8c6');
    }
    g.textAlign = 'left';
  }

  /** On opening, the round end of the telescope widens until it fills the screen. */
  private openUp(now: number) {
    const { g, size: { w, h, x, y } } = this;
    const t = this.still ? 1 : Math.min(1, (now - this.opened) / 1300);
    const far = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const r = far * (0.04 + 1.16 * (1 - (1 - t) ** 3));
    if (t < 1) this.stale = true;
    const edge = g.createRadialGradient(x, y, r * 0.72, x, y, r);
    edge.addColorStop(0, 'rgb(4 6 10 / 0)');
    edge.addColorStop(0.8, `rgb(4 6 10 / ${t < 1 ? 0.6 : 0.25})`);
    edge.addColorStop(1, `rgb(4 6 10 / ${t < 1 ? 1 : 0.5})`);
    g.fillStyle = edge;
    g.fillRect(0, 0, w, h);
  }

  /** Names to click in the wide view. Anything chosen has its name in the corner already. */
  private placeTags(fixed: (d: Dir) => [number, number, number]) {
    const { w, h } = this.size;
    const kept: { x: number; y: number; w: number }[] = [];
    const busy = this.move || performance.now() - this.opened < (this.still ? 0 : 900);
    for (const t of this.targets) {
      const el = this.tags.get(t.id)!;
      const [x, y0, z] = fixed(t.middle);
      const y = t.pattern ? y0 : y0 - 34;
      const wide = el.offsetWidth;
      const clear = kept.every((k) => Math.abs(k.x - x) > (k.w + wide) / 2 + 6 || Math.abs(k.y - y) > 42);
      const on = !busy && !this.chosen && (!t.pattern || this.dark > 0.5) && z > 0.2 && this.turn(t.middle)[2] > 0.06 && this.look.width > 20 && x > wide / 2 && x < w - wide / 2 && y > 90 && y < h * (w <= 760 ? 0.62 : 0.8) && !(w > 760 && ((x < 520 && y > h - 215) || (x > w - 500 && y > h - 270))) && clear;
      el.classList.toggle('is-on', on);
      if (!on) continue;
      kept.push({ x, y, w: wide });
      el.style.transform = `translate(-50%, -50%) translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    }
  }
}
