# Sahan Pramuditha — Portfolio in Progress

Static, responsive landing page with an illustrative Three.js construction-site simulation.

## Screenshots

![Desktop landing page](docs/screenshots/desktop.png)

![Scene settings panel](docs/screenshots/controls.png)

## Run locally

For the source page, serve the repository root over HTTP (ES modules are not supported from all `file://` contexts):

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`; the root page redirects to the current source entry point.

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
