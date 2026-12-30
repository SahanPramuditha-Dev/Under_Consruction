import * as THREE from 'three';
import type { Film, Showing } from '../../cinema';

/* Posters painted by the cinema itself, 2 by 3. Real film posters belong to their studios, so they only hang here when TMDB sends them. */

const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';
export const POSTER = { w: 512, h: 768 } as const;
type Draw = CanvasRenderingContext2D;

export const lettersReady = () => Promise.all(['700 40px', '500 24px'].map((f) => document.fonts.load(`${f} "Hanken Grotesk Variable"`))).catch(() => null);

export function lines(draw: Draw, text: string, wide: number) {
  const all = [''];
  for (const word of text.split(' ')) {
    const longer = `${all.at(-1)} ${word}`.trim();
    if (draw.measureText(longer).width > wide && all.at(-1)) all.push(word);
    else all[all.length - 1] = longer;
  }
  return all;
}

/** A title as large as it can be in the room it has. Gives back where it ends. */
function title(draw: Draw, text: string, x: number, low: number, wide: number, tall: number, largest = 96) {
  let size = largest;
  let set: string[] = [];
  for (; size > 26; size -= 3) {
    draw.font = `700 ${size}px ${SANS}`;
    set = lines(draw, text, wide);
    if (set.length * size * 0.96 <= tall && set.every((l) => draw.measureText(l).width <= wide)) break;
  }
  set.forEach((l, i) => draw.fillText(l, x, low - (set.length - 1 - i) * size * 0.96));
  return low - set.length * size * 0.96;
}

const PICTURES: Record<string, (d: Draw, w: number, h: number) => void> = {
  /** Grey boxes on the left that turn into a lit city on the right. */
  'making-of-this-city'(d, w, h) {
    const sky = d.createLinearGradient(0, 0, 0, h);
    [[0, '#17264f'], [0.45, '#5b3a78'], [0.72, '#f0785a'], [1, '#ffc56b']].forEach(([at, c]) => sky.addColorStop(at as number, c as string));
    d.fillStyle = sky;
    d.fillRect(0, 0, w, h);
    d.fillStyle = '#ffe9b8';
    d.beginPath();
    d.arc(w * 0.62, h * 0.4, 84, 0, 7);
    d.fill();
    const walls = ['#c4552f', '#f2c572', '#2f7f7c', '#f0e2c4', '#d8487f', '#e2685c'];
    const tall = [150, 230, 120, 280, 190, 330, 170, 250, 140, 210];
    tall.forEach((t, i) => {
      const x = i * (w / 10);
      const grey = i < 5;
      const top = h * 0.66 - t * 0.72;
      d.fillStyle = grey ? ['#c9ccd2', '#a9adb6', '#dcdee2'][i % 3]! : walls[i % 6]!;
      d.fillRect(x, top, w / 10 + 1, h);
      d.fillStyle = grey ? '#8d929c' : '#fff0b8';
      for (let y = top + 18; y < h * 0.7; y += 30) for (const dx of [10, 29]) if (!grey || i % 2) d.fillRect(x + dx, y, 11, 16);
      if (!grey && i % 3 === 0) {
        d.fillStyle = '#7c2f2a';
        d.beginPath();
        d.moveTo(x - 4, top);
        d.lineTo(x + w / 20, top - 38);
        d.lineTo(x + w / 10 + 4, top);
        d.fill();
      }
    });
    // The crane that sets the next one down
    d.strokeStyle = '#ffd36b';
    d.lineWidth = 7;
    d.beginPath();
    d.moveTo(176, h * 0.62);
    d.lineTo(176, 118);
    d.moveTo(80, 132);
    d.lineTo(400, 132);
    d.moveTo(176, 88);
    d.lineTo(380, 130);
    d.moveTo(176, 88);
    d.lineTo(90, 130);
    d.stroke();
    d.lineWidth = 3;
    d.beginPath();
    d.moveTo(338, 132);
    d.lineTo(338, 214);
    d.stroke();
    d.fillStyle = '#eceef1';
    d.fillRect(306, 214, 64, 54);
    d.fillStyle = '#b9bdc6';
    d.fillRect(306, 214, 64, 12);
  },
  /** One sky, from the first light on the left to the last lamp on the right. */
  'one-day'(d, w, h) {
    ['#f7a072', '#ffd08a', '#8fd0e6', '#5fb3dc', '#f39a5b', '#8a4a78', '#1d2750'].forEach((c, i) => {
      d.fillStyle = c;
      d.fillRect((i * w) / 7, 0, w / 7 + 1, h * 0.7);
    });
    // The sun goes over, and the moon follows
    for (let i = 0; i < 7; i++) {
      const [x, y] = [((i + 0.5) * w) / 7, h * 0.45 - Math.sin(((i + 0.5) / 7) * Math.PI) * h * 0.32];
      d.fillStyle = i > 4 ? '#f4efe0' : i === 0 || i === 4 ? '#ffe2a0' : '#fff6cf';
      d.beginPath();
      d.arc(x, y, i === 3 ? 34 : 27, 0, 7);
      d.fill();
      if (i < 5) continue;
      d.fillStyle = i === 5 ? '#8a4a78' : '#1d2750';
      d.beginPath();
      d.arc(x + 11, y - 7, 23, 0, 7);
      d.fill();
    }
    const walls = ['#c4552f', '#f0e2c4', '#2f7f7c', '#f2c572', '#d8487f', '#7a5a86', '#39406b'];
    walls.forEach((c, i) => {
      const [x, tall] = [(i * w) / 7, [120, 86, 150, 104, 134, 96, 142][i]!];
      const top = h * 0.7 - tall;
      d.fillStyle = c;
      d.fillRect(x + 5, top, w / 7 - 10, tall);
      d.fillStyle = i > 4 ? '#22264a' : '#7c2f2a';
      d.beginPath();
      d.moveTo(x - 1, top);
      d.lineTo(x + w / 14, top - 36);
      d.lineTo(x + w / 7 + 1, top);
      d.fill();
      d.fillStyle = i > 3 ? '#ffe08a' : '#ffffff';
      for (const dx of [18, 42]) d.fillRect(x + dx, top + 24, 13, 20);
    });
  },
  /** A stopwatch with the island in it. */
  'sixty-seconds'(d, w, h) {
    d.fillStyle = '#e8503a';
    d.fillRect(0, 0, w, h);
    const [x, y] = [w / 2, h * 0.38];
    d.fillStyle = '#2a1420';
    d.fillRect(x - 24, 34, 48, 50);
    d.beginPath();
    d.roundRect(x - 50, 22, 100, 30, 10);
    d.fill();
    d.beginPath();
    d.arc(x, y, 216, 0, 7);
    d.fill();
    d.fillStyle = '#fff2dc';
    d.beginPath();
    d.arc(x, y, 188, 0, 7);
    d.fill();
    d.fillStyle = '#ffc24a';
    d.beginPath();
    d.moveTo(x, y);
    d.arc(x, y, 188, -Math.PI / 2, Math.PI * 0.9);
    d.fill();
    d.save();
    d.translate(x, y);
    for (let i = 0; i < 60; i++) {
      d.fillStyle = '#2a1420';
      d.fillRect(-2.5, -182, i % 5 ? 3 : 7, i % 5 ? 12 : 26);
      d.rotate(Math.PI / 30);
    }
    d.restore();
    d.fillStyle = '#2f7fa8';
    d.beginPath();
    d.arc(x, y, 112, 0, 7);
    d.fill();
    d.fillStyle = '#6fae5a';
    d.beginPath();
    d.ellipse(x, y + 22, 84, 46, -0.12, 0, 7);
    d.fill();
    [[-46, 30, '#fff2dc'], [-14, 58, '#e8503a'], [20, 40, '#fff2dc'], [48, 26, '#2a1420']].forEach(([dx, tall, c]) => {
      d.fillStyle = c as string;
      d.fillRect(x + (dx as number) - 11, y + 22 - (tall as number), 22, tall as number);
    });
  },
  /** The tree on the square, in the snow. */
  christmas(d, w, h) {
    d.fillStyle = '#0f3b36';
    d.fillRect(0, 0, w, h);
    let seed = 24;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    d.fillStyle = '#f4f7f2';
    for (let i = 0; i < 90; i++) {
      d.beginPath();
      d.arc(random() * w, random() * h * 0.7, 2 + random() * 5, 0, 7);
      d.fill();
    }
    d.fillStyle = '#5d3a24';
    d.fillRect(w / 2 - 22, h * 0.58, 44, 80);
    [[150, 120], [250, 205], [350, 300], [450, 390]].forEach(([y, wide], i) => {
      d.fillStyle = i % 2 ? '#2f8a5c' : '#3a9d6a';
      d.beginPath();
      d.moveTo(w / 2, y! - 90);
      d.lineTo(w / 2 + wide! / 2, y! + 24);
      d.quadraticCurveTo(w / 2, y! + 56, w / 2 - wide! / 2, y! + 24);
      d.fill();
      for (let k = 0; k < 2 + i; k++) {
        d.fillStyle = ['#e8503a', '#ffd36b', '#f4f7f2'][(k + i) % 3]!;
        d.beginPath();
        d.arc(w / 2 + ((k + 0.5) / (2 + i) - 0.5) * wide! * 0.74, y! + 12 + (k % 2) * 8, 11, 0, 7);
        d.fill();
      }
    });
    d.fillStyle = '#ffd36b';
    d.beginPath();
    for (let i = 0; i < 10; i++) {
      const [a, r] = [-Math.PI / 2 + (i * Math.PI) / 5, i % 2 ? 17 : 40];
      d.lineTo(w / 2 + Math.cos(a) * r, 62 + Math.sin(a) * r);
    }
    d.fill();
    d.fillStyle = '#f4f7f2';
    d.beginPath();
    d.ellipse(w / 2, h * 0.74, w * 0.72, 90, 0, 0, 7);
    d.fill();
  },
};

/** The poster of one of Sahan's own films. */
export function paintFilm(c: HTMLCanvasElement, film: Film) {
  [c.width, c.height] = [POSTER.w, POSTER.h];
  const [w, h] = [c.width, c.height];
  const d = c.getContext('2d')!;
  PICTURES[film.id]?.(d, w, h);
  const paper = { 'one-day': '#ffc56b', 'sixty-seconds': '#2a1420', christmas: '#f4f7f2' }[film.id] ?? '#17264f';
  const ink = { 'one-day': '#2c1b33', christmas: '#8d2222' }[film.id] ?? '#fff6e4';
  const top = h * 0.7;
  d.fillStyle = paper;
  d.fillRect(0, top, w, h - top);
  d.fillStyle = ink;
  d.textBaseline = 'alphabetic';
  title(d, film.title, 34, h - 84, w - 68, h - top - 110, 88);
  d.font = `500 25px ${SANS}`;
  d.fillText('A film by Sahan Pramuditha', 36, h - 34);
}

const TONES = [['#a81e2d', '#ffcf5c', '#fff4dc'], ['#e2913a', '#5a1f33', '#2b0f1c'], ['#0f6d5f', '#f3d35b', '#f7f8e6'], ['#23366f', '#f26a4b', '#f3f0ff'], ['#f0c63c', '#1f3f77', '#13233f'], ['#7f2a6b', '#59c9c0', '#fff0f8'], ['#1b87b0', '#f7e3a0', '#fbfdf4'], ['#d9502e', '#2a2350', '#fff3df']] as const;

/** For a film in the cinemas: its name in large letters over a plain shape. It is ours, and doesn't pretend to be the real poster. */
export function paintShowing(c: HTMLCanvasElement, film: Showing, at: number) {
  [c.width, c.height] = [POSTER.w, POSTER.h];
  const [w, h] = [c.width, c.height];
  const d = c.getContext('2d')!;
  const [ground, shape, ink] = TONES[at % TONES.length]!;
  d.fillStyle = ground;
  d.fillRect(0, 0, w, h);
  d.fillStyle = d.strokeStyle = shape;
  const kind = at % 4;
  if (kind === 0) for (let i = 0; i < 14; i++) {
    d.beginPath();
    d.moveTo(w / 2, 250);
    d.arc(w / 2, 250, 700, (i / 14) * 6.283, ((i + 0.5) / 14) * 6.283);
    d.globalAlpha = 0.5;
    d.fill();
    d.globalAlpha = 1;
  } else if (kind === 1) for (let i = 0; i < 6; i++) {
    d.beginPath();
    d.moveTo(-10, 210 + i * 58);
    d.bezierCurveTo(160, 100 + i * 64, 330, 330 + i * 46, w + 10, 180 + i * 62);
    d.lineWidth = 26 - i * 3;
    d.stroke();
  } else if (kind === 2) for (let i = 5; i > 0; i--) {
    d.beginPath();
    d.arc(w * 0.5, 268, i * 46, 0, 7);
    d.fillStyle = i % 2 ? shape : ground;
    d.fill();
  } else for (let i = 0; i < 7; i++) {
    d.beginPath();
    d.moveTo(i * 92 - 60, 470);
    d.lineTo(i * 92 + 10, 150 + ((i * 97) % 170));
    d.lineTo(i * 92 + 80, 470);
    d.fill();
  }
  d.fillStyle = ground;
  d.fillRect(0, 456, w, h);
  d.fillStyle = ink;
  d.textBaseline = 'alphabetic';
  title(d, film.title, 32, h - 88, w - 64, 212, 104);
  d.font = `500 28px ${SANS}`;
  d.fillText(film.date ? opens(film.date) : 'In cinemas', 34, h - 36);
}

export const opens = (date: string, month: 'long' | 'short' = 'long') => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' });

/** A picture for the 3D city that is painted as soon as the letters are there. */
export function sheet(w: number, h: number, paint: (c: HTMLCanvasElement) => void, done: () => void = () => {}) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [w, h];
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  void lettersReady().then(() => {
    paint(c);
    map.needsUpdate = true;
    done();
  });
  return map;
}
