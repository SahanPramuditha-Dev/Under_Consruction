import { PIN } from '../lair';
import type { City } from './city';
import type { Sound } from './sound';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** The keypad on the hatch of the secret lair. It is a game: whoever reads the code of the site can find the PIN. */
export function keypad({ sound, city, typing, opened }: { sound: Sound; city(): City | null; typing(): void; opened(): void }) {
  const box = document.getElementById('lock');
  if (!box) return null;
  const [lamps, says] = [[...$('lock-lamps').children] as HTMLElement[], $('lock-says')];
  const hints = [...box.querySelectorAll<HTMLElement>('[data-hint]')];
  const HALF = PIN.length / 2;
  let typed = '';
  /** The first half stays in the lock once it is right. */
  let kept = '';
  let wrong = 0;
  let busy = false;
  let known = false;
  try {
    known = localStorage.getItem('lair') === 'open';
  } catch {}
  const paint = () => lamps.forEach((l, i) => {
    l.textContent = typed[i] ?? '';
    l.classList.toggle('is-on', i < typed.length);
    l.classList.toggle('is-right', i < kept.length && i < typed.length);
  });
  const state = (name: 'wait' | 'wrong' | 'right') => {
    box.dataset.state = name;
    city()?.lockLamp(name);
  };
  const hint = (i: number, open = true) => {
    hints[i]!.setAttribute('aria-expanded', String(open));
    hints[i]!.querySelector<HTMLElement>('[data-more]')!.hidden = !open;
    hints[i]!.querySelector<HTMLElement>('[data-riddle]')!.hidden = open;
  };
  const clear = () => {
    typed = kept;
    paint();
    state('wait');
    busy = false;
  };
  function check() {
    busy = true;
    if (typed === PIN) {
      state('right');
      sound.answer(true);
      says.textContent = 'Open. Mind your head.';
      known = true;
      try {
        localStorage.setItem('lair', 'open');
      } catch {}
      return void setTimeout(() => {
        kept = '';
        clear();
        says.textContent = '';
        opened();
      }, 850);
    }
    wrong++;
    state('wrong');
    sound.answer(false);
    const [first, last] = [typed.slice(0, HALF) === PIN.slice(0, HALF), typed.slice(HALF) === PIN.slice(HALF)];
    kept = first ? PIN.slice(0, HALF) : '';
    says.textContent = typed === '5709' ? 'Right runway, wrong end.' : first ? 'The first two are right. Now the last two.' : last ? 'The last two are right, the first two are not.' : 'Not yet. Try the riddles above.';
    // Whoever is stuck gets the hint without asking
    if (wrong >= 2) [first, last].forEach((right, i) => right || hint(i));
    setTimeout(clear, 950);
  }
  function press(key: string) {
    if (busy) return;
    typing();
    if (key === 'back') typed = typed.slice(0, -1);
    else if (typed.length < PIN.length) {
      typed += key;
      sound.key(Number(key));
    }
    paint();
    if (typed.length === PIN.length) check();
  }
  box.addEventListener('click', (e) => {
    const asked = hints.indexOf((e.target as Element).closest<HTMLElement>('[data-hint]')!);
    if (asked >= 0) return hint(asked, hints[asked]!.getAttribute('aria-expanded') !== 'true');
    const key = (e.target as Element).closest<HTMLElement>('[data-key]')?.dataset.key;
    if (key) press(key);
  });
  const shown = () => !box.hidden && getComputedStyle(box).visibility !== 'hidden' && !document.querySelector('dialog[open]');
  addEventListener('keydown', (e) => {
    if (!shown() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('back');
    else return;
    e.preventDefault();
  });
  return {
    box,
    get known() {
      return known;
    },
    /** Someone wants in without the numbers. */
    ask() {
      if (busy || box.hidden) return;
      says.textContent = 'Locked. The riddles above know the numbers.';
      box.querySelector<HTMLElement>('.lock-lamps')!.animate([0, -5, 5, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), 320);
    },
    /** Shows the keypad at the hatch, or the way down for those who know the PIN. */
    show(here: boolean) {
      box.hidden = !here || known;
      $('climb-down').hidden = $('nightjar-in').hidden = !known;
      $('lock-hint').hidden = known;
      if (!here) typed = kept;
      paint();
    },
  };
}
