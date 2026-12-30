import type { Voice } from './voice';

/*
 * Dodging space junk: pieces come out of the distance, and the ones that will hit are ringed in red a moment before.
 * The satellite is the cross in the middle of a ring that moves with the visitor's hand.
 */

interface Options {
  canvas: HTMLCanvasElement;
  say: HTMLElement;
  keys: Set<string>;
  still: boolean;
  voice(): Voice | null;
  /** The satellite leans the way it is pushed. */
  lean(x: number, y: number): void;
  done(): void;
}
const LONG = 35;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Starts a round, and answers with what stops it. */
export function junk({ canvas, say, keys, still, voice, lean, done }: Options) {
  const c = canvas.getContext('2d')!;
  const me = { x: 0, y: 0, vx: 0, vy: 0 };
  let to: { x: number; y: number } | null = null;
  const pieces: { x: number; y: number; z: number; spin: number; kind: number; near: boolean }[] = [];
  let [t, last, next, hits, dodged, raf, hurt, over] = [0, 0, 1.2, 0, 0, 0, 0, false];
  const spot = (e: PointerEvent) => {
    const r = Math.min(canvas.clientWidth, canvas.clientHeight) * 0.42;
    return { x: clamp((e.offsetX - canvas.clientWidth / 2) / r, -1, 1), y: clamp((e.offsetY - canvas.clientHeight / 2) / r, -1, 1) };
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    to = spot(e);
  };
  canvas.onpointermove = (e) => (e.buttons || e.pointerType === 'mouse') && (to = spot(e));
  const end = () => {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    canvas.onpointerdown = canvas.onpointermove = null;
    c.clearRect(0, 0, canvas.width, canvas.height);
    lean(0, 0);
    done();
  };
  say.textContent = 'Move away from the red rings.';
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const step = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    t += step;
    const size = Math.min(2, devicePixelRatio);
    const [w, h] = [Math.round(canvas.clientWidth * size), Math.round(canvas.clientHeight * size)];
    if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
    const kx = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
    const ky = (keys.has('ArrowDown') ? 1 : 0) - (keys.has('ArrowUp') ? 1 : 0);
    if (kx || ky) to = null;
    const [ax, ay] = to ? [(to.x - me.x) * 9 - me.vx * 5, (to.y - me.y) * 9 - me.vy * 5] : [kx * 5 - me.vx * 2.6, ky * 5 - me.vy * 2.6];
    me.vx += ax * step;
    me.vy += ay * step;
    me.x = clamp(me.x + me.vx * step, -1, 1);
    me.y = clamp(me.y + me.vy * step, -1, 1);
    lean(clamp(me.vx, -1, 1), clamp(me.vy, -1, 1));
    next -= step;
    if (next <= 0 && t < LONG - 2) {
      next = 1.15 - (t / LONG) * 0.6;
      // Most of them come straight at the satellite, or nobody would have to move
      const aimed = Math.random() < 0.7;
      pieces.push({ x: aimed ? clamp(me.x + (Math.random() - 0.5) * 0.2, -1, 1) : Math.random() * 2 - 1, y: aimed ? clamp(me.y + (Math.random() - 0.5) * 0.2, -1, 1) : Math.random() * 2 - 1, z: 1, spin: Math.random() * 6, kind: Math.floor(Math.random() * 3), near: false });
    }
    c.clearRect(0, 0, w, h);
    const r = Math.min(w, h) * 0.42;
    const at = (x: number, y: number, z: number): [number, number] => {
      const k = 0.16 + 0.84 * (1 - z) ** 2.2;
      return [w / 2 + x * r * k, h / 2 + y * r * k];
    };
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i]!;
      p.z -= step * (0.42 + (t / LONG) * 0.2);
      if (p.z <= 0) {
        pieces.splice(i, 1);
        if (Math.hypot(p.x - me.x, p.y - me.y) < 0.27) {
          hits++;
          hurt = 1;
          voice()?.thud();
        } else dodged++;
        continue;
      }
      const [x, y] = at(p.x, p.y, p.z);
      const big = size * (3 + 44 * (1 - p.z) ** 2.4);
      const risk = p.z < 0.75 && Math.hypot(p.x - me.x, p.y - me.y) < 0.3;
      if (risk && !p.near) voice()?.tick(true);
      p.near = risk;
      c.save();
      c.translate(x, y);
      c.rotate(p.spin + (still ? 0 : t * 2.2));
      c.globalAlpha = clamp((1 - p.z) * 4, 0, 1);
      c.fillStyle = ['#aab4bd', '#8d99a5', '#c9b48a'][p.kind]!;
      c.beginPath();
      if (p.kind === 0) c.roundRect(-big / 2, -big / 5, big, big / 2.5, big / 9);
      else if (p.kind === 1) [[-0.5, -0.2], [0.1, -0.5], [0.5, 0], [0.1, 0.4], [-0.3, 0.35]].forEach(([a, b], n) => (n ? c.lineTo(a! * big, b! * big) : c.moveTo(a! * big, b! * big)));
      else c.arc(0, 0, big * 0.4, 0.4, 5.6);
      c.fill();
      c.restore();
      if (risk) {
        c.strokeStyle = '#ff6a4d';
        c.lineWidth = 2 * size;
        c.beginPath();
        c.arc(x, y, big * 0.8 + 8 * size, 0, 7);
        c.stroke();
      }
    }
    hurt = Math.max(0, hurt - step * 1.6);
    const [mx, my] = at(me.x, me.y, 0);
    const own = r * 0.2;
    c.strokeStyle = hurt ? '#ff6a4d' : '#7fd0ff';
    c.lineWidth = (2 + hurt * 5) * size;
    c.beginPath();
    c.arc(mx, my, own, 0, 7);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      c.moveTo(mx + dx * own * 0.35, my + dy * own * 0.35);
      c.lineTo(mx + dx * own * 1.25, my + dy * own * 1.25);
    }
    c.stroke();
    if (t > 3 && t < LONG) say.textContent = `${Math.ceil(LONG - t)} seconds · ${dodged} dodged${hits ? ` · ${hits} ${hits === 1 ? 'scratch' : 'scratches'}` : ''}`;
    if (t >= LONG) {
      say.textContent = hits === 0 ? 'Not a scratch. The satellite is safe.' : hits < 4 ? `Through it, with ${hits} ${hits === 1 ? 'scratch' : 'scratches'}. It still works.` : 'Through it. The satellite needs a little paint now.';
      if (t - step < LONG) voice()?.good();
      if (t > LONG + 3.5) end();
    }
  };
  raf = requestAnimationFrame(frame);
  return end;
}
