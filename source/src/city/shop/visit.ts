import { EMAIL } from '../../contact';
import type { City, Inset } from '../city';
import { cityTime } from '../sky';
import type { Sound } from '../sound';
import { sampleSite, type Site } from '../../samples/site';
import type { Panel, ShopHit } from './front';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
/** The till stands beside the receipt that comes out of it. */
const TILL = 'shop-systems';

export interface ShopVisit {
  /** Someone clicked something at the shop, or beside everything in it. */
  click(what: ShopHit | null): void;
  /** The page shows the shop now, or something else. */
  at(here: boolean): void;
  /** One step back: from the receipt or a product to the shelf, and from the shelf to the street. Says whether there was one. */
  back(): boolean;
  /** Where the big screen is in the window, while someone stands before it. */
  screen(at: { x: number; y: number; w: number } | null): void;
  /** Closes the full-size sample. Says whether it was open. */
  close(): boolean;
  /** How much of the window the words in the shop take up, or null while nobody is in it. */
  inset(): Inset | null;
}

/** What is on the shelf, for the city to build. */
export function goods() {
  const words = (panel: Panel) => [...document.querySelectorAll<HTMLElement>(`[data-panel="${panel}"] [data-word]`)].map((el) => el.dataset.word!);
  return { products: [...document.querySelectorAll<HTMLElement>('[data-product]')].map((el) => ({ id: el.dataset.product!, name: el.dataset.name! })), steps: words('steps'), always: words('always') };
}
const isPanel = (what: unknown): what is Panel => what === 'demo' || what === 'steps' || what === 'always';

/** The shop on the page: the way in, a name to try on, the tags on the products, and the receipt that becomes a letter. */
export function shopVisit(o: { city: () => City | null; sound: Sound; inset: () => Inset }): ShopVisit | null {
  if (!document.getElementById('shop-bar')) return null;
  const root = document.documentElement;
  const bar = $('shop-bar');
  const receipt = $('receipt');
  const form = $<HTMLFormElement>('receipt-form');
  const send = $<HTMLButtonElement>('receipt-send');
  const note = $('receipt-note');
  const tags = new Map([...document.querySelectorAll<HTMLElement>('[data-product], [data-panel]')].map((el) => [(el.dataset.product ?? el.dataset.panel)!, el]));
  const lines = new Map([...form.querySelectorAll<HTMLInputElement>('[data-line]')].map((el) => [el.dataset.line!, el]));
  const [name, demoName, business] = [$<HTMLInputElement>('shop-name'), $<HTMLInputElement>('demo-name'), $<HTMLInputElement>('receipt-business')];
  /** The kind of sample website someone chose, once they did. */
  let kind: string | null = null;
  const [wall, full, stage, frame] = [$('wall-site'), $<HTMLDialogElement>('full-site'), $('full-stage'), $('sample-site')];
  const kinds = [...document.querySelectorAll<HTMLInputElement>('[name="kind"]')];
  const fullKind = $<HTMLSelectElement>('full-kind');
  let site: Site | null = null;
  let here = false;
  let inside = false;
  let open: string | null = null;

  const beside = () => (receipt.hidden ? (open ? tags.get(open)! : null) : receipt);

  /* ---------- the sample website ---------- */

  /** The page is made when someone first looks at it, so its pictures wait until then. */
  function sample() {
    site ??= sampleSite(frame, matchMedia('(prefers-reduced-motion: reduce)').matches);
    site.name(name.value);
    site.show(kinds.find((k) => k.checked)!.value);
  }

  function screen(at: { x: number; y: number; w: number } | null) {
    if (at && open === 'demo') {
      sample();
      wall.style.cssText = `width:1280px;height:800px;transform:translate(${at.x}px,${at.y}px) scale(${at.w / 1280})`;
      wall.hidden = false;
    } else wall.hidden = true;
  }

  function openFull() {
    sample();
    fullKind.value = kinds.find((k) => k.checked)!.value;
    stage.append(frame);
    full.showModal();
    o.city()?.rest(true);
  }

  function close() {
    if (!full.open) return false;
    full.close();
    wall.prepend(frame);
    o.city()?.rest(false);
    $('demo-open').focus({ preventScroll: true });
    return true;
  }

  function choose(id: string) {
    const one = kinds.find((k) => k.value === id)!;
    one.checked = true;
    kind = one.dataset.name!;
    site?.show(id);
    o.city()?.sampleSite(id);
  }

  function inset(): Inset | null {
    if (!here || !inside) return null;
    const paper = beside();
    if (paper && innerWidth > 760) return { left: 0, right: innerWidth - paper.offsetLeft, bottom: 0 };
    if (paper) return { left: 0, right: 0, bottom: Math.max(0, innerHeight - paper.offsetTop) };
    return { left: 0, right: 0, bottom: innerHeight - bar.getBoundingClientRect().top };
  }

  /** Shows the shelf, one product with its tag, something on the wall, or the receipt beside the till. */
  function turn(to: 'shelf' | 'receipt' | Panel | { product: string }, focus = true) {
    const product = typeof to === 'object' ? to.product : isPanel(to) ? to : null;
    const from = open;
    open = product;
    tags.forEach((el, id) => (el.hidden = id !== product));
    receipt.hidden = to !== 'receipt';
    if (to !== 'demo') wall.hidden = true;
    bar.hidden = to !== 'shelf';
    root.classList.toggle('holding', to !== 'shelf');
    root.classList.remove('entering');
    const city = o.city();
    city?.suggestProduct(null);
    if (isPanel(to)) city?.readPanel(to, o.inset());
    else city?.holdProduct(to === 'receipt' ? TILL : product, o.inset());
    if (!focus) return;
    if (product) document.getElementById(`tag-${product}`)!.focus({ preventScroll: true });
    else if (to === 'receipt') $('receipt-title').focus({ preventScroll: true });
    else document.querySelector<HTMLElement>(`#things [data-goods="${from ?? 'bell'}"]`)?.focus({ preventScroll: true });
  }

  function enter(suggested: string | null = null) {
    const city = o.city();
    if (!here || inside || !city) return;
    inside = true;
    bar.hidden = false;
    root.classList.add('in-shop', 'entering');
    city.enterShop(o.inset(), (there) => {
      root.classList.remove('entering');
      if (!there) return;
      city.suggestProduct(suggested);
      // The names on the shelf need a moment to appear
      setTimeout(() => inside && !open && receipt.hidden && document.activeElement !== name && document.querySelector<HTMLElement>(`#things [data-goods="${suggested ?? goods().products[0]!.id}"]`)?.focus({ preventScroll: true }), 350);
    });
  }

  function reset() {
    close();
    wall.hidden = true;
    inside = false;
    open = null;
    tags.forEach((el) => (el.hidden = true));
    receipt.hidden = bar.hidden = true;
    root.classList.remove('in-shop', 'holding', 'entering');
  }

  function leave() {
    reset();
    o.city()?.leaveShop(o.inset());
    $('shop-enter').focus({ preventScroll: true });
  }

  /* ---------- the receipt ---------- */

  const pick = (id: string, on: boolean) => {
    lines.get(id)!.checked = on;
    document.querySelector(`[data-pick="${id}"]`)?.setAttribute('aria-pressed', String(on));
    const many = [...lines.values()].filter((x) => x.checked).length;
    $('shop-ask').textContent = many ? `Ask for a quote (${many})` : 'Ask for a quote';
  };

  function print() {
    if (!inside) return;
    o.sound.counterBell();
    if (receipt.hidden === false) return;
    // A letter that was sent leaves a new, empty receipt behind
    if (form.hidden) {
      form.hidden = false;
      $('receipt-sent').hidden = true;
    }
    business.value = name.value.trim();
    const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
    $('receipt-when').textContent = `${day}, ${cityTime().text} in Sri Lanka`;
    say('');
    turn('receipt');
    receipt.scrollTop = 0;
    o.sound.receipt(1.3);
  }

  function say(words: string, field?: string) {
    note.textContent = words;
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
    const line = field && form.querySelector<HTMLElement>(`[name="${field}"]`);
    if (!line) return;
    if (field !== 'service') line.setAttribute('aria-invalid', 'true');
    line.focus();
  }

  form.addEventListener('input', (e) => (e.target as HTMLElement).hasAttribute('aria-invalid') && say(''));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    const all = new FormData(form);
    const get = (key: string) => String(all.get(key) ?? '').trim();
    const picked = all.getAll('service').join(', ');
    if (!picked) return say('Tick at least one thing you would like.', 'service');
    if (get('fullName').length < 2) return say('Please add your name.', 'fullName');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) return say('Please check your email address, so I can write back.', 'email');
    // The mail service knows this topic already. What they picked is the first line of the letter
    const message = [`Quote for: ${picked}`, ...(get('business') ? [`Business: ${get('business')}`] : []), ...(kind ? [`Kind of business: ${kind}`] : []), ...(get('budget') ? [`Budget: ${get('budget')}`] : []), `Needed: ${get('deadline')}`, ...(get('message') ? ['', get('message')] : [])].join('\n');
    const letter = { fullName: get('fullName'), email: get('email'), category: 'A project', message, website: get('website') };
    const done = (words: string) => {
      form.reset();
      lines.forEach((_, id) => pick(id, false));
      form.hidden = true;
      $('receipt-thanks').textContent = words;
      $('receipt-sent').hidden = false;
      $('receipt-sent').focus({ preventScroll: true });
      receipt.scrollTop = 0;
      o.sound.chime();
    };
    if (__CITY_PREVIEW__) return done('This is only the preview, so nothing was sent.');
    send.disabled = true;
    send.textContent = 'Sending…';
    say('');
    const failed = `Your message couldn’t be sent. Please email ${EMAIL} instead.`;
    try {
      const answer = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(letter), signal: AbortSignal.timeout(15_000) });
      const result = await answer.json().catch(() => null);
      if (answer.ok && result?.accepted === true) done('Thank you. I’ll write back to the email you gave me.');
      else say(answer.status === 429 ? 'That was a lot of messages at once. Please wait a minute and try again.' : answer.status === 400 ? 'Something looks wrong. Please check your name and email address.' : failed);
    } catch {
      say(failed);
    }
    send.disabled = false;
    send.textContent = 'Send it to Sahan';
  });

  /* ---------- buttons ---------- */

  document.querySelectorAll<HTMLElement>('[data-need]').forEach((b) => b.addEventListener('click', () => enter(b.dataset.need!)));
  $('shop-enter').addEventListener('click', () => enter());
  $('shop-leave').addEventListener('click', leave);
  $('shop-ask').addEventListener('click', print);
  $('receipt-close').addEventListener('click', () => turn('shelf'));
  document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => turn('shelf')));
  document.querySelectorAll<HTMLElement>('[data-pick]').forEach((b) => b.addEventListener('click', () => pick(b.dataset.pick!, b.getAttribute('aria-pressed') !== 'true')));
  document.querySelectorAll<HTMLElement>('[data-ask]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.ask) pick(b.dataset.ask, true);
    print();
  }));
  lines.forEach((el, id) => el.addEventListener('change', () => pick(id, el.checked)));
  for (const field of [name, demoName]) {
    field.addEventListener('input', () => {
      name.value = demoName.value = field.value;
      site?.name(field.value);
      o.city()?.nameOnProducts(field.value);
    });
    field.addEventListener('keydown', (e) => e.key === 'Enter' && field.blur());
  }
  kinds.forEach((k) => k.addEventListener('change', () => choose(k.value)));
  fullKind.addEventListener('change', () => choose(fullKind.value));
  [$('demo-open'), $('wall-open')].forEach((b) => b.addEventListener('click', openFull));
  $('full-close').addEventListener('click', close);
  full.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  document.querySelectorAll<HTMLElement>('[data-screen]').forEach((b) => b.addEventListener('click', () => {
    stage.classList.toggle('is-phone', b.dataset.screen === 'phone');
    document.querySelectorAll('[data-screen]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
  document.querySelectorAll<HTMLElement>('[data-demo-ask]').forEach((b) => b.addEventListener('click', () => {
    close();
    kind = kinds.find((k) => k.checked)!.dataset.name!;
    pick('business-websites', true);
    print();
  }));
  document.querySelectorAll<HTMLElement>('[data-read]').forEach((b) => b.addEventListener('click', () => turn(b.dataset.read as Panel)));

  return {
    click(what) {
      if (!inside) return what === 'needs' ? document.querySelector<HTMLElement>('[data-need]')?.focus() : enter();
      const product = what && typeof what === 'object' ? what.product : isPanel(what) ? what : null;
      // With something in hand, a click beside it puts it back
      if (open || !receipt.hidden) {
        if (product !== (open ?? TILL)) turn('shelf');
      } else if (what === 'bell') print();
      else if (isPanel(what)) turn(what);
      else if (product) turn({ product });
    },
    at(is) {
      if (here === is) return;
      here = is;
      if (!is) reset();
    },
    back() {
      if (!inside) return false;
      if (open || !receipt.hidden) turn('shelf');
      else leave();
      return true;
    },
    screen,
    close,
    inset,
  };
}
