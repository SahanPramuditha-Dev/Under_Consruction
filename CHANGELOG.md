# Changelog

## Master specification and preservation baseline (2026-12-02)

- Established `docs/MASTER_SPECIFICATION.md` as the authoritative product and behavior contract.
- Captured the pre-existing Git/worktree baseline, architecture, state ownership, UI flows, test gates, known implementation conflicts, and owner-only Cloudflare requirements.
- Reconciled earlier audit/test reports as historical records; no application source, deployment configuration, or external service was changed in this documentation phase.
- Confirmed 42 automated tests pass. No push, deployment, or real email delivery was performed.

## Historical Phase 01 — Initial extraction (2026-12-01)

- Kept the existing HTML page as the static entry point and moved its styles and scene code into separate files.
- Added a small application entry module that loads Three.js and reports initialization failures while keeping the page content available.
- Corrected the sky shader's reversed `smoothstep` range.
- Anchored the foundation's grow animation at its base.
- Capped elapsed animation time and paused rendering while the page is hidden to avoid large catch-up jumps.
- Re-rendered the scene after resize when reduced motion is enabled.
- Added the initial architecture audit and staged development plan.
- Verified both ES modules with Node's syntax checker and exercised browser startup, reduced-motion resize, and the static fallback when the Three.js CDN is unavailable.

## Historical limitations from the initial extraction (superseded)

- Three.js and web fonts still load from external providers.
- Scene placement uses unseeded random values, so procedural details can differ between reloads.
- Website-development status remains directly authored in the HTML; configuration is planned for Phase 02.
- There is no package manager, automated test runner, or production build configured yet.

## Unreleased — Real-Time Environmental Synchronization
- Added `LIVE` (default, Colombo `Asia/Colombo`), `TIME_LAPSE` (240s day), and `SANDBOX` modes in `EnvironmentController.js`.
- Integrated Open-Meteo (`WeatherService.js`, `WeatherCache.js`) with 15-minute refresh, validation, retry backoff, and stale-cache fallback.
- Integrated `suncalc` (`AstronomicalSystem.js`) for solar/lunar positioning and sunrise/sunset times.
- Added modular 3D environmental systems (`DayNightSystem.js`, `CloudSystem.js`, `RainSystem.js`, `WindSystem.js`, `AtmosphericSystem.js`, `SiteActivityController.js`).
- Added environmental telemetry panel (`EnvironmentStatus.js`, `EnvironmentControls.js`) and updated design tokens in `styles.css`.
