/** The list of projects on the computer: when each was worked on, and what changed last. */
interface Commit { sha: string; time: number; words: string }
interface History { commits: number; days: [day: number, count: number][]; latest: Commit[] }
interface Saved { owner: string; taken: number; projects: { id: string; repos: string[] }[]; history: Record<string, History> }

const DAY = 86400000;
const WEEKS = 40;
const API = 'https://api.github.com';
const $ = (id: string) => document.getElementById(id)!;
/** Days are counted in Sri Lanka's time. */
const dayOf = (time: number) => Math.floor((time + 5.5 * 3600000) / DAY);
/** Weeks begin on Monday; 1 January 1970 was a Thursday. */
const weekOf = (day: number) => Math.floor((day + 3) / 7);
const dateOf = (day: number, how: Intl.DateTimeFormatOptions) => new Date(day * DAY).toLocaleDateString('en-GB', { timeZone: 'UTC', ...how });
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function ago(time: number) {
  const days = dayOf(Date.now()) - dayOf(time);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  return `${Math.round(days / 30.4)} months ago`;
}

/** Turns "fix(portal): align the button (#3)" into "Align the button". */
function plain(words: string) {
  const said = words.replace(/^\uFEFF/, '').replace(/^\w+(\([^)]*\))?!?:\s+(?=\S)/, (label) => (/^(feat|fix|docs|chore|refactor|perf|test|style|build|ci)\b/i.test(label) ? '' : label)).replace(/\s*\(#\d+\)$/, '');
  return said.charAt(0).toUpperCase() + said.slice(1);
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let begun: (() => void) | null = null;

/** Call when the computer is left, so nothing keeps playing behind it. */
export const stopWork = () => document.querySelectorAll<HTMLVideoElement>('#exhibits video').forEach((v) => v.pause());

/** Fills in the screen the first time the computer is used, and picks up where it was after that. */
export function startWork() {
  if (begun) return begun();
  const { owner, taken, projects, history } = JSON.parse($('work-data').textContent!) as Saved;
  const list = $('work-list');
  const row = (id: string) => list.querySelector<HTMLButtonElement>(`[data-job="${id}"]`)!;
  const jobs = () => [...list.querySelectorAll<HTMLButtonElement>('.project')];
  const stage = (id: string) => document.querySelector<HTMLElement>(`[data-exhibit="${id}"]`)!;
  let shownId = '';
  /** How many of the newest projects are listed. The Lab has the rest. */
  const few = Number(list.dataset.few);
  const thisWeek = weekOf(dayOf(Date.now()));
  let kind = '';

  const countWeeks = (repos: string[]) => {
    const weeks = new Array<number>(WEEKS).fill(0);
    for (const repo of repos) for (const [day, count] of history[repo]!.days) {
      const at = weekOf(day) - thisWeek + WEEKS - 1;
      if (at >= 0 && at < WEEKS) weeks[at]! += count;
    }
    return weeks;
  };
  const latestOf = (repos: string[]) => repos.flatMap((repo) => history[repo]!.latest.map((c) => ({ ...c, repo }))).sort((a, b) => b.time - a.time);
  const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 20 ? 3 : 4);

  const fillRow = ({ id, repos }: Saved['projects'][number]) => {
    const job = row(id);
    const latest = latestOf(repos);
    job.querySelector('.weeks')!.replaceChildren(...countWeeks(repos).map((n) => {
      const cell = document.createElement('i');
      cell.dataset.level = String(level(n));
      return cell;
    }));
    job.querySelector('.project-when')!.textContent = ago(latest[0]!.time);
    stage(id).querySelector('ol')!.replaceChildren(...latest.slice(0, 3).map((c) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `https://github.com/${owner}/${c.repo}/commit/${c.sha}`;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = plain(c.words);
      const when = document.createElement('time');
      when.dateTime = new Date(c.time).toISOString();
      when.textContent = ago(c.time);
      item.append(link, when);
      return item;
    }));
  };

  /** All the shown projects together, as one bar a week. */
  const fillYear = () => {
    // The chart counts all of them, unless somebody picked a kind
    const shown = projects.filter((p) => !kind || row(p.id).dataset.kind === kind);
    const weeks = countWeeks(shown.flatMap((p) => p.repos));
    const most = Math.max(1, ...weeks);
    $('work-all').replaceChildren(...weeks.map((n) => {
      const bar = document.createElement('i');
      // The square root keeps quiet weeks visible beside busy ones
      bar.style.height = n ? `${Math.max(10, Math.sqrt(n / most) * 100)}%` : '2px';
      return bar;
    }));
    const months: HTMLElement[] = [];
    for (let i = 0; i < WEEKS; i++) {
      const monday = (thisWeek - WEEKS + 1 + i) * 7 - 3;
      if (new Date(monday * DAY).getUTCDate() > 7 || i > WEEKS - 2) continue;
      const name = document.createElement('span');
      name.style.gridColumn = `${i + 1}`;
      name.textContent = dateOf(monday, { month: 'short' });
      months.push(name);
    }
    $('work-months').replaceChildren(...months);
    const total = weeks.reduce((a, b) => a + b, 0);
    const rest = `${plural(total, 'change')} in ${plural(shown.length, 'project')} since ${dateOf((thisWeek - WEEKS + 1) * 7 - 3, { month: 'long' })}`;
    $('work-week').textContent = rest;
    /** Says which week the pointer is over, and marks it all the way down the list. */
    const point = (at: number | null, name = '', counts = weeks) => {
      $('work').style.setProperty('--at', String(at ?? 0));
      $('work').classList.toggle('pointing', at !== null);
      $('work-week').textContent = at === null ? rest : `${name ? `${name}, week` : 'Week'} of ${dateOf((thisWeek - WEEKS + 1 + at) * 7 - 3, { day: 'numeric', month: 'long' })}: ${counts[at] ? plural(counts[at]!, 'change') : 'nothing public'}`;
    };
    $('work').onpointermove = (e) => {
      const strip = (e.target as Element).closest('.project')?.querySelector<HTMLElement>('.weeks') ?? $('work-all');
      const box = strip.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX >= box.right || e.clientY < box.top - 8 || e.clientY > box.bottom + 8) return point(null);
      const at = Math.floor(((e.clientX - box.left) / box.width) * WEEKS);
      const project = projects.find((p) => p.id === strip.closest<HTMLElement>('.project')?.dataset.job);
      point(at, project && strip.closest('.project')!.querySelector('b')!.textContent!, project && countWeeks(project.repos));
    };
    $('work').onpointerleave = () => point(null);
  };

  const choose = (next: string) => {
    kind = next;
    document.querySelectorAll<HTMLButtonElement>('.kinds button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
    jobs().forEach((job) => (job.hidden = kind ? job.dataset.kind !== kind : projects.findIndex((p) => p.id === job.dataset.job) >= few));
    fillYear();
  };
  document.querySelectorAll<HTMLButtonElement>('.kinds button').forEach((b) => b.addEventListener('click', () => choose(b.dataset.kind!)));

  /** Loads what is needed for one picture of a project, and shows it. */
  const picture = (id: string, at: number) => {
    const on = stage(id);
    const all = [...on.querySelectorAll<HTMLImageElement | HTMLVideoElement>('.show-main > *')];
    all.forEach((one, i) => {
      one.hidden = i !== at;
      if (i === at && !one.src) one.src = one.dataset.src!;
      if (one instanceof HTMLVideoElement) {
        one.poster ||= one.dataset.poster!;
        if (i === at && !reduced) one.play().catch(() => {});
        else one.pause();
      }
    });
    on.querySelectorAll('.dots button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === at)));
    on.querySelector('.show-words')!.textContent = all[at]!.getAttribute('alt') ?? all[at]!.getAttribute('aria-label');
  };
  const show = (id: string) => {
    if (shownId) stage(shownId).hidden = true;
    stopWork();
    shownId = id;
    const on = stage(id);
    on.hidden = false;
    jobs().forEach((job) => job.toggleAttribute('data-on', job.dataset.job === id));
    $('desk').style.setProperty('--tint', on.style.getPropertyValue('--tint'));
    picture(id, 0);
  };
  for (const { id } of projects) {
    const on = stage(id);
    const dots = [...on.querySelectorAll('.dots button')];
    dots.forEach((dot, i) => dot.addEventListener('click', () => picture(id, i)));
    const main = on.querySelector<HTMLButtonElement>('.show-main')!;
    main.addEventListener('click', () => {
      const close = on.classList.toggle('exhibit--close');
      main.setAttribute('aria-pressed', String(close));
      main.setAttribute('aria-label', close ? 'Step back' : 'Look closer');
    });
    // The card shows the same picture as the stage, without loading it twice
    const cover = on.querySelector<HTMLImageElement>('.show-main img')!;
    const card = row(id).querySelector('img')!;
    card.loading = 'lazy';
    card.src = cover.dataset.src!;
    row(id).addEventListener('click', () => {
      show(id);
      $('desk').scrollTo({ top: Math.max(0, $('exhibits').getBoundingClientRect().top + $('desk').scrollTop - 24), behavior: reduced ? 'auto' : 'smooth' });
      on.querySelector<HTMLElement>('h3')!.focus({ preventScroll: true });
    });
  }

  projects.forEach(fillRow);
  choose('');
  const first = projects[0]!.id;
  show(first);
  begun = () => show(shownId);
  const savedOn = `As of ${dateOf(dayOf(taken), { day: 'numeric', month: 'long' })}`;
  $('work-fresh').textContent = savedOn;

  /** Asks GitHub what was pushed since the page was made. Only public work is ever in the answer. */
  const ask = async <T>(path: string): Promise<T> => {
    const kept = sessionStorage.getItem(path);
    if (kept) return JSON.parse(kept) as T;
    const answer = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(8000) });
    if (!answer.ok) throw new Error(String(answer.status));
    const text = await answer.text();
    try { sessionStorage.setItem(path, text); } catch { /* no room to keep it */ }
    return JSON.parse(text) as T;
  };
  const refresh = async () => {
    type Push = { type: string; created_at: string; actor: { login: string }; repo: { name: string }; payload: { head?: string } };
    type Change = { sha: string; author: { login: string } | null; parents: unknown[]; commit: { message: string; committer: { date: string } } };
    const events = await ask<Push[]>(`/users/${owner}/events/public?per_page=100`);
    const heads = new Map<string, string>();
    for (const e of events) {
      const repo = e.repo.name.split('/')[1]!;
      // Newest first, so the first push seen for a project is its latest
      if (e.type === 'PushEvent' && e.actor.login === owner && e.payload.head && history[repo] && Date.parse(e.created_at) > taken && !heads.has(repo)) heads.set(repo, e.payload.head);
    }
    await Promise.all([...heads].slice(0, 4).map(async ([repo, head]) => {
      const changes = await ask<Change[]>(`/repos/${owner}/${repo}/commits?sha=${encodeURIComponent(head)}&per_page=30`);
      const h = history[repo]!;
      const known = new Set(h.latest.map((c) => c.sha.slice(0, 7)));
      const fresh = changes.map((c) => ({ sha: c.sha, time: Date.parse(c.commit.committer.date), words: c.commit.message.split('\n')[0]!, mine: c.author?.login === owner && c.parents.length < 2 })).filter((c) => c.mine && c.time > taken && !known.has(c.sha.slice(0, 7)));
      h.latest = [...fresh, ...h.latest].sort((a, b) => b.time - a.time);
      fresh.forEach((c) => h.days.push([dayOf(c.time), 1]));
    }));
    projects.sort((a, b) => latestOf(b.repos)[0]!.time - latestOf(a.repos)[0]!.time);
    if (heads.size) {
      projects.forEach((p) => (fillRow(p), list.append(row(p.id))));
      choose(kind);
      // Nobody has chosen yet, so the newest work goes first
      if (shownId === first && !$('exhibits').matches(':hover, :focus-within')) show(projects[0]!.id);
    }
    $('work-fresh').textContent = 'Up to date with GitHub';
  };
  // Without an answer the page keeps what it came with
  refresh().catch(() => ($('work-fresh').textContent = savedOn));
}
