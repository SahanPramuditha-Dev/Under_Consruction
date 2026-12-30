import { HOME_TITLE, NAME } from '../seo';
import { isChristmas } from './season';
import { festive } from './midnight';
import { startWork, stopWork } from './work';
import { startComputer, stopComputer } from './computer';
import { scamTest } from './scam';
import type { City as CityType, Inset } from './city';
import { cityTime, isDark, type TimeMode } from './sky';
import type { Telescope } from './telescope/telescope';
import type { Museum } from './museum/museum';
import type { Undersea } from './undersea/undersea';
import type { Blackbird } from './blackbird/blackbird';
import type { Lair, Out } from './lair/lair';
import type { Patrol } from './drone/patrol';
import { FLIGHT, type Plane } from '../blackbird';
import type { Mission } from './spy/mission';
import { keypad } from './lock';
import { MISSION, STEPS } from '../mission';
import { readSignal, type Signal } from './spy/signals';
import { dreamForm, dreamLink, readDream, type Dream } from './dreams';
import { BEAT, LAUNCH } from './countdown';
import { keepSound, Sound, wantsSound } from './sound';
import { letterForm } from './letter';
import { turnPictures } from './shots';
import { flightBoard } from './board';
import { crowd } from './crowd/line';
import { cinemaVisit } from './cinema/visit';
import { courtVisit } from './court/visit';
import { goods, shopVisit } from './shop/visit';
import { cafeVisit } from './cafe/visit';
import { clockVisit } from './tower/visit';
import { MOMENTS } from '../tower';
import { dailyVisit } from './daily/visit';
import { readMessage, skyMessages } from './messages';
import { readWish } from './wish';
import { STOPS } from './stops';
import { askWeather } from './weather';
import { placeList } from './places';
import { drawing, offerCity } from './graphics';
import type { Opening } from './opening/opening';
import type { Place } from './types';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const root = document.documentElement;
const places = JSON.parse($('city-data').textContent!) as Place[];
/** Previous and Next go through the places that are open. */
const tour = places.filter((p) => p.tour && p.open).sort((a, b) => a.order - b.order);
const byId = new Map(places.map((p) => [p.id, p]));
const panel = $('panel');
const menu = $<HTMLDialogElement>('places');
const card = $('card');
const desk = $<HTMLDialogElement>('desk');
const pc = $<HTMLDialogElement>('pc');
/** The screens that fill the page: the projects in the Lab, and the computer in my room. */
const desks = [desk, pc];
const sound = new Sound();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const homeTitle = NAME;

let city: CityType | null = null;
let party: ReturnType<typeof festive>;
let active: string | null = null;
/** The room someone is in, for a place with several. */
let room: string | null = null;

/* ---------- addresses ---------- */

// The real site uses /school/. The shared preview is a single file, so it uses #school.
const address = (id: string | null) => (__CITY_PREVIEW__ ? (id ? `#${id}` : '#city') : id ? `/${id}/` : '/');
const written = () => (__CITY_PREVIEW__ ? location.hash.slice(1) : location.pathname.replace(/^\/|\/$/g, ''));
/** The film in the address, such as /cinema/one-day/. The preview writes #cinema-one-day. */
const filmFromAddress = () => written().match(/^cinema[/-](.+)$/)?.[1] ?? null;
const fromAddress = () => {
  const id = filmFromAddress() ? 'cinema' : written();
  return byId.has(id) ? id : null;
};

/* ---------- moving around ---------- */

/** The words sit over the picture, so the camera keeps the building clear of them. */
function inset(): Inset {
  if (!$('car').hidden) return innerWidth <= 760 ? { left: 0, right: 0, bottom: innerHeight - $('car').getBoundingClientRect().top } : { left: innerWidth * 0.32, right: 0, bottom: innerHeight * 0.06 };
  if (!$('ride').hidden) return innerWidth <= 760 ? { left: 0, right: 0, bottom: innerHeight - $('ride').getBoundingClientRect().top } : { left: innerWidth * 0.16, right: 0, bottom: innerHeight * 0.08 };
  const beside = cinema?.inset() ?? shop?.inset() ?? cafe?.inset() ?? years?.inset() ?? court?.inset();
  if (beside) return beside;
  if (viewing) return { left: 0, right: 0, bottom: innerHeight - $('photo').getBoundingClientRect().top };
  if (lock && !lock.box.hidden) {
    const { top, left } = lock.box.getBoundingClientRect();
    return innerWidth <= 760 ? { left: 0, right: 0, bottom: innerHeight - top } : { left: innerWidth * 0.2, right: innerWidth - left, bottom: innerHeight * 0.06 };
  }
  // An open card gets a side of the screen to itself, so it never covers what it is about
  if (cardFor && innerWidth > 760) return { left: innerWidth * 0.06, right: card.offsetWidth + 30, bottom: innerHeight * 0.14 };
  if (innerWidth <= 760) {
    const words = panel.hidden ? $('intro') : card.hidden ? panel : card;
    return { left: 0, right: 0, bottom: Math.max(0, innerHeight - words.getBoundingClientRect().top - 30) };
  }
  return panel.hidden ? { left: innerWidth * 0.08, right: 0, bottom: innerHeight * 0.08 } : { left: innerWidth * (room ? 0.2 : active === 'cinema' || active === 'newspaper' ? 0.42 : active === 'signal-tower' ? 0.4 : 0.34), right: 0, bottom: innerHeight * 0.14 };
}

function neighbour(step: number) {
  const at = tour.findIndex((p) => p.id === active);
  if (at < 0) return tour[step > 0 ? 0 : tour.length - 1]!;
  return tour[(at + step + tour.length) % tour.length]!;
}

function pointToPlaces() {
  for (const [link, step] of [['previous', -1], ['next', 1]] as const) {
    const to = neighbour(step);
    const a = $<HTMLAnchorElement>(link);
    a.href = address(to.id);
    a.dataset.place = to.id;
    delete a.dataset.room;
    a.querySelector('b')!.textContent = to.name;
    // With one open place there is nothing before or after it. From the others, Next leads there.
    const visiting = byId.get(active ?? '')?.open;
    // and with two, both ways lead to the same one
    a.hidden = (tour.length < 2 && (visiting || step < 0)) || (tour.length === 2 && step < 0);
    if (step > 0) a.querySelector('span')!.textContent = visiting ? 'Next' : 'Open now';
  }
}

function show(id: string | null, { push = true, focus = true } = {}) {
  if (id) leaveOpening();
  if (active === 'clock-tower' && id !== active) party?.leave();
  active = id;
  room = null;
  closeCard(false);
  if (id !== 'cinema') cinema?.at(false);
  shop?.at(false);
  cafe?.at(false);
  if (id !== 'clock-tower') years?.at(false);
  court?.at(false);
  daily?.at(id === 'newspaper');
  const place = id ? byId.get(id)! : null;
  document.querySelectorAll<HTMLElement>('[data-article]').forEach((a) => (a.hidden = a.dataset.article !== id));
  panel.hidden = !place;
  panel.scrollTop = 0;
  $('intro').hidden = !!place;
  root.classList.toggle('visiting', !!place);
  // The page of a film brings a title of its own
  if (push || !filmFromAddress()) document.title = place ? `${place.name} · ${homeTitle}` : HOME_TITLE;
  if (push) {
    if (__CITY_PREVIEW__) location.hash = address(id);
    else history.pushState(null, '', address(id));
  }
  showRoomText();
  pointToPlaces();
  followClock();
  lock?.show(id === 'secret-lair' && !!city);
  if (id === 'secret-lair' && lock?.known) setTimeout(() => active === id && warmLair(), 2600);
  else if (id !== 'secret-lair') coolLair();
  // Once the camera has arrived
  if (id === 'museum') setTimeout(warmMuseum, 2200);
  else coolMuseum();
  root.classList.toggle('at-hatch', !!lock && !lock.box.hidden);
  root.classList.toggle('at-signal', id === 'signal-tower');
  if (place) {
    city?.showPlace(place.id, inset());
    if (focus) panel.querySelector<HTMLElement>(`[data-article="${id}"] :is(h1, h2)`)?.focus({ preventScroll: true });
  } else city?.showOverview(inset());
  if (id === 'cinema') cinema?.at(true);
  if (id === 'shop') {
    shop?.at(true);
    cafe?.reviews();
  }
  if (id === 'coffee-shop') cafe?.at(true);
  if (id === 'basketball-court') court?.at(true);
  whereAmI();
}
/** Tells the others in the city which place this is. */
const whereAmI = () => crowd.at(active ?? 'city', room ?? '');

/** Shows the words for the room someone is in, and points the buttons at the rooms next door. */
function showRoomText() {
  const article = panel.querySelector<HTMLElement>(`[data-article="${active}"]`);
  article?.classList.toggle('is-in-room', !!room);
  root.classList.toggle('in-room', !!room);
  article?.querySelectorAll<HTMLElement>('[data-in-room]').forEach((s) => s.classList.toggle('is-here', s.dataset.inRoom === room));
  $('leave').textContent = room ? 'Go outside' : 'Back to the city';
}

function enterRoom(id: string | null) {
  if (room === id) return;
  closeCard(false);
  room = id;
  showRoomText();
  if (byId.get(active!)!.things.some((t) => t.view === 'sky' && t.room === id)) void loadSky().catch(() => (sky = null));
  if (id) {
    const rooms = byId.get(active!)!.rooms;
    const at = rooms.findIndex((r) => r.id === id);
    for (const [link, step] of [['previous', -1], ['next', 1]] as const) {
      const to = rooms[(at + step + rooms.length) % rooms.length]!;
      const a = $<HTMLAnchorElement>(link);
      a.dataset.room = to.id;
      a.hidden = false;
      a.querySelector('span')!.textContent = step > 0 ? 'Next' : 'Previous';
      a.querySelector('b')!.textContent = to.name;
    }
  } else {
    pointToPlaces();
  }
  city?.enterRoom(id, inset());
  whereAmI();
  if (id && !looked) root.classList.add('new-here');
  if (id) panel.querySelector<HTMLElement>(`[data-article="${active}"] .is-here h3`)?.focus({ preventScroll: true });
  else panel.querySelector<HTMLElement>('#things .tag--door')?.focus({ preventScroll: true });
}

/* ---------- the card beside a thing in a room ---------- */

let cardFor: string | null = null;

/** Says once that the view can be dragged. */
let looked = false;
function stopHint() {
  if (!root.classList.contains('new-here')) return;
  looked = true;
  root.classList.remove('new-here');
}

/** The telescope's sky is its own part of the page, fetched the first time someone looks through it. */
let sky: Promise<Telescope> | null = null;
const loadSky = () => (sky ??= import('./telescope/telescope').then((m) => new m.Telescope(reducedMotion)));

function lookUp(id: string) {
  const ready = loadSky();
  root.classList.add('reading');
  const button = [...panel.querySelectorAll<HTMLElement>('#things button')].find((b) => b === document.activeElement);
  const open = async () => {
    const view = await ready.catch(() => null);
    if (cardFor !== id) return;
    if (!view) return showCard(id);
    city?.rest(true);
    skyOpen = true;
    view.show(() => {
      skyOpen = false;
      cardFor = null;
      root.classList.remove('reading');
      city?.rest(false);
      city?.focusThing(null);
      button?.focus({ preventScroll: true });
    });
  };
  cardFor = id;
  if (!city?.lookThrough(id, () => void open())) void open();
}

/* ---------- the bus ---------- */

/** The stops, in the order the bus gets to them. */
$('ride-line').innerHTML = STOPS.map((s) => `<li data-stop="${s.place}"></li>`).join('');
function getOn() {
  if (!city || reducedMotion) return;
  if (active) show(null, { focus: false });
  root.classList.add('riding');
  $('intro').hidden = true;
  $('ride').hidden = false;
  $('ride-seat').setAttribute('aria-pressed', 'false');
  city.getOn(inset());
  crowd.at('city', 'bus');
  onRide(city.riding);
  city.refit(inset());
  sound.dingDong();
  $('ride-place').focus({ preventScroll: true });
}
/** What the guide says: the next stop on the way, and the place itself while the doors are open. */
function onRide(now: { place: string; standing: boolean } | null) {
  if (!now) {
    if ($('ride').hidden) return;
    $('ride').hidden = true;
    root.classList.remove('riding');
    whereAmI();
    $('intro').hidden = !!active;
    return;
  }
  const place = byId.get(now.place)!;
  $('ride-when').textContent = now.standing ? 'This stop' : 'Next stop';
  $('ride-place').textContent = place.name;
  $('ride-text').textContent = document.querySelector(`[data-article="${now.place}"] .summary`)?.textContent ?? '';
  const visit = $<HTMLAnchorElement>('ride-visit');
  visit.href = address(now.place);
  visit.dataset.place = now.place;
  visit.textContent = now.standing ? 'Get off here' : 'Go there now';
  document.querySelectorAll<HTMLElement>('[data-stop]').forEach((li) => {
    li.classList.toggle('is-next', li.dataset.stop === now.place);
    li.classList.toggle('is-here', li.dataset.stop === now.place && now.standing);
  });
  if (now.standing) sound.dingDong();
}
document.getElementById('bus-in')?.addEventListener('click', getOn);
$('ride-out').addEventListener('click', () => {
  city?.showOverview(inset());
  document.getElementById('bus-in')?.focus({ preventScroll: true });
});
$('ride-seat').addEventListener('click', (e) => {
  const button = e.currentTarget as HTMLElement;
  const seat = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(seat));
  city?.takeSeat(seat);
});
addEventListener('keydown', (e) => e.key === 'Escape' && !$('ride').hidden && !document.querySelector('dialog[open]') && $('ride-out').click());

/* ---------- the car ---------- */

function seeCar() {
  if (!city) return;
  if (active) show(null, { focus: false });
  root.classList.add('riding');
  $('intro').hidden = true;
  $('car').hidden = false;
  city.seeCar(inset());
  readSpeed();
  $('car-name').focus({ preventScroll: true });
}
/** The speedometer: the number, and the bar up to the car's top speed. */
function readSpeed() {
  if (!city || $('car').hidden) return;
  const speed = Math.round(city.carSpeed);
  $('car-speed').textContent = String(speed);
  $('car-bar').style.scale = `${speed / Number($('car-bar').dataset.top)} 1`;
  setTimeout(readSpeed, 160);
}
function leaveCar() {
  if ($('car').hidden) return;
  $('car').hidden = true;
  if ($('ride').hidden) root.classList.remove('riding');
  $('intro').hidden = !!active || !$('ride').hidden;
}
document.getElementById('car-see')?.addEventListener('click', seeCar);
document.querySelectorAll('[data-go-in]').forEach((b) => b.addEventListener('click', () => city && enterRoom(byId.get(active!)!.rooms[0]!.id)));
document.getElementById('whole-city')?.addEventListener('click', () => city?.showOverview(inset()));
$('car-out').addEventListener('click', () => {
  city?.showOverview(inset());
  document.getElementById('car-see')?.focus({ preventScroll: true });
});
addEventListener('keydown', (e) => e.key === 'Escape' && !$('car').hidden && !document.querySelector('dialog[open]') && $('car-out').click());

/** The undersea tour is fetched while the submarine goes under. */
let sea: Promise<Undersea> | null = null;
let touring = false;
async function takeTour() {
  if (touring || !city) return;
  touring = true;
  root.classList.add('diving');
  const ready = (sea ??= import('./undersea/undersea').then((m) => new m.Undersea(reducedMotion, sound)));
  const under = await new Promise<boolean>((done) => city!.dive(done));
  if (!under) {
    root.classList.remove('diving');
    touring = false;
    return;
  }
  const back = () => {
    city!.rest(false);
    city!.resurface();
    root.classList.remove('diving');
    touring = false;
    $('board-submarine').focus({ preventScroll: true });
    whereAmI();
  };
  const tour = await ready.catch(() => (sea = null));
  if (!tour) return back();
  crowd.at('harbour', 'tour');
  await tour.show(() => city!.rest(true), back);
}
document.getElementById('board-submarine')?.addEventListener('click', () => void takeTour());

/* ---------- the museum ---------- */
let museum: Promise<Museum> | null = null;
const openMuseum = () => (museum ??= import('./museum/museum').then((m) => new m.Museum(reducedMotion, sound)));
/** While someone stands in front of it, the halls are made ready. Phones only fetch the code, as two pictures in 3D at once are a lot for them. */
function warmMuseum() {
  if (active !== 'museum' || touring || !city || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const small = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
  openMuseum().then((m) => active === 'museum' && !touring && !small && m.prepare(city!.darkness)).catch(() => (museum = null));
}
const coolMuseum = () => void museum?.then((m) => m?.forget()).catch(() => null);
async function visitMuseum() {
  if (touring || !city) return;
  touring = true;
  root.classList.add('diving');
  const back = () => {
    city!.rest(false);
    root.classList.remove('diving');
    touring = false;
    $('museum-in').focus({ preventScroll: true });
    whereAmI();
    setTimeout(warmMuseum, 1500);
  };
  const inside = await openMuseum().catch(() => (museum = null));
  if (!inside) return back();
  await inside.show(city.darkness, () => city!.rest(true), back);
}
document.getElementById('offices-boards')?.addEventListener('click', () => city?.goCloser('boards'));
document.getElementById('museum-in')?.addEventListener('click', () => void visitMuseum());

/** The second click on a building that has no rooms of its own. */
function goInside(id: string) {
  const ways: Record<string, () => void> = {
    museum: () => void visitMuseum(),
    cinema: () => cinema?.enter(),
    harbour: () => void takeTour(),
    airport: () => board.open(),
    newspaper: () => daily?.click('door'),
    'coffee-shop': () => cafe?.enter(),
    'signal-tower': () => $(agent() ? 'spy-free' : 'spy-start').click(),
    'clock-tower': () => years?.open(),
    'secret-lair': () => (lock?.known ? climbDown() : lock?.ask()),
  };
  ways[id]?.();
}

/* ---------- the secret lair ---------- */

const lock = keypad({ sound, city: () => city, typing: () => warmLair(), opened: () => climbDown() });
/** The lair is built while someone types the PIN, so the way down has nothing to wait for. */
let lair: Promise<Lair> | null = null;
let built = false;
function warmLair() {
  if (built || !city) return;
  built = true;
  lair ??= import('./lair/lair').then((m) => new m.Lair(reducedMotion, sound, places));
  lair.then((l) => l.prepare()).catch(() => (built = false));
}
/** Whoever leaves the hatch without going down doesn't need the room. */
function coolLair() {
  if (!built || touring) return;
  built = false;
  void lair?.then((l) => l.forget()).catch(() => null);
}
function climbDown() {
  if (touring || !city) return;
  touring = true;
  root.classList.add('diving');
  lock!.show(true);
  root.classList.remove('at-hatch');
  sound.hatch();
  warmLair();
  let waiting = true;
  const ready = lair!.then(async (l) => (await l.prepare(), l)).catch(() => (lair = null));
  void ready.then(() => (waiting = false));
  const back = (out: Out) => {
    if (out.down) {
      built = false;
      return void hangar();
    }
    if (out.drone) {
      built = false;
      return void flyDrone();
    }
    city!.rest(false);
    root.classList.remove('diving');
    touring = built = false;
    if (out.launch) return launch();
    if (out.to) return show(out.to);
    city!.comeUp();
    $('climb-down').focus({ preventScroll: true });
  };
  const enter = async () => {
    const inside = await ready;
    if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __lair: inside });
    if (!inside) return back({});
    await inside.show(() => city!.rest(true), back);
  };
  let entered = false;
  city.goDown({
    ready: () => !waiting,
    near() {
      entered = true;
      void enter();
    },
    done(under) {
      if (entered) return;
      if (under) return void enter();
      root.classList.remove('diving');
      touring = false;
      coolLair();
    },
  });
}
document.getElementById('climb-down')?.addEventListener('click', climbDown);

/* ---------- the drone ---------- */

/** Its controls stand in the lair. Whoever leaves them comes up at the hatch. */
let patrol: Promise<Patrol> | null = null;
async function flyDrone() {
  if (!city) return;
  touring = true;
  root.classList.add('diving');
  // Dark until it is in the air
  $('drone').hidden = false;
  $('drone').classList.add('is-loading');
  city.rest(false);
  const flying = await (patrol ??= import('./drone/patrol').then((m) => new m.Patrol(reducedMotion, sound))).catch((error) => {
    console.warn('The drone could not be fetched.', error);
    return (patrol = null);
  });
  const back = () => {
    $('drone').hidden = true;
    root.classList.remove('diving');
    touring = false;
    if (active !== 'secret-lair') return;
    city!.comeUp();
    $('climb-down').focus({ preventScroll: true });
  };
  if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __drone: flying });
  if (!flying) return back();
  flying.send = async (find) => {
    const veil = $('nightjar-veil');
    let inside: { helped: boolean } | null = null;
    const home = () => {
      flying.helped = !!inside?.helped;
      $('drone').hidden = false;
      $('drone').classList.add('is-loading');
      city!.unwatch();
      void flying.show(city!, back);
    };
    try {
      const made = await (heli ??= import('./nightjar/nightjar'));
      veil.classList.add('is-on');
      $('drone').hidden = true;
      city!.unwatch();
      inside = city!.watch((world) => new made.Nightjar(world, sound, home, find));
      if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __nightjar: inside });
      setTimeout(() => veil.classList.remove('is-on'), 420);
    } catch (error) {
      console.warn('The Nightjar could not come.', error);
      heli = null;
      veil.classList.remove('is-on');
      home();
    }
  };
  await flying.show(city, back);
}
if (__CITY_PREVIEW__) {
  // Only here: a way in without the PIN
  const enter = document.createElement('button');
  enter.type = 'button';
  enter.className = 'button button--gold bird-try drone-try';
  enter.textContent = 'Try the drone';
  enter.addEventListener('click', () => !touring && void flyDrone());
  document.body.append(enter);
}

/* ---------- the hangar under the lair, and the SR-71 ---------- */

let bird: Promise<Blackbird> | null = null;
async function hangar() {
  if (!city) return;
  touring = true;
  root.classList.add('diving');
  const inside = await (bird ??= import('./blackbird/blackbird').then((m) => new m.Blackbird(reducedMotion, sound))).catch((error) => {
    console.warn('The hangar could not be opened.', error);
    return (bird = null);
  });
  const done = () => {
    city!.forgetRunway();
    city!.rest(false);
    root.classList.remove('diving', 'showing');
    touring = false;
    if (active === 'secret-lair') city!.comeUp();
  };
  if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __bird: inside });
  if (!inside) {
    sound.space(false);
    return done();
  }
  city.rest(true);
  await inside.show({ rest: (still) => city!.rest(still), film: (home, plane, clouds, over) => void runway(home, plane, clouds, over), stop: () => city!.stopShow(false), night: () => city!.darkness, prepare: async (plane) => city!.prepareRunway((await import('./blackbird/runway')).buildRunway, plane), done });
}
/** The runway opens, or the jet comes home to it. */
async function runway(home: boolean, plane: Plane, clouds: () => void, over: () => void) {
  const [step, end, stop] = [$('delivery-step'), $('delivery-end'), $('show-stop')];
  const { buildRunway } = await import('./blackbird/runway');
  if (active) show(null, { focus: false });
  root.classList.remove('diving');
  root.classList.add('showing');
  let last = '';
  let above = false;
  city!.startRunway({
    build: buildRunway, home, plane,
    onTime(t, c) {
      const words = home ? (t > c.words && t < c.words + 3 ? FLIGHT.home : '') : t < c.scan ? '' : t < c.scan + 3 ? FLIGHT.up : t < c.lock ? '' : t < c.go ? FLIGHT.one : t < c.wait ? FLIGHT.two : t < c.roll ? FLIGHT.burn : t < c.roll + 1.6 ? FLIGHT.go : '';
      if (words !== last) {
        last = words;
        if (words) step.textContent = words;
        step.classList.toggle('is-on', !!words);
      }
      if (t >= c.clouds && !above) {
        above = true;
        clouds();
      }
    },
    onEnd() {
      [step, end].forEach((el) => el.classList.remove('is-on'));
      root.classList.remove('showing');
      root.classList.add('diving');
      over();
    },
  });
  stop.focus({ preventScroll: true });
}
/* ---------- the Nightjar ---------- */

/** The helicopter has the city's own picture, so nothing else has to be drawn for it. */
let heli: Promise<typeof import('./nightjar/nightjar')> | null = null;
async function nightjar() {
  if (touring || !city) return;
  touring = true;
  root.classList.add('diving');
  const veil = $('nightjar-veil');
  veil.classList.add('is-on');
  const back = () => {
    city!.unwatch();
    root.classList.remove('diving');
    touring = false;
    if (active === 'secret-lair') $('nightjar-in').focus({ preventScroll: true });
  };
  try {
    const [made] = await Promise.all([(heli ??= import('./nightjar/nightjar')), new Promise((r) => setTimeout(r, reducedMotion ? 0 : 450))]);
    const inside = city.watch((world) => new made.Nightjar(world, sound, back));
    if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __nightjar: inside });
    setTimeout(() => veil.classList.remove('is-on'), 120);
  } catch (error) {
    console.warn('The hangar of the Nightjar could not be opened.', error);
    heli = null;
    veil.classList.remove('is-on');
    back();
  }
}
document.getElementById('nightjar-in')?.addEventListener('click', () => void nightjar());

if (__CITY_PREVIEW__) {
  const fly = document.createElement('button');
  fly.type = 'button';
  fly.className = 'button button--gold bird-try nightjar-try';
  fly.textContent = 'Try the Nightjar';
  fly.addEventListener('click', () => void nightjar());
  document.body.append(fly);
  // Only here: a way in without finding all the targets first
  const enter = document.createElement('button');
  enter.type = 'button';
  enter.className = 'button button--gold bird-try';
  enter.textContent = 'Try the jets';
  enter.addEventListener('click', () => !touring && void hangar());
  document.body.append(enter);
}

/* ---------- the Signal tower ---------- */

/** The spy mission and the satellite are fetched when somebody wants them. */
let spy: Promise<Mission> | null = null;
const agent = () => {
  try {
    return localStorage.getItem('night-eye') !== null;
  } catch {
    return false;
  }
};
const offerSatellite = () => ($('spy-free').hidden = !agent());
offerSatellite();
async function satellite() {
  touring = true;
  root.classList.add('diving');
  crowd.at('signal-tower', 'satellite');
  const back = (to?: string) => {
    city!.rest(false);
    root.classList.remove('diving');
    touring = false;
    offerSatellite();
    whereAmI();
    if (to === 'letterbox') {
      show('home');
      openThing('letterbox');
      return void spy?.then((m) => m?.letter && letter.begin(m.letter.name, m.letter.words));
    }
    if (to) {
      if (to === 'secret-lair') city!.setTime('night');
      return show(to);
    }
    if (active !== 'signal-tower') return;
    city!.outOfSignal(inset());
    $(agent() ? 'spy-free' : 'spy-start').focus({ preventScroll: true });
  };
  const mission = await (spy ??= import('./spy/mission').then((m) => new m.Mission(reducedMotion, sound, city!))).catch((error) => {
    console.warn('The satellite could not start.', error);
    return (spy = null);
  });
  if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __spy: mission });
  if (!mission) back();
  return { mission, back };
}
async function answerCall() {
  if (touring || !city) return;
  let [waiting, entered] = [true, false];
  const { mission, back } = await satellite();
  if (!mission) return;
  void mission.prepare().then(() => (waiting = false)).catch((error) => {
    console.warn('The mission could not start.', error);
    entered = true;
    back();
  });
  const enter = () => {
    entered = true;
    void mission.show(() => city!.rest(true), back);
  };
  city.enterSignal({
    ready: () => !waiting,
    near: enter,
    done(inside) {
      if (entered) return;
      if (inside) return void (function wait() {
        if (waiting) setTimeout(wait, 60);
        else enter();
      })();
      mission.leave();
      root.classList.remove('diving');
      touring = false;
      whereAmI();
    },
  });
}
/** Straight to the control screen: for agents who did the mission, and for a friend's signal. */
async function useSatellite(signal: Signal | null = null) {
  if (touring || !city) return;
  const { mission, back } = await satellite();
  if (!mission) return;
  try {
    await mission.prepare(false);
    await mission.use(() => city!.rest(true), back, signal);
  } catch (error) {
    console.warn('The satellite could not start.', error);
    mission.leave();
    back();
  }
}
document.getElementById('spy-free')?.addEventListener('click', () => void useSatellite());
/** A signal in the link is decoded as soon as nothing else is open. */
function awaitSignal(free: () => boolean) {
  let waiting = readSignal(location.hash);
  addEventListener('hashchange', () => (waiting = readSignal(location.hash) ?? waiting));
  setInterval(() => {
    if (!waiting || touring || !free() || !root.classList.contains('arrived') || document.hidden) return;
    const signal = waiting;
    waiting = null;
    root.classList.remove('greeted');
    void useSatellite(signal);
  }, 500);
}
document.getElementById('ship-out')?.addEventListener('click', () => ($('ship-news').textContent = city?.sendShip() ?? ''));
document.getElementById('spy-start')?.addEventListener('click', () => void answerCall());

/* ---------- the cinema ---------- */

const cinema = cinemaVisit({
  city: () => city,
  sound,
  still: reducedMotion,
  inset,
  address(film) {
    const name = film && document.querySelector(`#hall-next [data-film="${film}"] span`)?.textContent;
    document.title = `${name || 'Cinema'} · ${homeTitle}`;
    const to = film ? (__CITY_PREVIEW__ ? `#cinema-${film}` : `/cinema/${film}/`) : address('cinema');
    if (__CITY_PREVIEW__) location.hash = to;
    else if (location.pathname !== to) history.pushState(null, '', to);
  },
  letter() {
    show('home');
    openThing('letterbox');
  },
});

/* ---------- the shop ---------- */

const shop = shopVisit({ city: () => city, sound, inset });

/* ---------- the coffee shop ---------- */

const cafe = cafeVisit({
  city: () => city,
  sound,
  still: reducedMotion,
  inset,
  article: () => document.querySelector<HTMLAnchorElement>('#top-story:not([hidden])')?.href ?? null,
  letter() {
    show('home');
    openThing('letterbox');
  },
});
/** Straight to the notice board, from a link anywhere on the page. */
document.querySelectorAll<HTMLElement>('[data-to-board]').forEach((a) => a.addEventListener('click', (e) => {
  if (!city || !cafe) return;
  e.preventDefault();
  e.stopPropagation();
  if (menu.open) menu.close();
  if (active !== 'coffee-shop') show('coffee-shop', { focus: false });
  cafe.board(a.dataset.toBoard === 'reviews' ? 'reviews' : undefined);
}));

/* ---------- the clock tower ---------- */

const years = clockVisit({ city: () => city, inset });

/* ---------- the basketball court ---------- */

const court = courtVisit({ city: () => city, sound, inset });
/* ---------- the newspaper ---------- */

const daily = dailyVisit({ city: () => city, sound, still: reducedMotion, refit: () => city?.refit(inset()) });

/** What a visitor sends along with the rocket. */
const dreams = lock ? dreamForm() : null;
const MINE = 'dream';
const flown = (): Dream | null | undefined => {
  try {
    const kept = localStorage.getItem(MINE);
    return kept === null ? undefined : (JSON.parse(kept) as Dream | null);
  } catch {
    return undefined;
  }
};

/** Someone pressed the red button, or opened a link with a dream: the clock tower turns out to be something else. */
function launch(sent: Dream | null = null) {
  const [count, step, end, stop, copy] = [$('count'), $('step'), $('mission-end'), $('show-stop'), $('mission-copy')];
  const orbit = $('orbit');
  let dream = sent;
  let space: Opening | null = null;
  let last = '';
  let over = false;
  show(null);
  sound.hush(true);
  root.classList.add('showing', 'launching');
  copy.textContent = 'Copy the link to your star';
  const say = () => {
    $('mission-dream').textContent = dream ? `“${dream.words}”${dream.from ? ` From ${dream.from}` : ''}` : '';
    $('orbit-dream').textContent = dream ? `“${dream.words}”${dream.from ? ` From ${dream.from}` : ''}` : '';
    copy.hidden = !dream;
    copy.dataset.link = dream ? dreamLink(dream, document.body.dataset.site!) : '';
  };
  say();
  city!.startLaunch({
    name: MISSION.name,
    onTime(t) {
      const n = t >= -10 * BEAT && t < 0 ? Math.ceil(-t / BEAT) : 0;
      const number = n ? String(n) : '';
      if (number !== last) {
        last = number;
        count.textContent = number;
        count.getAnimations().forEach((a) => a.cancel());
        const [title, text] = n ? STEPS[10 - n]! : ['', ''];
        step.querySelector('b')!.textContent = title;
        step.querySelector('span')!.textContent = text;
        [...step.querySelectorAll('i')].forEach((dot, i) => dot.classList.toggle('is-lit', !!n && i <= 10 - n));
        if (number && !reducedMotion) count.animate([{ opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, offset: 0.18 }, { opacity: 1, scale: 1, offset: 0.86 }, { opacity: 0, scale: 0.92 }], { duration: BEAT * 1000, easing: 'ease-out', fill: 'forwards' });
      }
      step.classList.toggle('is-on', n > 0);
      const done = t >= LAUNCH.greeting;
      if (done && !end.classList.contains('is-on')) {
        end.classList.add('is-on');
        stop.textContent = 'Back to the city';
        try {
          localStorage.setItem(MINE, JSON.stringify(dream));
        } catch {}
      }
    },
    async onHold() {
      if (!sent) dream = await dreams!.ask();
      if (over) return;
      say();
      city!.showStars(!!dream, false);
      city!.carryOn();
      stop.focus({ preventScroll: true });
    },
    /** Up through the air: the picture changes to the one from space, and back. */
    async onSpace() {
      root.classList.add('orbiting');
      try {
        const { Orbit } = await import('./opening/orbit');
        if (over) return;
        const now = cityTime();
        space = new Orbit({ layer: orbit, sound, dark: isDark(now.hour), time: '' });
        if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __orbit: space });
        await new Promise((r) => setTimeout(r, 650));
        city!.rest(true);
        await space.play();
      } catch (error) {
        console.warn('The flight into space could not play.', error);
      }
      if (over) return;
      city!.rest(false);
      root.classList.replace('orbiting', 'orbited');
      const old = space;
      space = null;
      setTimeout(() => {
        root.classList.remove('orbited');
        old?.clear();
      }, 1300);
    },
    onEnd() {
      over = true;
      dreams!.drop();
      space?.clear();
      city!.rest(false);
      count.getAnimations().forEach((a) => a.cancel());
      count.textContent = '';
      [step, end].forEach((el) => el.classList.remove('is-on'));
      root.classList.remove('showing', 'launching', 'orbiting');
      stop.textContent = 'Skip';
      sound.hush(false);
      city!.showStars(!!flown(), flown() !== undefined);
    },
  });
  stop.focus({ preventScroll: true });
  $('orbit-skip').onclick = () => space?.end();
}
if (lock) {
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !root.classList.contains('launching') || $<HTMLDialogElement>('dream').open) return;
    if (root.classList.contains('orbiting')) $('orbit-skip').click();
    else city?.stopShow();
  });
  // Straight on to the letterbox, so the camera must not turn back to the city first
  $('mission-join').addEventListener('click', () => city?.stopShow(false), true);
  $('mission-copy').addEventListener('click', async (e) => {
    const button = e.currentTarget as HTMLElement;
    try {
      await navigator.clipboard.writeText(button.dataset.link!);
      button.textContent = 'Copied';
    } catch {
      // Some browsers don't let a page copy, so the link is there to be copied by hand
      $('mission-dream').textContent = button.dataset.link!;
      getSelection()?.selectAllChildren($('mission-dream'));
    }
  });
}
/** A dream that came with the address flies as soon as the city is there. */
function awaitDream(free: () => boolean) {
  if (!lock) return;
  let waiting = readDream(location.hash);
  addEventListener('hashchange', () => (waiting = readDream(location.hash) ?? waiting));
  setInterval(() => {
    if (!waiting || !free() || !root.classList.contains('arrived') || document.hidden) return;
    const dream = waiting;
    waiting = null;
    launch(dream);
  }, 700);
  if (flown() !== undefined) city!.showStars(!!flown(), true);
}

/** Leans in to a screen until it is the page. */
function sitDown(id: string, screen: HTMLDialogElement) {
  const [start, stop] = screen === pc ? [startComputer, stopComputer] : [startWork, stopWork];
  card.hidden = true;
  root.classList.add('reading');
  cardFor = id;
  const button = [...panel.querySelectorAll<HTMLElement>('#things button')].find((b) => b === document.activeElement);
  const open = () => {
    if (cardFor !== id) return;
    city?.rest(true);
    start();
    screen.showModal();
    $(`${screen.id}-title`).focus({ preventScroll: true });
  };
  screen.onclose = () => {
    stop();
    cardFor = null;
    root.classList.remove('reading');
    city?.rest(false);
    city?.focusThing(null);
    button?.focus({ preventScroll: true });
  };
  if (!city?.lookThrough(id, open)) open();
}
desks.forEach((d) => $(`${d.id}-close`).addEventListener('click', () => d.close()));
scamTest();
let skyOpen = false;

function openThing(id: string, picture?: string) {
  const view = byId.get(active!)?.things.find((t) => t.id === id)?.view;
  if (view === 'photos' || picture) return lookAt(id, picture);
  if (viewing) leavePhoto();
  if (view === 'letter') return cardFor === id ? closeCard() : showCard(id);
  if (view) return void (cardFor === id || (view === 'sky' ? lookUp(id) : sitDown(id, view === 'computer' ? pc : desk)));
  const worked = city?.press(id, cardFor !== id);
  if (cardFor === id) return worked ? offer() : closeCard();
  showCard(id);
}

/* ---------- photos, one at a time ---------- */

/** The photo someone walked up to, and the ones next to it. */
let viewing: { list: string[]; at: number } | null = null;

/** Walks up to a photo. Clicking the same one again, or the wall beside it, steps back. */
function lookAt(thing: string, picture?: string) {
  const { pictures } = byId.get(active!)!;
  const list = Object.keys(pictures).filter((id) => pictures[id]!.thing === thing);
  // Without a photo in it yet, a frame has its words on a card like anything else
  if (!list.length) return cardFor === thing ? closeCard() : showCard(thing);
  if (viewing && (!picture || viewing.list[viewing.at] === picture)) return closeCard();
  card.hidden = true;
  cardFor = thing;
  viewing = { list, at: picture ? list.indexOf(picture) : 0 };
  $('photo').hidden = false;
  root.classList.add('reading', 'viewing');
  showPhoto();
  $('photo-words').focus({ preventScroll: true });
}

function showPhoto() {
  const { list, at } = viewing!;
  const { caption } = byId.get(active!)!.pictures[list[at]!]!;
  const one = list.length < 2;
  $('photo-caption').textContent = caption;
  $('photo-count').textContent = one ? '' : `${at + 1} of ${list.length}`;
  $('photo-count').hidden = $('photo-previous').hidden = $('photo-next').hidden = one;
  city?.focusThing(cardFor, inset(), list[at]!);
}

function turnPhoto(step: number) {
  if (!viewing || viewing.list.length < 2) return;
  viewing.at = (viewing.at + step + viewing.list.length) % viewing.list.length;
  showPhoto();
}

function leavePhoto() {
  viewing = null;
  cardFor = null;
  $('photo').hidden = true;
  root.classList.remove('viewing');
}
$('photo-close').addEventListener('click', () => closeCard());
$('photo-previous').addEventListener('click', () => turnPhoto(-1));
$('photo-next').addEventListener('click', () => turnPhoto(1));

/** Puts what the open thing can do on its card, such as switching the radio off. */
function offer() {
  const words = cardFor ? city?.offers(cardFor) : undefined;
  $('card-do').hidden = !words;
  $('card-do').textContent = words ?? '';
}
$('card-do').addEventListener('click', () => cardFor && city?.press(cardFor) && offer());

function showCard(id: string) {
  const source = panel.querySelector<HTMLDetailsElement>(`[data-article="${active}"] [data-thing="${id}"]`);
  if (!source) return;
  cardFor = id;
  $('card-title').textContent = source.querySelector('summary')!.textContent;
  const writing = byId.get(active!)!.things.find((t) => t.id === id)?.view === 'letter';
  card.classList.toggle('is-letter', writing);
  $('letter-box').hidden = !writing;
  if (writing) letter.open();
  $('card-body').replaceChildren(...[...source.querySelectorAll(':scope > :is(p, ol, .shots)')].slice(0, writing ? 1 : undefined).map((p) => p.cloneNode(true)));
  card.classList.toggle('has-shots', !!$('card-body').querySelector('.shots'));
  offer();
  card.scrollTop = 0;
  card.hidden = false;
  root.classList.add('reading');
  turnPictures($('card-body'));
  city?.focusThing(id, inset());
  card.focus({ preventScroll: true });
}

function closeCard(back = true) {
  if (!cardFor) return;
  const button = panel.querySelector<HTMLElement>('#things [aria-expanded="true"]');
  if (viewing) leavePhoto();
  cardFor = null;
  card.hidden = true;
  root.classList.remove('reading');
  if (!back) return;
  city?.focusThing(null, inset());
  button?.focus({ preventScroll: true });
}
$('card-close').addEventListener('click', () => closeCard());

const letter = letterForm((name) => {
  if (!cardFor || !city) return;
  city.press(cardFor);
  // The letter is on its way already, whatever happens on the screen now
  if (!reducedMotion) setTimeout(() => city && !root.classList.contains('showing') && deliver(name), 1100);
});
let delivered = false;

/** The film of a letter's way to Sahan. The next letters of the same visit get only its beginning. */
function deliver(name: string) {
  const [step, end, stop] = [$('delivery-step'), $('delivery-end'), $('show-stop')];
  const short = delivered;
  delivered = true;
  let last = '';
  show(null, { focus: false });
  sound.hush(true);
  root.classList.add('showing');
  const first = name.trim().split(/\s+/)[0] ?? '';
  end.querySelector('span')!.textContent = __CITY_PREVIEW__ ? 'This is only the preview, so no letter was sent.' : first ? `Thank you, ${first}.` : 'Thank you.';
  city!.startDelivery({
    short,
    onTime(t, c) {
      const words = t < c.scan + 0.9 ? '' : t < c.lock - 0.3 ? 'Scanning the letter' : t < c.go + 1 ? 'Capsule locked' : t < c.wait ? '' : t < c.drop + 1.4 ? 'The plane is waiting' : t < c.shut ? '' : t < c.up - 0.2 ? 'Letter on board' : t < c.up + 2.6 ? 'Taking off' : '';
      if (words !== last) {
        last = words;
        if (words) step.textContent = words;
        step.classList.toggle('is-on', !!words);
      }
      if (t >= c.words && !end.classList.contains('is-on')) {
        end.classList.add('is-on');
        stop.textContent = 'Back to the city';
      }
    },
    onEnd() {
      [step, end].forEach((el) => el.classList.remove('is-on'));
      root.classList.remove('showing');
      stop.textContent = 'Skip';
      sound.hush(false);
    },
  });
  stop.focus({ preventScroll: true });
}
if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __deliver: deliver, __runway: async (home: boolean, plane: Plane = 'blackbird') => city!.startRunway({ build: (await import('./blackbird/runway')).buildRunway, home, plane, onTime() {}, onEnd() {} }) });

/** Beside the thing where there is room, and always fully on screen. On phones the stylesheet docks it instead. */
function placeCard(box: { left: number; right: number; top: number }) {
  const { offsetWidth: w, offsetHeight: h } = card;
  const left = Math.max(20, Math.min(box.right + 16, innerWidth - w - 20));
  const top = Math.max(84, Math.min(box.top, innerHeight - h - 110));
  card.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-place], a[data-home], a[data-letter]');
  // Without the 3D city, a contact link opens an email instead
  if (!link || (link.dataset.letter && !city)) return;
  // and the other links open the page of the place, which has its picture
  if (drawing() !== 'good') return;
  e.preventDefault();
  if (menu.open) menu.close();
  desks.find((d) => d.open)?.close();
  if (link.dataset.letter) {
    show(link.dataset.letter);
    return openThing('letterbox');
  }
  if (room && link.dataset.room) return enterRoom(link.dataset.room);
  if (room && link.id === 'leave') return enterRoom(null);
  const to = link.dataset.place ?? null;
  if (to === active && room) enterRoom(null);
  else if (to !== active || to === null) show(to);
});
$('city').addEventListener('pointerdown', stopHint);
$('hint').addEventListener('animationend', stopHint);
addEventListener('popstate', () => {
  const id = fromAddress();
  if (id !== active) show(id, { push: false });
  if (id === 'cinema') cinema?.book(filmFromAddress(), false);
});
// Inside a house, the arrow keys walk to the next room or the one before.
addEventListener('keydown', (e) => {
  if (!room || menu.open || desks.some((d) => d.open) || skyOpen || (cardFor && !viewing) || e.ctrlKey || e.metaKey || e.altKey) return;
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (step && viewing) turnPhoto(step);
  else if (step) $(e.key === 'ArrowRight' ? 'next' : 'previous').click();
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && shop?.close()) return e.preventDefault();
  if (e.key !== 'Escape' || party?.playing || menu.open || desks.some((d) => d.open) || !active || skyOpen) return;
  if (cardFor) closeCard();
  else if (shop?.back() || cafe?.back() || years?.back() || court?.back() || daily?.back()) return;
  else if (room) enterRoom(null);
  else show(null);
});

/* ---------- menu and search ---------- */

placeList(() => city?.rest(true));
menu.addEventListener('close', () => root.classList.contains('opening') || city?.rest(false));

/* ---------- the city ---------- */

/** What the visitor chose, if they did. */
let chosen: TimeMode | null = null;
let time: TimeMode = 'live';

/** The city keeps the real time in Sri Lanka, unless the visitor chose a time themselves. */
function followClock() {
  const mode = chosen ?? 'live';
  if (mode !== time) setTime(mode);
}

function setTime(mode: TimeMode) {
  time = mode;
  document.querySelectorAll<HTMLElement>('[data-time]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.time === mode)));
  city?.setTime(mode);
}

const ask = $('sound-ask');
const speakers = [$('sound'), ...document.querySelectorAll<HTMLElement>('[data-sound]')];
function turnSound() {
  stopWaiting();
  sound.turn(!sound.on);
  speakers.forEach((b) => {
    b.setAttribute('aria-pressed', String(sound.on));
    b.setAttribute('aria-label', 'Sound');
    b.title = sound.on ? 'Turn sound off' : 'Turn sound on';
  });
}
$('sound').addEventListener('click', (e) => {
  turnSound();
  // The city presses it too, for a wish or a trailer, and that is not the visitor's choice
  if (e.isTrusted) keepSound(sound.on);
});
document.querySelectorAll('[data-sound]').forEach((b) => b.addEventListener('click', () => {
  turnSound();
  keepSound(sound.on);
}));

/** Sound is on by default. A browser that wants a click or a tap first gets it from wherever the visitor presses. */
const PRESSES = ['pointerup', 'click', 'keydown'] as const;
function firstPress(e: Event) {
  if (e instanceof KeyboardEvent && ['Tab', 'Escape', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
  // The speaker does it itself
  if (!e.isTrusted || speakers.some((b) => b.contains(e.target as Node))) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  if (!sound.on) turnSound();
}
function stopWaiting() {
  ask.hidden = true;
  PRESSES.forEach((type) => removeEventListener(type, firstPress, true));
}
/** Some browsers allow sound straight away on a site someone visits often. */
async function mayPlay() {
  if (document.hidden) return false;
  const test = new AudioContext();
  if (test.state !== 'running') await Promise.race([new Promise((r) => (test.onstatechange = r)), new Promise((r) => setTimeout(r, 500))]);
  const may = test.state === 'running';
  void test.close();
  return may;
}
root.classList.toggle('in-christmas', isChristmas());
if (wantsSound()) {
  ask.hidden = false;
  $('sound').setAttribute('aria-label', ask.textContent!);
  PRESSES.forEach((type) => addEventListener(type, firstPress, true));
  void mayPlay().then((may) => may && !ask.hidden && turnSound(), () => null);
}

/* ---------- the opening ---------- */

const space = $('opening');
let opening: Opening | null = null;
/** Counts the openings, so one that was left early doesn't finish later. */
let flight = 0;
/** Someone came with a link that carries a wish, a birthday flight, words for the sky or a dream. */
const greeted = () => [readWish, readMessage, readDream, readSignal].some((read) => read(location.hash));
/** Lets the page draw a picture between two pieces of work, so a flight never stops for them. */
function breather() {
  let since = performance.now();
  return () => {
    // Once the flight is over there is only cloud to draw, so the work gets most of the time
    if (performance.now() - since < (opening?.playing ? 7 : 60)) return;
    return new Promise<void>((done) => {
      const go = () => {
        clearTimeout(late);
        cancelAnimationFrame(next);
        since = performance.now();
        done();
      };
      // Straight after a picture was drawn, or soon if this tab is in the background
      const next = requestAnimationFrame(() => setTimeout(go));
      const late = setTimeout(go, 200);
    });
  };
}

/** From space down to the city, on every other visit. `building` is there on the first one, while the city is still being built. */
async function fromSpace(building?: Promise<void>) {
  const mine = ++flight;
  root.classList.remove('arrived', 'landed');
  root.classList.add('opening');
  const now = cityTime();
  const dark = isDark(now.hour);
  space.style.setProperty('--cloud', dark ? '#1b2533' : '#dfe8ee');
  city?.rest(true);
  try {
    const { Opening } = await import('./opening/opening');
    if (mine !== flight) return;
    opening = new Opening({ layer: space, sound, dark, time: now.text });
    if (__CITY_PREVIEW__ || import.meta.env.DEV) Object.assign(window, { __opening: opening });
    await opening.play();
    if (mine === flight) await opening.cover();
  } catch (error) {
    console.warn('The flight from space could not play.', error);
  }
  // Behind the clouds, the last of the city is finished. After a skip that can take a moment, so the page says so.
  const patience = setTimeout(() => (space.dataset.wait = 'yes'), 700);
  await building;
  clearTimeout(patience);
  delete space.dataset.wait;
  if (mine !== flight) return;
  city!.rest(false);
  await land();
}

/** The clouds part over the city. */
async function land() {
  const mine = flight;
  const space = opening;
  opening = null;
  city!.playIntro(inset());
  city!.warm();
  // Two pictures of the city are drawn behind the cloud first, so nothing stumbles when it parts
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  setTimeout(() => space?.clear(), 4200);
  if (mine !== flight) return;
  root.classList.add('landed');
  setTimeout(() => mine === flight && root.classList.remove('opening', 'landed'), 3600);
}

/** Someone chose a place before the flight was over. */
function leaveOpening() {
  if (!root.classList.contains('opening')) return;
  flight++;
  opening?.clear();
  opening = null;
  city?.rest(false);
  root.classList.remove('opening', 'landed');
  root.classList.add('arrived');
}
$('skip').addEventListener('click', () => opening?.end());
$('replay').addEventListener('click', () => {
  if (!city || opening) return;
  menu.close();
  if (active) show(null);
  void fromSpace();
  $('skip').focus({ preventScroll: true });
});
addEventListener('keydown', (e) => e.key === 'Escape' && opening?.end());

const board = flightBoard((id) => show(id));
$('board-open')?.addEventListener('click', () => board.open());

async function start() {
  // The flight from space needs none of the city, so it starts first and the city is built behind it
  const flying = !active && !greeted() && !reducedMotion;
  let ready = () => {};
  let failed: (error: unknown) => void = () => {};
  const building = new Promise<void>((done, fail) => ([ready, failed] = [done, fail]));
  building.catch(() => {});
  if (flying) void fromSpace(building);
  try {
    await buildCity(flying);
    ready();
  } catch (error) {
    failed(error);
    throw error;
  }
}

async function buildCity(flying: boolean) {
  const breathe = flying ? breather() : undefined;
  // The flight comes first, so its pictures and its first frame go ahead of the city
  if (flying) await new Promise<void>((r) => {
    const done = () => (clearInterval(look), clearTimeout(late), r());
    const look = setInterval(() => (space.classList.contains('is-playing') || !root.classList.contains('opening')) && done(), 50);
    const late = setTimeout(done, 6000);
  });
  const { City } = await import('./city');
  const made = new City({
    canvas: $<HTMLCanvasElement>('city'),
    labels: $('tags'),
    things: $('things'),
    places,
    goods: goods(),
    moments: MOMENTS,
    sound,
    reducedMotion,
    onPlace: (id) => show(id),
    onThing: (id, picture) => (id ? openThing(id, picture) : closeCard()),
    onSwipe: turnPhoto,
    onRoom: enterRoom,
    onEnter: goInside,
    onChangeTime: setTime,
    onAnchor: placeCard,
    onTime: ({ text, dark, live }) => {
      $('now').textContent = text;
      document.querySelectorAll<HTMLElement>('.here-now').forEach((el) => {
        el.hidden = !live;
        el.textContent = `${text} in Sri Lanka`;
      });
      if (cardFor) offer();
      root.dataset.sky = dark ? 'dark' : 'light';
    },
    onArrive: () => root.classList.add('arrived'),
    onSanta() {
      sound.hoHoHo();
      const ho = $('ho');
      const { x, y } = city!.santaOnScreen();
      ho.style.transform = `translate(${Math.round(Math.max(70, Math.min(innerWidth - 70, x)))}px, ${Math.round(Math.max(110, y - 40))}px) translate(-50%, -100%)`;
      ho.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], 2400);
    },
    onCrib: () => party?.sing(),
    onGift: () => party?.unwrap(),
    onSubmarine: () => void takeTour(),
    onBus: getOn,
    onRide,
    onCar: seeCar,
    // The page's words are about the whole city, so they make room for someone who looks closer
    onNear: (near) => root.classList.toggle('near', near),
    onLeaveCar: leaveCar,
    onCinema: (what) => cinema?.click(what),
    onShop: (what) => shop?.click(what),
    onCafe: (what) => cafe?.click(what),
    onDaily: (what) => daily?.click(what),
    onShopScreen: (at) => shop?.screen(at),
    onClock: () => years?.open(),
    // The same links as the ones in the words
    onBoard: (id) => panel.querySelector<HTMLElement>(`#place-station [data-board="${id}"]`)?.click(),
    onMoment: (index) => years?.moment(index),
    onCourt: () => court?.click(),
    onSignal: () => $('spy-start').click(),
    onAirport(what, said) {
      if (what === 'board') return board.open();
      if (what === 'call') board.news(said!);
      const words = $('tower-says');
      words.textContent = said ?? '';
      const { x, y } = city!.towerOnScreen();
      const half = words.offsetWidth / 2 + 12;
      words.style.transform = `translate(${Math.round(Math.max(half, Math.min(innerWidth - half, x)))}px, ${Math.round(Math.max(120, y - 24))}px) translate(-50%, -100%)`;
      words.getAnimations().forEach((a) => a.cancel());
      words.animate([{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], what === 'call' ? 4600 : 3200);
    },
  });
  if (flying) made.rest(true);
  await made.build(breathe);
  if (flying) await made.prepare(breathe);
  city = made;
  for (const type of ['pointermove', 'pointerdown', 'wheel', 'keydown'] as const) addEventListener(type, () => city!.wake(), { passive: true });
  document.querySelectorAll<HTMLButtonElement>('[data-time]').forEach((button) =>
    button.addEventListener('click', () => setTime((chosen = button.dataset.time as TimeMode))),
  );
  let timer = 0;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => city!.refit(inset()), 120);
  });
  root.classList.add('ready');
  cinema?.ready();
  cafe?.ready();
  if (active === 'secret-lair') {
    lock?.show(true);
    root.classList.toggle('at-hatch', !!lock && !lock.box.hidden);
  }
  if (active) {
    root.classList.add('arrived');
    city.showPlace(active, inset());
    if (active === 'museum') setTimeout(warmMuseum, 2200);
    // A link to one film prints its ticket, once there was time to see where it comes from
    const film = filmFromAddress();
    if (film) setTimeout(() => active === 'cinema' && cinema?.book(film, false), reducedMotion ? 0 : 3200);
  } else if (greeted()) {
    // A friend's greeting is about that friend, so it starts without the flight from space and without the page's own words
    city.playIntro(inset(), true);
    const shown = new MutationObserver(() => root.classList.contains('showing') && over());
    const over = () => {
      shown.disconnect();
      root.classList.remove('greeted');
    };
    shown.observe(root, { attributeFilter: ['class'] });
    setTimeout(over, 20000);
  } else {
    root.classList.remove('greeted');
    if (reducedMotion) city.playIntro(inset());
    else city.rest(true);
  }
  Object.assign(window, { __city: city });
  daily?.start(active === 'newspaper');
  void askWeather().then((now) => city!.setWeather(now));
  let before: TimeMode | null = null;
  const calm = () => !active && !menu.open && !desks.some((d) => d.open) && ['wish', 'board', 'message'].every((id) => !$<HTMLDialogElement>(id).open) && !root.classList.contains('opening') && !root.classList.contains('showing');
  awaitDream(calm);
  awaitSignal(calm);
  skyMessages({
    city,
    sound,
    free: calm,
    clear() {
      if (menu.open) menu.close();
      desks.find((d) => d.open)?.close();
      if ($<HTMLDialogElement>('board').open) $<HTMLDialogElement>('board').close();
      if (active) show(null);
    },
  });
  party = festive({
    city,
    sound,
    free: calm,
    clear(night = true) {
      if (menu.open) menu.close();
      desks.find((d) => d.open)?.close();
      if ($<HTMLDialogElement>('board').open) $<HTMLDialogElement>('board').close();
      if (active) show(null);
      if (!night) return;
      before ??= time;
      if (!isDark(cityTime().hour) || time !== 'live') setTime('night');
    },
    restore() {
      if (before) setTime(before);
      before = null;
    },
  });
}

crowd.start();
active = fromAddress();
// Links between places written in Markdown, such as [the Lab](/lab/), fly there too.
panel.querySelectorAll<HTMLAnchorElement>('article a[href^="/"]').forEach((a) => {
  const id = a.getAttribute('href')!.replace(/\//g, '');
  if (byId.has(id)) a.dataset.place = id;
});
if (__CITY_PREVIEW__) document.querySelectorAll<HTMLAnchorElement>('a[data-place], a[data-home]').forEach((a) => (a.href = address(a.dataset.place ?? null)));
show(active, { push: false, focus: false });
/** The pages, the pictures and the list of places, without the 3D city. */
function flat() {
  root.classList.remove('opening', 'greeted');
  root.classList.add('no3d', 'arrived');
}
// Without a graphics card the city would freeze the page, so its pages do without it and the 3D stays a choice
if (drawing() === 'slow') {
  flat();
  offerCity();
} else start().catch(async (error) => {
  // Someone who came while a new version was going up can be left with a missing file, and the browser keeps that for a year.
  // So the files are asked for again, once, and the page starts over.
  const missing = performance.getEntriesByType('resource').filter((r) => /\/_astro\/.*\.js$/.test(r.name) && ((r as PerformanceResourceTiming).responseStatus ?? 0) >= 400);
  if (missing.length && !/[?&]again/.test(location.search)) {
    const found = await Promise.all(missing.map((r) => fetch(r.name, { cache: 'reload' }).then((x) => x.ok, () => false)));
    if (found.every(Boolean)) return location.replace(`${location.pathname}?again${location.hash}`);
  }
  // Without WebGL the pages and the list of places still work.
  console.warn('The 3D city could not start.', error);
  flat();
});
