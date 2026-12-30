import { type Board, SECTIONS, type Section } from '../../cafe';

/** The board on the wall, in the same measures as the room, and its parts as shares of it. */
export const BOARD_SIZE = [3.9, 1.95] as const;
export const places: { id: Section; x: number; y: number; w: number; h: number }[] = [
  { id: 'comments', x: 0.015, y: 0.03, w: 0.315, h: 0.94 },
  { id: 'question', x: 0.345, y: 0.03, w: 0.31, h: 0.45 },
  { id: 'ideas', x: 0.345, y: 0.5, w: 0.31, h: 0.47 },
  { id: 'reviews', x: 0.67, y: 0.03, w: 0.315, h: 0.94 },
];

type Draw = CanvasRenderingContext2D;
const FONT = '"Hanken Grotesk Variable", sans-serif';
const PAPERS = ['#fff6d6', '#fdeee0', '#e6f0e4', '#f7f3ea', '#e3edf2'];
const PINS = ['#c2402f', '#2f7f7c', '#dca83f', '#3f5f86'];
let seed = 1;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** Breaks words into lines, and says with three dots that there is more. */
function lines(c: Draw, words: string, wide: number, most: number) {
  const out: string[] = [];
  let line = '';
  for (const word of words.split(/\s+/)) {
    // A word longer than the paper is cut
    const w = c.measureText(word).width > wide ? `${word.slice(0, 12)}…` : word;
    const next = line ? `${line} ${w}` : w;
    if (c.measureText(next).width <= wide) line = next;
    else {
      out.push(line);
      line = w;
    }
  }
  if (line) out.push(line);
  if (out.length <= most) return out;
  const cut = out.slice(0, most);
  let end = cut[most - 1]!;
  while (end && c.measureText(`${end}…`).width > wide) end = end.slice(0, -1);
  cut[most - 1] = `${end.trimEnd()}…`;
  return cut;
}

let cork: HTMLCanvasElement | null = null;
function corkboard(w: number, h: number) {
  if (cork) return cork;
  cork = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const c = cork.getContext('2d')!;
  c.fillStyle = '#a87443';
  c.fillRect(0, 0, w, h);
  seed = 5;
  for (let i = 0; i < 26000; i++) {
    c.fillStyle = ['#8d5c31', '#c08f58', '#b07d49', '#7a4d28', '#cfa069'][Math.floor(random() * 5)]!;
    c.globalAlpha = 0.18 + random() * 0.4;
    c.beginPath();
    c.ellipse(random() * w, random() * h, 1 + random() * 4.5, 1 + random() * 2.6, random() * 3, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  // The lamp above lights the top
  const light = c.createLinearGradient(0, 0, 0, h);
  light.addColorStop(0, 'rgb(255 214 150 / 0.26)');
  light.addColorStop(1, 'rgb(40 20 5 / 0.34)');
  c.fillStyle = light;
  c.fillRect(0, 0, w, h);
  return cork;
}

/** A piece of paper with a pin in it, a little askew. `draw` writes on it from its top left corner. */
function note(c: Draw, x: number, y: number, w: number, h: number, colour: string, pin: string, lean: number, draw: () => void) {
  c.save();
  c.translate(x + w / 2, y + h / 2);
  c.rotate(lean);
  c.shadowColor = 'rgb(35 17 4 / 0.55)';
  c.shadowBlur = 16;
  c.shadowOffsetX = 3;
  c.shadowOffsetY = 8;
  c.fillStyle = colour;
  c.fillRect(-w / 2, -h / 2, w, h);
  c.shadowColor = 'transparent';
  c.save();
  c.translate(-w / 2, -h / 2);
  draw();
  c.restore();
  c.shadowColor = 'rgb(35 17 4 / 0.5)';
  c.shadowBlur = 5;
  c.shadowOffsetX = 4;
  c.shadowOffsetY = 5;
  c.fillStyle = pin;
  c.beginPath();
  c.arc(0, -h / 2 + 15, 9, 0, 7);
  c.fill();
  c.shadowColor = 'transparent';
  c.fillStyle = 'rgb(255 255 255 / 0.55)';
  c.beginPath();
  c.arc(-3, -h / 2 + 12, 3, 0, 7);
  c.fill();
  c.restore();
}

const write = (c: Draw, words: string[], x: number, y: number, step: number) => words.forEach((l, i) => c.fillText(l, x, y + i * step));
const font = (c: Draw, size: number, weight = 500, colour = '#2b2a26') => {
  c.font = `${weight} ${size}px ${FONT}`;
  c.fillStyle = colour;
};
function star(c: Draw, x: number, y: number, r: number, full: boolean) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const d = i % 2 ? r * 0.45 : r;
    c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  c.closePath();
  c.fillStyle = full ? '#d8962b' : '#ded5c2';
  c.fill();
}

/** Paints everything that hangs on the board. Only the newest notes fit; the page beside it has them all. */
export function paintBoard(el: HTMLCanvasElement, board: Board | null) {
  const c = el.getContext('2d')!;
  const [W, H] = [el.width, el.height];
  c.drawImage(corkboard(W, H), 0, 0);
  c.textBaseline = 'alphabetic';
  c.textAlign = 'left';
  const box = (id: Section) => {
    const p = places.find((q) => q.id === id)!;
    return { x: p.x * W, y: p.y * H, w: p.w * W, h: p.h * H };
  };
  const title = (id: Section) => {
    const { x, y, w } = box(id);
    const words = SECTIONS.find((s) => s.id === id)!.name;
    note(c, x + w / 2 - 125, y, 250, 68, '#234a40', '#dca83f', id === 'ideas' ? 0.008 : -0.012, () => {
      font(c, 36, 700, '#fff6e2');
      c.textAlign = 'center';
      c.fillText(words, 125, 52);
      c.textAlign = 'left';
    });
  };
  const blank = (id: Section) => {
    const { x, y, w } = box(id);
    const h = id === 'ideas' ? 200 : 250;
    note(c, x + 60, y + 120, w - 120, h, '#fbf6ea', '#2f7f7c', -0.02, () => {
      font(c, 34, 600, '#5a5a50');
      write(c, lines(c, SECTIONS.find((s) => s.id === id)!.empty, w - 190, 5), 36, 74, 42);
    });
  };
  for (const id of ['comments', 'ideas', 'reviews'] as const) title(id);
  if (!board) return;

  // Sahan's own question, in the middle
  const q = box('question');
  note(c, q.x + 12, q.y + 6, q.w - 24, q.h - 24, '#fffaf0', '#c2402f', 0.006, () => {
    const w = q.w - 24;
    font(c, 27, 600, '#a5402c');
    c.fillText('Sahan asks', 36, 62);
    font(c, 45, 700, '#234a40');
    const text = lines(c, board.question.text, w - 72, 2);
    write(c, text, 36, 114, 50);
    const all = Math.max(1, ...board.question.choices.map((x) => x.votes));
    const top = 114 + (text.length - 1) * 50 + 34;
    const step = Math.min(58, (q.h - 40 - top) / Math.max(1, board.question.choices.length));
    board.question.choices.forEach((x, i) => {
      const y = top + i * step;
      c.fillStyle = '#ede4cf';
      c.fillRect(36, y, w - 72, step - 10);
      c.fillStyle = '#bcd3c4';
      c.fillRect(36, y, (w - 72) * (x.votes / all), step - 10);
      font(c, Math.min(29, step * 0.52), 600);
      c.fillText(x.words, 50, y + (step - 10) * 0.7);
      c.textAlign = 'right';
      c.fillText(String(x.votes), w - 50, y + (step - 10) * 0.7);
      c.textAlign = 'left';
    });
  });

  seed = 23;
  const lean = () => (random() - 0.5) * 0.05;
  const com = box('comments');
  if (!board.comments.length) blank('comments');
  board.comments.slice(0, 5).forEach((n, i) => {
    const h = 160;
    const w = com.w - 70;
    note(c, com.x + (i % 2 ? 54 : 16), com.y + 92 + i * 174, w, h, PAPERS[i % PAPERS.length]!, PINS[i % PINS.length]!, lean(), () => {
      font(c, 27);
      write(c, lines(c, n.words, w - 56, 3), 28, 50, 32);
      font(c, 24, 700, '#6b5a3a');
      c.fillText(n.name, 28, h - 14);
      if (n.answer) {
        font(c, 23, 600, '#2f7f7c');
        c.textAlign = 'right';
        c.fillText('Sahan answered', w - 28, h - 14);
        c.textAlign = 'left';
      }
    });
  });
  const ide = box('ideas');
  if (!board.ideas.length) blank('ideas');
  board.ideas.slice(0, 4).forEach((n, i) => {
    const w = ide.w / 2 - 22;
    const h = 186;
    note(c, ide.x + 8 + (i % 2) * (w + 24), ide.y + 84 + Math.floor(i / 2) * (h + 10), w, h, PAPERS[(i + 2) % PAPERS.length]!, PINS[(i + 1) % PINS.length]!, lean(), () => {
      font(c, 26);
      write(c, lines(c, n.words, w - 44, 4), 22, 52, 30);
      font(c, 24, 700, n.mark ? '#2f7f7c' : '#6b5a3a');
      c.fillText(n.mark ? (n.mark === 'built' ? 'Built' : 'Planned') : n.votes === 1 ? '1 vote' : `${n.votes} votes`, 22, h - 14);
    });
  });
  const rev = box('reviews');
  if (!board.reviews.length) blank('reviews');
  board.reviews.slice(0, 3).forEach((n, i) => {
    const w = rev.w - 56;
    const h = 270;
    note(c, rev.x + (i % 2 ? 10 : 42), rev.y + 96 + i * 290, w, h, '#fffaf0', '#dca83f', lean(), () => {
      for (let s = 0; s < 5; s++) star(c, 48 + s * 44, 58, 19, s < n.stars);
      font(c, 29);
      write(c, lines(c, n.words, w - 60, 3), 30, 114, 35);
      font(c, 27, 700, '#234a40');
      c.fillText(lines(c, n.name, w - 60, 1)[0]!, 30, h - 46);
      font(c, 24, 500, '#6b5a3a');
      c.fillText(lines(c, [n.business, n.built].filter(Boolean).join(', '), w - 60, 1)[0] ?? '', 30, h - 17);
    });
  });
}

/** The name over the window, in the hand of an old shop sign. */
export const paintName = (title: string, done: () => void) => (el: HTMLCanvasElement) => {
  const c = el.getContext('2d')!;
  const paint = (fetched = false) => {
    c.clearRect(0, 0, el.width, el.height);
    c.strokeStyle = '#d9a648';
    c.lineWidth = 5;
    c.strokeRect(18, 18, el.width - 36, el.height - 36);
    let size = 210;
    do c.font = `400 ${size}px Yellowtail, cursive`;
    while (c.measureText(title).width > el.width - 150 && --size > 60);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#ffe9bd';
    c.fillText(title, el.width / 2, el.height / 2 + 8);
    if (fetched) done();
  };
  paint();
  void document.fonts.load('200px Yellowtail').then(() => paint(true)).catch(() => null);
};

/** The slate by the counter. */
export function paintMenu(el: HTMLCanvasElement) {
  const c = el.getContext('2d')!;
  const { width: w, height: h } = el;
  c.fillStyle = '#23292a';
  c.fillRect(0, 0, w, h);
  seed = 77;
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgb(255 255 255 / ${0.008 + random() * 0.018})`;
    c.beginPath();
    c.ellipse(random() * w, random() * h, 60 + random() * 160, 14 + random() * 30, -0.3, 0, 7);
    c.fill();
  }
  c.textAlign = 'center';
  c.fillStyle = '#f4ecd8';
  c.font = `700 104px ${FONT}`;
  c.fillText('Take your time', w / 2, 190);
  c.font = `500 58px ${FONT}`;
  c.fillStyle = '#e8c98a';
  c.fillText('Coffee is on the house', w / 2, 300);
  c.strokeStyle = 'rgb(244 236 216 / 0.6)';
  c.lineWidth = 6;
  c.lineCap = 'round';
  // A cup, in chalk
  c.beginPath();
  c.moveTo(w / 2 - 105, 440);
  c.bezierCurveTo(w / 2 - 95, 600, w / 2 + 95, 600, w / 2 + 105, 440);
  c.closePath();
  c.moveTo(w / 2 + 100, 470);
  c.bezierCurveTo(w / 2 + 190, 450, w / 2 + 180, 555, w / 2 + 75, 540);
  c.moveTo(w / 2 - 150, 610);
  c.lineTo(w / 2 + 150, 610);
  for (const x of [-40, 10, 60]) {
    c.moveTo(w / 2 + x, 415);
    c.bezierCurveTo(w / 2 + x - 22, 390, w / 2 + x + 22, 375, w / 2 + x, 345);
  }
  c.stroke();
}
