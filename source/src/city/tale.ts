import * as THREE from 'three';
import { handwrite } from './handwriting';
import { SKY_VIEW, letters } from './show';

/*
 * A wish as a small story: Santa carries a letter over the roofs to the tree, a spark leaves the star and writes
 * the friend's name in the sky, and the letters come down as gold snow. Like the midnight show, all of it follows
 * from one number: the seconds since the letter was sent up.
 */

export const NAME_FONT = '"Yellowtail", "Hanken Grotesk Variable", cursive';

export interface TaleCues {
  /** The letter reaches the sleigh. */
  caught: number;
  ride: [number, number];
  /** It falls to the tree. */
  drop: [number, number];
  tree: [number, number];
  /** The spark on its way from the star to the first letter. */
  spark: [number, number];
  write: [number, number];
  words: number;
  heart: number;
  fall: number;
  /** "From" and the sender's name on the page. */
  from: number;
  home: [number, number];
  buttons: number;
  end: number;
  /** The moment to show as a still picture. */
  still: number;
}

/** The letter as Santa carries it: cream paper, folded to the middle, with a small red seal. */
export function envelope() {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [192, 128];
  const draw = canvas.getContext('2d')!;
  draw.fillStyle = '#f3e4c4';
  draw.fillRect(0, 0, 192, 128);
  draw.strokeStyle = '#b89a66';
  draw.lineWidth = 4;
  draw.strokeRect(2, 2, 188, 124);
  draw.beginPath();
  draw.moveTo(0, 128);
  draw.lineTo(80, 60);
  draw.moveTo(192, 128);
  draw.lineTo(112, 60);
  draw.stroke();
  draw.fillStyle = '#e8d3a6';
  draw.beginPath();
  draw.moveTo(0, 0);
  draw.lineTo(96, 76);
  draw.lineTo(192, 0);
  draw.fill();
  draw.stroke();
  draw.fillStyle = '#b8272f';
  draw.beginPath();
  draw.arc(96, 72, 13, 0, 7);
  draw.fill();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.65, 0.04), new THREE.MeshBasicMaterial({ map, color: 0xe6e0d4 }));
}

/** A longer name takes longer to write. */
export function taleCues(name: string): TaleCues {
  const pen = THREE.MathUtils.clamp(1.7 + 0.3 * [...name].length, 2.6, 5);
  const done = 15.1 + pen;
  const fall = done + 7.4;
  return { caught: 1.5, ride: [0, 8.8], drop: [8.7, 10.1], tree: [10, 12.2], spark: [12.2, 15.1], write: [15.1, done], words: done + 0.2, heart: done + 0.8, fall, from: fall + 0.8, home: [fall + 1.2, fall + 6.2], buttons: fall + 5.6, end: fall + 32, still: done + 3.4 };
}

const FAR = -52;
const UP = new THREE.Vector3(0, 1, 0);

export interface Tale {
  points: THREE.Points;
  cues: TaleCues;
  set(t: number): void;
  flash(t: number, into: THREE.Color): THREE.Color;
  /** When the fireworks leave the shore and when they open, for the sound. */
  bangs: { rise: number; burst: number; large: boolean }[];
  /** Where Santa flies. False once he is gone. */
  santa(t: number, into: THREE.Vector3, ahead: THREE.Vector3): boolean;
  /** The camera behind him. */
  follow(t: number, position: THREE.Vector3, target: THREE.Vector3): void;
}

interface TaleOptions {
  name: string;
  /** What stands above the name, such as "Merry Christmas". */
  words: string;
  aspect: number;
  home: THREE.Vector3;
  tree: THREE.Line3;
}

export function buildTale({ name, words, aspect, home, tree }: TaleOptions): Tale {
  const cues = taleCues(name);
  let seed = 41;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tall = Math.tan(THREE.MathUtils.degToRad(SKY_VIEW.lens / 2)) * (SKY_VIEW.from.z - FAR);
  const half = tall * aspect;
  const middle = SKY_VIEW.from.x;
  const small = aspect < 0.8;

  /* ---------- the ways through the air ---------- */
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const over = v(tree.start.x - 5.5, tree.end.y + 4, tree.start.z + 4.5);
  const ride = new THREE.CatmullRomCurve3([v(home.x - 24, 17, home.z + 20), v(home.x - 5, 14.5, home.z + 9), v((home.x * 2 + over.x) / 3, 13, home.z + 5), v((home.x + over.x * 2) / 3, 13.2, home.z + 3), over], false, 'centripetal');
  const off = new THREE.CatmullRomCurve3([over, v(over.x + 12, over.y + 2.5, over.z + 1), v(over.x + 34, over.y + 14, over.z - 14), v(over.x + 62, over.y + 34, over.z - 60)], false, 'centripetal');
  const along = (t: number) => THREE.MathUtils.smootherstep(t, cues.ride[0] - 1.6, cues.ride[1]);

  const star = tree.end.clone().addScaledVector(UP, 0.6);
  const nameHigh = 33.5 + tall * (small ? 0.24 : 0.23);
  const written = handwrite(name, NAME_FONT, half * 2 * (small ? 0.8 : 0.58), tall * (small ? 0.4 : 0.52), small ? 1200 : 1900);
  const place = (p: { x: number; y: number }) => v(middle + p.x, nameHigh + p.y, FAR);
  const first = place(written.path[0]!);
  const climb = new THREE.CatmullRomCurve3([star, star.clone().add(v(3, 9, 0)), v(first.x - 14, first.y * 0.62, -18), v(first.x - 9, first.y - 5, -42), first], false, 'centripetal');
  /** Where the tip of the pen is. */
  const pen = (t: number) => {
    if (t < cues.spark[1]) return climb.getPoint(THREE.MathUtils.smootherstep(t, ...cues.spark));
    const u = THREE.MathUtils.clamp((t - cues.write[0]) / (cues.write[1] - cues.write[0]), 0, 1);
    return place(written.path[Math.round(u * (written.path.length - 1))]!);
  };

  /* ---------- the sparks ---------- */
  const [from, way, tint, life, nature]: number[][] = [[], [], [], [], []];
  /** Kinds: 0 flies out of a burst, 1 is a dot of a letter, 2 falls off the pen, 3 is the tip of the pen itself. */
  const put = (o: THREE.Vector3, w: THREE.Vector3, c: THREE.Color, when: number, lasts: number, size: number, kind: number, lag = 0, drag = 0) => {
    from!.push(o.x, o.y, o.z);
    way!.push(w.x, w.y, w.z);
    tint!.push(c.r, c.g, c.b);
    life!.push(when, lasts, size, kind);
    nature!.push(lag, drag, random());
  };
  const colour = (hex: number) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);
  const golds = [0xffb83d, 0xffc860, 0xffe9b0].map(colour);
  const none = v(0, 0, 0);
  const pick = () => golds[random() < 0.6 ? 0 : random() < 0.6 ? 1 : 2]!;

  const stroke = cues.write[1] - cues.write[0];
  for (const d of written.dots) put(place(d), none, pick(), cues.write[0] + d.at * stroke, 0, Math.min(3.1, written.gap * 2.6), 1);
  const said = letters([words], half * 2 * (small ? 0.74 : 0.36), tall * 0.2, small ? 700 : 900);
  const wordsHigh = nameHigh + tall * (small ? 0.4 : 0.42);
  for (const [x, y] of said.spots) put(v(middle + x, wordsHigh + y, FAR), none, colour(random() < 0.8 ? 0xffe2b0 : 0xffffff), cues.words + random() * 0.9, 0, Math.min(2, said.gap * 2.4), 1);

  const scatter = (count: number, a: number, b: number, reach: number) => {
    for (let i = 0; i < count; i++) {
      const when = a + ((b - a) * (i + random())) / count;
      const p = pen(when);
      put(p, v((random() - 0.5) * reach, (random() - 0.7) * reach, (random() - 0.5) * reach), pick(), when, 0.7 + random() * 0.9, 0.9 + random() * 1.3, 2);
    }
  };
  scatter(320, ...cues.spark, 5);
  scatter(small ? 420 : 640, ...cues.write, 8);
  for (const size of [9, 5, 2.6]) put(none, none, colour(0xffdf9a), 0, 0, size, 3);

  const hearts = small ? [{ x: middle + half * 0.5, y: nameHigh - tall * 0.33, when: cues.heart, reach: 11 }, { x: middle - half * 0.55, y: nameHigh - tall * 0.3, when: cues.heart + 0.9, reach: 7 }]
    : [{ x: middle + half * 0.74, y: nameHigh + tall * 0.16, when: cues.heart, reach: 17 }, { x: middle - half * 0.76, y: nameHigh + tall * 0.02, when: cues.heart + 0.9, reach: 10 }];
  for (const { x, y, when, reach } of hearts) {
    const at = v(x, y, FAR);
    const n = 64;
    for (const ring of [1, 0.62]) for (let i = 0; i < n * ring; i++) {
      const a = (i / (n * ring)) * Math.PI * 2;
      const to = v(16 * Math.sin(a) ** 3, 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a), 0).multiplyScalar((reach / 16) * ring);
      for (let k = 0; k < 4; k++) put(at, to, colour(ring === 1 ? 0xff3f68 : 0xff9ab0), when, 3 + random() * 0.7, (small ? 1.9 : 2.5) * (1 - k * 0.15), 0, k * 0.045, 2.1);
    }
  }

  /* ---------- fireworks on both sides of the name, and the largest as the letters let go ---------- */
  const COLOURS = [0xff4a3d, 0x3ddc84, 0x5aa9ff, 0xffc24a, 0xff6fc3, 0xb57bff, 0x40e0d0];
  const bangs: Tale['bangs'] = [];
  const shells: { when: number; colour: THREE.Color }[] = [];
  const burst = (x: number, y: number, when: number, reach: number, kind: 'ball' | 'ring' | 'willow' | 'double', a: THREE.Color, b: THREE.Color) => {
    // Behind the letters, so the name always stays in front
    const at = v(x, y, FAR - 8);
    shells.push({ when, colour: a });
    bangs.push({ rise: when - 1.2, burst: when, large: reach > 24 });
    for (let i = 0; i < 26; i++) {
      const k = i / 26;
      put(v(x * 0.9 + middle * 0.1 + (x - middle) * 0.1 * k + Math.sin(k * 16) * 0.2, y * (1 - (1 - k) ** 1.8), FAR - 8), v(0, -1.5, 0), golds[1]!, when - 1.2 + k * 1.2, 0.5, 1.7, 2);
    }
    const n = Math.round((kind === 'ring' ? 54 : kind === 'willow' ? 80 : 112) * (small ? 0.75 : 1));
    const lean = new THREE.Euler(0.9 + random() * 0.6, random() * 0.8, random() * 3);
    const lags = kind === 'willow' ? 6 : 4;
    for (let i = 0; i < n; i++) {
      const h = 1 - (2 * (i + 0.5)) / n;
      const round = Math.sqrt(1 - h * h);
      const to = kind === 'ring' ? v(Math.cos((i / n) * Math.PI * 2), 0, Math.sin((i / n) * Math.PI * 2)).applyEuler(lean) : v(Math.cos(i * 2.39996) * round, h, Math.sin(i * 2.39996) * round);
      const inner = kind === 'double' && i % 3 === 0;
      to.multiplyScalar(reach * (inner ? 0.45 : 0.92 + random() * 0.14));
      const c = kind === 'willow' ? golds[0]! : inner ? b : a;
      for (let k = 0; k < lags; k++) put(at, to, c, when, (kind === 'willow' ? 3.4 : 2.1) + random() * 0.6, (small ? 1.9 : 2.5) * (1 - k * 0.13), 0, k * (kind === 'willow' ? 0.07 : 0.04), kind === 'willow' ? 1 : 1.5);
    }
  };
  const kinds = ['ball', 'willow', 'double', 'ring'] as const;
  const [open, last] = [cues.words + 0.5, cues.fall - 0.9];
  const count = small ? 9 : 13;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const side = i % 2 ? 1 : -1;
    const high = (i * 0.618) % 1;
    const [x, y] = small ? [middle + side * half * (0.25 + 0.5 * random()), i % 3 ? nameHigh + tall * (0.52 + 0.18 * high) : nameHigh - tall * (0.26 + 0.12 * high)] : [middle + side * half * (0.6 + 0.3 * random()), nameHigh + tall * (0.02 + 0.52 * high)];
    burst(x, y, open + (last - open) * t ** 0.9, (small ? 11 : 17) * (0.85 + 0.35 * random()), kinds[i % 4]!, colour(COLOURS[i % 7]!), colour(COLOURS[(i * 3 + 2) % 7]!));
  }
  for (const [i, x] of (small ? [-0.45, 0.45, 0] : [-0.72, 0.72, -0.3, 0.32, 0]).entries()) burst(middle + x * half, nameHigh + tall * (small ? 0.34 : 0.3) - Math.abs(x) * tall * 0.12, cues.fall + 0.25 + i * 0.22, small ? 17 : 29, i % 2 ? 'double' : i === 4 ? 'willow' : 'ball', colour(COLOURS[(i * 2) % 7]!), colour(0xffe9b0));

  const g = new THREE.BufferGeometry();
  const add = (key: string, list: number[], n: number) => g.setAttribute(key, new THREE.Float32BufferAttribute(list, n));
  add('position', from!, 3);
  add('way', way!, 3);
  add('tint', tint!, 3);
  add('life', life!, 4);
  add('nature', nature!, 3);
  const u = { uT: { value: -100 }, uHeight: { value: 1 }, uPen: { value: new THREE.Vector3() }, uPenOn: { value: 0 }, uFall: { value: cues.fall } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec3 way, tint, nature; attribute vec4 life;
      uniform float uT, uHeight, uPenOn, uFall; uniform vec3 uPen; varying vec3 vTint; varying float vCore;
      void main() {
        float own = nature.z;
        vec3 p = position; float shine = 0.0; float size = life.z;
        float t = uT - life.x - nature.x;
        if (life.w > 2.5) {
          p = uPen;
          shine = uPenOn * (0.55 + 0.25 * sin(uT * 31.0 + size));
        } else if (life.w > 1.5) {
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-1.8 * held)) / 1.8;
          p.y -= held * held * 2.2;
          shine = step(0.0, t) * (1.0 - smoothstep(0.1, 1.0, t / life.y)) * (0.6 + 0.4 * sin(uT * 22.0 + own * 50.0));
        } else if (life.w > 0.5) {
          // Bright under the pen, then a steady glow
          shine = step(0.0, t) * (0.7 + 0.22 * sin(uT * (2.5 + own * 3.0) + own * 60.0) + 1.5 * exp(-max(t, 0.0) * 3.0));
          size *= 1.0 + 0.7 * exp(-max(t, 0.0) * 4.0);
          // Down over the city like snow, each in its own time
          float over = max(0.0, uT - uFall - own * 2.2);
          float loose = smoothstep(0.0, 1.6, over);
          p.y -= loose * over * (4.6 + 3.4 * fract(own * 7.3));
          p.x += loose * (sin(over * 1.1 + own * 40.0) * 2.2 + (fract(own * 3.7) - 0.5) * over * 3.0);
          p.z += loose * over * (4.0 + 9.0 * fract(own * 5.1));
          shine *= mix(1.0, 0.55 + 0.45 * sin(uT * 6.0 + own * 90.0), loose) * (1.0 - smoothstep(6.0, 9.0, over));
        } else {
          float held = max(t, 0.0);
          p += way * (1.0 - exp(-nature.y * held));
          p.y -= held * held * 0.35;
          shine = step(0.0, t) * (1.0 - smoothstep(0.55, 1.0, t / life.y)) * (1.0 - nature.x * 3.0);
          size *= 0.4 + 0.6 * smoothstep(0.0, 0.5, t);
        }
        vec4 at = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * at;
        gl_PointSize = clamp(size * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 1.0), 2.0, 60.0);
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

  const spot = new THREE.Vector3();
  return {
    points,
    cues,
    bangs,
    set(t) {
      u.uT.value = t;
      u.uPenOn.value = THREE.MathUtils.smoothstep(t, cues.spark[0], cues.spark[0] + 0.3) * (1 - THREE.MathUtils.smoothstep(t, cues.write[1], cues.write[1] + 0.35));
      if (u.uPenOn.value) u.uPen.value.copy(pen(t));
    },
    flash(t, into) {
      const gold = 0.07 * THREE.MathUtils.smoothstep(t, cues.write[0], cues.write[0] + 1.5) * (1 - THREE.MathUtils.smoothstep(t, cues.fall + 4, cues.fall + 8));
      into.setRGB(gold, gold * 0.72, gold * 0.3);
      for (const h of hearts) if (t > h.when) {
        const k = Math.exp(-(t - h.when) * 1.6) * 0.16;
        into.r += k;
        into.g += k * 0.25;
        into.b += k * 0.4;
      }
      for (const s of shells) {
        const age = t - s.when;
        if (age < 0 || age > 2.4) continue;
        const k = Math.exp(-age * 2.4) * 0.2;
        into.r += s.colour.r * k;
        into.g += s.colour.g * k;
        into.b += s.colour.b * k;
      }
      const most = Math.max(into.r, into.g, into.b);
      return most > 0.34 ? into.multiplyScalar(0.34 / most) : into;
    },
    santa(t, into, ahead) {
      if (t < cues.drop[1] + 0.2) {
        const k = along(t);
        ride.getPointAt(k, into);
        into.y += Math.sin(t * 1.7) * 0.25;
        ahead.copy(into).add(ride.getTangentAt(Math.min(1, k + 0.02)));
        return true;
      }
      const k = ((t - cues.drop[1] - 0.2) / 4.6) ** 2;
      if (k >= 1) return false;
      off.getPointAt(k, into);
      into.y += Math.sin(t * 1.7) * 0.25 * (1 - k);
      ahead.copy(into).add(off.getTangentAt(k));
      return true;
    },
    follow(t, position, target) {
      const k = along(t);
      ride.getPointAt(k, spot);
      const forward = ride.getTangentAt(k);
      // First from the side, where his face and the letter show, then round behind him as the tree comes into view
      const round = THREE.MathUtils.smootherstep(t, 3.4, 7.6);
      const angle = THREE.MathUtils.lerp(0.95, 2.8, round);
      const far = THREE.MathUtils.lerp(small ? 13 : 9.5, small ? 17 : 13.5, round);
      position.copy(spot).addScaledVector(forward, Math.cos(angle) * far).add(v(-forward.z, 0, forward.x).multiplyScalar(Math.sin(angle) * far));
      position.y += THREE.MathUtils.lerp(3.2, 5.6, round);
      target.copy(spot).addScaledVector(forward, THREE.MathUtils.lerp(small ? 0.6 : 2, small ? 2.6 : 6, round)).addScaledVector(UP, THREE.MathUtils.lerp(1.5, -1.4, round));
    },
  };
}
