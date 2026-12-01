export const ARCHITECTURE_HOTSPOTS = Object.freeze([
  {
    id: 'foundation',
    label: 'Foundation',
    platform: 'Infrastructure and system architecture',
    description: 'The foundation supports every layer above it, like the infrastructure and system architecture behind a dependable platform.',
    position: Object.freeze({ x: 0, y: 0.42, z: 3.7 })
  },
  {
    id: 'walls',
    label: 'Structural walls',
    platform: 'Core platform functionality',
    description: 'The frame gives the structure its shape. It represents the core features that make the digital platform useful.',
    position: Object.freeze({ x: 0, y: 1.9, z: 3.58 })
  },
  {
    id: 'roof',
    label: 'Roof frame',
    platform: 'Security and reliability',
    description: 'The roof protects the building; security and reliability protect the platform and the experience built on it.',
    position: Object.freeze({ x: -3.15, y: 7.25, z: 0 })
  },
  {
    id: 'scaffolding',
    label: 'Scaffolding',
    platform: 'Testing and quality assurance',
    description: 'Scaffolding makes careful work possible while the building is unfinished, much like testing and review support safe releases.',
    position: Object.freeze({ x: 6.45, y: 3.7, z: 1.8 })
  }
]);

const HOTSPOT_START_TIMES = Object.freeze({
  walls: 0.8,
  roof: 6.2,
  scaffolding: 2
});

export function isArchitectureHotspotAvailable(id, phase, constructionTime) {
  if (id === 'foundation') return phase === 'foundation' || phase === 'development';
  const startTime = HOTSPOT_START_TIMES[id];
  return Number.isFinite(startTime) && constructionTime >= startTime;
}

export class ArchitectureGuide {
  constructor({ root, markers, detail, toggle, exit, close, settingsSummary, hero }) {
    this.root = root;
    this.markers = markers;
    this.detail = detail;
    this.toggle = toggle;
    this.exit = exit;
    this.closeButton = close;
    this.settingsSummary = settingsSummary;
    this.hero = hero;
    this.enabled = false;
    this.selectedId = null;
    this.buttons = new Map();
    this.title = detail.querySelector('#architecture-detail-title');
    this.platform = detail.querySelector('#architecture-detail-platform');
    this.description = detail.querySelector('#architecture-detail-description');
    this.createMarkers();
  }

  createMarkers() {
    for (const hotspot of ARCHITECTURE_HOTSPOTS) {
      const button = document.createElement('button');
      button.className = 'architecture-hotspot';
      button.type = 'button';
      button.dataset.hotspot = hotspot.id;
      button.setAttribute('aria-label', `${hotspot.label}: ${hotspot.platform}`);
      button.setAttribute('aria-pressed', 'false');

      const dot = document.createElement('span');
      dot.className = 'architecture-hotspot-dot';
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = hotspot.label;
      button.append(dot, label);
      button.addEventListener('click', () => this.select(hotspot));
      this.markers.append(button);
      this.buttons.set(hotspot.id, button);
    }
  }

  bind() {
    this.exit.addEventListener('click', () => {
      this.setEnabled(false);
      this.settingsSummary.focus();
    });
    this.closeButton.addEventListener('click', () => this.closeDetail(true));
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !this.enabled || this.settingsSummary.parentElement.open) return;
      event.preventDefault();
      if (!this.detail.hidden) this.closeDetail(true);
      else {
        this.setEnabled(false);
        this.settingsSummary.focus();
      }
    });
  }

  setAvailable(available) {
    this.toggle.disabled = !available;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    this.root.hidden = !this.enabled;
    this.toggle.setAttribute('aria-pressed', String(this.enabled));
    this.toggle.textContent = this.enabled ? 'Exit architecture guide' : 'Explore architecture';
    this.toggle.setAttribute(
      'aria-label',
      this.enabled ? 'Exit architecture guide' : 'Explore building architecture'
    );
    if (!this.enabled) this.closeDetail(false);
  }

  update(projectedHotspots) {
    if (!this.enabled) return;
    const heroRect = this.hero.getBoundingClientRect();
    for (const hotspot of ARCHITECTURE_HOTSPOTS) {
      const button = this.buttons.get(hotspot.id);
      const point = projectedHotspots[hotspot.id];
      const overHero = point &&
        point.x >= heroRect.left && point.x <= heroRect.right &&
        point.y >= heroRect.top && point.y <= heroRect.bottom;
      const visible = Boolean(point?.visible) && !overHero;
      if (button.hidden === visible) button.hidden = !visible;
      if (!visible) continue;

      const left = `${Math.round(point.x)}px`;
      const top = `${Math.round(point.y)}px`;
      if (button.style.left !== left) button.style.left = left;
      if (button.style.top !== top) button.style.top = top;
    }
  }

  select(hotspot) {
    this.selectedId = hotspot.id;
    this.title.textContent = hotspot.label;
    this.platform.textContent = hotspot.platform;
    this.description.textContent = hotspot.description;
    this.detail.hidden = false;
    for (const [id, button] of this.buttons) {
      button.setAttribute('aria-pressed', String(id === hotspot.id));
    }
  }

  closeDetail(restoreFocus) {
    this.detail.hidden = true;
    for (const button of this.buttons.values()) {
      button.setAttribute('aria-pressed', 'false');
    }
    if (restoreFocus && this.selectedId) {
      const selectedButton = this.buttons.get(this.selectedId);
      (selectedButton && !selectedButton.hidden ? selectedButton : this.exit).focus();
    }
    this.selectedId = null;
  }
}
