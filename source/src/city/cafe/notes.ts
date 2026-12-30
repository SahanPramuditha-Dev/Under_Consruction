import { type Board, FIRST, NOTHING } from '../../cafe';

/** Where the notes come from: the Worker on the real site, or example notes kept in this browser in the shared preview. */
export interface Letter { kind: 'comment' | 'idea'; words: string; name: string; website: string }
export interface Notes {
  all(): Promise<Board>;
  pin(note: Letter): Promise<{ ok: true } | { ok: false; why: string }>;
  /** Votes for an idea, or for an answer to the question. */
  vote(what: string): Promise<boolean>;
}

const VOTED = 'cafe-votes';
/** What this browser voted for already. */
export function voted(): string[] {
  try {
    return JSON.parse(localStorage.getItem(VOTED) ?? '[]') as string[];
  } catch {
    return [];
  }
}
function keepVote(what: string) {
  try {
    localStorage.setItem(VOTED, JSON.stringify([...new Set([...voted(), what])].slice(-200)));
  } catch {}
}
/** A made-up number that stands for this browser, so that one browser has one vote. It says nothing about the visitor. */
function voter() {
  try {
    const had = localStorage.getItem('cafe-voter');
    if (had) return had;
    const made = crypto.randomUUID();
    localStorage.setItem('cafe-voter', made);
    return made;
  } catch {
    return crypto.randomUUID();
  }
}

const live: Notes = {
  async all() {
    try {
      const answer = await fetch('/api/notes', { signal: AbortSignal.timeout(10_000) });
      return answer.ok ? ((await answer.json()) as Board) : NOTHING;
    } catch {
      return NOTHING;
    }
  },
  async pin(note) {
    const failed = 'Your note couldn’t be sent. Please try again in a moment.';
    try {
      const answer = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(note), signal: AbortSignal.timeout(15_000) });
      const result = (await answer.json().catch(() => null)) as { ok?: boolean; why?: string } | null;
      return answer.ok && result?.ok ? { ok: true } : { ok: false, why: result?.why || failed };
    } catch {
      return { ok: false, why: failed };
    }
  },
  async vote(what) {
    try {
      const answer = await fetch('/api/notes/vote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ what, voter: voter() }), signal: AbortSignal.timeout(10_000) });
      if (answer.ok) keepVote(what);
      return answer.ok;
    } catch {
      return false;
    }
  },
};

const day = 86_400_000;
/** Invented notes, only in the preview. */
const example = (): Board => {
  const at = (days: number) => Date.now() - days * day;
  const votes = voted();
  const has = (what: string) => (votes.includes(what) ? 1 : 0);
  return {
    question: { ...FIRST, choices: FIRST.choices.map((c, i) => ({ ...c, votes: [6, 3, 4, 9][i]! + has(`first/${c.id}`) })) },
    comments: [
      { id: 'c1', name: 'Example visitor', words: 'I sat here with the rain on and forgot I was on a website. The train going past is my favourite part.', at: at(1), answer: 'Thank you! That is exactly what this seat is for.' },
      { id: 'c2', name: 'Example friend', words: 'The basketball court is harder than it looks. Nine out of twelve, and I am not stopping.', at: at(3), answer: '' },
      { id: 'c3', name: 'Example student', words: 'How long did it take to build the city? I want to make something like this for my own school project.', at: at(6), answer: '' },
      { id: 'c4', name: 'Example reader', words: 'I liked the article about the fake robot check. I showed it to my parents.', at: at(9), answer: '' },
    ],
    ideas: [
      { id: 'i1', name: 'Example visitor', words: 'A small boat you can row around the harbour', at: at(2), votes: 12 + has('i1'), mark: '' },
      { id: 'i2', name: 'Example friend', words: 'Two people on the basketball court at the same time', at: at(4), votes: 8 + has('i2'), mark: 'planned' },
      { id: 'i3', name: 'Example reader', words: 'Read the articles aloud in the newspaper office', at: at(7), votes: 5 + has('i3'), mark: '' },
      { id: 'i4', name: 'Example student', words: 'Let it rain in the coffee shop', at: at(12), votes: 17 + has('i4'), mark: 'built' },
    ],
    reviews: [
      { id: 'r1', name: 'Example customer', words: 'This is where a real customer’s words will hang. Only people I built something for can write one, with a private link from me.', at: at(5), stars: 5, business: 'Example shop', built: 'Business website', answer: '' },
    ],
  };
};
const pretend: Notes = {
  all: async () => example(),
  pin: async () => ({ ok: true }),
  vote: async (what) => (keepVote(what), true),
};

export const notes: Notes = __CITY_PREVIEW__ ? pretend : live;
