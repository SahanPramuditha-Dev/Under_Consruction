import { type Board, LONGEST, MARKS, NOTHING, SECTIONS, type Section, stars } from '../../cafe';
import type { City, Inset } from '../city';
import type { Sound } from '../sound';
import type { Drink } from './drinks';
import type { CafeHit } from './front';
import { notes, voted } from './notes';
import { NEEDLE } from './records';
import { tvSet } from './television';
import { type RecordId, RECORDS } from './tunes';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
/** After this long without a touch the words make room for the view. */
const CALM = 9000;

type At = 'out' | 'counter' | 'making' | 'seat' | 'window' | 'paper' | 'records' | 'tv' | 'board' | Section | 'pin';
/** What the table says when a drink arrives. */
const ARRIVES: Record<Drink, string> = { latte: 'Your latte. Careful, it is hot.', iced: 'Your iced coffee. Stir it before the first sip.', tea: 'Your Ceylon tea. No hurry.' };

export interface CafeVisit {
  click(what: CafeHit | null): void;
  /** The page shows the coffee shop now, or something else. */
  at(here: boolean): void;
  enter(): void;
  /** Straight to the notice board, from anywhere in the city. */
  board(section?: Section): void;
  /** One step back: from the notes to the board, to the seat, and to the street. Says whether there was one. */
  back(): boolean;
  /** Looks whether there are reviews, for the link in the shop. */
  reviews(): void;
  inset(): Inset | null;
  /** The city is there: the notes can hang on the board. */
  ready(): void;
}

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, words = '', name = '') => {
  const el = document.createElement(tag);
  if (words) el.textContent = words;
  if (name) el.className = name;
  return el;
};
const when = (at: number) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', year: 'numeric' }).format(at);

/** The coffee shop on the page: the way in, a cup of coffee, the rain, and the notes on the board. */
export function cafeVisit(o: { city: () => City | null; sound: Sound; still: boolean; inset: () => Inset; letter: () => void; article: () => string | null }): CafeVisit | null {
  if (!document.getElementById('cafe-bar')) return null;
  const root = document.documentElement;
  const [card, pin] = [$('notes-card'), $('pin-card')];
  /** The words and buttons for every spot in the room. */
  const bars = { counter: $('counter-bar'), making: $('making-bar'), seat: $('cafe-bar'), window: $('window-bar'), paper: $('paper-bar'), records: $('records-bar'), tv: $('tv-bar'), board: $('board-bar') };
  const says = $('cafe-says');
  const [list, order, rain] = [$('notes-list'), $<HTMLButtonElement>('cafe-order'), $<HTMLButtonElement>('cafe-rain')];
  const form = $<HTMLFormElement>('pin-form');
  const words = $<HTMLTextAreaElement>('pin-words');
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-section]')];
  let here = false;
  let at: At = 'out';
  /** Someone asked for the board before the camera got to the coffee shop. */
  let wants: Section | 'board' | null = null;
  let board: Board = NOTHING;
  let asked = false;
  /** What is on the table, and how much of it is left. */
  let cup: { drink: Drink; left: number } | null = null;
  let made = 0;
  let record: RecordId = 'piano';
  let paused = false;
  let own: File | undefined;
  let wet = false;
  let section: Section = 'comments';
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (ms: number, then: () => void) => {
    const t = setTimeout(() => (timers.delete(t), then()), ms);
    timers.add(t);
  };

  /* ---------- the notes ---------- */

  async function fetchNotes(again = false) {
    if (asked && !again) return;
    asked = true;
    board = await notes.all();
    document.querySelectorAll<HTMLElement>('[data-reviews]').forEach((a) => (a.hidden = !board.reviews.length));
    // The typeface of the page is on the board as well
    await document.fonts.load('700 36px "Hanken Grotesk Variable"').catch(() => null);
    o.city()?.hangNotes(board);
    fill();
  }

  async function vote(what: string, button: HTMLButtonElement) {
    button.disabled = true;
    if (!(await notes.vote(what))) {
      button.disabled = false;
      return;
    }
    o.sound.pin();
    // The count goes up at once. The next visitor gets it from the Worker
    const idea = board.ideas.find((i) => i.id === what);
    if (idea) idea.votes++;
    const choice = board.question.choices.find((c) => `${board.question.id}/${c.id}` === what);
    if (choice) choice.votes++;
    o.city()?.hangNotes(board);
    fill();
    list.focus({ preventScroll: true });
  }

  const foot = (n: { name: string; at: number }) => {
    const p = make('p', '', 'note-by');
    p.append(make('b', n.name), ` ${when(n.at)}`);
    return p;
  };
  const answered = (words: string) => {
    const p = make('p', '', 'note-answer');
    p.append(make('b', 'Sahan'), ` ${words}`);
    return p;
  };

  /** Everything in one part of the board, as text that can be read on any screen. */
  function fill() {
    const mine = voted();
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.section === section)));
    const { name, empty } = SECTIONS.find((s) => s.id === section)!;
    $('notes-title').textContent = name;
    list.replaceChildren();
    if (section === 'question') {
      const { question: q } = board;
      const answeredBefore = q.choices.some((c) => mine.includes(`${q.id}/${c.id}`));
      const total = Math.max(1, ...q.choices.map((c) => c.votes));
      const box = make('div', '', 'poll');
      box.append(make('p', q.text, 'poll-asks'));
      for (const c of q.choices) {
        const id = `${q.id}/${c.id}`;
        const b = make('button', '', 'poll-choice');
        b.type = 'button';
        b.style.setProperty('--share', `${(c.votes / total) * 100}%`);
        b.append(make('span', c.words), make('b', String(c.votes)));
        if (mine.includes(id)) b.classList.add('is-mine');
        b.disabled = answeredBefore;
        b.addEventListener('click', () => void vote(id, b));
        box.append(b);
      }
      box.append(make('p', answeredBefore ? 'Thank you, your vote is counted.' : 'Pick one. You have one vote.', 'poll-note'));
      list.append(box);
    }
    if (section === 'comments') for (const n of board.comments) {
      const el = make('article', '', 'note');
      el.append(make('p', n.words), foot(n));
      if (n.answer) el.append(answered(n.answer));
      list.append(el);
    }
    if (section === 'ideas') for (const n of board.ideas) {
      const el = make('article', '', 'note');
      el.append(make('p', n.words), foot(n));
      const row = make('p', '', 'note-votes');
      const b = make('button', mine.includes(n.id) ? 'You voted' : 'Vote for this');
      b.type = 'button';
      b.setAttribute('aria-label', `${b.textContent}: ${n.words}`);
      b.disabled = mine.includes(n.id);
      b.addEventListener('click', () => void vote(n.id, b));
      row.append(make('span', n.votes === 1 ? '1 vote' : `${n.votes} votes`));
      if (n.mark) row.append(make('span', MARKS[n.mark], 'note-mark'));
      if (n.mark !== 'built') row.append(b);
      el.append(row);
      list.append(el);
    }
    if (section === 'reviews') for (const n of board.reviews) {
      const el = make('article', '', 'note');
      const s = make('p', stars(n.stars), 'note-stars');
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', `${n.stars} out of 5 stars`);
      el.append(s, make('p', n.words));
      const by = make('p', '', 'note-by');
      by.append(make('b', n.name), ` ${[n.business, n.built, when(n.at)].filter(Boolean).join(', ')}`);
      el.append(by);
      if (n.answer) el.append(answered(n.answer));
      list.append(el);
    }
    if (!list.childElementCount) list.append(make('p', empty, 'note-empty'));
    // Only customers write reviews, so there is nothing to pin there
    $('notes-pin').hidden = section === 'reviews' || section === 'question';
  }

  /* ---------- moving around ---------- */

  function dress(to: At) {
    at = to;
    for (const [name, bar] of Object.entries(bars)) bar.hidden = name !== to;
    card.hidden = !SECTIONS.some((s) => s.id === to);
    pin.hidden = to !== 'pin';
    root.classList.toggle('in-cafe', to !== 'out');
    root.classList.toggle('reading-notes', !card.hidden || !pin.hidden);
    root.classList.toggle('drawing', to === 'window');
    if (to === 'seat') order.textContent = !cup ? 'Order a drink' : cup.left > 0.05 ? 'Take a sip' : 'Order another';
    stir();
  }

  /** The words for the next spot come once the feet are there. */
  let trip = 0;
  function going(then: () => void) {
    const mine = ++trip;
    root.classList.add('walking');
    return () => {
      if (mine !== trip) return;
      root.classList.remove('walking');
      then();
    };
  }

  function turn(to: Exclude<At, 'out' | 'making' | 'paper'>, focus = true) {
    const before = at;
    if (before === 'window') o.city()?.fogWindow(false);
    if (before === 'paper') o.city()?.holdPaper(false);
    quiet();
    if (SECTIONS.some((s) => s.id === to)) {
      section = to as Section;
      fill();
      list.scrollTop = 0;
    }
    dress(to);
    const there = going(() => {
      if (to === 'seat') rest();
      if (to === 'window') o.city()?.fogWindow(true);
      if (to === 'tv') tv.open();
      if (!focus) return;
      const first = { counter: bars.counter.querySelector('button')!, seat: order, window: $('window-done'), records: $('records-seat'), board: $('board-pin'), pin: words }[to as string] ?? (to === 'tv' ? null : $('notes-title'));
      // A phone would open its keyboard over the form at once
      if (to === 'pin' && matchMedia('(pointer: coarse)').matches) $('pin-title').focus({ preventScroll: true });
      else first?.focus({ preventScroll: true });
    });
    if (to !== 'tv') tv.aside(to === 'seat' || to === 'window' || to === 'records');
    o.city()?.cafeTo(to === 'pin' ? (kind() === 'idea' ? 'ideas' : 'comments') : to, o.inset(), there);
  }

  function enter(to: Section | 'board' | null = null) {
    const city = o.city();
    if (!here || at !== 'out' || !city) return;
    wants = null;
    void fetchNotes();
    dress(to ? 'board' : 'counter');
    root.classList.add('entering');
    city.spinRecord(record, true);
    city.liftNeedle(paused);
    sayRecord();
    city.enterCafe(to ? 'board' : 'counter', o.inset(), (there) => {
      root.classList.remove('entering');
      if (!there) return reset();
      if (to && to !== 'board') turn(to);
      else (to ? $('board-pin') : bars.counter.querySelector('button')!).focus({ preventScroll: true });
      stir();
    });
  }

  function reset() {
    quiet();
    trip++;
    timers.forEach(clearTimeout);
    timers.clear();
    if (at !== 'out' || cup) o.city()?.clearTable();
    cup = null;
    tv.off();
    says.textContent = 'Take a seat. There is no hurry here.';
    if (wet) letItRain(false);
    touchedRain = false;
    dress('out');
    root.classList.remove('entering', 'walking', 'cafe-calm');
    form.hidden = false;
    $('pin-done').hidden = true;
  }

  function leave() {
    if (at === 'window') o.city()?.fogWindow(false);
    reset();
    o.city()?.leaveCafe(o.inset());
    $('cafe-enter').focus({ preventScroll: true });
  }

  /* ---------- a quiet seat ---------- */

  let resting: ReturnType<typeof setTimeout> | undefined;
  /** Any movement brings the words back. After a while without one they fade. */
  function stir() {
    clearTimeout(resting);
    root.classList.remove('cafe-calm');
    if (at === 'seat') resting = setTimeout(() => at === 'seat' && root.classList.add('cafe-calm'), CALM);
  }
  for (const type of ['pointermove', 'pointerdown', 'keydown', 'wheel', 'focusin'] as const) addEventListener(type, () => at !== 'out' && stir(), { passive: true });

  /** To the counter, where the drink is made, and to the seat with it. */
  function make_(drink: Drink) {
    const city = o.city();
    if (!city || at !== 'counter') return;
    quiet();
    cup = null;
    dress('making');
    $('making-says').textContent = '';
    const mine = ++trip;
    const skip = $('making-skip');
    skip.hidden = false;
    skip.focus({ preventScroll: true });
    const done = () => {
      if (mine !== trip) return;
      cup = { drink, left: 1 };
      says.textContent = ARRIVES[drink];
      dress('seat');
      rest();
      order.focus({ preventScroll: true });
    };
    const ready = () => {
      skip.hidden = true;
      $('making-says').textContent = 'And now to the window.';
    };
    const n = made++;
    skip.onclick = () => {
      ready();
      city.hurryDrink(drink, n % 2, { made: ready, done });
    };
    city.makeDrink(drink, n % 2, o.inset(), { says: (words) => ($('making-says').textContent = words), made: ready, done });
  }

  /** The gold button at the seat: a drink first, then sip by sip. */
  function sip() {
    if (at !== 'seat') return;
    if (!cup || cup.left <= 0.05) return turn('counter');
    const left = o.city()?.tasteDrink('sip');
    if (left === null || left === undefined) return;
    cup.left = left;
    later(o.still ? 0 : 3000, () => {
      if (at !== 'seat' || !cup) return;
      says.textContent = left <= 0.05 ? 'All gone. That was good.' : left > 0.5 ? (cup.drink === 'iced' ? 'Nice and cold.' : 'Still warm.') : 'No hurry.';
      dress('seat');
    });
  }
  function read(on: boolean) {
    quiet();
    if (!on) {
      o.city()?.holdPaper(false);
      dress('seat');
      return rest();
    }
    const to = o.article();
    const link = $<HTMLAnchorElement>('paper-read');
    if (to) link.href = to;
    link.textContent = to ? 'Read the top story' : 'Go to the paper';
    dress('paper');
    o.city()?.holdPaper(true);
    link.focus({ preventScroll: true });
  }

  /* ---------- small surprises ---------- */

  let touchedRain = false;
  let surprises: ReturnType<typeof setTimeout>[] = [];
  function quiet() {
    surprises.forEach(clearTimeout);
    surprises = [];
  }
  /** Someone sits by the window. While they stay, the room lives a little by itself. */
  function rest() {
    quiet();
    const soon = (s: number, then: () => void) => surprises.push(setTimeout(() => at === 'seat' && !document.hidden && then(), s * 1000));
    if (o.still) return;
    soon(9, () => o.city()?.dimCafe(!!o.city()?.darkOutside));
    soon(38, () => o.city()?.breeze());
    // One shower for those who stay, unless they choose the weather themselves
    if (!touchedRain && !wet && !o.city()?.rains) soon(75, () => {
      if (touchedRain) return;
      touchedRain = true;
      letItRain(true);
      says.textContent = 'It started to rain. Good that you are inside.';
      stir();
      later(80_000, () => wet && !chosen && letItRain(false));
    });
  }

  let chosen = false;
  function letItRain(on: boolean) {
    wet = on;
    rain.setAttribute('aria-pressed', String(on));
    rain.textContent = on ? 'Stop the rain' : 'Let it rain';
    o.city()?.rainAtCafe(on);
  }

  /* ---------- music ---------- */

  const pause = $<HTMLButtonElement>('records-pause');
  const file = $<HTMLInputElement>('own-song');
  let needle: ReturnType<typeof setTimeout> | undefined;
  function sayRecord() {
    const r = RECORDS.find((x) => x.id === record)!;
    $('records-says').textContent = tv.on ? 'The TV is playing. Pick a record to switch back.' : paused ? `${r.name} is paused.` : record === 'own' && own ? `Now playing: ${own.name.replace(/\.[^.]+$/, '')}` : `Now playing: ${r.name}`;
    pause.textContent = paused ? 'Play the music' : 'Pause the music';
    pause.hidden = tv.on;
    document.querySelectorAll<HTMLElement>('[data-record]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.record === record)));
  }
  /** Puts a record on. The old one fades, and the new one starts when its needle is down. */
  function play(id: RecordId, song?: File) {
    if (id === 'own' && !song) return file.click();
    if (id === record && !song) return tv.on ? tv.off() : hold(!paused);
    record = id;
    paused = false;
    own = song;
    const wasOn = tv.on;
    if (wasOn) tv.off();
    o.city()?.liftNeedle(false);
    o.city()?.spinRecord(id);
    o.sound.needle(false);
    o.sound.playRecord(null);
    clearTimeout(needle);
    needle = setTimeout(() => {
      if (tv.on || paused) return;
      o.sound.needle(true);
      o.sound.playRecord(id, song);
    }, o.still ? 0 : NEEDLE * 1000);
    sayRecord();
  }
  function hold(on: boolean) {
    paused = on;
    clearTimeout(needle);
    o.city()?.liftNeedle(on || tv.on);
    o.sound.needle(!on);
    o.sound.playRecord(on || tv.on ? null : record, own);
    sayRecord();
  }
  file.addEventListener('change', () => {
    const song = file.files?.[0];
    file.value = '';
    if (song) play('own', song);
  });
  /** YouTube songs. While one plays, the record waits. */
  const tv = tvSet({
    screen: () => o.city()!.tvScreen(),
    playing(on) {
      clearTimeout(needle);
      o.city()?.liftNeedle(on || paused);
      o.sound.playRecord(on || paused ? null : record, own);
      sayRecord();
    },
  });

  /* ---------- pinning a note ---------- */

  const kinds = [...form.querySelectorAll<HTMLInputElement>('[name="kind"]')];
  const kind = () => kinds.find((k) => k.checked)!.value as 'comment' | 'idea';
  function count() {
    const most = LONGEST[kind()];
    const left = most - words.value.length;
    words.maxLength = most;
    $('pin-left').textContent = left < 0 ? `${-left} too many` : left < 60 ? `${left} left` : '';
    words.placeholder = kind() === 'idea' ? 'What should the city have?' : 'What did you think?';
  }
  function say(text: string, field?: HTMLElement) {
    $('pin-note').textContent = text;
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    field?.setAttribute('aria-invalid', 'true');
    field?.focus();
  }
  function write(as?: 'comment' | 'idea') {
    if (as) kinds.forEach((k) => (k.checked = k.value === as));
    form.hidden = false;
    $('pin-done').hidden = true;
    say('');
    count();
    // On the plain page the notes and the form stay under each other
    if (flat) return words.focus();
    turn('pin');
  }
  kinds.forEach((k) => k.addEventListener('change', () => {
    count();
    if (at === 'pin') o.city()?.cafeTo(kind() === 'idea' ? 'ideas' : 'comments', o.inset());
  }));
  words.addEventListener('input', count);
  form.addEventListener('input', (e) => (e.target as HTMLElement).hasAttribute('aria-invalid') && say(''));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const send = $<HTMLButtonElement>('pin-send');
    if (send.disabled) return;
    const name = $<HTMLInputElement>('pin-name');
    const note = { kind: kind(), words: words.value.trim(), name: name.value.trim(), website: (form.elements.namedItem('website') as HTMLInputElement).value };
    if (note.words.length < 3) return say('Please write a few words first.', words);
    if (note.words.length > LONGEST[note.kind]) return say(`An idea fits in ${LONGEST[note.kind]} letters. Could you make it shorter?`, words);
    if (/https?:|www\.|\b[\w-]+\.(com|net|org|lk|io|ru|xyz|shop|info)\b/i.test(note.words)) return say('Notes can’t have web addresses in them.', words);
    if ((note.words.match(/\d/g) ?? []).length >= 7) return say('Please leave out phone numbers and other long numbers. Everyone can read the board.', words);
    if (!note.name) return say('Please add your first name.', name);
    send.disabled = true;
    send.textContent = 'Pinning…';
    const result = await notes.pin(note);
    send.disabled = false;
    send.textContent = 'Pin it';
    if (!result.ok) return say(result.why);
    form.reset();
    form.hidden = true;
    say('');
    $('pin-done').hidden = false;
    $('pin-done').focus({ preventScroll: true });
    o.sound.pin();
  });

  /* ---------- buttons ---------- */

  $('cafe-enter').addEventListener('click', () => enter());
  document.querySelectorAll<HTMLElement>('[data-drink]').forEach((b) => b.addEventListener('click', () => make_(b.dataset.drink as Drink)));
  $('counter-seat').addEventListener('click', () => turn('seat'));
  order.addEventListener('click', sip);
  $('cafe-music').addEventListener('click', () => turn('records'));
  $('window-done').addEventListener('click', () => turn('seat'));
  $('window-wipe').addEventListener('click', () => o.city()?.wipeWindow());
  $('paper-down').addEventListener('click', () => read(false));
  $('records-seat').addEventListener('click', () => turn('seat'));
  $('records-tv').addEventListener('click', () => turn('tv'));
  pause.addEventListener('click', () => hold(!paused));
  document.querySelectorAll<HTMLElement>('[data-record]').forEach((b) => b.addEventListener('click', () => play(b.dataset.record as RecordId)));
  $('tv-seat').addEventListener('click', () => turn('seat'));
  $('tv-off').addEventListener('click', () => {
    tv.off();
    turn('records');
  });
  $('cafe-board').addEventListener('click', () => turn('board'));
  rain.addEventListener('click', () => {
    touchedRain = chosen = true;
    letItRain(!wet);
  });
  $('cafe-leave').addEventListener('click', leave);
  $('board-pin').addEventListener('click', () => write());
  $('board-read').addEventListener('click', () => turn('comments'));
  $('board-seat').addEventListener('click', () => turn('seat'));
  $('notes-back').addEventListener('click', () => turn('board'));
  $('notes-pin').addEventListener('click', () => write(section === 'ideas' ? 'idea' : 'comment'));
  $('pin-back').addEventListener('click', () => (flat ? undefined : turn('board')));
  $('pin-more').addEventListener('click', () => write());
  $('pin-letter').addEventListener('click', () => {
    o.letter();
  });
  tabs.forEach((t) => t.addEventListener('click', () => {
    if (!flat) return turn(t.dataset.section as Section, false);
    section = t.dataset.section as Section;
    fill();
  }));

  /* ---------- without the 3D city ---------- */

  // The same notes and the same form, as part of the page
  const flat = root.classList.contains('no3d');
  if (flat) {
    $('cafe-plain').replaceChildren(card, pin);
    card.hidden = pin.hidden = false;
    $('notes-back').hidden = $('pin-back').hidden = true;
    count();
  }

  return {
    click(what) {
      if (at === 'out') return enter();
      if (at === 'making' || at === 'window' || root.classList.contains('walking')) return;
      if (at === 'paper') return read(false);
      if (what === 'door' || what === null) return SECTIONS.some((s) => s.id === at) || at === 'pin' ? turn('board') : undefined;
      if (typeof what === 'object') return play(what.record);
      if (at === 'records' && what === 'player') return hold(!paused);
      if (what === 'tv') return at === 'tv' ? undefined : turn('tv');
      if (what === 'player') return turn('records');
      if (at === 'seat' && what === 'cup') return cup && cup.left > 0.05 ? sip() : undefined;
      if (at === 'seat' && what === 'spoon') return void o.city()?.tasteDrink('stir');
      if (at === 'seat' && what === 'paper') return read(true);
      if (at === 'seat' && what === 'window') return turn('window');
      if (at === 'seat' && what === 'counter') return turn('counter');
      if (what === 'board' ? at !== 'board' : SECTIONS.some((s) => s.id === what)) turn(what as Section | 'board');
    },
    at(is) {
      if (is && flat) void fetchNotes();
      if (here === is) return;
      here = is;
      if (!is) {
        wants = null;
        reset();
      } else void fetchNotes();
    },
    enter: () => enter(),
    reviews: () => void fetchNotes(),
    board(to) {
      if (at !== 'out') return turn(to ?? 'board');
      if (flat) return card.scrollIntoView();
      wants = to ?? 'board';
      // The camera is on its way to the building, and goes on from there
      later(o.still ? 0 : 1500, () => wants && enter(wants));
    },
    back() {
      if (at === 'out' || flat) return false;
      if (at === 'pin' || SECTIONS.some((s) => s.id === at)) turn('board');
      else if (at === 'paper') read(false);
      else if (at === 'making') $('making-skip').click();
      else if (at === 'seat' || at === 'counter') leave();
      else turn('seat');
      return true;
    },
    inset() {
      if (at === 'out' || flat) return null;
      const paper = !card.hidden ? card : !pin.hidden ? pin : null;
      if (paper && innerWidth > 760) return { left: 0, right: innerWidth - paper.getBoundingClientRect().left, bottom: 0 };
      if (paper) return { left: 0, right: 0, bottom: Math.max(0, innerHeight - paper.getBoundingClientRect().top) };
      return { left: 0, right: 0, bottom: at === 'board' || at === 'records' || at === 'tv' ? innerHeight - bars[at].getBoundingClientRect().top : 0 };
    },
    ready() {
      if (asked) o.city()?.hangNotes(board);
      else if (here) void fetchNotes();
      // A link to the board itself, such as /coffee-shop/#board
      const to = location.hash.slice(1);
      if (here && (to === 'board' || SECTIONS.some((s) => s.id === to))) this.board(to === 'board' ? undefined : (to as Section));
    },
  };
}
