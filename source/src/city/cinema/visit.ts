import { LISTINGS, LISTINGS_AT, type Film, type Listings, type Showing } from '../../cinema';
import type { City, Inset } from '../city';
import { LIGHT } from '../massing';
import { cityTime } from '../sky';
import type { Sound } from '../sound';
import type { Cinema, Out } from './cinema';
import { lettersReady, opens, paintFilm, paintShowing } from './posters';
import { Voice } from './voice';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export interface Visit {
  /** Someone clicked something on the building. */
  click(what: { film: string } | 'boards' | 'booth' | 'shelf'): void;
  /** Straight through the doors, to the film that was chosen or else the first one. */
  enter(): void;
  /** The page shows the cinema now, or something else. */
  at(here: boolean): void;
  /** The city is there now, so lists that came before it can go up on its boards. */
  ready(): void;
  /** Prints the ticket for a film, or puts it back. */
  book(film: string | null, push?: boolean): void;
  /** How much of the window the ticket takes up, or null while there is none. */
  inset(): Inset | null;
  readonly booked: string | null;
}

/** The cinema on the page: tickets, the board with real films, the shelf, and the way into the hall and out again. */
export function cinemaVisit(o: { city: () => City | null; sound: Sound; still: boolean; inset: () => Inset; address(film: string | null): void; letter(): void }): Visit | null {
  if (!document.getElementById('ticket')) return null;
  const root = document.documentElement;
  const films = JSON.parse($('films-data').textContent!) as Film[];
  const byId = new Map(films.map((f) => [f.id, f]));
  const ticket = $('ticket');
  const board = $<HTMLDialogElement>('showings');
  const shelf = $<HTMLDialogElement>('shelf');
  const trailer = $<HTMLDialogElement>('trailer');
  let quieted = false;
  trailer.addEventListener('close', () => {
    $('trailer-player').replaceChildren();
    if (quieted && !o.sound.on) $('sound').click();
    quieted = false;
  });
  let booked: Film | null = null;
  let hall: Promise<Cinema> | null = null;
  let voice: Voice | null = null;
  let inside = false;
  let here = false;

  const speak = () => {
    if (o.sound.on) (voice ??= new Voice()).wake();
    return o.sound.on ? voice : null;
  };
  const open = () => (hall ??= import('./cinema').then((m) => {
    const c = new m.Cinema(o.still, o.sound, speak, { showing: (id) => o.address(id) });
    document.querySelectorAll<HTMLElement>('#hall-next [data-film]').forEach((b) => b.addEventListener('click', () => c.play(byId.get(b.dataset.film!)!)));
    if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __hall: c });
    return c;
  }));

  function book(id: string | null, push = true) {
    const film = id ? (byId.get(id) ?? null) : null;
    if (inside || film === booked) return;
    const before = booked;
    booked = film;
    if (push) o.address(film?.id ?? null);
    root.classList.toggle('at-booth', !!film);
    ticket.classList.remove('is-torn', 'is-out');
    ticket.hidden = !film;
    if (!film) {
      if (here) o.city()?.buyTicket(null, o.inset());
      void hall?.then((h) => h.forget()).catch(() => null);
      if (before) document.querySelector<HTMLElement>(`[data-book="${before.id}"]`)?.focus({ preventScroll: true });
      return;
    }
    $('ticket-title').textContent = film.title;
    void lettersReady().then(() => paintFilm($<HTMLCanvasElement>('ticket-poster'), film));
    $('ticket-line').textContent = film.line;
    $('ticket-when').textContent = `${cityTime().text} in Sri Lanka`;
    void ticket.offsetWidth;
    ticket.classList.add('is-out');
    speak()?.print();
    o.city()?.buyTicket(film.id, o.inset());
    $('ticket-in').focus({ preventScroll: true });
    // The hall is built while the ticket is printed
    setTimeout(() => booked === film && !inside && void open().then((h) => h.prepare(film)).catch((e) => console.warn('The hall could not be prepared.', e)), 1900);
  }

  function goIn() {
    const [city, film] = [o.city(), booked];
    if (!city || !film || inside) return;
    inside = true;
    ticket.classList.add('is-torn');
    speak()?.tear();
    root.classList.add('diving');
    let ready = false;
    const cinema = open().then(async (h) => (await h.prepare(film), h)).catch((error) => {
      console.warn('The hall could not open.', error);
      return (hall = null);
    });
    void cinema.then(() => (ready = true));
    const back = (out: Out) => {
      city.rest(false);
      root.classList.remove('diving', 'at-booth');
      ticket.hidden = true;
      booked = null;
      inside = false;
      voice?.close();
      voice = null;
      o.address(null);
      if (out?.letter) return o.letter();
      city.outOfCinema(o.inset());
      document.querySelector<HTMLElement>(`[data-book="${film.id}"]`)?.focus({ preventScroll: true });
    };
    let entered = false;
    const enter = async () => {
      if (entered) return;
      entered = true;
      const h = await cinema;
      if (!h) return back(null);
      await h.show(film, () => (city.rest(true), (ticket.hidden = true)), back);
    };
    setTimeout(() => (ticket.hidden = true), 1100);
    city.enterCinema({
      ready: () => ready,
      near: () => void enter(),
      done(there) {
        if (entered) return;
        if (there) return void enter();
        root.classList.remove('diving', 'at-booth');
        booked = null;
        inside = false;
        void hall?.then((h) => h.forget()).catch(() => null);
      },
    });
  }

  document.querySelectorAll<HTMLElement>('[data-book]').forEach((b) => b.addEventListener('click', () => book(b.dataset.book!)));
  $('ticket-in').addEventListener('click', goIn);
  $('ticket-paper').addEventListener('click', goIn);
  $('ticket-back').addEventListener('click', () => book(null));
  $('hall-copy').addEventListener('click', async (e) => {
    const button = e.currentTarget as HTMLButtonElement;
    const showing = $('hall-title').textContent;
    const id = films.find((f) => f.title === showing)!.id;
    const link = `${document.body.dataset.site}/cinema/${id}/`;
    try {
      await navigator.clipboard.writeText(link);
      button.textContent = 'Copied';
    } catch {
      // Some browsers don't let a page copy, so the link is there to be copied by hand
      $('hall-made').textContent = link;
      getSelection()?.selectAllChildren($('hall-made'));
    }
    setTimeout(() => (button.textContent = 'Copy the link to this film'), 2400);
  });
  void lettersReady().then(() => films.forEach((f) => document.querySelectorAll<HTMLCanvasElement>(`canvas[data-poster="${f.id}"]`).forEach((c) => paintFilm(c, f))));

  /* ---------- what is on in the real cinemas ---------- */

  let list = LISTINGS;
  /** YouTube is asked for nothing until somebody wants to see a trailer. */
  const showTrailer = (film: Showing) => {
    $('trailer-title').textContent = film.title;
    const player = Object.assign(document.createElement('iframe'), {
      src: `https://www.youtube-nocookie.com/embed/${film.trailer}?autoplay=1&rel=0&playsinline=1`,
      title: `Trailer of ${film.title}`,
      allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture',
      referrerPolicy: 'strict-origin-when-cross-origin',
    });
    $('trailer-player').replaceChildren(player);
    $<HTMLAnchorElement>('trailer-out').href = `https://www.youtube.com/watch?v=${film.trailer}`;
    // Two sounds at once are one too many
    if (o.sound.on) {
      $('sound').click();
      quieted = true;
    }
    trailer.showModal();
  };
  const fill = () => {
    (['now', 'soon'] as const).forEach((part, side) => {
      $(`showings-${part}`).replaceChildren(...list[part].slice(0, 6).map((film: Showing, k) => {
        const row = document.createElement('li');
        const box = document.createElement(film.href ? 'a' : 'div');
        if (box instanceof HTMLAnchorElement) Object.assign(box, { href: film.href, target: '_blank', rel: 'noopener' });
        let picture: HTMLElement;
        if (film.poster) picture = Object.assign(new Image(), { src: film.poster, alt: '', loading: 'lazy' });
        else {
          picture = document.createElement('canvas');
          void lettersReady().then(() => paintShowing(picture as HTMLCanvasElement, film, side * 4 + k));
        }
        const name = document.createElement('b');
        name.textContent = film.title;
        const when = document.createElement('span');
        when.textContent = film.date ? (part === 'now' ? `Since ${opens(film.date, 'short')}` : opens(film.date, 'short')) : 'In cinemas';
        box.append(picture, name, when);
        row.append(box);
        if (film.trailer) {
          const play = Object.assign(document.createElement('button'), { type: 'button', className: 'button', textContent: 'Trailer' });
          play.setAttribute('aria-label', `Trailer of ${film.title}`);
          play.addEventListener('click', () => showTrailer(film));
          row.append(play);
        }
        return row;
      }));
    });
    // As many columns as the longer row has films, so that nothing stays empty at the side
    $('showings').style.setProperty('--films', String(Math.min(6, Math.max(4, list.now.length, list.soon.length))));
    $('showings-tmdb').hidden = list.from !== 'tmdb';
    $('showings-hand').hidden = list.from === 'tmdb';
  };
  let asked = false;
  const ask = async () => {
    if (asked || __CITY_PREVIEW__) return;
    asked = true;
    try {
      const answer = await fetch(LISTINGS_AT, { signal: AbortSignal.timeout(9000) });
      if (!answer.ok) return;
      const fresh = (await answer.json()) as Listings;
      // One board can have real posters while the other has nothing new
      if (!fresh.now?.length && !fresh.soon?.length) return;
      list = { from: fresh.from, now: fresh.now?.length ? fresh.now : LISTINGS.now, soon: fresh.soon?.length ? fresh.soon : LISTINGS.soon };
      o.city()?.hangPosters(list);
      if (board.open) fill();
    } catch {
      // The boards keep what they had
    }
  };
  // Phones wait until somebody comes to the cinema
  if (!LIGHT) setTimeout(() => void ask(), 14000);
  const showBoard = () => {
    fill();
    board.showModal();
  };
  for (const d of [board, shelf, trailer]) d.addEventListener('click', (e) => (e.target === d || (e.target as Element).closest('.wish-close')) && d.close());
  $('showings-open').addEventListener('click', showBoard);
  $('shelf-open').addEventListener('click', () => shelf.showModal());

  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || inside) return;
    // One step back at a time, and not out of the cinema altogether
    const sheet = [trailer, board, shelf].find((d) => d.open);
    if (sheet) sheet.close();
    else if (booked) book(null);
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  return {
    click(what) {
      if (inside) return;
      if (what === 'boards') return showBoard();
      if (what === 'shelf') return shelf.showModal();
      if (what === 'booth') return booked ? goIn() : book(films[0]!.id);
      if (booked?.id === what.film) return goIn();
      book(what.film);
    },
    enter() {
      if (inside) return;
      if (!booked) {
        booked = films[0]!;
        o.address(booked.id);
      }
      goIn();
    },
    at(now) {
      here = now;
      if (now) return void ask();
      if (!booked || inside) return;
      booked = null;
      ticket.hidden = true;
      root.classList.remove('at-booth');
      void hall?.then((h) => h.forget()).catch(() => null);
    },
    ready: () => list !== LISTINGS && o.city()?.hangPosters(list),
    book,
    inset() {
      if (!booked || inside) return null;
      const box = ticket.getBoundingClientRect();
      return innerWidth <= 760 ? { left: 0, right: 0, bottom: innerHeight - box.top } : { left: 0, right: innerWidth - box.left, bottom: 0 };
    },
    get booked() {
      return booked?.id ?? null;
    },
  };
}
