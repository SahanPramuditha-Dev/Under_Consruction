import { crowd } from './crowd/line';
import { drawing, offerCity } from './graphics';
import { placeList } from './places';
import { isChristmas } from './season';

const root = document.documentElement;

// Someone who reads the light page is a visitor of the city too
if (root.dataset.light || drawing() !== 'good') {
  crowd.at(document.body.dataset.active || 'front');
  crowd.start();
}

if (root.dataset.light) void light();
else if (drawing() !== 'good' && !document.body.dataset.active) {
  // The front page with a picture of the city needs only its list of places, so the 3D code stays away
  root.classList.add('arrived');
  root.classList.toggle('in-christmas', isChristmas());
  document.getElementById('sound')!.hidden = true;
  placeList();
  if (drawing() === 'slow') offerCity();
} else city();

function city() {
  import('./main').catch((error) => {
    // A file from before a new version went up is gone, so the page is asked for again, once
    if (!/[?&]again/.test(location.search)) return location.replace(`${location.pathname}?again${location.hash}`);
    console.warn('The 3D city could not start.', error);
    root.classList.remove('opening', 'greeted');
    root.classList.add('no3d', 'arrived');
    placeList();
  });
}

/** The light front page (Light.astro), and the way from there into the city without loading a page. */
async function light() {
  const { leave } = await import('../light/light');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let going = false;

  /** What the city needs, from astro.config.mjs. The preview has everything on the page already. */
  const waiting = document.getElementById('to-city');
  const needs = JSON.parse(waiting?.textContent || '{"styles":[],"code":[]}') as { styles: string[]; code: string[] };
  /** The styles come in switched off, so the light page keeps its looks until it goes. */
  const styles = () => {
    const links = needs.styles.map((href) => Object.assign(document.createElement('link'), { rel: 'stylesheet', media: 'not all', href }));
    const ready = links.map((x) => new Promise((done) => (x.onload = x.onerror = done)));
    waiting?.before(...links);
    return Promise.all(ready);
  };
  // The code of the city comes in quietly while someone reads, so the satellite is there soon after they enter
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (drawing() === 'good' && !saving) setTimeout(() => !going && needs.code.forEach((file) => void fetch(file, { priority: 'low' }).catch(() => {})), 3000);

  async function enter(place = '') {
    if (going) return;
    going = true;
    if (drawing() === 'slow') {
      try {
        sessionStorage.setItem('city-anyway', 'yes');
      } catch {
        // Without storage the choice is asked for again on the next page
      }
      root.dataset.graphics = 'good';
      root.classList.remove('no3d');
    }
    await styles();
    // The way back leads to the light page again
    history.replaceState({ light: true }, '');
    addEventListener('popstate', (e) => (e.state as { light?: boolean } | null)?.light && location.reload());
    if (__CITY_PREVIEW__) location.hash = place || 'city';
    else history.pushState(null, '', '/?3d');
    leave();
    document.querySelectorAll<HTMLLinkElement | HTMLStyleElement>('head [media="not all"]').forEach((x) => (x.media = 'all'));
    delete root.dataset.light;
    scrollTo({ top: 0, behavior: 'instant' });
    if (!place && !calm) root.classList.add('opening');
    city();
  }

  document.addEventListener('click', (e) => {
    if (going || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const to = (e.target as Element).closest<HTMLElement>('#light [data-enter], #light [data-to]');
    // A place has a page of its own. Only the preview, which is a single page, goes there from here
    if (!to || (to.dataset.to && !__CITY_PREVIEW__)) return;
    e.preventDefault();
    if (to.dataset.enter !== undefined) to.textContent = 'Opening the city…';
    void enter(to.dataset.to);
  });
}
