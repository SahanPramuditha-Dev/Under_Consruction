# Test matrix

**Current acceptance status:** Latest run: 48 automated tests passing. Browser evidence and open checks are in [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md); product requirements are in [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md).

## Current acceptance matrix

| Area | Acceptance criterion | Status |
| --- | --- | --- |
| Core page | Hero, accessible milestone states, portfolio/contact actions remain usable | Browser render observed |
| Time | Colombo wall time remains correct; simulated/manual clocks remain distinct | Unit tests pass; selected live snapshot observed |
| Environment | Night, dawn/day/sunset, clear/cloudy/rain, weather failure, and transitions render coherently | Unit coverage partial; full visual matrix not run |
| Site schedule | Preparation, daytime, reduced midday, wind-down, closure and severe-weather precedence | Current unit coverage passes legacy schedule; new prep/midday behavior is a known implementation gap |
| Workers/crane/night | Day tasks are coordinated; construction assembly is daytime-gated; crane/load continuity; night security is weather-gated | Unit tests pass; a short live-night check showed quiet-site status; transitions and extended animation soak remain unverified |
| Milestones | Five connected stages derive from development configuration and never reset with scene | Construction/timeline tests pass; browser states observed |
| Settings/overlays | Modes, tabs, keyboard, Escape, outside click, focus restore, persistence, reset actions, orbit gestures | Orbit angle/zoom bounds have unit coverage; browser-level gesture flows remain unverified |
| Responsive/accessibility | Desktop through mobile, zoom, safe areas, keyboard, reduced motion, contrast and focus | Not fully verified |
| Contact UI/Worker | Validation, Turnstile failures, retries, acceptance, fixed addresses, safe escaping | Worker tests pass with mocks; browser form not exercised |
| Production contact | Correct Cloudflare secrets, Pages public key, route, restricted binding and actual delivery | Owner blocked; no deployment or real email |
| Performance | Stable frame times/memory across quality tiers, weather and long run | Not measured |
| Build/fallback | Generated output works; CDN/WebGL failure keeps page usable | Build passed in prior implementation task; fallback not re-tested in this phase |

## Automated baseline

`npm test`: 48 passed, 0 failed in the latest run. This Node-based suite does not replace browser, visual, accessibility, or performance tests.

## Historical audit matrix (non-authoritative)

## Automated coverage

| Area | Coverage | Result |
| --- | --- | --- |
| Colombo clock | Timezone formatting and midnight rollover | Pass |
| Solar calculations | Dawn, noon, dusk, and midnight altitude/sunrise/sunset data | Pass in unit tests; visual rendering not checked |
| Site schedule | Day, wrap-up, night, and pre-shift boundaries | Pass |
| Evening activity | Work/load visibility threshold during wrap-up and night | Pass |
| Weather normalization | Open-Meteo and OpenWeather missing-condition behavior | Pass |
| Weather resilience | Retry, stale cache, unavailable state, and in-flight request deduplication | Pass |
| Environment modes | Live, time-lapse, sandbox, simulated/live labeling, and rain activity response | Pass |
| Night scene activity | Dusk/dawn activity ramp, varied patrol states, smooth dawn return, continuous vehicle route, severe-weather suppression | Pass |
| Contact Worker | Origin/content type, validation, payload size, honeypot, rate limit, missing/expired/duplicate Turnstile tokens, hostname/action, Email Sending binding failure, fixed routing, escaped content, confirmed acceptance | Pass with mocked Siteverify and Email Sending bindings |
| Construction timeline | Planning → foundation → development and bounded progress | Pass |
| Architecture guide | Hotspot visibility gates | Pass |
| Root entrypoint | Redirect to maintained source page | Pass |

## Browser and operational coverage

| Scenario | Result | Notes |
| --- | --- | --- |
| Production page at `/` and `/index.html` | Pass | Local built server returned HTTP 200 and current page markup. |
| Desktop appearance | Partial | A prior 1156 × 844 Sandbox view and a post-build live nighttime view were observed. Night lighting and warm office windows rendered; the crane remained a dark silhouette. Settings-driven scenarios were interrupted by active user input. |
| Settings tab transitions and scrolling | Not run | Panel rendered; further interaction was interrupted by active user input. |
| Live midnight, sunrise, midday, and sunset scene appearance | Partial | At 390×844, a live snapshot showed 03:10 Colombo time and “Quiet site · security patrol”; no regular construction activity was visible. Sunrise, midday, sunset, and a timed night soak were not verified in the browser. |
| Clear, cloudy, and rainy nighttime behavior | Not run | Weather-dependent state and schedule logic have unit coverage; visual weather scenarios were not reached. |
| Live weather refresh and API outage UI | Not run | Failure and cache paths have unit coverage only. |
| Contact modal, Turnstile, loading, success, and client-side error states | Not run | No real or test form submission was made. |
| Mobile, tablet, and narrow-screen layout sweep | Not run | No separate viewport matrix was completed. |
| Keyboard, focus restoration, Escape, reduced motion, and screen reader behavior | Not run | No end-to-end accessibility session was completed. |
| Console/network errors | Not run | Browser console was not inspected. |
| Cross-browser compatibility | Not run | No second browser engine was tested. |
| Long-running simulation, FPS, and memory | Not run | No extended soak or performance instrumentation was completed. |
| Cloudflare Worker deployment | Not run | Production credentials and deployment were intentionally not used. |

Use `TEST_RESULTS.md` for the exact final command outcomes.
