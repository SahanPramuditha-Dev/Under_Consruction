# Design system

The site uses a single architectural landing-page system, not a game HUD or an environmental dashboard. `styles.css` is the current implementation source. Requirements are governed by [MASTER_SPECIFICATION.md](MASTER_SPECIFICATION.md); visual evidence is in [VERIFICATION_REPORT.md](VERIFICATION_REPORT.md).

## Current tokens

| Group | Current token values |
| --- | --- |
| Text | Primary `#f1f2f4`, secondary `#a6afb9`, muted `#89939d` |
| Surfaces | Background `#101316`, panel `#15181c`, control `#22272d`, hover `#2d343d`, selected `#34322c` |
| Accent/status | Amber `#d4af70`; success `#7da891`; warning `#e5b963`; danger `#e17f72` |
| Borders | `#39414a`, stronger `#515b66` |
| Typography | Inter/system sans stack; optional Instrument Serif display token is present |
| Font weights | 400, 500, 600, 700 |
| Spacing | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px |
| Radius | 8, 10, 16px and pill |
| Icons | 16px and 20px |
| Controls | 44px standard, 36px compact, 40px utility |
| Motion | 140ms fast, 220ms normal, 1.8s scene reveal |
| Breakpoints | 600px mobile, 900px tablet |
| Layers | Scene 0, scrim 1, content 2, popover 10 |
| Shadows | Shared panel and button shadow tokens |

These are observed CSS values, not a claim that every component is fully standardized. Preserve the 4px spacing base and centralize any new tokens rather than adding one-off values. Verify whether the optional display font is used before removing its request.

## Layout and hierarchy

- Keep the header, hero, connected milestone timeline, actions, and footer aligned to one responsive page grid.
- Target roughly 40% of desktop composition for content and 60% for the scene, while retaining readable text-safe space.
- On portrait layouts, reserve a distinct scene region above the content.
- Keep the building legible at night and make it the visual focal point. Recent 390×844 and 1440×900 captures show the building and crane, but the crane still dominates the right-side composition and the repeated distant canopy row reads as stylized blobs; continue refining these instead of treating the camera/vegetation work as complete.
- Use one primary action for the portfolio and a quieter secondary contact action.
- Footer remains concise; do not repeat header or hero information.

## Components and states

Buttons, icon controls, status pills, popovers, tabs, radio cards, toggles, selects, sliders, timeline nodes, and modal states share the same tokens. Every interactive state needs visible hover/pressed/focus/disabled treatment and sufficient contrast. Prefer native selects where they improve keyboard and mobile behavior.

Controls should be at least 44px high where practical; compact header utilities are 40px on desktop and require larger touch targets on small screens. Use semantic HTML, associated labels, live regions only for changing status, keyboard tab patterns, and clear focus restoration.

On mobile, settings and environmental information use viewport-fixed panels. The page header must not establish a transformed containing block for these panels. The settings sheet and weather popover were verified at 390×844 after removing the header's rise transform; both remain within the viewport and retain Escape/outside dismissal.

## Accessibility and motion

The system supports reduced-motion media queries and a persisted scene preference. Default to the operating-system preference until a visitor chooses an override. Do not rely on color alone for status, and keep text contrast stable under all scene lighting because interface content is layered independently of the 3D environment.

## Responsive verification still required

Validate large/standard/narrow desktop, tablet portrait/landscape, mobile portrait/landscape, zoom, dynamic viewport height, safe areas, and open overlays during resizing. Remove unintended clipping/overflow without hiding essential content. See [TEST_MATRIX.md](TEST_MATRIX.md).
