# Handoff
Built: Tally "Today" screen, single file ../index.html (open directly in a browser). Dark Departures Board direction: flap-digit streak, week strip, six habit rows with flipping DONE/DUE/LATE tiles, Today/Habits/Stats tab bar. Framed 390px phone on desktop; frameless full-width at 500px and below.
Rendered: verify.mjs at 375 and 1440, all gates PASS (confirming round 0 fixes needed). Sheet 1440 showed the framed phone with streak "11" and four board rows; sheet 375 showed the sticky tab bar and all six rows. Toggling the last three habits in a live page took the streak 11 -> 12 and progress 3/6 -> 6/6.
Not tested: real touch device, safe-area insets, contrast of every state beyond the palette (muted ink on raised surface by eye), Google Fonts load offline (falls back to Arial Narrow / monospace).
Placeholders: habit list, times and 90 days of history are invented; storage is localStorage only.
Known: statuses use LATE from the device clock; desktop frame scrolls inside, 375 scrolls the page. Next: add habit, per-habit schedules.
