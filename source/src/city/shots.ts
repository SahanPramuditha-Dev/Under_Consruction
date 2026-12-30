import { workPicture } from './pictures';

/** The pictures of a project on a card: they slide sideways, with the words of the one in view and a dot for each. */
export function turnPictures(card: HTMLElement) {
  const box = card.querySelector<HTMLElement>('.shots');
  if (!box) return;
  const strip = box.querySelector<HTMLElement>('.shots-strip')!;
  const pictures = [...strip.querySelectorAll('img')];
  pictures.forEach((one, i) => {
    if (!one.getAttribute('src')) one.src = workPicture(box.dataset.shots!, i + 1);
    // They are already on their way when somebody turns to them
    one.loading = 'eager';
  });
  const words = document.createElement('p');
  words.className = 'shots-words';
  words.setAttribute('aria-live', 'polite');
  const dots = document.createElement('div');
  dots.className = 'dots';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buttons = pictures.map((one, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', one.alt);
    dot.append(document.createElement('i'));
    dot.addEventListener('click', () => strip.scrollTo({ left: i * strip.clientWidth, behavior: still ? 'auto' : 'smooth' }));
    return dot;
  });
  dots.append(...buttons);
  dots.hidden = pictures.length < 2;
  let at = -1;
  const say = () => {
    const now = Math.min(pictures.length - 1, Math.max(0, Math.round(strip.scrollLeft / Math.max(1, strip.clientWidth))));
    if (now === at) return;
    at = now;
    words.textContent = pictures[at]!.alt;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === at)));
  };
  strip.addEventListener('scroll', say, { passive: true });
  const foot = document.createElement('div');
  foot.className = 'shots-foot';
  foot.append(words, dots);
  box.append(foot);
  say();
}
