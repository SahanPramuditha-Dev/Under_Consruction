import { STOPS } from '../../blackbird';
import { photos, stamps } from '../blackbird/case';
import { asPdf, drawCode } from '../pass';
import { TARGETS, type Briefing, type CaseFile, type Find } from './case';
import { COUNTRIES, outline } from './countries';

/*
 * The case file on paper: a folder, and the sheets inside it. Every sheet is drawn once at print size, so what is on
 * the screen, in the PDF and in a saved picture is the same.
 */

export const [W, H] = [1754, 1240];
const FONT = '"Hanken Grotesk Variable", sans-serif';
const TYPED = '"Courier New", "Liberation Mono", monospace';
const [INK, GREY, RED, PAPER] = ['#1b2229', '#5f676e', '#a3301f', '#f5f1e6'];

type C = CanvasRenderingContext2D;
export interface Sheet {
  name: string;
  /** What is on it, for people who can't see it. */
  says: string;
  draw: () => Promise<HTMLCanvasElement>;
}

const make = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const picture = (src: string) => new Promise<HTMLImageElement | null>((done) => {
  const i = new Image();
  i.onload = () => done(i);
  i.onerror = () => done(null);
  i.src = src;
});
const day = (at = Date.now()) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', year: 'numeric' }).format(at);

function lines(c: C, text: string, wide: number) {
  const all: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (line && c.measureText(longer).width > wide) {
      all.push(line);
      line = word;
    } else line = longer;
  }
  return line ? [...all, line] : all;
}
const write = (c: C, text: string, x: number, y: number, font: string, ink = INK) => {
  c.font = font;
  c.fillStyle = ink;
  c.fillText(text, x, y);
  return c.measureText(text).width;
};
/** Writes a paragraph and says where the next line would go. */
const tell = (c: C, text: string, x: number, y: number, wide: number, size: number, ink = INK, most = 9, face = FONT) => {
  c.font = `400 ${size}px ${face}`;
  c.fillStyle = ink;
  const all = lines(c, text, wide).slice(0, most);
  all.forEach((l, i) => c.fillText(l, x, y + i * size * 1.42));
  return y + all.length * size * 1.42;
};
/** Shortened to what fits. */
const fit = (c: C, text: string, wide: number) => {
  let t = text;
  while (c.measureText(t).width > wide && t.length > 4) t = `${t.replace(/…$/, '').slice(0, -1).trimEnd()}…`;
  return t;
};

/** Fibres and specks, drawn once and laid over every sheet. */
let grain: HTMLCanvasElement | null = null;
function age(c: C, strength: number) {
  if (!grain) {
    grain = make(320, 320);
    const g = grain.getContext('2d')!;
    const data = g.createImageData(320, 320);
    let seed = 57;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < data.data.length; i += 4) {
      const dark = random();
      data.data.set([70, 52, 30, dark > 0.5 ? (dark - 0.5) * 34 : 0], i);
    }
    g.putImageData(data, 0, 0);
    g.strokeStyle = 'rgb(80 60 35 / 0.1)';
    for (let i = 0; i < 46; i++) {
      const [x, y] = [random() * 320, random() * 320];
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + random() * 12, y + random() * 12 - 6, x + random() * 24 - 6, y + random() * 16 - 8);
      g.stroke();
    }
  }
  c.save();
  c.globalAlpha = strength;
  c.fillStyle = c.createPattern(grain, 'repeat')!;
  c.fillRect(0, 0, W, H);
  c.restore();
}
/** A rubber stamp: a little crooked, and the ink has gaps. */
function stamp(c: C, text: string, x: number, y: number, size: number, turn: number, ink = RED, under = '') {
  const [w, h] = [Math.round(size * text.length * 0.86 + size * 1.2), Math.round(size * (under ? 2.25 : 1.75))];
  const n = make(w + 20, h + 20);
  const s = n.getContext('2d')!;
  s.strokeStyle = s.fillStyle = ink;
  s.lineWidth = size * 0.1;
  s.beginPath();
  s.roundRect(10, 10, w, h, size * 0.14);
  s.stroke();
  s.lineWidth = size * 0.035;
  s.strokeRect(10 + size * 0.15, 10 + size * 0.15, w - size * 0.3, h - size * 0.3);
  s.textAlign = 'center';
  s.textBaseline = 'middle';
  s.font = `800 ${size}px ${FONT}`;
  s.letterSpacing = `${size * 0.09}px`;
  s.fillText(text, 10 + w / 2 + size * 0.045, 10 + (under ? h * 0.42 : h * 0.53), w - size * 0.7);
  if (under) {
    s.font = `600 ${size * 0.3}px ${FONT}`;
    s.letterSpacing = `${size * 0.05}px`;
    s.fillText(under, 10 + w / 2, 10 + h * 0.8, w - size * 0.7);
  }
  s.globalCompositeOperation = 'destination-out';
  let seed = text.length * 991 + 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < w * 1.3; i++) {
    s.globalAlpha = 0.25 + random() * 0.6;
    s.beginPath();
    s.arc(random() * n.width, random() * n.height, random() * size * 0.032, 0, 7);
    s.fill();
  }
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.globalAlpha = 0.86;
  c.globalCompositeOperation = 'multiply';
  c.drawImage(n, -n.width / 2, -n.height / 2);
  c.restore();
}
/** A photo with a white edge, lying on the sheet. `x` and `y` are its middle. */
function photo(c: C, image: CanvasImageSource & { width: number; height: number } | null, x: number, y: number, w: number, h: number, turn = 0, caption = '') {
  const edge = Math.max(8, w * 0.022);
  const foot = caption ? edge * 4.2 : edge;
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.shadowColor = 'rgb(30 20 8 / 0.42)';
  c.shadowBlur = 16;
  c.shadowOffsetY = 6;
  c.fillStyle = '#fdfcf8';
  c.fillRect(-w / 2 - edge, -h / 2 - edge, w + edge * 2, h + edge + foot);
  c.shadowColor = 'transparent';
  c.fillStyle = '#1a242e';
  c.fillRect(-w / 2, -h / 2, w, h);
  if (image) {
    const k = Math.max(w / image.width, h / image.height);
    c.drawImage(image, (image.width - w / k) / 2, (image.height - h / k) / 2, w / k, h / k, -w / 2, -h / 2, w, h);
  }
  if (caption) {
    c.textAlign = 'center';
    write(c, caption, 0, h / 2 + edge * 2.8, `500 ${Math.round(edge * 2.1)}px ${FONT}`);
  }
  c.restore();
}
/** A paper clip that holds a photo at its upper edge. */
function clip(c: C, x: number, y: number, turn: number) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.lineCap = 'round';
  c.lineWidth = 6;
  c.strokeStyle = '#8b949c';
  c.shadowColor = 'rgb(0 0 0 / 0.35)';
  c.shadowBlur = 4;
  c.shadowOffsetY = 3;
  c.beginPath();
  c.moveTo(-9, 46);
  c.lineTo(-9, -34);
  c.arc(0, -34, 9, Math.PI, 0);
  c.lineTo(9, 58);
  c.arc(-2, 58, 11, 0, Math.PI);
  c.lineTo(-13 - 4, -40);
  c.stroke();
  c.restore();
}
/** What nobody may read yet. */
const bar = (c: C, x: number, y: number, w: number, h: number) => {
  c.fillStyle = '#15191d';
  c.fillRect(x, y, w, h);
};

/** The empty sheet with its heading and its foot. */
function sheet(file: CaseFile, title: string, no: number) {
  const canvas = make(W, H);
  const c = canvas.getContext('2d')!;
  c.fillStyle = PAPER;
  c.fillRect(0, 0, W, H);
  // The light falls a little from the left, where the sheet bends into the folder
  const bend = c.createLinearGradient(0, 0, 150, 0);
  bend.addColorStop(0, 'rgb(90 65 30 / 0.2)');
  bend.addColorStop(1, 'rgb(90 65 30 / 0)');
  c.fillStyle = bend;
  c.fillRect(0, 0, 150, H);
  age(c, 0.7);
  for (const y of [H * 0.3, H * 0.7]) {
    c.fillStyle = '#3a2f20';
    c.beginPath();
    c.arc(44, y, 15, 0, 7);
    c.fill();
  }
  write(c, title, 110, 116, `600 54px ${FONT}`);
  c.textAlign = 'right';
  write(c, file.data.number, W - 80, 88, `700 27px ${TYPED}`);
  write(c, 'Operation Night Eye', W - 80, 120, `400 23px ${FONT}`, GREY);
  c.textAlign = 'left';
  c.fillStyle = INK;
  c.fillRect(110, 146, W - 190, 3);
  write(c, 'A made-up case in a made-up city. The facts about Sahan are real.', 110, H - 46, `400 22px ${FONT}`, GREY);
  c.textAlign = 'right';
  write(c, `sahanpramuditha.com · ${no}`, W - 80, H - 46, `400 22px ${FONT}`, GREY);
  c.textAlign = 'left';
  return { canvas, c };
}

/* ---------- the cover ---------- */

async function cover(file: CaseFile) {
  const canvas = make(W, H);
  const c = canvas.getContext('2d')!;
  // A folder of brown card, with its back a little higher
  c.fillStyle = '#b58f56';
  c.fillRect(0, 0, W, H);
  c.fillStyle = '#d3b078';
  c.beginPath();
  c.moveTo(0, 74);
  c.lineTo(W - 700, 74);
  c.lineTo(W - 660, 20);
  c.lineTo(W - 120, 20);
  c.lineTo(W - 80, 74);
  c.lineTo(W, 74);
  c.lineTo(W, H);
  c.lineTo(0, H);
  c.shadowColor = 'rgb(50 30 8 / 0.5)';
  c.shadowBlur = 14;
  c.fill();
  c.shadowColor = 'transparent';
  const light = c.createLinearGradient(0, 74, W, H);
  light.addColorStop(0, 'rgb(255 238 200 / 0.3)');
  light.addColorStop(1, 'rgb(90 55 15 / 0.24)');
  c.fillStyle = light;
  c.fillRect(0, 74, W, H);
  age(c, 1);
  c.textAlign = 'center';
  write(c, file.data.number, W - 390, 66, `700 34px ${TYPED}`, '#3d2b12');
  c.textAlign = 'left';

  // The label
  c.save();
  c.translate(110, 190);
  c.rotate(-0.006);
  c.shadowColor = 'rgb(50 30 8 / 0.35)';
  c.shadowBlur = 10;
  c.shadowOffsetY = 3;
  c.fillStyle = '#faf7ee';
  c.fillRect(0, 0, 830, 640);
  c.shadowColor = 'transparent';
  c.strokeStyle = INK;
  c.lineWidth = 3;
  c.strokeRect(20, 20, 790, 600);
  write(c, 'Operation', 60, 104, `500 38px ${FONT}`, GREY);
  write(c, 'Night Eye', 56, 208, `700 104px ${FONT}`);
  c.fillRect(60, 246, 710, 3);
  const rank = file.rank;
  ([
    ['Agent', file.data.agent || 'Name unknown'],
    ['Rank', rank.name],
    ['Targets', `${file.targets.length} of ${TARGETS.length} found`],
    ['Date', day()],
  ] as const).forEach(([name, value], i) => {
    const y = 316 + i * 70;
    write(c, name, 60, y, `400 28px ${FONT}`, GREY);
    c.font = `700 36px ${TYPED}`;
    write(c, fit(c, value, 540), 230, y, `700 36px ${TYPED}`);
    c.fillStyle = 'rgb(27 34 41 / 0.22)';
    c.fillRect(230, y + 15, 540, 2);
  });
  c.restore();

  // The newest photo, and one below it
  const best = file.targets.map((t) => file.data.found[t.id]!).sort((a, b) => b.at - a.at);
  const [one, two] = await Promise.all([best[0], best[1]].map((f) => (f ? picture(f.photo) : null)));
  if (two) photo(c, two, 1330, 700, 520, 310, 0.075);
  if (one) {
    photo(c, one, 1290, 440, 600, 357, -0.045, best[0]!.name);
    clip(c, 1150, 262, -0.1);
  }
  stamp(c, 'TOP SECRET', one ? 1270 : 1330, one ? 1020 : 560, one ? 84 : 92, -0.1, RED, file.data.closed ? 'CASE CLOSED' : 'EYES ONLY');
  drawCode(c, 110, H - 292, 190, '#2b1e0c');
  write(c, 'sahanpramuditha.com', 330, H - 210, `600 34px ${FONT}`, '#3d2b12');
  write(c, 'Scan it to open your own case.', 330, H - 162, `400 27px ${FONT}`, '#5a431f');
  return canvas;
}

/* ---------- the overview ---------- */

async function overview(file: CaseFile, no: number) {
  const { canvas, c } = sheet(file, 'Targets', no);
  const [w, h] = [370, 196];
  await Promise.all(TARGETS.map(async (t, i) => {
    const f = file.data.found[t.id];
    const image = f ? await picture(f.photo) : null;
    const [x, y] = [110 + (i % 4) * 398, 186 + Math.floor(i / 4) * 316];
    if (f) photo(c, image, x + w / 2, y + h / 2 + 8, w - 16, h - 8);
    else {
      c.save();
      c.setLineDash([12, 9]);
      c.lineWidth = 3;
      c.strokeStyle = 'rgb(27 34 41 / 0.35)';
      c.strokeRect(x, y, w, h + 10);
      c.restore();
      c.textAlign = 'center';
      write(c, '?', x + w / 2, y + 134, `600 92px ${FONT}`, 'rgb(27 34 41 / 0.28)');
      c.textAlign = 'left';
    }
    write(c, f ? f.name.replace('Helicopter of the Sentinel', 'Its helicopter') : 'Not found yet', x, y + h + 52, `600 29px ${FONT}`, f ? INK : GREY);
    c.font = `400 23px ${FONT}`;
    write(c, fit(c, f ? `Found on ${new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(f.at).replace(' at ', ', ')}` : t.clue, w), x, y + h + 86, `400 23px ${FONT}`, GREY);
  }));
  if (file.data.closed) stamp(c, 'CASE CLOSED', W - 420, H - 110, 62, -0.06);
  return canvas;
}

/* ---------- the hidden file ---------- */

/** What each place tells about Sahan. All of it is on the site already. */
const ABOUT: [place: string, name: string, value: string][] = [
  ['home', 'At home', 'Coffee over tea, and friends are always invited.'],
  ['school', 'School', 'Engineering Technology with ICT, A Levels finished in 2023.'],
  ['cinema', 'Watches', 'Person of Interest, Sherlock, The Blacklist and The Mentalist.'],
  ['sentinel', 'Designs', 'Ships, such as this one.'],
  ['signal-tower', 'Works with', 'Networks, signals and code.'],
  ['airport', 'Wants next', 'A full-time role after the internship. Then: ethical hacker.'],
  ['secret-lair', 'CV', 'sahanpramuditha.com/about'],
];
export const subjectDone = (file: CaseFile) => ABOUT.filter(([id]) => file.data.found[id]).length;
export const SUBJECT = ABOUT.length;

async function subject(file: CaseFile, no: number) {
  const done = subjectDone(file);
  const { canvas, c } = sheet(file, 'Subject: Sahan Pramuditha', no);
  const src = document.querySelector<HTMLImageElement>('img[alt^="Portrait of Sahan"]')?.src;
  const face = file.data.found.home && src ? await picture(src) : null;
  photo(c, face, 300, 470, 340, 440, -0.02);
  if (!face) {
    c.save();
    c.translate(300, 470);
    c.rotate(-0.02);
    c.fillStyle = '#46525d';
    c.beginPath();
    c.arc(0, -50, 78, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(0, 220, 150, 170, 0, Math.PI, 0);
    c.fill();
    c.restore();
  }
  clip(c, 210, 252, 0.05);
  write(c, `${done} of ${SUBJECT} facts found`, 128, 780, `600 29px ${FONT}`);
  tell(c, done < SUBJECT ? 'Scan the places to fill the gaps.' : 'Nothing left to black out.', 128, 822, 360, 25, GREY);
  ABOUT.forEach(([id, name, value], i) => {
    const y = 226 + i * 130;
    write(c, name, 570, y, `400 25px ${FONT}`, GREY);
    if (file.data.found[id]) tell(c, value, 570, y + 45, 1060, 33, INK, 2);
    else {
      c.font = `400 33px ${FONT}`;
      let x = 570;
      for (const part of [0.23, 0.12, 0.3, 0.16].slice(0, 2 + ((i * 3) % 3))) {
        const w = 1000 * part;
        bar(c, x, y + 16, w, 38);
        x += w + 12;
      }
      write(c, `Scan ${TARGETS.find((t) => t.id === id)!.id === 'secret-lair' ? 'what is not on the map' : id === 'sentinel' ? 'the ship' : `the ${TARGETS.find((t) => t.id === id)!.name.toLowerCase()}`.replace('the home', 'Home').replace('the school', 'the School')}`, x + 14, y + 45, `400 25px ${FONT}`, GREY);
    }
    c.fillStyle = 'rgb(27 34 41 / 0.14)';
    c.fillRect(570, y + 82, 1104, 2);
  });
  if (done === SUBJECT) stamp(c, 'IDENTIFIED', 300, 950, 42, -0.07);
  return canvas;
}

/* ---------- the evidence board ---------- */

/** Where everything is pinned, by the middle of its photo. */
const PINNED: Record<string, [x: number, y: number, turn: number]> = {
  school: [250, 250, -0.04], home: [640, 236, 0.03], 'signal-tower': [1130, 232, -0.03], 'secret-lair': [1500, 262, 0.05],
  cinema: [230, 580, 0.04], train: [566, 612, -0.05], abyss: [1210, 585, 0.03],
  airport: [250, 1000, 0.03], plane: [610, 1010, -0.035], harbour: [955, 1010, 0.03], sentinel: [1300, 960, -0.03], helicopter: [1560, 880, 0.05],
};
/** Notes that appear with what they belong to. */
const NOTES: { of: string; at: [number, number, number]; words: string }[] = [
  { of: 'school', at: [456, 402, 0.03], words: 'Engineering Technology, 2023' },
  { of: 'signal-tower', at: [1330, 432, 0.04], words: 'Listens to the network' },
  { of: 'sentinel', at: [1520, 640, -0.04], words: 'Sahan’s own design' },
  { of: 'airport', at: [420, 792, -0.03], words: 'Next goal: a full-time role' },
];
const ME: [number, number] = [890, 560];
/** What belongs together. A name with a star is its note. */
const STRINGS: [string, string][] = [
  ['home', 'me'], ['school', 'school*'], ['school*', 'me'], ['cinema', 'me'], ['signal-tower', 'signal-tower*'], ['signal-tower', 'me'], ['signal-tower', 'secret-lair'],
  ['sentinel', 'sentinel*'], ['sentinel*', 'me'], ['sentinel', 'helicopter'], ['harbour', 'sentinel'], ['harbour', 'abyss'], ['airport', 'airport*'], ['airport*', 'me'], ['airport', 'plane'], ['train', 'home'],
];

async function board(file: CaseFile) {
  const canvas = make(W, H);
  const c = canvas.getContext('2d')!;
  const { found } = file.data;
  c.fillStyle = '#a97c4c';
  c.fillRect(0, 0, W, H);
  // Cork: many small grains, lighter and darker
  let seed = 1957;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = ['rgb(74 44 18 / 0.22)', 'rgb(226 186 130 / 0.26)', 'rgb(120 76 36 / 0.3)'][i % 3]!;
    c.beginPath();
    c.ellipse(random() * W, random() * H, 1.5 + random() * 5, 1 + random() * 3, random() * 3, 0, 7);
    c.fill();
  }
  const shade = c.createRadialGradient(W / 2, H * 0.45, 300, W / 2, H / 2, 1080);
  shade.addColorStop(0, 'rgb(255 232 190 / 0.16)');
  shade.addColorStop(1, 'rgb(40 20 4 / 0.55)');
  c.fillStyle = shade;
  c.fillRect(0, 0, W, H);
  c.lineWidth = 44;
  c.strokeStyle = '#3f2a18';
  c.strokeRect(22, 22, W - 44, H - 44);
  c.lineWidth = 3;
  c.strokeStyle = 'rgb(255 220 170 / 0.2)';
  c.strokeRect(45, 45, W - 90, H - 90);

  const pins = new Map<string, [number, number]>();
  const [w, h] = [262, 156];
  const pinAt = (id: string, [x, y, turn]: [number, number, number], up: number) => pins.set(id, [x + Math.sin(turn) * up, y - Math.cos(turn) * up]);
  const images = await Promise.all(TARGETS.map((t) => (found[t.id] ? picture(found[t.id]!.photo) : null)));
  TARGETS.forEach((t, i) => {
    const at = PINNED[t.id]!;
    if (found[t.id]) {
      photo(c, images[i]!, at[0], at[1], w, h, at[2], found[t.id]!.name.replace('Helicopter of the Sentinel', 'Its helicopter'));
      pinAt(t.id, at, h / 2 - 2);
      return;
    }
    c.save();
    c.translate(at[0], at[1]);
    c.rotate(at[2]);
    c.setLineDash([10, 9]);
    c.lineWidth = 3;
    c.strokeStyle = 'rgb(48 28 10 / 0.5)';
    c.strokeRect(-w / 2, -h / 2, w, h + 20);
    c.textAlign = 'center';
    write(c, '?', 0, 32, `600 74px ${FONT}`, 'rgb(48 28 10 / 0.5)');
    c.restore();
  });
  for (const n of NOTES) if (found[n.of]) pinAt(`${n.of}*`, n.at, 12);
  // In the middle: whoever built all this
  const src = document.querySelector<HTMLImageElement>('img[alt^="Portrait of Sahan"]')?.src;
  const known = subjectDone(file) > 0;
  photo(c, known && src ? await picture(src) : null, ME[0], ME[1], 214, 262, 0.02, known ? 'Sahan Pramuditha' : 'Who built this?');
  if (!known) {
    c.textAlign = 'center';
    write(c, '?', ME[0], ME[1] + 44, `600 130px ${FONT}`, '#8fa3b3');
    c.textAlign = 'left';
  }
  pins.set('me', [ME[0], ME[1] - 126]);

  // The strings hang a little. They lie on top of the photos and under the notes, so the words stay readable.
  for (const [a, b] of STRINGS) {
    const [p, q] = [pins.get(a), pins.get(b)];
    if (!p || !q) continue;
    const far = Math.hypot(q[0] - p[0], q[1] - p[1]);
    c.save();
    c.shadowColor = 'rgb(20 8 0 / 0.5)';
    c.shadowBlur = 5;
    c.shadowOffsetY = 7;
    c.lineWidth = 4.5;
    c.lineCap = 'round';
    c.strokeStyle = '#c22a1e';
    c.beginPath();
    c.moveTo(...p);
    c.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + far * 0.05, ...q);
    c.stroke();
    c.restore();
  }
  for (const n of NOTES) {
    if (!found[n.of]) continue;
    c.save();
    c.translate(n.at[0], n.at[1]);
    c.rotate(n.at[2]);
    c.shadowColor = 'rgb(30 16 4 / 0.45)';
    c.shadowBlur = 12;
    c.shadowOffsetY = 5;
    c.fillStyle = '#f6e7a6';
    c.font = `700 25px ${TYPED}`;
    const all = lines(c, n.words, 220);
    c.fillRect(-124, -26, 248, 44 + all.length * 31);
    c.shadowColor = 'transparent';
    c.textAlign = 'center';
    all.forEach((l, i) => write(c, l, 0, 30 + i * 31, `700 25px ${TYPED}`));
    c.restore();
  }
  for (const [x, y] of pins.values()) {
    const head = c.createRadialGradient(x - 4, y - 5, 1, x, y, 13);
    head.addColorStop(0, '#ffb9a8');
    head.addColorStop(0.35, '#d8372a');
    head.addColorStop(1, '#7d150d');
    c.save();
    c.shadowColor = 'rgb(20 8 0 / 0.55)';
    c.shadowBlur = 6;
    c.shadowOffsetY = 6;
    c.fillStyle = head;
    c.beginPath();
    c.arc(x, y, 12, 0, 7);
    c.fill();
    c.restore();
  }
  c.textAlign = 'right';
  write(c, `${file.data.number} · sahanpramuditha.com`, W - 74, H - 66, `600 24px ${FONT}`, 'rgb(255 236 204 / 0.85)');
  return canvas;
}

/* ---------- targets and countries, two on a sheet ---------- */

function facts(c: C, rows: [string, string][], x: number, y: number, wide: number, most: number) {
  rows.slice(0, most).forEach(([name, value], i) => {
    const down = y + i * 41;
    write(c, name, x, down, `400 25px ${FONT}`, GREY);
    c.font = `500 27px ${FONT}`;
    write(c, fit(c, value, wide - 165), x + 165, down, `500 27px ${FONT}`);
  });
  return y + Math.min(rows.length, most) * 41;
}
async function pair(file: CaseFile, title: string, no: number, finds: Find[]) {
  const { canvas, c } = sheet(file, title, no);
  await Promise.all(finds.map(async (f, i) => {
    const x = 110 + i * 802;
    const wide = 762;
    photo(c, await picture(f.photo), x + wide / 2, 392, wide - 34, 420, i ? 0.006 : -0.006);
    write(c, f.name, x, 690, `600 42px ${FONT}`);
    const y = facts(c, f.rows, x, 744, wide, 8);
    tell(c, f.text, x, y + 14, wide, 27, INK, Math.max(1, Math.floor((H - 100 - y) / 39)));
  }));
  return canvas;
}

async function land(c: C, name: string, x: number, y: number, w: number, h: number) {
  const rings = await outline(name);
  const main = rings[0] ?? [];
  const lats = main.map((p) => p[0]);
  const slim = Math.cos((((Math.min(...lats) + Math.max(...lats)) / 2) * Math.PI) / 180);
  const xs = main.map((p) => p[1] * slim);
  const [left, right, low, high] = [Math.min(...xs), Math.max(...xs), Math.min(...lats), Math.max(...lats)];
  const k = Math.min((w * 0.8) / (right - left), (h * 0.8) / (high - low));
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.fillStyle = '#12303f';
  c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgb(159 226 255 / 0.14)';
  c.lineWidth = 2;
  for (let i = 1; i < 10; i++) {
    c.strokeRect(x + (w / 10) * i, y - 5, 0, h + 10);
    if (i < 6) c.strokeRect(x - 5, y + (h / 6) * i, w + 10, 0);
  }
  c.translate(x + w / 2 - ((left + right) / 2) * k, y + h / 2 + ((low + high) / 2) * k);
  c.beginPath();
  for (const r of rings) {
    r.forEach((p, i) => (i ? c.lineTo(p[1] * slim * k, -p[0] * k) : c.moveTo(p[1] * slim * k, -p[0] * k)));
    c.closePath();
  }
  c.fillStyle = '#5c8468';
  c.fill();
  c.lineWidth = 3;
  c.strokeStyle = '#9fe2ff';
  c.stroke();
  const town = COUNTRIES.find((x2) => x2.name === name);
  if (town && name !== 'Sri Lanka') {
    c.fillStyle = '#ffd36b';
    c.beginPath();
    c.arc(town.town[1] * slim * k, -town.town[0] * k, 8, 0, 7);
    c.fill();
  }
  c.restore();
}
async function abroad(file: CaseFile, no: number, list: Briefing[]) {
  const { canvas, c } = sheet(file, 'Country briefing', no);
  for (const [i, b] of list.entries()) {
    const x = 110 + i * 802;
    const wide = 762;
    c.save();
    c.shadowColor = 'rgb(30 20 8 / 0.42)';
    c.shadowBlur = 16;
    c.shadowOffsetY = 6;
    c.fillStyle = '#fdfcf8';
    c.fillRect(x, 182, wide, 436);
    c.restore();
    await land(c, b.name, x + 14, 196, wide - 28, 408);
    write(c, b.name, x, 690, `600 42px ${FONT}`);
    const y = facts(c, b.rows, x, 744, wide, 7);
    tell(c, b.text, x, y + 14, wide, 27, INK, Math.max(1, Math.floor((H - 100 - y) / 39)));
  }
  return canvas;
}

/* ---------- the flights ---------- */

/** One field for each place the SR-71 can fly to, with the photo and the stamp of whoever was there. */
async function flights(file: CaseFile, no: number) {
  const [seen, shots] = [stamps(), photos()];
  const { canvas, c } = sheet(file, `SR-71 flight log, ${seen.length} of ${STOPS.length} places`, no);
  const [w, h] = [476, 283];
  await Promise.all(STOPS.map(async (stop, i) => {
    const been = seen.includes(stop.id);
    const shot = shots[stop.id];
    const image = been && shot ? await picture(shot.photo) : null;
    const [x, y] = [110 + (i % 3) * 526, 200 + Math.floor(i / 3) * 460];
    const lean = [-0.012, 0.009, -0.006, 0.011, -0.009, 0.007][i]!;
    if (image) photo(c, image, x + w / 2, y + h / 2, w, h, lean);
    else {
      c.save();
      c.setLineDash([12, 9]);
      c.lineWidth = 3;
      c.strokeStyle = 'rgb(27 34 41 / 0.35)';
      c.strokeRect(x, y, w, h);
      c.restore();
      c.textAlign = 'center';
      write(c, been ? 'No photo taken' : 'Not visited yet', x + w / 2, y + 66, `400 27px ${FONT}`, GREY);
      c.textAlign = 'left';
    }
    write(c, stop.title, x, y + h + 62, `600 34px ${FONT}`, been ? INK : GREY);
    write(c, stop.where, x, y + h + 100, `400 25px ${FONT}`, GREY);
    if (been) stamp(c, ({ aurora: 'Aurora', space: 'Space' }[stop.id as string] ?? stop.name).toUpperCase(), x + w - 92, y + h + 88, 25, -0.09 + i * 0.025, stop.ink, shot ? day(shot.at) : 'SR-71');
  }));
  return canvas;
}

/* ---------- the whole file ---------- */

const twos = <T>(list: T[]) => Array.from({ length: Math.ceil(list.length / 2) }, (_, i) => list.slice(i * 2, i * 2 + 2));

export function sheets(file: CaseFile): Sheet[] {
  const { found, briefings, number, agent } = file.data;
  const all: Sheet[] = [
    { name: 'Cover', says: `Operation Night Eye, file ${number}. Agent ${agent || 'unknown'}, ${file.rank.name}. ${file.targets.length} of ${TARGETS.length} targets found.`, draw: () => cover(file) },
    { name: 'Targets', says: TARGETS.map((t) => (found[t.id] ? `${found[t.id]!.name}: found.` : `Not found yet: ${t.clue}.`)).join(' '), draw: () => overview(file, 1) },
    { name: 'Evidence board', says: `Pinned up: ${file.targets.map((t) => t.name).join(', ') || 'nothing yet'}. Red strings lead to Sahan.`, draw: () => board(file) },
    { name: 'Subject', says: `Subject: Sahan Pramuditha. ${ABOUT.map(([id, name, value]) => `${name}: ${found[id] ? value : 'blacked out.'}`).join(' ')}`, draw: () => subject(file, 3) },
  ];
  const words = (f: Find | Briefing) => `${f.name}. ${f.rows.map((r) => r.join(': ')).join(', ')}. ${f.text}`;
  for (const [title, list] of [['Target file', file.targets.map((t) => found[t.id]!)], ['Other sightings', file.others]] as const) {
    for (const two of twos(list)) {
      const no = all.length;
      all.push({ name: title, says: two.map(words).join(' '), draw: () => pair(file, title, no, two) });
    }
  }
  for (const two of twos(Object.values(briefings).sort((a, b) => a.at - b.at))) {
    const no = all.length;
    all.push({ name: 'Country briefing', says: two.map(words).join(' '), draw: () => abroad(file, no, two) });
  }
  const been = stamps();
  if (been.length) {
    const no = all.length;
    all.push({ name: 'Flight log', says: `Flown to with the SR-71: ${STOPS.filter((s) => been.includes(s.id)).map((s) => s.title).join(', ')}. ${been.length} of ${STOPS.length} places.`, draw: () => flights(file, no) });
  }
  return all;
}

export const asDossier = (pages: HTMLCanvasElement[]) => asPdf(pages, 'Operation Night Eye');
