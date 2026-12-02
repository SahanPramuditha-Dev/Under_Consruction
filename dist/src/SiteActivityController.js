export const CRANE_CYCLE_SECONDS = 42;
const CRANE_PHASE_SCALE = CRANE_CYCLE_SECONDS / 56;
const CRANE_CARRY_START_SECONDS = 15 * CRANE_PHASE_SCALE;
const CRANE_CARRY_END_SECONDS = 39 * CRANE_PHASE_SCALE;
const CRANE_SETTLE_SECONDS = 44 * CRANE_PHASE_SCALE;

export function getSiteShift(hour) {
  const normalizedHour = ((hour % 24) + 24) % 24;
  if (normalizedHour >= 8 && normalizedHour < 17.5) {
    return { name: 'day', activity: 1, wrapProgress: 0 };
  }
  if (normalizedHour >= 17.5 && normalizedHour < 18.5) {
    const wrapProgress = normalizedHour - 17.5;
    return {
      name: 'wrap_up',
      activity: 1 - wrapProgress * wrapProgress * (3 - 2 * wrapProgress),
      wrapProgress
    };
  }
  if (normalizedHour >= 18.5 || normalizedHour < 5.5) {
    return { name: 'night', activity: 0, wrapProgress: 1 };
  }
  return { name: 'off_hours', activity: 0, wrapProgress: 1 };
}

export function isSiteWorkActive(shift, activityFactor) {
  return (shift === 'day' || shift === 'wrap_up') && activityFactor > 0.08;
}

export class CraneActivityController {
  constructor() {
    this.phase = CRANE_SETTLE_SECONDS;
    this.active = false;
  }

  reset() {
    this.phase = CRANE_SETTLE_SECONDS;
    this.active = false;
  }

  update({ shift, activityFactor, weatherRestricted = false }, deltaSeconds = 0) {
    const delta = Math.max(0, deltaSeconds);
    const canWork = shift === 'day' && activityFactor > 0.08 && !weatherRestricted;
    let finishing = false;

    if (canWork) {
      if (!this.active) {
        this.phase = 0;
        this.active = true;
      }
      this.phase = (this.phase + delta) % CRANE_CYCLE_SECONDS;
    } else if (this.active && this.phase >= CRANE_CARRY_START_SECONDS && this.phase < CRANE_SETTLE_SECONDS) {
      this.phase = Math.min(CRANE_SETTLE_SECONDS, this.phase + delta);
      finishing = this.phase < CRANE_SETTLE_SECONDS;
      if (!finishing) this.active = false;
    } else {
      this.phase = CRANE_SETTLE_SECONDS;
      this.active = false;
    }

    return {
      phase: this.active ? this.phase : CRANE_SETTLE_SECONDS,
      motion: this.active ? (canWork ? activityFactor : 1) : 0,
      active: this.active,
      finishing,
      carryingLoad: this.active &&
        this.phase >= CRANE_CARRY_START_SECONDS &&
        this.phase < CRANE_CARRY_END_SECONDS
    };
  }
}

export class SiteActivityController {
  constructor() {
    this.activityFactor = 1;
    this.state = 'active';
    this.label = 'Active construction';
  }

  update(snapshot, deltaSeconds = 0.016) {
    const hour = snapshot.hour ?? 12;
    const shift = getSiteShift(hour);
    const rainFactor = snapshot.smoothed.rainFactor ?? 0;
    const stormFactor = snapshot.smoothed.stormFactor ?? 0;
    const securityPatrol = shift.name === 'night' && stormFactor <= 0.4 && rainFactor < 0.45;

    let targetFactor = shift.activity;
    if (shift.name === 'night') {
      this.state = 'night_watch';
      this.label = securityPatrol
        ? 'Quiet site · security patrol'
        : 'Quiet site · crew sheltered';
    } else if (shift.name === 'off_hours') {
      this.state = 'off_hours';
      this.label = 'Site closed · crew off shift';
    } else if (stormFactor > 0.4 || rainFactor > 0.45) {
      targetFactor = 0.05;
      this.state = 'sheltered';
      this.label = 'Outdoor work paused (weather)';
    } else if (rainFactor > 0.1) {
      targetFactor *= 0.55;
      this.state = shift.name === 'wrap_up' ? 'wrap_up' : 'cautious';
      this.label = shift.name === 'wrap_up'
        ? 'Wrapping up · light rain'
        : 'Light rain adjustments';
    } else if (shift.name === 'wrap_up') {
      this.state = 'wrap_up';
      this.label = 'Evening wrap-up · crane returning to idle';
    } else {
      this.state = 'active';
      this.label = 'Normal daytime construction';
    }

    const alpha = Math.min(1, deltaSeconds * (shift.name === 'wrap_up' ? 3 : 1.5));
    this.activityFactor += (targetFactor - this.activityFactor) * alpha;
    return {
      factor: this.activityFactor,
      state: this.state,
      label: this.label,
      shift: shift.name,
      wrapProgress: shift.wrapProgress,
      securityPatrol,
      weatherRestricted: stormFactor > 0.4 || rainFactor > 0.45
    };
  }
}
