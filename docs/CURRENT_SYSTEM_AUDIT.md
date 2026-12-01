# Current system audit

**Baseline date:** 2026-12-02
**Purpose:** Phase 00 evidence and Phase 01 reconciliation input
**Authority:** Requirements are in [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md); this file describes observed current state.

## Preservation baseline

- Repository root: `SahanPramuditha-Dev/Under_Consruction`
- Branch: `main`
- HEAD and `origin/main`: `07981fc` (`Sync progress bar with construction animation`)
- Repository history: 9 commits; recent work covers construction staging, milestone synchronization, deployment documentation, and vegetation changes.
- The worktree was already dirty before this audit, with tracked edits to source, generated output, tests, and docs, plus untracked source, tests, docs, and Worker files. No changes were staged. These changes were preserved; no reset, checkout, commit, push, or deployment was performed.
- `.env` exists locally but is ignored and not tracked. Its contents were not read or copied.
- `dist/` is tracked generated output. `tools/build.mjs` clears and recreates it; do not hand-edit it or run a destructive build over unreviewed output changes.

## Implementation inventory

| Area | Current authoritative location | Current responsibility |
| --- | --- | --- |
| Root entry | `index.html` | Redirects to the maintained landing page |
| Source page | `under contruction.html` | Metadata, import map, canvas, accessible UI, settings, contact dialog, public config block |
| Styling | `styles.css` | Tokens, page layout, responsive rules, overlays, reduced-motion styling, fallback |
| App composition | `src/main.js` | Configuration, UI wiring, environment controller, overlays, contact, dynamic scene loading |
| Environment state | `src/EnvironmentController.js`, `src/RealTimeClock.js`, `src/SimulationClock.js` | Mode/time state, weather snapshot, astronomy, smoothing |
| Weather | `src/WeatherService.js`, `src/WeatherCache.js` | Open-Meteo default, optional OpenWeather path, retry, cache, freshness, listeners |
| 3D scene | `src/scene.js` | Renderer, procedural site/building, workers, crane, camera, animation and quality logic |
| Scene systems | `src/DayNightSystem.js`, `src/CloudSystem.js`, `src/RainSystem.js`, `src/WindSystem.js`, `src/AtmosphericSystem.js` | Environmental visual updates |
| Activity | `src/SiteActivityController.js`, `src/NightSceneActivity.js`, `src/ConstructionTimeline.js` | Work-shift policy, non-construction night events, staged construction animation |
| Scene UI | `src/SettingsPanel.js`, `src/EnvironmentControls.js`, `src/EnvironmentStatus.js`, `src/ArchitectureGuide.js` | Preferences, controls, telemetry projection, optional guide |
| Contact UI/API | `src/ContactForm.js`, `worker/index.js`, `worker/wrangler.jsonc` | Accessible form, validation, Turnstile, rate limit, fixed-recipient Email Sending |
| Build and tests | `tools/build.mjs`, `tests/`, `package.json` | Static output generation and Node's built-in test runner |

The build is framework-free and has no npm dependencies. Three.js and SunCalc are loaded through an HTML import map from external CDNs; fonts are also external. The root static site is configured for Pages while Wrangler routes only `/api/contact` to the Worker.

## Current architecture

```mermaid
flowchart TD
  Browser[Browser] --> Root[index.html redirect]
  Root --> Page[under contruction.html]
  Page --> CSS[styles.css]
  Page --> Main[src/main.js]
  Main --> Config[src/config.js]
  Main --> Settings[SettingsPanel and EnvironmentControls]
  Main --> Env[EnvironmentController]
  Env --> RealClock[RealTimeClock]
  Env --> SimClock[SimulationClock]
  Env --> Weather[WeatherService and WeatherCache]
  Env --> Astro[AstronomicalSystem]
  Main --> Scene[src/scene.js]
  Scene --> Renderer[Three.js renderer and one frame loop]
  Scene --> SceneSystems[DayNight, clouds, rain, wind, atmosphere]
  Scene --> Activity[SiteActivityController and NightSceneActivity]
  Main --> Contact[ContactForm]
  Contact --> Worker[POST /api/contact]
  Worker --> Turnstile[Cloudflare Siteverify]
  Worker --> Email[Recipient-restricted EMAIL binding]
  Build[tools/build.mjs] --> Dist[dist/ generated static output]
```

## Browser and automated baseline

The shared local page at `http://localhost:8000/` rendered the current source experience. Its accessibility tree exposed the title, hero copy, five milestone states, portfolio action, contact action, and scene controls.

At approximately 02:32 Colombo local time, the page reported Live time and live weather: 26°C, Clear sky, 8 km/h NNE wind, 92% humidity, 11% cloud cover, 13.6 km visibility, sunrise 06:08, sunset 17:53, last update 02:23, and “Quiet site · security patrol.” This is a snapshot of the UI, not an independent provider audit.

The screenshot showed a dark nighttime sky, warm building/site illumination, and a recognizable but dark crane. The building is relatively small in the focal area and is clipped near the lower viewport edge; the crane boom approaches the right edge. The distant tree line reads as repeated low-poly cones. No contact submission, settings interaction, viewport sweep, browser console inspection, or prolonged animation soak was performed in this phase.

The current automated baseline is `npm test`: 42 tests passed, 0 failed. A production build passed immediately before this documentation-only phase; this phase does not rebuild the tracked `dist/` directory.

## Verified conflicts, gaps, and stale documentation

| ID | Finding | Evidence / impact |
| --- | --- | --- |
| SYS-01 | Scene responsibilities are concentrated in a large module. | `src/scene.js` is about 81 KB and owns setup, geometry, characters, construction animation, environmental orchestration, camera, and rendering. Change risk and review cost are high. |
| SYS-02 | Shadow eligibility has competing writers. | `DayNightSystem.update()` and `AtmosphericSystem.update()` both assign `sun.castShadow`; the later atmosphere update can override the solar-altitude decision. |
| SYS-03 | A parallel legacy weather path remains in the scene. | `scene.js` has local `weatherMode`, `weatherLevel`, and rain particles plus an exposed `setWeather`, while the active controls use `EnvironmentController` and `RainSystem`. `main.js` does not call the scene `setWeather` API. |
| SYS-04 | Work schedule is less detailed than the authoritative target. | Current `getSiteShift()` has day, wrap-up, night, and off-hours only; it has no preparation window or midday reduced-activity window. `NightSceneActivity` also computes its own night transition factor. |
| SYS-05 | Several sources still expose unused or legacy state. | `simulationConfig` is exported but has no runtime consumer; `scene.js` retains an optional legacy `clock` path. Remove or reconcile only after reference checks and tests. |
| SYS-06 | Visual framing and scene legibility need refinement. | Current preview shows a small lower-right building and mostly silhouetted crane; full building bounds are not visible at the inspected viewport. |
| SYS-07 | Nighttime vegetation is stylized. | Current distant trees are instanced cones, not layered tropical foliage. |
| SYS-08 | Performance is not measured. | Code uses instancing and bounded particle pools, but no frame-time, memory, or low-power device measurements were taken. |
| SYS-09 | Browser verification is incomplete. | The baseline did not check console/network errors, settings keyboard/focus behavior, weather failures, mobile/tablet, reduced motion, or extended transitions. |
| SYS-10 | Production contact configuration is owner-blocked. | Source has an empty Turnstile public key; the Worker route has not been deployed or production-verified. No real email was sent. |
| SYS-11 | Prior status documents conflict. | Earlier files report 32 and 36 tests; current run reports 42. Some claim browser checks that the latest audit explicitly says were not performed. |
| SYS-12 | Existing WindSystem “empty targets” bug entry is stale. | Current `scene.js` populates targets for trees, trunks, grass instances, and the pennant. The prior finding is not present in the inspected source. |
| SYS-15 | Wrap-up status and crane animation disagree. | `currentCraneTask` reports “returning to standby,” but `cranePhase` and the load remain active for `day` and `wrap_up` shifts while the activity factor is above the work threshold. The crane can continue normal lift cycles during 17:30–18:30. |

## Preserve / refactor / retire decisions

| Decision | Components |
| --- | --- |
| Preserve | Site identity and copy; static page; 3D construction concept; Cloudflare Pages; contact Worker route and native email binding; Turnstile; existing settings and weather integrations; milestone values; tests and screenshots |
| Refactor incrementally | Scene orchestration and ownership; work-shift policy; environment target application; animation lifecycle; responsive camera framing; documentation index and test evidence |
| Consolidate after regression coverage | Duplicate local scene weather state, legacy clock branches, unused `simulationConfig`, overlapping shadow writes, and duplicate night/work schedule calculations |
| Do not replace | Framework, renderer, Cloudflare services, site content, or the whole scene; a new architecture must continue to use existing resources where sound |
| Do not claim fixed/verified | Visual, browser, performance, or production properties not measured in the relevant verification pass |

See [BUG_REGISTER.md](BUG_REGISTER.md) for prioritized follow-up, and [REDEVELOPMENT_PLAN.md](REDEVELOPMENT_PLAN.md) for phase dependencies.
