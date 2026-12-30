import * as THREE from 'three';
import { IDEAS } from '../../lair';
import { cityTime } from '../sky';
import { LIGHT } from '../massing';
import type { Place } from '../types';

/* Everything in the lair that is drawn on a flat canvas: the notes, the screens, the letter and the signs. */

const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';
const PEN = '"Yellowtail", cursive';

function sheet(w: number, h: number) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [w, h];
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return { draw: c.getContext('2d')!, map, w, h };
}

function wrap(draw: CanvasRenderingContext2D, text: string, wide: number) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (draw.measureText(longer).width > wide && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = longer;
  }
  return lines;
}

/** Quick pencil drawings, in a box of 100 by 100. */
const SKETCHES: Record<(typeof IDEAS)[number]['sketch'], string[]> = {
  city: ['M4 88H96', 'M12 88V52h16v36', 'M28 88V30l12-10 12 10v58', 'M52 88V44h18v44', 'M70 88V60h18v28', 'M34 40h4M42 40h4M34 52h4M42 52h4M57 54h8M57 64h8M18 62h5', 'M78 22a8 8 0 1 0 .1 0'],
  robot: ['M28 34h44v34H28z', 'M50 34V20', 'M50 20a4 4 0 1 0 .1 0', 'M40 46a5 5 0 1 0 .1 0', 'M60 46a5 5 0 1 0 .1 0', 'M40 60h20', 'M36 68v20M64 68v20M28 46H16v18M72 46h12V30', 'M30 88h12M58 88h12'],
  planet: ['M50 28a22 22 0 1 0 .1 0', 'M8 62C20 74 84 44 92 32', 'M36 42c8 4 18 2 26-4M32 56c12 6 26 2 36-6', 'M14 22h6M17 19v6M82 72h6M85 69v6M76 14h4M78 12v4'],
  submarine: ['M14 56c0-14 18-16 36-16s36 4 36 16-18 16-36 16-36-2-36-16z', 'M42 40V28h16v12', 'M52 28V16h10', 'M30 56a5 5 0 1 0 .1 0M50 52a5 5 0 1 0 .1 0M68 52a5 5 0 1 0 .1 0', 'M14 56L4 46M14 56L4 66'],
  bulb: ['M50 14c-18 0-28 13-28 26 0 14 12 20 14 32h28c2-12 14-18 14-32 0-13-10-26-28-26z', 'M38 78h24M40 85h20M46 92h8', 'M42 70V48l8 8 8-8v22', 'M8 40H2M98 40h-6M18 12l-5-5M82 12l5-5'],
  rocket: ['M50 8c14 12 16 32 12 56H38C34 40 36 20 50 8z', 'M50 28a6 6 0 1 0 .1 0', 'M38 48L24 64v12l14-10M62 48l14 16v12L62 66', 'M42 68l-4 18 8-6 4 12 4-12 8 6-4-18'],
};

export function notePicture(i: number) {
  const { title, sketch } = IDEAS[i]!;
  const s = sheet(256, 320);
  const { draw } = s;
  const paint = () => {
    draw.fillStyle = ['#f3ecd8', '#dfe9f5', '#f6e39a', '#eadcf4', '#f3ecd8', '#d9f0e2'][i % 6]!;
    draw.fillRect(0, 0, 256, 320);
    // A worn edge and a fold
    const fold = draw.createLinearGradient(0, 150, 0, 172);
    fold.addColorStop(0, 'rgba(60,50,70,0)');
    fold.addColorStop(0.5, 'rgba(60,50,70,.12)');
    fold.addColorStop(0.55, 'rgba(255,255,255,.22)');
    fold.addColorStop(1, 'rgba(255,255,255,0)');
    draw.fillStyle = fold;
    draw.fillRect(0, 0, 256, 320);
    draw.strokeStyle = '#2b3350';
    draw.lineWidth = 2.1;
    draw.lineCap = draw.lineJoin = 'round';
    draw.save();
    draw.translate(38, 44);
    draw.scale(1.8, 1.8);
    draw.lineWidth = 1.7;
    SKETCHES[sketch].forEach((d) => {
      const path = new Path2D(d);
      draw.stroke(path);
      // Drawn twice, as people do when they think
      draw.save();
      draw.translate(0.9, -0.6);
      draw.globalAlpha = 0.35;
      draw.stroke(path);
      draw.restore();
    });
    draw.restore();
    draw.fillStyle = '#2b3350';
    draw.textAlign = 'center';
    draw.font = `38px ${PEN}`;
    draw.fillText(title, 128, 276, 226);
    s.map.needsUpdate = true;
  };
  paint();
  void document.fonts.load(`38px ${PEN}`).then(paint, () => null);
  return s.map;
}

export function letterPicture(lines: string[]) {
  const s = sheet(420, 520);
  const { draw } = s;
  const paint = () => {
    draw.fillStyle = '#f6eedb';
    draw.fillRect(0, 0, 420, 520);
    draw.fillStyle = '#33294a';
    draw.font = `37px ${PEN}`;
    let y = 84;
    lines.forEach((line, i) => {
      if (i === lines.length - 1) y = Math.max(y + 20, 440);
      for (const part of wrap(draw, line, 340)) {
        draw.fillText(part, i === lines.length - 1 ? 270 : 40, y);
        y += 46;
      }
      y += 16;
    });
    s.map.needsUpdate = true;
  };
  paint();
  void document.fonts.load(`37px ${PEN}`).then(paint, () => null);
  return s.map;
}

/** Words on a plate, such as the warning over the red button. */
export function plate(text: string, ink: string, back: string, w = 512, h = 128) {
  const s = sheet(w, h);
  const { draw } = s;
  draw.fillStyle = back;
  draw.fillRect(0, 0, w, h);
  draw.fillStyle = ink;
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.font = `700 ${h * 0.5}px ${SANS}`;
  draw.fillText(text, w / 2, h * 0.53, w * 0.92);
  return s.map;
}

/** The three big screens, drawn as one long picture. */
export class Screens {
  private s = LIGHT ? sheet(1536, 420) : sheet(2048, 560);
  map = this.s.map;
  constructor(private places: Place[]) {}

  paint(seconds: number, count: number | null, tint: string) {
    const { draw, w, h } = this.s;
    const k = w / 2048;
    draw.setTransform(k, 0, 0, k, 0, 0);
    const [W, H] = [2048, h / k];
    const back = draw.createLinearGradient(0, 0, 0, H);
    back.addColorStop(0, count === null ? '#081226' : '#2a0508');
    back.addColorStop(1, count === null ? '#0a0b1c' : '#120204');
    draw.fillStyle = back;
    draw.fillRect(0, 0, W, H);
    draw.textBaseline = 'alphabetic';
    draw.textAlign = 'left';
    if (count !== null) this.alarm(draw, count, W, H);
    else {
      this.status(draw, H, tint);
      this.clock(draw, seconds, H, tint);
      this.waves(draw, seconds, H, tint);
    }
    // Fine lines, as on a real screen
    draw.fillStyle = 'rgba(0,0,0,.16)';
    for (let y = 0; y < H; y += 6) draw.fillRect(0, y, W, 2);
    // The frames between the three
    draw.fillStyle = '#05060c';
    for (const x of [636, 1396]) draw.fillRect(x, 0, 16, H);
    this.map.needsUpdate = true;
  }

  private status(draw: CanvasRenderingContext2D, H: number, tint: string) {
    draw.fillStyle = tint;
    draw.font = `600 34px ${SANS}`;
    draw.fillText('The city', 44, 70);
    const open = this.places.filter((p) => p.open && !p.nightOnly);
    const rest = this.places.filter((p) => !p.open);
    draw.font = `500 27px ${SANS}`;
    open.slice(0, 7).forEach((p, i) => {
      const y = 128 + i * 46;
      draw.fillStyle = '#54f09a';
      draw.beginPath();
      draw.arc(54, y - 9, 8, 0, 7);
      draw.fill();
      draw.fillStyle = '#e6ecff';
      draw.fillText(p.name, 80, y);
      draw.fillStyle = 'rgba(230,236,255,.55)';
      draw.fillText('Open', 480, y);
    });
    const y = Math.min(H - 44, 150 + open.length * 46);
    draw.fillStyle = 'rgba(230,236,255,.7)';
    draw.fillText(`${rest.length} more under construction`, 44, y);
    draw.fillStyle = 'rgba(255,255,255,.14)';
    draw.fillRect(44, y + 20, 540, 8);
    draw.fillStyle = tint;
    draw.fillRect(44, y + 20, (540 * open.length) / Math.max(1, open.length + rest.length), 8);
  }

  private clock(draw: CanvasRenderingContext2D, seconds: number, H: number, tint: string) {
    draw.textAlign = 'center';
    draw.fillStyle = '#f3f5ff';
    draw.font = `600 190px ${SANS}`;
    draw.fillText(cityTime().text, 1020, H * 0.52);
    draw.fillStyle = tint;
    draw.font = `500 34px ${SANS}`;
    draw.fillText('Sri Lanka', 1020, H * 0.64);
    draw.fillStyle = Math.floor(seconds) % 2 ? tint : 'rgba(255,255,255,.35)';
    draw.fillText('Type here', 1020, H * 0.86);
    draw.textAlign = 'left';
  }

  private waves(draw: CanvasRenderingContext2D, seconds: number, H: number, tint: string) {
    draw.strokeStyle = 'rgba(255,255,255,.09)';
    draw.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      draw.beginPath();
      draw.moveTo(1440, 56 + (i * (H - 110)) / 8);
      draw.lineTo(2004, 56 + (i * (H - 110)) / 8);
      draw.stroke();
    }
    [[tint, 0.3, 58, 1.7], ['#ff7ac8', 0.55, 40, 2.6], ['#ffd27a', 0.78, 26, 4.1]].forEach(([colour, y, tall, fast], n) => {
      draw.strokeStyle = colour as string;
      draw.lineWidth = 5;
      draw.beginPath();
      for (let x = 0; x <= 564; x += 6) {
        const t = x / 90 + seconds * (fast as number) * 0.5;
        const v = Math.sin(t * 1.3 + n) * Math.sin(t * 0.37) + 0.35 * Math.sin(t * 3.1);
        draw.lineTo(1440 + x, H * (y as number) + v * (tall as number));
      }
      draw.stroke();
    });
  }

  private alarm(draw: CanvasRenderingContext2D, count: number, W: number, H: number) {
    draw.textAlign = 'center';
    draw.fillStyle = '#ff5b4d';
    draw.font = `700 330px ${SANS}`;
    draw.fillText(count > 0 ? String(count) : '!', 1020, H * 0.72);
    draw.font = `700 74px ${SANS}`;
    for (const x of [322, W - 322]) {
      draw.fillText('You pressed', x, H * 0.46);
      draw.fillText('it.', x, H * 0.62);
    }
  }
}
