# Web research, 30 Nov 2026

Purpose: find what separates a page that reads as designed from one that reads as generated, and turn it into skill upgrades. Everything below is paraphrased. Nothing is copied: no code, no assets, no long quotes. These are observations about patterns; the pages studied belong to their authors.

## What was and was not reachable

| Source type | Result |
|---|---|
| Written design articles and catalogues | Read in full by fetch: see the sources below |
| GitHub repos (READMEs) | Read: VoltAgent/awesome-design-md, alexpate/awesome-design-systems, darelova/Awesome-Design-Resources-List |
| Awwwards, Godly, Siteinspire | Search returned only listing pages and the awards process, no usable trend write-up. Not used as evidence. |
| YouTube design breakdowns | Search surfaced no usable video pages. Not used as evidence. |
| Instagram, Dribbble | Not reachable by the tools available here (login walls). Not used as evidence. |
| Two pages | Indie Hackers returned 403; the Mintlify anti-pattern page returned 410. Skipped. |

So the evidence is written practitioner material and repo READMEs, mostly opinion rather than measurement. Where a claim is a vendor's own promotion, it is marked.

## Sources

- S1 https://www.saasframe.io/blog/10-saas-landing-page-trends-for-2026-with-real-examples (trend essay, vendor of a page gallery)
- S2 https://www.framer.com/ja/blog/tech-website-design-examples/ (Framer's own gallery, vendor)
- S3 https://swipepages.com/blog/12-best-saas-landing-page-examples-of-2026/ (landing-page-builder vendor, promotional)
- S4 https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
- S5 https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list
- S6 https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh
- S7 https://raw.githubusercontent.com/referodesign/refero_skill/f78b4eccf112d7a179b92afeafdd7e8684560ac2/references/anti-ai-slop.md
- S8 https://github.com/VoltAgent/awesome-design-md (MIT; nine-section DESIGN.md template per brand)
- S9 https://github.com/alexpate/awesome-design-systems (Unlicense list; about 150 systems)
- S10 https://github.com/darelova/Awesome-Design-Resources-List (GPL-3.0 list)

## Findings

### 1. What the better 2026 SaaS pages do (S1, S2, S3)

1. **The hero shows the product doing its job**, not a tagline over an abstract graphic. Examples described: input going in and analysis coming out (S2, Primefold), chat bubbles showing the product answering inside its own UI (S3, Era), real code and dashboard graphs instead of illustration (S3, Nightwatch).
2. **A short interactive or clickable product view sits at or just below the hero**, usable without signing up (S1; S2, Billow's "cockpit").
3. **The page answers the buyer's biggest objection early and in plain words**, for example that nothing needs replacing (S2, KLYRO).
4. **Proof is specific**: a precise user count, a named customer with a metric, a third-party source on a chart (S2, S3). One reviewer flagged the source line as too small to read (S3, Wrike): proof that cannot be read does not count.
5. **Pricing logic is shown, not asserted**: competitor costs stacked beside the product's own price (S3, Betterstack); every supported pricing model listed so a buyer can map it to their own practice (S2, UGC Hourly).
6. **Expectation timelines** ("Day 0 to Day 7") set what the first week looks like (S3, Amie).
7. **Capabilities are written as concrete jobs** (change a subscription, chase a shipping delay), not as abstract nouns (S2, Lookfor).
8. **Split-screen sections give equal weight** to problem and solution, or before and after (S1).
9. **Navigation is minimal with one persistent primary action** (S1).
10. **Motion demonstrates**: a hero animation that shows a workflow earns its place; one that only decorates does not (S1). A pause control on autoplaying heroes is called out as an accessibility detail (S2).
11. **Faint logos on dark grounds, very small buttons, long grey text blocks and pricing tables that need sideways scrolling on phones** are the faults the reviewers named most (S3).

Caution: S1 to S3 are vendor content. They agree with each other and with our own blind-eval findings that specific, product-led pages read as better; they are not independent measurements of conversion.

### 2. New AI-slop tells not already in the skill's catalogue (S4 to S7)

Checked against `skill/ui-lab/references/anti-slop.md` (A to D). Already covered there: purple-blue gradients, gradient text, emoji icons, three identical cards, glass cards, fade-up everywhere, Inter-only, centred layouts, nested cards, vacuous copy, lorem, marquee, numbered labels, bento, hero template. New, with the sources that raise them:

- Uniform everything: the same padding, radius and card height across the page, so nothing leads the eye (S4, S5).
- Two hero buttons of equal weight (S5).
- A hero image the first screen does not need, or a hero that is only a floating decorative blob or shape (S5, S7).
- A coloured left stripe on cards with no status meaning (S7).
- A card used as the container for everything: a card should exist only when it carries an interaction (S5, S6, S7).
- Mixed icon styles in one product, or placeholder initials avatars with no brand colour (S5).
- Missing states: no empty, loading, error, focus, disabled states (S4, S5).
- Reference averaging: blending several distinct references into one safe middle (S7).
- Placeholder people or companies in testimonials and case studies (S5), round-number statistics (already A6).
- Motion timing: routine actions slower than about 150 ms, animating width or height, more than one parallax effect, continuous pulsing with no state to show (S5).
- Full-height hero on a phone that hides everything below it (S5).
- Over-written copy: if cutting a third of the words helps, keep cutting (S7).

Contradiction worth noting: S7 lists a warm cream ground with a serif headline as a slop tell; our own blind evals (Phase 5c) found exactly that recipe winning on finish for brief 01. The skill already says to justify it from the brief. Kept as is.

### 3. Structure lessons from the repos (S8, S9, S10)

- A fixed, plain-markdown template per design direction (atmosphere, colour roles, type hierarchy, component states, layout, elevation, do and don't, responsive behaviour, a prompt guide) makes directions comparable and easy to check (S8). Our direction card already has most of these; the gap is **component states** and **responsive behaviour** as named lines.
- A human-checkable preview next to each agent-facing document (S8). We have the contact sheets; this supports keeping them.
- Define terms (design system vs UI library vs pattern library) and separate "what exists" from "what you may use": check each licence (S9). Relevant to our rule that patterns are re-implemented, never copied.
- Group by the task the reader is doing, with one line per entry (S10). Matches how `world-index.md` is organised.

## What changed in UI Lab as a result

See `evals/results/phase8.md` and the commit log. In short: an E section of new tells in `anti-slop.md`; a Lite `references/saas-landing.md` reference (structure, proof, finish bar) wired into the read-this-when table; a direction-card line for component states; docs and version bumped.

Licence note: nothing here is reproduced. Names of example sites are cited as examples of a pattern, not as sources of assets.
