# Handoff

**Built:** Tally "Today" screen, one file `index.html` (Today, Habits and Stats tabs). Open it in any browser; at 1440 it sits in a 390 px device frame, at 375 it fills the screen.
**Behaviour:** tapping a habit toggles it; the tally marks, progress bar, "x of 5 done", per-habit streaks, week strip, Stats bars and the streak (11, becomes 12 when all five are done) update live. Today's state persists in localStorage per date.
**Rendered:** verify.mjs at 375 and 1440, PASS on all gates after one fix (body shrank the app at 375; fixed). Saw the 1440 frame with the lemon streak card and tally strokes, and the 375 full-bleed screen with the floating tab pill.
**Not tested:** real devices, tap interaction in a live browser (browser pane would not report a viewport), Habits and Stats tabs visually, keyboard tab-through done by code review only.
**Invented:** habit names, streak of 11, per-habit streaks, best streak 21, 93% rate, past-week history (all complete).
**Known defects:** last list rows sit under the floating tab bar until scrolled (padding leaves room at the end).
