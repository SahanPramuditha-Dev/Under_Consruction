# Archived bug tracker — superseded

The authoritative register is [BUG_REGISTER.md](BUG_REGISTER.md). The earlier AUD-007 “empty WindSystem targets” finding was not present in the current source inspected on 2026-12-02: `scene.js` populates tree, trunk, grass, and pennant targets. Entries below are historical and must not be treated as current without re-verification.

| ID | Priority | Status | Finding / evidence | Next action |
| --- | --- | --- | --- | --- |
| AUD-001 | P2 | Fixed | Repository-root `index.html` was a stale second implementation. It now redirects to the maintained source page; a regression test covers the redirect. | None. |
| AUD-002 | P2 | Fixed | Clock tests targeted an unused `src/simulation.js` implementation rather than the runtime clock. The legacy clock and unused construction task module were removed; tests now exercise `SimulationClock`. | None. |
| AUD-003 | P2 | Fixed | Weather payloads with no condition or cloud coverage could be reported as “Clear.” Both normalizers now report `Unavailable`/`unknown`; regression coverage exercises each provider. | None. |
| AUD-004 | P2 | Fixed | Crane and material loads were hidden at the start of evening wrap-up while work motion continued. Shared shift gating now retains them until activity eases below its cutoff. | Verify visually in an uninterrupted browser session. |
| AUD-005 | P2 | Open | At the observed 1156 × 844 preview size, the house extends below the viewport and the crane is clipped at the right edge. | Reframe against the building and crane bounds, preserving a text-safe region; verify desktop/tablet/mobile. |
| AUD-006 | P2 | Open | The visible tree line uses repeated low-poly cones and does not read as tropical layered foliage. | Refine the vegetation model and verify its appearance and rendering cost. |
| AUD-007 | P3 | Open | `WindSystem` is constructed with an empty target list; its per-vegetation sway loop therefore has no targets. Cloud and rain motion still consume wind data. | Add suitable wind-responsive vegetation or remove the unused system; validate natural motion and performance. |
| AUD-008 | Owner setup | Blocked | The production Turnstile site key and `TURNSTILE_SECRET_KEY` are owner-supplied configuration; the Worker has not been deployed or production-verified. | Configure the public Cloudflare Pages build variable and Worker secret using [CONTACT_SETUP.md](CONTACT_SETUP.md), then verify the route without sending unauthorized test email. |
| AUD-009 | Validation | Incomplete | Interactive browser tests were interrupted by active user input. Nighttime visuals, mobile layouts, keyboard/focus behavior, API failure presentation, and console output remain unverified. | Repeat the browser matrix in an uninterrupted preview session. |

Priorities are relative to the user-visible construction landing page; “Owner setup” is configuration, not a code defect.
