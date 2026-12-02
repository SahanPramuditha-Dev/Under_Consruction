# Sahan Pramuditha — Portfolio in Progress

Static, responsive landing page with an illustrative Three.js construction-site simulation.

## Construction scene gallery

Ten captures show the site across live weather, sandbox conditions, camera angles, and drawing modes.

<table>
  <tr>
    <td><strong>Live weather</strong><br><img src="docs/screenshots/scene-01-live-overview.png" alt="Construction site during live rainy weather" width="480"></td>
    <td><strong>Clear midday overview</strong><br><img src="docs/screenshots/scene-02-clear-day-overview.png" alt="Construction site in clear midday light" width="480"></td>
  </tr>
  <tr>
    <td><strong>Aerial site view</strong><br><img src="docs/screenshots/scene-03-aerial-day.png" alt="Aerial view of the house, crane, and site perimeter" width="480"></td>
    <td><strong>Ground-level view</strong><br><img src="docs/screenshots/scene-04-ground-level.png" alt="Ground-level view of the house and construction equipment" width="480"></td>
  </tr>
  <tr>
    <td><strong>Structural inspection</strong><br><img src="docs/screenshots/scene-05-structural-inspection.png" alt="Close view of the house frame and scaffolding" width="480"></td>
    <td><strong>Dawn</strong><br><img src="docs/screenshots/scene-06-dawn.png" alt="Construction site at dawn" width="480"></td>
  </tr>
  <tr>
    <td><strong>Golden hour</strong><br><img src="docs/screenshots/scene-07-golden-hour.png" alt="Construction site under warm evening light" width="480"></td>
    <td><strong>Night shift</strong><br><img src="docs/screenshots/scene-08-night-shift.png" alt="Construction site after dark with work lighting" width="480"></td>
  </tr>
  <tr>
    <td><strong>Severe weather pause</strong><br><img src="docs/screenshots/scene-09-severe-weather-shelter.png" alt="Rainy construction site with work paused" width="480"></td>
    <td><strong>Blueprint view</strong><br><img src="docs/screenshots/scene-10-blueprint.png" alt="Blueprint-style structural view of the house frame" width="480"></td>
  </tr>
</table>

## Run locally

For the source page, serve the repository root over HTTP (ES modules are not supported from all `file://` contexts):

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`; the root page serves the source directly.

To preview the production output:

```powershell
npm run build
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`.

The Three.js module and web fonts currently load from external CDNs; a static fallback retains the page content if WebGL or the Three.js CDN is unavailable.

## Test and build

Requires Node.js 20 or newer. No npm dependencies are required.

```powershell
npm test
npm run build
```

## Explore the scene

Use **Explore site** to open the architecture guide. The **Camera** menu offers **Overview**, **Ground level**, and **Structure** views, plus zoom and reset controls. On desktop, drag the model to orbit and scroll over it to zoom. On narrow portrait screens, the page shows a daylight preview until you select **Load interactive scene**. On touchscreens, select **Orbit model** to enable drag and pinch, then select **Stop orbiting** to return to page scrolling. **Settings → Scene → Free orbit** keeps the manual view without ambient drift.

## Deploy to Cloudflare Pages

Connect this GitHub repository to a new Cloudflare Pages project and use:

- **Production branch:** `main`
- **Root directory:** `/` (repository root)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION` = `20`

The build produces a static site in `dist/`. Cloudflare Pages will deploy pushes to `main` automatically and can create preview deployments for pull requests.

## Construction scene progression

The construction animation now plays its early stages on page load:

- **Planning (first 6 seconds):** A worker reviews plans and surveys the empty plot.
- **Foundation (next 8 seconds):** Survey lines give way to formwork and reinforcement; the concrete slab grows into place.
- **Development:** The existing timber frame, scaffolding, and roof assemble in sequence.

With reduced motion enabled, the scene skips the staged build and shows the completed development-stage structure. The website milestone timeline is independent: its current phase is configured in `src/config.js` and is not changed by the construction animation or simulation resets.

## Configuration

- `src/config.js` contains the confirmed portfolio/contact URLs, website development phase, and simulation defaults.
- `src/EnvironmentController.js` coordinates live, time-lapse, and sandbox state; `src/SimulationClock.js` owns the simulated clock and `src/RealTimeClock.js` owns Colombo local time.
- `src/scene.js` contains the Three.js scene and its render/interaction systems.
- `styles.css` contains layout, responsive rules, and the settings panel.
- `tests/construction.test.js` checks the Planning → Foundation → Development sequence.
- `tests/simulation.test.js` checks the runtime simulation clock; timezone behavior is covered in `tests/environment.test.js`.

See [docs/CONTACT_SETUP.md](docs/CONTACT_SETUP.md) and [docs/CONTACT_TESTING.md](docs/CONTACT_TESTING.md) for Cloudflare Email Sending, Turnstile, local testing, and deployment instructions. The current requirements and audit are in [docs/MASTER_SPECIFICATION.md](docs/MASTER_SPECIFICATION.md), [docs/CURRENT_SYSTEM_AUDIT.md](docs/CURRENT_SYSTEM_AUDIT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/BEHAVIOR_SPECIFICATION.md](docs/BEHAVIOR_SPECIFICATION.md), [docs/TEST_MATRIX.md](docs/TEST_MATRIX.md), and [docs/VERIFICATION_REPORT.md](docs/VERIFICATION_REPORT.md).

The current authoritative requirements are in [docs/MASTER_SPECIFICATION.md](docs/MASTER_SPECIFICATION.md). Phase 00 evidence, current gaps, architecture, redevelopment dependencies, and verification limits are in [docs/CURRENT_SYSTEM_AUDIT.md](docs/CURRENT_SYSTEM_AUDIT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/REDEVELOPMENT_PLAN.md](docs/REDEVELOPMENT_PLAN.md), and [docs/VERIFICATION_REPORT.md](docs/VERIFICATION_REPORT.md). Older audit and phase reports are explicitly marked historical.
