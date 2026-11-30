# Phase 9: brief 07 (mobile app screen) with the craft-floor skill

Run 2026-12-01. Skill: the build at commit `020333b` (adds `craft-floor.md`, the three dials, `saas-landing.md`, anti-slop section E), installed from `release/stage/pro/ui-lab`, same discovery-style prompt as Phases 5 to 5c. Three Sonnet builders on brief 07 (Tally), runs a, b, c in `evals/runs/p9/`. Baseline: the plain-Sonnet page from Phase 5 (`evals/runs/p5/baseline/07-mobile-app-screen`). Judges: one Opus and one Sonnet per pair, blind, A/B randomised (key in `evals/runs/p9/judge-key.json`), same judge prompt as before. A skill win needs both judges; a split is a tie. All three builders ended at PASS on `verify.mjs`.

Scope note: the order asked for all 8 briefs with at least 3 builds each. Only brief 07 was run this round (and brief 01 in Phase 8). The other six briefs, which the skill won in Phase 5, were not re-run.

## Scoreboard

| Run | Opus | Sonnet | Result |
|---|---|---|---|
| a | skill, close | skill, close | **WIN** |
| b | skill, close | baseline, clear | **TIE** |
| c | baseline, close | baseline, close | **LOSS** |

**Non-losses: 2 of 3. The bar (2 of 3 on brief 07) is met**, against 1 of 3 in 5c and 2 of 3 in 5b. Counting 5b, 5c and this run, brief 07 has 5 non-losses in 9.

## What the judges said

- **Why the skill pages won or tied:** they have an identity tied to the name Tally (tally-mark logo, a huge streak number, a yellow card, a pill tab bar), and the judges called the baseline the stock wellness template (cream ground, serif greeting, dark green card with a ring, green checks, no brand mark).
- **Why they lost points:** run a and run b have a floating pill tab bar that sits over the last habit row without bottom padding, so a row looks clipped (named in both Sonnet reports for those runs). Run b and run a also have a stray partial ring on today's circle in the week strip. Run c adopted a departure-board metaphor that the judges called a poor fit for a calm daily habit screen, with low-contrast small grey mono text, and at 375 its tab bar floats about 90 px above the screen bottom.
- **What the baseline did well:** a finished, readable, familiar screen. The judges said so in every pair even when they picked the skill.

## What I can and cannot claim

- n is 3 against one fixed baseline page, with close votes on 5 of 6, so this is a sample. It is consistent with "at least as good as plain Sonnet on this brief", not "better".
- Two of the three skill pages still have layout defects that `verify.mjs` did not catch (a floating bar covering content; a stray arc). I did not add a gate for them this round.
- `craft-floor.md` was in the install, but I cannot show it caused the improvement over 5c. I did not check whether the builders read it.

## What changed because of this

- `craft-floor.md`: a line telling the agent to reserve bottom space for any pinned or floating bar equal to its height, and to scroll to the last item and confirm it clears the bar. Untested.
