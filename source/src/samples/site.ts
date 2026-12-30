import css from './site.css?inline';

const EMPTY = 'Your business';

export interface Site {
  /** The kind of business it is for. */
  show(kind: string): void;
  name(words: string): void;
}

/** Puts one of the sample websites from Samples.astro into an element. Its buttons and forms work, and none of them sends anything. */
export function sampleSite(host: HTMLElement, calm: boolean): Site {
  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css;
  const page = document.createElement('div');
  page.className = 'scroll';
  root.append(style, page);
  let words = EMPTY;
  let shown = '';

  const write = () => page.querySelectorAll('[data-n]').forEach((el) => (el.textContent = words));
  const all = (from: Element, what: string) => [...from.querySelectorAll<HTMLElement>(what)];
  const press = (from: Element, what: string, one: Element) => all(from, what).forEach((b) => b.setAttribute('aria-pressed', String(b === one)));

  const filter = (one: HTMLElement) => {
    press(one.closest('[data-filter]')!, '[data-show]', one);
    all(page, '[data-kind]').forEach((el) => (el.hidden = one.dataset.show !== 'all' && el.dataset.kind !== one.dataset.show));
  };
  const steps = (now: number) => all(page, '[data-steps] li').forEach((li, i) => (li.className = i < now ? 'done' : i === now ? 'now' : ''));

  page.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.press) filter(page.querySelector<HTMLElement>(`[data-show="${b.dataset.press}"]`)!);
    if (b.dataset.show) filter(b);
    if (b.dataset.tab) {
      const tabs = b.closest('[data-tabs]')!;
      press(tabs, '[data-tab]', b);
      all(tabs, '[data-of]').forEach((el) => (el.hidden = el.dataset.of !== b.dataset.tab));
    }
    const pick = b.closest('[data-pick]');
    if (pick) {
      press(pick, 'button', b);
      const form = pick.closest('form')!;
      const out = form.querySelector(`[data-picked="${all(form, '[data-pick]').indexOf(pick as HTMLElement)}"]`);
      if (out) out.textContent = b.dataset.value ?? b.textContent;
    }
    if (b.hasAttribute('data-add')) {
      const bag = page.querySelector('[data-bag]')!;
      bag.textContent = String(Number(bag.textContent) + 1);
      b.textContent = 'Added';
      setTimeout(() => (b.textContent = 'Add to bag'), 1400);
    }
    if (b.dataset.go) {
      const to = page.querySelector<HTMLElement>(`[data-at="${b.dataset.go}"]`);
      page.scrollTo({ top: to?.offsetTop ?? 0, behavior: calm ? 'auto' : 'smooth' });
    }
  });
  page.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    if (form.dataset.say) form.querySelector('[role="status"]')!.textContent = form.dataset.say;
    // Any ticket finds a repair somewhere on its way
    else steps((Number(form.querySelector('input')!.value) || 0) % 4);
  });
  // Escape, the arrows and typing belong to this page while it is in use, except Escape, which closes it
  page.addEventListener('keydown', (e) => e.key !== 'Escape' && e.stopPropagation());

  return {
    show(kind) {
      if (kind === shown) return;
      const from = document.querySelector<HTMLTemplateElement>(`template[data-sample="${kind}"]`);
      if (!from) return;
      shown = kind;
      page.replaceChildren(document.importNode(from.content, true));
      page.scrollTop = 0;
      write();
      const done = page.querySelector<HTMLElement>('[data-steps]');
      if (done) steps(Number(done.dataset.steps));
    },
    name(text) {
      words = text.trim() || EMPTY;
      write();
    },
  };
}
