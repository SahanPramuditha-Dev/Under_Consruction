const FRESHNESS_LABELS = {
  live: 'Live',
  cached: 'Cached',
  stale: 'Stale cache',
  simulated: 'Manual / simulated',
  unavailable: 'Unavailable'
};

const COMPASS_POINTS = [
  'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
];

function available(value) {
  return value !== null && value !== undefined && Number.isFinite(value);
}

function formatWind(weather) {
  if (!available(weather?.windSpeed)) return 'Unavailable';
  if (!available(weather?.windDirection)) return `${Math.round(weather.windSpeed)} km/h · direction unavailable`;
  const point = COMPASS_POINTS[Math.round(((weather.windDirection % 360) + 360) % 360 / 22.5) % 16];
  return `${Math.round(weather.windSpeed)} km/h · ${point}`;
}

function formatVisibility(meters) {
  if (!available(meters)) return 'Unavailable';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function setText(element, value) {
  if (element) element.textContent = value;
}

export class EnvironmentStatus {
  constructor(elements = {}) {
    this.el = elements;
  }

  render(snapshot, activity) {
    if (!snapshot) return;
    const weather = snapshot.weather;
    const manual = snapshot.mode === 'SANDBOX';
    const freshness = FRESHNESS_LABELS[snapshot.freshness] ?? 'Unavailable';

    setText(this.el.location, snapshot.locationName ?? 'Unavailable');
    setText(
      this.el.time,
      `${snapshot.formattedTime ?? 'Unavailable'} · ${snapshot.mode === 'LIVE' ? 'local' : 'simulated'}`
    );
    setText(
      this.el.mode,
      manual
        ? 'Sandbox · manual time and weather'
        : snapshot.mode === 'TIME_LAPSE'
          ? `Time-lapse · simulated time · ${freshness.toLowerCase()} weather`
          : `Live time · ${freshness.toLowerCase()} weather`
    );
    setText(this.el.temperature, available(weather?.temperature) ? `${Math.round(weather.temperature)}°C` : 'Unavailable');
    setText(this.el.condition, weather?.conditionLabel || 'Unavailable');
    setText(this.el.wind, formatWind(weather));
    setText(this.el.humidity, available(weather?.humidity) ? `${Math.round(weather.humidity)}%` : 'Unavailable');
    setText(this.el.sunrise, snapshot.sunriseFormatted ?? 'Unavailable');
    setText(this.el.sunset, snapshot.sunsetFormatted ?? 'Unavailable');
    setText(this.el.cloudCover, available(weather?.cloudCover) ? `${Math.round(weather.cloudCover)}%` : 'Unavailable');
    setText(this.el.visibility, formatVisibility(weather?.visibility));
    setText(this.el.activity, activity?.label ?? 'Initializing');
    setText(
      this.el.updated,
      manual
        ? 'Not applicable · manual weather'
        : snapshot.weatherUpdatedFormatted ?? 'Unavailable'
    );

    if (this.el.freshness) {
      this.el.freshness.textContent = freshness;
      this.el.freshness.dataset.freshness = snapshot.freshness ?? 'unavailable';
    }
  }
}
