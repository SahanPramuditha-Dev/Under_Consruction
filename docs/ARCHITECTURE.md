# Architecture

**Current requirements:** [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md)
**Current inventory and evidence:** [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md)

The phase notes below are retained as a historical record and are not current verification. The current source and target boundaries are:

```mermaid
flowchart TD
  Browser[Browser] --> Page[index.html]
  Page --> CSS[styles.css]
  Page --> Main[src/main.js]
  Main --> Config[src/config.js]
  Main --> UI[Settings, environment telemetry, contact, architecture guide]
  Main --> Env[EnvironmentController]
  Env --> Clocks[RealTimeClock and SimulationClock]
  Env --> Weather[WeatherService and WeatherCache]
  Env --> Astro[AstronomicalSystem]
  Main --> Scene[src/scene.js]
  Scene --> Systems[DayNight, clouds, rain, wind, atmosphere]
  Scene --> Activity[SiteActivityController and NightSceneActivity]
  Scene --> Renderer[One Three.js renderer and frame loop]
  Main --> Contact[ContactForm]
  Contact --> Worker[Cloudflare Worker /api/contact]
  Worker --> Verify[Turnstile verification]
  Worker --> Email[Restricted Cloudflare Email Sending]
  Build[tools/build.mjs] --> Dist[Generated dist/]
```

```mermaid
flowchart LR
  UI[Visitor controls] --> App[main.js composition root]
  Clocks[Live and simulated clocks] --> Snapshot[One environment snapshot]
  Weather[Weather data and freshness] --> Snapshot
  Astro[Astronomical state] --> Snapshot
  Snapshot --> Policy[One site activity policy]
  Snapshot --> Targets[One environmental target resolver]
  Policy --> Runtime[Scene task state machines]
  Targets --> Runtime
  Timeline[ConstructionTimeline elapsed] --> Runtime
  Runtime --> Render[Existing scene and managed render loop]
  Milestones[developmentStatus config] --> MilestoneUI[Website milestone UI only]
  ContactUI[Contact form] --> ContactWorker[Protected contact Worker]
```

The target diagram is incremental: keep the current framework-free page, Three.js scene, and Cloudflare services. Consolidate conflicting writers and state policy behind the current composition root; do not mechanically split the large scene module or add a new state framework.

## Current frame contract

The intended order is pending actions → active clock → weather → astronomy/snapshot → site eligibility → task transitions → environment targets → bounded animation → camera → one render → UI projection. Current code already uses one main `requestAnimationFrame` loop and pauses it while hidden, but duplicate property and policy ownership remain open; see [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

## Historical architecture notes (non-authoritative)

## Phase 01 baseline

The project is a static, framework-free landing page. It keeps the original two-storey timber-frame construction scene and overlays the semantic page content on a full-screen canvas.

| File | Responsibility |
| --- | --- |
| `index.html` | Canonical page metadata, import map, semantic content, and static fallback-capable entry point. |
| `styles.css` | Layout, responsive rules, motion preferences, canvas scrim, and static scene fallback. |
| `src/main.js` | Sets the copyright year, loads Three.js and the scene module, and handles initialization failures. |
| `src/scene.js` | Owns renderer and scene setup, procedural materials, building/site geometry, worker and crane animation, resize handling, and the render loop. |

## Runtime flow

1. The browser renders the HTML and CSS content independently of WebGL.
2. `src/main.js` dynamically imports Three.js through the HTML import map, then initializes the scene.
3. Scene initialization creates the procedural environment and starts one animation loop.
4. The loop advances a capped elapsed-time accumulator, updates the scene, and renders.
5. When the document is hidden, the pending animation frame is cancelled. On return, elapsed time resumes without accounting for the hidden interval.
6. Reduced-motion mode renders a stable scene without a continuous animation loop; environmental interpolation settles on one-off renders while animated scene elements remain still. The in-page accessibility control and operating-system preference both control that behavior.
7. If Three.js or scene initialization fails, the page displays its CSS fallback and logs the error.

## Verified fixes in Phase 01

- **Sky shader:** Replaced a descending GLSL `smoothstep` edge range with an ascending range and inverted its result to preserve the intended horizon-to-ground blend.
- **Foundation growth:** The slab now scales from its local bottom face instead of scaling around its center. Group-based growth, such as the scaffold, remains anchored at the group origin.
- **Long frame gaps:** Elapsed time is accumulated from frame deltas capped at 50 ms. Hidden tabs stop scheduling frames, and resuming does not fast-forward the construction sequence.
- **Reduced-motion resize:** A resize triggers a one-off render when continuous animation is disabled.

## Phase 01 verification

- `node --check --input-type=module` passed for `src/main.js` and `src/scene.js`.
- Browser startup passed with the scene visible and no page errors.
- At 390 × 844 with reduced motion enabled, the page remained usable without horizontal overflow; a 430 px resize updated the canvas and triggered a static render.
- Blocking the Three.js CDN activated the CSS fallback while retaining the heading, contact link, and copyright year. Restoring the CDN and reloading initialized the scene again.

## Night lighting and camera composition

- The environment snapshot is the source of the scene's live local hour and solar altitude. Day/night and atmospheric systems consume it before each render instead of using a fixed afternoon hour.
- Solar altitude controls sunlight intensity, sky and fog color, hemisphere lighting, moonlight, stars, office-window emission, and site floodlights. Colombo dawn, midday, dusk, and midnight are covered by astronomy regression tests.
- The overview camera uses responsive field of view, distance, and framing targets so the building is more prominent while the tower crane remains in view and the scene stays clear of the main hero copy.
- Site shifts use the active environment's local time (Colombo by default): construction runs 08:00–17:30, activity eases down during 17:30–18:30 wrap-up, and normal work is stopped 18:30–05:30. The pre-shift period remains inactive. A slow supervisor security patrol may continue at night, but is suppressed in severe weather.
- The site includes a framing worker, a supervising worker, and a material-handling worker. Each role has separate geometry, position, task state, and animation loop; normal crew activity pauses outside the day shift and is weather-reduced.
- `NightSceneActivity` runs non-construction night events: varied guard patrol/inspection states, a continuous vehicle route, occasional office activity, and a gradual dawn return. It does not enable crane lifting or normal worker tasks.
- `WindSystem` consumes the weather snapshot for instanced tree/trunk/grass sway and the site pennant. `AtmosphericSystem` animates bounded puddle ripples only while rain and wet ground are present.
- Fireflies and floodlight insects use fixed-size point buffers. The guard flashlight and vehicle headlight do not cast shadows; moonlight remains driven by astronomy and cloud cover.
- The milestone timeline uses a connected line with linked phase nodes. Its current phase comes from `developmentStatus.currentPhase` in `src/config.js`; the simulated construction animation does not advance or reset real website milestones.
- Validation: `npm test` and `npm run build` pass; desktop and mobile reduced-motion previews show the nighttime scene without horizontal page overflow or browser page errors.

## UI standardization

- `styles.css` centralizes color, type, 4px spacing, radius, icon, component-height, shadow, motion, breakpoint, and stacking tokens.
- The responsive page grid reserves roughly two-fifths of desktop width for content and the remaining space for the scene; portrait layouts place the scene area above the hero copy.
- The header separates read-only weather telemetry from scene controls. The weather popover reports available API values, freshness, and live/simulated state without substituting placeholder measurements.
- The primary hero action links to the current portfolio and the secondary action opens email. The footer no longer repeats those destinations.
- Environmental weather values and freshness are rendered from the weather service snapshot; cached, unavailable, time-lapse, and manual states remain explicitly identified. Time-lapse uses a simulated clock while continuing to display the available live weather; sandbox uses manually selected weather.
- The settings drawer has Environment, Scene, and Display tabs with fixed header/footer regions and a scrollable active tab. Live mode hides manual time/weather controls, time-lapse exposes its clock and speed controls, and sandbox exposes manual time/weather selectors. Native selects retain platform keyboard and mobile behavior.
- Scene controls cover camera perspective, construction/blueprint/structure views, ambient camera movement, graphics quality, shadows, environmental effects, and reduced motion. Preferences are validated and persisted under `construction-site-settings-v1`; reset camera, reset simulation, and restore defaults remain separate and never alter the website milestone configuration.
- Scene pause freezes rendered activity independently of the Live active-location clock, which continues updating in the interface. Fullscreen is shown only when the browser supports the Fullscreen API. No audio or performance control is shown because those features are not implemented.
- The optional architecture guide positions accessible HTML hotspot buttons over the foundation, wall frame, roof frame, and scaffolding. Each explains a deliberate analogy to platform infrastructure, core functionality, security/reliability, or testing; markers appear only once the corresponding construction is underway. The guide does not change construction timing or website milestones.

## Current boundaries and follow-up

- The scene and renderer are kept together in `src/scene.js` for this first extraction. Splitting scene construction into smaller systems is deferred until the relevant phase, to avoid a broad mechanical rewrite.
- The HTML milestone bar uses the phase list in `src/config.js`; scene timing and progress are computed by `src/ConstructionTimeline.js`.
- Procedural placement still uses `Math.random()`. Seeded generation and repeated-geometry optimization are planned for the performance/environment phases.
- Three.js and fonts are external resources. Initialization errors have a fallback, but fully local dependency bundling and production packaging are not part of this phase.
- `npm test` runs the Node.js test suite. `npm run build` recreates the static production site under `dist/`; source changes should be made in `src/`, the root HTML, and `styles.css`.
- `index.html` is the canonical page source; the build injects public contact configuration and writes the production copy to `dist/index.html`.
- `EnvironmentController` and `SimulationClock` are the runtime time sources. The former unused `src/simulation.js` implementation was removed so tests and documentation follow runtime behavior.
- `ConstructionTimeline.js` and `scene.js` own the active construction sequence and task animation. The unused legacy `src/construction.js` task loop was removed to avoid implying a second runtime manager.
- If an API response contains no weather code, precipitation, or cloud-cover measurement, the condition is marked unavailable instead of being inferred as clear.

The latest browser and regression evidence, including limitations, is recorded in `docs/AUDIT_REPORT.md`, `docs/TEST_MATRIX.md`, `docs/TEST_RESULTS.md`, and `docs/PERFORMANCE_REPORT.md`. Earlier phase notes above describe the work done at that time; they are not a claim that every visual check was repeated in the latest audit.

## Deployment assumptions

The production output under `dist/` can be served as static files: preserve the relative paths to `styles.css` and `src/`, and allow the import-mapped Three.js module and Google Fonts to load.

## Secure contact form

The contact dialog posts to `/api/contact`; its browser bundle receives only the public Turnstile site key at build time. The Worker validates fields and origin, checks the honeypot, rate-limits by client IP, verifies a single-use token with hostname/action checks, then calls the recipient-restricted Cloudflare Email Sending binding. It delivers to `sahan.dev.tech@gmail.com` from `notifications@sahanpramuditha.com`, with the validated visitor address as `replyTo`. The UI reports acceptance only after the binding returns a message ID. The direct `hello@sahanpramuditha.com` email link remains available as a fallback.

The Worker is routed only to `sahanpramuditha.com/api/contact`, so its deployment does not replace the existing Cloudflare Pages static site. Wrangler configuration, public build variables, local test keys, setup commands, and test coverage are documented in [CONTACT_SETUP.md](CONTACT_SETUP.md) and [CONTACT_TESTING.md](CONTACT_TESTING.md). The Workers secret is set interactively and is never part of the static build.
