import { missing, post, readLetter } from '../post';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/** The form on the letterbox's card. `posted` runs once a letter is really on its way. */
export function letterForm(posted: (name: string) => void) {
  const form = $<HTMLFormElement>('letter');
  const send = $<HTMLButtonElement>('letter-send');
  const note = $('letter-note');
  let busy = false;

  /** Says what is wrong. With `field`, that line turns red and is ready to be filled in. */
  const say = (words: string, field?: string) => {
    note.textContent = words;
    note.classList.remove('is-news');
    form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
    const line = field && form.querySelector<HTMLElement>(`[name="${field}"]`);
    if (!line) return;
    line.setAttribute('aria-invalid', 'true');
    line.focus();
  };

  function open() {
    form.hidden = false;
    $('letter-sent').hidden = true;
    say('');
  }

  form.addEventListener('input', (e) => (e.target as HTMLElement).hasAttribute('aria-invalid') && say(''));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const letter = readLetter(form);
    const wrong = missing(letter);
    if (wrong) return say(...wrong);
    const done = () => {
      form.reset();
      form.hidden = true;
      $('letter-sent').hidden = false;
      $('letter-sent').focus({ preventScroll: true });
      posted(letter.fullName);
    };
    if (__CITY_PREVIEW__) {
      // The preview shows everything that happens, but it has nowhere to send a letter
      $('letter-thanks').textContent = 'This is only the preview, so nothing was sent.';
      return done();
    }
    busy = send.disabled = true;
    send.textContent = 'Posting…';
    say('');
    const end = await post(letter);
    if (end.how === 'sent') done();
    else if (end.how === 'lost') say(end.words);
    else {
      say('Your email app should open with the letter ready to send.');
      note.classList.add('is-news');
    }
    busy = send.disabled = false;
    send.textContent = 'Post the letter';
  });
  $('letter-again').addEventListener('click', open);
  /** A letter that is already begun. The visitor writes the rest and posts it. */
  function begin(name: string, words: string) {
    open();
    const field = (id: string) => form.querySelector<HTMLInputElement>(`[name="${id}"]`)!;
    form.querySelector('select')!.value = 'Just saying hello';
    field('message').value = words;
    if (name) field('fullName').value = name;
  }
  return { open, begin };
}
