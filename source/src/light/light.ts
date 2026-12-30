import { missing, post, readLetter } from '../post';
import track from './pins.json';

/** What moves and answers on the light front page. The page itself is in src/components/Light.astro. */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(`l-${id}`) as T;
const page = document.getElementById('light')!;
const all = <T extends Element>(what: string, from: ParentNode = page) => [...from.querySelectorAll<T>(what)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 820px)');
/** Everything here ends when the visitor goes into the city. */
const over = new AbortController();
const { signal } = over;
const clocks: number[] = [];

/** Calls `then` once, as soon as this much of `el` is on the screen. */
function whenSeen(el: Element, threshold: number, then: () => void) {
  new IntersectionObserver((e, o) => {
    if (!e.some((x) => x.isIntersecting)) return;
    o.disconnect();
    then();
  }, { threshold }).observe(el);
}

/** Runs `next` every so often while `el` is on the screen, until someone chooses for themselves. */
function carousel(el: Element, every: number, next: () => void, first?: () => void) {
  let seen = false;
  let held = calm;
  new IntersectionObserver((e) => {
    seen = e.at(-1)!.isIntersecting;
    if (seen) first?.();
  }, { threshold: 0.4 }).observe(el);
  clocks.push(window.setInterval(() => seen && !held && !document.hidden && next(), every));
  return () => (held = true);
}

/* ---------- the header, and the film with the names of the places ---------- */

const header = page.querySelector('header')!;
const settle = () => header.classList.toggle('on', scrollY > 40);
addEventListener('scroll', settle, { passive: true, signal });
settle();

const film = $<HTMLVideoElement>('film');
const size = innerWidth < 820 ? 'phone' : 'pc';
{
  const hero = page.querySelector<HTMLElement>('.hero')!;
  const say = $('top');
  const names = { home: 'Home', museum: 'Museum', school: 'School', cinema: 'Cinema', harbour: 'Harbour', airport: 'Airport', lab: 'Lab', shop: 'Built by Sahan' };
  const pins = Object.entries(names).map(([id, name]) => {
    const el = document.createElement('a');
    el.className = 'pin';
    el.dataset.to = id;
    el.href = page.querySelector<HTMLAnchorElement>(`.cards [data-to="${id}"]`)!.getAttribute('href')!;
    el.textContent = name;
    $('pins').append(el);
    return { el, wide: 0, at: (track as unknown as Record<string, Record<string, [number, number][]>>)[size]![id]! };
  });
  const measure = () => pins.forEach((p) => (p.wide = p.el.offsetWidth));
  measure();
  void document.fonts.ready.then(measure);
  const [filmWide, filmHigh, down] = size === 'phone' ? [720, 900, 0.3] : [1280, 720, 0.5];
  /** Puts each name above its building. The film is 10 seconds long, and pins.json knows where the buildings are four times a second. */
  const lay = () => {
    const [w, h, low] = [hero.clientWidth, hero.clientHeight, say.offsetTop];
    const zoom = Math.max(w / filmWide, h / filmHigh);
    const t = (film.currentTime % 10) * 4;
    const from = Math.floor(t) % 40;
    const to = (from + 1) % 40;
    const between = (at: [number, number][], axis: 0 | 1) => (at[from]![axis] * (1 - (t % 1)) + at[to]![axis] * (t % 1)) / 100;
    const taken: [x: number, y: number, wide: number][] = [];
    for (const { el, wide, at } of pins) {
      const x = between(at, 0) * filmWide * zoom + (w - filmWide * zoom) / 2;
      const y = between(at, 1) * filmHigh * zoom + (h - filmHigh * zoom) * down - 44;
      const left = Math.max(10, Math.min(w - wide - 10, x - wide / 2));
      const middle = left + wide / 2;
      const free = x > 14 && x < w - 14 && y > 66 && (y < low - 44 || (x > say.offsetLeft + say.offsetWidth + wide / 2 && y < h - 60)) && !taken.some((o) => Math.abs(o[0] - middle) < (o[2] + wide) / 2 + 4 && Math.abs(o[1] - y) < 34);
      if (free) taken.push([middle, y, wide]);
      el.classList.toggle('in', free);
      el.style.pointerEvents = free ? '' : 'none';
      el.tabIndex = free ? 0 : -1;
      el.style.transform = `translate(${left.toFixed(1)}px,${y.toFixed(1)}px)`;
    }
  };
  addEventListener('resize', lay, { signal });
  if (calm) lay();
  else {
    let near = true;
    const loop = () => {
      if (signal.aborted) return;
      if (near) lay();
      requestAnimationFrame(loop);
    };
    loop();
    // The film waits until the page is there, and rests while it is out of sight
    const play = () => {
      film.src = film.dataset[size]!;
      film.play().catch(() => {});
      new IntersectionObserver((e) => {
        near = e.at(-1)!.isIntersecting;
        if (near) film.play().catch(() => {});
        else film.pause();
      }).observe(hero);
    };
    if (document.readyState === 'complete') play();
    else addEventListener('load', play, { once: true, signal });
  }
}

/* ---------- numbers, projects and code ---------- */

if (!calm)
  all<HTMLElement>('[data-n]').forEach((el) =>
    whenSeen(el, 0.6, () => {
      const n = Number(el.dataset.n);
      const start = performance.now();
      const step = (now: number) => {
        const u = Math.min(1, Math.max(0, (now - start) / 1100));
        el.textContent = String(Math.round(n * (1 - (1 - u) ** 3)));
        if (u < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }),
  );

all('.show').forEach((el, n) => {
  const pictures = all<HTMLImageElement>('.s img', el);
  const dots = all<HTMLButtonElement>('.dots button', el);
  const words = el.querySelector('.cap span')!;
  const stage = el.querySelector<HTMLElement>('.stage')!;
  const until = Number(stage.dataset.until ?? pictures.length);
  let now = 0;
  const to = (k: number) => {
    now = k % pictures.length;
    pictures.forEach((x, i) => x.classList.toggle('on', i === now));
    dots.forEach((x, i) => x.setAttribute('aria-pressed', String(i === now)));
    words.textContent = pictures[now]!.alt;
    // Some pictures already show phones
    stage.classList.toggle('alone', now >= until || !stage.querySelector('.hand'));
  };
  const hold = carousel(el, 4200 + n * 300, () => to(now + 1));
  dots.forEach((x, i) => x.addEventListener('click', () => {
    hold();
    to(i);
  }));
});
whenSeen($('bars'), 0.35, () => $('code').classList.add('grow'));

/* ---------- work and studies ---------- */

if (!calm)
  all('[data-still]').forEach((el) => {
    el.classList.add('still');
    whenSeen(el, 0.3, () => el.classList.remove('still'));
  });
{
  // On a wide screen there is room for everything, so nothing has to be opened there
  const stops = all<HTMLDetailsElement>('.stop details');
  const first = stops.findIndex((d) => d.open);
  const unfold = () => {
    stops.forEach((d) => d.toggleAttribute('name', false));
    stops.forEach((d) => {
      d.open = wide.matches || d === stops[first];
      d.querySelector('summary')!.tabIndex = wide.matches ? -1 : 0;
    });
    if (!wide.matches) stops.forEach((d) => d.setAttribute('name', 'l-stop'));
  };
  unfold();
  wide.addEventListener('change', unfold, { signal });
  const [rail, train] = [$('rail'), $('train')];
  const park = () => (train.style.top = `${$('today').offsetTop + 20}px`);
  let parked = calm;
  if (calm) park();
  else {
    train.style.top = `${rail.offsetHeight - 60}px`;
    whenSeen(rail, 0.2, () => clocks.push(window.setTimeout(() => {
      parked = true;
      park();
    }, 300)));
  }
  addEventListener('resize', () => parked && park(), { signal });
}

/* ---------- what I build with: the city moves behind its card ---------- */
if (!calm) {
  const small = $('builds').querySelector<HTMLVideoElement>('[data-film]')!;
  small.addEventListener('playing', () => small.classList.add('on'));
  new IntersectionObserver((e) => {
    if (e.at(-1)!.isIntersecting) {
      small.src ||= film.dataset[size]!;
      small.play().catch(() => {});
    } else small.pause();
  }, { threshold: 0.2 }).observe(small);
  signal.addEventListener('abort', () => small.pause());
}

/* ---------- websites: iPoint first, then the samples ---------- */
{
  const demo = $('demo');
  const slides = all<HTMLElement>('.slide', demo);
  const row = demo.querySelector<HTMLElement>('.kinds')!;
  const buttons = all<HTMLButtonElement>('button', row);
  const tels = all<HTMLElement>('.tel', demo);
  const picks = all<HTMLButtonElement>('.pick button', demo);
  const glasses = all<HTMLElement>('.glass', demo);
  let now = -1;
  let front = 0;
  let busy = false;
  const to = async (k: number) => {
    if (k === now || busy) return;
    busy = true;
    // A picture is asked for when its turn comes
    await Promise.all(all<HTMLImageElement>('img', slides[k]!).map((x) => {
      x.src ||= x.dataset.src!;
      return x.decode().catch(() => {});
    }));
    slides.forEach((x, i) => {
      x.classList.toggle('was', i === now);
      x.classList.toggle('on', i === k);
      x.inert = i !== k;
    });
    buttons.forEach((x, i) => x.setAttribute('aria-pressed', String(i === k)));
    const b = buttons[k]!;
    row.scrollTo({ left: b.offsetLeft - row.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
    now = k;
    busy = false;
  };
  const show = (k: number) => {
    front = k;
    tels.forEach((x, i) => x.classList.toggle('front', i === k));
    picks.forEach((x, i) => x.setAttribute('aria-pressed', String(i === k)));
  };
  // iPoint gets two turns, one for each design
  const next = () => {
    if (!now && !front) return show(1);
    if (now === slides.length - 1) show(0);
    void to((now + 1) % slides.length);
  };
  const stop = carousel(demo, 5200, next, () => now < 0 && void to(0));
  let held = calm;
  const hold = () => {
    held = true;
    stop();
  };
  buttons.forEach((x, k) => x.addEventListener('click', () => {
    hold();
    void to(k);
  }));
  picks.forEach((x, k) => x.addEventListener('click', () => {
    hold();
    show(k);
  }));
  // A finger that passes over a phone still scrolls the page. The first tap lets it scroll the website in it
  const free = () => glasses.forEach((x) => x.classList.remove('live'));
  tels.forEach((x, k) => x.addEventListener('click', () => {
    hold();
    if (k === front) glasses[k]!.classList.add('live');
    else {
      free();
      show(k);
    }
  }));
  new IntersectionObserver((e) => !e.at(-1)!.isIntersecting && free()).observe(demo);
  // Until then the front one scrolls slowly by itself
  if (!calm) {
    let last = 0;
    const drift = (t: number) => {
      if (signal.aborted || held) return;
      const g = glasses[front]!;
      if (!now && t - last < 100 && !g.matches(':hover')) place[front] = Math.min(g.scrollHeight, place[front]! + (t - last) * 0.045);
      if (!now && !g.matches(':hover')) g.scrollTop = place[front]!;
      last = t;
      requestAnimationFrame(drift);
    };
    const place = [0, 0];
    whenSeen(demo, 0.4, () => requestAnimationFrame(drift));
  }
}

/* ---------- places ---------- */
{
  const cards = $('cards');
  const go = (way: number) => cards.scrollBy({ left: way * cards.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
  $('back').addEventListener('click', () => go(-1));
  $('on').addEventListener('click', () => go(1));
  // The bar's mark is 24% of its length
  const mark = () => ($('how').style.transform = `translateX(${(cards.scrollLeft / Math.max(1, cards.scrollWidth - cards.clientWidth)) * (100 / 0.24 - 100)}%)`);
  cards.addEventListener('scroll', mark, { passive: true });
}

/* ---------- the letter ---------- */
{
  const copy = $('copy');
  const address = page.querySelector('.mail a')!;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent!);
      copy.textContent = 'Copied';
    } catch {
      getSelection()?.selectAllChildren(address);
    }
  });
  const form = $<HTMLFormElement>('sheet');
  const send = form.querySelector<HTMLButtonElement>('.b')!;
  const note = form.querySelector('.told')!;
  const say = (words: string, wrong = false, field?: string) => {
    note.textContent = words;
    note.classList.toggle('wrong', wrong);
    form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
    const line = field && form.querySelector<HTMLElement>(`[name="${field}"]`);
    if (!line) return;
    line.setAttribute('aria-invalid', 'true');
    line.focus();
  };
  form.addEventListener('input', (e) => {
    form.classList.remove('posted');
    if ((e.target as HTMLElement).hasAttribute('aria-invalid')) say('');
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    const letter = readLetter(form);
    const wrong = missing(letter);
    if (wrong) return say(wrong[0], true, wrong[1]);
    send.disabled = true;
    send.textContent = 'Posting…';
    say('');
    const end = __CITY_PREVIEW__ ? { how: 'sent' as const } : await post(letter);
    if (end.how === 'lost') say(end.words, true);
    else if (end.how === 'email') say('Your email app should open with the letter ready to send.');
    else {
      form.reset();
      form.classList.add('posted');
      say(__CITY_PREVIEW__ ? 'Stamped! This is only the preview, so nothing was sent.' : `Your letter is on its way. Thank you, ${letter.fullName}. I’ll write back to the email you gave me.`);
    }
    send.disabled = false;
    send.textContent = 'Post the letter';
  });
}

/** Clears the light page away, for the city. */
export function leave() {
  over.abort();
  clocks.forEach(clearTimeout);
  film.pause();
  film.removeAttribute('src');
  film.load();
  document.getElementById('light-style')!.remove();
  page.remove();
}
