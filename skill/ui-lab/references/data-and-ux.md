# Data and UX checks: which chart, and the small rules that bite

Read when a page shows data (dashboards, reports, stats) or at Gate 5 for web UX slips. Ideas collected from public chart-choice and UX-rule sets (MIT-licensed lists studied, rewritten here).

## Which chart

| The question | Use | Do not use when |
|---|---|---|
| How did it change over time | line (area if volume matters) | fewer than 4 points (use a stat); more than 6 series |
| Which is bigger | horizontal bar (sorted) | more than 15 categories (use a table); parts of a whole |
| What share of a whole | stacked bar or a single big number; pie or donut only for 2 to 4 slices | more than 5 slices; slices under 5 percent apart |
| Does X move with Y | scatter | categorical axes; fewer than 20 points |
| Where is it intense | heat map (needs a legend and numbers on hover) | fewer than 20 cells; exact values needed |
| Progress against a target | bullet chart or a bar with a target line | no target exists |
| Drop-off through steps | funnel as a bar list | steps are not sequential |
| Additive changes | waterfall | more than 12 bars; non-additive |
| Spread | box plot (histogram for lay audiences) | fewer than 20 points per group |
| Flow between nodes | Sankey | loops; fewer than 3 pairs; phones |
| Many KPIs at once | a table with a sparkline column | gauges in a grid |

Always: sorted, direct labels instead of a legend where there is room, zero baseline for bars, one colour for one series, a text or table alternative, axes labelled with units, the source and date under the chart, and the headline states the finding ("Crew availability caused 26% of delay minutes").

## Web UX rules that cost reviews

- **Sticky header** offsets anchor targets (`scroll-margin-top`) and the first section (`padding-top`), so nothing hides under it.
- **z-index** from a short scale (10, 20, 30, 50); no 9999.
- **No content jumping:** reserve space (width, height or `aspect-ratio`) for images, embeds and async regions.
- **Smooth scroll** only with `prefers-reduced-motion` respected.
- **Viewport meta** present; no horizontal scroll at 375; `min-width: 0` on flex and grid children that hold long text.
- **Touch:** 44 px targets with 8 px gaps; hover is never the only way to reach anything.
- **Forms:** labels always visible, `autocomplete` and the right `type` and `inputmode`, errors beside the field, submit disabled only while submitting.
- **Feedback:** every action answers within 100 ms (pressed state), longer work shows progress, success and failure are both stated.
- **Images:** `alt` that says what it shows or empty if decorative; dimensions set; lazy-load below the fold.
- **Links vs buttons:** navigation is a link, an action is a button; no `onclick` on a div.
