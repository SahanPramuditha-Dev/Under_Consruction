# Animation specification

This file defines the desired animation contract; present behavior and known gaps are recorded in [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

## Time domains

Keep these clocks independent:

1. Real Colombo wall time.
2. Simulated environment time.
3. Scene animation elapsed time.
4. Construction/task elapsed time.
5. UI transition time.

Use elapsed seconds and bounded delta time for animation. A manual time change updates environment targets but must not fast-forward every character, crane, and scene tween. Paused/hidden tabs must not produce uncontrolled catch-up steps.

## Construction phase

`ConstructionTimeline.js` owns the illustrative Planning → Foundation → Development sequence. Its separate elapsed clock advances only during eligible daytime work, respects work-activity and weather restrictions, and stops when the scene or time-lapse is paused. When a shift or weather restriction interrupts an in-progress piece, that piece settles in place; ambient night animation continues independently. Stair treads and rails use the same staged-piece registry so they remain hidden until their development phase. The construction sequence is separate from the website's Planning, Foundation, Development, Refinement, and Launch milestones in `developmentStatus`.

The website milestones are never advanced by scene animation. Construction parts have stable identity and completion state; completed parts do not disappear or duplicate on a later update.

## Site schedule

Use the authoritative schedule in [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md), including preparation, reduced midday activity, wind-down, and night closure. A single schedule/policy result gates normal workers, crane movement, material transport, and security behavior.

- Day tasks are distinct by role and have natural beginning, active, interrupted, and resting transitions.
- Crane lifting is eligible only in the permitted daytime windows; closure leaves the crane idle.
- Wrap-up stops new lifts and eases activity without snapping active visual state.
- Severe simulated weather reduces or suspends outdoor tasks.
- At night, normal construction, material deliveries, and crane lifts remain off. A security patrol may occur when conditions permit.
- When the crane is idle, smoothly park the trolley and retract the unloaded hook; never leave an empty hook hanging at its working height.

## Night events

Night-only animation is independent of construction progress: security patrol and attached flashlight, slow crane beacon, warm office windows with rare interior movement, clouds, wind-responsive vegetation and flag, restrained insects/fireflies, and weather-dependent rain/reflections. Optional vehicle travel must use a continuous road route with arrival/stop/departure states.

Use seeded/injected randomness for reproducible tests. Bound effects and resources; avoid per-frame object allocation, additional shadow-casting lights, synchronized loops, and teleporting. Event intervals should include varied durations and resting periods.

## Transition and accessibility rules

Mode, weather, camera, quality, pause, reset, and sunrise/sunset changes must not restart unrelated animation. Interpolate targets; do not reset transforms between states. On resume, recompute environmental targets and continue only eligible tasks.

Reduced motion removes continuous camera drift and decorative oscillation. Static rendering remains readable and complete. Low quality should reduce cost without removing essential subject visibility or status.
