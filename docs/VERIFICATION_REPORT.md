# Verification report

**Baseline:** 2026-12-02
**Scope:** Phase 00 and Phase 01 documentation/baseline work
**No application source was changed in this phase.**

## Preservation and repository

- Branch `main`; HEAD and `origin/main` at `07981fc`.
- The working tree contained pre-existing tracked and untracked changes before this task. No pre-existing source, tests, generated output, local `.env`, or Cloudflare state was reverted or overwritten.
- `.env` is ignored and not tracked; its contents were not inspected.
- At this verification baseline, no commit, push, production deployment, or real email delivery had occurred. The later release is recorded in Phase 05.

## Checks

| Check | Result | Scope/limit |
| --- | --- | --- |
| `npm test` | Pass: 42 tests, 0 failures | Node unit/integration suite; contact Worker uses mocked Siteverify and email binding |
| `npm run build` | Pass in the immediately preceding implementation task | Not repeated here: docs-only change and tracked generated output already contains user changes |
| `npx wrangler deploy --dry-run --config worker/wrangler.jsonc` | Pass in the preceding contact-integration verification | Config validation only; no deployment or remote email binding |
| `git diff --check` | Pass after documentation edits | No whitespace errors |
| Local browser page | Rendered at `http://localhost:8000/` | Accessibility tree and screenshot inspected; no console, network, or interaction audit |

## Browser observation

The page displayed the intended brand, hero, milestone timeline (Planning and Foundation complete; Development current; Refinement and Launch upcoming), portfolio action, secondary contact action, and header scene controls.

At approximately 02:32 `Asia/Colombo`, the telemetry DOM displayed Live time/weather, Colombo, 26°C, Clear sky, 8 km/h NNE, 92% humidity, 11% cloud cover, 13.6 km visibility, sunrise 06:08, sunset 17:53, last update 02:23, and “Quiet site · security patrol.” This is what the UI displayed; it is not an independent provider audit.

The screenshot appeared to be nighttime with a dark sky and warm construction/site-office lighting. The building was relatively small and clipped near the lower viewport edge; the crane was recognizable but dark and close to the right edge. The repeated cone-shaped tree line remains stylized.

## Not verified in this pass

- Browser console/network errors.
- Fullscreen, settings tabs, overlay dismissal/focus restoration, contact form UI, Turnstile, or keyboard-only behavior.
- Sunrise, midday, sunset, rainy/cloudy/night weather, API failure, or extended transitions.
- Mobile/tablet/zoom/resizing and reduced-motion behavior.
- Frame time, FPS, memory, long-duration resource stability, or low-power device behavior.
- Production contact hostname, keys, route, or actual email delivery.

These are open acceptance checks, not inferred passes. See [TEST_MATRIX.md](TEST_MATRIX.md).

## Phase 03 — night construction and staged staircase correction

- Construction assembly now has its own clock gated by eligible daytime work and the activity factor. Closure and weather restrictions stop progress; an active piece settles when eligibility ends. Scene pause and paused time-lapse stop the construction clock without freezing independent night ambience.
- Staircase rails are now registered alongside their treads, so neither appears before its scheduled development phase.
- `npm test`: 48 passed, 0 failed. `npm run build`: passed and regenerated `dist/`.
- A short 390×844 Live browser snapshot at 03:10 Colombo showed “Quiet site · security patrol” with no regular construction activity visible. This does not establish a complete day/night transition, staircase phase screenshot, or extended night-soak pass.
- The browser tool also reported a WebGL context-type warning during navigation, although the scene canvas rendered and was marked ready. No conclusion about cross-browser or long-term renderer stability is drawn from this observation.

## Phase 04 — parked crane and milestone clarity

- When the crane is inactive, the trolley and unloaded hook ease toward a parked position near the tower. Active crane movement and carrying remain governed by the existing daytime controller; no load is shown during the night closure.
- The mobile milestone timeline now shows checkmarks for completed stages, a higher-contrast current stage, and more legible labels while retaining its existing accessible status text.
- A fresh 390×844 browser capture showed the nighttime scene rendered with the crane hook retracted, all five timeline labels fitting without horizontal overflow, Planning and Foundation marked complete, and Development marked current. Browser page errors: none.
- Automated crane/night controller tests assert that the closed crane has no motion and carries no load; full suite and regenerated build are recorded in [TEST_RESULTS.md](TEST_RESULTS.md).

## Phase 05 — GitHub and Pages release

- Commit `dc682fb` was pushed to `main`; the local worktree is clean and synchronized with `origin/main`.
- Cloudflare Pages completed its automatic deployment. The live landing page at [sahanpramuditha.com](https://sahanpramuditha.com/) returned HTTP 200 and contains the contact dialog and current site UI. Live CSS includes the milestone completion checkmarks, and the live scene source includes the parked-crane pose.
- Production contact configuration remains incomplete: the published build has an empty Turnstile public key. The form cannot complete Turnstile verification until the owner sets `PUBLIC_TURNSTILE_SITE_KEY` in Cloudflare Pages and triggers a new build.
- As requested, the contact Worker was not deployed. No real email was sent.

## Phase 06 — canonical root URL

- Moved the maintained landing page into the root `index.html`; the legacy filename containing a space is removed.
- Updated the build to generate `dist/index.html` from the canonical root page and changed the entrypoint regression test to reject redirect-based routing.
- `npm test` passes (48 tests), `npm run build` succeeds, and a 390×844 browser check loads the page at `/` without changing the URL.
- Cloudflare Pages now serves the landing page directly at `/`. The live root returned HTTP 200 with the contact dialog and milestone content, without the legacy redirect or encoded filename.

## Phase 02 — composition and interaction refinement (in progress)

### Changes made

- Added aspect-aware overview framing with smoothed resize adjustment; removed the intro push so the illustrative structure starts assembled.
- Replaced the cone tree line with shared instanced canopy clusters and moved foliage away from the camera-facing foreground.
- Made crane lift progression stateful: no new lifts during wrap-up or weather restriction, finish a latched lift, and remain idle at night.
- Removed `AtmosphericSystem` as a competing runtime writer of solar shadow eligibility.
- Kept low-visibility fog from fading the complete construction subject out of mobile view.
- Removed the header reveal transform that trapped viewport-fixed mobile settings and weather panels.
- Balanced the hero heading and removed redundant milestone numbers.

### Automated checks

| Check | Result | Scope/limit |
| --- | --- | --- |
| `npm test` | Pass: 47 tests, 0 failures | Includes crane lifecycle and low-visibility fog regressions; Worker email remains mocked |
| `npm run build` | Pass after retry | The initial attempt encountered a transient Windows `EPERM` while replacing `dist/`; the retry completed normally |
| `git diff --check` | Pass | Git reports existing LF→CRLF working-copy warnings only |

### Browser checks

- Local production page was exercised at 390×844 and 1440×900. After the final source rebuild, scene initialization succeeded and a fresh page-error/console capture contained no errors.
- Tested all three settings tabs; Live, Time-lapse, and Sandbox conditional controls; camera presets (Overview, Aerial, Ground, Structural Inspection, Free Orbit); construction/blueprint/structure views; quality choices; restore defaults; pause/resume; and outside-click/Escape dismissal.
- At 390×844, the settings sheet measured within the viewport (390×743, y≈101), and the weather popover measured 358×550 at y=64. Both dismissed with Escape and restored focus.
- The mobile contact dialog measured 366×776, focused the name field, and restored focus on Escape. The submit button remained disabled because the public Turnstile site key is intentionally unconfigured; no email was submitted.
- Captured and inspected Live nighttime, Sandbox morning, sunset, midnight, rainy daytime, and rainy nighttime states. The building remained visible in the low-visibility rainy states after the fog-range correction. The night scene retained warm site-office lighting and no regular construction activity.
- A 60-second mobile Sandbox-night observation kept the canvas rendered and responsive. It is not long enough to prove a complete vehicle/guard event cycle or long-term resource stability.
- The 1440×900 nighttime capture still shows the crane weighted more strongly than the building and clips part of the upper crane. Distant canopy silhouettes remain repetitive; these are open visual issues, not passes.

### Still unverified

- Sunrise and exact midday captures; clear/cloudy transitions beyond the sampled states; a longer event-specific nighttime soak and visual event-boundary/teleportation review.
- Reduced-motion browser behavior, tablet sizes, narrow desktop, zoom, fullscreen, focus traversal through every control, and contact validation/error/retry states in the browser.
- FPS/frame-time, memory/resource stability, low-power hardware, and production hosting behavior.
- Production Turnstile keys, Worker routing/deployment, and live email delivery. No deployment, push, or real email delivery occurred.

## Phase 07 — composition, night lighting, and atmospheric refinement

- Tightened aspect-aware overview framing, lowered its target, and reduced/repositioned the crane so it frames the building without dominating the text-safe area. Ground framing was adjusted to keep the building and crane readable together.
- Increased restrained cool night fill and moonlight, warmed site-office/floodlight illumination, and shifted the night sky toward navy without adding shadow-casting lights.
- Replaced hard sphere clouds with shared soft procedural sprite clouds and square rain points with bounded wind-driven line streaks. Removed duplicate scene-local weather state; the retained scene weather control maps to the sandbox environment presets.
- `npm test`: 50 passed, 0 failed. `npm run build`: passed and regenerated `dist/`. `git diff --check`: passed (Git emitted only existing LF→CRLF working-copy warnings).
- Local production build was sampled at 1440×900 and 390×844, including clear midnight, rainy midnight, and rainy Live nighttime. The canvas reached `ready`; the building remained readable under warm site lighting, rain appeared as fine streaks, and the 390×844 settings panel stayed within the viewport.
- Overview, Aerial, Ground, and Structural inspection presets were sampled. Ground framing was adjusted after observing crane clipping. This is a focused visual check, not a long-duration soak or performance measurement.
- Sunrise/daylight transition, Free orbit, long-running performance/resource stability, and all weather-transition combinations remain unverified. No push or deployment was performed.

## Phase 08 — seasonal Christmas tree

- Added one approximately 3.5 m evergreen beside the site office, with restrained warm lights, a small topper, and a few red/gold ornaments. It appears only December 1–26 according to the environment's Colombo-local date.
- The lights reuse the existing render loop, add no dynamic light sources or visitor controls, and remain static when reduced motion is enabled.
- Date-boundary tests cover the start/end dates and invalid values. The December 2 Live browser build reached `ready` and showed the tree beside the office without obscuring the hero or building.
- `npm test`: 52 passed, 0 failed. `npm run build`: passed and regenerated `dist/`. No push or deployment was performed.

## Phase 09 — hero text motion

- Added a brief, one-time staggered reveal for the headline words, followed by the supporting copy and milestones. It does not loop or interfere with the scene animation.
- The heading retains one accessible name; its animated visual word spans are hidden from assistive technology. Reduced-motion mode shows every word immediately without animation.
- Browser verification at 1440×900 and 390×844 confirmed the word reveal settles, the accessible heading is present, and mobile has no horizontal overflow. Reduced-motion verification confirmed all words are immediately visible with animation disabled.
- `npm test`: 52 passed, 0 failed. `npm run build`: passed and regenerated `dist/`. No push or deployment was performed.

## Phase 10 — milestone progress motion

- The line draws once to the configured current milestone; completed nodes and checkmarks appear in sequence, while the current node keeps a restrained pulse. The bar remains phase-based and does not invent a numeric completion percentage.
- Browser verification at 1440×900 confirmed the fill settles at the Development phase and completed markers remain visible. Reduced-motion emulation showed the settled line and markers immediately with animations disabled.
- `npm test`: 52 passed, 0 failed. `npm run build`: passed and regenerated `dist/`. No push or deployment was performed.
