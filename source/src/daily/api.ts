/** What the desk asks the Worker (worker/daily/index.js). */
export interface Draft { title: string; line: string; section: string; cover: string; alt: string; words: string }
export interface Article extends Draft { id: string; slug: string | null; rev: number; changed: number; out: boolean; published: number | null; mailed: number | null; newer: boolean }
export type Listed = Omit<Article, 'words'> & { gist: string };
export interface Desk { articles: Listed[]; readers: number; waiting: number; /** The drafting of news, or null if it isn't set up. */ news: { state: 'idle' | 'busy' | 'ready' | 'unsent' | 'quiet' | 'failed'; says: string; at: number; n: number } | null }
/** An answer: what was asked for, or the name of what went wrong. */
export type Answer<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: string; data: { article?: Article; says?: string } };

export interface Api {
  code(): Promise<Answer<object>>;
  enter(code: string): Promise<Answer<object>>;
  leave(everywhere: boolean): Promise<Answer<object>>;
  list(): Promise<Answer<Desk>>;
  /** Asks for a drafted issue of news. It takes some minutes. */
  draftNews(): Promise<Answer<object>>;
  open(id: string): Promise<Answer<{ article: Article }>>;
  save(id: string, rev: number, draft: Draft): Promise<Answer<{ article: Article }>>;
  publish(id: string, rev: number, more: { share: string; mail: boolean }): Promise<Answer<{ article: Article; mails: number; days: number }>>;
  takeBack(id: string, rev: number): Promise<Answer<{ article: Article }>>;
  bin(id: string): Promise<Answer<object>>;
  picture(file: Blob): Promise<Answer<{ name: string }>>;
  /** Where a picture can be seen. */
  at(name: string): string;
}

async function ask<T>(method: string, path: string, body?: object | Blob): Promise<Answer<T>> {
  try {
    const raw = body instanceof Blob;
    const answer = await fetch(`/api/desk/${path}`, { method, ...(body ? { headers: raw ? {} : { 'Content-Type': 'application/json' }, body: raw ? body : JSON.stringify(body) } : {}), signal: AbortSignal.timeout(raw ? 90_000 : 25_000) });
    const data = await answer.json();
    return answer.ok ? { ok: true, status: answer.status, data } : { ok: false, status: answer.status, error: data.error ?? 'broken', data };
  } catch {
    return { ok: false, status: 0, error: 'offline', data: {} };
  }
}

export const worker: Api = {
  code: () => ask('POST', 'code'),
  enter: (code) => ask('POST', 'enter', { code }),
  leave: (everywhere) => ask('POST', 'leave', { everywhere }),
  list: () => ask('GET', 'articles'),
  draftNews: () => ask('POST', 'draft'),
  open: (id) => ask('GET', `articles/${id}`),
  save: (id, rev, draft) => ask('PUT', `articles/${id}`, { rev, ...draft }),
  publish: (id, rev, more) => ask('POST', `articles/${id}/publish`, { rev, ...more }),
  takeBack: (id, rev) => ask('POST', `articles/${id}/take-back`, { rev }),
  bin: (id) => ask('DELETE', `articles/${id}`),
  picture: (file) => ask('POST', 'pictures', file),
  at: (name) => `/daily/pictures/${name}`,
};
