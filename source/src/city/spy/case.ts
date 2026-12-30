import { INCIDENTS } from '../../incidents';
import type { File } from './dossier';
import type { Target } from './watch';

/*
 * What a visitor has found out so far. It stays in their browser. Twelve targets close the case, and everything that is
 * found, solved or identified counts for the agent's rank.
 */

export interface Find {
  name: string;
  status: string;
  rows: [string, string][];
  text: string;
  /** A small photo from the satellite, as a link with the picture in it. */
  photo: string;
  at: number;
}
export interface Briefing {
  name: string;
  rows: [string, string][];
  text: string;
  at: number;
}
interface Case {
  number: string;
  agent: string;
  found: Record<string, Find>;
  /** Incident desk cases that are solved, by title. */
  cases: string[];
  /** Mystery countries that were identified. */
  countries: string[];
  briefings: Record<string, Briefing>;
  closed: boolean;
}

/** The twelve targets, each with a clue for as long as it is missing. */
export const TARGETS: { id: string; name: string; clue: string; is: (t: Target) => boolean }[] = [
  { id: 'sentinel', name: 'The Sentinel', clue: 'Grey, armed, and the number 57', is: (t) => t.kind === 'warship' },
  { id: 'helicopter', name: 'Its helicopter', clue: 'It lives on the deck of a ship', is: (t) => t.kind === 'helicopter' },
  { id: 'abyss', name: 'The Abyss', clue: 'It disappears under water', is: (t) => t.kind === 'submarine' },
  { id: 'plane', name: 'A plane', clue: 'Look beside the runway', is: (t) => t.kind === 'plane' },
  { id: 'train', name: 'Island train', clue: 'Four carriages, always on time', is: (t) => t.kind === 'train' },
  { id: 'home', name: 'Home', clue: 'It has a red letterbox at the gate', is: (t) => t.id === 'home' },
  { id: 'school', name: 'School', clue: 'A bell, a blackboard and flags', is: (t) => t.id === 'school' },
  { id: 'airport', name: 'Airport', clue: 'Goals leave from here', is: (t) => t.id === 'airport' },
  { id: 'harbour', name: 'Harbour', clue: 'Cranes, tugs and containers', is: (t) => t.id === 'harbour' },
  { id: 'cinema', name: 'Cinema', clue: 'Short films, printed tickets', is: (t) => t.id === 'cinema' },
  { id: 'signal-tower', name: 'Signal tower', clue: 'You are sitting in it', is: (t) => t.id === 'signal-tower' },
  { id: 'secret-lair', name: 'Unknown hatch', clue: 'Warm, and not on the map', is: (t) => t.kind === 'hatch' },
];
export const targetOf = (t: Target) => TARGETS.find((x) => x.is(t));

/** Every find is one point. The last rank needs the whole case, a round at the incident desk and two countries. */
export const RANKS = [
  { name: 'Recruit', from: 0 },
  { name: 'Field Agent', from: 6 },
  { name: 'Night Eye', from: 18 },
] as const;
export const CASES = INCIDENTS.length;

const KEY = 'case-file';
const empty = (): Case => ({ number: `NE-1957-${String(Math.floor(1000 + Math.random() * 9000))}`, agent: '', found: {}, cases: [], countries: [], briefings: {}, closed: false });

export class CaseFile {
  readonly data: Case;
  /** Runs after everything that changes it. */
  changed: () => void = () => {};

  constructor() {
    let kept: Partial<Case> | null = null;
    try {
      kept = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    } catch {}
    this.data = { ...empty(), ...kept };
  }
  save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch {
      // No room, or not allowed: then it lasts as long as the visit
    }
    this.changed();
  }
  get targets() {
    return TARGETS.filter((t) => this.data.found[t.id]);
  }
  /** Boats, a fast car, something with antlers: they are no targets, but worth a note. */
  get others() {
    return Object.entries(this.data.found).filter(([id]) => !TARGETS.some((t) => t.id === id)).map(([, f]) => f);
  }
  get points() {
    return this.targets.length + this.data.cases.length + this.data.countries.length;
  }
  get rank() {
    const now = [...RANKS].reverse().find((r) => this.points >= r.from)!;
    const next = RANKS[RANKS.indexOf(now) + 1];
    return { name: now.name, next, part: next ? (this.points - now.from) / (next.from - now.from) : 1 };
  }

  /** Files a target. Says whether it is new, and whether it was the last of the twelve. */
  add(t: Target, file: File, photo: HTMLCanvasElement) {
    // One plane is a target. The others are kept beside it.
    const target = targetOf(t)?.id;
    const id = target && [undefined, file.name].includes(this.data.found[target]?.name) ? target : t.id;
    const fresh = !this.data.found[id];
    const rows = file.rows.map(([n, v]): [string, string] => [n, typeof v === 'string' ? v : v()]);
    this.data.found[id] = { name: file.name, status: file.status, text: file.text, rows, photo: photo.toDataURL('image/webp', 0.78), at: Date.now() };
    const last = fresh && !this.data.closed && this.targets.length === TARGETS.length;
    if (last) this.data.closed = true;
    this.save();
    if (last) {
      // The lair waits for this: see src/city/blackbird/
      try {
        localStorage.setItem('case-closed', '1');
      } catch {}
      window.dispatchEvent(new CustomEvent('case-closed'));
    }
    return { fresh, last };
  }
  solved(title: string) {
    if (this.data.cases.includes(title)) return;
    this.data.cases.push(title);
    this.save();
  }
  identified(country: string) {
    if (this.data.countries.includes(country)) return;
    this.data.countries.push(country);
    this.save();
  }
  brief(b: Briefing) {
    this.data.briefings[b.name] = b;
    this.save();
  }
}
