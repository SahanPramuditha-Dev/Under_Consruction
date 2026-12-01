# Archived audit snapshot — superseded

This report records an earlier audit and contains test totals/verification claims that are no longer current. The authoritative current inventory, browser evidence, gaps, and preservation baseline are in [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md); current test status is in [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md).

The original snapshot is retained below for historical context only.

## Summary

The audit corrected three source-of-truth/state-reporting issues and one wrap-up visibility bug, added regression coverage, and rebuilt the production output. The automated suite passes. The shared browser preview rendered the current site, but active user input interrupted further interaction, so this is not a complete browser or accessibility sign-off.

| Area | Result |
| --- | --- |
| Source consistency | Fixed stale root entrypoint and removed two unreferenced legacy simulation modules. |
| Weather reporting | Missing condition data now remains unavailable instead of being labeled clear. |
| Evening wrap-up | Crane and material loads remain visible while site work is still active. |
| Automated tests/build | 32 Node tests pass; production build succeeds. |
| Local production route | `/` and `/index.html` both return the current build with HTTP 200. |
| Visual/browser checks | Partial: desktop preview observed; interactive tests were interrupted. |
| Contact deployment | Not verified; no real contact submission or provider request was made. |
| Performance | No FPS, frame-time, memory, or soak measurements were taken. |

## Changes made

- Made root `index.html` the canonical landing-page source and build input, removing the redirect to the space-containing legacy filename. The build injects public contact configuration into its generated `dist/index.html`.
- Removed unused `src/simulation.js` and `src/construction.js`. Runtime clock behavior is owned by `EnvironmentController`/`SimulationClock`; construction progression is owned by `ConstructionTimeline.js` and `scene.js`.
- Changed incomplete weather normalization to return `Unavailable`/`unknown` when the provider supplies no condition, precipitation, or cloud-cover information.
- Shared the active-work shift predicate between worker, crane, and load visibility so carried materials are not hidden as wrap-up begins.
- Added focused regressions for these behaviors and for the Worker’s missing-provider-configuration response.

## Browser evidence and limits

The VS Code preview displayed the current page and tabbed settings at a reported 1156 × 844 viewport. The saved environment was **Sandbox · 08:17 · Daylight**, so this observation does not verify Live Colombo midnight rendering. The settings panel opened and rendered, but two attempts to inspect another tab were interrupted by active user input. The preview was left untouched after that.

In the observed frame, the building extends below the viewport and the crane reaches beyond the right edge. The background trees also appear as repeated cone-shaped silhouettes rather than tropical layered foliage. These are tracked as open visual issues in `BUG_TRACKER.md`.

The local server serves the built `dist/` directory. Both the source root page and generated `/` now directly serve the landing page without redirecting to a filename containing spaces; a Node regression test checks the canonical root page.

No browser console inspection, mode changes, contact form submission, CAPTCHA completion, live weather refresh, mobile viewport sweep, or reduced-motion visual check was completed.

## Security and deployment boundaries

- `.env` was not opened; it is ignored by Git.
- No real email was sent and no production credentials were used.
- The public Turnstile site key in the maintained HTML is blank. The contact dialog therefore relies on its direct-email fallback until the owner completes provider and Worker configuration.
- No GitHub push, Cloudflare deployment, or production API verification was performed.

## Remaining work

See `BUG_TRACKER.md`, `TEST_MATRIX.md`, and `PERFORMANCE_REPORT.md` for the unresolved camera/vegetation issues and the tests that still require an uninterrupted browser session.
