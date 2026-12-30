import { EMAIL } from './contact';

/** Sends a letter from the letterbox or the light front page to the mail service: see worker/index.js in the live repository. */
export interface Letter {
  fullName: string;
  email: string;
  category: string;
  message: string;
  /** Left empty by people, and filled in by robots. */
  website: string;
}
const LOST = `Your letter couldn’t be sent. Please email ${EMAIL} instead.`;
const PROBLEMS: Record<number, string> = {
  429: 'That was a lot of letters at once. Please wait a minute and try again.',
  400: 'Something in the letter looks wrong. Please check your name and email address.',
};

export function readLetter(form: HTMLFormElement): Letter {
  const all = new FormData(form);
  const get = (name: string) => String(all.get(name) ?? '').trim();
  return { fullName: get('fullName'), email: get('email'), category: get('category'), message: get('message'), website: get('website') };
}

/** What still has to be filled in, and the field it is about. */
export function missing(letter: Letter): [words: string, field: keyof Letter] | undefined {
  if (letter.message.length < 10) return ['Please write a little more, at least 10 letters.', 'message'];
  if (letter.fullName.length < 2) return ['Please add your name.', 'fullName'];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(letter.email)) return ['Please check your email address, so I can write back.', 'email'];
  return undefined;
}

/** 'sent', 'email' when the visitor's own email app got the letter because nothing here can send it, or what went wrong. */
export async function post(letter: Letter): Promise<{ how: 'sent' | 'email' } | { how: 'lost'; words: string }> {
  try {
    const answer = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(letter), signal: AbortSignal.timeout(15_000) });
    const result = await answer.json().catch(() => null);
    if (answer.ok && result?.accepted === true) return { how: 'sent' };
    if (![404, 405, 503].includes(answer.status)) return { how: 'lost', words: PROBLEMS[answer.status] ?? LOST };
    const body = `${letter.message}\n\n${letter.fullName}\n${letter.email}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(letter.category)}&body=${encodeURIComponent(body)}`;
    return { how: 'email' };
  } catch {
    return { how: 'lost', words: LOST };
  }
}
