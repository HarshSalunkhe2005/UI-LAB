# Direction

## Gate 2: house-style check

| Axis | Default I would have built | Matches in anti-slop.md | Chosen direction | Reason from the brief |
|---|---|---|---|---|
| Ground | near-white app, purple accent | A1, D1 | Tinted mid-tone sage ground, cream cards | roll 3 = tinted mid-tone; a habit app is used in daylight and grows things, sage fits |
| Type voice | Inter everywhere | A10 | Bricolage Grotesque display + Nunito text, tabular figures | a counted number is the product; the numeral should have character |
| Layout grammar | centred stack of equal cards, ring chart | A11, E1, E4, C4 | One big streak object, week strip, list rows, floating tab pill; sizes differ on purpose | one lead figure, everything else supports it |
| Accent strategy | one purple for everything | A1 | Forest green = done, lemon = streak/today, coral only on the strike-through | one meaning per colour |
| Motion | fade-up on load | A9 | State changes only: springy check, tally stroke draw, number tick | motion explains the tap |

**Dials:** variance 4, motion 5, density 5.
**Rolls:** random 31622 mod 6 = 2 (Machine and Signal); ground 13791 mod 4 = 3 (tinted mid-tone).

**Candidates:** Family 2 fits: 9 Departures Board (times and states) as A, but a dark board would make a daily-warmth app feel like a timetable; family 3 has nothing that fits a habit list (23 Thermal Receipt only as a gimmick), family 4 B: 6 Soft Playful (consumer app, touchable, reacts to input; grounds include tinted mid-tone).
**Chosen:** Soft Playful, because the brief asks for an app that feels tactile; kept its type pair, radius and spring easing, rebuilt its tokens on a sage mid-tone ground.

Axes changed: 5 of 5. Section D checked: yes (no mono, no ledger, no vermilion).

**Boldest element:** the lemon streak card with an 88 px number and drawn tally marks.
**Rhythm changes:** sage ground, then lemon block (large scale), then cream list rows (dense), then the dark-ink tab pill.
**Swap test:** a different tracker would change the tally-mark idea, its habits and its streak rule; the tally is tied to "Tally" and to one stroke per habit.

## Gate 3: card
- **Name:** Sticker sheet, tally edition.
- **Signature:** five tally strokes that draw on tap; the fifth is the strike.
- **Fonts:** Bricolage Grotesque 700/800 (Google Fonts), Nunito 500-800; tabular-nums on counts. Pattern adapted: none packaged for this (custom tab bar and checkbox rows).
- **Refusals:** 1. progress rings and sparklines as filler. 2. a web-style nav or hover-only controls. 3. glass, purple gradients, tiny type.

Tokens are in the `:root` of index.html. Pairs checked with scripts/contrast.mjs (see verify.md).
