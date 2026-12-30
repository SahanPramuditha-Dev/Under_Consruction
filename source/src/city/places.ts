/** The full list of places, with its search. */
export function placeList(opened?: () => void) {
  const menu = document.getElementById('places') as HTMLDialogElement;
  const search = document.getElementById('search') as HTMLInputElement;

  function filter() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let found = 0;
    menu.querySelectorAll<HTMLElement>('[data-area]').forEach((section) => {
      let here = 0;
      section.querySelectorAll<HTMLElement>('[data-find]').forEach((row) => {
        row.hidden = !words.every((w) => row.dataset.find!.includes(w));
        if (!row.hidden) here++;
      });
      section.hidden = !here;
      found += here;
    });
    document.getElementById('no-match')!.hidden = found > 0;
  }

  document.getElementById('menu-open')!.addEventListener('click', () => {
    search.value = '';
    filter();
    menu.showModal();
    // The menu covers the whole screen, so the city behind it can rest
    opened?.();
  });
  document.getElementById('menu-close')!.addEventListener('click', () => menu.close());
  menu.addEventListener('click', (e) => e.target === menu && menu.close());
  search.addEventListener('input', filter);
  search.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    menu.querySelector<HTMLAnchorElement>('[data-find]:not([hidden]) :is(a, button)')?.click();
  });
}
