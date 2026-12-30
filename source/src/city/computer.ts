import { coffeeRun } from './run';
import { cityTime } from './sky';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
let game: ReturnType<typeof coffeeRun> | null = null;
let clock = 0;

const windows = () => document.querySelectorAll<HTMLElement>('.pc-window');
function open(app: string | null) {
  windows().forEach((w) => (w.hidden = w.dataset.window !== app));
  document.querySelectorAll<HTMLElement>('[data-app]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.app === app)));
  if (app === 'game') game ??= coffeeRun();
  else game?.rest();
}

/** The photos that hang in Home, with the same words. */
function hang() {
  const all = [...document.querySelectorAll<HTMLElement>('#place-home figure')].map((f) => ({ img: f.querySelector('img')!, words: f.querySelector('figcaption')?.textContent ?? '' }));
  const strip = $('pc-strip');
  const show = (at: number) => {
    const { img, words } = all[at]!;
    Object.assign($<HTMLImageElement>('pc-photo'), { src: img.src, alt: img.alt });
    $('pc-words').textContent = words;
    [...strip.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === at)));
  };
  strip.replaceChildren(...all.map(({ img }, i) => {
    const button = Object.assign(document.createElement('button'), { type: 'button' });
    button.setAttribute('aria-label', `Photo ${i + 1} of ${all.length}`);
    button.append(Object.assign(new Image(), { src: img.src, alt: '' }));
    button.addEventListener('click', () => show(i));
    return button;
  }));
  if (all.length) show(0);
}

let begun = false;
/** Fills the desktop the first time, and starts its clock. */
export function startComputer() {
  const tick = () => ($('pc-clock').innerHTML = `${cityTime().text}<span> in Sri Lanka</span>`);
  tick();
  clock = window.setInterval(tick, 10000);
  if (begun) return;
  begun = true;
  hang();
  document.querySelectorAll<HTMLElement>('[data-app]').forEach((b) => b.addEventListener('click', () => open(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.app!)));
  windows().forEach((w) => w.querySelector('.pc-shut')!.addEventListener('click', () => {
    open(null);
    document.querySelector<HTMLElement>(`[data-app="${w.dataset.window}"]`)!.focus();
  }));
  open(innerWidth > 760 ? 'photos' : null);
}
export function stopComputer() {
  clearInterval(clock);
  game?.rest();
}
