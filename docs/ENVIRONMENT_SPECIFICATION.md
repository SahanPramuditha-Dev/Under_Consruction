# Environment specification

This specification supplements [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md). It distinguishes desired behavior from current implementation evidence in [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

## Inputs and ownership

- Default location: `environmentConfig.location` (`Colombo, Sri Lanka`, coordinates in `src/config.js`, timezone `Asia/Colombo`). Visitors can opt into session-only coordinates and device timezone through the explicit location control.
- Mode and smoothed environment: `EnvironmentController`.
- Live wall clock: `RealTimeClock`.
- Time-lapse/sandbox hour: `SimulationClock`.
- Weather provider data, cache, retry, and freshness: `WeatherService` and `WeatherCache`.
- Solar/lunar position and sunrise/sunset: `AstronomicalSystem`, using SunCalc when the CDN module loads and an internal fallback otherwise.
- Visual rendering: `DayNightSystem`, `CloudSystem`, `RainSystem`, `WindSystem`, and `AtmosphericSystem`; these consume a snapshot and must not invent independent telemetry.

## Mode contract

| Mode | Clock | Weather | Environmental presentation |
| --- | --- | --- | --- |
| `LIVE` | Current active-location wall time (Colombo by default) | Provider/cache/unavailable for the active location | Always distinguish live, cached, stale, and unavailable |
| `TIME_LAPSE` | Simulated day in the active location's timezone, speed, and pause | Provider/cache/unavailable in the existing design | Label the clock simulated and weather by its actual freshness |
| `SANDBOX` | Manually selected hour | Manual preset | Label time and weather as manual/simulated |

Changing modes preserves scene resources and the configured website milestone. Live time remains wall-clock time if the scene is paused.

Geolocation is requested only after the visitor activates “Use my location.” The site requests a fresh browser fix, then updates live weather, the clock timezone, astronomical coordinates, and scene lighting; it is never requested on page load. The site does not persist visitor coordinates. Location denial, errors, insecure contexts, or unsupported browsers retain the Colombo default and provide actionable status guidance; the visitor can explicitly switch back.

## Weather normalization and fallback

Normalize units and provider conditions before the scene reads them. Missing measurements remain unavailable in telemetry; no missing condition may be reported as Clear. Keep fetched time and freshness attached to the record.

When there is no provider data, current code uses conservative visual defaults for wind, cloud cover, visibility, and precipitation so the scene can still render. Those defaults are not observations and must not be copied into the live weather panel. If that distinction cannot be maintained, prefer neutral visual defaults and an explicit unavailable status.

Time-lapse intentionally retains provider weather when available; simulated time must not make live weather appear simulated. Sandbox presets are authored simulation values and never claim to be real weather.

## Target resolution and render order

For each active update:

1. Advance the applicable clock using bounded delta time.
2. Resolve a weather record and freshness.
3. Compute astronomy for the active time domain.
4. Build one immutable or read-only environment snapshot.
5. Smooth target cloud, precipitation, wind, visibility, wetness, and overcast/fog factors.
6. Resolve site schedule and weather restrictions.
7. Apply lighting/sky/fog/material targets once, then update bounded cloud, rain, wind, ground, and night effects.
8. Render once.

Sun altitude determines direct sunlight and day/night blend. Moon position/illumination and cloud cover influence moonlight. Artificial lights are deliberately bounded and should not rely on making the night sky bright. Fog color follows the sky horizon; weather visibility controls fog distance/density. Wetness dries gradually after rain ends.

## Single-writer requirement

The current implementation has `DayNightSystem` and `AtmosphericSystem` both write `sun.castShadow`. Resolve this before broader lighting refinements: solar altitude and weather should be inputs to one shadow-eligibility decision. Fog color belongs to the sky/environment target stage; weather systems may provide density/distance, but not a competing color. Site-light intensity has one owner.

## Failure behavior

- Weather failure is not a site failure: retain page content, show cached/stale data if available, otherwise show unavailable.
- A failed SunCalc import uses the internal astronomy fallback; the page must not temporarily show a false daytime state while loading.
- WebGL or Three.js initialization failure keeps the semantic page and contact path available with the static fallback.
- Reduced motion and global visual pause preserve accurate Live time and accessible controls.
