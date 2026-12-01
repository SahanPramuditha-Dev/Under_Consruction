# Architecture audit

## Phase 01 baseline

The project is a static, framework-free landing page. It keeps the original two-storey timber-frame construction scene and overlays the semantic page content on a full-screen canvas.

| File | Responsibility |
| --- | --- |
| `under contruction.html` | Page metadata, import map, semantic content, and static fallback-capable entry point. |
| `styles.css` | Layout, responsive rules, motion preferences, canvas scrim, and static scene fallback. |
| `src/main.js` | Sets the copyright year, loads Three.js and the scene module, and handles initialization failures. |
| `src/scene.js` | Owns renderer and scene setup, procedural materials, building/site geometry, worker and crane animation, resize handling, and the render loop. |

## Runtime flow

1. The browser renders the HTML and CSS content independently of WebGL.
2. `src/main.js` dynamically imports Three.js through the HTML import map, then initializes the scene.
3. Scene initialization creates the procedural environment and starts one animation loop.
4. The loop advances a capped elapsed-time accumulator, updates the scene, and renders.
5. When the document is hidden, the pending animation frame is cancelled. On return, elapsed time resumes without accounting for the hidden interval.
6. Reduced-motion mode renders a stable scene without a continuous animation loop and renders again after viewport resize.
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

## Current boundaries and follow-up

- The scene and renderer are kept together in `src/scene.js` for this first extraction. Splitting scene construction into smaller systems is deferred until the relevant phase, to avoid a broad mechanical rewrite.
- The HTML development tracker is not connected to simulated construction progress. Phase 02 will move verified site-development details into a configuration module.
- Procedural placement still uses `Math.random()`. Seeded generation and repeated-geometry optimization are planned for the performance/environment phases.
- Three.js and fonts are external resources. Initialization errors have a fallback, but fully local dependency bundling and production packaging are not part of this phase.
- No npm scripts, build system, or automated test runner existed at audit time. Static serving and browser checks are used until a later phase establishes build tooling.

## Deployment assumptions

The current page can be served as static files from a web server: preserve the relative paths to `styles.css` and `src/`, and allow the import-mapped Three.js module and Google Fonts to load. A root `index.html` and production build are deferred to the deployment phase.
