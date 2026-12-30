import * as THREE from 'three';
import type { Massing } from './massing';
import type { Finish } from './surfaces';

/* The clock tower in the middle of the city: cream stone, a balcony under the clock, and a bell in the open top. */

const CREAM = '#ecd9b4';
const STONE = '#cdb48a';
const DEEP = '#b2946a';
const TILE = '#a8482f';
const DOOR = '#5f3a26';
const BRASS = '#d9a441';
const IRON = '#3a3f46';

export const towerFinish: Finish = {
  bevel: 0.05,
  plain: 0.12,
  colours: { [CREAM]: 'plaster', [STONE]: 'stone', [DEEP]: 'stone', [TILE]: 'tiles', [DOOR]: 'wood', [BRASS]: 'metal', [IRON]: 'metal' },
};

/** The middle of the clock, how far it is from the middle of the tower, and its size. */
export const CLOCK = { y: 13.75, out: 1.84, r: 1.34 };
const BELL = 18.25;

/** A window with a round top, on the side that faces +z. */
function arched(m: Massing, w: number, h: number, y: number, z: number) {
  const r = w / 2;
  m.box(w + 0.34, 0.16, 0.3, 0, y - 0.16, z, STONE);
  for (const x of [-r - 0.09, r + 0.09]) m.box(0.18, h, 0.2, x, y, z, STONE);
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * (i + 0.5)) / 7;
    m.at(Math.cos(a) * (r + 0.09), y + h + Math.sin(a) * (r + 0.09), 0, 0, (s) => s.box(0.24, 0.24, 0.2 + (i === 3 ? 0.08 : 0), 0, -0.12, z, STONE));
  }
  m.window(w, h, 0, y, z + 0.02).window(w * 0.72, r * 0.72, 0, y + h, z + 0.02);
  m.box(0.05, h + r * 0.6, 0.06, 0, y, z + 0.06, IRON).box(w, 0.05, 0.06, 0, y + h * 0.55, z + 0.06, IRON);
}

export function towerOutside(m: Massing) {
  // Steps
  for (const [w, y] of [[6, 0], [5.4, 0.22], [4.8, 0.44]] as const) m.box(w, 0.22, w, 0, y, 0, STONE);
  // The foot: courses of stone with a shadow between them
  m.box(3.7, 3, 3.7, 0, 0.66, 0, DEEP);
  for (let i = 0; i < 6; i++) m.box(3.96, 0.42, 3.96, 0, 0.7 + i * 0.49, 0, i % 2 ? CREAM : STONE);
  m.box(4.3, 0.24, 4.3, 0, 3.64, 0, STONE).box(4, 0.18, 4, 0, 3.88, 0, CREAM);
  // The door
  m.box(1.5, 2.05, 0.2, 0, 0.66, 2, DEEP).box(1.16, 1.8, 0.16, 0, 0.66, 2.1, DOOR).box(0.04, 1.8, 0.04, 0, 0.66, 2.19, IRON).ball(0.05, 0.14, 1.5, 2.22, BRASS).ball(0.05, -0.14, 1.5, 2.22, BRASS);
  m.box(1.8, 0.2, 0.42, 0, 2.7, 2.06, STONE);
  for (const x of [-1.25, 1.25]) m.rod([x, 2.15, 1.98], [x, 2.25, 2.3], 0.03, IRON).box(0.2, 0.3, 0.2, x, 1.92, 2.3, IRON).window(0.14, 0.2, x, 1.97, 2.41);
  // The shaft, with corner stones
  m.box(2.9, 7, 2.9, 0, 4, 0, CREAM);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    for (let i = 0; i < 14; i++) m.box(i % 2 ? 0.62 : 0.44, 0.44, i % 2 ? 0.44 : 0.62, sx * (i % 2 ? 1.2 : 1.29), 4.06 + i * 0.49, sz * (i % 2 ? 1.29 : 1.2), STONE);
  }
  m.box(3.2, 0.2, 3.2, 0, 7.3, 0, STONE);
  for (const turn of [0, 90, 180, 270]) {
    m.at(0, 0, 0, turn, (s) => {
      arched(s, 0.72, 1.45, 4.85, 1.46);
      arched(s, 0.72, 1.45, 8.2, 1.46);
      // Brackets carry the balcony
      for (const x of [-1.35, -0.45, 0.45, 1.35]) s.box(0.24, 0.34, 0.62, x, 10.66, 1.72, STONE).box(0.24, 0.3, 0.34, x, 10.38, 1.58, STONE);
      // The balustrade
      for (let x = -1.95; x <= 1.96; x += 0.3) s.turned([[0.05, 0], [0.09, 0.14], [0.05, 0.3], [0.05, 0.46]], x, 11.28, 2.12, CREAM, 8);
      s.box(4.4, 0.12, 0.24, 0, 11.74, 2.12, STONE);
      s.box(0.34, 0.76, 0.34, 2.12, 11.24, 2.12, STONE).ball(0.17, 2.12, 12.12, 2.12, STONE);
      // The corners of the clock room
      s.box(0.42, 3.9, 0.42, 1.62, 11.24, 1.62, STONE);
      // The open top: an arch on each side, with a low rail
      s.box(0.5, 2.5, 0.5, 1.3, 16, 1.3, CREAM).box(0.62, 0.16, 0.62, 1.3, 17.7, 1.3, STONE);
      const arch = Array.from({ length: 19 }, (_, i) => [Math.cos((i * Math.PI) / 18) * 1.04, 17.34 + Math.sin((i * Math.PI) / 18) * 0.92] as const);
      s.board([[1.1, 17.34], [1.1, 18.4], [-1.1, 18.4], [-1.1, 17.34], ...[...arch].reverse()], 0.4, 1.3, CREAM);
      s.box(0.3, 0.42, 0.52, 0, 18.05, 1.32, STONE);
      s.box(2.2, 0.1, 0.12, 0, 16.55, 1.3, IRON);
      for (let x = -0.9; x <= 0.91; x += 0.3) s.box(0.05, 0.55, 0.05, x, 16, 1.3, IRON);
      s.turned([[0.16, 0], [0.2, 0.2], [0.08, 0.4], [0.14, 0.56], [0, 0.95]], 1.75, 15.7, 1.75, STONE, 10);
    });
  }
  m.box(4.6, 0.26, 4.6, 0, 11, 0, STONE);
  // The clock room is hollow, with a hole in its front behind the dial. The corners hide where its walls meet
  for (const x of [-1.57, 1.57]) m.box(0.36, 3.9, 3.5, x, 11.24, 0, CREAM);
  m.box(2.78, 3.9, 0.36, 0, 11.24, -1.57, CREAM).box(2.78, 1.71, 0.1, 0, 11.24, 1.7, CREAM).box(2.78, 0.59, 0.1, 0, 14.55, 1.7, CREAM);
  for (const x of [-1.095, 1.095]) m.box(0.59, 1.6, 0.1, x, 12.95, 1.7, CREAM);
  m.box(3.9, 0.2, 3.9, 0, 15.1, 0, STONE).box(4.3, 0.24, 4.3, 0, 15.3, 0, CREAM).box(4, 0.18, 4, 0, 15.54, 0, STONE).box(3.2, 0.3, 3.2, 0, 15.72, 0, CREAM);
  m.box(3.3, 0.2, 3.3, 0, 18.4, 0, CREAM).box(3.7, 0.18, 3.7, 0, 18.6, 0, STONE);
  // The roof, steep and slightly bell-shaped
  m.at(0, 0, 0, 45, (r) => r.cylinder(2, 2.75, 0.55, 0, 18.78, 0, TILE, 4).cylinder(0.14, 2, 2.9, 0, 19.33, 0, TILE, 4));
  m.turned([[0.2, 0], [0.24, 0.12], [0.1, 0.3], [0.2, 0.5], [0.06, 0.72]], 0, 22.1, 0, BRASS, 12).rod([0, 22.7, 0], [0, 24, 0], 0.04, BRASS);
  // A weather vane
  m.rod([-0.55, 23.4, 0], [0.55, 23.4, 0], 0.03, BRASS).rod([0.5, 23.4, 0], [0.8, 23.4, 0], 0.13, BRASS, 0.01, 8).box(0.34, 0.3, 0.03, -0.6, 23.25, 0, BRASS).ball(0.1, 0, 24, 0, BRASS);
}

/** The bell hangs from its own point, so it can swing. */
export function towerBell() {
  const bell = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.35, roughness: 0.4, emissive: 0xffa53d, emissiveIntensity: 0, side: THREE.DoubleSide });
  const profile = ([[0, 0], [0.24, -0.02], [0.36, -0.14], [0.42, -0.5], [0.5, -0.82], [0.68, -1.04], [0.64, -1.06]] as const).map(([r, y]) => new THREE.Vector2(r, y));
  const shell = new THREE.Mesh(new THREE.LatheGeometry(profile, 28), brass);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), brass);
  tongue.position.y = -1.08;
  bell.add(shell, tongue);
  bell.position.y = BELL;
  return { bell, brass };
}

/** The ring around a dial. */
export const towerRing = () => new THREE.TorusGeometry(CLOCK.r + 0.07, 0.11, 10, 72);

/** The dial, drawn once for all four sides. It shines at night. */
export function towerDial() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d')!;
  const mid = size / 2;
  const glow = c.createRadialGradient(mid, mid, 60, mid, mid, mid);
  glow.addColorStop(0, '#fff6dd');
  glow.addColorStop(0.75, '#fbe6b8');
  glow.addColorStop(1, '#eccb8a');
  c.fillStyle = glow;
  c.fillRect(0, 0, size, size);
  c.strokeStyle = c.fillStyle = '#2b211a';
  const ring = (r: number, w: number) => {
    c.lineWidth = w;
    c.beginPath();
    c.arc(mid, mid, r, 0, Math.PI * 2);
    c.stroke();
  };
  ring(486, 12);
  ring(436, 5);
  ring(286, 5);
  for (let i = 0; i < 60; i++) {
    c.save();
    c.translate(mid, mid);
    c.rotate((i * Math.PI) / 30);
    c.fillRect(i % 5 ? -3 : -9, -482, i % 5 ? 6 : 18, 44);
    c.restore();
  }
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '700 116px Georgia, "Times New Roman", serif';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => {
    c.save();
    c.translate(mid, mid);
    c.rotate((i * Math.PI) / 6);
    c.translate(0, -360);
    c.scale(n.length > 3 ? 0.72 : 0.9, 1);
    c.fillText(n, 0, 4);
    c.restore();
  });
  // A small sun in the middle, under the hands
  c.fillStyle = '#c98f35';
  for (let i = 0; i < 16; i++) {
    c.save();
    c.translate(mid, mid);
    c.rotate((i * Math.PI) / 8);
    c.beginPath();
    c.moveTo(-16, -70);
    c.lineTo(0, i % 2 ? -150 : -200);
    c.lineTo(16, -70);
    c.fill();
    c.restore();
  }
  c.beginPath();
  c.arc(mid, mid, 82, 0, Math.PI * 2);
  c.fill();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.5 });
}

/** A clock hand pointing up from its middle, narrow at the end and with a round eye. */
export function towerHand(length: number, width: number) {
  const s = new THREE.Shape();
  s.moveTo(-width * 0.35, -length * 0.22);
  s.lineTo(-width * 0.3, length * 0.55);
  s.lineTo(-width, length * 0.72);
  s.lineTo(0, length);
  s.lineTo(width, length * 0.72);
  s.lineTo(width * 0.3, length * 0.55);
  s.lineTo(width * 0.35, -length * 0.22);
  return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false });
}
