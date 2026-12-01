import { constructionPhases, developmentStatus, environmentConfig } from './config.js';
import { EnvironmentController } from './EnvironmentController.js';
import { EnvironmentControls } from './EnvironmentControls.js';
import { EnvironmentStatus } from './EnvironmentStatus.js';

document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('portfolio-link').href = developmentStatus.portfolioUrl;
document.getElementById('email-link').href = `mailto:${developmentStatus.contactEmail}`;
document.querySelector('.contact-link').href =
  `mailto:${developmentStatus.contactEmail}?subject=Website%20launch`;

const phaseList = document.getElementById('development-phases');
const phaseItems = constructionPhases.map(phase => {
  const item = document.createElement('li');
  item.textContent = phase.label;
  return item;
});
phaseList.replaceChildren(...phaseItems);

function renderConstructionProgress(phaseId, progress) {
  const activeIndex = constructionPhases.findIndex(phase => phase.id === phaseId);
  phaseItems.forEach((item, index) => {
    item.classList.toggle('done', index < activeIndex);
    item.classList.toggle('now', index === activeIndex);
    item.removeAttribute('aria-current');
    item.style.removeProperty('--phase-progress');
    if (index === activeIndex) {
      item.setAttribute('aria-current', 'step');
      item.style.setProperty('--phase-progress', `${Math.round(progress * 100)}%`);
    }
  });
}

renderConstructionProgress('planning', 0);

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const envController = new EnvironmentController({ config: environmentConfig });
if (reduceMotion) envController.setPaused(true);

const ui = {
  status: document.getElementById('sim-status'),
  liveBadge: document.getElementById('live-badge'),
  activity: document.getElementById('site-activity'),
  day: document.getElementById('sim-day'),
  time: document.getElementById('sim-time'),
  timeLabel: document.getElementById('sim-time-label'),
  mode: document.getElementById('sim-mode'),
  speed: document.getElementById('sim-speed'),
  weather: document.getElementById('sim-weather'),
  toggle: document.getElementById('sim-toggle'),
  reset: document.getElementById('sim-reset')
};

const envStatus = new EnvironmentStatus({
  location: document.getElementById('env-location'),
  time: document.getElementById('env-time'),
  mode: document.getElementById('env-mode'),
  temperature: document.getElementById('env-temp'),
  condition: document.getElementById('env-condition'),
  wind: document.getElementById('env-wind'),
  humidity: document.getElementById('env-humidity'),
  sunTimes: document.getElementById('env-sun-times'),
  activity: document.getElementById('env-activity'),
  updated: document.getElementById('env-updated'),
  freshness: document.getElementById('env-freshness')
});

let sceneControls;

function updateUi() {
  envControls.syncUi();
  const snap = envController.getSnapshot();
  const activity = sceneControls?.getActivityInfo?.() ?? { label: 'initializing' };
  ui.activity.textContent = `Site activity: ${activity.label}`;
  ui.day.textContent = snap.mode === 'LIVE'
    ? `Colombo · ${snap.formattedDate}`
    : `Simulated day ${String(snap.day).padStart(2, '0')}`;
  if (ui.liveBadge) {
    ui.liveBadge.textContent = snap.mode === 'LIVE'
      ? `LIVE · Colombo · ${snap.formattedTime}`
      : `${snap.mode} · ${snap.formattedTime}`;
  }
  envStatus.render(snap, activity);
}

const envControls = new EnvironmentControls(envController, ui, {
  reduceMotion,
  onRenderStatic: () => {
    if (reduceMotion) sceneControls?.renderNow();
  }
});
envControls.bind();
envController.init();
envController.weatherService.onUpdate(() => {
  updateUi();
  if (reduceMotion) sceneControls?.renderNow();
});

const cameraSelect = document.getElementById('sim-camera');
const viewSelect = document.getElementById('sim-view');
const qualitySelect = document.getElementById('sim-quality');
document.getElementById('sim-fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    console.error('Fullscreen mode could not be changed.', error);
  }
});
document.addEventListener('fullscreenchange', () => {
  document.getElementById('sim-fullscreen').textContent = document.fullscreenElement
    ? 'Exit fullscreen'
    : 'Enter fullscreen';
});

(async () => {
  const [THREE, suncalc] = await Promise.all([
    import('three'),
    import('suncalc').catch(() => null)
  ]);
  if (suncalc) {
    envController.astronomy.setSunCalc(suncalc.default ?? suncalc);
  }
  const { initializeScene } = await import('./scene.js');
  sceneControls = initializeScene(THREE, reduceMotion, {
    envController,
    onTick: updateUi,
    onConstructionProgress: renderConstructionProgress
  });
  cameraSelect.addEventListener('change', () => sceneControls.setCameraMode(cameraSelect.value));
  viewSelect.addEventListener('change', () => sceneControls.setViewMode(viewSelect.value));
  qualitySelect.addEventListener('change', () => sceneControls.setQuality(qualitySelect.value));
  updateUi();
})().catch(error => {
  console.error('3D scene failed to initialize.', error);
  ui.activity.textContent = 'Site activity: static fallback view';
});
