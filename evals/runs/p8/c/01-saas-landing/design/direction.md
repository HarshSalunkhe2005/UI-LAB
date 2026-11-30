# Direction

## Gate 2
| Axis | Default I would have built | Matches | Chosen | Reason |
|---|---|---|---|---|
| Ground | near-black or warm cream, glow | A1, B1, B12 | cool white with one saturated ultramarine colour field and one black band | PMs read this on screen at a desk; sections alternate ground for rhythm |
| Type voice | Inter + serif italic accent | A10, B1 | Schibsted Grotesk (display+text, tabular nums) with Newsreader only for customers' own words | the product's raw material is customer speech; two voices = two jobs |
| Layout grammar | centred hero, 3 cards, bento, middle plan scaled | A4, A11, B6, B9 | visible 12-col grid, ruled tables, split before/after, plain ruled pricing columns | clarity-as-pitch |
| Accent | purple/blue gradient on buttons | A1 | one flat ultramarine, used for action and the explorer field | one meaning |
| Motion | fade-up on every block | A9 | none, except bars growing in the digest explorer (transform) | motion only explains a recount |

**Rolls:** family roll 5630 mod 6 = 2 (Machine and Signal); ground roll 5180 mod 4 = 0 (light neutral).
Family 2 skipped: Technical Dark / CRT / BBS are for developer audiences, Departures Board needs timetable data; none fits PMs. Family 3 is the next: **Candidate A = World 7 Swiss Grid and Data Poster** (clarity and trust as the pitch, a giant statistic is earned). Family 4 skipped (Soft Playful is consumer, others do not fit). Family 5: **Candidate B = World 24 Explorable Explainer** (figure you can pick up).
Chosen: World 7 as the identity, borrowing World 24's idea that the figure is the argument (every number opens). Ground 0 is on the World 7 Grounds line; used light neutral (cool white), not warm.
Axes changed: 5 of 5. Section D checked: accent is not vermilion; no mono data voice; no ledger metaphor with hairlines everywhere (rules are heavy, sections change form).

**Boldest element on the first screen:** the 1,847 -> 5 figure at ~136px.
**Rhythm changes:** white hero -> grey split -> white steps -> full ultramarine explorer -> white feature table -> black proof -> white pricing -> grey FAQ -> black close. Scale jumps from 136px figure to 16px table text.
**Swap test:** replace Relay with a competitor: the ticket quotes, the 1,847 -> 5 figure and the click-through counts are the product's; they would all change.

## Gate 3
- **Name:** The Monday Poster. A conference poster that opens.
- **Signature:** ranked asks you can open to the real tickets, recounted by segment.
- **Fonts:** Schibsted Grotesk 400/600/800 (Google Fonts), Newsreader 400 for quoted customer text.
- **Refusals:** 1. no gradients, glows, shadows or rounded corners. 2. no second accent colour. 3. no testimonial or number without a person, unit or outcome.
- **Patterns adapted:** pricing-plain (plans named by audience, billing toggle as radios), faq-details (native details).
```css
:root{
 --surface:#fafbfd; --surface-raised:#eef0f5; --ink:#0b0d12; --ink-muted:#4a4f5c;
 --accent:#2332e0; --accent-ink:#ffffff; --border:#0b0d12;
 --step--1:.8125rem; --step-0:1.0625rem; --step-1:1.5rem; --step-2:2.5rem; --step-3:clamp(2.25rem,5vw,4.5rem); --step-4:clamp(4.5rem,9vw,8.5rem);
 --space-1:4px;--space-2:8px;--space-3:16px;--space-4:24px;--space-5:48px;--space-6:96px;
 --radius:0; --dur-fast:120ms; --dur:300ms; --ease:cubic-bezier(.2,.7,.2,1);
}
```
Contrast: ink on surface 18:1; ink-muted on surface ~8:1; white on accent ~7.6:1.
