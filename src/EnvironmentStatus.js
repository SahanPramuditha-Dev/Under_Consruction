const FRESHNESS_LABELS = {
  live: 'Live',
  cached: 'Cached',
  stale: 'Stale cache',
  simulated: 'Simulated',
  unavailable: 'Unavailable'
};

export class EnvironmentStatus {
  constructor(elements = {}) {
    this.el = elements;
  }

  render(snapshot, activity) {
    if (!snapshot) return;
    const w = snapshot.weather;

    if (this.el.location) {
      this.el.location.textContent = snapshot.locationName;
    }
    if (this.el.time) {
      this.el.time.textContent = `${snapshot.formattedTime} (${snapshot.phase})`;
    }
    if (this.el.mode) {
      this.el.mode.textContent = snapshot.mode;
    }
    if (this.el.temperature) {
      this.el.temperature.textContent =
        w && w.temperature !== null && w.temperature !== undefined
          ? `${Math.round(w.temperature)}°C`
          : 'Unavailable';
    }
    if (this.el.condition) {
      this.el.condition.textContent = w?.conditionLabel ?? 'Unavailable';
    }
    if (this.el.wind) {
      this.el.wind.textContent =
        w && w.windSpeed !== null && w.windSpeed !== undefined
          ? `${Math.round(w.windSpeed)} km/h`
          : 'Unavailable';
    }
    if (this.el.humidity) {
      this.el.humidity.textContent =
        w && w.humidity !== null && w.humidity !== undefined
          ? `${Math.round(w.humidity)}%`
          : 'Unavailable';
    }
    if (this.el.sunTimes) {
      const sr = snapshot.sunriseFormatted ?? '—';
      const ss = snapshot.sunsetFormatted ?? '—';
      this.el.sunTimes.textContent = `${sr} / ${ss}`;
    }
    if (this.el.activity) {
      this.el.activity.textContent = activity?.label ?? 'Initializing';
    }
    if (this.el.updated) {
      this.el.updated.textContent = snapshot.weatherUpdatedFormatted ?? '—';
    }
    if (this.el.freshness) {
      this.el.freshness.textContent = FRESHNESS_LABELS[snapshot.freshness] ?? 'Unavailable';
      this.el.freshness.dataset.freshness = snapshot.freshness;
    }
  }
}
