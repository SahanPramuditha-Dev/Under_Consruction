# Archived development plan — superseded

The current dependency-aware plan is [REDEVELOPMENT_PLAN.md](REDEVELOPMENT_PLAN.md), governed by [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md). The phase statuses and sequence below are historical notes from an earlier plan and are not current completion claims.

This plan follows the supplied project specification. Work is incremental; later phases are not considered complete merely because some related behavior already exists in the current scene.

## Phase status

| Phase | Scope | Status |
| --- | --- | --- |
| 01 — Audit and refactoring | Record the current architecture, separate page styles and scene entry code, fix verified defects, and validate the static page. | Complete |
| 02 — Design system and landing page | Centralize confirmed site status and links; refine responsive UI, accessibility, and metadata without introducing fake functionality. | Implemented; responsive browser validation incomplete |
| 03 — Scene geometry and materials | Improve construction detail and materials while retaining the intentionally unfinished house and scene composition. | Partial; instanced vegetation and a site pennant now respond to wind, but foliage remains stylized |
| 04 — Simulation clock | Add an independent, configurable clock with simulation/real-time modes, pause, speed, and day counting. | Implemented; runtime clock tests cover progression and rollover |
| 05 — Day-and-night environment | Interpolate sky, sun, moon, lighting, fog, and site lights through a complete daily cycle. | Implemented; midnight astronomy is unit-tested, visual night checks remain |
| 06 — Crane and worker simulation | Replace illustrative loops with coordinated task states, safe paths, tool attachment, and time-dependent activity. | Partial; night patrol/vehicle behaviors are implemented, but browser transition checks remain |
| 07 — Construction manager | Coordinate task dependencies, materials, workers, equipment, and bounded visual construction stages. | Partial; runtime sequencing is in `scene.js`; no integrated task-dependency manager |
| 08 — Weather and environment | Add optional gradual weather changes and restrained environmental responses. | Partial; API/cache and weather effects exist, live and failure visuals need browser verification |
| 09 — Camera and viewing modes | Add controlled camera modes, user inspection, blueprint, and structural views. | Implemented; observed framing clips scene objects at one desktop viewport |
| 10 — Interactive controls | Add accessible controls for simulation, camera, weather, rendering, and scene status. | Implemented; keyboard, touch, and mode-transition checks remain |
| 11 — Performance and accessibility | Add quality tiers, resource lifecycle handling, mobile tuning, context handling, and complete reduced-motion/fallback checks. | Partial; quality/reduced-motion controls exist, no measured performance baseline |
| 12 — Final testing and deployment | Complete responsive/browser testing, documentation, static build/deployment setup, and extended simulation checks. | In progress; see the audit and test reports |

## Latest audit notes

- The root `index.html` is now a redirect to the maintained source page rather than an older duplicate.
- Removed unused legacy clock and construction modules; regression tests now exercise the clock and timeline used by the runtime.
- Weather responses without condition or cloud-coverage data are reported as unavailable instead of being labeled clear.
- See `AUDIT_REPORT.md` and `BUG_TRACKER.md` for remaining browser-verified and owner-configuration items.

## Phase 01 outcomes

- Preserve the existing HTML page and construction-site design.
- Extract CSS and scene initialization into `styles.css` and `src/`.
- Correct only source-verified shader, foundation-growth, hidden-tab timing, and reduced-motion resize issues.
- Document architecture, known limitations, and the remaining phase sequence.
- Validate JavaScript syntax and browser initialization before starting Phase 02.

## Phase completion gate

For each phase, verify the changed behavior in the browser, record actual test results in the changelog, and list unresolved issues. Do not start the next phase until the current phase has been reviewed. Do not report unexecuted tests as passing.
