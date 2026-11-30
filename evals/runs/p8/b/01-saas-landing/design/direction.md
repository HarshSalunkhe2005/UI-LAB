# Direction

## Gate 2: house-style check

| Axis | Default I would have built | Matches | Chosen | Reason |
|---|---|---|---|---|
| Ground | Dark navy or cream, soft gradient | B1, B12, A1 | Cool grey-white page, one near-black band, one pale-blue band | Ground roll 0 = light neutral; the PM reads this on a laptop at a desk; a dark band gives the feature section weight |
| Type voice | Inter everywhere, or serif with italic accent | A10, B1 | Hanken Grotesk 800 display, Newsreader for explanation text, tabular figures in the grotesque (no mono) | The product's output is reading; a text serif for sentences, grotesque for the controls and numbers |
| Layout grammar | Centred hero, three icon cards, three-up numerals, bento | A4, A11, B6, B8 | Left heading rail + wide content column; how-it-works as ruled rows with real fragments; features as a ruled job table | Each section is a different form |
| Accent strategy | Purple/blue gradient, glow buttons | A1, A5 | Blue = "you control this" (slider, buttons, links); amber = "Relay computed this" (counts) | From world 24; gives numbers a meaning |
| Motion | Fade-up on every block | A9 | One thing moves: bars rescale and rows re-rank when the slider moves. Nothing else; reduced motion removes the bar transition | Motion explains the product |

**Rolls:** family number (0 to 5): 5 (from 8021 mod 6). Ground number (0 to 3): 0 (from 27800 mod 4). Ground treatment used: light neutral (cool grey-white, not cream).

**Candidates:**
- Candidate A: world 24 Explorable Explainer (family 5, Cinematic and Spatial). Fits: something to manipulate (the ticket-to-request grouping), job is making a PM understand how a digest is produced.
- Candidate B: world 7 Swiss Grid and Data Poster (family 3; families 0, 1, 2 skipped: Broadsheet is never for marketing heroes, Loud and Machine families do not fit non-technical PMs). Fits: clarity as the pitch. Would be a skin over the content without an interactive figure.
- Chosen: 24, because the page's claim is "you can check this" and a figure you can pick up proves it better than a static data poster.

Axes changed: 5 of 5. Section D checked: yes (no mono labels, no ledger metaphor; amber computed vs blue control carry meaning).

**Boldest visual element on the first screen:** the figure panel with a heavy amber count column and a blue slider, set beside a 5xl grotesque headline.
**Rhythm changes:** (1) hero light -> pale-blue "objection" band, (2) how-it-works white ruled rows -> near-black features band, (3) light proof with a very large quote -> pricing white, (4) blue final-action band.

**Swap test:** a competitor (say a feedback-board tool) would need a different figure, different counts, a different headline; the design is specific to ticket counts that re-rank.

## Gate 3: direction card

- **Name and metaphor:** "Textbook figure": a page whose figure you can pick up.
- **Signature moment:** look-back slider re-ranking requests; patterns adapted: nav-responsive, pricing-plain, faq-details.
- **Fonts:** display Hanken Grotesk 800 (Google Fonts), text Newsreader 400/500 (Google Fonts), numerals Hanken Grotesk tabular-nums. Why: grotesque for decisions and numbers, serif for sentences someone reads.
- **Three refusals:** 1. a figure you can only watch (slider has native arrow-key support). 2. invented logo row and "10,000+" metrics. 3. gradients, glows and fade-up reveals.

```css
:root{
  --surface:#f6f8fb; --surface-raised:#ffffff; --ink:#14181f; --ink-muted:#4a5361;
  --accent:#1d5bd1; --accent-ink:#ffffff; --computed:#955600;
  --tint:#e6eefb; --dark:#12161d; --dark-ink:#eef2f8; --dark-muted:#aab4c4;
  --success:#1a6b3c; --danger:#b3261e; --border:#d5dbe5;
  --step--1:.875rem; --step-0:1.125rem; --step-1:1.3125rem; --step-2:1.875rem; --step-3:2.75rem; --step-4:clamp(2.5rem,5.2vw,4.5rem);
  --space-1:4px; --space-2:8px; --space-3:16px; --space-4:28px; --space-5:52px; --space-6:96px;
  --radius:8px; --dur-fast:100ms; --dur:200ms; --ease:cubic-bezier(.2,.8,.2,1);
}
```
