import { cleanLine, cleanName } from './wish';

/** What a visitor wants to do one day. It flies along with the rocket and becomes a star of its own. */
export interface Dream {
  words: string;
  from: string;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const cut = (text: string) => [...cleanLine(text)].slice(0, 60).join('').trim();

/** The dream is behind the #, so it stays in the browser and never reaches a server. */
export function dreamLink({ words, from }: Dream, site: string) {
  const parts = new URLSearchParams({ dream: words });
  if (from) parts.set('from', from);
  return `${site}/#${parts.toString().replace(/\+/g, '%20')}`;
}

export function readDream(hash: string): Dream | null {
  if (!hash.startsWith('#dream=')) return null;
  const parts = new URLSearchParams(hash.slice(1));
  const words = cut(parts.get('dream') ?? '');
  return words ? { words, from: cleanName(parts.get('from') ?? '') } : null;
}

/** The question while the rocket waits. It answers with the dream, or with null for a launch without one. */
export function dreamForm() {
  const box = $<HTMLDialogElement>('dream');
  const [words, from, note] = [$<HTMLInputElement>('dream-words'), $<HTMLInputElement>('dream-from'), $('dream-note')];
  let answer: ((dream: Dream | null) => void) | null = null;
  const give = (dream: Dream | null) => {
    const done = answer;
    answer = null;
    if (box.open) box.close();
    done?.(dream);
  };
  $('dream-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const dream = { words: cut(words.value), from: cleanName(from.value) };
    if (dream.words) return give(dream);
    note.textContent = 'Write a few words first, or launch without them.';
    note.classList.add('is-said');
    words.setAttribute('aria-invalid', 'true');
    words.focus();
  });
  words.addEventListener('input', () => {
    note.textContent = '';
    words.removeAttribute('aria-invalid');
  });
  $('dream-skip').addEventListener('click', () => give(null));
  box.addEventListener('close', () => give(null));
  return {
    ask: () => new Promise<Dream | null>((done) => {
      answer = done;
      note.textContent = '';
      box.showModal();
      words.focus();
    }),
    /** Closes it without an answer, when the show was left. */
    drop() {
      answer = null;
      if (box.open) box.close();
    },
  };
}
