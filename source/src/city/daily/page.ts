import { repeats, SECTIONS, sectionName } from '../../../worker/daily/words.js';
import type { Story } from './front';

/** The front page as it comes off the press: a small broadsheet, drawn on a sheet of 900 by 1200. */
const [W, H, M] = [900, 1200, 40];
const PAPER = '#f1f2ed';
const INK = '#14181a';
const GREY = '#2f3638';
const HAIR = '#8d948f';
const RED = '#a91526';
const SANS = '"Libre Franklin Variable", "Franklin Gothic Medium", "Hanken Grotesk Variable", sans-serif';
const SERIF = '"Source Serif 4 Variable", Georgia, serif';
export const MAST = 'UnifrakturCook, serif';
type Draw = CanvasRenderingContext2D;

/** The typefaces of the paper, fetched when they are needed first. */
let type: Promise<unknown> | null = null;
export const typeReady = () => (type ??= Promise.all([`700 90px ${MAST}`, '600 20px "Libre Franklin Variable"', '700 90px "Source Serif 4 Variable"', 'italic 400 24px "Source Serif 4 Variable"'].map((f) => document.fonts.load(f))).catch(() => null));

function wrap(c: Draw, words: string, wide: number) {
  const lines = [''];
  for (const word of words.trim().split(/\s+/)) {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (c.measureText(longer).width <= wide || !lines.at(-1)) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}
/** The same number of lines, but about equally long, so no word is left alone at the end of a headline. */
function balance(c: Draw, words: string, wide: number) {
  const lines = wrap(c, words, wide).length;
  while (lines > 1 && wide > 80 && wrap(c, words, wide - 6).length === lines) wide -= 6;
  return wrap(c, words, wide);
}
const rule = (c: Draw, x: number, y: number, w: number, h: number, colour = INK) => {
  c.fillStyle = colour;
  c.fillRect(x, y, w, h);
};
/** Lines of text one below the other. Says where the last one stands. */
function set(c: Draw, lines: string[], x: number, y: number, high: number, font: string, colour = INK) {
  [c.font, c.fillStyle] = [font, colour];
  for (const l of lines) c.fillText(l, x, (y += high));
  return y;
}
/** The office itself is the picture when a story has none, in black and white like an old press photo. */
function grey(picture: HTMLImageElement) {
  const el = document.createElement('canvas');
  [el.width, el.height] = [picture.naturalWidth, picture.naturalHeight];
  const c = el.getContext('2d')!;
  c.drawImage(picture, 0, 0);
  const all = c.getImageData(0, 0, el.width, el.height);
  for (let i = 0; i < all.data.length; i += 4) {
    const light = (0.3 * all.data[i]! + 0.59 * all.data[i + 1]! + 0.11 * all.data[i + 2]!) / 255;
    all.data.fill(255 * Math.min(0.94, Math.max(0.05, (light - 0.5) * 1.25 + 0.52)), i, i + 3);
  }
  c.putImageData(all, 0, 0);
  return el;
}

/** As many whole sentences as fit, so a line under a headline never stops in the middle of one. */
function short(c: CanvasRenderingContext2D, words: string, wide: number, most: number) {
  const parts = words.split(/(?<=[.!?])\s+/);
  while (parts.length > 1 && wrap(c, parts.join(' '), wide).length > most) parts.pop();
  return wrap(c, parts.join(' '), wide).slice(0, most);
}

export function paintPage(el: HTMLCanvasElement, stories: Story[], picture: HTMLImageElement | null) {
  const c = el.getContext('2d')!;
  const [lead, ...rest] = stories;
  const office = !lead || !!lead.office;
  c.setTransform(el.width / W, 0, 0, el.height / H, 0, 0);
  rule(c, 0, 0, W, H, PAPER);
  c.textBaseline = 'alphabetic';

  // The name of the paper, with a few words on both sides
  c.textAlign = 'center';
  set(c, ['The Daily Sahan'], W / 2, 0, 118, `700 89px ${MAST}`);
  const ear = `italic 500 16px ${SERIF}`;
  c.textAlign = 'left';
  set(c, ['Things learned,', 'built and fixed'], M, 66, 21, ear, GREY);
  c.textAlign = 'right';
  set(c, ['From my desk', 'to the press'], W - M, 66, 21, ear, GREY);
  rule(c, M, 142, W - 2 * M, 5);
  rule(c, M, 150, W - 2 * M, 1.5);
  const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(lead?.published ?? Date.now());
  const small = `600 16px ${SANS}`;
  c.textAlign = 'left';
  set(c, [day], M, 152, 20, small);
  c.textAlign = 'center';
  set(c, ['Written and printed in Sri Lanka'], W / 2, 152, 20, small);
  c.textAlign = 'right';
  set(c, ['By Sahan Pramuditha'], W - M, 152, 20, small);
  c.textAlign = 'left';
  rule(c, M, 182, W - 2 * M, 1.5);

  // The newest story, over two columns
  const end = 1040;
  const wide = rest.length ? 556 : W - 2 * M;
  let y = 204;
  if (lead) y = set(c, [sectionName(lead.section)], M, y, 18, `700 19px ${SANS}`, RED);
  let lines: string[] = [];
  let size = rest.length ? 74 : 96;
  for (; size > 34; size -= 2) {
    c.font = `700 ${size}px ${SERIF}`;
    lines = wrap(c, lead?.title ?? 'The first issue is being written', wide);
    if (lines.length <= 3 && lines.every((l) => c.measureText(l).width <= wide)) break;
  }
  if (lines.length <= 3) lines = balance(c, lines.join(' '), wide);
  y = set(c, lines.slice(0, 4), M, y + 6, size * 1.02, `700 ${size}px ${SERIF}`);
  c.font = `italic 500 25px ${SERIF}`;
  if (!lead || !repeats(lead.line, lead.start)) y = set(c, wrap(c, lead?.line ?? 'Come back soon, or leave your email and it comes to you.', wide).slice(0, 3), M, y + 16, 32, c.font, '#1f2527');
  if (lead) {
    rule(c, M, y + 20, wide, 1, HAIR);
    y = set(c, [`By Sahan Pramuditha, ${lead.minutes} min read`], M, y + 20, 24, small, GREY);
    rule(c, M, y + 11, wide, 1, HAIR);
    y += 11;
  }
  // The text gets as many lines as it has, and the picture the rest of the room
  const columns = rest.length ? 2 : 3;
  const gap = 26;
  const one = (wide - gap * (columns - 1)) / columns;
  // Set a little heavier than in print, because the page is seen from some way off
  const body = `500 18px ${SERIF}`;
  const step = 22;
  c.font = body;
  const text = lead?.start ? wrap(c, lead.start, one) : [];
  const caption = office && picture ? 'Where this paper is printed' : '';
  const room = end - y - 20;
  const least = picture ? Math.min(330, room * 0.55) : 0;
  const rows = Math.min(Math.ceil(text.length / columns), Math.max(0, Math.floor((room - least - (caption ? 26 : 0) - 14) / step)));
  if (picture) {
    y += 18;
    const h = end - y - (rows ? rows * step + 12 : 0) - (caption ? 26 : 0);
    const from = office ? grey(picture) : picture;
    const [fw, fh] = [picture.naturalWidth, picture.naturalHeight];
    const scale = Math.max(wide / fw, h / fh);
    c.drawImage(from, (fw - wide / scale) / 2, (fh - h / scale) * (office ? 0.12 : 0.25), wide / scale, h / scale, M, y, wide, h);
    y += h;
    if (caption) y = set(c, [caption], M, y, 21, `600 15px ${SANS}`, GREY) + 5;
  }
  c.font = body;
  c.fillStyle = INK;
  y += 8;
  for (let k = 0; k < columns; k++) {
    const x = M + k * (one + gap);
    if (k && rows) rule(c, x - gap / 2, y + 4, 1, rows * step - 2, HAIR);
    c.fillStyle = INK;
    text.slice(k * rows, (k + 1) * rows).forEach((l, i) => c.fillText(l, x, y + (i + 1) * step - 4, one));
  }

  // The next stories, in a column of their own
  if (rest.length) {
    const x = M + wide + 40;
    const w = W - M - x;
    rule(c, x - 20, 200, 1, end - 200, HAIR);
    const some = rest.slice(0, 3);
    const each = (end - 200) / some.length;
    let last = end;
    some.forEach((s, i) => {
      let at = 204 + i * each;
      const stop = 200 + (i + 1) * each - 20;
      if (i) rule(c, x, at - 8, w, 1, HAIR);
      at = set(c, [sectionName(s.section)], x, at + (i ? 6 : 0), 17, `700 16px ${SANS}`, RED);
      c.font = `700 28px ${SERIF}`;
      at = set(c, balance(c, s.title, w).slice(0, 4), x, at + 5, 30, c.font);
      c.font = `italic 500 19px ${SERIF}`;
      if (!repeats(s.line, s.start)) at = set(c, short(c, s.line, w, 4), x, at + 6, 23, c.font, '#1f2527');
      c.font = `500 16.5px ${SERIF}`;
      const all = s.start ? wrap(c, s.start, w) : [];
      c.fillStyle = INK;
      at += 10;
      for (let n = 0; n < all.length && at + 20 <= stop; n++) c.fillText(all[n]!, x, (at += 20), w);
      last = at;
    });
    // Where the column has room left stands a small notice
    if (end - last > 210) {
      const top = end - 168;
      rule(c, x, top, w, 168);
      rule(c, x + 1, top + 1, w - 2, 166, PAPER);
      rule(c, x + 5, top + 5, w - 10, 158);
      rule(c, x + 6, top + 6, w - 12, 156, PAPER);
      c.textAlign = 'center';
      const at = set(c, ['The next one,', 'by email'], x + w / 2, top + 14, 30, `700 26px ${SERIF}`);
      set(c, ['Leave your address at', 'sahanpramuditha.com/daily'], x + w / 2, at + 12, 20, `500 14px ${SERIF}`, GREY);
      c.textAlign = 'left';
    }
  }

  // What the paper is about, along the foot of the page
  rule(c, M, end + 18, W - 2 * M, 3);
  rule(c, M, end + 23, W - 2 * M, 1);
  const w = (W - 2 * M - (SECTIONS.length - 1) * 28) / SECTIONS.length;
  SECTIONS.forEach((s: { name: string; about: string }, i: number) => {
    const x = M + i * (w + 28);
    if (i) rule(c, x - 14, end + 36, 1, 100, HAIR);
    const at = set(c, [s.name], x, end + 30, 22, `700 20px ${SERIF}`);
    c.font = `500 16px ${SERIF}`;
    set(c, wrap(c, s.about, w).slice(0, 4), x, at + 4, 19, c.font, GREY);
  });

  // It was folded once across the middle on its way
  const fold = c.createLinearGradient(0, H / 2 - 26, 0, H / 2 + 26);
  for (const [at, dark] of [[0, 0], [0.48, 0.07], [0.5, 0.13], [0.52, 0.02], [1, 0]] as const) fold.addColorStop(at, `rgba(20,24,26,${dark})`);
  c.fillStyle = fold;
  c.fillRect(0, H / 2 - 26, W, 52);
}
