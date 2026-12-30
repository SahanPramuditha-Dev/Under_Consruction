import type { City } from './city';
import type { Sound } from './sound';
import { cleanLine, cleanName } from './wish';

/** Words a plane writes over the city, or a birthday flight for a friend. */
interface Message {
  /** The words in the sky: a short message, or the friend's name. */
  words: string;
  birthday: boolean;
  from: string;
  line: string;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
/** Smoke can't draw small pictures, so only letters, numbers and signs go up. */
const cleanWords = (text: string) => [...cleanLine(text.replace(/\p{Extended_Pictographic}|\ufe0f/gu, ''))].slice(0, 40).join('').trim();

/** The words are behind the #, so they stay in the browser and never reach a server. */
function linkFor({ words, birthday, from, line }: Message, site: string) {
  const parts = new URLSearchParams({ [birthday ? 'birthday' : 'sky']: words });
  if (from) parts.set('from', from);
  if (birthday && line) parts.set('line', line);
  return `${site}/#${parts.toString().replace(/\+/g, '%20')}`;
}

export function readMessage(hash: string): Message | null {
  const birthday = hash.startsWith('#birthday=');
  if (!birthday && !hash.startsWith('#sky=')) return null;
  const parts = new URLSearchParams(hash.slice(1));
  const words = birthday ? cleanName(parts.get('birthday') ?? '') : cleanWords(parts.get('sky') ?? '');
  return words ? { words, birthday, from: cleanName(parts.get('from') ?? ''), line: birthday ? cleanLine(parts.get('line') ?? '') : '' } : null;
}

interface Options {
  city: City;
  sound: Sound;
  /** Nothing else is open or playing. */
  free(): boolean;
  /** Closes whatever is open and goes back over the city. */
  clear(): void;
}

export function skyMessages({ city, sound, free, clear }: Options) {
  const root = document.documentElement;
  const box = $<HTMLDialogElement>('message');
  const [words, line, from, note] = [$<HTMLInputElement>('message-words'), $<HTMLInputElement>('message-line'), $<HTMLInputElement>('message-from'), $('message-note')];
  const [greeting, stop, copy] = [$('sky-greeting'), $('show-stop'), $('message-copy')];
  const kinds = [...box.querySelectorAll<HTMLInputElement>('[name="message-kind"]')];
  const site = document.body.dataset.site!;
  let playing: Message | null = null;
  let last: Message | null = null;

  /* ---------- in the sky ---------- */

  function play(m: Message) {
    if (playing) return;
    playing = last = m;
    sound.hush(true);
    clear();
    root.classList.add('showing');
    const { birthday, from, line } = m;
    greeting.querySelector('p')!.textContent = birthday ? [line ? `“${line}”` : `Happy birthday, ${m.words}.`, from && `From ${from}`].filter(Boolean).join(' ') : from ? `From ${from}` : '';
    city.startSky({
      words: m.words,
      birthday,
      onTime: (t, plan) => greeting.classList.toggle('is-on', t >= plan.greeting && t < plan.home + 1.5),
      onEnd() {
        playing = null;
        sound.hush(false);
        greeting.classList.remove('is-on');
        root.classList.remove('showing');
      },
    });
    stop.focus({ preventScroll: true });
  }
  stop.addEventListener('click', () => playing && city.stopShow());
  addEventListener('keydown', (e) => e.key === 'Escape' && playing && city.stopShow());
  $('sky-again').addEventListener('click', () => {
    city.stopShow();
    if (last) play(last);
  });

  /* ---------- the form ---------- */

  const birthday = () => kinds.find((k) => k.checked)!.value === 'birthday';
  const say = (text: string, link = false) => {
    note.textContent = text;
    note.classList.toggle('is-said', !!text);
    note.classList.toggle('is-link', link);
  };
  const fresh = () => {
    const party = birthday();
    $('message-ask').textContent = party ? 'Your friend’s name' : 'Your words';
    words.placeholder = party ? 'Their name' : 'Up to 40 letters';
    words.maxLength = party ? 18 : 40;
    words.autocapitalize = party ? 'words' : 'sentences';
    $('message-extra').hidden = !party;
    $('message-title').textContent = party ? 'Send a birthday flight' : 'Write in the sky';
    copy.textContent = 'Copy the link';
    words.removeAttribute('aria-invalid');
    say('');
  };
  const written = (): Message | null => {
    const party = birthday();
    const text = party ? cleanName(words.value) : cleanWords(words.value);
    if (text) return { words: text, birthday: party, from: cleanName(from.value), line: party ? cleanLine(line.value) : '' };
    say(party ? 'Write their name first.' : 'Write a few words first.');
    words.setAttribute('aria-invalid', 'true');
    words.focus();
    return null;
  };
  const open = (party: boolean) => {
    if (playing) city.stopShow();
    clear();
    kinds.forEach((k) => (k.checked = (k.value === 'birthday') === party));
    fresh();
    box.showModal();
    words.focus();
  };
  document.querySelectorAll<HTMLElement>('[data-message]').forEach((b) => b.addEventListener('click', () => open(b.dataset.message === 'birthday')));
  $('sky-write').addEventListener('click', () => open(!!last?.birthday));
  $('message-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => e.target === box && box.close());
  $('message-form').addEventListener('input', fresh);
  $('message-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const m = written();
    if (!m) return;
    box.close();
    play(m);
  });
  copy.addEventListener('click', async () => {
    const m = written();
    if (!m) return;
    const link = linkFor(m, site);
    try {
      await navigator.clipboard.writeText(link);
      copy.textContent = 'Copied';
      say(m.birthday ? `Now send it to ${m.words}.` : 'Now send it to someone.');
    } catch {
      // Some browsers don't let a page copy, so the link is there to be copied by hand
      say(link, true);
      getSelection()?.selectAllChildren(note);
    }
  });
  $('message-whatsapp').addEventListener('click', (e) => {
    const m = written();
    if (!m) return e.preventDefault();
    (e.currentTarget as HTMLAnchorElement).href = `https://wa.me/?text=${encodeURIComponent(`${m.birthday ? `Happy birthday, ${m.words}!` : 'I wrote you something in the sky.'} ${linkFor(m, site)}`)}`;
  });

  /* ---------- a message in the address ---------- */

  let waiting = readMessage(location.hash);
  addEventListener('hashchange', () => (waiting = readMessage(location.hash) ?? waiting));
  const timer = setInterval(() => {
    if (!waiting || !free() || !root.classList.contains('arrived') || document.hidden) return;
    const m = waiting;
    waiting = null;
    play(m);
  }, 700);
  void timer;
}
