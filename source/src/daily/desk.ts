import { count, minutes, missing, sectionName, slugOf, toHtml, safe } from '../../worker/daily/words.js';
import { worker, type Answer, type Api, type Article, type Desk, type Draft, type Listed } from './api';
import { drawCard } from './card';
import { QUESTIONS } from './questions';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const [title, line, words, alt] = [$<HTMLTextAreaElement>('title'), $<HTMLTextAreaElement>('line'), $<HTMLTextAreaElement>('words'), $<HTMLInputElement>('alt')];
const views = ['sign-in', 'list', 'editor'] as const;
const PARTS = ['title', 'line', 'section', 'cover', 'alt', 'words'] as const;
let api: Api = worker;
let desk: Desk = { articles: [], readers: 0, waiting: 0, news: null };

const show = (view: (typeof views)[number] | null) => views.forEach((v) => ($(v).hidden = v !== view));
const day = (time: number) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'short', year: 'numeric' }).format(time);
const store = {
  get: (key: string) => { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; } },
  set: (key: string, value: unknown) => { try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } },
};
const WRONG: Record<string, string> = {
  offline: 'You seem to be offline.', wait: 'Please wait a minute and try again.', not_configured: 'Email is not set up on this copy of the site.', not_sent: 'The code couldn’t be sent. Please try again.',
  wrong: 'That code doesn’t match.', expired: 'That code has run out. Ask for a new one.', too_large: 'That picture is too large.', not_a_picture: 'That file is not a picture I can use.',
};
const why = (error: string) => WRONG[error] ?? 'That didn’t work. Please try again.';

/* ---------- signing in ---------- */

function signIn(says = '') {
  show('sign-in');
  $('code-ask').hidden = false;
  $('code-enter').hidden = true;
  $('sign-says').textContent = says;
}
async function askCode() {
  const button = $('code-ask').querySelector('button')!;
  button.disabled = true;
  $('sign-says').textContent = 'Sending…';
  const answer = await api.code();
  button.disabled = false;
  $('sign-says').textContent = answer.ok ? 'Sent. It works for ten minutes.' : why(answer.error);
  if (!answer.ok) return;
  $('code-ask').hidden = true;
  $('code-enter').hidden = false;
  $<HTMLInputElement>('code').value = '';
  $('code').focus();
}
$('code-ask').addEventListener('submit', (e) => (e.preventDefault(), void askCode()));
$('code-again').addEventListener('click', () => void askCode());
$('code-enter').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = $<HTMLInputElement>('code').value.replace(/\D/g, '');
  if (code.length !== 8) return void ($('sign-says').textContent = 'The code has eight numbers.');
  $('sign-says').textContent = 'Opening…';
  const answer = await api.enter(code);
  if (!answer.ok) return void ($('sign-says').textContent = why(answer.error));
  $('sign-says').textContent = '';
  await openFromAddress();
});
for (const [id, everywhere] of [['sign-out', false], ['sign-out-all', true]] as const) $(id).addEventListener('click', async () => {
  const answer = await api.leave(everywhere);
  if (answer.ok) signIn(everywhere ? 'Signed out on every device.' : 'Signed out.');
  else $('list-says').textContent = why(answer.error);
});

/* ---------- all articles ---------- */

async function showList(says = '') {
  if (location.hash.startsWith('#write-')) history.replaceState(null, '', __CITY_PREVIEW__ ? '#desk' : location.pathname);
  const answer = await api.list();
  if (!answer.ok && answer.status === 401) return signIn();
  if (answer.ok) desk = answer.data;
  show('list');
  document.title = 'Writing desk | The Daily Sahan';
  $('list-says').textContent = answer.ok ? says : why(answer.error);
  const box = $('articles');
  box.replaceChildren();
  const part = (name: string, list: Listed[], empty: string) => {
    const section = document.createElement('section');
    section.className = 'pile';
    section.innerHTML = `<h2>${name}</h2>${list.length ? '' : `<p>${empty}</p>`}<ul></ul>`;
    for (const a of list) section.querySelector('ul')!.append(item(a));
    box.append(section);
  };
  part('Drafts', desk.articles.filter((a) => !a.out), 'Nothing waiting. A new article starts here as a draft, and nobody sees it until you publish.');
  part('Published', desk.articles.filter((a) => a.out).sort((a, b) => b.published! - a.published!), 'Nothing is out yet.');
  showNews();
  $('readers').textContent = `${desk.readers === 1 ? 'One person gets' : `${desk.readers || 'No'} people get`} the paper by email${desk.readers ? '' : ' yet'}.${desk.waiting ? ` ${desk.waiting} ${desk.waiting === 1 ? 'email is' : 'emails are'} still on the way.` : ''}`;
}
/** How the drafting of news is getting on. While it runs, the desk looks again by itself. */
let again = 0;
function showNews() {
  clearTimeout(again);
  const { news } = desk;
  $('news').hidden = !news;
  if (!news) return;
  $('news-says').textContent = {
    idle: 'News is drafted for you every Sunday morning, and on other days only if something can’t wait.',
    busy: 'Reading the news and writing. This takes about five minutes, and you can close the page.',
    ready: `${news.n === 1 ? 'One draft' : `${news.n} drafts`} came on ${day(news.at)}. The email with the Publish button is in your inbox.`,
    unsent: `${news.n === 1 ? 'One draft' : `${news.n} drafts`} came on ${day(news.at)}, but the email couldn’t be sent. You find them below.`,
    quiet: `Nothing was important enough on ${day(news.at)}. The next issue comes on Sunday.`,
    failed: `The last drafting didn’t work. ${news.says}.`,
  }[news.state];
  $('news-draft').hidden = news.state === 'busy';
  if (news.state === 'busy') again = window.setTimeout(async () => {
    if ($('list').hidden) return;
    const answer = await api.list();
    if (!answer.ok || $('list').hidden) return;
    if (answer.data.news?.state !== 'busy') return void showList();
    showNews();
  }, 10_000);
}
$('news-draft').addEventListener('click', async () => {
  const answer = await api.draftNews();
  await showList(answer.ok ? '' : ({ busy: 'It is already writing.', tomorrow: 'That’s enough drafts for today. Try again tomorrow.' }[answer.error] ?? why(answer.error)));
});
function item(a: Listed) {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button" class="item"><b>${safe(a.title || 'Without a headline')}</b><span>${safe(a.line || a.gist || 'Still empty')}</span><small>${[a.section && sectionName(a.section), a.out ? `Out since ${day(a.published!)}` : `Changed ${day(a.changed)}`, a.newer ? 'Has changes that are not out yet' : ''].filter(Boolean).join('. ')}</small></button><div class="item-do">${a.out ? `<a href="${paths.article(a.slug!)}">Read</a><button type="button" class="plain" data-do="back">Take back</button>` : '<button type="button" class="plain" data-do="bin">Delete</button>'}</div>`;
  li.querySelector('.item')!.addEventListener('click', () => void edit(a.id));
  li.querySelector('[data-do]')!.addEventListener('click', async () => {
    const name = a.title || 'this draft';
    if (!(await sure(a.out ? `Take back “${name}”?` : `Delete “${name}”?`, a.out ? 'It leaves the site and becomes a draft again. Its link stops working until you publish it again.' : 'It’s gone for good.', a.out ? 'Take it back' : 'Delete it'))) return;
    const answer = await (a.out ? api.takeBack(a.id, a.rev) : api.bin(a.id));
    if (answer.ok && !a.out) store.set(`desk-${a.id}`, null);
    await showList(answer.ok ? (a.out ? 'It’s a draft again.' : 'Deleted.') : why(answer.error));
  });
  return li;
}
function sure(question: string, text: string, yes: string) {
  const box = $<HTMLDialogElement>('sure');
  $('sure-title').textContent = question;
  $('sure-words').textContent = text;
  $('sure-yes').textContent = yes;
  box.returnValue = '';
  box.showModal();
  return new Promise<boolean>((done) => box.addEventListener('close', () => done(box.returnValue === 'yes'), { once: true }));
}
$('new').addEventListener('click', () => void begin());

/* ---------- writing ---------- */

let now: Article | null = null;
let cover = '';
let timer = 0;
let saving: Promise<boolean> | null = null;
/** Set while another device holds a different version. */
let theirs: Article | null = null;

const section = () => document.querySelector<HTMLInputElement>('[name="section"]:checked')?.value ?? '';
const draft = (): Draft => ({ title: title.value.replace(/\s*\n\s*/g, ' '), line: line.value.replace(/\s*\n\s*/g, ' '), section: section(), cover, alt: alt.value, words: words.value });
const same = (a: Draft, b: Draft) => PARTS.every((k) => a[k] === b[k]);
const grow = (el: HTMLTextAreaElement) => {
  // The page must not jump while the box is measured
  const y = scrollY;
  el.style.height = 'auto';
  el.style.height = `${el.scrollHeight + 2}px`;
  scrollTo({ top: y, behavior: 'instant' });
};

function fill(a: Draft) {
  [title.value, line.value, words.value, alt.value] = [a.title, a.line, a.words, a.alt];
  document.querySelectorAll<HTMLInputElement>('[name="section"]').forEach((r) => (r.checked = r.value === a.section));
  setCover(a.cover);
  [title, line, words].forEach(grow);
  counted();
}
function setCover(name: string) {
  cover = name;
  const picture = $<HTMLImageElement>('cover-picture');
  picture.hidden = $('cover-remove').hidden = $('cover-alt').hidden = !name;
  if (name) picture.src = api.at(name);
  $('cover-add').textContent = name ? 'Choose another' : 'Add a cover picture';
}
function counted() {
  const n = count(words.value);
  $('counted').textContent = n ? `${n} ${n === 1 ? 'word' : 'words'}, ${minutes(words.value)} min` : '';
  $('start').hidden = !!words.value.trim();
}
const says = (text: string) => ($('saved').textContent = text);

async function begin() {
  const id = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
  start({ id, slug: null, rev: 0, title: '', line: '', section: '', cover: '', alt: '', words: '', changed: Date.now(), out: false, published: null, mailed: null, newer: false });
  title.focus();
}
async function edit(id: string) {
  const answer = await api.open(id);
  const kept = store.get(`desk-${id}`) as { rev: number; draft: Draft } | null;
  if (!answer.ok) {
    if (answer.status === 401) return signIn();
    // An article that was begun offline is only on this device
    if (answer.error === 'gone' && kept?.rev === 0) return begun(id, kept.draft);
    return showList(answer.error === 'gone' ? 'That article is gone.' : why(answer.error));
  }
  start(answer.data.article);
  if (!kept || same(kept.draft, answer.data.article)) return void store.set(`desk-${id}`, null);
  // Words that never reached the site come back
  fill(kept.draft);
  if (kept.rev === answer.data.article.rev) return void save();
  now = { ...answer.data.article, rev: kept.rev };
  conflict(answer.data.article);
}
function begun(id: string, d: Draft) {
  start({ id, slug: null, rev: 0, ...d, changed: Date.now(), out: false, published: null, mailed: null, newer: false });
  void save(true);
}
function start(a: Article) {
  now = a;
  theirs = null;
  $('conflict').hidden = true;
  show('editor');
  look(false);
  fill(a);
  buttons();
  says(a.rev ? 'Saved' : '');
  history.replaceState(null, '', `#write-${a.id}`);
  document.title = `${a.title || 'New article'} | Writing desk`;
  scrollTo(0, 0);
}
const buttons = () => ($('to-publish').textContent = now?.out ? 'Update' : 'Publish');

function changed() {
  if (!now) return;
  counted();
  const d = draft();
  // First on this device, so nothing is lost when the phone goes offline or the page closes
  store.set(`desk-${now.id}`, { rev: now.rev, draft: d });
  if (theirs) return;
  says('Not saved yet');
  clearTimeout(timer);
  timer = window.setTimeout(() => void save(), 1500);
}
/** Sends the draft to the site. One at a time: what is written meanwhile goes along with the next one. */
async function save(force = false): Promise<boolean> {
  clearTimeout(timer);
  if (saving) {
    await saving;
    return save(force);
  }
  const a = now;
  if (!a || theirs) return false;
  const d = draft();
  if (!force && (same(d, a) || (!a.rev && !d.title.trim() && !d.words.trim()))) {
    store.set(`desk-${a.id}`, null);
    says(a.rev ? 'Saved' : '');
    return true;
  }
  says('Saving…');
  saving = (async () => {
    const answer = await api.save(a.id, a.rev, d);
    if (now?.id !== a.id) return answer.ok;
    if (answer.ok) {
      now = answer.data.article;
      const later = draft();
      if (same(later, d)) {
        store.set(`desk-${a.id}`, null);
        says('Saved');
      } else changed();
      return true;
    }
    if (answer.error === 'conflict') conflict(answer.data.article!);
    else if (answer.status === 401) says('Signed out. Your words are kept on this device. Sign in on this page again to save them.');
    else {
      says('Kept on this device. Trying again soon');
      timer = window.setTimeout(() => void save(), 12_000);
    }
    return false;
  })();
  const went = await saving;
  saving = null;
  return went;
}
function conflict(other: Article) {
  theirs = other;
  $('conflict').hidden = false;
  says('Not saved');
}
$('take-theirs').addEventListener('click', () => {
  store.set(`desk-${theirs!.id}`, null);
  start(theirs!);
});
$('keep-mine').addEventListener('click', () => {
  now = { ...theirs! };
  theirs = null;
  $('conflict').hidden = true;
  buttons();
  void save(true);
});
[title, line, words].forEach((el) => el.addEventListener('input', () => (grow(el), changed())));
[title, line].forEach((el, i) => el.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.isComposing) return;
  e.preventDefault();
  [line, words][i]!.focus();
}));
alt.addEventListener('input', changed);
document.querySelectorAll('[name="section"]').forEach((r) => r.addEventListener('change', changed));
$('write').addEventListener('submit', (e) => e.preventDefault());
addEventListener('resize', () => [title, line, words].forEach(grow));
addEventListener('online', () => void save());
document.addEventListener('visibilitychange', () => document.hidden && void save());
$('back').addEventListener('click', async () => {
  await save();
  now = null;
  await showList();
});

/* ---------- the tools ---------- */

/** Puts words in place of what is selected, so that undo still works. */
function put(text: string, from = words.selectionStart, to = words.selectionEnd) {
  words.focus();
  words.setSelectionRange(from, to);
  if (!document.execCommand('insertText', false, text)) {
    words.setRangeText(text, from, to, 'end');
    words.dispatchEvent(new Event('input'));
  }
}
function around(mark: string, example: string) {
  const [from, to] = [words.selectionStart, words.selectionEnd];
  const chosen = words.value.slice(from, to) || example;
  put(`${mark}${chosen}${mark}`);
  words.setSelectionRange(from + mark.length, from + mark.length + chosen.length);
}
function lines(mark: string) {
  const from = words.value.lastIndexOf('\n', words.selectionStart - 1) + 1;
  const end = words.value.indexOf('\n', words.selectionEnd);
  const to = end < 0 ? words.value.length : end;
  const old = words.value.slice(from, to).split('\n');
  const off = old.every((l) => l.startsWith(mark));
  put(old.map((l) => (off ? l.slice(mark.length) : mark + l)).join('\n'), from, to);
}
/** On lines of its own, with an empty line before and after. */
function block(text: string) {
  const before = words.value.slice(0, words.selectionStart);
  const after = words.value.slice(words.selectionEnd);
  put(`${!before ? '' : before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n'}${text}${after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n'}`);
}
const TOOLS: Record<string, () => void> = {
  heading: () => lines('## '),
  bold: () => around('**', 'bold words'),
  italic: () => around('*', 'words'),
  list: () => lines('- '),
  quote: () => lines('> '),
  code() {
    const chosen = words.value.slice(words.selectionStart, words.selectionEnd);
    if (chosen && !chosen.includes('\n')) return around('`', '');
    const from = words.selectionStart;
    block(`\`\`\`\n${chosen || 'your code'}\n\`\`\``);
    const at = words.value.indexOf('```\n', Math.max(0, from - 1)) + 4;
    words.setSelectionRange(at, at + (chosen || 'your code').length);
  },
  link() {
    const [from, to] = [words.selectionStart, words.selectionEnd];
    const chosen = words.value.slice(from, to);
    const address = /^https?:\/\/\S+$/.test(chosen);
    const [text, where] = address ? ['words', chosen] : [chosen || 'words', 'https://'];
    put(`[${text}](${where})`);
    if (address) words.setSelectionRange(from + 1, from + 1 + text.length);
    else words.setSelectionRange(from + text.length + 3, from + text.length + 3 + where.length);
  },
  picture: () => choose('words'),
};
document.querySelectorAll<HTMLElement>('[data-tool]').forEach((b) => {
  // The words keep the cursor, and a phone keeps its keyboard
  b.addEventListener('pointerdown', (e) => e.preventDefault());
  b.addEventListener('click', () => TOOLS[b.dataset.tool!]!());
});
words.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
  const tool = { b: 'bold', i: 'italic', k: 'link' }[e.key.toLowerCase()];
  if (!tool) return;
  e.preventDefault();
  TOOLS[tool]!();
});
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && now) {
    e.preventDefault();
    void save();
  }
});
$('questions').addEventListener('click', () => {
  put(QUESTIONS[section() || 'learned']!, 0, 0);
  const at = words.value.indexOf('\n\n') + 2;
  words.setSelectionRange(at, at);
});

/* ---------- pictures ---------- */

let wanted: 'cover' | 'words' = 'words';
const file = $<HTMLInputElement>('file');
function choose(what: typeof wanted) {
  wanted = what;
  file.value = '';
  file.click();
}
/** Made smaller before it is sent. Drawing it again also drops what a phone hides in a photo, such as where it was taken. */
async function smaller(from: Blob) {
  const address = URL.createObjectURL(from);
  try {
    const picture = new Image();
    picture.src = address;
    await picture.decode();
    const canvas = document.createElement('canvas');
    for (const most of [1800, 1400, 1000]) {
      const scale = Math.min(1, most / Math.max(picture.naturalWidth, picture.naturalHeight));
      canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale));
      const c = canvas.getContext('2d')!;
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const made = await jpeg(canvas, 0.86);
      if (made && made.size < 1_200_000) return made;
    }
  } catch {
    // Not a picture this browser can read
  } finally {
    URL.revokeObjectURL(address);
  }
  return null;
}
const jpeg = (canvas: HTMLCanvasElement, quality: number) => new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', quality));
async function add(from: Blob, what = wanted) {
  const id = now?.id;
  says('Adding the picture…');
  const made = await smaller(from);
  const answer: Answer<{ name: string }> = made ? await api.picture(made) : { ok: false, status: 0, error: 'not_a_picture', data: {} };
  if (now?.id !== id) return;
  if (!answer.ok) return says(why(answer.error));
  if (what === 'cover') {
    setCover(answer.data.name);
    alt.value = '';
    alt.focus();
    changed();
  } else {
    const from = words.selectionStart;
    block(`![What the picture shows](/daily/pictures/${answer.data.name})`);
    const at = words.value.indexOf('![What the picture shows]', Math.max(0, from - 2)) + 2;
    words.setSelectionRange(at, at + 22);
  }
}
file.addEventListener('change', () => file.files?.[0] && void add(file.files[0]));
$('cover-add').addEventListener('click', () => choose('cover'));
$('cover-remove').addEventListener('click', () => (setCover(''), (alt.value = ''), changed()));
words.addEventListener('paste', (e) => {
  const picture = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
  if (!picture) return;
  e.preventDefault();
  void add(picture, 'words');
});
words.addEventListener('dragover', (e) => e.dataTransfer?.types.includes('Files') && e.preventDefault());
words.addEventListener('drop', (e) => {
  const picture = [...(e.dataTransfer?.files ?? [])].find((f) => f.type.startsWith('image/'));
  if (!picture) return;
  e.preventDefault();
  void add(picture, 'words');
});

/* ---------- how it will look ---------- */

/** The preview keeps its pictures in the page. */
const withPictures = (html: string) => html.replace(/\/daily\/pictures\/([\w-]+\.\w+)/g, (_, name) => api.at(name));
function look(on: boolean) {
  $('look').hidden = !on;
  $('write').hidden = on;
  $('view-write').setAttribute('aria-pressed', String(!on));
  $('view-look').setAttribute('aria-pressed', String(on));
  if (!on) return [title, line, words].forEach(grow);
  const d = draft();
  $('look').innerHTML = `<article class="article"><header class="article-head"><p class="story-of">${safe(sectionName(d.section) || 'No section yet')}</p><h1>${safe(d.title || 'No headline yet')}</h1><p class="article-line">${safe(d.line)}</p></header>${d.cover ? `<img class="article-cover" src="${safe(api.at(d.cover))}" alt="${safe(d.alt)}">` : ''}<div class="text">${withPictures(toHtml(d.words))}</div></article>`;
  scrollTo(0, 0);
}
$('view-write').addEventListener('click', () => look(false));
$('view-look').addEventListener('click', () => look(true));

/* ---------- publishing ---------- */

const paper = $<HTMLDialogElement>('publish');
const go = $<HTMLButtonElement>('publish-go');
$('to-publish').addEventListener('click', async () => {
  const d = draft();
  const wrong = missing(d);
  if (wrong) {
    look(false);
    says(wrong);
    return (wrong.includes('headline') ? title : wrong.includes('section') ? document.querySelector<HTMLElement>('[name="section"]')! : words).focus();
  }
  if (!(await save()) || !now) return;
  const list = await api.list();
  if (list.ok) desk = list.data;
  $('publish-form').hidden = false;
  $('published').hidden = true;
  $('publish-title').textContent = now.out ? 'Print the changes?' : 'Ready to print?';
  $('publish-address').textContent = `Its address: ${location.host || 'sahanpramuditha.com'}/daily/${now.slug ?? slugOf(d.title)}/`;
  $('publish-says').textContent = '';
  go.textContent = now.out ? 'Update' : 'Publish';
  const offer = desk.readers > 0 && !now.mailed;
  $('mail-line').hidden = !offer;
  $<HTMLInputElement>('mail').checked = offer && !now.out;
  $('mail-words').textContent = `Email it to ${desk.readers === 1 ? 'the one reader' : `the ${desk.readers} readers`} who asked for the paper`;
  paper.showModal();
  await drawCard($<HTMLCanvasElement>('card'), d, cover ? api.at(cover) : null);
});
$('publish-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (go.disabled || !now) return;
  go.disabled = true;
  $('publish-says').textContent = 'Printing…';
  const first = !now.out;
  const picture = await jpeg($<HTMLCanvasElement>('card'), 0.88);
  const share = picture ? await api.picture(picture) : null;
  const answer = await api.publish(now.id, now.rev, { share: share?.ok ? share.data.name : '', mail: !$('mail-line').hidden && $<HTMLInputElement>('mail').checked });
  go.disabled = false;
  if (!answer.ok) {
    $('publish-says').textContent = answer.data.says ?? (answer.error === 'conflict' ? 'It was changed on another device. Close this and look at both versions.' : why(answer.error));
    if (answer.error === 'conflict') conflict(answer.data.article!);
    return;
  }
  now = answer.data.article;
  buttons();
  says('Saved');
  const { mails, days } = answer.data;
  const link = `${__CITY_PREVIEW__ ? 'https://sahanpramuditha.com' : location.origin}/daily/${now.slug}/`;
  $('publish-form').hidden = true;
  $('published').hidden = false;
  $('published-title').textContent = first ? 'It’s out' : 'The changes are out';
  $('published-words').textContent = mails ? `${mails === 1 ? 'One email is' : `${mails} emails are`} on the way${days > 1 ? `, spread over ${days} days` : ''}.` : first ? 'The press in your city is ready to roll.' : '';
  $<HTMLAnchorElement>('read-it').href = paths.article(now.slug!);
  $<HTMLAnchorElement>('watch').href = paths.print;
  $<HTMLAnchorElement>('linkedin').href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`;
  $('copy-link').textContent = 'Copy the link';
  $('copy-link').onclick = () => navigator.clipboard.writeText(link).then(() => ($('copy-link').textContent = 'Copied'), () => ($('copy-link').textContent = link));
  $('published-title').focus();
});
$('publish-no').addEventListener('click', () => paper.close());
$('publish-done').addEventListener('click', async () => {
  paper.close();
  now = null;
  await showList();
});

/* ---------- start ---------- */

let paths = { article: (slug: string) => `/daily/${slug}/`, print: '/newspaper/#print' };
async function openFromAddress() {
  const id = location.hash.match(/^#write-([a-z0-9]{16})$/)?.[1];
  if (!id) return showList();
  const list = await api.list();
  if (!list.ok && list.status === 401) return signIn();
  if (list.ok) desk = list.data;
  await edit(id);
}
if (__CITY_PREVIEW__) {
  // The shared preview has no Worker, so it keeps everything in the page
  void import('./demo').then(async (demo) => {
    api = demo.api;
    paths = demo.paths;
    demo.reader((id) => (id ? show(null) : void (document.getElementById('editor')!.hidden && openFromAddress())), withPictures);
  });
} else void openFromAddress();
