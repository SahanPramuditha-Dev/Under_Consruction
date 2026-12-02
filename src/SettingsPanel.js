const STORAGE_KEY = 'construction-site-settings-v1';
const MODES = new Set(['LIVE', 'TIME_LAPSE', 'SANDBOX']);
const CAMERAS = new Set(['overview', 'aerial', 'ground', 'detail', 'free', 'tour-roof', 'tour-scaffolding']);
const VIEWS = new Set(['construction', 'blueprint', 'structure']);
const QUALITIES = new Set(['auto', 'low', 'medium', 'high']);
const SPEEDS = new Set(['0.5', '1', '3', '8']);
const WEATHERS = new Set(['clear', 'cloudy', 'overcast', 'rain', 'storm', 'fog']);

export const DEFAULT_SETTINGS = Object.freeze({
  mode: 'LIVE',
  hour: 16.5,
  speed: 1,
  weather: 'clear',
  camera: 'overview',
  view: 'construction',
  quality: 'auto',
  dynamicShadows: true,
  environmentalEffects: true,
  ambientCamera: true,
  reducedMotion: null
});

function isBooleanOrNull(value) {
  return value === null || typeof value === 'boolean';
}

function normalizeSettings(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...DEFAULT_SETTINGS };
  return {
    mode: MODES.has(value.mode) ? value.mode : DEFAULT_SETTINGS.mode,
    hour: Number.isFinite(value.hour) && value.hour >= 0 && value.hour <= 23.9
      ? value.hour
      : DEFAULT_SETTINGS.hour,
    speed: SPEEDS.has(String(value.speed)) ? Number(value.speed) : DEFAULT_SETTINGS.speed,
    weather: WEATHERS.has(value.weather) ? value.weather : DEFAULT_SETTINGS.weather,
    camera: CAMERAS.has(value.camera) ? value.camera : DEFAULT_SETTINGS.camera,
    view: VIEWS.has(value.view) ? value.view : DEFAULT_SETTINGS.view,
    quality: QUALITIES.has(value.quality) ? value.quality : DEFAULT_SETTINGS.quality,
    dynamicShadows: typeof value.dynamicShadows === 'boolean'
      ? value.dynamicShadows
      : DEFAULT_SETTINGS.dynamicShadows,
    environmentalEffects: typeof value.environmentalEffects === 'boolean'
      ? value.environmentalEffects
      : DEFAULT_SETTINGS.environmentalEffects,
    ambientCamera: typeof value.ambientCamera === 'boolean'
      ? value.ambientCamera
      : DEFAULT_SETTINGS.ambientCamera,
    reducedMotion: isBooleanOrNull(value.reducedMotion)
      ? value.reducedMotion
      : DEFAULT_SETTINGS.reducedMotion
  };
}

function readStoredSettings() {
  try {
    const stored = globalThis.localStorage?.getItem(STORAGE_KEY);
    return stored ? normalizeSettings(JSON.parse(stored)) : { ...DEFAULT_SETTINGS };
  } catch (error) {
    console.warn('Saved scene preferences could not be read.', error);
    return { ...DEFAULT_SETTINGS };
  }
}

export class SettingsPanel {
  constructor(details) {
    this.details = details;
    this.panel = details.querySelector('.control-panel');
    this.tabs = [...this.panel.querySelectorAll('[role="tab"]')];
    this.tabPanels = [...this.panel.querySelectorAll('[data-settings-panel]')];
    this.settings = readStoredSettings();
    this.activeTab = 'environment';
    this.callbacks = {};
    this.syncControls();
  }

  bind(callbacks = {}) {
    this.callbacks = callbacks;
    for (const tab of this.tabs) {
      tab.addEventListener('click', () => this.activateTab(tab.dataset.settingsTab));
      tab.addEventListener('keydown', event => this.handleTabKeydown(event, tab));
    }

    this.panel.addEventListener('change', event => {
      const control = event.target.closest('[data-setting]');
      if (!control || (control.type === 'radio' && !control.checked)) return;
      const value = control.type === 'checkbox'
        ? control.checked
        : control.type === 'range'
          ? Number(control.value)
          : control.value;
      this.set(control.dataset.setting, value);
      this.callbacks.onSettingChange?.(control.dataset.setting, value);
    });

    this.panel.addEventListener('click', event => {
      const choice = event.target.closest('[data-setting-choice]');
      if (choice) {
        const setting = choice.dataset.settingChoice;
        const value = choice.dataset.value;
        this.set(setting, value);
        this.syncChoiceButtons(setting, value);
        this.callbacks.onSettingChange?.(setting, value);
        return;
      }

      const action = event.target.closest('[data-settings-action]');
      if (action) this.callbacks[action.dataset.settingsAction]?.();
    });

    this.panel.querySelector('#settings-close')?.addEventListener('click', () => {
      this.details.open = false;
      this.details.querySelector(':scope > summary')?.focus();
    });

    this.details.addEventListener('toggle', () => {
      if (this.details.open) this.tabs.find(tab => tab.dataset.settingsTab === this.activeTab)?.focus();
    });
  }

  activateTab(name) {
    if (!this.tabPanels.some(panel => panel.dataset.settingsPanel === name)) return;
    this.activeTab = name;
    for (const tab of this.tabs) {
      const selected = tab.dataset.settingsTab === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of this.tabPanels) {
      panel.hidden = panel.dataset.settingsPanel !== name;
    }
  }

  handleTabKeydown(event, currentTab) {
    const index = this.tabs.indexOf(currentTab);
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % this.tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + this.tabs.length) % this.tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = this.tabs.length - 1;
    else return;

    event.preventDefault();
    this.activateTab(this.tabs[nextIndex].dataset.settingsTab);
    this.tabs[nextIndex].focus();
  }

  set(name, value) {
    if (!(name in DEFAULT_SETTINGS)) return;
    this.settings[name] = value;
    this.persist();
  }

  replaceSettings(value) {
    this.settings = normalizeSettings(value);
    this.syncControls();
    this.persist();
  }

  syncControls() {
    for (const control of this.panel.querySelectorAll('[data-setting]')) {
      const value = this.settings[control.dataset.setting];
      if (control.type === 'checkbox') control.checked = Boolean(value);
      else if (control.type === 'radio') control.checked = control.value === value;
      else control.value = String(value);
    }
    for (const name of ['camera', 'view', 'quality']) {
      this.syncChoiceButtons(name, this.settings[name]);
    }
  }

  syncChoiceButtons(setting, value) {
    for (const button of this.panel.querySelectorAll(`[data-setting-choice="${setting}"]`)) {
      button.setAttribute('aria-pressed', String(button.dataset.value === String(value)));
    }
  }

  persist() {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch (error) {
      console.warn('Scene preferences could not be saved.', error);
    }
  }
}
