/**
 * Whether this browser can draw the 3D city: 'good', 'slow' (the processor would have to do the graphics card's work) or 'none'.
 * The page finds out in its head (City.astro), before anything is drawn.
 */
export const drawing = () => document.documentElement.dataset.graphics as 'good' | 'slow' | 'none';

/** Someone without a graphics card can still open the 3D city, for this visit. */
export function offerCity() {
  document.querySelectorAll<HTMLElement>('[data-anyway]').forEach((el) => {
    el.hidden = false;
    el.querySelector('button')!.addEventListener('click', () => {
      try {
        sessionStorage.setItem('city-anyway', 'yes');
        location.reload();
      } catch {
        // Without storage there is no way to remember the choice
      }
    });
  });
}
