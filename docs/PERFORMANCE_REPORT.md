# Performance report

**Current status:** no quantitative performance measurements have been taken. This report is evidence context, not a performance sign-off. See [CURRENT_SYSTEM_AUDIT.md](CURRENT_SYSTEM_AUDIT.md) and [TEST_MATRIX.md](TEST_MATRIX.md).

## Measurement status

No quantitative performance result is available from this audit. FPS, frame time, GPU time, memory, network transfer, startup time, mobile-device performance, and long-duration behavior were not measured. The shared preview was used only for a brief visual observation.

## Implemented mechanisms (source inspection)

- One Three.js renderer and animation loop update the scene.
- Device pixel ratio is capped at initialization; quality presets set renderer pixel ratio and shadow-map resolution. Mobile rendering is capped separately.
- Automatic quality responds to sustained frame-rate windows; dynamic shadows and environmental effects can be disabled.
- Rain uses a bounded point pool (350 points on detected low-power devices, otherwise 1,200).
- Trees, trunks, and perimeter grass remain instanced. Wind updates their 400 instance transforms at up to 30 Hz; the site pennant uses a small deforming mesh.
- Night insects and fireflies use two bounded point sets (8 and 10 points). Puddle ripples reuse one ring geometry across eight lightweight meshes.
- The guard flashlight and patrol vehicle use non-shadow-casting spotlights; no new shadow maps, meshes, or particle objects are created per frame.
- Cloud drift, moonlight, and the bounded rain pool continue to use the existing render/update loop.
- Hidden tabs stop scheduling animation frames; reduced-motion mode avoids continuous animation.
- The build emits a static `dist/` directory and does not bundle Three.js or web fonts; both are loaded from external CDNs.

These are implementation details, not measured evidence that the scene meets a performance target.

## Observed risks and follow-up

- The observed desktop frame clips the house/crane, so camera fitting should be improved without fitting the full terrain.
- Vegetation is still stylized and repetitive; wind response improves motion, not the underlying foliage models.
- The new 30 Hz instanced sway and night effects have not been profiled on a low-power device. Measure CPU/GPU frame time before increasing particle counts or adding lights.
- Procedural materials are generated through canvas textures, and many scene meshes are updated during animation. Profile CPU/GPU cost before increasing scene detail.
- External module/font availability and slow-network behavior were not tested during this audit.

## Recommended measurement procedure

1. Capture browser performance traces for low, automatic, and high quality on desktop and a representative mobile device.
2. Record steady-state FPS/frame-time percentiles, startup/first-render time, memory trend, and behavior after a 10-minute run.
3. Repeat with clear, heavy rain, and reduced motion; confirm hidden-tab pause and return behavior.
4. Optimize only against observed bottlenecks, then rerun the same measurements and visual regression checks.
