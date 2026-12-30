import * as THREE from 'three';

/*
 * The midnight show. Everything in it follows from one number, the seconds since midnight, so it can be
 * played again, played from the middle, or looked at in a still picture.
 */

export interface ShowOptions {
  kind: 'christmas' | 'new-year';
  /** At New Year these come first, and fall for the others. */
  before?: string[];
  /** The words the last fireworks write, line by line, for a wide screen and for a tall one. */
  words: { wide: string[]; tall: string[] };
  /** The short version starts at midnight and is over sooner. */
  whole: boolean;
  /** Width of the screen divided by its height. */
  aspect: number;
  colours: number[];
}

/** When things happen, in seconds after midnight. */
export interface Cues {
  /** The camera sets off for the square, and the lights go down. */
  start: number;
  /** The tree is lit from the bottom up between these two. */
  tree: [number, number];
  /** The camera pulls back to the sea and the sky. */
  sky: [number, number];
  words: number;
  santa: [number, number];
  /** The greeting on the page. */
  greeting: number;
  home: number;
  end: number;
  /** At New Year: when the first words are written, and the first sunrise of the year. */
  before?: number;
  dawn?: [number, number];
}

const NEVER: [number, number] = [1e6, 1e6 + 1];
export const cues = (whole: boolean, kind: ShowOptions['kind'] = 'christmas'): Cues => kind === 'new-year' ? newYear(whole) : whole
  ? { start: -10, tree: [0, 3.6], sky: [3.4, 8.4], words: 24, santa: [27, 35], greeting: 31.5, home: 37, end: 42 }
  : { start: -2.5, tree: [0, 2.6], sky: [2, 6.4], words: 12, santa: [14.5, 21.5], greeting: 19, home: 24, end: 28.5 };

/** The clock tower, the old year, the new year, and the sun comes up. */
const newYear = (whole: boolean): Cues => whole
  ? { start: -10, tree: NEVER, sky: [1.2, 7.2], before: 7.4, words: 14, santa: NEVER, greeting: 24, dawn: [26, 37], home: 35, end: 41 }
  : { start: -4, tree: NEVER, sky: [0.8, 5.6], before: 5.8, words: 11, santa: NEVER, greeting: 18, dawn: [19.5, 28], home: 27, end: 32 };

/** Where the camera stands for the fireworks, and what it looks at. */
export const SKY_VIEW = { from: new THREE.Vector3(3, 27, 116), to: new THREE.Vector3(3, 33.5, 0), lens: 44 };
/** The plane the fireworks are in, behind the island. */
const FAR = -52;
const GRAVITY = 5.2;

interface Shell {
  at: THREE.Vector3;
  when: number;
  colour: THREE.Color;
}

export interface Fireworks {
  points: THREE.Points;
  /** `t` is seconds after midnight. */
  set(t: number): void;
  /** The light all fireworks together throw on the city at that moment. */
  flash(t: number, into: THREE.Color): THREE.Color;
  /** When shells leave the shore and when they burst, for the sound. */
  bangs: { rise: number; burst: number; large: boolean }[];
}

/** Letters as spots, taken from the page's own font. `wide` is how wide the longest line may be. */
export function letters(lines: string[], wide: number, high: number, most: number) {
  const canvas = document.createElement('canvas');
  const draw = canvas.getContext('2d', { willReadFrequently: true })!;
  const size = 120;
  const font = `700 ${size}px "Hanken Grotesk Variable", sans-serif`;
  draw.font = font;
  canvas.width = Math.ceil(Math.max(...lines.map((l) => draw.measureText(l).width))) + 20;
  canvas.height = lines.length * size * 1.08 + 20;
  draw.font = font;
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillStyle = '#fff';
  lines.forEach((l, i) => draw.fillText(l, canvas.width / 2, (i + 0.5) * size * 1.08 + 10));
  const { data } = draw.getImageData(0, 0, canvas.width, canvas.height);
  const inked = (x: number, y: number) => data[(Math.round(y) * canvas.width + Math.round(x)) * 4 + 3]! > 120;
  let area = 0;
  for (let i = 3; i < data.length; i += 16) if (data[i]! > 120) area += 4;
  const gap = Math.max(3.2, Math.sqrt(area / most));
  const scale = Math.min(wide / canvas.width, high / canvas.height);
  const spots: [number, number][] = [];
  for (let row = 0, y = 2; y < canvas.height - 1; y += gap * 0.87, row++) for (let x = 2 + (row % 2) * gap * 0.5; x < canvas.width - 1; x += gap) if (inked(x, y)) spots.push([(x - canvas.width / 2) * scale, (canvas.height / 2 - y) * scale]);
  return { spots, gap: gap * scale, line: size * 1.08 * scale };
}

export function buildFireworks({ kind: party, before, words, whole, aspect, colours }: ShowOptions): Fireworks {
  const plan = cues(whole, party);
  let seed = 23;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // What fits on the screen in the plane of the fireworks
  const away = SKY_VIEW.from.z - FAR;
  const tall = Math.tan(THREE.MathUtils.degToRad(SKY_VIEW.lens / 2)) * away;
  const half = tall * aspect;
  const middle = SKY_VIEW.from.x;
  const small = aspect < 0.8;

  const from: number[] = [];
  const way: number[] = [];
  const tint: number[] = [];
  /** When it bursts, how long it lives, how large it is, and what it does: 0 flies, 1 rises, 2 takes its place in a letter. */
  const life: number[] = [];
  /** How far it lags behind the first spark of its trail, how fast air slows it, how much it glitters. */
  const nature: number[] = [];
  const put = (o: THREE.Vector3, v: THREE.Vector3, c: THREE.Color, when: number, lasts: number, size: number, kind: number, lag = 0, drag = 1.1, glitter = 0) => {
    from.push(o.x, o.y, o.z);
    way.push(v.x, v.y, v.z);
    tint.push(c.r, c.g, c.b);
    life.push(when, lasts, size, kind);
    nature.push(lag, drag, glitter);
  };
  const colour = (hex: number) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);
  const shells: Shell[] = [];
  const bangs: Fireworks['bangs'] = [];
  const v = new THREE.Vector3();

  const rise = (at: THREE.Vector3, when: number, c: THREE.Color) => {
    const foot = new THREE.Vector3(at.x * 0.86 + middle * 0.14, 0, at.z + 6);
    for (let i = 0; i < 12; i++) put(foot, at, c.clone().lerp(new THREE.Color(1, 0.8, 0.5), 0.6), when, 1.35, 2.3 - i * 0.14, 1, i * 0.028);
  };
  const burst = (x: number, y: number, when: number, kind: 'ball' | 'ring' | 'willow' | 'double' | 'crackle', a: number, b: number, reach = 1) => {
    const at = new THREE.Vector3(x, y, FAR + (random() - 0.5) * 26);
    const [one, two] = [colour(a), colour(b)];
    shells.push({ at, when, colour: one });
    bangs.push({ rise: when - 1.35, burst: when, large: reach > 1 });
    rise(at, when, one);
    const n = Math.round((kind === 'ring' ? 60 : kind === 'willow' ? 92 : 132) * (small ? 0.75 : 1));
    const speed = (kind === 'willow' ? 19 : kind === 'ring' ? 25 : 29) * reach * (small ? 0.55 : 1);
    const lean = new THREE.Euler(0.9 + random() * 0.7, random() * 0.8, random() * 3);
    const lags = kind === 'willow' ? 7 : 5;
    for (let i = 0; i < n; i++) {
      if (kind === 'ring') v.set(Math.cos((i / n) * Math.PI * 2), 0, Math.sin((i / n) * Math.PI * 2)).applyEuler(lean);
      else {
        // Evenly spread over a ball
        const h = 1 - (2 * (i + 0.5)) / n;
        const r = Math.sqrt(1 - h * h);
        v.set(Math.cos(i * 2.39996) * r, h, Math.sin(i * 2.39996) * r);
      }
      const inner = kind === 'double' && i % 3 === 0;
      v.multiplyScalar(speed * (inner ? 0.48 : 0.92 + random() * 0.14));
      const lasts = kind === 'willow' ? 3.6 + random() * 0.8 : 2 + random() * 0.6;
      const c = kind === 'willow' ? colour(0xffc56a) : inner || (kind === 'crackle' && i % 2) ? two : one;
      for (let k = 0; k < lags; k++) put(at, v, c, when, lasts, (kind === 'willow' ? 1.9 : 2.7) * (small ? 0.8 : 1) * (1 - k * 0.12), 0, k * (kind === 'willow' ? 0.07 : 0.034), kind === 'willow' ? 0.85 : 1.2, kind === 'crackle' ? 1 : kind === 'willow' ? 0.45 : 0.1);
    }
  };

  if (party === 'new-year') {
    // They run along the shore from the middle out, always two alike, and the last of them all at once
    const pair = (k: number, y: number, when: number, kind: 'ball' | 'ring' | 'willow' | 'double' | 'crackle', c: number, reach = 1) => {
      for (const side of [-1, 1]) burst(middle + side * k * half, y, when, kind, colours[c % colours.length]!, 0xfff0c0, reach);
    };
    const low = 33 + tall * 0.02;
    for (let i = 0; i < 5; i++) pair(0.14 + i * 0.17, low + tall * 0.05 * i, plan.sky[0] + 1.9 + i * 0.36, 'crackle', i, 0.62);
    // The old year goes, and one large willow after another opens where it was
    const gap = plan.words - plan.before! - 3.2;
    for (let i = 0; i < 3; i++) pair(0.78 - i * 0.12, 33 + tall * (0.5 - 0.1 * i), plan.before! + 3 + (gap * i) / 3, i % 2 ? 'double' : 'willow', i + 1, 1.1);
    const last = plan.greeting - plan.words - 1;
    const rounds = Math.round(last / (small ? 1.7 : 1.25));
    for (let i = 0; i < rounds; i++) pair(0.62 + 0.24 * ((i * 0.618) % 1), 33 + tall * (0.12 + 0.6 * ((i * 0.382) % 1)), plan.words + 1.2 + (last * i) / rounds, (['willow', 'ball', 'ring', 'double'] as const)[i % 4]!, i, i % 4 === 1 ? 1.15 : 0.95);
  } else {
    // Higher in the middle, lower at the sides, and never two of the same in a row
    const kinds = ['ball', 'ring', 'double', 'willow', 'crackle'] as const;
    const [first, last] = [plan.sky[0] + (whole ? 2.4 : 1.7), plan.words - 1.4];
    const count = Math.round((last - first) * (small ? 1.7 : 2.3));
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      // They come faster towards the end
      const when = first + (last - first) * (1 - (1 - t) ** 1.35);
      const side = ((i * 0.618) % 1) * 2 - 1;
      const x = middle + side * half * 0.74;
      const y = 33 + tall * (0.3 + 0.42 * random()) * (1 - Math.abs(side) * 0.22);
      burst(x, y, when, kinds[(i * 2 + (i % 5 === 0 ? 1 : 0)) % kinds.length]!, colours[i % colours.length]!, colours[(i * 3 + 1) % colours.length]!, i % 6 === 5 ? 1.25 : 1);
    }
  }

  /** A row of bursts whose sparks each fly to their place in a letter. */
  const write = (lines: string[], when: number, hold: number, high: number, wide: number, deep: number, most: number, tones: [number, number, number]) => {
    const { spots, gap } = letters(lines, half * 2 * wide, tall * deep, most);
    const seeds = lines.flatMap((_, l) => (small ? [-0.3, 0.3] : [-0.55, -0.18, 0.18, 0.55]).map((k, i) => ({ x: middle + k * half * (small ? 1 : 0.95), y: high + ((lines.length - 1) / 2 - l) * tall * 0.2, when: when + i * 0.16 + l * 0.35 })));
    for (const s of seeds) {
      const at = new THREE.Vector3(s.x, s.y, FAR);
      shells.push({ at, when: s.when, colour: colour(tones[1]) });
      bangs.push({ rise: s.when - 1.35, burst: s.when, large: true });
      rise(at, s.when, colour(tones[1]));
    }
    for (const [x, y] of spots) {
      const to = new THREE.Vector3(middle + x, high + y, FAR);
      const near = seeds.reduce((a, b) => (Math.hypot(a.x - to.x, (a.y - to.y) * 1.6) < Math.hypot(b.x - to.x, (b.y - to.y) * 1.6) ? a : b));
      const c = colour(random() < 0.78 ? tones[0] : random() < 0.6 ? tones[1] : tones[2]);
      put(new THREE.Vector3(near.x, near.y, FAR), to, c, near.when, hold + random() * 1.3, Math.min(3, gap * 2.7), 2, random() * 0.25, 1, 0.55);
    }
  };
  const lines = small ? words.tall : words.wide;
  const high = 33.5 + tall * (small ? 0.42 : 0.44);
  const GOLD: [number, number, number] = [0xffb83d, 0xffe9b0, 0xff7a4a];
  if (party === 'new-year') {
    write(before!, plan.before!, plan.words - plan.before! - 2.6, high, small ? 0.8 : 0.5, 0.42, small ? 800 : 1100, [0x9fc4ff, 0xe8f1ff, 0x6f8dff]);
    write(lines, plan.words, plan.dawn![0] + 2 - plan.words, high, small ? 0.88 : 0.66, 0.62, small ? 1200 : 1900, GOLD);
  } else write(lines, plan.words, plan.greeting + (whole ? 3.2 : 2.6) - plan.words, high, small ? 0.86 : 0.74, small ? 0.62 : 0.46, small ? 1100 : 1700, GOLD);
  // A last salute on both sides of the words
  if (party === 'christmas') for (const [i, k] of (small ? [-0.6, 0.6] : [-0.86, 0.86, -0.7, 0.7]).entries()) burst(middle + k * half, 33 + tall * (0.16 + 0.1 * (i % 3)), plan.words + 1.8 + i * 0.7, i % 2 ? 'willow' : 'crackle', colours[i % colours.length]!, 0xfff0c0, 0.8);

  const g = new THREE.BufferGeometry();
  const add = (name: string, list: number[], n: number) => g.setAttribute(name, new THREE.Float32BufferAttribute(list, n));
  add('position', from, 3);
  add('way', way, 3);
  add('tint', tint, 3);
  add('life', life, 4);
  add('nature', nature, 3);
  const u = { uT: { value: -100 }, uHeight: { value: 1 } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec3 way, tint, nature; attribute vec4 life;
      uniform float uT, uHeight; varying vec3 vTint; varying float vCore;
      float chance(float n) { return fract(sin(n * 78.233) * 43758.5453); }
      void main() {
        float own = chance(dot(way, vec3(0.13, 0.71, 0.37)) + position.x);
        vec3 p = position; float shine = 0.0; float size = life.z;
        if (life.w > 1.5) {
          // Out of the burst, into the letter, and down again at the end
          float t = uT - life.x - nature.x;
          float u = clamp(t / 1.25, 0.0, 1.0);
          float there = 1.0 - pow(1.0 - u, 3.0);
          p = mix(position, way, there);
          p.y += sin(there * 3.14159) * 2.2;
          float over = max(0.0, t - life.y);
          p.y -= over * over * 2.6;
          p.x += sin(own * 40.0) * over * 0.9;
          shine = step(0.0, t) * (1.0 - smoothstep(0.0, 1.5, over));
          shine *= 0.72 + 0.28 * sin(uT * (5.0 + own * 6.0) + own * 60.0) + (1.0 - u) * 0.6;
        } else if (life.w > 0.5) {
          float t = uT - (life.x - life.y) - nature.x;
          float u = clamp(t / life.y, 0.0, 1.0);
          p = mix(position, way, 1.0 - pow(1.0 - u, 1.9));
          p.x += sin(u * 18.0 + position.x) * 0.16;
          shine = step(0.0, t) * step(uT, life.x) * (1.0 - nature.x * 2.6) * 0.8;
        } else {
          float t = uT - life.x - nature.x;
          float u = t / life.y;
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-nature.y * held)) / nature.y;
          p.y -= ${(GRAVITY / 2).toFixed(2)} * held * held * 0.55;
          shine = step(0.0, t) * step(u, 1.0) * (1.0 - smoothstep(0.35, 1.0, u)) * (1.0 - nature.x * 2.2);
          // Small at first, or all sparks together would be one white disc
          size *= 0.3 + 0.7 * smoothstep(0.0, 0.55, t);
          shine *= 0.55 + 0.45 * smoothstep(0.0, 0.3, t);
          float glitter = step(0.45, chance(own * 91.0 + floor(uT * 18.0)));
          shine *= mix(1.0, glitter * 1.7, nature.z * smoothstep(0.25, 0.6, u));
        }
        vec4 at = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        float px = size * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 1.0);
        gl_PointSize = shine > 0.003 ? clamp(px, 2.0, 40.0) : 0.0;
        if (shine <= 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        vTint = tint * shine;
        vCore = shine;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTint; varying float vCore;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = max(0.0, 1.0 - d);
        float core = smoothstep(0.4, 0.14, d);
        gl_FragColor = vec4(vTint * (soft * soft * 0.7 + core * 1.05) + core * vCore * 0.16, 1.0);
      }`,
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;
  points.renderOrder = 8;
  const view = new THREE.Vector2();
  points.onBeforeRender = (renderer) => (u.uHeight.value = renderer.getDrawingBufferSize(view).y);

  return {
    points,
    bangs,
    set: (t) => (u.uT.value = t),
    flash(t, into) {
      into.setRGB(0, 0, 0);
      for (const s of shells) {
        const age = t - s.when;
        if (age < 0 || age > 2.4) continue;
        const k = Math.exp(-age * 2.6) * 0.24;
        into.r += s.colour.r * k;
        into.g += s.colour.g * k;
        into.b += s.colour.b * k;
      }
      // Many at once must not turn the snow white
      const most = Math.max(into.r, into.g, into.b);
      return most > 0.34 ? into.multiplyScalar(0.34 / most) : into;
    },
  };
}
