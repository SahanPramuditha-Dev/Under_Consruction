import type { City, Inset } from '../city';
import type { Sound } from '../sound';
import type { Result } from './flight';
import { SPOTS } from './outside';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const BEST = 'court-best';
/** Two balls at every spot. The second one counts twice. */
const EACH = 2;
const BALLS = SPOTS.length * EACH;
const FULL = SPOTS.length * 3;

/** What the board says about a round, from the first number of points on. */
const WORDS: [from: number, title: string, text: string][] = [
  [0, 'Cold hands today', 'Pull a little further back and watch the dots.'],
  [4, 'Getting warm', 'You found the hoop. Now find it twice.'],
  [8, 'A good round', 'The people on the steps noticed.'],
  [12, 'Shooting guard', 'You could have had my place in the team.'],
  [FULL, 'A perfect round', 'Ten shots and not one missed.'],
];

export interface CourtVisit {
  /** Someone clicked the court. */
  click(): void;
  /** The page shows the court now, or something else. */
  at(here: boolean): void;
  /** One step back, from the game to the edge of the court. Says whether there was one. */
  back(): boolean;
  inset(): Inset | null;
}

/** The game on the page: aiming, the ten balls, and how a round ends. */
export function courtVisit(o: { city: () => City | null; sound: Sound; inset: () => Inset }): CourtVisit | null {
  if (!document.getElementById('court-hud')) return null;
  const root = document.documentElement;
  const [hud, says, end, points, hand, hint] = [$('court-hud'), $('court-says'), $('court-end'), $('court-points'), $<HTMLButtonElement>('court-hand'), $('court-hint')];
  const marks = [...document.querySelectorAll<HTMLElement>('#court-balls li')];
  const canvas = $('city');
  let here = false;
  let playing = false;
  let ball = 0;
  let sum = 0;
  let row = 0;
  /** Counts rounds, so that what was still to come of an old one is forgotten. */
  let round = 0;
  /** A ball is in the visitor's hands. */
  let ready = false;
  let from: { id: number; x: number; y: number } | null = null;
  let turn = 0;
  let pull = 0;
  let keys = false;
  let learned = false;

  const best = () => {
    try {
      const kept = Number(localStorage.getItem(BEST) ?? NaN);
      return Number.isInteger(kept) && kept >= 0 && kept <= FULL ? kept : null;
    } catch {
      return null;
    }
  };
  const keep = (value: number) => {
    try {
      localStorage.setItem(BEST, String(value));
    } catch {}
  };
  const spot = () => Math.floor(ball / EACH);
  const two = () => ball % EACH === EACH - 1;
  const show = () => {
    points.textContent = String(sum);
    $('court-unit').textContent = sum === 1 ? 'point' : 'points';
    marks.forEach((el, i) => el.classList.toggle('is-now', i === ball && end.hidden));
    o.city()?.court?.score({ points: sum, best: best(), left: BALLS - ball });
  };
  const say = (words: string, good = false) => {
    says.textContent = words;
    says.classList.toggle('is-good', good);
    says.getAnimations().forEach((a) => a.cancel());
    says.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0', offset: 0.12 }, { opacity: 1, translate: '0 0', offset: 0.8 }, { opacity: 0, translate: '0 0' }], { duration: 1900, fill: 'both' });
  };

  function take() {
    ready = true;
    turn = 0;
    const court = o.city()!.court!;
    pull = court.good(spot()) - 0.12;
    court.hold(spot(), two());
    hint.hidden = learned;
    show();
  }

  /** `after` runs unless the visitor has left or started again. */
  const later = (ms: number, after: () => void) => {
    const mine = round;
    setTimeout(() => playing && mine === round && after(), ms);
  };

  function start() {
    const city = o.city();
    if (!here || !city?.court) return;
    round++;
    playing = true;
    ball = sum = row = 0;
    ready = false;
    end.hidden = true;
    hud.hidden = false;
    hint.hidden = true;
    root.classList.add('on-court');
    marks.forEach((el) => (el.className = ''));
    says.textContent = '';
    show();
    const mine = round;
    city.court.clear();
    city.toSpot(0, o.inset(), () => {
      if (mine !== round || !playing) return;
      take();
      hand.focus({ preventScroll: true });
    });
  }

  function release() {
    const city = o.city();
    const now = ball;
    if (!ready || !city?.court) return;
    if (!city.court.shoot(turn, pull, (result) => landed(now, result))) return;
    ready = false;
    learned = true;
    hint.hidden = true;
    o.sound.court('throw', 1);
    city.wake();
  }

  function landed(n: number, result: Result) {
    if (!playing || n !== ball) return;
    const worth = two() ? 2 : 1;
    marks[n]!.className = result.made ? 'is-in' : 'is-out';
    row = result.made ? row + 1 : 0;
    if (result.made) {
      sum += worth;
      o.city()!.court!.cheer(two() || row > 2);
      if (two() || row > 2) o.sound.court('cheer', row > 2 ? 1 : 0.6);
    }
    say(result.made && row > 2 ? `${row} in a row` : result.made && worth === 2 ? `${result.says}, two points` : result.says, result.made);
    ball++;
    show();
    if (ball === BALLS) return later(1300, finish);
    if (ball % EACH) return later(650, take);
    later(1000, () => {
      const mine = round;
      o.city()!.toSpot(spot(), o.inset(), () => mine === round && playing && take());
    });
  }

  function finish() {
    const before = best();
    const record = before === null ? sum > 0 : sum > before;
    if (record) keep(sum);
    const [, title, text] = [...WORDS].reverse().find(([at]) => sum >= at)!;
    $('court-title').textContent = title;
    $('court-result').textContent = `${sum} of ${FULL} points`;
    $('court-text').textContent = text;
    $('court-best').textContent = record ? (before === null ? 'This is your first score to beat.' : `Your new best. It was ${before}.`) : before === null ? '' : `Your best is ${before}.`;
    end.hidden = false;
    show();
    o.sound.court('horn', 0.8);
    if (sum >= 8) {
      o.city()!.court!.cheer(true);
      o.sound.court('cheer', 1);
    }
    $('court-title').focus({ preventScroll: true });
  }

  function reset() {
    round++;
    playing = ready = false;
    from = null;
    hud.hidden = end.hidden = true;
    root.classList.remove('on-court');
    o.city()?.court?.hold(null);
  }

  function leave() {
    reset();
    o.city()?.toSpot(null, o.inset());
    $('court-play').focus({ preventScroll: true });
  }

  /* ---------- aiming ---------- */

  const aim = () => {
    o.city()?.court?.aim(turn, pull);
    o.city()?.wake();
  };
  /** Back and down gives the shot its strength. To one side aims at the other, as with a sling. */
  function drag(e: PointerEvent) {
    if (!from || e.pointerId !== from.id) return;
    const far = Math.min(340, innerHeight * 0.44);
    pull = Math.min(1, Math.max(0, (e.clientY - from.y) / far));
    turn = Math.max(-0.35, Math.min(0.35, (from.x - e.clientX) * 0.0011));
    if (pull > 0.1) hint.hidden = true;
    aim();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!playing || !ready || from || e.button !== 0) return;
    from = { id: e.pointerId, x: e.clientX, y: e.clientY };
    keys = false;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {}
  });
  canvas.addEventListener('pointermove', drag);
  canvas.addEventListener('pointerup', (e) => {
    if (!from || e.pointerId !== from.id) return;
    drag(e);
    from = null;
    // Too short a pull puts the ball back
    if (pull > 0.12) release();
    else {
      o.city()?.court?.relax();
      hint.hidden = learned;
    }
  });
  canvas.addEventListener('pointercancel', () => {
    from = null;
    o.city()?.court?.relax();
  });
  hand.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || !ready || from) return;
    const step = ({ ArrowLeft: [-0.012, 0], ArrowRight: [0.012, 0], ArrowUp: [0, 0.012], ArrowDown: [0, -0.012] } as Record<string, [number, number]>)[e.key];
    if (step) {
      turn = Math.max(-0.35, Math.min(0.35, turn + step[0]));
      pull = Math.max(0.13, Math.min(1, pull + step[1]));
      keys = true;
      aim();
    } else if (e.key === ' ' || e.key === 'Enter') {
      // The first press shows where the ball would go
      if (e.repeat) return e.preventDefault();
      if (keys) release();
      else aim();
      keys = !keys || ready;
    } else return;
    e.preventDefault();
  });

  $('court-play').addEventListener('click', start);
  $('court-again').addEventListener('click', start);
  document.querySelectorAll('[data-court-leave]').forEach((b) => b.addEventListener('click', leave));

  return {
    click: () => void (playing || start()),
    at(is) {
      if (here === is) return;
      here = is;
      if (!is) reset();
      else show();
    },
    back() {
      if (!playing) return false;
      leave();
      return true;
    },
    inset: () => (playing ? { left: 0, right: 0, bottom: 0 } : null),
  };
}
