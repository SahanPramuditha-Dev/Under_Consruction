# State ownership

This matrix defines the intended single source of truth. Current implementation gaps are called out explicitly; see [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

| State domain | Authoritative owner | Consumers / projections | Rule |
| --- | --- | --- | --- |
| Website milestone | `developmentStatus` in `src/config.js` | `src/main.js` timeline | Scene progress and reset actions never write it |
| Environment mode | `EnvironmentController` | Settings, environment snapshot, scene | Only `LIVE`, `TIME_LAPSE`, and `SANDBOX` are valid |
| Environment location | `environmentConfig.location` plus explicit session choice in `EnvironmentController` | Real clock, weather request, astronomy, telemetry, scene | Colombo is the default; visitor coordinates are requested on explicit action and never persisted by the site |
| Live time | `RealTimeClock` | Environment snapshot, telemetry, astronomy | Reads the active location's wall clock (default `Asia/Colombo`); never paused |
| Simulated time and speed | `SimulationClock` owned by `EnvironmentController` | Snapshot, astronomy, activity policy | Used only for time-lapse/sandbox; manual changes do not advance animation |
| Weather data and freshness | `WeatherService` + `WeatherCache` | Environment snapshot, telemetry | Provider data, cached/stale data, unavailable, and manual presets remain distinguishable |
| Astronomical data | `AstronomicalSystem` | Environment snapshot and day/night renderer | Derived from the active mode's time and active location coordinates |
| Smoothed weather/environment | `EnvironmentController.current` | Environment visual systems | Derived values; not an independent editable source |
| Environmental rendering targets | Proposed `EnvironmentResolver` seam; currently split between `EnvironmentController`, `DayNightSystem`, and `AtmosphericSystem` | Sky, fog, lights, ground, rain, clouds | Consolidate target calculation and ensure one writer per Three.js property |
| Site schedule and weather eligibility | Proposed shared site-activity policy; currently `SiteActivityController` plus `NightSceneActivity` | Worker, crane, delivery, patrol | One policy must govern site closure and transition windows |
| Construction-animation elapsed time and visual stage | `scene.js` runtime plus `ConstructionTimeline.js` | Planning/foundation/development geometry | Independent of actual website milestones and environment clock |
| Worker and task state | `scene.js` worker/task records | Character poses, tools, activity label | Stable role/task ownership; no duplicate per-frame policy |
| Crane and carried load | `scene.js` crane choreography | Hook, cable, material bundle, activity label | One crane state machine; no lifting during closure |
| Night event state | `NightSceneActivity` | Guard, patrol vehicle, office activity | Independent of normal construction; schedule follows shared site policy |
| Camera and view mode | `scene.js` | Renderer and settings UI | Manual camera actions suspend competing ambient camera movement |
| Quality and visual preferences | `SettingsPanel` persisted under `construction-site-settings-v1` | `main.js` callbacks and scene controls | Validated values only; settings do not mutate milestones |
| Pause state | Separate environment-time and scene-visual state | Settings, header controls, render loop | Time-lapse pause is not global scene pause |
| Overlay state | Native dialog/details plus `main.js` coordinator | Focus, pointer, Escape behavior | One overlay stack policy; modal contact dialog takes precedence |
| Contact submission | `ContactForm` client; Worker validation and Email binding server-side | Contact dialog and email delivery | UI success only after Worker acceptance; secrets remain server-side |

## Intended state flow

```mermaid
flowchart LR
  Settings[Validated visitor preferences] --> Mode[EnvironmentController mode]
  Live[RealTimeClock] --> Snapshot[Environment snapshot]
  Sim[SimulationClock] --> Snapshot
  Weather[WeatherService and cache] --> Snapshot
  Astro[AstronomicalSystem] --> Snapshot
  Mode --> Snapshot
  Snapshot --> Policy[Site activity policy]
  Snapshot --> Targets[Environmental target resolution]
  Policy --> Tasks[Worker, crane, night task eligibility]
  Targets --> RenderSystems[Lighting, sky, fog, rain, clouds, wind, ground]
  Tasks --> RenderSystems
  Timeline[ConstructionTimeline elapsed] --> RenderSystems
  RenderSystems --> Renderer[Single scene render loop]
  Snapshot --> Telemetry[Read-only telemetry UI]
  Milestones[developmentStatus config] --> TimelineUI[Website milestone UI]
  Contact[Contact form state] --> Worker[Protected Worker endpoint]
```

The current implementation is close to this shape but still has duplicate shadow writes, a parallel scene-local weather path, and duplicated night/activity schedule calculations. Those are consolidation work, not permission to replace the application or introduce an unnecessary state-management framework.
