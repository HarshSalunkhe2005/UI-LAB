# Phase 8: re-run of brief 01 after the 2026 research upgrades

Run 2026-11-30. Skill: the build at commit `c5d78eb` (adds `anti-slop.md` section E and `references/saas-landing.md`, wired into the read-this-when table), installed from `release/stage/pro/ui-lab`, discovery-style prompt as in Phases 5 to 5c. Three Sonnet builders on brief 01 (Relay), run a, b, c, in `evals/runs/p8/`. Baseline: the same plain-Sonnet page as Phases 5b and 5c (`evals/runs/baseline-free/01-saas-landing`). Judges: one Opus and one Sonnet per pair, blind, A/B randomised per judge (key in `evals/runs/p8/judge-key.json`), same judge prompt as before. A skill win needs both judges; a split is a tie. All three builders ended with every `verify.mjs` gate at PASS after one fix round.

Not in this skill build: `references/craft-floor.md` and the three-dials line in the direction card were written after the builders started. They are untested.

## Scoreboard

| Run | Opus | Sonnet | Result |
|---|---|---|---|
| a | baseline, close | skill, close | **TIE** |
| b | baseline, clear | baseline, close | **LOSS** |
| c | skill, close | skill, close | **WIN** |

**Non-losses: 2 of 3. The acceptance bar (2 of 3 on brief 01) is met for the first time**, against 1 of 3 in 5b and in 5c.

## What the judges said

- **Where the skill won (c):** both judges chose the page that opens with the product's own evidence ("1,847 tickets to 5 asks" with ranked bars, raw tickets merging into one request, an interactive digest). Both called the baseline the typical AI page: cream paper, serif with a highlighted italic phrase, a quote ticker, offset-shadow buttons, a "most popular" middle tier, a stat trio and a made-up logo wall.
- **Where it tied (a):** a black-and-yellow page with a huge "94" and a digest table with ticket, account and revenue columns. Sonnet picked it for being specific to PMs. Opus picked the baseline because the body text shows a visible gap before commas, full stops and colons throughout. I looked at the first slice: the defect is real. The page loads Schibsted Grotesk from Google Fonts, and punctuation sits away from the word in the headless render. `verify.mjs` does not catch it.
- **Where it lost (b):** both judges preferred the baseline's single committed "Monday edition" idea and its finish. They called run b a standard blue-button SaaS template with a mustard accent, an unresolved type pair and a few sloppy details (a number wrapping into a label column; two items tied in a ranked list).
- The baseline's weak points, named by the judges: the vanity stat trio and fake logo wall. The skill pages' weak points: very long pages (7,400 to 8,000 px at 1440; over 10,000 px at 375), heavy typography, and one font defect.

## What I can and cannot claim

- n is 3 against one fixed baseline page, with high variance (the same prompt gave a win, a tie and a loss), and 5 of 6 votes were marked close. The result is consistent with the skill now doing at least as well as plain Sonnet on this brief. It does not show it is better.
- I cannot show the new `saas-landing.md` caused the win. The builders' design notes do not mention reading it. The change in outcome may be noise, or the section E tells in `anti-slop.md`, which is read at Gate 2.
- Diversity: runs a and c are both dark or Swiss grids; b is a light blue template. I did not run a separate diversity judge this round.

## What changed in the skill because of this

- `craft-floor.md` (verify step on type) now tells the agent to read one body paragraph at native scale and to change a face whose punctuation floats away from the words. This addresses the one defect the gates miss. It has not been re-tested.
- No further tuning against brief 01, as recommended in Phase 5c.

## Next

If the listing claim is updated: on SaaS landing pages the skill has now produced 1 win, 1 tie, 1 loss against plain Sonnet in the latest run, 2 of 6 non-losses across 5b and 5c, so "no better than plain Sonnet on generic marketing pages" still stands as the honest statement, with the note that the last run met the bar.
