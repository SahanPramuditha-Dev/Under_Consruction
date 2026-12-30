/** The review page: the token in the link says who it is for, and it can be used once. */
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const token = location.hash.slice(1);
const [form, says, note] = [$<HTMLFormElement>('review'), $('review-says'), $('review-note')];
const send = form.querySelector('button')!;

async function ask(path: string, sent: object): Promise<{ ok: boolean; why?: string; customer?: string; built?: string }> {
  if (__CITY_PREVIEW__) return { ok: true, customer: 'Example shop', built: 'Business website' };
  try {
    const answer = await fetch(`/api/notes/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, ...sent }), signal: AbortSignal.timeout(15_000) });
    return { ...(await answer.json()), ok: answer.ok };
  } catch {
    return { ok: false, why: 'That didn’t work. Please check your connection and load the page again.' };
  }
}

void ask('invite', {}).then((from) => {
  if (!from.ok) return void (says.textContent = from.why ?? 'This link doesn’t work.');
  says.textContent = '';
  form.hidden = false;
  $('review-for').textContent = `${from.built}, for ${from.customer}.`;
  form.querySelector<HTMLInputElement>('[name="business"]')!.value = from.customer!;
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (send.disabled) return;
  const all = new FormData(form);
  const get = (key: string) => String(all.get(key) ?? '').trim();
  note.textContent = '';
  if (!get('stars')) return void (note.textContent = 'Please choose one to five stars.');
  if (get('words').length < 3) return void (note.textContent = 'Please write a few words.');
  if (!get('name')) return void (note.textContent = 'Please add your name.');
  send.disabled = true;
  const result = await ask('review', { stars: Number(get('stars')), words: get('words'), name: get('name'), business: get('business') });
  send.disabled = false;
  if (!result.ok) return void (note.textContent = result.why ?? 'That didn’t work. Please try again.');
  form.hidden = true;
  says.textContent = __CITY_PREVIEW__ ? 'Thank you. This is only the preview, so nothing was sent.' : 'Thank you. I read it first, and then it goes up on the board.';
});
