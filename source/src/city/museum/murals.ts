import * as THREE from 'three';
import { FONT } from './kit';
import { D, floorOf, W, type FloorId } from './hall';

/*
 * What is painted on the walls: a scene behind the large exhibits, drawings of how things work, and a line of time on each floor.
 * Everything is drawn here, in the flat shapes and few colours of an old travel poster.
 */
type C = CanvasRenderingContext2D;
type Draw = (c: C, w: number, h: number, dice: () => number) => void;
interface Mural { floor: FloorId; at: [x: number, y: number, z: number]; turn: number; w: number; h: number; draw: Draw; px?: number; flip?: boolean }

const sky = (c: C, w: number, h: number, stops: [number, string][]) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [at, shade] of stops) g.addColorStop(at, shade);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
};
const shape = (c: C, shade: string, draw: () => void) => { c.beginPath(); draw(); c.fillStyle = shade; c.fill(); };
/** A line of hills from left to right, filled to the bottom. */
const hills = (c: C, w: number, h: number, y: number, high: number, seed: number, shade: string) => shape(c, shade, () => {
  c.moveTo(0, h);
  for (let x = 0; x <= w; x += w / 90) c.lineTo(x, y - high * (0.5 + 0.32 * Math.sin((x / w) * 7 + seed) + 0.18 * Math.sin((x / w) * 19 + seed * 2.3)));
  c.lineTo(w, h);
});
const grain: Draw = (c, w, h, dice) => {
  // A little unevenness, as in real paint
  for (let i = 0; i < 1500; i++) { c.fillStyle = i % 2 ? 'rgba(255,240,210,.028)' : 'rgba(20,14,10,.032)'; c.fillRect(dice() * w, dice() * h, 20 + dice() * 90, 2 + dice() * 5); }
};
function palm(c: C, x: number, y: number, k: number, trunk: string, leaf: string, lean = 0) {
  c.strokeStyle = trunk;
  c.lineWidth = k * 0.075;
  c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * k * 0.4, y - k * 0.6, x + lean * k, y - k); c.stroke();
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    const [tx, ty] = [x + lean * k + Math.cos(a) * k * 0.55, y - k + Math.sin(a) * k * 0.3 + k * 0.14 * Math.abs(i - 4) / 2];
    shape(c, leaf, () => { c.moveTo(x + lean * k, y - k); c.quadraticCurveTo(x + lean * k + Math.cos(a) * k * 0.3, y - k + Math.sin(a) * k * 0.42, tx, ty); c.quadraticCurveTo(x + lean * k + Math.cos(a) * k * 0.24, y - k + Math.sin(a) * k * 0.24, x + lean * k, y - k); });
  }
}
/** A long-necked, long-tailed animal far away. */
function longneck(c: C, x: number, y: number, k: number, shade: string, flip = 1) {
  c.save(); c.translate(x, y); c.scale(k * flip, k);
  shape(c, shade, () => { c.moveTo(-2.4, -0.3); c.quadraticCurveTo(-1.2, -1.0, -0.5, -1.15); c.quadraticCurveTo(0.2, -1.35, 0.7, -1.1); c.quadraticCurveTo(1.2, -1.6, 1.45, -2.5); c.quadraticCurveTo(1.6, -2.75, 1.95, -2.6); c.lineTo(1.92, -2.45); c.quadraticCurveTo(1.7, -2.45, 1.62, -2.2); c.quadraticCurveTo(1.4, -1.0, 0.85, -0.6); c.lineTo(0.8, 0); c.lineTo(0.55, 0); c.lineTo(0.45, -0.5); c.lineTo(-0.3, -0.5); c.lineTo(-0.35, 0); c.lineTo(-0.62, 0); c.lineTo(-0.66, -0.6); c.quadraticCurveTo(-1.4, -0.5, -2.4, -0.3); });
  c.restore();
}
function flyerOf(c: C, x: number, y: number, k: number, shade: string) {
  c.save(); c.translate(x, y); c.scale(k, k);
  shape(c, shade, () => { c.moveTo(-1.6, -0.25); c.quadraticCurveTo(-0.7, -0.55, -0.12, -0.08); c.lineTo(0.35, -0.3); c.lineTo(0.12, 0.02); c.quadraticCurveTo(0.8, -0.35, 1.6, -0.1); c.quadraticCurveTo(0.8, 0.02, 0.2, 0.2); c.lineTo(-0.1, 0.25); c.quadraticCurveTo(-0.7, -0.1, -1.6, -0.25); });
  c.restore();
}

const forest: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#d98f52'], [0.45, '#e9c088'], [0.7, '#cfae7c'], [1, '#6b6a48']]);
  shape(c, 'rgba(255,236,190,.75)', () => c.arc(w * 0.72, h * 0.34, h * 0.1, 0, 7));
  hills(c, w, h, h * 0.62, h * 0.2, 1, '#b08a63');
  // A volcano that smokes
  shape(c, '#96704f', () => { c.moveTo(w * 0.1, h * 0.66); c.lineTo(w * 0.225, h * 0.3); c.lineTo(w * 0.265, h * 0.3); c.lineTo(w * 0.42, h * 0.66); });
  for (let i = 0; i < 9; i++) shape(c, `rgba(120,88,66,${0.32 - i * 0.03})`, () => c.arc(w * (0.245 + i * 0.022), h * (0.27 - i * 0.022), h * (0.022 + i * 0.008), 0, 7));
  hills(c, w, h, h * 0.72, h * 0.13, 4, '#8a7a52');
  longneck(c, w * 0.62, h * 0.76, h * 0.07, '#6f6040'); longneck(c, w * 0.74, h * 0.75, h * 0.05, '#7a6a48', -1);
  for (const [x, y, k] of [[0.5, 0.2, 0.05], [0.58, 0.27, 0.034], [0.42, 0.16, 0.028]] as const) flyerOf(c, w * x, h * y, h * k, '#5f4a38');
  hills(c, w, h, h * 0.84, h * 0.1, 7, '#5f6640');
  for (let i = 0; i < 15; i++) palm(c, w * (0.03 + i * 0.068 + dice() * 0.02), h * (0.9 + dice() * 0.06), h * (0.24 + dice() * 0.2), '#4a3c2a', ['#46562f', '#526536', '#3b4a2a'][i % 3]!, (dice() - 0.5) * 0.3);
  hills(c, w, h, h * 0.98, h * 0.08, 3, '#36402a');
};
const ancientSea: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#4fa3ad'], [0.35, '#23727f'], [0.75, '#12475a'], [1, '#0c2f40']]);
  for (let i = 0; i < 12; i++) shape(c, 'rgba(214,246,240,.055)', () => { const x = w * (i / 11); c.moveTo(x, 0); c.lineTo(x + w * 0.05, 0); c.lineTo(x - w * 0.02, h); c.lineTo(x - w * 0.14, h); });
  // Fish in schools, and squid with shells
  for (const [cx, cy, n, k] of [[0.18, 0.62, 46, 0.018], [0.82, 0.34, 34, 0.014], [0.62, 0.74, 26, 0.012]] as const) for (let i = 0; i < n; i++) {
    const [x, y, l] = [w * cx + (dice() + dice() - 1) * w * 0.13, h * cy + (dice() + dice() - 1) * h * 0.13, h * k * (0.8 + dice() * 0.5)];
    shape(c, i % 3 ? '#8fc4c0' : '#5f9fa3', () => { c.ellipse(x, y, l, l * 0.36, 0, 0, 7); c.moveTo(x - l * 0.8, y); c.lineTo(x - l * 1.5, y - l * 0.4); c.lineTo(x - l * 1.5, y + l * 0.4); });
  }
  for (const [x, y, k] of [[0.36, 0.78, 0.055], [0.9, 0.62, 0.04], [0.07, 0.3, 0.035]] as const) {
    const r = h * k;
    shape(c, '#c98a5c', () => c.arc(w * x, h * y, r, 0, 7));
    c.strokeStyle = '#8f5a3c'; c.lineWidth = r * 0.09;
    c.beginPath(); for (let a = 0; a < 15; a += 0.2) c.lineTo(w * x + Math.cos(a) * r * (a / 15), h * y + Math.sin(a) * r * (a / 15)); c.stroke();
    c.strokeStyle = '#e0b48e'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(w * x + r * 0.8, h * y + r * 0.5); c.quadraticCurveTo(w * x + r * 1.6, h * y + r * (0.2 + i * 0.16), w * x + r * 2.1, h * y + r * (0.4 + i * 0.16)); c.stroke(); }
  }
  hills(c, w, h, h * 0.95, h * 0.1, 2, '#0e3a45');
  for (let i = 0; i < 34; i++) { const x = w * dice(); c.strokeStyle = ['#2f7a6a', '#b8604a', '#3f8a72', '#c98a4a'][i % 4]!; c.lineWidth = h * 0.008; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x, h); c.quadraticCurveTo(x + (k - 2) * h * 0.02, h * 0.93, x + (k - 2) * h * 0.03, h * (0.9 - dice() * 0.08)); c.stroke(); } }
};
const lastDay: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#2a1a26'], [0.4, '#7c2f2a'], [0.68, '#e08a42'], [1, '#3a241c']]);
  for (let i = 0; i < 90; i++) shape(c, `rgba(255,226,180,${0.2 + dice() * 0.5})`, () => c.arc(dice() * w, dice() * h * 0.4, 1 + dice() * 2, 0, 7));
  // The rock comes down
  const g = c.createLinearGradient(w * 0.95, 0, w * 0.4, h * 0.5);
  g.addColorStop(0, 'rgba(255,220,150,0)'); g.addColorStop(1, 'rgba(255,238,200,.95)');
  c.fillStyle = g; c.beginPath(); c.moveTo(w * 0.98, -h * 0.02); c.lineTo(w * 0.385, h * 0.5); c.lineTo(w * 0.42, h * 0.545); c.closePath(); c.fill();
  shape(c, '#fff4d8', () => c.arc(w * 0.405, h * 0.52, h * 0.034, 0, 7));
  hills(c, w, h, h * 0.76, h * 0.12, 5, '#5a2c22'); hills(c, w, h, h * 0.86, h * 0.1, 2, '#351c18');
  longneck(c, w * 0.24, h * 0.86, h * 0.07, '#20120f'); longneck(c, w * 0.72, h * 0.88, h * 0.09, '#20120f', -1);
  for (let i = 0; i < 6; i++) palm(c, w * (0.05 + i * 0.18), h * 0.99, h * (0.2 + dice() * 0.12), '#180e0c', '#180e0c', 0.1);
};

/** White lines on blue, as on a drawing for a workshop. */
const paper = (c: C, w: number, h: number, base = '#24506a', line = 'rgba(220,236,240,.13)') => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  c.strokeStyle = line; c.lineWidth = 1.5;
  for (let x = 0; x < w; x += h / 14) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  for (let y = 0; y < h; y += h / 14) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
};
const ink = (c: C, h: number, thin = 1) => { c.strokeStyle = '#e6f0ee'; c.lineWidth = h * 0.006 * thin; c.lineJoin = c.lineCap = 'round'; };
const ring = (c: C, x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); };
const path = (c: C, ...p: [number, number][]) => { c.beginPath(); p.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); };
const cog = (c: C, x: number, y: number, r: number, n: number) => {
  c.beginPath();
  for (let i = 0; i <= n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2; const l = i % 4 < 2 ? r : r * 0.9; c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); }
  c.stroke(); ring(c, x, y, r * 0.7); ring(c, x, y, r * 0.14);
  for (let i = 0; i < 6; i++) path(c, [x + Math.cos(i * 1.047) * r * 0.14, y + Math.sin(i * 1.047) * r * 0.14], [x + Math.cos(i * 1.047) * r * 0.7, y + Math.sin(i * 1.047) * r * 0.7]);
};
const arrow = (c: C, x: number, y: number, l: number) => { path(c, [x, y], [x + l, y]); path(c, [x + l * 0.8, y - l * 0.12], [x + l, y], [x + l * 0.8, y + l * 0.12]); path(c, [x + l * 0.2, y - l * 0.12], [x, y], [x + l * 0.2, y + l * 0.12]); };

const gears: Draw = (c, w, h) => {
  paper(c, w, h); ink(c, h);
  cog(c, w * 0.5, h * 0.5, h * 0.33, 48); cog(c, w * 0.5 + h * 0.52, h * 0.4, h * 0.21, 30); cog(c, w * 0.5 - h * 0.47, h * 0.36, h * 0.15, 22); cog(c, w * 0.5 - h * 0.5, h * 0.68, h * 0.18, 26); cog(c, w * 0.5 + h * 0.56, h * 0.76, h * 0.14, 20);
  c.setLineDash([h * 0.02, h * 0.015]); path(c, [w * 0.05, h * 0.5], [w * 0.95, h * 0.5]); path(c, [w * 0.5, h * 0.06], [w * 0.5, h * 0.94]); c.setLineDash([]);
  arrow(c, w * 0.5 - h * 0.33, h * 0.93, h * 0.66);
};
const engine: Draw = (c, w, h) => {
  paper(c, w, h); ink(c, h);
  const u = h / 10;
  const x0 = w / 2 - u * 8;
  const p = (x: number, y: number): [number, number] => [x0 + x * u, y * u];
  // The beam, the cylinder on the left and the wheel on the right
  c.beginPath(); c.moveTo(...p(1.6, 2.5)); c.quadraticCurveTo(...p(7, 1.4), ...p(12.4, 2.5)); c.quadraticCurveTo(...p(7, 3.4), ...p(1.6, 2.5)); c.stroke();
  ring(c, ...p(7, 2.45), u * 0.35); path(c, p(6.3, 8.8), p(6.8, 2.8)); path(c, p(7.7, 8.8), p(7.2, 2.8));
  c.strokeRect(...p(0.9, 5.2), u * 1.6, u * 3); path(c, p(1.7, 2.5), p(1.7, 6.4)); path(c, p(1, 6.4), p(2.4, 6.4)); path(c, p(1, 6.7), p(2.4, 6.7));
  ring(c, ...p(12.4, 6.5), u * 2.3); ring(c, ...p(12.4, 6.5), u * 2.05); ring(c, ...p(12.4, 6.5), u * 0.3); for (let i = 0; i < 8; i++) path(c, p(12.4, 6.5), p(12.4 + 2.05 * Math.cos(i * 0.785), 6.5 + 2.05 * Math.sin(i * 0.785)));
  path(c, p(12.3, 2.5), p(13.1, 5.9)); c.strokeRect(...p(3.2, 7), u * 1.5, u * 1.8); path(c, p(2.5, 7.9), p(3.2, 7.9)); path(c, p(-0.5, 8.8), p(16, 8.8));
  arrow(c, ...p(1, 9.5), u * 11.5);
};
const rails: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#9fc0c4'], [0.5, '#e8dcc0'], [1, '#a8a56f']]);
  hills(c, w, h, h * 0.62, h * 0.26, 2, '#8fa083'); hills(c, w, h, h * 0.76, h * 0.18, 6, '#74895f');
  // A stone bridge over the valley, with a train far away
  c.fillStyle = '#b89c78'; c.fillRect(0, h * 0.6, w, h * 0.045);
  for (let i = 0; i < 16; i++) { const x = (i / 15) * w; c.fillStyle = '#a88b68'; c.fillRect(x - w * 0.007, h * 0.64, w * 0.014, h * 0.3); c.strokeStyle = '#a88b68'; c.lineWidth = h * 0.02; c.beginPath(); c.arc(x + w / 30, h * 0.72, w * 0.027, Math.PI, 0); c.stroke(); }
  for (let i = 0; i < 6; i++) { c.fillStyle = ['#2f3a40', '#d8a13e', '#7c3a2c', '#7c3a2c', '#d8a13e', '#7c3a2c'][i]!; c.fillRect(w * (0.7 - i * 0.032), h * 0.555, w * 0.027, h * 0.045); }
  c.fillRect(w * 0.72, h * 0.52, w * 0.004, h * 0.04);
  for (let i = 0; i < 12; i++) shape(c, `rgba(255,252,244,${0.8 - i * 0.055})`, () => c.arc(w * (0.72 - i * 0.024), h * (0.5 - i * 0.016 - dice() * 0.02), h * (0.016 + i * 0.006), 0, 7));
  hills(c, w, h, h * 0.97, h * 0.16, 9, '#566b45');
  for (let i = 0; i < 26; i++) shape(c, i % 2 ? '#445a38' : '#4f6640', () => c.arc(dice() * w, h * (0.9 + dice() * 0.1), h * (0.03 + dice() * 0.03), 0, 7));
};
const fields = (mills: boolean): Draw => (c, w, h, dice) => {
  sky(c, w, h, [[0, '#8fb8c4'], [0.55, '#f0dfb8'], [1, '#c9a45a']]);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) shape(c, 'rgba(255,255,250,.5)', () => c.ellipse(w * (0.1 + i * 0.2) + k * h * 0.06, h * (0.16 + (i % 3) * 0.08) - Math.sin(k) * h * 0.02, h * 0.06, h * 0.028, 0, 0, 7));
  hills(c, w, h, h * 0.66, h * 0.08, 3, '#9aa56a');
  if (mills) for (const [x, k] of [[0.14, 0.09], [0.8, 0.12], [0.93, 0.07]] as const) {
    const [a, b, s] = [w * x, h * 0.64, h * k];
    shape(c, '#7a5b40', () => { c.moveTo(a - s * 0.3, b); c.lineTo(a - s * 0.2, b - s); c.lineTo(a, b - s * 1.3); c.lineTo(a + s * 0.2, b - s); c.lineTo(a + s * 0.3, b); });
    c.strokeStyle = '#f4ecd8'; c.lineWidth = s * 0.09; for (let i = 0; i < 4; i++) path(c, [a, b - s], [a + Math.cos(i * 1.571 + 0.5) * s, b - s + Math.sin(i * 1.571 + 0.5) * s]);
  }
  if (!mills) for (let i = 0; i < 7; i++) palm(c, w * (0.04 + i * 0.155), h * (0.68 + (i % 3) * 0.02), h * (0.2 + (i % 4) * 0.03), '#5f4a34', '#4f7a45', (i % 2 ? 1 : -1) * 0.12);
  for (let r = 0; r < 9; r++) { const y = h * (0.66 + r * 0.045); shape(c, r % 2 ? (mills ? '#d8b25c' : '#8fae58') : mills ? '#caa24e' : '#7a9c4a', () => { c.moveTo(0, y); for (let x = 0; x <= w; x += w / 40) c.lineTo(x, y + Math.sin(x / w * 9 + r) * h * 0.012); c.lineTo(w, h); c.lineTo(0, h); }); }
  c.strokeStyle = mills ? '#a8843c' : '#5f8440'; c.lineWidth = 3; for (let i = 0; i < 420; i++) { const [x, y] = [dice() * w, h * (0.74 + dice() * 0.26)]; path(c, [x, y], [x + 4, y - h * 0.035]); }
};
const weave: Draw = (c, w, h) => {
  c.fillStyle = '#6a2430'; c.fillRect(0, 0, w, h);
  const n = Math.round(w / (h / 5));
  // Flowers that repeat, with the holes of the cards that wove them
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
    const [x, y, r] = [((i + (k % 2) * 0.5 + 0.25) * w) / n, ((k + 0.5) * h) / 4.6, h * 0.075];
    for (let q = 0; q < 8; q++) { c.save(); c.translate(x, y); c.rotate(q * 0.785); shape(c, q % 2 ? '#d8a75c' : '#c0713f', () => c.ellipse(0, -r * 0.7, r * 0.24, r * 0.5, 0, 0, 7)); c.restore(); }
    shape(c, '#f0dcb0', () => c.arc(x, y, r * 0.24, 0, 7));
    c.strokeStyle = '#8f8a4a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y + r * 1.3); c.quadraticCurveTo(x + r, y + r * 1.8, x + r * 1.6, y + r * 1.2); c.stroke();
  }
  c.fillStyle = '#e8dcc0'; c.fillRect(0, h * 0.88, w, h * 0.12);
  for (let i = 0; i < w / (h * 0.022); i++) for (let k = 0; k < 4; k++) if (Math.sin(i * 2.3 + k * 5.1) + Math.cos(i * 0.7 * (k + 1)) > 0.2) shape(c, '#4a2a24', () => c.arc((i + 0.5) * h * 0.022, h * (0.9 + k * 0.027), h * 0.0065, 0, 7));
};
const circuit = (base: string, line: string, dot: string): Draw => (c, w, h, dice) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  const g = h / 22;
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = g * 0.22;
  for (let i = 0; i < 90; i++) {
    let [x, y] = [Math.floor(dice() * (w / g)) * g, Math.floor(dice() * 22) * g];
    c.strokeStyle = line; c.beginPath(); c.moveTo(x, y);
    const [fx, fy] = [x, y];
    for (let k = 0; k < 4; k++) { const l = (1 + Math.floor(dice() * 5)) * g; const d = Math.floor(dice() * 3); if (d === 0) x += l; else if (d === 1) y += l * (dice() < 0.5 ? 1 : -1); else { x += l; y += l; } c.lineTo(x, y); }
    c.stroke();
    for (const [a, b] of [[fx, fy], [x, y]] as const) { shape(c, dot, () => c.arc(a, b, g * 0.3, 0, 7)); shape(c, base, () => c.arc(a, b, g * 0.12, 0, 7)); }
  }
};
const moonland: Draw = (c, w, h, dice) => {
  c.fillStyle = '#080b12'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 520; i++) shape(c, `rgba(255,255,255,${0.15 + dice() * 0.75})`, () => c.arc(dice() * w, dice() * h * 0.75, 0.8 + dice() * 2, 0, 7));
  // The Earth, half in the dark
  const [x, y, r] = [w * 0.7, h * 0.24, h * 0.1];
  shape(c, '#2f79ad', () => c.arc(x, y, r, 0, 7));
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
  for (const [a, b, k, l] of [[-0.4, -0.3, 0.5, 0.3], [0.2, 0.35, 0.4, 0.45], [0.5, -0.5, 0.4, 0.22]] as const) shape(c, '#6f8f5a', () => c.ellipse(x + a * r, y + b * r, k * r, l * r, 0.6, 0, 7));
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = r * 0.09; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - r, y - r * 0.8 + i * r * 0.32); c.quadraticCurveTo(x, y - r + i * r * 0.36, x + r * (0.2 + (i % 3) * 0.3), y - r * 0.7 + i * r * 0.3); c.stroke(); }
  shape(c, 'rgba(4,6,12,.86)', () => c.arc(x - r * 0.62, y + r * 0.34, r * 1.02, 0, 7)); c.restore();
  hills(c, w, h, h * 0.8, h * 0.13, 3, '#6d6f70'); hills(c, w, h, h * 0.88, h * 0.1, 7, '#8b8c8b'); hills(c, w, h, h * 0.96, h * 0.06, 1, '#a5a5a2');
  for (let i = 0; i < 26; i++) { const [a, b, k] = [dice() * w, h * (0.9 + dice() * 0.09), h * (0.008 + dice() * 0.014)]; shape(c, '#7f807e', () => c.ellipse(a, b, k * 2.4, k, 0, 0, 7)); shape(c, '#b9b9b5', () => c.ellipse(a, b + k * 0.5, k * 2.2, k * 0.6, 0, 0, 7)); }
};
const stars: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#0b1022'], [0.6, '#141d3a'], [1, '#0a0e1c']]);
  // The Milky Way, as a soft band
  for (let i = 0; i < 260; i++) { const t = dice(); shape(c, `rgba(${i % 3 ? '150,160,214' : '214,176,170'},.028)`, () => c.arc(w * t, h * (0.86 - t * 0.7) + (dice() - 0.5) * h * 0.3, h * (0.04 + dice() * 0.1), 0, 7)); }
  for (let i = 0; i < 900; i++) { const t = dice(); const near = i % 2; shape(c, `rgba(255,255,255,${0.12 + dice() * 0.7})`, () => c.arc(w * t, near ? h * (0.86 - t * 0.7) + (dice() + dice() - 1) * h * 0.3 : dice() * h, 0.6 + dice() * 1.7, 0, 7)); }
};
/** Rings of sound that spread from a mast. */
const waves: Draw = (c, w, h) => {
  c.fillStyle = '#d8a13e'; c.fillRect(0, 0, w, h);
  for (let i = 14; i > 0; i--) shape(c, i % 2 ? '#d8a13e' : '#e4b65c', () => c.arc(w * 0.5, h * 0.3, i * h * 0.105, 0, 7));
  c.strokeStyle = '#3b4147'; c.lineWidth = h * 0.012;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w * 0.5, h * 0.26); c.lineTo(w * 0.5 + s * h * 0.17, h); c.stroke(); }
  for (let i = 1; i < 9; i++) { const [y, k] = [h * (0.26 + i * 0.09), h * 0.0205 * i]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w * 0.5 - s * k, y); c.lineTo(w * 0.5 + s * (k + h * 0.02), y + h * 0.09); c.stroke(); } }
  shape(c, '#c4553d', () => c.arc(w * 0.5, h * 0.25, h * 0.026, 0, 7));
};
const clouds: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#4f8fb8'], [0.6, '#b9d8e2'], [1, '#f3e8cf']]);
  for (let i = 0; i < 15; i++) { const [x, y, k] = [w * dice(), h * (0.15 + dice() * 0.75), h * (0.05 + dice() * 0.07)]; for (let n = 0; n < 7; n++) shape(c, 'rgba(255,255,255,.72)', () => c.ellipse(x + (n - 3) * k * 0.7, y - Math.sin((n / 6) * Math.PI) * k * 0.7, k, k * 0.55, 0, 0, 7)); }
  for (const [x, y, k] of [[0.16, 0.3, 0.05], [0.22, 0.36, 0.035], [0.12, 0.38, 0.03]] as const) { c.strokeStyle = '#33506a'; c.lineWidth = h * 0.006; c.beginPath(); c.moveTo(w * x - h * k, h * y - h * k * 0.5); c.quadraticCurveTo(w * x - h * k * 0.4, h * y - h * k * 0.7, w * x, h * y); c.quadraticCurveTo(w * x + h * k * 0.4, h * y - h * k * 0.7, w * x + h * k, h * y - h * k * 0.5); c.stroke(); }
  // A balloon and a kite, which came first
  const [bx, by, r] = [w * 0.8, h * 0.4, h * 0.17];
  for (let i = 0; i < 6; i++) shape(c, i % 2 ? '#e8c25a' : '#2f5f8a', () => { const a = -1 + i / 3; const b = -1 + (i + 1) / 3; c.moveTo(bx, by - r); c.bezierCurveTo(bx + a * r * 1.35, by - r, bx + a * r * 1.2, by + r * 0.6, bx + a * r * 0.24, by + r * 1.15); c.lineTo(bx + b * r * 0.24, by + r * 1.15); c.bezierCurveTo(bx + b * r * 1.2, by + r * 0.6, bx + b * r * 1.35, by - r, bx, by - r); });
  c.fillStyle = '#8a5a34'; c.fillRect(bx - r * 0.16, by + r * 1.45, r * 0.32, r * 0.2); c.strokeStyle = '#5a4030'; c.lineWidth = 3; path(c, [bx - r * 0.2, by + r * 1.15], [bx - r * 0.14, by + r * 1.45]); path(c, [bx + r * 0.2, by + r * 1.15], [bx + r * 0.14, by + r * 1.45]);
  shape(c, '#c4553d', () => { c.moveTo(w * 0.42, h * 0.2); c.lineTo(w * 0.445, h * 0.3); c.lineTo(w * 0.42, h * 0.42); c.lineTo(w * 0.395, h * 0.3); });
};
const shore: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#e8a45c'], [0.38, '#f6d9a0'], [0.5, '#f8e6c0'], [0.51, '#4fa0a0'], [0.78, '#2f7f86'], [0.8, '#e6cf9c'], [1, '#d8b87c']]);
  shape(c, '#fff0cc', () => c.arc(w * 0.62, h * 0.4, h * 0.1, 0, 7));
  c.fillStyle = 'rgba(255,244,214,.6)'; for (let i = 0; i < 26; i++) { const y = h * (0.52 + i * 0.0095); c.fillRect(w * 0.62 - h * (0.12 - i * 0.002) * (0.5 + dice() * 0.6), y, h * 0.2 * (0.6 + dice() * 0.5), h * 0.003); }
  // Two boats with square sails and their floats
  for (const [x, y, k] of [[0.3, 0.56, 0.11], [0.44, 0.535, 0.06]] as const) { const [a, b, s] = [w * x, h * y, h * k]; shape(c, '#8a3f2a', () => { c.moveTo(a - s * 0.5, b - s * 0.2); c.lineTo(a - s * 0.62, b - s * 1.7); c.lineTo(a + s * 0.6, b - s * 1.9); c.lineTo(a + s * 0.5, b - s * 0.2); }); c.strokeStyle = '#3a2a20'; c.lineWidth = s * 0.1; c.beginPath(); c.moveTo(a - s, b - s * 0.1); c.quadraticCurveTo(a, b + s * 0.16, a + s, b - s * 0.1); c.stroke(); c.lineWidth = s * 0.05; path(c, [a - s * 0.7, b + s * 0.3], [a + s * 0.7, b + s * 0.3]); }
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = h * 0.006; for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = 0; x <= w; x += w / 60) c.lineTo(x, h * (0.75 + i * 0.022) + Math.sin(x / w * 22 + i * 2) * h * 0.006); c.stroke(); }
  for (const [x, k, l] of [[0.05, 0.62, 0.22], [0.1, 0.5, 0.3], [0.9, 0.66, -0.26], [0.96, 0.52, -0.12]] as const) palm(c, w * x, h * 0.96, h * k, '#5a4030', '#3f6a45', l);
};
/** Hills of tea, with people picking it. */
const tea: Draw = (c, w, h, dice) => {
  sky(c, w, h, [[0, '#bcd6d6'], [0.5, '#f4ecd2'], [1, '#6f9a52']]);
  hills(c, w, h, h * 0.5, h * 0.3, 2.4, '#a9c2b8'); hills(c, w, h, h * 0.6, h * 0.24, 5, '#8fb08a');
  for (const [y, seed, shade, row] of [[0.72, 1, '#6f9a52', '#5f8a45'], [0.86, 4, '#5a8a42', '#4a7836'], [1.02, 7, '#4a7a36', '#3c682c']] as const) {
    hills(c, w, h, h * y, h * 0.2, seed, shade);
    c.strokeStyle = row; c.lineWidth = h * 0.012; c.setLineDash([h * 0.03, h * 0.012]);
    for (let i = 1; i < 6; i++) { c.beginPath(); for (let x = 0; x <= w; x += w / 60) c.lineTo(x, h * y + i * h * 0.034 - h * 0.2 * (0.5 + 0.32 * Math.sin((x / w) * 7 + seed) + 0.18 * Math.sin((x / w) * 19 + seed * 2.3))); c.stroke(); }
    c.setLineDash([]);
  }
  for (let i = 0; i < 9; i++) { const [x, y, k] = [w * (0.08 + i * 0.105 + dice() * 0.03), h * (0.76 + dice() * 0.16), h * 0.075]; shape(c, ['#c4553d', '#d8a13e', '#7a4d74', '#2f7f86'][i % 4]!, () => c.ellipse(x, y, k * 0.3, k * 0.6, 0, 0, 7)); shape(c, '#6f4630', () => c.arc(x, y - k * 0.72, k * 0.2, 0, 7)); shape(c, '#f4ecd8', () => c.arc(x - k * 0.04, y - k * 0.78, k * 0.2, Math.PI, 0)); shape(c, '#b8935a', () => c.ellipse(x - k * 0.34, y - k * 0.05, k * 0.2, k * 0.36, 0, 0, 7)); }
  c.fillStyle = '#f4eee0'; c.fillRect(w * 0.7, h * 0.43, w * 0.13, h * 0.07); c.fillStyle = '#a8573a'; c.fillRect(w * 0.695, h * 0.415, w * 0.14, h * 0.018); c.fillStyle = '#5b6a70'; for (let i = 0; i < 9; i++) c.fillRect(w * (0.706 + i * 0.0138), h * 0.445, w * 0.007, h * 0.02);
};
/** The curling creeper that Sri Lankan carvers call liyawela, round a lotus. */
const creeper: Draw = (c, w, h) => {
  c.fillStyle = '#7c2f26'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#d9a648'; c.lineWidth = h * 0.012; c.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h * 0.9);
  const spiral = (x: number, y: number, r: number, way: number) => {
    c.lineWidth = h * 0.014; c.beginPath();
    for (let a = 0; a < 11; a += 0.2) c.lineTo(x + Math.cos(a * way) * r * (1 - a / 12.5), y + Math.sin(a * way) * r * (1 - a / 12.5));
    c.stroke();
    for (let i = 0; i < 9; i++) { const a = i * 0.7 * way; c.save(); c.translate(x + Math.cos(a) * r * 1.08, y + Math.sin(a) * r * 1.08); c.rotate(a + way * 1.1); shape(c, i % 2 ? '#e8c878' : '#c98a3a', () => { c.moveTo(0, 0); c.quadraticCurveTo(r * 0.16, -r * 0.18, 0, -r * 0.36); c.quadraticCurveTo(-r * 0.16, -r * 0.18, 0, 0); }); c.restore(); }
  };
  const n = Math.max(1, Math.floor((w / 2 - h * 0.45) / (h * 0.5)));
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) { c.strokeStyle = '#d9a648'; spiral(w / 2 + s * (h * 0.66 + i * h * 0.5), h * (i % 2 ? 0.44 : 0.56), h * 0.2, i % 2 ? s : -s); }
  c.save(); c.translate(w / 2, h * 0.5);
  for (const [k, count, shade] of [[0.34, 16, '#c98a3a'], [0.27, 12, '#e8c878'], [0.18, 8, '#f3e2b0']] as const) for (let i = 0; i < count; i++) { c.save(); c.rotate((i / count) * Math.PI * 2 + k * 3); shape(c, shade, () => { c.moveTo(0, 0); c.quadraticCurveTo(h * k * 0.3, -h * k * 0.6, 0, -h * k); c.quadraticCurveTo(-h * k * 0.3, -h * k * 0.6, 0, 0); }); c.strokeStyle = '#7c2f26'; c.lineWidth = h * 0.004; c.stroke(); c.restore(); }
  shape(c, '#7c2f26', () => c.arc(0, 0, h * 0.06, 0, 7)); shape(c, '#e8c878', () => c.arc(0, 0, h * 0.045, 0, 7)); c.restore();
};
const city: Draw = (c, w, h) => {
  sky(c, w, h, [[0, '#a8c8cc'], [0.6, '#f0e2c0'], [1, '#9fae78']]);
  hills(c, w, h, h * 0.7, h * 0.16, 4, '#a3b28a');
  // The great dagobas of Anuradhapura over the trees
  for (const [x, k] of [[0.2, 0.3], [0.52, 0.42], [0.82, 0.26]] as const) { const [a, b, r] = [w * x, h * 0.82, h * k]; shape(c, '#f4eee0', () => { c.arc(a, b, r * 0.8, Math.PI, 0); }); c.fillStyle = '#e4dac4'; c.fillRect(a - r * 0.16, b - r * 0.98, r * 0.32, r * 0.2); shape(c, '#d9a648', () => { c.moveTo(a - r * 0.1, b - r * 0.98); c.lineTo(a, b - r * 1.6); c.lineTo(a + r * 0.1, b - r * 0.98); }); c.fillStyle = '#d8ccb0'; c.fillRect(a - r, b - r * 0.06, r * 2, r * 0.08); }
  hills(c, w, h, h * 0.9, h * 0.08, 8, '#6f8a58');
  for (let i = 0; i < 40; i++) shape(c, i % 2 ? '#5a7848' : '#688850', () => c.arc((i / 39) * w, h * (0.9 + 0.03 * Math.sin(i * 3)), h * (0.03 + 0.02 * Math.abs(Math.sin(i))), 0, 7));
  shape(c, '#6fb0b0', () => c.rect(0, h * 0.94, w, h * 0.06));
};

/** Years along a line, with a drawing's worth of words for each. */
const line = (title: string, items: [when: string, what: string][], base: string, text: string, mark: string): Draw => (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  c.fillStyle = text; c.textBaseline = 'alphabetic';
  c.font = `650 ${h * 0.15}px ${FONT}`; c.fillText(title, h * 0.18, h * 0.26);
  const [from, to] = [h * 0.3, w - h * 0.3];
  c.fillStyle = mark; c.fillRect(h * 0.18, h * 0.5, w - h * 0.36, h * 0.014);
  const step = (to - from) / items.length;
  items.forEach(([when, what], i) => {
    const x = from + i * step;
    shape(c, mark, () => c.arc(x, h * 0.507, h * 0.034, 0, 7)); shape(c, base, () => c.arc(x, h * 0.507, h * 0.016, 0, 7));
    const fit = (words: string, weight: number, size: number) => { c.font = `${weight} ${size}px ${FONT}`; c.font = `${weight} ${Math.min(size, (size * step * 0.92) / c.measureText(words).width)}px ${FONT}`; };
    c.fillStyle = text;
    fit(when, 650, h * 0.12); c.fillText(when, x - h * 0.03, h * 0.7);
    fit(what, 450, h * 0.088); c.fillText(what, x - h * 0.03, h * 0.83);
  });
};

/** Made when it is needed, because the hall and its murals load each other. */
const all = (): Mural[] => {
  const ON = { west: -W + 0.035, east: W - 0.035, back: -D + 0.035, front: D - 0.035 };
  return [
    { floor: 'b2', at: [ON.west, 0.15, -4.5], turn: 90, w: 8.6, h: 6, draw: forest },
    { floor: 'b2', at: [ON.west, 0.15, 4.5], turn: 90, w: 8.6, h: 6, draw: forest, flip: true },
    { floor: 'b2', at: [0, 0.15, ON.front], turn: 180, w: 12.8, h: 7.4, draw: ancientSea, px: 120 },
    { floor: 'b2', at: [ON.east, 0.15, -4.3], turn: -90, w: 9, h: 6, draw: lastDay },
    { floor: 'b2', at: [ON.east, 0.15, 4.7], turn: -90, w: 8.3, h: 6, draw: ancientSea },
    { floor: 'b2', at: [-15.3, 1.5, ON.front], turn: 180, w: 15, h: 2.3, px: 110, draw: line('4.5 billion years', [['4,540 million', 'The Earth forms'], ['3,500 million', 'First life we can find'], ['540 million', 'Animals of every kind'], ['230 million', 'First dinosaurs'], ['66 million', 'The asteroid'], ['300,000', 'Us']], '#2c241d', '#f2e2c4', '#d98e4a') },
    { floor: 'b1', at: [ON.west, 0.14, 4.3], turn: 90, w: 9, h: 4.3, draw: fields(false) },
    { floor: 'b1', at: [ON.west, 0.7, -4.7], turn: 90, w: 6, h: 3.1, draw: gears },
    { floor: 'b1', at: [0, 0.14, ON.front], turn: 180, w: 12.8, h: 4.3, draw: rails, px: 120 },
    { floor: 'b1', at: [ON.east, 0.8, -3.7], turn: -90, w: 7.4, h: 3.1, draw: engine },
    { floor: 'b1', at: [ON.east, 0.14, 5.3], turn: -90, w: 7.2, h: 4.3, draw: fields(true) },
    { floor: 'b1', at: [-15.3, 0.14, ON.front], turn: 180, w: 17, h: 4.3, draw: weave },
    { floor: 'b1', at: [15.3, 1.25, ON.front], turn: 180, w: 15, h: 2.3, px: 110, draw: line('Before electricity', [['About 205 BCE', 'Greek gears'], ['9th century', 'Windmills in Iran'], ['1450', 'The printing press'], ['1769', 'Watt’s steam engine'], ['1801', 'Jacquard’s loom'], ['1829', 'The Rocket']], '#3a251c', '#f6e2c4', '#d9b765') },
    { floor: 'g', at: [ON.west, 0.14, -4.5], turn: 90, w: 8.6, h: 5.2, draw: circuit('#e4dcc8', '#c9bd9f', '#b8893f') },
    { floor: 'g', at: [ON.west, 0.14, 4.5], turn: 90, w: 8.6, h: 5.2, draw: circuit('#c4553d', '#d8745c', '#f3e6c8') },
    { floor: 'g', at: [ON.east, 0.14, -4.8], turn: -90, w: 8, h: 5.2, draw: circuit('#1d2c2a', '#2f6b55', '#6fd0a0') },
    { floor: 'g', at: [ON.west, 1.5, 12.5], turn: 90, w: 6.4, h: 2.6, px: 130, draw: line('Wired', [['1876', 'Telephone'], ['1925', 'Radio in Ceylon'], ['1944', 'Colossus'], ['1971', 'Creeper']], '#3b4147', '#ffffff', '#d8a13e') },
    { floor: 'l1', at: [ON.west, 0.14, 7.7], turn: 90, w: 16.2, h: 7.3, draw: moonland, px: 110 },
    { floor: 'l1', at: [ON.west, 0.14, -4.8], turn: 90, w: 8, h: 7.2, draw: clouds },
    { floor: 'l1', at: [ON.east, 0.14, 4.5], turn: -90, w: 8.6, h: 7.2, draw: moonland },
    { floor: 'l1', at: [ON.east, 1.4, -4.5], turn: -90, w: 8.6, h: 2.1, px: 190, draw: line('From a beach to the Moon', [['1903', 'Twelve seconds in the air'], ['1957', 'First satellite'], ['1961', 'First person in space'], ['1969', 'People on the Moon'], ['2012', 'Between the stars'], ['2019', 'Raavana 1']], '#20355c', '#ffffff', '#d9b765') },
    { floor: 'l1', at: [0, 0.14, ON.back], turn: 0, w: 13.4, h: 7.2, draw: stars, px: 110 },
    { floor: 'g', at: [0, 0.14, ON.back], turn: 0, w: 13.4, h: 5.2, draw: circuit('#263b3a', '#33524f', '#c9a24a'), px: 110 },
    { floor: 'g', at: [-19.2, 0.14, ON.back], turn: 0, w: 9, h: 5.2, draw: waves },
    { floor: 'l3', at: [ON.west, 1.35, -11.6], turn: 90, w: 8, h: 2.3, px: 150, draw: line('An island’s story', [['48,000 years ago', 'Hunters in the rainforest'], ['3rd century', 'Jetavanaramaya'], ['5th century', 'Sigiriya'], ['1925', 'Radio'], ['1948', 'Independence'], ['2019', 'Raavana 1']], '#7c2f26', '#f6e2c4', '#d9a648') },
    { floor: 'l3', at: [ON.west, 0.14, 0], turn: 90, w: 13.6, h: 4.3, draw: shore, px: 120 },
    { floor: 'l3', at: [0, 0.3, ON.back], turn: 0, w: 12, h: 3.7, draw: creeper, px: 130 },
    { floor: 'l3', at: [ON.east, 0.14, -10.7], turn: -90, w: 9.6, h: 4.3, draw: tea },
    { floor: 'l3', at: [ON.west, 0.14, 11.6], turn: 90, w: 8.4, h: 4.3, draw: city },
  ];
};

/** One group for each floor, so that floors far away can be left out. */
export function murals(rest: () => Promise<void>) {
  const groups = new Map<FloorId, THREE.Group>();
  return (async () => {
    for (const { floor, at: [x, y, z], turn, w, h, draw, px = 100, flip } of all()) {
      const canvas = document.createElement('canvas');
      [canvas.width, canvas.height] = [Math.min(2048, Math.round(w * px)), Math.round((Math.min(2048, w * px) * h) / w)];
      const c = canvas.getContext('2d')!;
      let seed = 7 + Math.abs(Math.round(x * 13 + z * 7));
      const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      if (flip) c.transform(-1, 0, 0, 1, canvas.width, 0);
      draw(c, canvas.width, canvas.height, dice);
      if (h > 3.2) grain(c, canvas.width, canvas.height, dice);
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.95 }));
      mesh.position.set(x, floorOf(floor).y + y + h / 2, z);
      mesh.rotation.y = THREE.MathUtils.degToRad(turn);
      if (!groups.has(floor)) groups.set(floor, new THREE.Group());
      groups.get(floor)!.add(mesh);
      await rest();
    }
    return groups;
  })();
}
