import { cleanLine, cleanName } from '../wish';

/** A secret message for a friend. The words are behind the #, so they stay in the browser and never reach a server. */
export interface Signal {
  words: string;
  from: string;
}
const cut = (text: string) => [...cleanLine(text)].slice(0, 90).join('').trim();
/** Written a little unreadable, so nobody sees the message by looking at the link. It is no real secret. */
const hide = (text: string) => btoa(String.fromCharCode(...new TextEncoder().encode(text).map((b, i) => b ^ (57 + (i % 19))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const show = (text: string) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (s, i) => s.charCodeAt(0) ^ (57 + (i % 19))));

export function signalLink({ words, from }: Signal, site: string) {
  const parts = new URLSearchParams({ signal: hide(cut(words)) });
  if (from) parts.set('from', cleanName(from));
  return `${site}/#${parts.toString().replace(/\+/g, '%20')}`;
}
export function readSignal(hash: string): Signal | null {
  if (!hash.startsWith('#signal=')) return null;
  const parts = new URLSearchParams(hash.slice(1));
  try {
    const words = cut(show(parts.get('signal') ?? ''));
    return words ? { words, from: cleanName(parts.get('from') ?? '') } : null;
  } catch {
    return null;
  }
}

/** Letters roll until each one stops at the right one. */
export function decode(el: HTMLElement, words: string, still: boolean, onLetter?: () => void) {
  // Screen readers get the message at once
  el.setAttribute('aria-label', words);
  if (still) return void (el.textContent = words);
  const signs = 'ABCDEFGHKLMNPRSTUVXYZ0123456789#%&*';
  const letters = [...words];
  const start = performance.now();
  let done = 0;
  const frame = (now: number) => {
    if (!el.isConnected) return;
    const at = Math.floor(((now - start) / 1000 - 0.7) * 17);
    el.textContent = letters.map((l, i) => (i <= at || l === ' ' ? l : signs[Math.floor(Math.random() * signs.length)])).join('');
    if (at > done) {
      done = at;
      onLetter?.();
    }
    if (at < letters.length) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
