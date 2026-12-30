const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

interface Found { id: string; title: string; by: string; long: number | null; kids: boolean | null }
export interface Tv {
  /** A song from YouTube plays on it. */
  readonly on: boolean;
  /** Someone stands in front of it. */
  open(): void;
  /** They walk away. What plays goes on in a small window, for as long as they are where it can be seen, and never in secret. */
  aside(stays: boolean): void;
  off(): void;
}

const long = (s: number) => (s ? `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ''}${String(Math.floor((s % 3600) / 60)).padStart(s >= 3600 ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}` : 'Live');
const WHY: Record<string, string> = {
  off: 'Paste a link from YouTube, such as youtu.be/…',
  full: 'That was enough searching for today. A pasted YouTube link still works.',
  slow: 'One moment, please. Try again in a minute.',
  failed: 'The TV has no signal right now. Please try again.',
};
/** For the shared preview, which can't reach YouTube. */
const EXAMPLES: Found[] = ['First song it finds', 'Another version, live', 'The same song on a piano', 'A remix'].map((title, i) => ({ id: '', title, by: 'Example channel', long: 200 + i * 47, kids: false }));

/** What the smart TV in the coffee shop shows: a search, the songs it found, and YouTube's own player. */
export function tvSet(o: { screen(): { left: number; top: number; width: number; height: number }; playing(on: boolean): void }): Tv {
  const [box, screen, plays, list, says] = [$('cafe-tv'), $('tv-screen'), $('tv-plays'), $('tv-songs'), $('tv-says')];
  const [form, words, again] = [$<HTMLFormElement>('tv-form'), $<HTMLInputElement>('tv-words'), $<HTMLButtonElement>('tv-again')];
  let on = false;
  let here = false;
  let asked = 0;
  /** Searching needs a key at YouTube. Without one, the TV plays links that someone pastes. */
  let searches: boolean | null = __CITY_PREVIEW__ ? true : null;
  const go = form.querySelector('button')!;
  async function tune() {
    if (searches !== null) return;
    try {
      const answer = await fetch('/api/songs', { signal: AbortSignal.timeout(8_000) });
      searches = ((await answer.json()) as { search?: boolean }).search === true;
    } catch {
      return;
    }
    if (searches) return;
    words.placeholder = 'Paste a YouTube link';
    words.previousElementSibling!.textContent = 'A link to a song on YouTube';
    go.textContent = 'Play';
    says.textContent = 'Copy the link of any song on YouTube and paste it here.';
  }

  /** Lies exactly on the screen on the wall, but never smaller than YouTube's player may be. */
  function place() {
    if (!here) return;
    const at = o.screen();
    const width = Math.min(innerWidth, Math.max(356, at.width + 2));
    // On a phone the list of songs needs more room than the picture
    const height = Math.max(200, at.height + 2, !on && innerWidth <= 760 ? Math.min(innerHeight * 0.5, 420) : 0);
    const left = Math.min(innerWidth - width, Math.max(0, at.left + (at.width - width) / 2));
    box.style.cssText = `left:${left}px;top:${Math.max(0, at.top + (at.height - height) / 2)}px;width:${width}px;height:${height}px`;
  }
  addEventListener('resize', () => setTimeout(place, 60));

  function stop() {
    plays.replaceChildren();
    plays.hidden = true;
    screen.hidden = false;
    again.hidden = true;
    if (!on) return;
    on = false;
    place();
    o.playing(false);
  }
  function play(song: Found) {
    asked++;
    screen.hidden = true;
    plays.hidden = false;
    again.hidden = false;
    if (__CITY_PREVIEW__) {
      const p = document.createElement('p');
      p.textContent = 'On the real site, the song plays here. This preview can’t reach YouTube.';
      plays.replaceChildren(p);
    } else {
      // YouTube's player just as it is, with nothing in front of it
      const player = document.createElement('iframe');
      player.src = `https://www.youtube-nocookie.com/embed/${song.id}?autoplay=1&playsinline=1&rel=0`;
      player.title = `${song.title}, on YouTube`;
      player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      plays.replaceChildren(player);
    }
    on = true;
    place();
    o.playing(true);
    again.focus({ preventScroll: true });
  }

  function show(found: Found[]) {
    list.replaceChildren(...found.map((song) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      const picture = document.createElement('span');
      picture.className = 'tv-picture';
      if (song.id) picture.append(Object.assign(new Image(), { src: `https://i.ytimg.com/vi/${song.id}/mqdefault.jpg`, alt: '', width: 128, height: 72, loading: 'lazy' }));
      const text = document.createElement('span');
      text.append(Object.assign(document.createElement('b'), { textContent: song.title }), Object.assign(document.createElement('small'), { textContent: song.long === null ? song.by : `${song.by}, ${long(song.long)}` }));
      b.append(picture, text);
      b.addEventListener('click', () => play(song));
      li.append(b);
      return li;
    }));
    list.scrollTop = 0;
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = words.value.trim();
    if (q.length < 2) {
      says.textContent = searches === false ? 'Paste a YouTube link first.' : 'Type a song or a singer first.';
      return words.focus();
    }
    const mine = ++asked;
    says.textContent = 'Looking…';
    list.replaceChildren();
    let [found, why] = [EXAMPLES, ''];
    if (!__CITY_PREVIEW__) try {
      const answer = await fetch(`/api/songs?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(15_000) });
      const body = (await answer.json().catch(() => ({}))) as { songs?: Found[]; why?: string };
      found = body.songs ?? [];
      if (!answer.ok) why = WHY[body.why ?? ''] ?? WHY.failed!;
    } catch {
      [found, why] = [[], WHY.failed!];
    }
    if (mine !== asked) return;
    // A pasted link is one song, and that is the one they want
    if (found.length === 1 && /youtu\.?be/.test(q) && !why) return play(found[0]!);
    says.textContent = why || (__CITY_PREVIEW__ ? 'Examples for the preview. The real site searches YouTube.' : found.length ? 'Pick one to play it.' : searches === false ? 'That video can’t be played here. Try another link.' : 'Nothing found. Try other words.');
    show(found);
  });
  again.addEventListener('click', () => {
    stop();
    words.select();
  });

  return {
    get on() { return on; },
    open() {
      here = true;
      void tune();
      box.hidden = false;
      box.classList.remove('is-small');
      place();
      again.hidden = !on;
      if (!on && !matchMedia('(pointer: coarse)').matches) words.focus({ preventScroll: true });
    },
    aside(stays) {
      here = false;
      if (on && !stays) stop();
      box.hidden = !on;
      box.classList.toggle('is-small', on);
      box.style.cssText = '';
    },
    off() {
      here = false;
      asked++;
      stop();
      box.hidden = true;
    },
  };
}
