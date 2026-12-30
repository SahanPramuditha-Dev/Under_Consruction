import * as THREE from 'three';
import { crowd, many, type Visitor } from '../crowd/line';
import { ago, doing, nameOf } from '../crowd/words';
import type { Target, Watch } from './watch';

/*
 * The people who are in the city right now, as the satellite sees them: a dot at the place each one is looking at, and a list.
 * All of them are real. Only the shared preview has examples, and says so.
 */

interface Dot { id: string; el: HTMLElement; at: THREE.Vector3; to: THREE.Vector3; place: string }
const ME = 'me';
/** Where those are who are at no single place: over the square, and on their way to the island. */
const ELSEWHERE: Record<string, [number, number]> = { city: [6, 0], front: [98, -34] };

const text = (tag: string, words: string, name = '') => Object.assign(document.createElement(tag), { textContent: words, className: name });

export class People {
  private dots: Dot[] = [];
  /** Set while dots may be on the picture. */
  private on = false;
  private list: HTMLElement | null = null;
  private stop: (() => void) | null = null;
  /** `box` holds the marks on the picture. `lock` looks at a place more closely. */
  constructor(private box: HTMLElement, private lock: (t: Target) => void, private still: boolean) {}

  /** This visitor first, then the others by place. */
  private get all(): Visitor[] {
    return [...(crowd.hidden ? [] : [{ ...crowd.me, id: ME }]), ...[...crowd.others.values()].sort((a, b) => nameOf(a.at).localeCompare(nameOf(b.at)))];
  }
  get seen() {
    return this.dots.length;
  }

  private spot(watch: Watch, v: Visitor, out: THREE.Vector3) {
    const t = watch.targets.find((x) => (x.kind === 'building' || x.kind === 'hatch') && x.id === v.at);
    const [x, z] = t ? [t.at.x, t.at.z] : (ELSEWHERE[v.at] ?? ELSEWHERE.city!);
    // Round the mark of the building, so nobody covers anybody
    const turn = [...v.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 360;
    const far = v.at === 'city' || v.at === 'front' ? 6 + (turn % 5) : 5.5;
    return out.set(x + Math.cos(turn) * far, t?.at.y ?? 1, z + Math.sin(turn) * far);
  }
  private pin(watch: Watch, v: Visitor) {
    const el = document.createElement('div');
    el.className = v.id === ME ? 'sat-who is-me' : 'sat-who';
    el.append(document.createElement('i'), text('b', v.id === ME ? 'You' : ''));
    this.box.append(el);
    const at = this.spot(watch, v, new THREE.Vector3());
    const dot = { id: v.id, el, at, to: at.clone(), place: v.at };
    this.dots.push(dot);
    return dot;
  }
  /** Marks everyone the line of light has passed, and says how many are new. */
  sweep(watch: Watch, line: number) {
    if (!crowd.known) return 0;
    this.on = true;
    let fresh = 0;
    const p = new THREE.Vector3();
    for (const v of this.all) {
      if (this.dots.some((d) => d.id === v.id)) continue;
      const at = watch.screen(this.spot(watch, v, p));
      if (at.on && at.x > line) continue;
      this.pin(watch, v);
      fresh++;
    }
    return fresh;
  }
  /** Runs with every picture. */
  place(watch: Watch) {
    if (!this.on) return;
    for (const d of this.dots) {
      if (this.still) d.at.copy(d.to);
      else d.at.lerp(d.to, 0.06);
      const at = watch.screen(d.at);
      d.el.style.visibility = at.on ? 'visible' : 'hidden';
      d.el.style.translate = `${at.x.toFixed(1)}px ${at.y.toFixed(1)}px`;
    }
  }
  /** Everyone goes to where they are now, and whoever left is gone. */
  private follow(watch: Watch) {
    const all = this.all;
    this.dots = this.dots.filter((d) => {
      const stays = all.some((v) => v.id === d.id);
      if (!stays) d.el.remove();
      return stays;
    });
    for (const v of all) {
      const d = this.dots.find((x) => x.id === v.id) ?? this.pin(watch, v);
      d.place = v.at;
      this.spot(watch, v, d.to);
    }
  }
  private point(place: string | null) {
    this.dots.forEach((d) => d.el.classList.toggle('is-on', d.place === place));
  }

  /** Fills the list, and keeps it up to date until something else takes its place. */
  open(watch: Watch, list: HTMLElement, head: HTMLElement, changed: () => void) {
    this.close();
    this.on = true;
    this.list = list;
    const write = () => {
      if (!list.isConnected && this.list === list && this.stop) return this.close();
      this.follow(watch);
      const held = list.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.key : undefined;
      const all = this.all;
      const n = crowd.now;
      head.textContent = `${many(n)} ${n === 1 ? 'person' : 'people'} in the city now`;
      const rows: HTMLElement[] = [];
      for (const at of new Set(all.filter((v) => v.id !== ME).map((v) => v.at))) {
        const here = all.filter((v) => v.at === at && v.id !== ME);
        const says = here.length > 1 ? `${here.length} people` : doing(here[0]!) || '1 person';
        rows.push(this.row(watch, at, nameOf(at), says));
      }
      if (!crowd.hidden) rows.unshift(this.row(watch, crowd.me.at, 'You', nameOf(crowd.me.at), true));
      const notes: HTMLElement[] = [];
      if (!crowd.others.size) notes.push(text('p', crowd.last ? `Nobody else is here right now. The last visitor left ${crowd.last.at === 'city' || crowd.last.at === 'front' ? '' : `${crowd.last.at === 'secret-lair' ? 'an unknown place' : nameOf(crowd.last.at)} `}${ago(Date.now() - crowd.last.time)}.` : 'Nobody else is here right now.'));
      const hide = Object.assign(document.createElement('button'), { type: 'button', className: 'sat-hide', textContent: crowd.hidden ? 'Show me on the map' : 'Hide me' });
      hide.dataset.key = 'hide';
      hide.addEventListener('click', () => crowd.hide(!crowd.hidden));
      const last = text('p', 'Others see only which place you are at. ', 'sat-private');
      last.append(hide);
      if (__CITY_PREVIEW__) notes.push(text('p', 'These people are examples. The real ones show on the live site.', 'sat-hint'));
      list.replaceChildren(...rows, ...notes, last);
      if (held) list.querySelector<HTMLElement>(`[data-key="${held}"]`)?.focus({ preventScroll: true });
      changed();
    };
    write();
    crowd.changed.add(write);
    this.stop = () => crowd.changed.delete(write);
  }
  private row(watch: Watch, at: string, name: string, says: string, me = false) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: me ? 'is-me' : '' });
    b.dataset.key = me ? ME : at;
    b.append(document.createElement('i'), text('b', name), text('span', says));
    const t = watch.targets.find((x) => (x.kind === 'building' || x.kind === 'hatch') && x.id === at);
    b.addEventListener('click', () => (t ? this.lock(t) : watch.travel(...(ELSEWHERE[at] ?? ELSEWHERE.city!), 70)));
    b.onpointerenter = b.onfocus = () => this.point(at);
    b.onpointerleave = b.onblur = () => this.point(null);
    return b;
  }
  private close() {
    this.stop?.();
    this.stop = this.list = null;
  }
  /** Another list is open, so the dots only stay as a hint. */
  dim(on: boolean) {
    if (on) this.close();
    this.dots.forEach((d) => d.el.classList.toggle('is-dim', on));
  }
  clear() {
    this.close();
    this.on = false;
    this.dots.forEach((d) => d.el.remove());
    this.dots = [];
  }
}

/** For the file on a place: who is there. */
export function whoIsAt(at: string) {
  if (!crowd.known) return null;
  return () => {
    const here = [...crowd.others.values()].filter((v) => v.at === at);
    if (!here.length) return 'Nobody right now';
    if (here.length > 1) return `${here.length} people`;
    const what = doing(here[0]!);
    return what ? `1 person, ${what}` : '1 person';
  };
}
