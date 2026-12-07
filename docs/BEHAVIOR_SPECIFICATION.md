# Behavior specification

**Authority:** [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md). The sections below define the required behavior; current implementation evidence is in [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

## Time, modes, and schedule

Live mode defaults to Colombo's wall time and honestly labeled provider/cache/unavailable weather. A visitor may explicitly choose “Use my location”; only then does the browser request geolocation permission and update live time, weather, astronomy, and scene lighting to the visitor's coordinates and device timezone. The request uses a fresh browser fix rather than a cached position. Coordinates are sent to the configured weather provider and to BigDataCloud for city/locality lookup; they are not stored by this site. A failed locality lookup leaves device location active with a generic label and an explanatory message. Denial or geolocation failure leaves Colombo active and explains the likely permission or device issue; the visitor can switch back at any time. Time-lapse uses a simulated clock in the active location's timezone and separately labeled provider weather. Sandbox uses a manual time and weather preset. A manual time change updates environment targets but never fast-forwards animation.

The target work schedule is 05:30–08:00 preparation/arrivals; 08:00–12:00 normal work; 12:00–13:00 reduced light activity; 13:00–17:30 normal work; 17:30–18:30 wind-down; 18:30–05:30 site closure. During closure there is no regular construction, crane lift, or material delivery; a quiet security patrol may occur when conditions permit. Severe simulated weather restricts outdoor animation. These are illustrative scene rules, not safety advice.

## Construction, environment, and controls

- The default scene opens at a settled framing view. A visitor may replay the illustrative Planning → Foundation → Framing sequence during eligible daytime site work. Replay, workers, crane, and deliveries share schedule and weather eligibility; replay pauses in place when work is restricted, resumes when conditions permit, and can be skipped to framing. The sequence is separate from real website milestones configured in `src/config.js`. Scene, camera, environment, and simulation resets never write website milestones.
- Worker roles, equipment, and carried materials use distinct state transitions. Crane lifts stop during closure. Movement must be continuous, attached, grounded, bounded, and interruptible without snapping or duplication.
- Day/night, sky, fog, cloud, rainfall, wind, wetness, and artificial light derive from one environment snapshot. Missing weather remains unavailable in telemetry. No scene fallback is presented as an observation.
- Global scene pause freezes visual updates but not the Live clock. Time-lapse pause freezes simulated time. Reduced motion disables continuous decorative motion; hidden tabs resume without catch-up jumps.
- Reset camera, reset simulation, and restore defaults remain distinct and never alter website development status.
- Settings, weather popover, architecture guide, and contact dialog coordinate Escape, outside-click, and focus restoration. The contact dialog is modal and takes precedence.
- Contact success is shown only after the Worker returns an accepted result following Email Sending acceptance; this does not assert final mailbox delivery. Direct email remains available.

## Current known deviations

The current shift policy lacks preparation and reduced-midday intervals. Environmental shadow eligibility and scene-local weather state have duplicate writers/paths. Browser console, full responsive/accessibility matrix, extended animation soak, and performance measurements are incomplete. Track remediation in [BUG_REGISTER.md](BUG_REGISTER.md) and [REDEVELOPMENT_PLAN.md](REDEVELOPMENT_PLAN.md).

## Historical implementation snapshot (non-authoritative)

The following notes describe an earlier implementation snapshot and are retained for context only. They are not current status or normative requirements.

## Time, weather, and activity

- **Live:** `RealTimeClock` reads the current time in the active environment timezone (`Asia/Colombo` by default). `AstronomicalSystem` supplies sun/moon data for the active coordinates. The weather service fetches current provider data and may display cached/stale values; unavailable fields remain labeled unavailable.
- **Time-lapse:** `SimulationClock` advances the simulated day in the active location's timezone using `environmentConfig.timeLapse` and the selected speed. Weather remains provider-derived when available; the UI distinguishes simulated time from live weather.
- **Sandbox:** the user selects a manual hour and a named weather preset. The UI labels these values manual/simulated.
- The scene interpolates weather state over time. Rain, cloud cover, visibility/fog, and ground wetness consume the normalized weather state. Wind affects clouds, rain, tree and grass instances, the site pennant, and the puddle surface response.

## Site shift

| Active location local time (Colombo by default) | Behavior |
| --- | --- |
| 08:00–17:30 | Normal construction activity. |
| 17:30–18:30 | Activity eases down; crane/material loads remain visible while the work factor is active. |
| 18:30–05:30 | No normal crew tasks or crane lifting. A supervisor/security patrol may remain in suitable weather. |
| 05:30–08:00 | Site closed before the day shift. |

Rain and storm factors reduce or suspend outdoor activity. The shift state is evaluated from the selected environment clock.

## Nighttime visitor animation

- Normal construction workers, material handling, and crane lifting remain disabled throughout the night closure.
- `NightSceneActivity` gives the supervisor a perimeter route with variable walking, turning, inspection, and resting intervals. A flashlight is attached to the supervisor's hand; heavy rain and storms suppress patrol.
- The night-activity factor eases in after 18:30 and tapers through the 05:30–08:00 pre-shift period. The guard returns to the site entrance before the day shift.
- One patrol vehicle follows a continuous road path, uses forward/rear lights while moving, pauses at the site, and leaves before daytime activity. Vehicle events are delayed and spaced apart.
- Office-window light varies subtly, with occasional movement inside. Fireflies and floodlight insects use bounded point sets; the crane beacon keeps a slow night signal.
- Clouds and astronomical moonlight continue to respond to weather. Existing rain particles remain bounded; puddle ripples appear only while rain and ground wetness are present, and wet-surface highlights remain subtle.
- Vegetation and the pennant use shared, instanced geometry and update at up to 30 Hz. Pause and reduced-motion stop the new animation updates; the simulation does not introduce additional shadow-casting lights.

## Construction and website milestones

- The illustrative construction sequence starts with planning, advances to foundation, then development. The early scene timings are defined in `ConstructionTimeline.js`.
- The website milestone timeline is a separate configuration in `src/config.js`. Scene animation, environment resets, and camera resets do not change the website milestone.
- Worker roles, crane motion, and material handling are animated in `scene.js`; this is not a dependency-based project scheduler.

## Scene settings and accessibility

- Settings are grouped into Environment, Scene, and Display tabs.
- Preferences are validated and persisted in local storage under `construction-site-settings-v1`.
- Camera modes, construction/blueprint/structure views, graphics quality, dynamic shadows, environmental effects, ambient camera movement, and reduced motion are implemented controls.
- The default overview supports drag-to-orbit and wheel or two-finger pinch zoom; on-screen controls provide zoom and reset. Free orbit keeps manual control without ambient drift, with eased distance and elevation limits.
- Scene pause freezes the visual simulation; Live local time is still read from the real clock.
- Reset camera, reset simulation, and restore defaults are separate actions. Restoring settings does not reset website milestones.
- Browser-level keyboard, focus, touch, reduced-motion, and responsive behavior still need verification; see the test matrix.

## Contact

- The contact dialog retains a direct `mailto:` fallback.
- The browser form uses a public Turnstile site key; provider secrets are intended to remain Worker secrets.
- The Worker validates the request, checks the honeypot and rate limit, verifies Turnstile, and reports acceptance only after Cloudflare Email Sending returns a message ID.
- The recipient and sender are fixed by Worker configuration and binding restrictions. The visitor email is used only as the validated reply-to address.
- Official Turnstile test keys and a mocked Email Sending binding are used for local and automated tests; no test email is delivered remotely.
- The production public site key and Worker secret still require owner configuration before the contact endpoint is production-ready.
