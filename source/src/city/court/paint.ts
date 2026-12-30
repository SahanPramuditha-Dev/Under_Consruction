import * as THREE from 'three';
import { LIGHT } from '../massing';
import { ARC, COURT, MAROON, RIM, SLAB, SPOTS, SUN } from './outside';

/* Everything on the court that is painted on: the floor, the balls, the wire, the board and the numbers. */

type Draw = CanvasRenderingContext2D;
const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';
const LINE = '#f4ead6';

export function picture(w: number, h: number, paint: (d: Draw) => void) {
  const c = document.createElement('canvas');
  [c.width, c.height] = [w, h];
  paint(c.getContext('2d')!);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** Two half suns, one round each hoop, on a clay-red court. */
export function floor() {
  const wide = LIGHT ? 1536 : 2560;
  const s = wide / SLAB.w;
  return picture(wide, Math.round(SLAB.d * s), (d) => {
    d.scale(s, s);
    d.translate(SLAB.w / 2, SLAB.d / 2);
    d.fillStyle = '#1f5254';
    d.fillRect(-SLAB.w / 2, -SLAB.d / 2, SLAB.w, SLAB.d);
    d.fillStyle = '#c4633d';
    d.fillRect(-COURT.w / 2, -COURT.d / 2, COURT.w, COURT.d);
    d.strokeStyle = LINE;
    d.lineWidth = 0.07;
    const corner = 3.72;
    const turn = Math.asin(corner / ARC);
    for (const side of [1, -1]) {
      d.save();
      d.scale(side, 1);
      // Inside the arc
      d.beginPath();
      d.moveTo(COURT.w / 2, corner);
      d.lineTo(RIM.x - Math.cos(turn) * ARC, corner);
      d.arc(RIM.x, 0, ARC, Math.PI - turn, Math.PI + turn);
      d.lineTo(COURT.w / 2, -corner);
      d.closePath();
      d.fillStyle = SUN;
      d.fill();
      d.stroke();
      // Thin rays, as if the sun was coming up behind the hoop
      d.save();
      d.clip();
      d.fillStyle = '#d18a35';
      for (let i = -5; i <= 5; i++) {
        const a = Math.PI + i * 0.262;
        d.beginPath();
        d.moveTo(RIM.x, 0);
        d.arc(RIM.x, 0, ARC + 3, a - 0.05, a + 0.05);
        d.fill();
      }
      d.restore();
      // The key, with half a circle in front
      const [free, half] = [2.25, 1.7];
      d.fillStyle = MAROON;
      d.beginPath();
      d.arc(free, 0, 1.2, Math.PI / 2, Math.PI * 1.5);
      d.fill();
      d.stroke();
      d.fillRect(free, -half, COURT.w / 2 - free, half * 2);
      d.strokeRect(free, -half, COURT.w / 2 - free, half * 2);
      d.beginPath();
      d.arc(RIM.x, 0, 0.95, Math.PI / 2, Math.PI * 1.5);
      d.stroke();
      for (const x of [3.4, 4.2, 5]) for (const z of [-1, 1]) {
        d.fillStyle = LINE;
        d.fillRect(x, z * (half + 0.09) - 0.09, 0.07, 0.18);
      }
      d.restore();
    }
    d.fillStyle = MAROON;
    d.beginPath();
    d.arc(0, 0, 1.2, 0, 7);
    d.fill();
    d.stroke();
    d.beginPath();
    d.moveTo(0, -COURT.d / 2);
    d.lineTo(0, COURT.d / 2);
    d.stroke();
    d.strokeRect(-COURT.w / 2, -COURT.d / 2, COURT.w, COURT.d);
    // Where the five spots are
    for (const [x, z] of SPOTS) {
      d.fillStyle = LINE;
      d.beginPath();
      d.arc(x, z, 0.17, 0, 7);
      d.fill();
      d.fillStyle = MAROON;
      d.beginPath();
      d.arc(x, z, 0.1, 0, 7);
      d.fill();
    }
    // Grit, and the marks of many games
    let dice = 11;
    const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < (LIGHT ? 7000 : 16000); i++) {
      d.fillStyle = random() < 0.5 ? 'rgb(255 244 220 / 0.1)' : 'rgb(20 12 10 / 0.12)';
      const r = 0.012 + random() * 0.018;
      d.fillRect((random() - 0.5) * SLAB.w, (random() - 0.5) * SLAB.d, r, r);
    }
    d.lineCap = 'round';
    for (let i = 0; i < 70; i++) {
      const [x, z, a] = [(random() - 0.5) * COURT.w, (random() - 0.5) * COURT.d, random() * 6.3];
      d.strokeStyle = random() < 0.6 ? 'rgb(30 16 14 / 0.1)' : 'rgb(255 240 214 / 0.1)';
      d.lineWidth = 0.02 + random() * 0.03;
      d.beginPath();
      d.arc(x, z, 0.3 + random() * 0.9, a, a + 0.3 + random() * 0.5);
      d.stroke();
    }
  });
}

/** The skin of a ball. The ones that count twice have two colours. */
export function leather(two: boolean) {
  const [w, h] = [1024, 512];
  return picture(w, h, (d) => {
    const data = d.createImageData(w, h);
    const [a, b] = two ? [[226, 172, 74], [128, 32, 50]] : [[214, 104, 42], [214, 104, 42]];
    let dice = 5;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const [turn, down] = [(x / w) * Math.PI * 2, (y / h) * Math.PI];
      const [px, py, pz] = [Math.cos(turn) * Math.sin(down), Math.cos(down), Math.sin(turn) * Math.sin(down)];
      const seam = Math.min(Math.abs(py), Math.abs(pz), Math.abs(Math.hypot(py, pz * 0.88) - 0.72));
      const skin = py * pz > 0 ? a! : b!;
      dice = (dice * 16807) % 2147483647;
      const grain = 0.93 + 0.12 * (dice / 2147483647);
      const k = Math.min(1, Math.max(0, (seam - 0.022) / 0.016));
      const at = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) data.data[at + c] = 26 * (1 - k) + skin[c]! * grain * k;
      data.data[at + 3] = 255;
    }
    d.putImageData(data, 0, 0);
  });
}

/** One square of wire netting, to be repeated. */
export function wire() {
  const map = picture(64, 64, (d) => {
    d.strokeStyle = '#c9d3d6';
    d.lineWidth = 5;
    d.beginPath();
    for (const [x1, y1, x2, y2] of [[-8, 24, 40, 72], [24, -8, 72, 40], [40, -8, -8, 40], [72, 24, 24, 72]] as const) {
      d.moveTo(x1, y1);
      d.lineTo(x2, y2);
    }
    d.stroke();
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  return map;
}

/** The marks on the glass: a frame, and the square to aim at. */
export const glassMarks = () => picture(720, 424, (d) => {
  d.fillStyle = 'rgb(214 236 238 / 0.2)';
  d.fillRect(0, 0, 720, 424);
  d.strokeStyle = '#fffaf0';
  d.lineWidth = 18;
  d.strokeRect(9, 9, 702, 406);
  d.lineWidth = 13;
  d.strokeRect(360 - 118, 424 - 250, 236, 180);
});

export interface Score {
  points: number;
  best: number | null;
  /** How many balls are left. */
  left: number;
}
/** Lamps that spell the score. */
export function paintScore(d: Draw, { points, best, left }: Score) {
  const { width: w, height: h } = d.canvas;
  d.fillStyle = '#101417';
  d.fillRect(0, 0, w, h);
  d.textAlign = 'center';
  d.textBaseline = 'alphabetic';
  const box = (label: string, value: string, x: number, wide: number, size: number, colour: string, low: number) => {
    d.fillStyle = '#e9e2d0';
    d.font = `600 34px ${SANS}`;
    d.fillText(label, x, 66);
    d.fillStyle = '#1b2226';
    d.beginPath();
    d.roundRect(x - wide / 2, 88, wide, h - 122, 14);
    d.fill();
    d.fillStyle = colour;
    d.font = `700 ${size}px ${SANS}`;
    d.fillText(value, x, low);
  };
  box('Points', String(points), w * 0.5, w * 0.36, 210, '#ffb53d', 306);
  box('Best', best === null ? '–' : String(best), w * 0.17, w * 0.24, 130, '#ff7a55', 278);
  box('Balls left', String(left), w * 0.83, w * 0.24, 130, '#7fd8c4', 278);
}
