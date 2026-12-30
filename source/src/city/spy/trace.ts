import { cleanLine } from '../wish';
import type { Voice } from './voice';

/*
 * The break-in: a map of a network between the dish and the satellite. Every link has a delay, and little lights run
 * along it at that speed. The way through is the fast one, just as pyNetScope would point it out. Slow links cost time,
 * and the ones that flicker are traps. Everything on it is made up: no real network is touched.
 */

interface Node {
  id: string;
  name: string;
  /** Where it stands, from 0 to 1. */
  x: number;
  y: number;
}
interface Link {
  from: number;
  to: number;
  ms: number;
  trap: boolean;
}

export interface TraceOptions {
  box: HTMLElement;
  voice: Voice | null;
  still: boolean;
  seconds: number;
  /** What the goal is called. */
  goal: string;
  start: string;
  onTime(left: number, all: number): void;
  onSay(words: string): void;
}

const NAMES = ['relay', 'router', 'switch', 'gateway', 'mast', 'cable', 'server', 'proxy', 'node', 'hub'];
const NS = 'http://www.w3.org/2000/svg';
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** Plays one game. The answer says whether the signal was found; null when it was dropped. */
export class Trace {
  private svg = document.createElementNS(NS, 'svg');
  private nodes: Node[] = [];
  private links: Link[] = [];
  private layers: number[][] = [];
  private buttons: HTMLButtonElement[] = [];
  private lines: { el: SVGGElement; pulse: SVGCircleElement; label: SVGTextElement }[] = [];
  private at = 0;
  private left: number;
  private raf = 0;
  private last = 0;
  private clock = 0;
  private busy = false;
  private over = false;
  private finish: (won: boolean | null) => void = () => {};
  private second = 0;

  constructor(private o: TraceOptions) {
    this.left = o.seconds;
  }

  play() {
    this.make();
    return new Promise<boolean | null>((done) => {
      this.finish = done;
      this.raf = requestAnimationFrame(this.frame);
    });
  }

  /** A new map: from the dish on the left, through layers of machines, to the goal on the right. On a tall screen it goes up. */
  private make() {
    const { box } = this.o;
    const tall = box.clientWidth < box.clientHeight;
    const sizes = [1, 3, tall ? 3 : 4, 3, 1];
    this.nodes = [];
    this.links = [];
    this.layers = sizes.map((n, l) =>
      Array.from({ length: n }, (_, i) => {
        const along = 0.07 + (l / (sizes.length - 1)) * 0.86;
        const across = n === 1 ? 0.5 : 0.13 + (i / (n - 1)) * 0.74 + (Math.random() - 0.5) * 0.05;
        const name = l === 0 ? this.o.start : l === sizes.length - 1 ? this.o.goal : `${NAMES[Math.floor(Math.random() * NAMES.length)]} ${10 + Math.floor(Math.random() * 89)}`;
        this.nodes.push({ id: `${l}-${i}`, name, x: tall ? across : along, y: tall ? 1 - along : across });
        return this.nodes.length - 1;
      }),
    );
    // One good way through, picked first. Everything else is slow, or a trap.
    const good = this.layers.map((l) => l[Math.floor(Math.random() * l.length)]!);
    for (let l = 0; l + 1 < this.layers.length; l++)
      for (const from of this.layers[l]!) {
        const next = this.layers[l + 1]!;
        const fast = from === good[l] ? good[l + 1]! : next[Math.floor(Math.random() * next.length)]!;
        const others = next.filter((n) => n !== fast);
        let trap = others.length > 1 && Math.random() < 0.75 ? others[Math.floor(Math.random() * others.length)]! : -1;
        if (next.length === 1) trap = -1;
        for (const to of next) this.links.push({ from, to, ms: to === fast ? 14 + Math.floor(Math.random() * 28) : to === trap ? 6 + Math.floor(Math.random() * 6) : 170 + Math.floor(Math.random() * 320), trap: to === trap });
      }
    this.at = 0;
    this.draw();
  }

  private draw() {
    const { box } = this.o;
    box.replaceChildren(this.svg);
    this.svg.replaceChildren();
    this.svg.setAttribute('viewBox', '0 0 1000 1000');
    this.svg.setAttribute('preserveAspectRatio', 'none');
    this.svg.setAttribute('aria-hidden', 'true');
    this.lines = this.links.map((l) => {
      const [a, b] = [this.nodes[l.from]!, this.nodes[l.to]!];
      const g = document.createElementNS(NS, 'g');
      const line = document.createElementNS(NS, 'line');
      for (const [k, v] of Object.entries({ x1: a.x * 1000, y1: a.y * 1000, x2: b.x * 1000, y2: b.y * 1000 })) line.setAttribute(k, String(v));
      line.setAttribute('vector-effect', 'non-scaling-stroke');
      g.append(line);
      g.classList.toggle('is-trap', l.trap);
      this.svg.append(g);
      // Round lights and words can't live in a stretched picture, so they get an element of their own
      const pulse = document.createElement('i') as unknown as SVGCircleElement;
      const label = document.createElement('b') as unknown as SVGTextElement;
      label.textContent = `${l.ms} ms`;
      const h = 0.62;
      (label as unknown as HTMLElement).style.cssText = `left:${(a.x + (b.x - a.x) * h) * 100}%;top:${(a.y + (b.y - a.y) * h) * 100}%`;
      (pulse as unknown as HTMLElement).style.left = '-9999px';
      box.append(pulse, label);
      return { el: g, pulse, label };
    });
    this.buttons = this.nodes.map((n, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'trace-node';
      b.style.left = `${n.x * 100}%`;
      b.style.top = `${n.y * 100}%`;
      b.innerHTML = '<i></i><span></span>';
      b.querySelector('span')!.textContent = cleanLine(n.name) || n.name;
      b.addEventListener('click', () => void this.pick(i));
      box.append(b);
      return b;
    });
    this.show();
  }

  private show() {
    this.links.forEach((l, i) => {
      const { el, pulse, label } = this.lines[i]!;
      const here = l.from === this.at;
      el.classList.toggle('is-near', here);
      for (const x of [pulse, label]) (x as unknown as HTMLElement).classList.toggle('is-near', here);
    });
    this.buttons.forEach((b, i) => {
      const link = this.links.find((l) => l.from === this.at && l.to === i);
      b.disabled = !link;
      b.classList.toggle('is-here', i === this.at);
      b.setAttribute('aria-label', `${this.nodes[i]!.name}${i === this.at ? ', you are here' : link ? `, ${link.ms} milliseconds${link.trap ? ', flickering' : ''}` : ''}`);
    });
  }

  private async pick(i: number) {
    const at = this.links.findIndex((l) => l.from === this.at && l.to === i);
    if (at < 0 || this.busy || this.over) return;
    const link = this.links[at]!;
    const { el } = this.lines[at]!;
    const { voice } = this.o;
    this.busy = true;
    if (link.trap) {
      voice?.beep(false);
      this.left = Math.max(0.5, this.left - 5);
      el.classList.add('is-caught');
      this.buttons[i]!.classList.add('is-caught');
      this.o.onSay('A trap. Too fast to be true: 5 seconds lost.');
      await wait(700);
      // It is seen through now, so it goes dark
      this.links.splice(at, 1);
      this.lines.splice(at, 1).forEach((l) => [l.el, l.pulse, l.label].forEach((x) => x.remove()));
      this.buttons[i]!.classList.remove('is-caught');
      this.busy = false;
      this.show();
      return;
    }
    const slow = link.ms > 100;
    el.classList.add('is-used', slow ? 'is-slow' : 'is-good');
    if (slow) this.o.onSay(`${link.ms} ms. That way is slow.`);
    else {
      voice?.beep();
      this.o.onSay('Good. Keep going.');
    }
    await wait(slow ? 500 + link.ms * 5 : 330);
    if (this.over) return;
    this.buttons[this.at]!.classList.add('was-here');
    this.at = i;
    this.busy = false;
    this.show();
    if (i === this.nodes.length - 1) return this.end(true);
    this.buttons.find((b) => !b.disabled)?.focus({ preventScroll: true });
  }

  private frame = (now: number) => {
    if (this.over) return;
    this.raf = requestAnimationFrame(this.frame);
    const step = Math.min(0.1, this.last ? (now - this.last) / 1000 : 0);
    this.last = now;
    if (document.hidden) return;
    this.clock += step;
    this.left -= step;
    this.o.onTime(Math.max(0, this.left), this.o.seconds);
    const second = Math.ceil(this.left);
    if (second !== this.second) {
      this.second = second;
      if (second <= 10) this.o.voice?.tick(second <= 5);
    }
    if (this.left <= 0) return this.end(false);
    // A light needs as long as the link is slow
    this.links.forEach((l, i) => {
      if (l.from !== this.at) return;
      const { pulse, el } = this.lines[i]!;
      const [a, b] = [this.nodes[l.from]!, this.nodes[l.to]!];
      const long = l.trap ? 0.45 : 0.45 + l.ms / 95;
      const k = this.o.still ? 0.5 : (this.clock % long) / long;
      const p = pulse as unknown as HTMLElement;
      p.style.left = `${(a.x + (b.x - a.x) * k) * 100}%`;
      p.style.top = `${(a.y + (b.y - a.y) * k) * 100}%`;
      if (l.trap && !this.o.still) el.style.opacity = Math.sin(this.clock * 23) > 0.55 ? '0.15' : '1';
    });
  };

  private end(won: boolean | null) {
    if (this.over) return;
    this.over = true;
    cancelAnimationFrame(this.raf);
    this.finish(won);
  }
  drop() {
    this.end(null);
  }
}
