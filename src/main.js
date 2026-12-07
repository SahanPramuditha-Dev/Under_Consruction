import { constructionPhases, contactConfig, developmentStatus, environmentConfig } from './config.js';
import { EnvironmentController } from './EnvironmentController.js';
import { EnvironmentControls } from './EnvironmentControls.js';
import { EnvironmentStatus } from './EnvironmentStatus.js';
import { ContactForm } from './ContactForm.js';
import { DEFAULT_SETTINGS, SettingsPanel } from './SettingsPanel.js';
import { ArchitectureGuide } from './ArchitectureGuide.js';
import {
  getVisitorLocation,
  getVisitorLocationName,
  visitorLocationErrorMessage
} from './VisitorLocation.js';

document.getElementById('yr').textContent = new Date().getFullYear();

const portfolioUrl = developmentStatus.portfolioUrl;
const contactUrl = `mailto:${developmentStatus.contactEmail}`;
document.getElementById('hero-portfolio-link').href = portfolioUrl;
document.getElementById('hero-contact-link').href = contactUrl;
const contactForm = new ContactForm({
  config: contactConfig,
  email: developmentStatus.contactEmail,
  trigger: document.getElementById('hero-contact-link'),
  dialog: document.getElementById('contact-dialog'),
  form: document.getElementById('contact-form')
});
contactForm.bind();

const phaseList = document.getElementById('development-phases');
const phaseItems = constructionPhases.map((phase, index) => {
  const item = document.createElement('li');
  const label = document.createElement('span');
  label.className = 'phase-label';
  label.textContent = phase.label;
  item.append(label);
  return item;
});
phaseList.replaceChildren(...phaseItems);

function renderDevelopmentMilestone() {
  const activeIndex = constructionPhases.findIndex(
    phase => phase.id === developmentStatus.currentPhase
  );

  const phaseCount = document.getElementById('phase-count');
  phaseCount.textContent = activeIndex >= 0
    ? `${activeIndex} of ${phaseItems.length} complete`
    : '';

  phaseItems.forEach((item, index) => {
    const state = index < activeIndex
      ? 'Completed'
      : index === activeIndex
        ? 'Current milestone'
        : 'Upcoming';
    item.classList.toggle('done', index < activeIndex);
    item.classList.toggle('now', index === activeIndex);
    item.setAttribute('aria-label', `${constructionPhases[index].label}: ${state}`);
    item.removeAttribute('aria-current');
    if (index === activeIndex) item.setAttribute('aria-current', 'step');
  });
}

renderDevelopmentMilestone();

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const settingsPanel = new SettingsPanel(document.getElementById('site-controls'));
const sceneToolbar = document.getElementById('scene-camera-controls');
const exploreButton = document.getElementById('scene-explore');
const buildStatus = document.getElementById('scene-build-status');
const buildStatusLabel = document.getElementById('scene-build-status-label');
const buildStatusDetail = document.getElementById('scene-build-status-detail');
const buildReplayButton = document.getElementById('scene-build-replay');

function setBuildReplayStatus(label, detail, state = 'info') {
  buildStatus.hidden = false;
  buildStatus.dataset.state = state;
  buildStatusLabel.textContent = label;
  buildStatusDetail.textContent = detail;
}
const touchOrbitButton = document.getElementById('scene-touch-orbit');
const orbitHint = document.getElementById('scene-camera-hint');
const staticTourButton = document.getElementById('read-scene-tour');
const architectureSettingsButton = document.getElementById('architecture-toggle');
const architectureGuide = new ArchitectureGuide({
  root: document.getElementById('architecture-layer'),
  marker: document.getElementById('architecture-marker'),
  detail: document.getElementById('architecture-detail'),
  toggle: architectureSettingsButton,
  exit: document.getElementById('architecture-exit'),
  overview: document.querySelector('.hero'),
  toolbar: sceneToolbar,
  previewEntry: staticTourButton,
  onStop: (id, staticTour) => {
    if (staticTour) return 0;
    queueMicrotask(() => {
      if (architectureGuide.enabled && architectureGuide.activeId === id) {
        applyCameraMode(`tour-${id}`);
      }
    });
  },
  onExit: () => applyCameraMode(settingsPanel.settings.camera)
});
architectureGuide.bind();
const savedSettings = settingsPanel.settings;
let reduceMotion = savedSettings.reducedMotion ?? motionPreference.matches;
document.documentElement.classList.toggle('reduce-motion', reduceMotion);
let pausedBeforeReducedMotion = false;
let hasMotionOverride = typeof savedSettings.reducedMotion === 'boolean';
const reduceMotionInput = document.getElementById('sim-reduced-motion');
reduceMotionInput.checked = reduceMotion;

const envController = new EnvironmentController({ config: environmentConfig });
envController.setMode(savedSettings.mode);
envController.setSandboxHour(savedSettings.hour);
envController.setTimeScale(savedSettings.speed);
envController.setSandboxWeather(savedSettings.weather);
if (reduceMotion && envController.mode === 'TIME_LAPSE') envController.setPaused(true);

const ui = {
  status: document.getElementById('sim-status'),
  activity: document.getElementById('site-activity'),
  currentTime: document.getElementById('settings-site-time'),
  modeDescription: document.getElementById('mode-description'),
  time: document.getElementById('sim-time'),
  timeLabel: document.getElementById('sim-time-label'),
  timeTitle: document.getElementById('sim-time-title'),
  timeControl: document.getElementById('sim-time-control'),
  modeOptions: document.querySelectorAll('input[name="environment-mode"]'),
  speed: document.getElementById('sim-speed'),
  weather: document.getElementById('sim-weather'),
  toggle: document.getElementById('sim-toggle'),
  timeLapseControls: document.getElementById('timelapse-controls'),
  weatherControl: document.getElementById('sandbox-weather-control'),
  resetSimulation: document.getElementById('sim-reset-simulation')
};

const previewHour = 16.5;
const envSummaryLabel = document.getElementById('env-summary-label');
const environmentPopover = document.getElementById('environment-popover');
let activityFade;
const siteActivityStatus = document.getElementById('scene-site-activity');
const envStatus = new EnvironmentStatus({
  location: document.getElementById('env-location'),
  time: document.getElementById('env-time'),
  mode: document.getElementById('env-mode'),
  temperature: document.getElementById('env-temp'),
  condition: document.getElementById('env-condition'),
  wind: document.getElementById('env-wind'),
  humidity: document.getElementById('env-humidity'),
  sunrise: document.getElementById('env-sunrise'),
  sunset: document.getElementById('env-sunset'),
  cloudCover: document.getElementById('env-cloud-cover'),
  visibility: document.getElementById('env-visibility'),

  updated: document.getElementById('env-updated'),
  freshness: document.getElementById('env-freshness')
});

const locationAction = document.getElementById('location-action');
const locationStatus = document.getElementById('location-status');
let usingVisitorLocation = false;
let locationRequestId = 0;

function syncLocationAction(message) {
  locationAction.textContent = usingVisitorLocation
    ? 'Use Colombo site location'
    : 'Use my location';
  locationAction.setAttribute('aria-pressed', String(usingVisitorLocation));
  if (message) locationStatus.textContent = message;
}

function useColomboLocation(message = 'Using the modeled site location in Colombo.') {
  locationRequestId += 1;
  usingVisitorLocation = false;
  locationAction.disabled = false;
  envController.setLocation(environmentConfig.location);
  syncLocationAction(message);
  updateUi();
  if (reduceMotion) sceneControls?.renderNow();
}

locationAction.addEventListener('click', async () => {
  if (usingVisitorLocation) {
    useColomboLocation();
    return;
  }

  const requestId = ++locationRequestId;
  locationAction.disabled = true;
  locationAction.textContent = 'Waiting for permission…';
  locationStatus.textContent = 'Waiting for your browser to confirm location access.';

  let visitorLocation;
  try {
    visitorLocation = await getVisitorLocation(globalThis.navigator?.geolocation);
  } catch (error) {
    if (requestId !== locationRequestId) return;
    locationAction.disabled = false;
    syncLocationAction(visitorLocationErrorMessage(error));
    return;
  }

  if (requestId !== locationRequestId) return;
  try {
    envController.setLocation(visitorLocation);
    usingVisitorLocation = true;
    locationAction.disabled = false;
    syncLocationAction('Using device location. Looking up your city or village…');
    updateUi();
    if (reduceMotion) sceneControls?.renderNow();

    try {
      visitorLocation.name = await getVisitorLocationName(visitorLocation);
      if (requestId !== locationRequestId || !usingVisitorLocation) return;
      envController.setLocation(visitorLocation);
      syncLocationAction(`Using ${visitorLocation.name} for local time, daylight and weather. Coordinates are sent to the weather and geocoding providers; this site does not store them.`);
      updateUi();
      if (reduceMotion) sceneControls?.renderNow();
    } catch (error) {
      if (requestId !== locationRequestId || !usingVisitorLocation) return;
      syncLocationAction('City or village lookup failed; device location is still active. Coordinates may be sent to weather and geocoding providers; this site does not store them.');
      console.warn('Visitor locality could not be resolved.', error);
    }
  } catch (error) {
    locationAction.disabled = false;
    syncLocationAction('Your location could not be applied. Colombo remains active.');
    console.error('Visitor location could not be applied.', error);
  }
});

let sceneControls;
let envControls;

function getSiteActivitySummary(activity) {
  switch (activity?.state) {
    case 'active':
      return { label: 'Crew active · daytime work', state: 'active' };
    case 'cautious':
      return { label: 'Work slowed · light rain', state: 'cautious' };
    case 'sheltered':
      return { label: 'Work paused · weather', state: 'sheltered' };
    case 'wrap_up':
      return { label: 'Evening wrap-up', state: 'wrap_up' };
    case 'night_watch':
      return {
        label: activity.securityPatrol ? 'Site closed · security patrol' : 'Site closed · crew sheltered',
        state: 'night_watch'
      };
    case 'off_hours':
      return { label: 'Site closed · crew off shift', state: 'off_hours' };
    case 'initializing':
      return { label: 'Checking site activity', state: 'initializing' };
    default:
      return { label: 'Site status unavailable', state: 'unavailable' };
  }
}

function updateUi() {
  envControls?.syncUi();
  const snapshot = envController.getSnapshot();
  const activity = sceneControls?.getActivityInfo?.() ?? {
    state: 'initializing',
    label: 'Initializing site status'
  };
  const activitySummary = getSiteActivitySummary(activity);
  if (siteActivityStatus.textContent !== activitySummary.label) {
    siteActivityStatus.textContent = activitySummary.label;
    activityFade?.cancel();
    if (!reduceMotion) activityFade = siteActivityStatus.animate([{ opacity: .65 }, { opacity: 1 }], 150);
  }
  if (siteActivityStatus.dataset.state !== activitySummary.state) {
    siteActivityStatus.dataset.state = activitySummary.state;
  }
  ui.activity.textContent = activity.label;

  environmentPopover.dataset.mode = snapshot.mode.toLowerCase();
  environmentPopover.dataset.freshness = snapshot.freshness ?? 'unavailable';
  if (envSummaryLabel) {
    const condition = snapshot.weather?.conditionLabel;
    const afternoonPreview = snapshot.mode === 'SANDBOX' &&
      Number(ui.time.value) === previewHour && envController.sandboxState.weatherPreset === 'clear';
    envSummaryLabel.textContent = snapshot.mode === 'LIVE'
      ? `${snapshot.locationName?.split(',')[0] || 'Live'} · ${condition || 'Weather unavailable'}`
      : snapshot.mode === 'TIME_LAPSE'
        ? 'Time-lapse · Simulated time'
        : afternoonPreview ? 'Preview · Clear afternoon' : `Sandbox · ${condition || 'Manual weather'}`;
  }
  envStatus.render(snapshot, activity);
}

envControls = new EnvironmentControls(envController, ui, {
  reduceMotion,
  onRenderStatic: () => {
    updateUi();
    if (reduceMotion) sceneControls?.renderNow();
  }
});
envControls.bind();
envController.init();
envController.weatherService.onUpdate(() => {
  updateUi();
  if (reduceMotion) sceneControls?.renderNow();
});

const fullscreenButton = document.getElementById('sim-fullscreen');
const supportsFullscreen = typeof document.documentElement.requestFullscreen === 'function' &&
  typeof document.exitFullscreen === 'function';
fullscreenButton.hidden = !supportsFullscreen;
if (supportsFullscreen) {
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.error('Fullscreen mode could not be changed.', error);
    }
  });
}

function applyReducedMotion(enabled) {
  if (enabled === reduceMotion) return;
  if (enabled) {
    pausedBeforeReducedMotion = envController.paused;
    if (envController.mode === 'TIME_LAPSE') envController.setPaused(true);
  } else if (envController.mode === 'TIME_LAPSE' && !pausedBeforeReducedMotion) {
    envController.setPaused(false);
  }
  reduceMotion = enabled;
  if (enabled) activityFade?.cancel();
  document.documentElement.classList.toggle('reduce-motion', enabled);
  envControls.reduceMotion = enabled;
  sceneControls?.setReducedMotion(enabled);
  updateUi();
  sceneControls?.renderNow();
}

const popovers = [...document.querySelectorAll('.environment-popover, .site-controls')];
const scenePauseButton = document.getElementById('scene-pause');

function syncScenePauseButton() {
  const paused = sceneControls?.isPaused?.() ?? false;
  const label = paused ? 'Resume scene' : 'Pause scene';
  scenePauseButton.setAttribute('aria-label', label);
  scenePauseButton.title = label;
  scenePauseButton.setAttribute('aria-pressed', String(paused));
  scenePauseButton.innerHTML = paused
    ? '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8 5 11 7-11 7V5Z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 6v12M15 6v12"/></svg>';
}

scenePauseButton.addEventListener('click', () => {
  if (!sceneControls) return;
  sceneControls.setPaused(!sceneControls.isPaused());
  syncScenePauseButton();
});

function applyCameraMode(mode) {
  const canOrbit = mode === 'overview' || mode === 'free';
  sceneControls?.setCameraMode(mode);
  if (!canOrbit) setTouchOrbit(false);
  touchOrbitButton.disabled = !canOrbit;
  orbitHint.hidden = !canOrbit;
  for (const button of sceneToolbar.querySelectorAll('[data-camera-action^="zoom"]')) {
    button.disabled = !canOrbit;
  }
}

function chooseCamera(mode) {
  settingsPanel.set('camera', mode);
  settingsPanel.syncControls();
  applyCameraMode(mode);
}

function resetCamera() {
  setTouchOrbit(false);
  chooseCamera('overview');
}

function setTouchOrbit(enabled) {
  sceneControls?.setTouchOrbitEnabled(enabled);
  touchOrbitButton.setAttribute('aria-pressed', String(enabled));
  touchOrbitButton.textContent = enabled ? 'Stop orbiting' : 'Orbit model';
}

touchOrbitButton.addEventListener('click', () => {
  setTouchOrbit(touchOrbitButton.getAttribute('aria-pressed') !== 'true');
});

function openArchitecture(trigger, staticTour = false) {
  settingsPanel.details.open = false;
  architectureGuide.setEnabled(true, trigger, staticTour);
  sceneControls?.renderNow();
}

exploreButton.addEventListener('click', () => openArchitecture(exploreButton));
staticTourButton.addEventListener('click', () => openArchitecture(staticTourButton, true));

sceneToolbar.addEventListener('click', event => {
  const action = event.target.closest('[data-camera-action]')?.dataset.cameraAction;
  if (action === 'zoom-in') sceneControls?.zoomCamera(.82);
  else if (action === 'zoom-out') sceneControls?.zoomCamera(1 / .82);
});

document.getElementById('afternoon-preview').addEventListener('click', () => {
  envController.setMode('SANDBOX');
  envController.setSandboxHour(previewHour);
  envController.setSandboxWeather('clear');
  settingsPanel.set('mode', 'SANDBOX');
  settingsPanel.set('hour', previewHour);
  settingsPanel.set('weather', 'clear');
  settingsPanel.syncControls();
  updateUi();
  sceneControls?.renderNow();
});

function resetSimulation() {
  if (envController.mode === 'LIVE') return;
  const mode = envController.mode;
  envController.reset();
  envController.setMode(mode);
  envController.setSandboxHour(environmentConfig.timeLapse.startHour);
  envController.setSandboxWeather('clear');
  envController.setTimeScale(environmentConfig.timeLapse.timeScale);
  envController.setPaused(reduceMotion && mode === 'TIME_LAPSE');
  settingsPanel.set('hour', environmentConfig.timeLapse.startHour);
  settingsPanel.set('weather', 'clear');
  settingsPanel.set('speed', environmentConfig.timeLapse.timeScale);
  settingsPanel.syncControls();
  updateUi();
  sceneControls?.renderNow();
}

function restoreDefaults() {
  useColomboLocation();
  architectureGuide.setEnabled(false);
  envController.reset();
  envController.setMode('LIVE');
  envController.setPaused(false);
  envController.setTimeScale(environmentConfig.timeLapse.timeScale);
  settingsPanel.replaceSettings(DEFAULT_SETTINGS);
  hasMotionOverride = false;
  pausedBeforeReducedMotion = false;
  reduceMotionInput.checked = motionPreference.matches;
  applyReducedMotion(motionPreference.matches);
  sceneControls?.setPaused(false);
  resetCamera();
  sceneControls?.setViewMode('construction');
  sceneControls?.setQuality('auto');
  sceneControls?.setDynamicShadows(true);
  sceneControls?.setEnvironmentalEffects(true);
  sceneControls?.setAmbientCameraMovement(true);
  syncScenePauseButton();
  settingsPanel.activateTab('environment');
  updateUi();
  sceneControls?.renderNow();
}

settingsPanel.bind({
  onSettingChange: (setting, value) => {
    if (setting === 'camera') applyCameraMode(value);
    else if (setting === 'view') sceneControls?.setViewMode(value);
    else if (setting === 'quality') sceneControls?.setQuality(value);
    else if (setting === 'dynamicShadows') sceneControls?.setDynamicShadows(value);
    else if (setting === 'environmentalEffects') sceneControls?.setEnvironmentalEffects(value);
    else if (setting === 'ambientCamera') sceneControls?.setAmbientCameraMovement(value);
    else if (setting === 'reducedMotion') {
      hasMotionOverride = true;
      reduceMotionInput.checked = value;
      applyReducedMotion(value);
    }
  },
  onResetCamera: resetCamera,
  onResetSimulation: resetSimulation,
  onRestoreDefaults: restoreDefaults,
  onToggleArchitecture: () => openArchitecture(settingsPanel.details.querySelector('summary'))
});

for (const details of popovers) {
  details.addEventListener('toggle', () => {
    if (!details.open) return;
    for (const other of popovers) {
      if (other !== details) other.open = false;
    }
    if (details === settingsPanel.details && architectureGuide.enabled) {
      architectureGuide.setEnabled(false);
    }
  });
}

document.addEventListener('pointerdown', event => {
  for (const details of popovers) {
    if (details.open && !details.contains(event.target)) details.open = false;
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  const openPopover = popovers.find(details => details.open);
  if (!openPopover) return;
  event.preventDefault();
  openPopover.open = false;
  openPopover.querySelector(':scope > summary')?.focus();
});

if (supportsFullscreen) {
  document.addEventListener('fullscreenchange', () => {
    const label = document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen';
    fullscreenButton.setAttribute('aria-label', label);
    fullscreenButton.title = label;
  });
}

motionPreference.addEventListener?.('change', event => {
  if (hasMotionOverride) return;
  reduceMotionInput.checked = event.matches;
  applyReducedMotion(event.matches);
});

setInterval(() => {
  if (sceneControls?.isPaused?.()) updateUi();
}, 1000);

async function initializeInteractiveScene() {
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
    onTick: () => {
      updateUi();
      if (!buildStatus || !sceneControls) return;
      const replay = sceneControls.getConstructionReplayState?.();
      const phase = sceneControls.getConstructionPhase?.();
      buildReplayButton.hidden = false;
      buildReplayButton.disabled = !replay || replay.reducedMotion ||
        (!replay.available && !replay.active);
      buildReplayButton.textContent = replay?.active
        ? 'Skip to framing'
        : replay?.started
          ? 'Replay the build'
          : replay?.complete || replay?.available
            ? 'Watch the build'
            : 'Resume the build';
      if (replay?.reducedMotion) {
        setBuildReplayStatus('Reduced motion', 'Turn it off to play the build sequence.');
      } else if (replay?.active && !replay.available) {
        if (replay.scenePaused || replay.timeLapsePaused) {
          setBuildReplayStatus('Replay paused', 'Resume the scene or time-lapse to continue.');
        } else if (replay.weatherRestricted) {
          setBuildReplayStatus('Weather hold', 'Replay paused. It will resume when conditions improve.', 'weather');
        } else {
          setBuildReplayStatus('Outside work hours', 'Replay will resume during daytime work.');
        }
        buildReplayButton.disabled = false;
        buildReplayButton.textContent = 'Skip to framing';
      } else if (replay?.active) {
        setBuildReplayStatus('Build sequence', phase === 'planning'
          ? 'Planning'
          : phase === 'foundation'
            ? 'Foundation'
            : 'Framing');
      } else if (!replay?.available) {
        if (replay?.scenePaused || replay?.timeLapsePaused) {
          setBuildReplayStatus('Scene paused', 'Resume it to watch the build.');
        } else if (replay?.weatherRestricted) {
          setBuildReplayStatus('Weather hold', 'Replay is available when conditions improve.', 'weather');
        } else {
          setBuildReplayStatus('Outside work hours', 'Available during daytime work.');
        }
      } else {
        buildStatus.hidden = true;
      }
    },
    isArchitectureGuideEnabled: () => architectureGuide.enabled,
    onArchitectureTargets: (targets, settledMode) => architectureGuide.update(targets, settledMode)
  });
  architectureGuide.setAvailable(true);
  applyCameraMode(settingsPanel.settings.camera);
  sceneToolbar.hidden = false;
  exploreButton.hidden = false;
  sceneControls.setViewMode(settingsPanel.settings.view);
  sceneControls.setQuality(settingsPanel.settings.quality);
  sceneControls.setDynamicShadows(settingsPanel.settings.dynamicShadows);
  sceneControls.setEnvironmentalEffects(settingsPanel.settings.environmentalEffects);
  sceneControls.setAmbientCameraMovement(settingsPanel.settings.ambientCamera);
  scenePauseButton.disabled = false;
  syncScenePauseButton();
  updateUi();
}

buildReplayButton.addEventListener('click', () => {
  if (!sceneControls) return;
  const state = sceneControls.getConstructionReplayState?.();
  if (state?.active) sceneControls.finishConstructionReplay();
  else if (state?.available) sceneControls.replayConstruction();
  else if (state?.reducedMotion) return;
  else setBuildReplayStatus('Outside work hours', 'Available during daytime work.');
});

const scenePreview = document.getElementById('scene-preview');
const loadSceneButton = document.getElementById('load-scene');
const previewStatus = document.getElementById('scene-preview-status');

async function loadInteractiveScene() {
  loadSceneButton.disabled = true;
  previewStatus.textContent = 'Loading scene…';
  try {
    await initializeInteractiveScene();
    const moveFocus = !scenePreview.hidden;
    if (architectureGuide.enabled && architectureGuide.staticTour) {
      architectureGuide.setEnabled(false);
      openArchitecture(exploreButton);
    }
    scenePreview.hidden = true;
    if (moveFocus && !architectureGuide.enabled) exploreButton.focus({ preventScroll: true });
  } catch (error) {
    console.error('3D scene failed to initialize.', error);
    ui.activity.textContent = 'Site activity: static fallback view';
    showScenePreview();
    previewStatus.textContent = 'Interactive 3D unavailable.';
    loadSceneButton.disabled = false;
  }
}

function showScenePreview() {
  const previewPhoto = document.getElementById('scene-preview-photo');
  if (!previewPhoto.hasAttribute('src')) previewPhoto.src = previewPhoto.dataset.src;
  scenePreview.hidden = false;
}

loadSceneButton.addEventListener('click', loadInteractiveScene);
const narrowPortrait = matchMedia('(max-width: 700px) and (max-aspect-ratio: 6 / 5)').matches;
const lowPowerDevice = Number(navigator.hardwareConcurrency) > 0 && navigator.hardwareConcurrency <= 4;
if (narrowPortrait || lowPowerDevice) showScenePreview();
else loadInteractiveScene();
