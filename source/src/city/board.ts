import { asPdf, drawCode } from './pass';
import { cityTime } from './sky';
import { crowd, many } from './crowd/line';
import { askWeather, compass } from './weather';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** The flight board in the terminal, and the boarding pass people can keep. */
export function flightBoard(visit: (id: string) => void) {
  const board = $<HTMLDialogElement>('board');
  const name = $<HTMLInputElement>('pass-name');
  const picture = $<HTMLCanvasElement>('pass');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let turning = 0;
  /** The pass shows Sahan on the way to a full-time role, and not the visitor. */
  let hiring = false;

  const clock = () => {
    const [h, m] = cityTime().text.match(/\d+/g)!.map(Number) as [number, number];
    const pm = /pm/i.test(cityTime().text) && h < 12 ? 12 : /am/i.test(cityTime().text) && h === 12 ? -12 : 0;
    const all = (((h + pm) * 60 + m) % 1440 + 1440) % 1440;
    return `${String(Math.floor(all / 60)).padStart(2, '0')}:${String(all % 60).padStart(2, '0')}`;
  };

  /** Letters turn over one after the other until the words stand there. */
  function flip() {
    cancelAnimationFrame(turning);
    const cells = [...board.querySelectorAll<HTMLElement>('[data-flap]')].map((el, i) => ({ el, i, text: el.dataset.flap! }));
    if (still) return cells.forEach(({ el, text }) => (el.textContent = text));
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const began = performance.now();
    const turn = (now: number) => {
      let done = true;
      cells.forEach(({ el, i, text }) => {
        const shown = (now - began - i * 22) / 34;
        if (shown < text.length) done = false;
        el.textContent = [...text].map((c, at) => (at < shown || c === ' ' ? c : at < shown + 5 ? letters[Math.floor(Math.random() * 36)]! : '\u00a0')).join('');
      });
      if (!done && board.open) turning = requestAnimationFrame(turn);
      else cells.forEach(({ el, text }) => (el.textContent = text));
    };
    turning = requestAnimationFrame(turn);
  }

  /** How many visitors landed here. The letters turn over when the next one arrives. */
  const landed = new Map<string, string>();
  function count() {
    $('arrived').hidden = !crowd.known;
    if (!crowd.known) return;
    $('arrived-you').textContent = `You are passenger ${many(crowd.mine)} today.${__CITY_PREVIEW__ ? ' The numbers are examples in this preview.' : ''}`;
    for (const [id, n] of [['arrived-today', crowd.today], ['arrived-all', crowd.all]] as const) {
      const words = many(n).padStart(4, '0').replace(/^0(?=\d,)/, '');
      const box = $(id);
      if (landed.get(id) === words) continue;
      const before = landed.get(id) ?? '';
      landed.set(id, words);
      box.setAttribute('aria-label', many(n));
      box.replaceChildren(...[...words].map((c, i) => {
        const cell = document.createElement(c === ',' ? 's' : 'i');
        cell.textContent = c;
        if (!still && board.open && c !== ',' && before.at(i - words.length) !== c) cell.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'none' }], { duration: 420, delay: (words.length - i) * 60, easing: 'cubic-bezier(0.3, 1.3, 0.6, 1)', fill: 'backwards' });
        return cell;
      }));
    }
  }
  crowd.changed.add(() => {
    count();
    if (board.open && drawnFor !== crowd.mine) void draw();
  });
  /** The passenger number on the pass that is drawn now. */
  let drawnFor = 0;

  async function draw() {
    drawnFor = crowd.mine;
    await Promise.all(['700 40px', '500 24px'].map((f) => document.fonts.load(`${f} "Hanken Grotesk Variable"`))).catch(() => null);
    const c = picture.getContext('2d')!;
    const [w, h] = [1600, 640];
    picture.width = w;
    picture.height = h;
    const font = (size: number, weight = 700) => (c.font = `${weight} ${size}px "Hanken Grotesk Variable", sans-serif`);
    const say = (text: string, x: number, y: number, size: number, colour: string, weight = 700, room = 900) => {
      font(size, weight);
      while (c.measureText(text).width > room && size > 14) font((size -= 2), weight);
      c.fillStyle = colour;
      c.fillText(text, x, y);
    };
    const [ink, soft, teal] = ['#1c2a30', '#6a7478', '#0f5a63'];
    c.clearRect(0, 0, w, h);
    c.save();
    c.beginPath();
    c.roundRect(0, 0, w, h, 44);
    c.clip();
    c.fillStyle = '#fbf6ea';
    c.fillRect(0, 0, w, h);
    c.fillStyle = teal;
    c.fillRect(0, 0, w, 128);
    // The city's own skyline, faint behind the words
    c.fillStyle = 'rgb(15 90 99 / 0.09)';
    for (let i = 0; i < 26; i++) {
      const tall = 50 + ((i * 73) % 150);
      c.fillRect(i * 44, h - tall, 36, tall);
      if (i % 5 === 2) {
        c.beginPath();
        c.moveTo(i * 44 - 4, h - tall);
        c.lineTo(i * 44 + 18, h - tall - 44);
        c.lineTo(i * 44 + 40, h - tall);
        c.fill();
      }
    }
    c.restore();
    say('SAHAN AIR', 60, 84, 52, '#fffaf0');
    say('Boarding pass', 830, 82, 34, '#e8c67f', 500);
    say('Boarding pass', 1230, 82, 34, '#e8c67f', 500);
    const who = hiring ? 'Sahan Pramuditha' : name.value.trim() || 'A welcome visitor';
    const [from, to] = hiring ? ['Internship', 'Full-time role'] : ['Space', 'Sahan’s city'];
    const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
    const label = (text: string, x: number, y: number) => say(text, x, y, 25, soft, 500);
    label('Passenger', 60, 194);
    say(who, 60, 248, 48, ink, 700, 1010);
    label('From', 60, 326);
    say(from, 60, 392, 66, teal, 700, hiring ? 330 : 240);
    label('To', 560, 326);
    say(to, 560, 392, 66, teal, 700, 540);
    // A plane on its way between the two
    c.strokeStyle = '#c9a860';
    c.lineWidth = 4;
    c.setLineDash([3, 13]);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(hiring ? 412 : 300, 372);
    c.quadraticCurveTo(hiring ? 470 : 405, hiring ? 340 : 316, hiring ? 528 : 510, 372);
    c.stroke();
    c.setLineDash([]);
    c.save();
    c.translate(hiring ? 470 : 405, hiring ? 354 : 344);
    c.scale(hiring ? 1.6 : 1.9, hiring ? 1.6 : 1.9);
    c.fillStyle = '#b8873a';
    c.fill(new Path2D('M20 0c0-1.700-1.800-2.600-4-2.600H7.500L-1.500-15h-4.200l4.600 12.400h-8.400l-3.600-4.700h-3L-13.800 0l-2.300 7.300h3l3.600-4.700h8.400L-5.700 15h4.200L7.500 2.600H16c2.200 0 4-.9 4-2.600z'));
    c.restore();
    const flight = hiring ? 'SP 101' : `SP ${String(new Date().getFullYear())}`;
    const facts: [string, string, number][] = hiring
      ? [['Now', 'Software engineering intern', 60], ['Studying', 'ICT degree, third year', 610]]
      : [['Flight', flight, 60], ['Date', day, 300], ['Gate', '1', 610], ['Seat', '1A, window', 740], ...(crowd.mine ? [['Visitor', `No. ${many(crowd.mine)}`, 980] as [string, string, number]] : [])];
    facts.forEach(([a, b, x]) => {
      label(a, x, 474);
      say(b, x, 518, 36, ink);
    });
    say(hiring ? 'hello@sahanpramuditha.com · sahanpramuditha.com' : 'sahanpramuditha.com', 60, 594, 28, teal, 500);
    // The part people tear off
    c.strokeStyle = '#cdbf9f';
    c.lineWidth = 3;
    c.setLineDash([10, 12]);
    c.beginPath();
    c.moveTo(1160, 128);
    c.lineTo(1160, h);
    c.stroke();
    c.setLineDash([]);
    c.globalCompositeOperation = 'destination-out';
    for (const y of [0, h]) {
      c.beginPath();
      c.arc(1160, y, 26, 0, Math.PI * 2);
      c.fill();
    }
    c.globalCompositeOperation = 'source-over';
    say(who, 1230, 210, 36, ink, 700, 320);
    say(hiring ? 'Now boarding' : 'Space to Sahan’s city', 1230, 258, 27, soft, 500, 320);
    say(hiring ? 'Seat for one, please' : day, 1230, 302, 27, soft, 500);
    drawCode(c, 1230, 330, 224, ink);
    say('Scan to', 1476, 424, 24, soft, 500, 100);
    say('visit me', 1476, 456, 24, soft, 500, 100);
    say(hiring ? flight : `${flight} · 1A`, 1230, 594, 27, soft, 500);
    picture.setAttribute('aria-label', `Boarding pass for ${who}, from ${from.toLowerCase()} to ${to}, with a QR code for sahanpramuditha.com`);
  }

  async function weather() {
    const w = await askWeather();
    $('board-weather').textContent = w.warm === undefined ? 'Sri Lanka time' : `${w.words} in Sri Lanka, ${Math.round(w.warm)}°, wind from the ${compass(w.from)}`;
    $('board-source').hidden = w.warm === undefined;
  }

  name.addEventListener('input', () => void draw());
  $('board-close').addEventListener('click', () => board.close());
  board.addEventListener('click', (e) => e.target === board && board.close());
  const link = $<HTMLAnchorElement>('postcard-link');
  link.addEventListener('click', (e) => {
    const place = /^\/([\w-]+)\/$/.exec(link.getAttribute('href')!)?.[1];
    if (!place) return;
    e.preventDefault();
    board.close();
    visit(place);
  });
  const save = (file: Blob, kind: string) => {
    const to = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: `${hiring ? 'sahan-pramuditha-full-time-role' : 'boarding-pass-sahans-city'}.${kind}` });
    to.click();
    setTimeout(() => URL.revokeObjectURL(to.href), 5000);
  };
  $('pass-image').addEventListener('click', () => picture.toBlob((file) => file && save(file, 'png')));
  $('pass-pdf').addEventListener('click', () => save(asPdf(picture), 'pdf'));

  /* ---------- postcards, and places to go ---------- */

  const card = $('postcard');
  let asked: HTMLElement | null = null;
  const read = (from: HTMLElement | null) => {
    card.hidden = !from;
    board.classList.toggle('is-reading', !!from);
    $('board-body').scrollTop = 0;
    hiring = from?.dataset.hiring !== undefined;
    board.classList.toggle('is-hiring', hiring);
    $('postcard-hire').hidden = !hiring;
    void draw();
    if (from) {
      const to = from.dataset.to!;
      const trip = from.dataset.trip !== undefined;
      const photo = $<HTMLImageElement>('postcard-photo');
      if (from.dataset.photo) photo.src = from.dataset.photo;
      else photo.removeAttribute('src');
      photo.alt = from.dataset.photo ? to : '';
      $('postcard-to').textContent = trip ? to : '';
      $('postcard-title').textContent = trip ? '' : to;
      $('postcard-note').textContent = from.dataset.card!;
      $('postcard-from').textContent = from.dataset.from!;
      link.hidden = !from.dataset.link;
      if (from.dataset.link) {
        link.href = from.dataset.link;
        link.textContent = from.dataset.linkSays!;
        const away = from.dataset.link.startsWith('https:');
        link.target = away ? '_blank' : '';
        link.rel = away ? 'noopener' : '';
      }
      $('postcard-back').focus();
    } else asked?.focus();
    asked = from;
  };
  board.querySelectorAll<HTMLElement>('[data-card]').forEach((b) => b.addEventListener('click', () => read(b)));
  $('postcard-back').addEventListener('click', () => read(null));

  const next = $<HTMLFormElement>('next-form');
  next.addEventListener('submit', (e) => {
    e.preventDefault();
    const place = $<HTMLInputElement>('next-place').value.trim();
    if (place.length < 2) return void ($('next-note').textContent = 'Please write a place first.');
    location.href = `mailto:${next.dataset.mail}?subject=${encodeURIComponent('Where to go next')}&body=${encodeURIComponent(`You should go to ${place}, because `)}`;
    $('next-note').textContent = 'Your email app should open. Tell me why I should go!';
  });

  return {
    /** A line from the airport's speakers. */
    news: (words: string) => void ($('board-news').textContent = words),
    open() {
      if (board.open) return;
      read(null);
      $('next-note').textContent = '';
      $('board-now').textContent = clock();
      landed.clear();
      board.showModal();
      count();
      $('board-body').scrollTop = 0;
      flip();
      void weather();
    },
  };
}
