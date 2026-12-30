import { stars } from '../cafe';
import { LONGEST, tellsPlace } from '../../worker/cafe/rules.js';

/** Sahan's Notes page: what waits, what is up, the question and the links for reviews. */
interface Note { id: string; kind: 'comment' | 'idea' | 'review'; name: string; words: string; stars: number | null; business: string | null; built: string | null; at: number; up: boolean; answer: string; mark: '' | 'planned' | 'built'; votes: number }
interface Desk { waiting: Note[]; up: Note[]; question: { text: string; choices: { words: string; votes: number }[] }; invites: { id: string; customer: string; built: string; made: number; used: number | null }[] }

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const make = <K extends keyof HTMLElementTagNameMap>(tag: K, words = '', name = '') => {
  const el = document.createElement(tag);
  if (words) el.textContent = words;
  if (name) el.className = name;
  return el;
};
const day = (at: number) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long' }).format(at);
const says = $('says');
let desk: Desk;

type Reply = { ok: boolean; status: number; data: { notes?: Desk; link?: string } & Partial<Desk> };
async function worker(path = '', sent?: object): Promise<Reply> {
  try {
    const answer = await fetch(`/api/desk/notes${path && `/${path}`}`, { ...(sent ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sent) } : {}), signal: AbortSignal.timeout(20_000) });
    return { ok: answer.ok, status: answer.status, data: await answer.json() };
  } catch {
    return { ok: false, status: 0, data: {} };
  }
}

/** The preview has no Worker, so there the page works on examples of its own. */
const shown: Desk = {
  waiting: [
    { id: 'a', kind: 'comment', name: 'Example visitor', words: 'I love the rain in the coffee shop. Can you add a cat by the window?', stars: null, business: null, built: null, at: Date.now() - 36e5, up: false, answer: '', mark: '', votes: 0 },
    { id: 'b', kind: 'comment', name: 'Example friend', words: 'Is this near your house in Kandy?', stars: null, business: null, built: null, at: Date.now() - 72e5, up: false, answer: '', mark: '', votes: 0 },
  ],
  up: [
    { id: 'c', kind: 'idea', name: 'Example reader', words: 'A small boat you can row around the harbour', stars: null, business: null, built: null, at: Date.now() - 2 * 864e5, up: true, answer: '', mark: '', votes: 12 },
    { id: 'd', kind: 'review', name: 'Example customer', words: 'This is where a real customer’s words will be.', stars: 5, business: 'Example shop', built: 'Business website', at: Date.now() - 5 * 864e5, up: true, answer: '', mark: '', votes: 0 },
  ],
  question: { text: 'Which place should open next?', choices: [{ words: 'University', votes: 4 }, { words: 'Night market', votes: 9 }] },
  invites: [],
};
async function pretend(path = '', sent: Record<string, any> = {}): Promise<Reply> {
  const at = (n: Note) => n.id === sent.id;
  const n = [...shown.waiting, ...shown.up].find(at);
  if (path === 'approve' && n) shown.up.unshift({ ...n, up: true });
  if (path === 'approve' || path === 'delete') shown.waiting = shown.waiting.filter((x) => !at(x));
  if (path === 'delete') shown.up = shown.up.filter((x) => !at(x));
  if (path === 'answer' && n) n.answer = sent.value;
  if (path === 'mark' && n) n.mark = sent.value;
  if (path === 'question') shown.question = { text: sent.text, choices: sent.choices.map((words: string) => ({ words, votes: 0 })) };
  if (path === 'invite') shown.invites.unshift({ id: String(Date.now()), customer: sent.customer, built: sent.built, made: Date.now(), used: null });
  if (path === 'uninvite') shown.invites = shown.invites.filter((i) => i.id !== sent.id);
  return { ok: true, status: 200, data: path ? { notes: shown, ...(path === 'invite' ? { link: 'https://sahanpramuditha.com/coffee-shop/review/#example' } : {}) } : shown };
}
const ask = __CITY_PREVIEW__ ? pretend : worker;

/** Asks for a change, and shows how everything stands after it. */
async function change(path: string, sent: object, done: string) {
  says.textContent = '';
  const r = await ask(path, sent);
  if (r.status === 401) return signedOut();
  if (!r.ok) {
    says.textContent = r.status ? 'That didn’t work. Please load the page again.' : 'You are offline. Please try again.';
    return null;
  }
  desk = r.data.notes!;
  fill();
  says.textContent = done;
  return r;
}
function signedOut() {
  $('notes').hidden = true;
  $('signed-out').hidden = false;
  return null;
}

const button = (words: string, name: string, click: () => void) => {
  const b = make('button', words, name);
  b.type = 'button';
  b.addEventListener('click', click);
  return b;
};
/** A button that asks once more before anything is gone for good. */
function removing(words: string, sure: string, go: () => void) {
  const b = button(words, 'plain', () => {
    if (b.dataset.sure) return go();
    b.dataset.sure = 'yes';
    b.textContent = sure;
    setTimeout(() => {
      delete b.dataset.sure;
      b.textContent = words;
    }, 5000);
  });
  return b;
}

function card(n: Note) {
  const el = make('article', '', 'desk-note');
  if (n.stars) el.append(make('p', stars(n.stars), 'desk-stars'));
  el.append(make('p', n.words, 'desk-words'), make('p', `${{ comment: 'Comment', idea: 'Idea', review: 'Review' }[n.kind]} from ${[n.name, n.business, n.built].filter(Boolean).join(', ')}, ${day(n.at)}${n.kind === 'idea' && n.up ? `. ${n.votes === 1 ? '1 vote' : `${n.votes} votes`}` : ''}`, 'desk-by'));
  const row = make('p', '', 'desk-row');
  if (!n.up) {
    const place = tellsPlace(`${n.words} ${n.name} ${n.business ?? ''}`);
    if (place) el.append(make('p', `Look at this first. It says “${place}”, which may tell people where you are.`, 'desk-warns'));
    row.append(button('Approve', 'main-button', () => void change('approve', { id: n.id }, 'It’s on the board.')), removing('Delete', 'Yes, delete it for good', () => void change('delete', { id: n.id }, 'Deleted.')));
  } else {
    if (n.kind === 'idea') {
      const label = make('label', 'Mark ');
      const pick = make('select');
      for (const [value, words] of [['', 'Nothing yet'], ['planned', 'Planned'], ['built', 'Built']] as const) pick.append(new Option(words, value, false, value === n.mark));
      pick.addEventListener('change', () => void change('mark', { id: n.id, value: pick.value }, 'Saved.'));
      label.append(pick);
      row.append(label);
    } else {
      if (n.answer) el.append(make('p', `Your answer: ${n.answer}`, 'desk-answer'));
      row.append(button(n.answer ? 'Change your answer' : 'Answer', 'plain', () => {
        const field = make('textarea');
        field.value = n.answer;
        field.maxLength = LONGEST.answer;
        field.rows = 3;
        field.setAttribute('aria-label', 'Your answer');
        row.replaceWith(field, button('Save the answer', 'main-button', () => void change('answer', { id: n.id, value: field.value }, 'Saved.')));
        field.focus();
      }));
    }
    row.append(removing('Take it down', 'Yes, delete it for good', () => void change('delete', { id: n.id }, 'It’s gone.')));
  }
  el.append(row);
  return el;
}

function fill() {
  $('waiting').replaceChildren(...(desk.waiting.length ? desk.waiting.map(card) : [make('p', 'Nothing is waiting.')]));
  $('up').replaceChildren(...(desk.up.length ? desk.up.map(card) : [make('p', 'The board is empty.')]));
  $('question-now').replaceChildren(make('b', desk.question.text), ` ${desk.question.choices.map((c) => `${c.words} ${c.votes}`).join(', ')}.`);
  $('invites').replaceChildren(...desk.invites.map((i) => {
    const p = make('p', `${i.customer}, ${i.built}. ${i.used ? `Written on ${day(i.used)}.` : `Link made on ${day(i.made)}, not used yet. `}`, 'desk-by');
    if (!i.used) p.append(removing('Cancel it', 'Yes, cancel the link', () => void change('uninvite', { id: i.id }, 'The link doesn’t work any more.')));
    return p;
  }));
}

$<HTMLFormElement>('question').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  const all = new FormData(form);
  const choices = String(all.get('choices')).split('\n').map((c) => c.trim()).filter(Boolean);
  if (!String(all.get('text')).trim() || choices.length < 2 || choices.length > 5) return void (says.textContent = 'A question needs two to five answers, one on each line.');
  if (await change('question', { text: all.get('text'), choices }, 'Your new question is on the board.')) form.reset();
});
$<HTMLFormElement>('invite').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  const all = new FormData(form);
  if (!String(all.get('customer')).trim() || !String(all.get('built')).trim()) return void (says.textContent = 'Please fill in who it is for and what you built.');
  const r = await change('invite', { customer: all.get('customer'), built: all.get('built') }, 'The link is ready.');
  if (!r) return;
  form.reset();
  $('link').hidden = false;
  $<HTMLInputElement>('link-text').value = r.data.link!;
  $('link-text').focus();
  $<HTMLInputElement>('link-text').select();
});
$('link-copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($<HTMLInputElement>('link-text').value).then(() => ($('link-copy').textContent = 'Copied'), () => $<HTMLInputElement>('link-text').select());
});

void ask().then((r) => {
  if (r.status === 401) return signedOut();
  $('notes').hidden = false;
  if (!r.ok) return void (says.textContent = 'The notes couldn’t be loaded. Please load the page again.');
  desk = r.data as Desk;
  fill();
});
