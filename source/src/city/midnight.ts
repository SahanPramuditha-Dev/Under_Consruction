import { PRESENTS } from '../christmas';
import type { City } from './city';
import { isChristmas } from './season';
import { cityDay } from './season';
import type { Sound } from './sound';
import { NAME_FONT } from './tale';
import { cleanLine, cleanName, readWish, season, wishLink, type Wish } from './wish';

/** The two midnights the city stays up for, in Sri Lanka, which is always 5 and a half hours ahead. */
const night = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day) - 5.5 * 3600_000;
const DAY = 24 * 3600_000;
/** The countdown shows from this long before midnight. */
const SOON = 5 * 60_000;

type Kind = 'christmas' | 'new-year';
interface Party {
  kind: Kind;
  at: number;
  /** The year that begins, for the new year. */
  year: number;
}

/** The party that is on today or comes next. */
export function party(now = Date.now()): Party {
  const year = new Date(now).getUTCFullYear();
  return [year - 1, year, year + 1]
    .flatMap((y): Party[] => [{ kind: 'christmas', at: night(y, 12, 25), year: y }, { kind: 'new-year', at: night(y + 1, 1, 1), year: y + 1 }])
    .find((p) => now < p.at + DAY)!;
}

const LOOK = {
  christmas: { before: 'Christmas in', words: () => ({ wide: ['Merry Christmas'], tall: ['Merry', 'Christmas'] }), greeting: () => 'Merry Christmas, from Sahan', colours: [0xff4a3d, 0x3ddc84, 0xffc24a, 0x5aa9ff, 0xff6fc3, 0xf4f7ff] },
  'new-year': { before: 'New Year in', words: (year: number) => ({ wide: ['Happy New Year', String(year)], tall: ['Happy', 'New Year', String(year)] }), greeting: (year: number) => `Happy ${year}, from Sahan`, colours: [0xffc24a, 0x5aa9ff, 0xb57bff, 0xf4f7ff, 0x40e0d0, 0xff6fc3] },
} as const;

interface Options {
  city: City;
  sound: Sound;
  /** Whether someone is looking at the whole city, with nothing open. */
  free(): boolean;
  /** Clears the page, and makes it night for the show. */
  clear(night?: boolean): void;
  /** Puts back the time of day the visitor had. */
  restore(): void;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** Everything the page does at Christmas: the countdown, the show, the carol and the presents. */
export function festive({ city, sound, free, clear, restore }: Options) {
  if (!isChristmas()) return;
  const root = document.documentElement;
  const [soon, count, greeting] = [$('soon'), $('count'), $('greeting')];
  let playing: Party | null = null;
  let wish: Wish | null = null;
  const seen = (p: Party) => `${p.kind}-${p.year}`;
  const wasSeen = (p: Party) => {
    try {
      return localStorage.getItem('party') === seen(p);
    } catch {
      return false;
    }
  };

  function play(p: Party, whole: boolean, sent: Wish | null = null) {
    if (playing) return;
    playing = p;
    wish = sent;
    // A wish from a friend doesn't use up the city's own show
    // and neither does watching it ahead of its night
    if (!sent && p.at && Date.now() > p.at - SOON) try {
      localStorage.setItem('party', seen(p));
    } catch {}
    sound.carol(false);
    sound.hush(true);
    clear();
    root.classList.add('showing');
    soon.hidden = true;
    greeting.querySelector('p')!.textContent = sent ? [sent.line ? `“${sent.line}”` : `${hello(sent)}, ${sent.to}.`, sent.from && `From ${sent.from}`].filter(Boolean).join(' ') : LOOK[p.kind].greeting(p.year);
    $('greeting-wish').textContent = sent?.from ? 'Send one back' : 'Send a wish';
    const { wide, tall } = LOOK[p.kind].words(p.year);
    // The name needs the room the year would take
    const lines = p.kind === 'new-year' ? { wide: [sent?.to ?? String(p.year)], tall: [sent?.to ?? String(p.year)] } : sent ? { wide: [wide[0]!, sent.to], tall: [...tall.slice(0, 2), sent.to] } : { wide: [...wide], tall: [...tall] };
    let shown = '';
    let sung = false;
    // At New Year the clock is in the middle, so the numbers go under it
    count.classList.toggle('is-low', p.kind === 'new-year');
    city.startShow({
      kind: p.kind,
      ...(p.kind === 'new-year' ? { before: [sent ? `Happy ${p.year}` : String(p.year - 1)] } : {}),
      words: lines,
      colours: [...LOOK[p.kind].colours],
      whole,
      onTime(t, plan) {
        const number = whole && t < 0 && t >= -10 ? String(Math.ceil(-t)) : '';
        if (number !== shown) {
          shown = number;
          count.textContent = number;
          // Each number comes in fresh
          count.getAnimations().forEach((a) => a.cancel());
          if (number) count.animate([{ opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, offset: 0.22 }, { opacity: 1, scale: 1, offset: 0.7 }, { opacity: 0, scale: 0.86 }], { duration: 1000, easing: 'ease-out', fill: 'forwards' });
        }
        if (!sung && t >= plan.words + 0.8) {
          sung = true;
          sound.chorus(p.kind === 'new-year');
        }
        greeting.classList.toggle('is-on', t >= plan.greeting && t < plan.home + 2);
      },
      onEnd() {
        playing = null;
        wish = null;
        $('greeting-wish').textContent = 'Send a wish';
        sound.hush(false);
        count.textContent = '';
        greeting.classList.remove('is-on');
        root.classList.remove('showing');
        restore();
        look();
      },
    });
    $('show-stop').focus({ preventScroll: true });
  }

  const hello = (w: Wish) => (w.kind === 'christmas' ? 'Merry Christmas' : `Happy ${w.year}`);

  /** A wish is told in one of two ways: by letter, or in fireworks over the whole city. The first is chance, then they take turns, also on a later visit. */
  let last = '';
  try {
    last = localStorage.getItem('wish-told') ?? '';
  } catch {}
  function grant(w: Wish) {
    // Santa has gone home by New Year, so then it is always the fireworks
    if (w.kind === 'new-year') return play({ kind: w.kind, at: 0, year: w.year }, false, w);
    last = last === 'letter' || (!last && Math.random() < 0.5) ? 'fireworks' : 'letter';
    try {
      localStorage.setItem('wish-told', last);
    } catch {}
    if (last === 'letter') void tell(w);
    else play({ kind: w.kind, at: 0, year: w.year }, false, w);
  }

  /* ---------- a wish, told as a story ---------- */
  const [post, envelope, paper, stop] = [$('post'), $('envelope'), $('paper'), $('show-stop')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
  /** Counts the letters, so one that was skipped doesn't go on by itself. */
  let mail = 0;

  async function tell(w: Wish) {
    if (playing) return;
    playing = { kind: w.kind, at: 0, year: w.year };
    wish = w;
    const mine = ++mail;
    const words = hello(w);
    sound.carol(false);
    sound.hush(true);
    clear();
    soon.hidden = true;
    root.classList.add('showing', 'telling');
    $('post-hint').textContent = 'Open your letter';
    envelope.style.transform = '';
    $('envelope-to').textContent = w.to;
    $('envelope-from').textContent = w.from ? `from ${w.from}` : '';
    $('paper-dear').textContent = `Dear ${w.to},`;
    $('paper-line').textContent = w.line || `${words}! Now look up at the sky.`;
    $('paper-from').textContent = w.from || 'A friend';
    greeting.querySelector('p')!.textContent = w.from ? `From ${w.from}` : `${words}, ${w.to}`;
    $('greeting-wish').textContent = w.from ? 'Send one back' : 'Send a wish';
    post.className = 'post';
    post.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    // The name can only be written once its letters are there
    await Promise.race([document.fonts.load(`96px ${NAME_FONT}`, w.to), pause(3000)]).catch(() => null);
    if (mine !== mail) return;
    post.hidden = false;
    envelope.focus({ preventScroll: true });
    let ended = false;
    city.startTale({
      name: w.to,
      words,
      onTime(t, plan) {
        greeting.classList.toggle('is-on', t >= plan.from || (still && t > 0));
        root.classList.toggle('told', t >= plan.buttons || (still && t > 0));
        if (t < plan.buttons || ended) return;
        ended = true;
        stop.textContent = 'Look around the city';
      },
      onEnd() {
        mail++;
        playing = null;
        wish = null;
        post.hidden = true;
        stop.textContent = 'Skip';
        sound.hush(false);
        greeting.classList.remove('is-on');
        root.classList.remove('showing', 'telling', 'told');
        $('greeting-wish').textContent = 'Send a wish';
        restore();
        look();
      },
    });
  }

  /** The letter comes out, stays long enough to be read, and goes up to Santa. A second click sends it at once. */
  let hurry: (() => void) | null = null;
  envelope.addEventListener('click', async () => {
    if (hurry) return hurry();
    if (post.classList.contains('is-open')) return;
    const mine = mail;
    post.classList.add('is-open');
    $('post-hint').textContent = '';
    if (!sound.on) $('sound').click();
    sound.serenade();
    const read = 2600 + paper.textContent!.length * 45;
    await Promise.race([pause(read), new Promise<void>((r) => setTimeout(() => (hurry = r), 900))]);
    hurry = null;
    if (mine !== mail) return;
    post.classList.replace('is-open', 'is-closed');
    await pause(still ? 0 : 750);
    if (mine !== mail) return;
    city.sendLetter();
    const from = envelope.getBoundingClientRect();
    const began = performance.now();
    const fly = (now: number) => {
      if (mine !== mail) return;
      const u = still ? 1 : Math.min(1, (now - began) / 1500);
      const k = u * u * (3 - 2 * u);
      const { x, y } = city.santaOnScreen();
      const [dx, dy] = [x - (from.left + from.width / 2), y - (from.top + from.height / 2)];
      envelope.style.transform = `translate(${dx * k}px, ${dy * k - Math.sin(k * Math.PI) * 60}px) rotate(${k * 14}deg) scale(${1 - 0.93 * k})`;
      if (u < 1) return void requestAnimationFrame(fly);
      post.hidden = true;
      envelope.style.transform = '';
      stop.focus({ preventScroll: true });
    };
    requestAnimationFrame(fly);
  });
  stop.addEventListener('click', () => city.stopShow());
  addEventListener('keydown', (e) => e.key === 'Escape' && playing && city.stopShow());

  /** Once a second: is it nearly midnight, is it midnight, or did it pass today? */
  let missed: Party | null = null;
  let arriving = false;
  function look() {
    if (playing) return;
    if (waiting) {
      // It goes before everything else, but not over the flight in
      if (!free() || !root.classList.contains('arrived') || document.hidden) return;
      const w = waiting;
      waiting = null;
      return void setTimeout(() => free() && !playing && grant(w), 900);
    }
    const now = Date.now();
    const p = party(now);
    const left = p.at - now;
    const today = left <= 0;
    // The numbers from ten to one are part of the show, so it starts before midnight
    if (left <= 10_000 && left > 0 && !document.hidden) {
      if (free()) return play(p, true);
      missed = p;
    }
    const late = missed && today && !free();
    soon.hidden = root.classList.contains('opening') || !((left > 0 && left <= SOON) || late);
    if (!soon.hidden) {
      const s = Math.ceil(left / 1000);
      $('soon-text').textContent = left > 0 ? `${LOOK[p.kind].before} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'It’s midnight';
      $('soon-watch').hidden = free();
      $('soon-watch').textContent = left > 0 ? 'Watch from the city' : 'See the fireworks';
    }
    // Everyone who comes later that day sees it once
    if (today && !wasSeen(p) && !arriving && free() && root.classList.contains('arrived') && !root.classList.contains('opening') && !document.hidden) {
      arriving = true;
      setTimeout(() => {
        arriving = false;
        missed = null;
        if (free() && !playing) play(p, false);
      }, 2200);
    }
  }
  $('soon-watch').addEventListener('click', () => {
    const p = missed;
    missed = null;
    clear();
    if (p && Date.now() > p.at) play(p, false);
    look();
  });
  const chosen = (kind: Kind) => {
    const p = party();
    if (p.kind === kind) return p;
    const { year, month } = cityDay();
    // In January the new year has just begun
    return { kind, at: 0, year: kind === 'new-year' && month !== 1 ? year + 1 : year };
  };
  $('again').addEventListener('click', () => play(chosen('christmas'), true));
  $('again-new-year').addEventListener('click', () => play(chosen('new-year'), true));
  $('greeting-again').addEventListener('click', () => {
    const [p, sent] = [playing, wish];
    city.stopShow();
    if (sent) grant(sent);
    else if (p) play(p, false);
  });

  /* ---------- a wish for a friend ---------- */
  const box = $<HTMLDialogElement>('wish');
  const [to, from, own, note] = [$<HTMLInputElement>('wish-to'), $<HTMLInputElement>('wish-from'), $<HTMLTextAreaElement>('wish-line'), $('wish-note')];
  const [letter, copy] = [$('wish-letter'), $('wish-copy')];
  /** Under the letter: how it will arrive, or what just happened. */
  const say = (text = '') => {
    note.textContent = text || (season().kind === 'christmas' ? 'It arrives as a letter from Santa or in fireworks.' : 'It arrives in the New Year fireworks.');
    note.classList.toggle('is-said', !!text);
    note.classList.remove('is-link');
  };
  const fresh = () => {
    letter.classList.remove('is-sealed');
    copy.textContent = 'Copy the link';
    to.removeAttribute('aria-invalid');
    say();
  };
  const written = (): Wish | null => {
    const name = cleanName(to.value);
    if (!name) {
      say('Write their name first.');
      to.setAttribute('aria-invalid', 'true');
      to.focus();
    }
    return name ? { to: name, from: cleanName(from.value), line: cleanLine(own.value), ...season() } : null;
  };
  document.querySelectorAll('[data-wish]').forEach((b) => b.addEventListener('click', () => {
    // An answer goes back to whoever sent the wish
    const answer = playing && wish;
    if (playing) city.stopShow();
    clear(false);
    if (answer) [to.value, from.value] = [answer.from, answer.to];
    const now = season();
    own.placeholder = `${now.kind === 'christmas' ? 'Merry Christmas' : `Happy ${now.year}`}! Or write a line of your own.`;
    fresh();
    box.showModal();
    to.focus();
  }));
  $('wish-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => e.target === box && box.close());
  $('wish-form').addEventListener('input', () => {
    if (/\n/.test(own.value)) own.value = own.value.replace(/\s*\n\s*/g, ' ');
    fresh();
  });
  own.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    from.focus();
  });
  $('wish-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const w = written();
    if (!w) return;
    const link = wishLink(w, document.body.dataset.site!);
    try {
      await navigator.clipboard.writeText(link);
      letter.classList.add('is-sealed');
      copy.textContent = 'Copied';
      say(`Now send it to ${w.to}.`);
    } catch {
      // Some browsers don't let a page copy, so the link is there to be copied by hand
      say(link);
      note.classList.add('is-link');
      getSelection()?.selectAllChildren(note);
    }
  });
  $('wish-whatsapp').addEventListener('click', (e) => {
    const w = written();
    if (!w) return e.preventDefault();
    (e.currentTarget as HTMLAnchorElement).href = `https://wa.me/?text=${encodeURIComponent(`${w.kind === 'christmas' ? 'Merry Christmas' : 'Happy New Year'}, ${w.to}! ${wishLink(w, document.body.dataset.site!)}`)}`;
  });
  $('wish-see').addEventListener('click', () => {
    const w = written();
    if (!w) return;
    box.close();
    grant(w);
  });

  /** A wish in the address plays once the city is there. */
  let waiting = readWish(location.hash);
  addEventListener('hashchange', () => (waiting = readWish(location.hash) ?? waiting));
  setInterval(look, 500);
  look();

  /* ---------- the carol ---------- */
  const song = $('carol');
  const sing = () => {
    sound.carol(!sound.singing, () => (song.textContent = 'Play “Silent Night”'));
    song.textContent = sound.singing ? 'Stop the music' : 'Play “Silent Night”';
  };
  song.addEventListener('click', sing);

  /* ---------- the presents ---------- */
  const { month, day } = cityDay();
  const today = month === 12 ? Math.min(25, day) : 25;
  let at = today;
  const line = $('present');
  const unwrap = (n: number) => {
    at = n;
    city.openGift();
    line.hidden = false;
    $('present-day').textContent = `${n} December`;
    $('present-text').textContent = PRESENTS[n - 1]!;
    $('present-open').textContent = n > 1 ? 'Open the one before' : 'Back to today’s';
    line.getAnimations().forEach((a) => a.cancel());
    line.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 700, easing: 'ease-out' });
  };
  const next = () => unwrap(line.hidden ? today : at > 1 ? at - 1 : today);
  $('present-open').addEventListener('click', next);

  return {
    sing,
    unwrap: next,
    /** Leaving the square ends the music and wraps the present again. */
    leave() {
      if (sound.singing) sing();
      line.hidden = true;
      $('present-open').textContent = 'Open today’s present';
    },
    get playing() {
      return !!playing;
    },
  };
}
