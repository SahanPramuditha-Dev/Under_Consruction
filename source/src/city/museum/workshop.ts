import * as THREE from 'three';
import type { Massing } from '../massing';
import { BLACK, board, FONT, type Kit, OAK, TEAK } from './kit';
import { SECRET } from './machines';

/** The room behind the bookcase in Basement 1, where the Museum itself was made. Everything is placed from the middle of its doorway. */
export const BACK = -16;

export function workshopRoom(m: Massing, glow: Massing) {
  const [w, h, d] = [6.4, 3.2, 5.6];
  m.of('wood').box(w, 0.06, d, 0, -0.06, -d / 2 - 0.3, '#7b5636').of('plaster');
  m.box(w, h, 0.1, 0, 0, -d - 0.35, '#c9b793').box(0.1, h, d, -w / 2, 0, -d / 2 - 0.3, '#bfae8b').box(0.1, h, d, w / 2, 0, -d / 2 - 0.3, '#bfae8b').box(w, 0.1, d, 0, h, -d / 2 - 0.3, '#8b7a5e').of();
  // The bench, its tools and a lamp
  m.of('wood').box(3.4, 0.08, 0.9, 0.9, 0.84, -4.9, OAK);
  for (const x of [-0.7, 2.5]) for (const z of [-5.25, -4.55]) m.box(0.09, 0.84, 0.09, x, 0, z, TEAK);
  m.box(3.2, 0.05, 0.7, 0.9, 0.24, -4.9, TEAK).of();
  for (let i = 0; i < 9; i++) m.box(0.3 + (i % 3) * 0.08, 0.13 + (i % 2) * 0.05, 0.4, -0.45 + i * 0.34, 0.29, -4.9, ['#7c4636', '#48606a', '#8a7440', '#5a5148'][i % 4]!);
  m.of('metal').rod([2.3, 0.92, -5.1], [2.2, 1.5, -5.1], 0.014, BLACK).rod([2.2, 1.5, -5.1], [1.8, 1.72, -4.9], 0.014, BLACK).turned([[0.03, 0.14], [0.13, 0]], 1.76, 1.6, -4.88, '#2f5b48').of();
  glow.cylinder(0.1, 0.1, 0.01, 1.76, 1.6, -4.88, '#ffe2a8', 18);
  for (let i = 0; i < 5; i++) m.of('metal').rod([-0.4 + i * 0.09, 0.93, -4.62], [-0.36 + i * 0.09, 0.93, -4.62 - 0.22 - (i % 3) * 0.05], 0.009, '#9ba1a6').of('wood').rod([-0.4 + i * 0.09, 0.93, -4.62], [-0.42 + i * 0.09, 0.93, -4.5], 0.014, ['#a8473a', '#d3a648', '#2f5f7a'][i % 3]!).of();
  // Bones that still wait for their place
  for (let i = 0; i < 7; i++) { const x = -2.6 + (i % 4) * 0.42; const z = -3.4 - Math.floor(i / 4) * 0.5; m.rod([x, 0.62, z], [x + 0.25, 0.62, z + 0.1], 0.03, '#b59a72').ball(0.05, x, 0.62, z, '#b59a72').ball(0.05, x + 0.25, 0.62, z + 0.1, '#b59a72'); }
  m.of('wood').box(1.9, 0.05, 1.2, -2.1, 0.52, -3.6, OAK).box(1.7, 0.5, 1, -2.1, 0, -3.6, TEAK).of();
  // The easel for the certificate
  m.of('wood').rod([1.45, 0, -3.4], [1.85, 1.95, -3.85], 0.022, OAK).rod([2.45, 0, -3.4], [2.05, 1.95, -3.85], 0.022, OAK).rod([1.95, 0, -4.3], [1.95, 1.9, -3.9], 0.022, OAK).box(1.0, 0.05, 0.1, 1.95, 0.94, -3.54, OAK).of();
  glow.box(2.6, 0.02, 0.06, 0, h - 0.03, -2.4, '#ffe9c4').box(2.6, 0.02, 0.06, 0, h - 0.03, -4.4, '#ffe9c4');
}

/** The bookcase that hides it. It turns on its left edge. */
export function bookcase(m: Massing) {
  const { w, h } = SECRET;
  m.of('wood').box(w, h, 0.04, w / 2, 0, 0.02, TEAK).box(0.06, h, 0.36, 0.03, 0, 0.2, TEAK).box(0.06, h, 0.36, w - 0.03, 0, 0.2, TEAK).box(w, 0.07, 0.38, w / 2, h - 0.07, 0.2, TEAK).box(w, 0.1, 0.36, w / 2, 0, 0.2, TEAK);
  for (let r = 1; r < 5; r++) m.box(w - 0.1, 0.035, 0.33, w / 2, r * 0.49, 0.2, TEAK);
  m.of();
  const shades = ['#7c3b32', '#2f5b48', '#34506b', '#b08a45', '#5b4a63', '#8a8172', '#a3563b', '#41433f'];
  for (let r = 0; r < 5; r++) {
    let x = 0.09;
    const base = r ? r * 0.49 + 0.035 : 0.1;
    for (let i = 0; x < w - 0.17; i++) {
      const thick = 0.04 + m.random() * 0.035;
      if (m.random() < 0.08) { x += 0.12; continue; }
      const tall = 0.27 + m.random() * 0.12;
      m.box(thick - 0.004, tall, 0.22, x + thick / 2, base, 0.2, shades[Math.floor(m.random() * 8)]!).box(thick - 0.002, 0.012, 0.222, x + thick / 2, base + tall * 0.78, 0.201, '#d9b765');
      x += thick;
    }
  }
}

/** The card for someone who has seen every floor. The same picture hangs on the easel and is saved. */
export function certificate(c: CanvasRenderingContext2D, name: string) {
  const [w, h] = [1400, 1000];
  c.fillStyle = '#f7efdc';
  c.fillRect(0, 0, w, h);
  c.strokeStyle = '#b48a48';
  c.lineWidth = 10;
  c.strokeRect(44, 44, w - 88, h - 88);
  c.lineWidth = 2;
  c.strokeRect(64, 64, w - 128, h - 128);
  c.textAlign = 'center';
  c.fillStyle = '#2b241b';
  c.font = `600 40px ${FONT}`;
  c.fillText('The Museum, sahanpramuditha.com', w / 2, 170);
  c.font = "700 104px Georgia, 'Times New Roman', serif";
  c.fillText('Friend of the Museum', w / 2, 320);
  c.font = `400 36px ${FONT}`;
  c.fillStyle = '#6b5f4c';
  c.fillText('This is to say that', w / 2, 420);
  c.fillStyle = '#7c2f26';
  let size = 96;
  c.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
  size = Math.min(size, (size * 1060) / Math.max(1, c.measureText(name || 'Your name').width));
  c.font = `italic ${size}px Georgia, 'Times New Roman', serif`;
  c.fillText(name || 'Your name', w / 2, 545);
  c.fillRect(300, 580, 800, 2);
  c.fillStyle = '#6b5f4c';
  c.font = `400 36px ${FONT}`;
  c.fillText('has walked every floor and found the hidden workshop.', w / 2, 660);
  c.fillText(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), w / 2, 790);
  // An ammonite as the seal
  c.strokeStyle = '#b48a48';
  c.lineWidth = 7;
  c.beginPath();
  for (let i = 0; i < 260; i++) { const a = i * 0.075; const r = 4 * Math.exp(a * 0.135); c.lineTo(1190 + Math.cos(a) * r, 800 + Math.sin(a) * r); }
  c.stroke();
  c.textAlign = 'left';
}

export function workshop(kit: Kit, skull: THREE.Object3D) {
  const { m, glow, part, sheet, group } = kit;
  workshopRoom(m, glow);
  skull.scale.setScalar(0.52);
  skull.position.set(0.35, 1.14, -4.85);
  skull.rotation.set(0, -0.5, 0);
  group.add(skull);
  // Drawings of the building and of the T. rex, pinned to the wall
  const plans = board(1100, 640, (c) => {
    c.fillStyle = '#29486b';
    c.fillRect(0, 0, 1100, 640);
    c.strokeStyle = 'rgba(214,232,247,.16)';
    c.lineWidth = 1;
    for (let i = 0; i < 44; i++) { c.beginPath(); c.moveTo(i * 25, 0); c.lineTo(i * 25, 640); c.moveTo(0, i * 25); c.lineTo(1100, i * 25); c.stroke(); }
    c.strokeStyle = '#dcebf7';
    c.fillStyle = '#dcebf7';
    c.lineWidth = 3;
    const y = [90, 150, 210, 290, 350, 400, 490];
    const names = ['Sahan’s gallery', 'Great art', 'Flight and space', 'Lobby', 'First machines', 'Deep time'];
    c.strokeRect(90, 90, 480, 400);
    c.font = `500 19px ${FONT}`;
    names.forEach((n, i) => { c.beginPath(); c.moveTo(90, y[i + 1]!); c.lineTo(250, y[i + 1]!); c.moveTo(410, y[i + 1]!); c.lineTo(570, y[i + 1]!); c.stroke(); c.fillText(n, 590, (y[i]! + y[i + 1]!) / 2 + 6); });
    c.beginPath(); c.moveTo(255, 90); c.lineTo(330, 50); c.lineTo(405, 90); c.stroke();
    c.beginPath(); c.moveTo(285, 478); c.quadraticCurveTo(300, 446, 330, 448); c.quadraticCurveTo(352, 452, 372, 428); c.lineTo(392, 424); c.lineTo(394, 436); c.lineTo(374, 440); c.stroke();
    c.beginPath(); c.moveTo(290, 236); c.lineTo(372, 236); c.moveTo(290, 254); c.lineTo(372, 254); c.moveTo(300, 236); c.lineTo(300, 254); c.moveTo(362, 236); c.lineTo(362, 254); c.stroke();
    c.font = `600 28px ${FONT}`;
    c.fillText('The Museum, cut open', 90, 560);
    c.font = `400 19px ${FONT}`;
    c.fillText('48 m wide, 25 m up, 14 m down', 90, 592);
    // A leg with its joints
    c.beginPath(); c.moveTo(900, 130); c.lineTo(850, 270); c.lineTo(930, 390); c.lineTo(890, 500); c.lineTo(980, 520); c.stroke();
    for (const [a, b] of [[900, 130], [850, 270], [930, 390], [890, 500]] as const) { c.beginPath(); c.arc(a, b, 13, 0, 7); c.stroke(); }
    c.fillText('4 m at the hip', 910, 128);
  });
  sheet(2.6, 1.51, plans.map, [1.1, 2.1, -5.88]);
  let name = '';
  const paper = board(700, 500, (c) => { c.save(); c.scale(0.5, 0.5); certificate(c, name); c.restore(); });
  const card = part([1.95, 1.33, -3.52], () => {});
  const sheetOf = sheet(0.94, 0.67, paper.map, [0, 0, 0]);
  card.add(sheetOf);
  card.rotation.x = -0.2;
  return {
    sign(words: string) { if (words !== name) { name = words; paper.draw(0); } },
  };
}
