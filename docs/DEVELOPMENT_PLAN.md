# Development plan

This plan follows the supplied project specification. Work is incremental; later phases are not considered complete merely because some related behavior already exists in the current scene.

## Phase status

| Phase | Scope | Status |
| --- | --- | --- |
| 01 — Audit and refactoring | Record the current architecture, separate page styles and scene entry code, fix verified defects, and validate the static page. | Complete |
| 02 — Design system and landing page | Centralize confirmed site status and links; refine responsive UI, accessibility, and metadata without introducing fake functionality. | Pending |
| 03 — Scene geometry and materials | Improve construction detail and materials while retaining the intentionally unfinished house and scene composition. | Pending |
| 04 — Simulation clock | Add an independent, configurable clock with simulation/real-time modes, pause, speed, and day counting. | Pending |
| 05 — Day-and-night environment | Interpolate sky, sun, moon, lighting, fog, and site lights through a complete daily cycle. | Pending |
| 06 — Crane and worker simulation | Replace illustrative loops with coordinated task states, safe paths, tool attachment, and time-dependent activity. | Pending |
| 07 — Construction manager | Coordinate task dependencies, materials, workers, equipment, and bounded visual construction stages. | Pending |
| 08 — Weather and environment | Add optional gradual weather changes and restrained environmental responses. | Pending |
| 09 — Camera and viewing modes | Add controlled camera modes, user inspection, blueprint, and structural views. | Pending |
| 10 — Interactive controls | Add accessible controls for simulation, camera, weather, rendering, and scene status. | Pending |
| 11 — Performance and accessibility | Add quality tiers, resource lifecycle handling, mobile tuning, context handling, and complete reduced-motion/fallback checks. | Pending |
| 12 — Final testing and deployment | Complete responsive/browser testing, documentation, static build/deployment setup, and extended simulation checks. | Pending |

## Phase 01 outcomes

- Preserve the existing HTML page and construction-site design.
- Extract CSS and scene initialization into `styles.css` and `src/`.
- Correct only source-verified shader, foundation-growth, hidden-tab timing, and reduced-motion resize issues.
- Document architecture, known limitations, and the remaining phase sequence.
- Validate JavaScript syntax and browser initialization before starting Phase 02.

## Phase completion gate

For each phase, verify the changed behavior in the browser, record actual test results in the changelog, and list unresolved issues. Do not start the next phase until the current phase has been reviewed. Do not report unexecuted tests as passing.
