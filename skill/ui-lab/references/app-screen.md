# App screen: one phone screen that feels like an app (read for any mobile-app or habit, tracker, timer, wallet, chat screen)

Blind reviewers compared pages of this kind against plain Sonnet five times in nine and kept choosing the plain page when the skill page had a layout slip or an unfitting idea. The plain page was finished, readable and familiar. So: familiar structure, finished to a high standard, with one idea that belongs to this product.

## Rules

1. **The first frame is the job.** The thing the person opens the app for (today's habits, the balance, the timer) fills the screen at 390 px with no scrolling. Greeting, streak or summary is one line or one number, not a hero.
2. **One idea, taken from the product's own name or object.** A tally mark for Tally, a coin for a wallet, a dial for a timer. Draw it once as the brand mark and once large as the data. Do not borrow a metaphor world with its own mood (departures board, tarot, receipt, CRT) for a calm daily screen: the mood fights the job.
3. **Pinned bar reserve.** A tab bar or action bar that floats or is fixed needs bottom padding on the scrolling area equal to the bar height plus `env(safe-area-inset-bottom)`. Scroll to the last row and confirm it clears the bar; the Pro build's verify script now fails this (gate "pinned bar clears the last content").
4. **No decoration on data marks.** A week strip is seven same-size circles with a day letter and a state (done, today, missed, future). No stray rings, arcs or dots that mean nothing. Today is marked once.
5. **State is the interaction.** Tapping a row toggles it, updates the count and the progress in the same frame, and changes more than colour (a check shape, a strike, a weight change). 150 ms or faster. Undo is possible by tapping again.
6. **Readable at arm's length.** Body 16 px or more, secondary text 14 px or more at 4.5:1, never light grey mono on a tinted card. Targets 48 px tall with 8 px between.
7. **It must look like a native app, with the brand idea on top.** Reviewers chose the page with device chrome every time: inside the 390 px frame draw a status bar, a home indicator and the real tab bar (4 icons with labels). Each row has a small icon tile, a title and a check target on the right; the streak and the progress ring sit in one hero card. Put the brand idea (the tally mark) on the logo and the streak glyph without replacing the native structure. On desktop centre the frame on a quiet ground; at 375 drop the frame and keep the chrome that a phone does not already show.
10. **Colour with conviction.** Blind reviewers called calm sage-on-sage and tint-on-tint screens "templated" and chose the bold one. Take one saturated colour from the product's object (the tally-mark ink, the coin's gold) and let it cover a real area: the hero card or the stage behind the header, not a 10 percent tint. Pair it with a second colour that contrasts in hue. Neutrals carry the list.
11. **The desktop view is designed.** Never a phone on a flat colour. Put the frame on the brand colour with the product's motif drawn large behind it, or beside a one-line pitch and the app's name. It is the first thing a reviewer sees.
8. **Real data hangs together.** A 12-day streak means twelve done days behind it; 3 of 5 done reads 60 percent everywhere.

## Before you hand off

- [ ] First frame shows the habits (or the job) with no scrolling at 390 by 844.
- [ ] Scroll to the end: last row clear of the bar.
- [ ] Tap every control in the render (click it, re-screenshot); counts, progress and streak move together, and every row is readable in both states.
- [ ] Nothing decorative on the week strip.
- [ ] One saturated brand colour covers a real area; the desktop backdrop is designed, not flat.
- [ ] Run `scripts/verify.mjs --app`: it clicks the toggles itself and re-checks contrast in the toggled state. {{pro-line}}
- [ ] Secondary text passes 4.5:1 and is 14 px or more.
9. **Rows line up.** Checked and unchecked rows share the same left edge, radius and shadow; no stray marks next to a glyph (draw each tally mark in full or not at all).
