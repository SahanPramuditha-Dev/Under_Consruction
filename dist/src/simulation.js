export class SimulationClock {
  constructor({ startHour, dayDurationSeconds, timezone, mode, timeScale }) {
    this.startHour = startHour;
    this.dayDurationSeconds = dayDurationSeconds;
    this.timezone = timezone;
    this.mode = mode;
    this.timeScale = timeScale;
    this.hour = startHour;
    this.day = 1;
    this.elapsedSeconds = 0;
    this.paused = false;
  }

  update(deltaSeconds, now = new Date()) {
    if (this.mode === 'colombo') {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: this.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(now);
      const hour = Number(parts.find(part => part.type === 'hour')?.value);
      const minute = Number(parts.find(part => part.type === 'minute')?.value);
      this.hour = hour + minute / 60;
      return this.hour;
    }

    if (this.paused || deltaSeconds <= 0) return this.hour;
    const advance = Math.min(deltaSeconds, .25) * 24 / this.dayDurationSeconds * this.timeScale;
    this.elapsedSeconds += Math.min(deltaSeconds, .25) * this.timeScale;
    const previousHour = this.hour;
    this.hour = (this.hour + advance) % 24;
    if (this.hour < previousHour) this.day += 1;
    return this.hour;
  }

  setHour(hour) {
    this.hour = Math.min(23.99, Math.max(0, Number(hour) || 0));
    this.elapsedSeconds = 0;
  }

  reset() {
    this.hour = this.startHour;
    this.day = 1;
    this.elapsedSeconds = 0;
    this.paused = false;
  }

  setMode(mode) {
    if (mode !== 'simulation' && mode !== 'colombo') {
      throw new RangeError(`Unsupported clock mode: ${mode}`);
    }
    this.mode = mode;
  }

  get isNight() {
    return this.hour < 6 || this.hour >= 19;
  }

  get formattedTime() {
    const hours = Math.floor(this.hour);
    const minutes = Math.floor((this.hour - hours) * 60);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  get phase() {
    if (this.hour < 5) return 'Deep night';
    if (this.hour < 6) return 'Dawn';
    if (this.hour < 8) return 'Sunrise';
    if (this.hour < 16) return 'Daylight';
    if (this.hour < 18) return 'Golden hour';
    if (this.hour < 19) return 'Sunset';
    if (this.hour < 20) return 'Blue hour';
    return 'Night';
  }
}
