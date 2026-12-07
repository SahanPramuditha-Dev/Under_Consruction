export const PLANNING_END_SECONDS = 6;
export const FOUNDATION_START_SECONDS = PLANNING_END_SECONDS;
export const FOUNDATION_DURATION_SECONDS = 8;
export const DEVELOPMENT_START_SECONDS = FOUNDATION_START_SECONDS + FOUNDATION_DURATION_SECONDS;
export const DEVELOPMENT_ANIMATION_DURATION_SECONDS = 9.1;
export const CINEMATIC_CONSTRUCTION_END_SECONDS = DEVELOPMENT_START_SECONDS + DEVELOPMENT_ANIMATION_DURATION_SECONDS;
export const SLAB_START_SECONDS = DEVELOPMENT_START_SECONDS - 1.5;

export function getConstructionAdvanceFactor(shift, activityFactor, weatherRestricted = false) {
  const factor = Number(activityFactor);
  if (shift !== 'day' || weatherRestricted || !Number.isFinite(factor)) return 0;
  return Math.min(1, Math.max(0, factor));
}

export function getConstructionPhase(elapsedSeconds) {
  if (elapsedSeconds < PLANNING_END_SECONDS) return 'planning';
  if (elapsedSeconds < DEVELOPMENT_START_SECONDS) return 'foundation';
  return 'development';
}

export function getConstructionProgress(elapsedSeconds) {
  const elapsed = Math.max(0, elapsedSeconds);
  const phase = getConstructionPhase(elapsed);
  if (phase === 'planning') {
    return { phase, progress: elapsed / PLANNING_END_SECONDS };
  }
  if (phase === 'foundation') {
    return { phase, progress: (elapsed - FOUNDATION_START_SECONDS) / FOUNDATION_DURATION_SECONDS };
  }
  return {
    phase,
    progress: Math.min((elapsed - DEVELOPMENT_START_SECONDS) / DEVELOPMENT_ANIMATION_DURATION_SECONDS, 1)
  };
}

export function getCinematicConstructionTime(elapsedSeconds, deltaSeconds, workEligible) {
  const elapsed = Math.max(0, Number(elapsedSeconds) || 0);
  if (!workEligible || elapsed >= CINEMATIC_CONSTRUCTION_END_SECONDS) return elapsed;
  return Math.min(
    elapsed + Math.max(0, Number(deltaSeconds) || 0),
    CINEMATIC_CONSTRUCTION_END_SECONDS
  );
}
