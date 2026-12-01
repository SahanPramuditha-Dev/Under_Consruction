import { getDayPhaseFromHour } from './RealTimeClock.js';

export class SimulationClock {
  constructor(config = {}) {
    this.startHour = config.startHour ?? 16.5;
    this.dayDurationSeconds = config.dayDurationSeconds ?? 240;
    this.timezone = config.timezone ?? 'Asia/Colombo';
    this.timeScale = config.timeScale ?? 1;
    this.paused = false;
    this.hour = this.startHour;
    this.day = 1;
    this.mode = config.mode ?? 'simulation';
  }

  update(deltaSeconds) {
    if (this.paused || deltaSeconds <= 0) return;
    const hoursPerSecond = 24 / this.dayDurationSeconds;
    const nextHour = this.hour + deltaSeconds * hoursPerSecond * this.timeScale;
    if (nextHour >= 24) {
      this.day += Math.floor(nextHour / 24);
      this.hour = nextHour % 24;
    } else {
      this.hour = nextHour;
    }
  }

  setHour(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return;
    this.hour = ((num % 24) + 24) % 24;
  }

  setMode(mode) {
    if (mode !== 'simulation' && mode !== 'colombo' && mode !== 'TIME_LAPSE' && mode !== 'SANDBOX') {
      throw new Error(`Unsupported clock mode: ${mode}`);
    }
    this.mode = mode;
  }

  reset() {
    this.hour = this.startHour;
    this.day = 1;
    this.paused = false;
    this.timeScale = 1;
  }

  get formattedTime() {
    const totalMinutes = Math.floor(((this.hour % 24) + 24) % 24 * 60);
    const h = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  get phase() {
    return getDayPhaseFromHour(this.hour);
  }
}
