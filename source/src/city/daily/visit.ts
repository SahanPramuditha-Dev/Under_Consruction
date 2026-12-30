import type { City } from '../city';
import type { Sound } from '../sound';
import type { DailyHit, Story } from './front';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const SEEN = 'daily-seen';
/** An issue is news for this long. */
const NEWS_FOR = 14 * 864e5;

export interface DailyVisit {
  click(what: DailyHit): void;
  /** The page shows the newspaper office now, or something else. */
  at(here: boolean): void;
  /** Puts the front page back. Says whether someone was reading it. */
  back(): boolean;
  /** The city is there, so the top story can go up. `here` when the page was opened at the newspaper. */
  start(here: boolean): void;
}

const to = (slug: string) => (__CITY_PREVIEW__ ? `daily.html#read-${slug}` : `/daily/${slug}/`);
async function stories(): Promise<Story[]> {
  if (__CITY_PREVIEW__) return (await import('../../daily/headlines')).headlines();
  try {
    const answer = await fetch('/api/daily', { signal: AbortSignal.timeout(12_000) });
    if (!answer.ok) return [];
    const { articles } = (await answer.json()) as { articles: Story[] };
    return articles.map((a) => ({ ...a, cover: a.cover && `/daily/pictures/${a.cover}` }));
  } catch {
    return [];
  }
}

/** The newspaper office on the page: its top story, and the front page that comes off the press. */
export function dailyVisit(o: { city: () => City | null; sound: Sound; still: boolean; refit: () => void }): DailyVisit | null {
  if (!document.getElementById('daily-print')) return null;
  const [print, read, back, all, says] = [$<HTMLButtonElement>('daily-print'), $<HTMLAnchorElement>('daily-read'), $('daily-back'), $('daily-all'), $('daily-says')];
  let here = false;
  let list: Story[] = [];
  let asked: Promise<void> | null = null;
  let reading = false;
  let running = false;
  let roomy = false;
  let wait = 0;
  // Right after publishing, the desk leads here
  let wanted = location.hash === '#print';

  const seen = () => {
    try {
      return localStorage.getItem(SEEN);
    } catch {
      return null;
    }
  };
  const isNew = () => !!list[0] && Date.now() - list[0].published < NEWS_FOR && seen() !== list[0].slug;
  const name = () => o.city()?.callPlace('newspaper', isNew() ? 'New in The Daily Sahan' : 'The Daily Sahan');

  function ask(again = false) {
    if (again) asked = null;
    return (asked ??= stories().then((found) => {
      const same = found.map((a) => a.slug + a.title).join() === list.map((a) => a.slug + a.title).join();
      // A front page without a picture shows the office
      list = found.map((a, i) => (i || a.cover ? a : { ...a, cover: print.dataset.office!, office: true }));
      topStory();
      if (!same || again) o.city()?.setPaper(list);
      name();
    }));
  }
  /** The newest article as a card, with its picture. */
  function topStory() {
    const [card, first] = [$<HTMLAnchorElement>('top-story'), list[0]];
    card.hidden = !first;
    if (!first) return;
    card.href = to(first.slug);
    const make = (tag: string, words: string) => Object.assign(document.createElement(tag), { textContent: words });
    const picture = Object.assign(new Image(), { src: first.cover, alt: '', width: 116, height: 84 });
    const words = document.createElement('span');
    words.append(make('small', `Top story, ${first.minutes} min read`), make('b', first.title));
    card.replaceChildren(picture, words);
  }
  function buttons() {
    // On a phone the words make room for the press and the page
    const busy = reading || running;
    if (document.documentElement.classList.toggle('at-press', busy) !== roomy) {
      roomy = busy;
      if (here && innerWidth <= 760) o.refit();
    }
    print.hidden = reading || running;
    read.hidden = !reading || !list[0];
    back.hidden = !reading;
    all.hidden = reading && !!list[0];
    if (list[0]) read.href = to(list[0].slug);
  }
  function run() {
    const city = o.city();
    if (!here || running || !city) return;
    running = true;
    reading = false;
    says.textContent = 'Printing today’s front page';
    buttons();
    if (!o.still) o.sound.press(5);
    city.printPaper(() => {
      running = false;
      if (!here) return;
      reading = true;
      says.textContent = list[0] ? '' : 'The first issue is being written.';
      try {
        if (list[0]) localStorage.setItem(SEEN, list[0].slug);
      } catch {}
      name();
      buttons();
    });
  }
  /** The press starts by itself for an article this visitor has not seen, once the camera is there. */
  function roll() {
    if (!here || !(wanted || isNew())) return;
    wanted = false;
    clearTimeout(wait);
    wait = window.setTimeout(run, o.still ? 300 : 3400);
  }
  function putBack() {
    if (!reading && !running) return false;
    reading = running = false;
    says.textContent = '';
    o.city()?.putPaperBack();
    buttons();
    return true;
  }
  print.addEventListener('click', run);
  back.addEventListener('click', () => (putBack(), print.focus({ preventScroll: true })));

  return {
    click(what) {
      // With the front page out, the second click on the office opens the paper too
      if (what !== 'press' && reading) return void (list[0] && read.click());
      if (reading) putBack();
      else run();
    },
    at(is) {
      if (here === is) return;
      here = is;
      clearTimeout(wait);
      if (!is) return void putBack();
      // Someone may have had the city open since yesterday
      if (o.city()) void ask(true).then(roll);
    },
    back: putBack,
    start(is) {
      here = is;
      void ask(true).then(roll);
    },
  };
}
