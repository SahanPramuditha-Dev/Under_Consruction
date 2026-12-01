# Sahan Pramuditha — Portfolio in Progress

Static, responsive landing page with an illustrative Three.js construction-site simulation.

## Run locally

Serve this folder over HTTP (ES modules are not supported from all `file://` contexts):

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/under%20contruction.html`.

The Three.js module and web fonts currently load from external CDNs; a static fallback retains the page content if WebGL or the Three.js CDN is unavailable.

## Test and build

Requires Node.js 20 or newer. No npm dependencies are required.

```powershell
npm test
npm run build
```

The build output is the static `dist/` directory, suitable for Cloudflare Pages. Configure Cloudflare Pages to use `npm run build` and `dist` as the output directory.

## Configuration

- `src/config.js` contains the confirmed portfolio/contact URLs, website development phase, and simulation defaults.
- `src/simulation.js` provides the simulation clock and Colombo real-time mode.
- `src/scene.js` contains the Three.js scene and its render/interaction systems.
- `styles.css` contains layout, responsive rules, and the settings panel.
- `tests/simulation.test.js` checks clock progression, rollover, timezone behavior, and validation.

The website's development tracker is separate from simulated construction activity.
