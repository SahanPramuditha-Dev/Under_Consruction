import type { Round } from '../scam';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** The test on the page: one message at a time, an answer, and what gave it away. */
export function scamTest() {
  const box = document.getElementById('scam') as HTMLDialogElement | null;
  if (!box) return;
  const rounds = JSON.parse($('scam-data').textContent!) as Round[];
  let [at, right] = [0, 0];
  const link = (r: Round, told: boolean) => {
    const from = r.link.lastIndexOf(r.mark);
    const mark = Object.assign(document.createElement(told ? 'mark' : 'span'), { textContent: r.mark });
    $('scam-link').replaceChildren(r.link.slice(0, from), mark, r.link.slice(from + r.mark.length));
  };
  const ask = () => {
    const r = rounds[at]!;
    $('scam-round').hidden = false;
    $('scam-end').hidden = $('scam-why').hidden = true;
    $('scam-ask').hidden = false;
    $('scam-count').textContent = `Message ${at + 1} of ${rounds.length}`;
    $('scam-face').textContent = r.from[0]!;
    $('scam-from').textContent = r.from;
    $('scam-says').textContent = r.says;
    link(r, false);
  };
  const answer = (safe: boolean) => {
    const r = rounds[at]!;
    const good = safe === r.safe;
    if (good) right++;
    link(r, true);
    $('scam-ask').hidden = true;
    $('scam-why').hidden = false;
    $('scam-why').dataset.good = String(good);
    $('scam-right').textContent = good ? 'Right.' : r.safe ? 'This one is safe.' : 'This one is a scam.';
    $('scam-reason').textContent = r.why;
    $('scam-next').textContent = at + 1 < rounds.length ? 'Next one' : 'See how you did';
    $('scam-why').focus({ preventScroll: true });
  };
  const begin = () => {
    [at, right] = [0, 0];
    ask();
  };
  box.querySelectorAll<HTMLElement>('[data-safe]').forEach((b) => b.addEventListener('click', () => answer(b.dataset.safe === 'yes')));
  $('scam-next').addEventListener('click', () => {
    if (++at < rounds.length) {
      ask();
      return box.querySelector<HTMLElement>('[data-safe]')!.focus({ preventScroll: true });
    }
    $('scam-round').hidden = true;
    $('scam-end').hidden = false;
    $('scam-count').textContent = 'Done';
    $('scam-score').textContent = right === rounds.length ? `All ${right} right. Nobody fools you.` : `${right} of ${rounds.length} right.`;
    $('scam-score').focus({ preventScroll: true });
  });
  $('scam-again').addEventListener('click', begin);
  $('scam-open').addEventListener('click', () => {
    begin();
    box.showModal();
    $('scam-title').focus({ preventScroll: true });
  });
  box.addEventListener('click', (e) => (e.target === box || (e.target as Element).closest('.wish-close')) && box.close());
}
