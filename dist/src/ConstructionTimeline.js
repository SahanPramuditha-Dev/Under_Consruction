export const PLANNING_END_SECONDS = 6;
export const FOUNDATION_START_SECONDS = PLANNING_END_SECONDS;
export const FOUNDATION_DURATION_SECONDS = 8;
export const DEVELOPMENT_START_SECONDS = FOUNDATION_START_SECONDS + FOUNDATION_DURATION_SECONDS;
export const SLAB_START_SECONDS = DEVELOPMENT_START_SECONDS - 1.5;

export function getConstructionPhase(elapsedSeconds) {
  if (elapsedSeconds < PLANNING_END_SECONDS) return 'planning';
  if (elapsedSeconds < DEVELOPMENT_START_SECONDS) return 'foundation';
  return 'development';
}
