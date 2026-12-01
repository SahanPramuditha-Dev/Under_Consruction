# Test results

**Current report:** [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md). This page's former test totals are historical and superseded.

## Latest focused fix verification

| Check | Result | Notes |
| --- | --- | --- |
| `npm test` | Pass — 48 tests, 0 failures | Includes daytime construction-assembly gating and mocked Worker/Siteverify/Email tests |
| `npm run build` | Pass | Regenerated `dist/` from source |
| Root URL | Pass locally at 390×844 | Landing page loads directly at `/`; five milestones and contact dialog render, scene is ready, no page errors. |
| Production root URL | Pass | `https://sahanpramuditha.com/` returns the landing page directly without a redirect to a filename containing spaces. |
| Browser | Pass, focused live-night observation at 390×844 | No regular construction activity was visible; the crane hook was retracted and the milestone labels fit within the mobile viewport. Page errors: none. This was a short visual check, not an animation soak. |
| Wrangler deployment dry-run | Pass in the preceding implementation task | Configuration validation only; no deploy |
| Cloudflare Pages production | Pass after push to `main` | Live landing page returned HTTP 200 with the new milestone and scene assets. |
| Worker/email delivery | Not run | Worker intentionally not deployed; production Turnstile public key is empty; no real email sent. |

## Historical result snapshot (superseded)

## Final automated run

| Command/check | Result |
| --- | --- |
| `npm test` | Pass — 36 tests, 0 failures, 0 skipped |
| `npm run build` | Pass — regenerated `dist/` from source |
| `git diff --check` | Pass — no whitespace errors |
| `GET http://localhost:8000/` | Pass — HTTP 200, current production page |
| `GET http://localhost:8000/index.html` | Pass — HTTP 200, current production page |
| Legacy JavaScript reference search | Pass — no imports/references from JavaScript to the removed legacy modules |

Contact Worker tests use mocked Siteverify responses and an in-memory Email Sending binding. They do not contact the Email Sending service or deliver email.

## Browser session

An earlier preview build loaded in the shared VS Code view and showed a live nighttime scene with warm office lighting; the crane was visible but remained a dark silhouette. The collapsed environmental badge did not expose the exact hour. Active user input interrupted the settings interaction and the final post-build reload, so the final artifact and the requested time/weather transitions were not fully browser-verified.

This brief observation does not establish that the console is error-free or that the guard, vehicle, weather variants, sunrise/sunset transitions, reduced-motion behavior, mobile layouts, or an extended night soak pass.

## External services

No real form was submitted, no CAPTCHA was solved, no email was delivered, and no deployment was attempted. The documented Turnstile dummy keys are used only for local testing; automated Worker tests mock Siteverify and Email Sending.
