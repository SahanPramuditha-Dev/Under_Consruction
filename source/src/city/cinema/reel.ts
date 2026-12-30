import type { Film } from '../../cinema';
import { lines } from './posters';

/* Everything the projector shows that is not a film file: the leader, and the words at the end. */

const [W, H] = [1280, 720];
const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';
const soft = (v: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** How long 3, 2, 1 takes. */
export const LEADER = 3;

export class Reel {
  canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
  private d = this.canvas.getContext('2d')!;
  private film!: Film;

  load(film: Film) {
    this.film = film;
  }

  get creditsLast() {
    return 5.5 + this.film.credits.length * 1.25 + 3.4;
  }

  clear() {
    this.d.fillStyle = '#000';
    this.d.fillRect(0, 0, W, H);
  }

  private centre(text: string, y: number, size: number, colour: string, weight = 500) {
    const { d } = this;
    d.font = `${weight} ${size}px ${SANS}`;
    d.textAlign = 'center';
    d.textBaseline = 'middle';
    d.fillStyle = colour;
    const set = lines(d, text, W * 0.8);
    set.forEach((l, i) => d.fillText(l, W / 2, y + (i - (set.length - 1) / 2) * size * 1.12));
  }

  /** 3, 2, 1, with a hand that goes round once for every number. */
  leader(t: number) {
    const { d } = this;
    const n = 3 - Math.floor(t);
    const u = t % 1;
    d.fillStyle = '#b9b2a2';
    d.fillRect(0, 0, W, H);
    d.fillStyle = '#8f8878';
    d.beginPath();
    d.moveTo(W / 2, H / 2);
    d.arc(W / 2, H / 2, W, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2);
    d.fill();
    d.strokeStyle = '#211d1a';
    d.lineWidth = 4;
    d.beginPath();
    d.moveTo(0, H / 2);
    d.lineTo(W, H / 2);
    d.moveTo(W / 2, 0);
    d.lineTo(W / 2, H);
    d.stroke();
    d.strokeStyle = '#f6f0df';
    d.lineWidth = 9;
    for (const r of [262, 224]) {
      d.beginPath();
      d.arc(W / 2, H / 2, r, 0, 7);
      d.stroke();
    }
    this.centre(String(Math.max(1, n)), H / 2 + 14, 330, '#211d1a', 700);
    // Dust and scratches, new ones for every picture
    d.fillStyle = 'rgb(30 24 18 / 0.5)';
    for (let i = 0; i < 14; i++) d.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 4, 1 + Math.random() * 3);
    d.fillRect(Math.random() * W, 0, 1.4, H);
  }

  private fade(k: number) {
    this.d.globalAlpha = k;
    this.clear();
    this.d.globalAlpha = 1;
  }

  /** The names roll up, and the last words stay in the middle. */
  credits(t: number) {
    const { film, d } = this;
    this.clear();
    const gap = 128;
    const all = film.credits.length;
    const last = 330 + all * gap + 170;
    // The last line stops in the middle of the screen
    const long = this.creditsLast - 3.4;
    const u = Math.min(1, t / long);
    const y = H + 60 - (H / 2 + 60 + last) * (u < 0.92 ? u / 0.96 : 1 - ((1 - u) / 0.08) ** 2 * (1 - 0.92 / 0.96));
    const put = (at: number, draw: () => void) => {
      if (at < -140 || at > H + 140) return;
      d.globalAlpha = soft(at, -20, 110) * (1 - soft(at, H - 100, H + 20));
      draw();
    };
    put(y, () => this.centre(film.title, y, 74, '#fff', 700));
    film.credits.forEach(([job, name], i) => {
      const at = y + 210 + i * gap;
      put(at, () => {
        this.centre(job, at - 24, 27, '#a9adb8');
        this.centre(name, at + 20, 44, '#fff');
      });
    });
    put(y + last, () => this.centre('Thank you for watching', y + last, 56, '#f0c777', 600));
    d.globalAlpha = 1;
    this.fade(soft(t, this.creditsLast - 0.7, this.creditsLast));
  }

  /** Only when a film could not be fetched. */
  sorry() {
    this.clear();
    this.centre('This film could not be loaded.', H / 2 - 24, 46, '#fff');
    this.centre('Check your connection, then watch it again.', H / 2 + 40, 30, '#a9adb8');
  }
}
