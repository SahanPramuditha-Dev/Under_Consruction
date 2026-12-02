# Master specification — SahanPramuditha.com

**Status:** authoritative product specification
**Established:** 2026-12-02
**Scope:** controlled redevelopment of the existing site; not a replacement project

This document supersedes earlier feature prompts and design instructions where they conflict. The codebase and audit documents describe what exists; they do not override the requirements below. Existing working features are retained unless a decision is recorded in [DECISION_LOG.md](DECISION_LOG.md).

## 1. Product identity

SahanPramuditha.com is a premium, professional coming-soon website for a personal engineering and technology platform. Its central experience is a living, illustrative 3D construction site. It is not a game, project-management system, weather dashboard, or developer diagnostic tool.

The page must communicate its purpose and offer the portfolio and contact actions without requiring interaction. Scene controls are optional enhancements; they must not obscure the message, compromise accessibility, or become the page's primary focus.

## 2. Preservation and release rules

- Preserve the existing site concept, working code, assets, integrations, and uncommitted changes.
- Do not use destructive Git operations, overwrite ignored local configuration, or manually maintain generated `dist/` files.
- Do not push or deploy unverified changes.
- Preserve the existing Cloudflare Pages, Email Routing, Email Sending, Turnstile, and domain setup. Do not change DNS or recreate external services without need.
- Never put a Worker secret in source, a Pages build variable, an example file containing production values, or browser code.
- Automated and local email tests must use mocks or Wrangler's local simulation. Real outbound email requires explicit authorization.
- A form confirmation may say a message was accepted by the contact service; do not claim delivery to the recipient unless delivery is confirmed.

## 3. Product requirements

The finished site provides:

1. Clear identity, an accurate coming-soon message, and the portfolio/contact actions.
2. The real-time construction-site scene, readable in day, night, and supported weather.
3. Live time and actual available weather for the modeled Colombo site by default, with an explicit optional visitor-location mode and honest freshness/unavailable states.
4. Live, time-lapse, and sandbox modes with clear distinctions between observed and simulated values.
5. A connected five-stage website milestone timeline driven only by the actual website development configuration.
6. Accessible scene settings, responsive layouts, reduced-motion behavior, and a static fallback if WebGL or remote dependencies fail.
7. The existing protected contact form, with direct email as a fallback.

Do not invent milestone percentages, API measurements, completed construction work, or visitor-facing functions that are not implemented.

## 4. Authoritative state and time domains

The state owner for each domain is defined in [STATE_OWNERSHIP.md](STATE_OWNERSHIP.md). In summary:

- `RealTimeClock` is the wall-clock source for the active environment timezone, defaulting to `Asia/Colombo`; pausing visuals never freezes it.
- `SimulationClock` owns time-lapse and sandbox hours. Changing manual time must not advance animation by the same time difference.
- Frame elapsed time, construction-animation elapsed time, and interface transition time are separate domains and use frame-rate-independent updates.
- `WeatherService` and `WeatherCache` own fetched data, retry/fallback behavior, timestamps, and freshness.
- Astronomical values derive from the active mode's date/time and configured coordinates, or session-only visitor coordinates after explicit browser permission.
- Environmental lighting and weather effects derive from one environment snapshot. Scene systems must not independently invent a competing weather or lighting state.
- `developmentStatus.currentPhase` in `src/config.js` owns the real website milestone. Scene animation, environment changes, replay, and resets never write it.

### Environment modes

| Mode | Time source | Weather source | Required label |
| --- | --- | --- | --- |
| Live | Current active-location wall clock (Colombo unless the visitor opts in) | Current provider data, cache, or unavailable state for the active location | Live time; weather freshness shown separately |
| Time-lapse | Configurable simulated day in the active location's timezone | Provider data when available, clearly distinguished from simulated time | Simulated time; actual/cached weather is not called simulated |
| Sandbox | User-selected simulated hour | Explicit manual preset | Manual/simulated time and weather |

If actual weather is unavailable, the interface must not display fallback values as observations. The scene may retain a conservative visual fallback, but its source and uncertainty must remain separate from telemetry.

## 5. Site activity and animation behavior

The following active-location-local schedule is the target policy (Colombo by default). The current implementation does not yet include every interval; see [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

| Local time | Target behavior |
| --- | --- |
| 05:30–08:00 | Preparation and arrivals; no regular lifting or full construction task loops |
| 08:00–12:00 | Regular daytime construction |
| 12:00–13:00 | Reduced activity; light tasks only, no new heavy material movement |
| 13:00–17:30 | Regular daytime construction |
| 17:30–18:30 | Smooth wind-down; finish or settle current visual tasks, stop new crane lifts, turn on site lighting gradually |
| 18:30–05:30 | Site closed; no normal construction, crane lifting, or material delivery; optional quiet security patrol |

Activity eligibility is resolved in this order: global visual pause, site schedule, weather restrictions, task eligibility, then normal task animation. Severe simulated weather suppresses the relevant outdoor and patrol activity. These are illustrative animation rules, not real construction safety guidance.

The construction assembly clock is separate from ambient scene time and advances only during eligible daytime work, scaled by the current activity factor. It stops during site closure, weather restrictions, global pause, and paused time-lapse. A piece already moving when work becomes ineligible settles into its final position; night ambience continues. Development components, including staircase treads and rails, share the construction-stage visibility registry.

The crane now starts lift cycles only during eligible daytime work. At wrap-up or a weather interruption, a latched lift is allowed to settle without starting another cycle; at night the crane remains at standby. Focused tests cover these transitions. The dedicated 05:30–08:00 preparation and 12:00–13:00 reduced-activity intervals remain unimplemented, and worker/task sequencing still requires broader visual verification.

When idle or closed, the crane has no suspended material load; its trolley and empty hook ease to a compact parked position near the tower. This keeps the night scene quiet while avoiding a long, dangling unloaded hook.

Workers must remain distinct and task-specific by role. Crane hooks, cables, and carried materials must remain connected and transitions must not snap, teleport, duplicate, or vanish. Night animations are independent of construction activity and remain restrained.

## 6. Pause, reset, and motion semantics

- **Pause scene:** freeze visual animation and interpolation while keeping interface controls usable and the Live clock accurate. Resume from current real conditions without a catch-up jump.
- **Pause time-lapse:** stop simulated time progression. Site schedule decisions remain based on the paused simulated hour; the separate global scene pause controls whether visual animation is frozen.
- **Reset camera:** change camera state only.
- **Reset simulation:** restore documented simulated scene state only; never change website milestones.
- **Restore defaults:** return preferences to Live, cinematic overview, automatic quality, and the operating-system motion preference.
- Reduced-motion preference disables ambient camera movement and continuous decorative motion, and must respect the OS setting unless the visitor explicitly overrides it.
- Hidden tabs stop expensive rendering. On return, use a fresh Live time and bounded animation delta rather than fast-forwarding.

## 7. Environment and rendering

Use one environment snapshot and one managed renderer loop. Resolve clock, weather, astronomy, site policy, lighting, and activity in a stable order before rendering. Each Three.js property should have one authoritative writer; in particular, fog and shadow eligibility must not be written by competing systems.

Night must be genuinely dark, with readable architecture from restrained moonlight, a navy sky, and warm directional site lighting. Daylight glow must disappear when the sun is below the horizon. Soft procedural clouds, wind-driven rain streaks, fog, wet ground, and light response must follow smoothed environmental state and transition smoothly.

Seasonal decorations remain small, site-appropriate, and date-bounded. A single warm-lit tree may appear beside the site office from December 1 through December 26; it uses no additional dynamic lights or visitor controls and remains static under reduced motion.

The building is the primary subject; the crane should remain recognizable where the viewport allows. Frame against the building and text-safe region rather than the entire terrain. Preserve the existing site composition and avoid excessive effects.

The site should read as an organized, active work zone: define its boundary with temporary mesh fencing, retain a clear vehicle entrance and compact access track, and make safety signage and material staging easy to recognize without competing with the building.

The overview uses aspect-aware framing with smoothed resize adjustment; the crane is deliberately secondary to the building and text-safe area. Rain is rendered as bounded line streaks rather than point sprites, and the same environment snapshot drives both rain and cloud motion. Overview, Aerial, Ground, Structural inspection, and a 390×844 mobile view have been sampled. The default overview now supports bounded drag rotation and wheel/pinch zoom with on-screen zoom/reset controls; browser interaction and additional mobile sizes remain to be verified in [BUG_REGISTER.md](BUG_REGISTER.md).

## 8. Interface and design system

Use the existing charcoal/graphite surfaces, warm ivory text, restrained amber accent, semantic status colors, Inter-based typography, and centralized CSS tokens. Spacing follows a 4px base. Header, hero, connected milestone timeline, settings, weather popover, contact dialog, and footer share one responsive grid and control language.

Desktop composition should approach 40% readable content and 60% scene focal area. Portrait layouts may put the scene above the hero. All controls need accessible names, keyboard operation, visible focus, suitable touch targets, and reduced-motion behavior. Overlays must have consistent dismissal and focus-restoration rules.

Clearly label the milestone line as the website roadmap, distinct from construction animation. Keep the hero actions and roadmap inside the text-safe column, and surface a concise site-activity status derived from the actual shift and weather state; never invent a specific construction task or progress value.

Hero copy uses a brief, one-time staggered word reveal followed by the supporting text. The milestone line draws only to the configured current phase, completed markers appear sequentially, and the current marker breathes gently; never imply numeric or automatic progress. Reduced-motion mode presents settled text and milestone states immediately.

Do not expose nonfunctional controls, extra dashboards, audio, performance panels, or unrelated features.

## 9. Contact integration

Keep the static Pages site and the `personal-website-contact` Worker separate. The Worker accepts only the configured contact route, validates the request, checks rate limits and Turnstile, and sends through the recipient-restricted Cloudflare `EMAIL` binding. The destination and sender are fixed server-side; the visitor address is a validated reply-to only.

Production readiness requires the matching public Turnstile site key in the Pages build and `TURNSTILE_SECRET_KEY` as a Worker secret. Until those owner-controlled values are configured, retain the direct email fallback and do not claim production delivery.

## 10. Performance and reliability

Prefer shared geometry/materials, instancing, bounded particles, few shadow-casting lights, stable adaptive-quality thresholds, and one frame loop. Respect context loss, hidden tabs, API failures, reduced motion, and WebGL failure. Measure before optimizing further or claiming a performance target.

## 11. Verification gates

Each redevelopment phase must identify changes, run relevant automated tests, verify affected browser behavior, check regressions, and record remaining blockers. The three release passes are:

1. Functional behavior and animation state transitions.
2. Cross-system integration and edge cases.
3. Visual, responsive, accessibility, performance, and production-output checks.

Current results and unverified checks are in [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md) and [TEST_MATRIX.md](TEST_MATRIX.md). No phase is complete merely because a feature exists in source.

## 12. Supporting specifications

- [Current system audit](CURRENT_SYSTEM_AUDIT.md)
- [Architecture](ARCHITECTURE.md)
- [State ownership](STATE_OWNERSHIP.md)
- [Behavior specification](BEHAVIOR_SPECIFICATION.md)
- [Environment specification](ENVIRONMENT_SPECIFICATION.md)
- [Animation specification](ANIMATION_SPECIFICATION.md)
- [Design system](DESIGN_SYSTEM.md)
- [User flows](USER_FLOWS.md)
- [Redevelopment plan](REDEVELOPMENT_PLAN.md)
- [Bug register](BUG_REGISTER.md)
- [Decision log](DECISION_LOG.md)
- [Contact setup](CONTACT_SETUP.md)
- [Test matrix](TEST_MATRIX.md)
- [Verification report](VERIFICATION_REPORT.md)
