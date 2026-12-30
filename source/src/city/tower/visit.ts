import { dateOf, MOMENTS } from '../../tower';
import type { City, Inset } from '../city';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export interface ClockVisit {
  /** Up to the clock. */
  open(): void;
  /** The page shows the clock tower now, or something else. */
  at(here: boolean): void;
  /** The clock shows this moment now. */
  moment(index: number): void;
  /** One step back, from the clock to the square. Says whether there was one. */
  back(): boolean;
  /** How much of the window the words take up, or null while nobody is at the clock. */
  inset(): Inset | null;
}

/** The clock tower on the page: the words of each moment, and buttons for whoever doesn't turn the hands. */
export function clockVisit(o: { city: () => City | null; inset: () => Inset }): ClockVisit | null {
  if (!document.getElementById('years')) return null;
  const root = document.documentElement;
  const bar = $('years');
  const words = $('years-words');
  const steps = [...bar.querySelectorAll<HTMLButtonElement>('[data-moment]')];
  let inside = false;
  let index = 0;

  function moment(i: number) {
    const m = MOMENTS[i];
    if (!m || !inside) return;
    index = i;
    $('years-date').textContent = dateOf(m);
    $('years-title').textContent = m.title;
    $('years-text').textContent = m.text ?? '';
    $('years-text').hidden = !m.text;
    steps.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    $<HTMLButtonElement>('years-previous').disabled = !i;
    $<HTMLButtonElement>('years-next').disabled = i === MOMENTS.length - 1;
    words.classList.remove('is-new');
    void words.offsetWidth;
    words.classList.add('is-new');
    bar.classList.add('is-there');
  }

  function turn(to: number) {
    if (to < 0 || to >= MOMENTS.length || !bar.classList.contains('is-there')) return;
    // Several quick presses go several moments on
    index = to;
    o.city()?.turnClock(to);
  }

  function open() {
    const city = o.city();
    if (!city || inside) return;
    inside = true;
    bar.classList.remove('is-there');
    bar.hidden = false;
    root.classList.add('at-clock');
    city.openClock(o.inset());
    $('years-close').focus({ preventScroll: true });
  }

  function close(back: boolean) {
    if (!inside) return false;
    inside = false;
    bar.hidden = true;
    root.classList.remove('at-clock');
    o.city()?.closeClock(o.inset(), back);
    if (back) $('years-open').focus({ preventScroll: true });
    return true;
  }

  $('years-open').addEventListener('click', open);
  $('years-close').addEventListener('click', () => close(true));
  $('years-previous').addEventListener('click', () => turn(index - 1));
  $('years-next').addEventListener('click', () => turn(index + 1));
  steps.forEach((b, i) => b.addEventListener('click', () => turn(i)));
  addEventListener('keydown', (e) => {
    if (!inside || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) turn(index + step);
  });

  return {
    open,
    at: (here) => void (here || close(false)),
    moment,
    back: () => close(true),
    inset() {
      if (!inside) return null;
      if (innerWidth <= 760) return { left: 0, right: 0, bottom: bar.offsetHeight + 4 };
      return { left: bar.offsetLeft + bar.offsetWidth, right: innerWidth * 0.04, bottom: 0 };
    },
  };
}
