import { CASES, TARGETS, type CaseFile } from './case';
import { asDossier, sheets, type Sheet } from './paper';
import { save, toPicture } from './report';
import { signalLink } from './signals';
import type { Voice } from './voice';

/** The case file lies open over the picture: its pages, and beside them the agent's rank and what is still missing. */

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, name = '', ...inside: (Node | string)[]) => {
  const e = Object.assign(document.createElement(tag), { className: name });
  e.append(...inside);
  return e;
};
const act = (text: string, on: () => void, name = 'button') => {
  const b = Object.assign(el('button', name, text), { type: 'button' as const });
  b.addEventListener('click', on);
  return b;
};

export class Book {
  private at = 0;
  private all: Sheet[] = [];
  private drawn = new Map<number, Promise<HTMLCanvasElement>>();
  private turn = 0;
  private stage = el('div', 'book-stage');
  private where = el('p', 'book-where');
  private back = act('', () => this.go(this.at - 1), 'round');
  private on = act('', () => this.go(this.at + 1), 'round');
  private news = el('p', 'book-news');
  private near = act('Enlarge', () => this.zoom());

  constructor(private box: HTMLElement, private file: CaseFile, private voice: Voice | null, private still: boolean, private to: { close: () => void; write: (name: string, words: string) => void }) {}

  async open() {
    const { file } = this;
    const { rank } = file;
    this.all = sheets(file);
    this.back.setAttribute('aria-label', 'Page before');
    this.back.textContent = '←';
    this.on.setAttribute('aria-label', 'Next page');
    this.on.textContent = '→';
    this.where.setAttribute('role', 'status');
    this.news.setAttribute('role', 'status');

    const title = el('h3', '', 'Intelligence report');
    title.tabIndex = -1;
    const bar = el('i');
    bar.style.scale = `${Math.min(1, rank.part)} 1`;
    const left = rank.next ? rank.next.from - file.points : 0;
    const standing = el('div', 'book-rank', el('p', '', 'Your rank'), el('b', '', rank.name), el('div', 'book-bar', bar), el('p', '', rank.next ? `${left} more ${left === 1 ? 'find' : 'finds'} to ${rank.next.name}` : 'The highest rank there is'));
    const counts = el('dl', 'book-counts');
    for (const [name, n, of] of [['Targets', file.targets.length, TARGETS.length], ['Incident desk cases', file.data.cases.length, CASES], ['Mystery countries', file.data.countries.length, 0]] as const) counts.append(el('div', '', el('dt', '', name), el('dd', '', of ? `${n} of ${of}` : String(n))));
    const input = Object.assign(el('input'), { maxLength: 24, placeholder: 'Your name', autocomplete: 'off', value: file.data.agent });
    let wait = 0;
    input.addEventListener('input', () => {
      file.data.agent = input.value.trim();
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        file.save();
        this.drawn.delete(0);
        if (this.at === 0) void this.show(0);
      }, 350);
    });
    const pdf = act('Save as PDF', () => void this.pdf(pdf), 'button button--gold');
    const page = act('Save this page', () => void this.sheet(this.at).then(toPicture).then((b) => save(b, `night-eye-${this.all[this.at]!.name.toLowerCase().replace(/ /g, '-')}.jpg`)));
    this.box.replaceChildren(
      el('div', 'book-side', el('div', 'book-head', title, act('Close', this.to.close)), standing, counts, el('label', 'sat-field', 'Agent', input), el('div', 'sat-acts', pdf, page), el('div', 'sat-acts', act('Dare a friend', () => void this.dare()), act('Send to Sahan', () => this.post())), this.news),
      el('div', 'book-main', this.stage, el('div', 'book-turn', this.back, this.where, this.on, this.near)),
    );
    this.hands();
    this.box.hidden = false;
    title.focus({ preventScroll: true });
    await this.show(0);
  }
  end() {
    this.turn++;
    this.drawn.clear();
    this.box.hidden = true;
    this.box.replaceChildren();
  }
  key(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest('input') && e.key !== 'Escape') return false;
    if (e.key === 'Escape') this.stage.classList.contains('is-near') ? this.zoom() : this.to.close();
    else if (e.key === 'ArrowRight') this.go(this.at + 1);
    else if (e.key === 'ArrowLeft') this.go(this.at - 1);
    else return false;
    return true;
  }

  private sheet(i: number) {
    if (!this.drawn.has(i)) this.drawn.set(i, document.fonts.ready.then(() => this.all[i]!.draw()));
    return this.drawn.get(i)!;
  }
  private go(i: number) {
    if (i < 0 || i >= this.all.length || i === this.at) return;
    this.voice?.tick();
    void this.show(i);
  }
  private async show(i: number) {
    const mine = ++this.turn;
    const way = Math.sign(i - this.at);
    this.at = i;
    this.back.disabled = i === 0;
    this.on.disabled = i === this.all.length - 1;
    const { name, says } = this.all[i]!;
    this.where.textContent = `${name} · ${i + 1} of ${this.all.length}`;
    const drawing = await this.sheet(i);
    if (mine !== this.turn) return;
    // A copy, because a sheet can only lie in one place
    const page = Object.assign(el('canvas'), { width: drawing.width, height: drawing.height });
    page.getContext('2d')!.drawImage(drawing, 0, 0);
    page.setAttribute('role', 'img');
    page.setAttribute('aria-label', says);
    const old = [...this.stage.children];
    this.stage.append(page);
    this.stage.scrollTo(0, 0);
    if (this.still || !way) old.forEach((o) => o.remove());
    else {
      page.animate([{ opacity: 0, translate: `${way * 40}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }).finished.finally(() => old.forEach((o) => o.remove()));
    }
    // The pages next to it are ready before they are wanted, and the far ones are let go
    for (const k of this.drawn.keys()) if (Math.abs(k - i) > 2) this.drawn.delete(k);
    setTimeout(() => mine === this.turn && i + 1 < this.all.length && void this.sheet(i + 1), 500);
  }
  private zoom(x = 0, y = 0) {
    const { stage } = this;
    const near = stage.classList.toggle('is-near');
    this.near.textContent = near ? 'Smaller' : 'Enlarge';
    if (near) stage.scrollTo((stage.scrollWidth - stage.clientWidth) * x, (stage.scrollHeight - stage.clientHeight) * y);
  }
  /** A click looks closer, and then the page can be dragged. A swipe turns it. */
  private hands() {
    const { stage } = this;
    let from: { x: number; y: number; left: number; top: number } | null = null;
    stage.onpointerdown = (e) => {
      from = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
      if (e.pointerType === 'mouse') stage.setPointerCapture(e.pointerId);
    };
    stage.onpointermove = (e) => {
      if (from && e.pointerType === 'mouse') stage.scrollTo(from.left + from.x - e.clientX, from.top + from.y - e.clientY);
    };
    stage.onpointerup = (e) => {
      if (!from) return;
      const [dx, dy] = [e.clientX - from.x, e.clientY - from.y];
      from = null;
      if (Math.hypot(dx, dy) < 8) {
        const r = stage.lastElementChild!.getBoundingClientRect();
        this.zoom((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      } else if (!stage.classList.contains('is-near') && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) this.go(this.at - Math.sign(dx));
    };
    stage.onpointercancel = () => (from = null);
  }
  private get score() {
    return `${this.file.rank.name}, with ${this.file.targets.length} of ${TARGETS.length} targets found`;
  }
  /** A signal like any other, so the friend sees it being decoded and can start right there. */
  private async dare() {
    const link = signalLink({ words: `I am a ${this.score}. Can you beat me?`, from: this.file.data.agent }, document.body.dataset.site!);
    const after = __CITY_PREVIEW__ ? ' It works once this is live on the site.' : '';
    if (navigator.share && matchMedia('(pointer: coarse)').matches) return void navigator.share({ url: link, title: 'Can you beat me?' }).catch(() => {});
    try {
      await navigator.clipboard.writeText(link);
      this.news.textContent = `The link is copied. Paste it to your friend.${after}`;
    } catch {
      this.news.textContent = link;
    }
  }
  private post() {
    const { data, points } = this.file;
    this.to.write(data.agent, `Report ${data.number}. I am a ${this.score}. That makes ${points} ${points === 1 ? 'find' : 'finds'} in all.\n\n`);
  }
  private async pdf(b: HTMLButtonElement) {
    b.disabled = true;
    b.textContent = 'Printing…';
    try {
      const pages: HTMLCanvasElement[] = [];
      for (let i = 0; i < this.all.length; i++) pages.push(await this.sheet(i));
      save(asDossier(pages), 'operation-night-eye.pdf');
    } finally {
      b.disabled = false;
      b.textContent = 'Save as PDF';
    }
  }
}
