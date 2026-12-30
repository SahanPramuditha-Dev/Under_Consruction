import * as THREE from 'three';
import { LIGHT, letGo, Massing } from '../massing';
import { finished, type Finish } from '../surfaces';

/*
 * The control room behind the door of the Signal tower: a dark corridor with red strips, then a wall of screens.
 * It is red while there is an alarm, and calm and blue once the dish has found the satellite again.
 */

const WALL = '#2b313d';
const PANEL = '#3a4250';
const DARK = '#12151c';
const STEEL = '#76808f';
const DESK = '#232833';
const SEAT = '#1b1e27';
const KEY = '#aab2c0';
const GOLD = '#c8a45c';
const finish: Finish = { bevel: 0.018, plain: 0.1, colours: { [WALL]: 'paint', [PANEL]: 'metal', [DARK]: 'paint', [STEEL]: 'metal', [DESK]: 'metal', [SEAT]: 'fabric', [KEY]: 'gloss', [GOLD]: 'metal' } };

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const glide = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / (b - a), 0, 1);
  return u ** 3 * (u * (u * 6 - 15) + 10);
};

/** The large screen: its middle and its size. */
export const SCREEN = { y: 2.42, z: -4.55, w: 5.6, h: 3.02 };
const RED = new THREE.Color(0xff2a1a);
const BLUE = new THREE.Color(0x3aa8ff);

type Picture = (c: CanvasRenderingContext2D, w: number, h: number, s: number, calm: number) => void;

function shape(m: Massing) {
  const [w, back, front, h] = [5.6, -4.85, 4.4, 4.3];
  // Floor, ceiling and walls, all looking in
  m.box(w * 2, 0.1, front - back, 0, -0.1, (front + back) / 2, DARK).box(w * 2, 0.1, front - back, 0, h, (front + back) / 2, WALL);
  m.box(w * 2, h, 0.16, 0, 0, back - 0.08, WALL);
  for (const s of [-1, 1]) {
    m.box(0.16, h, front - back, s * (w + 0.08), 0, (front + back) / 2, WALL).box(w - 1.05, h, 0.16, s * (w + 1.05) / 2, 0, front, WALL);
    // Panels, a rail and a cable tray along the walls
    for (let i = 0; i < 4; i++) m.box(0.08, 2.5, 1.7, s * (w - 0.03), 0.5, -3.2 + i * 2, PANEL).box(0.1, 0.05, 1.5, s * (w - 0.05), 2.7, -3.2 + i * 2, STEEL);
    m.box(0.35, 0.14, front - back, s * (w - 0.35), 3.7, (front + back) / 2, STEEL);
    for (let i = 0; i < 3; i++) m.rod([s * (w - 0.26 - i * 0.09), 3.88, back], [s * (w - 0.26 - i * 0.09), 3.88, front], 0.03, DARK, 0.03, 6);
    // Racks full of machines
    for (let i = 0; i < 2; i++) m.box(0.85, 2.3, 1, s * (w - 0.6), 0, 1.1 + i * 1.25, DARK).box(0.04, 2.1, 0.86, s * (w - 1.04), 0.1, 1.1 + i * 1.25, PANEL);
    // The corridor
    m.box(0.16, 2.7, 6, s * 1.1, 0, front + 3, WALL);
    for (let i = 0; i < 5; i++) m.box(0.12, 2.6, 0.18, s * 1.0, 0, front + 0.5 + i * 1.15, PANEL);
  }
  m.box(2.4, h - 2.7, 0.16, 0, 2.7, front, WALL).box(2.2, 0.1, 6, 0, -0.1, front + 3, DARK).box(2.2, 0.12, 6, 0, 2.7, front + 3, WALL);
  // Beams under the ceiling
  for (let i = 0; i < 4; i++) m.box(w * 2, 0.26, 0.3, 0, h - 0.26, -3.4 + i * 2.2, PANEL);
  // The frame round the large screen, and the arms of the small ones
  const { y, z, w: sw, h: sh } = SCREEN;
  m.box(sw + 0.34, 0.16, 0.24, 0, y + sh / 2, z - 0.06, DARK).box(sw + 0.34, 0.16, 0.24, 0, y - sh / 2 - 0.16, z - 0.06, DARK);
  for (const s of [-1, 1]) m.box(0.16, sh + 0.3, 0.24, s * (sw / 2 + 0.08), y - sh / 2 - 0.15, z - 0.06, DARK);
  // A long bent desk with three places
  for (const [x, turn] of [[-2.55, 27], [0, 0], [2.55, -27]] as const) m.at(x, 0, x ? -1.35 : -1.95, turn, (p) => {
    p.box(2.4, 0.08, 0.95, 0, 0.78, 0, DESK).box(2.2, 0.74, 0.12, 0, 0, -0.3, PANEL).box(2.4, 0.34, 0.1, 0, 0.84, -0.42, DARK);
    for (const k of [-1.05, 1.05]) p.box(0.08, 0.78, 0.8, k, 0, 0, STEEL);
    p.box(0.95, 0.03, 0.3, 0, 0.86, 0.14, DARK);
    if (!LIGHT) for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) p.box(0.05, 0.016, 0.05, -0.42 + i * 0.065, 0.89, 0.04 + r * 0.066, KEY);
    p.cylinder(0.05, 0.045, 0.1, 0.85, 0.86, 0.15, GOLD, 14).cylinder(0.045, 0.045, 0.02, -0.75, 0.86, 0.2, KEY, 14);
  });
  // Chairs, a little turned, as if someone just left
  for (const [x, z2, turn] of [[-2.35, -0.35, 150], [2.45, -0.3, 215]] as const) m.at(x, 0, z2, turn, (p) => {
    p.box(0.52, 0.1, 0.5, 0, 0.5, 0, SEAT).box(0.5, 0.62, 0.09, 0, 0.68, 0.26, SEAT).cylinder(0.035, 0.035, 0.44, 0, 0.07, 0, STEEL, 10);
    for (let i = 0; i < 5; i++) p.at(0, 0.05, 0, i * 72, (q) => q.box(0.05, 0.05, 0.3, 0, 0, 0.15, STEEL));
  });
}

/* ---------- what the small screens show ---------- */

const line = (calm: number, a = 1) => `rgb(${Math.round(lerp(255, 96, calm))} ${Math.round(lerp(92, 200, calm))} ${Math.round(lerp(70, 255, calm))} / ${a})`;
const wave: Picture = (c, w, h, s, calm) => {
  c.strokeStyle = line(calm);
  c.lineWidth = 3;
  for (let k = 0; k < 3; k++) {
    c.beginPath();
    for (let x = 0; x <= w; x += 5) {
      const y = h * (0.25 + k * 0.25) + Math.sin(x * 0.05 + s * (3 + k)) * 11 * Math.sin(x * 0.012 + s + k * 2) + (1 - calm) * Math.sin(x * 1.7 + s * 30) * 5;
      x ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.stroke();
  }
};
const radar: Picture = (c, w, h, s, calm) => {
  c.strokeStyle = line(calm, 0.6);
  c.lineWidth = 2;
  for (const r of [0.15, 0.3, 0.44]) c.beginPath(), c.arc(w / 2, h / 2, r * h, 0, 7), c.stroke();
  const a = s * 1.5;
  for (let i = 0; i < 24; i++) {
    c.fillStyle = line(calm, 0.028 * (24 - i) * 0.5);
    c.beginPath();
    c.moveTo(w / 2, h / 2);
    c.arc(w / 2, h / 2, h * 0.44, a - i * 0.05 - 0.05, a - i * 0.05);
    c.fill();
  }
  c.fillStyle = line(calm);
  for (const [x, y] of [[0.4, 0.3], [0.62, 0.6], [0.35, 0.68]] as const) c.fillRect(w * x, h * y, 7, 7);
};
const rows: Picture = (c, w, h, s, calm) => {
  const first = Math.floor(s * 5);
  for (let i = 0; i < 11; i++) {
    let seed = (first + i) * 7919;
    c.fillStyle = line(calm, 0.45 + (i / 11) * 0.5);
    let x = 14;
    while (x < w - 30) {
      seed = (seed * 16807 + 11) % 2147483647;
      const long = 14 + (seed % 46);
      c.fillRect(x, 14 + i * ((h - 20) / 11), Math.min(long, w - 14 - x), 6);
      x += long + 9 + (seed % 23 > 15 ? 60 : 0);
    }
  }
};
const bars: Picture = (c, w, h, s, calm) => {
  for (let i = 0; i < 16; i++) {
    const v = 0.2 + 0.75 * Math.abs(Math.sin(i * 1.3 + s * (0.9 + (i % 4) * 0.3)));
    c.fillStyle = line(calm, 0.8);
    c.fillRect(14 + (i * (w - 28)) / 16, h - 14 - v * (h - 28), (w - 28) / 16 - 5, v * (h - 28));
  }
};
const orbit: Picture = (c, w, h, s, calm) => {
  c.strokeStyle = line(calm, 0.8);
  c.lineWidth = 2;
  c.beginPath();
  c.arc(w / 2, h / 2, h * 0.22, 0, 7);
  c.stroke();
  for (const k of [-0.6, 0, 0.6]) c.beginPath(), c.ellipse(w / 2, h / 2, h * 0.22 * Math.abs(Math.cos(s * 0.5 + k)), h * 0.22, 0, 0, 7), c.stroke();
  c.beginPath();
  c.ellipse(w / 2, h / 2, w * 0.4, h * 0.2, -0.35, 0, 7);
  c.stroke();
  const a = s * 0.9;
  const [x, y] = [Math.cos(a) * w * 0.4, Math.sin(a) * h * 0.2];
  c.fillStyle = calm > 0.5 || s % 1 < 0.5 ? '#fff' : line(calm);
  c.beginPath();
  c.arc(w / 2 + x * Math.cos(0.35) + y * Math.sin(0.35), h / 2 - x * Math.sin(0.35) + y * Math.cos(0.35), 6, 0, 7);
  c.fill();
};

/** What the large screen shows. */
export type Showing = { kind: 'dark' } | { kind: 'words'; head: string; text: string } | { kind: 'map' } | { kind: 'sky' };

export class Room {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(58, 1, 0.05, 40);
  private main = Object.assign(document.createElement('canvas'), { width: 1120, height: 604 });
  private mainMap = new THREE.CanvasTexture(this.main);
  private small: { canvas: HTMLCanvasElement; map: THREE.CanvasTexture; draw: Picture; next: number }[] = [];
  private beacons: { light: THREE.SpotLight; arm: THREE.Object3D; cone: THREE.Mesh; dir: number }[] = [];
  private strips = new THREE.MeshBasicMaterial({ color: 0xff2a1a });
  private fill = new THREE.HemisphereLight(0x8a80a8, 0x3a2430, 0.35);
  private glow = new THREE.PointLight(0xff3a2a, 14, 12, 1.6);
  private lamp = new THREE.PointLight(0xffd9a8, 0, 7, 1.6);
  private showing: Showing = { kind: 'dark' };
  private written = 0;
  private wrote = 0;
  private s = 0;
  private raf = 0;
  private last = 0;
  private stop = new AbortController();
  private pointer = { x: 0, y: 0, toX: 0, toY: 0 };
  private calm = 0;
  private calmTo = 0;
  private move: { from: THREE.Vector3; to: () => THREE.Vector3; at: number; long: number; done?: () => void } | null = null;
  private place: () => THREE.Vector3 = () => this.stand;
  private flash = 0;
  /** Told for every new letter on the large screen. */
  onLetter: (() => void) | null = null;

  constructor(private canvas: HTMLCanvasElement, private still: boolean) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.4 : 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.scene.background = new THREE.Color(0x030305);
    const m = new Massing(finish);
    shape(m);
    const paint = finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 }));
    this.scene.add(m.build(paint, paint));

    const screen = (w: number, h: number, map: THREE.Texture, at: THREE.Vector3, turn: number, tip = 0) => {
      map.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
      mesh.position.copy(at);
      mesh.rotation.set(tip, turn, 0, 'YXZ');
      this.scene.add(mesh);
      return mesh;
    };
    screen(SCREEN.w, SCREEN.h, this.mainMap, new THREE.Vector3(0, SCREEN.y, SCREEN.z), 0);
    const pictures = [wave, radar, rows, bars, orbit, rows];
    const little = (draw: Picture, w: number, h: number, at: THREE.Vector3, turn: number, tip = 0) => {
      const canvas = Object.assign(document.createElement('canvas'), { width: 320, height: Math.round((320 * h) / w) });
      const map = new THREE.CanvasTexture(canvas);
      screen(w, h, map, at, turn, tip);
      this.small.push({ canvas, map, draw, next: this.small.length * 0.02 });
    };
    // Three on each side of the large one, and one at every place of the desk
    [-1, 1].forEach((side, k) => [0, 1, 2].forEach((i) => little(pictures[(i + k * 3) % 6]!, 1.5, 0.94, new THREE.Vector3(side * 4.32, 1.35 + i * 1.02, -3.95), -side * 0.62)));
    for (const [x, z, turn] of [[-2.55, -1.35, 0.47], [2.55, -1.35, -0.47]] as const) little(k(x), 0.8, 0.46, new THREE.Vector3(x + Math.sin(turn) * -0.26, 1.16, z - 0.26), turn, -0.22);
    function k(x: number) {
      return x < 0 ? orbit : wave;
    }

    for (const side of [-1, 1]) {
      const arm = new THREE.Object3D();
      arm.position.set(side * 3.6, 3.98, -0.6);
      const light = new THREE.SpotLight(0xff2413, 0, 12, 0.62, 0.7, 1.1);
      light.target.position.set(0, -0.42, 1);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 28, 1, true).translate(0, -1.8, 0).rotateX(-Math.PI / 2 + 0.4), new THREE.MeshBasicMaterial({ color: 0xff2a18, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.2, 18), this.strips);
      arm.add(light, light.target, cone, bulb);
      this.scene.add(arm);
      this.beacons.push({ light, arm, cone, dir: side });
    }
    // Strips of light: along the corridor, where the outside shows them too, and round the room
    const bar = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.strips);
      b.position.set(x, y, z);
      this.scene.add(b);
    };
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) bar(0.04, 1.6, 0.05, s * 0.92, 1.35, 4.9 + i * 1.15);
    for (const s of [-1, 1]) bar(0.03, 0.03, 9, s * 5.5, 3.45, -0.2), bar(0.03, 0.03, 9, s * 5.5, 0.12, -0.2);
    this.glow.position.set(0, 2.4, -3.2);
    this.lamp.position.set(0, 3.4, 0.4);
    this.scene.add(this.fill, this.glow, this.lamp);

    const { signal } = this.stop;
    addEventListener('resize', () => this.size(), { signal });
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      this.pointer.toX = (e.clientX / innerWidth - 0.5) * 0.24;
      this.pointer.toY = (e.clientY / innerHeight - 0.5) * 0.12;
    }, { signal });
    this.size();
    this.camera.position.set(0, 1.6, 9.4);
    this.paintMain();
  }

  private size() {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement!;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = this.camera.aspect < 0.8 ? 68 : 56;
    this.camera.updateProjectionMatrix();
  }
  /** How far from the large screen the camera stands so that it takes up `share` of the picture. */
  private away(share: number) {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    return Math.max(SCREEN.w / (2 * tan * this.camera.aspect), SCREEN.h / (2 * tan)) / share;
  }
  /** Standing behind the desk. */
  get stand() {
    return new THREE.Vector3(0, 1.85, Math.min(3.9, SCREEN.z + this.away(this.camera.aspect < 0.8 ? 0.98 : 0.62)));
  }
  /** Close to the large screen, which then fills the whole picture. */
  get close() {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    return new THREE.Vector3(0, SCREEN.y, SCREEN.z + Math.min(SCREEN.w / (2 * tan * this.camera.aspect), SCREEN.h / (2 * tan)) * 0.98);
  }

  start() {
    cancelAnimationFrame(this.raf);
    this.last = 0;
    this.raf = requestAnimationFrame(this.frame);
  }
  rest() {
    cancelAnimationFrame(this.raf);
  }
  warm() {
    this.draw(0);
  }

  /** Moves the camera to a place, smoothly. */
  go(to: () => THREE.Vector3, seconds: number) {
    this.move?.done?.();
    const long = this.still ? 0.01 : seconds;
    return new Promise<void>((done) => (this.move = { from: this.camera.position.clone(), to, at: this.s, long, done }));
  }
  /** Through the large screen and out of the room. */
  through = () => new THREE.Vector3(0, SCREEN.y, SCREEN.z + 0.35);

  show(what: Showing) {
    this.showing = what;
    this.written = 0;
    this.wrote = this.s;
    this.paintMain();
  }
  /** Seconds the typing takes. */
  static typing = (text: string) => text.length * 0.052 + 0.4;
  peace(on: boolean) {
    this.calmTo = on ? 1 : 0;
    if (on) this.flash = 1;
  }

  private paintMain() {
    const c = this.main.getContext('2d')!;
    const { width: w, height: h } = this.main;
    const { calm, showing } = this;
    c.fillStyle = `rgb(${Math.round(lerp(22, 4, calm))} ${Math.round(lerp(5, 14, calm))} ${Math.round(lerp(7, 24, calm))})`;
    c.fillRect(0, 0, w, h);
    // A faint grid behind everything
    c.strokeStyle = line(calm, 0.1);
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0; x <= w; x += 40) c.moveTo(x + 0.5, 0), c.lineTo(x + 0.5, h);
    for (let y = 2; y <= h; y += 40) c.moveTo(0, y + 0.5), c.lineTo(w, y + 0.5);
    c.stroke();
    if (showing.kind === 'words') {
      c.fillStyle = line(calm);
      c.font = "600 30px 'Hanken Grotesk Variable', sans-serif";
      c.textAlign = 'left';
      c.textBaseline = 'alphabetic';
      if (this.s % 1.1 < 0.75) c.fillRect(70, 80, 18, 18);
      c.fillText(showing.head, 104, 100);
      c.fillStyle = '#fff';
      c.font = "500 66px 'Hanken Grotesk Variable', sans-serif";
      const text = showing.text.slice(0, this.written);
      let y = 235;
      let row = '';
      // The lines are broken by the whole text, so no word jumps while it is typed
      const lines: string[] = [];
      for (const word of showing.text.split(' ')) {
        if (row && c.measureText(`${row} ${word}`).width > w - 150) {
          lines.push(row);
          row = word;
        } else row = row ? `${row} ${word}` : word;
      }
      lines.push(row);
      let left = text.length;
      for (const l of lines) {
        if (left <= 0 && l !== lines[0]) break;
        const part = l.slice(0, Math.max(0, left));
        c.fillText(part, 70, y);
        if (left <= l.length && this.s % 0.8 < 0.5) c.fillRect(74 + c.measureText(part).width, y - 52, 26, 60);
        left -= l.length + 1;
        y += 86;
      }
    } else if (showing.kind === 'sky') {
      // The way up, seen through the dish: night sky with a beam in the middle
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#02040a');
      g.addColorStop(1, '#12294a');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        c.fillStyle = `rgb(220 232 255 / ${0.25 + ((i * 37) % 10) / 14})`;
        c.fillRect((i * 397) % w, (i * 211) % (h * 0.9), 2, 2);
      }
      const b = c.createLinearGradient(w / 2 - 60, 0, w / 2 + 60, 0);
      b.addColorStop(0, 'rgb(60 170 255 / 0)');
      b.addColorStop(0.5, 'rgb(170 225 255 / 0.95)');
      b.addColorStop(1, 'rgb(60 170 255 / 0)');
      c.fillStyle = b;
      c.beginPath();
      c.moveTo(w / 2 - 70, h);
      c.lineTo(w / 2 - 3, h * 0.12);
      c.lineTo(w / 2 + 3, h * 0.12);
      c.lineTo(w / 2 + 70, h);
      c.fill();
    }
    this.mainMap.needsUpdate = true;
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    if (document.hidden) return void (this.last = 0);
    const step = Math.min(0.05, this.last ? (now - this.last) / 1000 : 1 / 60);
    this.last = now;
    this.draw(step);
  };

  private draw(step: number) {
    const s = (this.s += step);
    this.calm += (this.calmTo - this.calm) * (1 - Math.exp(-step * 2.2));
    this.flash *= Math.exp(-step * 2.6);
    const { calm } = this;
    const p = this.pointer;
    p.x += (p.toX - p.x) * (1 - Math.exp(-step * 3));
    p.y += (p.toY - p.y) * (1 - Math.exp(-step * 3));

    const cam = this.camera;
    if (this.move) {
      const { from, to, at, long, done } = this.move;
      const k = glide(s, at, at + long);
      cam.position.lerpVectors(from, to(), k);
      if (s >= at + long) {
        this.place = to;
        this.move = null;
        done?.();
      }
    } else cam.position.copy(this.place());
    // It breathes a little, and looks a little where the pointer is. Close to the screen it stands still.
    const free = smoothstep(cam.position.z, this.close.z, this.close.z + 1.2) * (this.still ? 0 : 1);
    cam.position.x += Math.sin(s * 0.5) * 0.03 * free + p.x * 1.4 * free;
    cam.position.y += Math.sin(s * 0.73) * 0.018 * free;
    cam.lookAt(p.x * 2 * free, lerp(SCREEN.y, 2.0 - p.y * 3, free), SCREEN.z - 2);

    const tone = RED.clone().lerp(BLUE, calm);
    const beat = 0.62 + 0.38 * Math.sin(s * 4.7);
    this.strips.color.copy(tone).multiplyScalar(lerp(0.4 + 0.6 * beat, 0.75, calm));
    this.glow.color.copy(tone).lerp(new THREE.Color(0xffffff), 0.2 + calm * 0.25);
    this.glow.intensity = lerp(20 + 12 * beat, 34, calm) + this.flash * 40;
    this.lamp.intensity = calm * 9;
    this.fill.intensity = lerp(2.4, 3, calm);
    this.beacons.forEach(({ light, arm, cone, dir }) => {
      arm.rotation.y = s * 2.6 * dir;
      light.intensity = 190 * (1 - calm);
      (cone.material as THREE.MeshBasicMaterial).opacity = 0.09 * (1 - calm);
    });
    // The small screens take turns
    this.small.forEach((x, i) => {
      if (s < x.next) return;
      x.next = s + 0.1 + i * 0.004;
      const c = x.canvas.getContext('2d')!;
      const { width: w, height: h } = x.canvas;
      c.fillStyle = `rgb(${Math.round(lerp(20, 4, calm))} ${Math.round(lerp(6, 16, calm))} ${Math.round(lerp(8, 26, calm))})`;
      c.fillRect(0, 0, w, h);
      x.draw(c, w, h, s, calm);
      x.map.needsUpdate = true;
    });
    if (this.showing.kind === 'words') {
      const now = clamp(Math.floor((s - this.wrote - 0.3) / 0.052), 0, this.showing.text.length);
      if (now !== this.written) {
        if (now > this.written && this.showing.text[now - 1] !== ' ') this.onLetter?.();
        this.written = now;
        this.paintMain();
      } else if (Math.floor(s * 5) !== Math.floor((s - step) * 5)) this.paintMain();
    } else if (Math.abs(this.calmTo - calm) > 0.01) this.paintMain();
    this.renderer.render(this.scene, cam);
  }

  clear() {
    this.rest();
    this.stop.abort();
    this.move?.done?.();
    letGo(this.scene);
    this.scene.traverse((o) => {
      const { geometry, material } = o as THREE.Mesh;
      geometry?.dispose();
      for (const m of [material ?? []].flat()) {
        (m as THREE.MeshBasicMaterial).map?.dispose();
        m.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
