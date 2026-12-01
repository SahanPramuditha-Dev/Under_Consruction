# Dependency-aware redevelopment plan

This is the controlled plan under [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md). Phases 00 and 01 are complete for documentation and baseline capture; no broad source refactor has started.

| Phase | Scope and exit gate | Depends on | Status |
| --- | --- | --- | --- |
| 00 — Preservation and baseline | Record HEAD/worktree, inventory source/docs, run tests, inspect current page, preserve local config and user changes | — | Complete: worktree recorded; 42 tests pass; current page and telemetry observed |
| 01 — Master specification | Reconcile requirements; publish authoritative behavior, ownership, architecture, design, plan, test and decision records | 00 | Complete: `MASTER_SPECIFICATION.md` and supporting specifications published |
| 02 — Architecture reconciliation | Add focused integration tests; consolidate shadow/environment writers, duplicate weather path, and obsolete state only when references are proven; define lifecycle cleanup | 00, 01 | Pending |
| 03 — Time and environment | Enforce time domains, complete target work schedule, weather fallback semantics, lighting/fog single-writer rules, and smooth mode transitions | 02 | Pending |
| 04 — Construction and character policy | Coordinate worker roles, task transitions, material continuity, crane idle/wrap-up, weather eligibility, and deterministic reset | 02, 03 | Pending |
| 05 — Night activity and transitions | Validate security/night effects, closure/sunrise hand-off, weather variations, and reduced-motion behavior | 03, 04 | Pending |
| 06 — Scene composition and quality | Frame building/crane against UI-safe bounds; refine terrain/foliage/materials; measure rendering impact before adding detail | 02, 05 | Pending |
| 07 — Design system and overlays | Refine component/token consistency, focus/keyboard, outside-click/Escape, responsive settings/weather/contact layers | 01, 06 | Pending |
| 08 — Contact readiness | Retest Worker and frontend states; owner configures real site key and secret; verify route only after protection is configured | 01, 07 | Code tests complete; production blocked on owner configuration |
| 09 — Reliability, accessibility, performance | Run device matrix, reduced-motion, context-loss, offline/CDN/API failure, frame-time/memory and soak tests; fix measured issues | 02–08 | Pending |
| 10 — Three-pass verification | Functional pass, cross-system integration pass, then visual/responsive/accessibility/performance pass | 03–09 | Pending |
| 11 — Release candidate | Fresh build, test generated output, document residual issues and deployment owner actions; release only with authorization | 10 | Pending |

## Dependency rules

- Do not optimize visual detail before measuring the scene and resolving camera framing.
- Do not tune worker/crane behavior before the site policy and simulation-time ownership are stable.
- Do not claim responsive/accessibility completion before the browser matrix is exercised.
- Contact code can be tested locally with mocks independently, but production verification depends on owner-controlled Cloudflare configuration and explicit authorization.
- A regression returns the work to the earliest affected phase; later phases do not waive earlier gates.

## Incremental delivery rule

Each phase changes only its scope, adds focused regression coverage, updates the audit/bug/verification records, and preserves unrelated worktree changes. No commit, push, production deploy, or real email is implied by this plan.
