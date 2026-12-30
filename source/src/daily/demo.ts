import { articlePage, frontPage, issuePage, notePage } from '../../worker/daily/pages.js';
import { gist, minutes, missing, SECTIONS, slugOf } from '../../worker/daily/words.js';
import type { Answer, Api, Article, Desk, Draft } from './api';
import { approveEmail } from '../../worker/daily/post.js';
import { fresh, kept, pictureOf, SAMPLES } from './samples';

/** The desk without a Worker, for the shared preview: articles live in this browser only, and nothing is sent. */
type Kept = Article & { live: (Draft & { updated: number | null }) | null };
const KEY = 'daily-demo';
const before = kept<Kept>();
let all: Kept[] = [
  ...(before?.all ?? []),
  ...fresh(before?.had).map(({ published, ...a }) => ({ ...a, slug: slugOf(a.title), rev: 1, changed: published, published, out: true, mailed: published, newer: false, live: { title: a.title, line: a.line, section: a.section, cover: a.cover, alt: a.alt, words: a.words, updated: null } })),
];
const pictures = before?.pictures ?? {};
const keep = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ all, pictures, had: SAMPLES.map((a) => a.id) }));
  } catch {}
};
const good = <T>(data: T): Answer<T> => ({ ok: true, status: 200, data });
const bad = <T>(status: number, error: string, data = {}): Answer<T> => ({ ok: false, status, error, data });
const plain = ({ live, ...a }: Kept): Article => ({ ...a, newer: !!live && (['title', 'line', 'section', 'cover', 'alt', 'words'] as const).some((k) => live[k] !== a[k]) });
const find = (id: string) => all.find((a) => a.id === id);

let news: Desk['news'] = { state: 'idle', says: '', at: 0, n: 0 };
export const api: Api = {
  code: async () => good({}),
  enter: async () => good({}),
  leave: async () => good({}),
  list: async () => good({ articles: [...all].sort((a, b) => b.changed - a.changed).map((a) => ({ ...plain(a), gist: gist(a.words, 110) })), readers: 3, waiting: 0, news }),
  async draftNews() {
    news = { state: 'ready', says: '', at: Date.now(), n: 4 };
    return good({});
  },
  open: async (id) => (find(id) ? good({ article: plain(find(id)!) }) : bad(404, 'gone')),
  async save(id, rev, draft) {
    let a = find(id);
    if (!a) all.push((a = { id, slug: null, rev: 0, ...draft, changed: 0, out: false, published: null, mailed: null, newer: false, live: null }));
    if (a.rev !== rev) return bad(409, 'conflict', { article: plain(a) });
    Object.assign(a, draft, { rev: rev + 1, changed: Date.now() });
    keep();
    return good({ article: plain(a) });
  },
  async publish(id, _, { mail }) {
    const a = find(id)!;
    const wrong = missing(a);
    if (wrong) return bad(400, 'missing', { says: wrong });
    a.live = { title: a.title, line: a.line || gist(a.words), section: a.section, cover: a.cover, alt: a.alt, words: a.words, updated: a.published && a.out ? Date.now() : null };
    a.slug ??= slugOf(a.title);
    a.published ??= Date.now();
    a.out = true;
    const mails = mail && !a.mailed ? 3 : 0;
    if (mails) a.mailed = Date.now();
    keep();
    return good({ article: plain(a), mails, days: 1 });
  },
  async takeBack(id) {
    const a = find(id)!;
    Object.assign(a, { live: null, out: false });
    keep();
    return good({ article: plain(a) });
  },
  async bin(id) {
    all = all.filter((a) => a.id !== id);
    keep();
    return good({});
  },
  async picture(file) {
    const name = `${Date.now().toString(16).padStart(16, '0')}.jpg`;
    pictures[name] = await new Promise<string>((done) => {
      const reader = new FileReader();
      reader.onload = () => done(reader.result as string);
      reader.readAsDataURL(file);
    });
    keep();
    return good({ name });
  },
  at: (name) => pictureOf(name, pictures),
};

export const paths = { article: (slug: string) => `#read-${slug}`, print: 'index.html#newspaper' };
const to = { home: '#front', article: paths.article, section: (id: string) => `#section-${id}`, city: paths.print };

/** The way a drafted issue comes to Sahan: the email (#email), and the page behind its button (#issue). An example, nothing is sent or published. */
const ISSUE = 'The week in tech, 28 December 2026';
const drafted = SAMPLES.slice(0, 4).map((a, i) => ({ ...a, note: i === 1 ? 'Not in the source: 45' : '', rev: 1, minutes: minutes(a.words) }));
function approval(box: HTMLElement, id: string, withPictures: (html: string) => string) {
  const note = (text: string) => `<p class="demo-note">${text}</p>`;
  if (id === 'email') {
    box.innerHTML = `${note('An example of the email you would get. Its button opens the next page.')}<iframe class="demo-mail" title="The email"></iframe>`;
    const frame = box.querySelector('iframe')!;
    frame.addEventListener('load', () => {
      const mail = frame.contentDocument!;
      frame.style.height = `${mail.documentElement.scrollHeight}px`;
      mail.addEventListener('click', (e) => {
        const link = (e.target as Element).closest('a');
        if (!link) return;
        e.preventDefault();
        location.hash = link.href.includes('/issue/') ? 'issue' : 'desk';
      });
    });
    frame.srcdoc = approveEmail(ISSUE, drafted, 'example', '', 'https://sahanpramuditha.com', true).html;
  } else if (id === 'issue') {
    box.innerHTML = note('An example. The button publishes nothing here.') + withPictures(issuePage({ title: ISSUE, articles: drafted }, 'example', 3));
    box.querySelector<HTMLAnchorElement>('.issue-end a')!.href = '#desk';
    box.querySelector('form')!.addEventListener('submit', (e) => (e.preventDefault(), (location.hash = 'issue-out')));
  } else box.innerHTML = note('An example. Nothing was published or sent.') + notePage('All 4 are out', '3 emails are on the way. The press in the city starts to roll for the next visitor.').replace('href="/daily/"', 'href="#front"');
}

/** Shows the paper itself, for the addresses #front, #section-... and #read-... */
export function reader(show: (reading: string | null) => void, withPictures: (html: string) => string) {
  const box = document.getElementById('reader')!;
  const turn = () => {
    const id = location.hash.slice(1) || 'front';
    const issue = all.filter((a) => a.live).sort((a, b) => b.published! - a.published!).map((a) => ({ ...a.live!, slug: a.slug!, published: a.published!, share: '', minutes: minutes(a.live!.words), start: gist(a.live!.words, 900) }));
    const article = issue.find((a) => id === `read-${a.slug}`);
    const section = SECTIONS.find((s) => id === `section-${s.id}`);
    const asked = ['email', 'issue', 'issue-out'].includes(id);
    const reading = article || section || asked || id === 'front';
    box.hidden = !reading;
    show(reading ? id : null);
    document.body.classList.toggle('desk', !reading);
    if (!reading) return;
    scrollTo(0, 0);
    if (asked) return approval(box, id, withPictures);
    box.innerHTML = `<p class="demo-note">This is a preview. On the real site these articles wait as drafts until you publish them. What you write here stays in this browser. <a href="#desk">Open the writing desk</a></p>${withPictures(article ? articlePage(article, issue, to, 'https://sahanpramuditha.com') : frontPage(issue, section?.id, to))}`;
    box.querySelectorAll('form').forEach((f) => f.addEventListener('submit', (e) => (e.preventDefault(), (f.querySelector('.subscribe-says')!.textContent = 'This is only the preview, so nothing was sent.'))));
    box.querySelectorAll<HTMLElement>('[data-copy]').forEach((b) => b.addEventListener('click', () => (b.textContent = b.dataset.copy!)));
    scrollTo(0, 0);
  };
  addEventListener('hashchange', turn);
  document.querySelector<HTMLAnchorElement>('[data-front]')!.href = '#front';
  turn();
}
