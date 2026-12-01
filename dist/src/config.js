export const developmentStatus = {
  currentPhase: 'development',
  lastUpdated: null,
  nextMilestone: 'Core platform development',
  portfolioUrl: 'https://sahanpramuditha.me',
  contactEmail: 'hello@sahanpramuditha.com'
};

export const environmentConfig = {
  defaultMode: 'LIVE',
  modes: ['LIVE', 'TIME_LAPSE', 'SANDBOX'],
  location: {
    name: 'Colombo, Sri Lanka',
    latitude: 6.9271,
    longitude: 79.8612,
    timezone: 'Asia/Colombo'
  },
  timeLapse: {
    startHour: 16.5,
    dayDurationSeconds: 240,
    timeScale: 1
  },
  weather: {
    endpoint: 'https://api.open-meteo.com/v1/forecast',
    openWeatherEndpoint: 'https://api.openweathermap.org/data/2.5/weather',
    openWeatherApiKey: globalThis.__ENV__?.OPENWEATHER_API_KEY ?? null,
    refreshIntervalMs: 15 * 60 * 1000,
    timeoutMs: 8000,
    maxRetries: 3,
    baseBackoffMs: 1000,
    staleAfterMs: 20 * 60 * 1000,
    cacheKey: 'under_construction_weather_cache_v1'
  },
  astronomy: {
    updateIntervalMs: 15_000
  }
};

export const contactConfig = {
  endpoint: globalThis.__PUBLIC_CONFIG__?.contactEndpoint ?? '/api/contact',
  turnstileSiteKey: globalThis.__PUBLIC_CONFIG__?.turnstileSiteKey ?? ''
};

export const simulationConfig = {
  startHour: environmentConfig.timeLapse.startHour,
  dayDurationSeconds: environmentConfig.timeLapse.dayDurationSeconds,
  timezone: environmentConfig.location.timezone,
  mode: 'simulation',
  timeScale: environmentConfig.timeLapse.timeScale
};

export const constructionPhases = [
  { id: 'planning', label: 'Planning' },
  { id: 'foundation', label: 'Foundation' },
  { id: 'development', label: 'Development' },
  { id: 'refinement', label: 'Refinement' },
  { id: 'launch', label: 'Launch' }
];
