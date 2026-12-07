# Animation specification

This file defines the desired animation contract; present behavior and known gaps are recorded in [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md).

## Time domains

Keep these clocks independent:

1. Real wall time in the active environment timezone (Asia/Colombo by default).
2. Simulated environment time.
3. Scene animation elapsed time.
4. Construction/task elapsed time.
5. UI transition time.

Use elapsed seconds and bounded delta time for animation. A manual time change updates environment targets but must not fast-forward every character, crane, and scene tween. Paused/hidden tabs must not produce uncontrolled catch-up steps.

## Construction phase

`ConstructionTimeline.js` owns the illustrative Planning → Foundation → Development sequence. The default scene opens on a settled framing view that reflects current live time and weather. Visitors may start a clearly labeled build replay during eligible daytime work; it advances only when the same schedule and weather policy permits workers and crane activity. If conditions change, replay progress pauses in place and can resume when work is eligible or be skipped to framing. Scene/time-lapse pause and reduced-motion preferences are respected. Stair treads and rails use the same staged-piece registry so they remain hidden until their development phase. The construction sequence is separate from the website's Planning, Foundation, Development, Refinement, and Launch milestones in `developmentStatus`.

The website milestones are never advanced by scene animation. Construction parts have stable identity and completion state; completed parts do not disappear or duplicate on a later update.

## Site schedule

Use the authoritative schedule in [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md), including preparation, reduced midday activity, wind-down, and night closure. A single schedule/policy result gates normal workers, crane movement, material transport, and security behavior.

- Day tasks are distinct by role and have natural beginning, active, interrupted, and resting transitions.
- The illustrative build includes staged roof sheathing with a small staggered shingle area, ridge/eave finishing, a gutter and downspout, upper-floor edge protection, a partially clad facade, flashed windows, an entry threshold, and visible electrical service rough-in. The framing worker cycles through measuring, marking, fastening, and alignment checks at the active wall.
- House-adjacent details include staged foundation anchors, a temporary timber entry ramp, a gravel drainage run with cleanouts, a nearby power distribution box and cable reel, and scaffold access with toe boards. Keep access routes clear of stored materials and active equipment.
- Worker models show role-appropriate PPE and equipment: reflective vest panels, eye protection, knee pads, gloves, steel-toe boots, helmet lamps, a supervisor radio/clipboard, and tool pouches. The material handler carries a strapped timber bundle. The crane cab has a visible operator; a grooved hoist drum, marked counterweights, multiple hoist falls, hook-block warning marks, rigging and guide lines, and jib-tip markers make lifting hardware legible.
- Workers stay on the slab or active work area; material deliveries travel from the laydown stack through the entrance to an interior drop-off.
- Crane lifting is eligible only in the permitted daytime windows; closure leaves the crane idle.
- Daytime crane lifts and worker task cycles recur frequently enough to read as active, with clear short pauses rather than long idle stretches.
- Wrap-up stops new lifts and eases activity without snapping active visual state.
- Severe simulated weather reduces or suspends outdoor tasks.
- Severe weather sends the active daytime crew along clear routes to the existing site office, with staggered entry and a distinct waiting position for each worker. The office door opens as a worker approaches the aligned threshold and closes after the entrance clears; return routes use the same doorway. The office window and light indicate occupancy. When the weather clears, workers walk back to their current role positions only when the work schedule permits; otherwise they remain sheltered. Light rain continues to use the reduced-activity routine, and night-watch behavior remains separate.
- At night, normal construction, material deliveries, and crane lifts remain off. A security patrol may occur when conditions permit.
- When the crane is idle, smoothly park the trolley and retract the unloaded hook; never leave an empty hook hanging at its working height.

## Night events

Night-only animation is independent of construction progress: security patrol and attached flashlight, slow crane beacon, warm office windows with rare interior movement, clouds, wind-responsive vegetation and flag, restrained insects/fireflies, and weather-dependent rain/reflections. Optional vehicle travel must use a continuous road route with arrival/stop/departure states.

Use seeded/injected randomness for reproducible tests. Bound effects and resources; avoid per-frame object allocation, additional shadow-casting lights, synchronized loops, and teleporting. Event intervals should include varied durations and resting periods.

## Transition and accessibility rules

Mode, weather, camera, quality, pause, reset, and sunrise/sunset changes must not restart unrelated animation. Interpolate targets; do not reset transforms between states. On resume, recompute environmental targets and continue only eligible tasks.

Reduced motion removes continuous camera drift and decorative oscillation. Static rendering remains readable and complete. Low quality should reduce cost without removing essential subject visibility or status.
