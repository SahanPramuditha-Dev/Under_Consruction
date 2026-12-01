# User flows

This document defines the small set of primary visitor journeys. The master rules are in [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md).

## 1. Arrive and understand

1. Semantic page content appears immediately.
2. The visitor sees the development status, concise heading/description, current website milestone, primary portfolio action, and secondary contact action.
3. The 3D scene becomes visible when ready. If WebGL or a remote module fails, content/actions remain available with a static scene fallback.

## 2. Read environmental status

1. The collapsed header indicator states Live/weather freshness or the active simulated mode.
2. Opening it reveals the reference location, local/simulated time, available weather measurements, sunrise/sunset, last update, and simulated site activity.
3. Missing values are labeled unavailable; no placeholder is shown as a live observation.
4. Outside click or Escape closes the popover.

## 3. Adjust the environment or scene

1. Open Scene settings; focus moves into the active tab.
2. Choose Live, time-lapse, or sandbox. Only relevant time/weather controls appear.
3. Time-lapse allows speed and pause/resume; sandbox allows manual time and weather.
4. Scene settings select supported camera/view/quality/effect preferences; unavailable features are not presented as controls.
5. Reset camera affects camera only; reset simulation affects simulated scene state; restore defaults returns to Live, overview, automatic quality, and OS motion preference.
6. Escape/outside click closes settings and restores focus. Opening a conflicting overlay closes the previous non-modal overlay.

## 4. Pause and resume

- Header “Pause scene” freezes scene visuals; controls and Live time remain usable/correct.
- Time-lapse pause freezes the simulated clock, not the independent Live wall clock.
- Resume re-evaluates current state and avoids an uncontrolled animation catch-up.

## 5. Contact

1. “Get in touch” opens the modal without leaving the page; the trigger remains a `mailto:` fallback if modal/service support is unavailable.
2. The visitor enters name, email, category, message, and completes Turnstile.
3. Submitting disables duplicates and announces progress.
4. Worker validation, origin/rate-limit checks, and Turnstile precede the fixed-recipient Email Sending call.
5. Acceptance shows success only after the backend confirms it; errors expose retry and direct-email fallback.
6. Close button, backdrop, or Escape closes the modal and returns focus to the trigger.

## 6. Optional architecture guide

The guide is an optional progressive enhancement in Scene settings. It can be entered/exited accessibly and explains existing scene elements without modifying the construction sequence or milestone state. It must not be required to understand the page.
