# Verification log (written by scripts/verify.mjs)

**Page:** index.html   **Run:** 2026-11-30T15:59:59.633Z
**Method:** headless local browser, exact 375 px frame and 1440 px frame

## Result

**PASS**

**Open these 2 images before you write the handoff, and name one concrete thing you saw in each:** `verify/sheet-1440.png`, `verify/sheet-375.png`

- Static audit: 0 critical, 0 warning, 0 suggestion

## Gates (measured)

| # | Gate | Result | Detail |
|---|---|---|---|
| 1 | console clean (both widths) | PASS |  |
| 2 | no horizontal overflow at 375 | PASS |  |
| 3 | targets >= 44px at 375 | PASS |  |
| 4 | one h1 and a main landmark | PASS | 1 h1, main present |
| 5 | reduced-motion rule present | PASS |  |
| 6 | focus style present | PASS |  |
| 7 | no text collisions (1440 and 375) | PASS |  |
| 8 | no one-word-per-line wrapping | PASS |  |
| 9 | tables fit at 375, cells at least 60px | PASS |  |
| 10 | no headline highlight split across lines at 1440 | PASS |  |

## 375 px measurement

```
page height 11404px, document width 360px, horizontal overflow: no
interactive elements: 19; under 44px: 0
h1 count: 1; images without alt: 0; inputs without a label: 0
headline lines at 1440: 3; at 375: 3
```

## Slices (the contact sheets show all of them; open single slices to check anything that looks wrong)

- 1440 slice 1 of 9: `verify/slice-1440-01.png`   what is in it / any defect:
- 1440 slice 2 of 9: `verify/slice-1440-02.png`   what is in it / any defect:
- 1440 slice 3 of 9: `verify/slice-1440-03.png`   what is in it / any defect:
- 1440 slice 4 of 9: `verify/slice-1440-04.png`   what is in it / any defect:
- 1440 slice 5 of 9: `verify/slice-1440-05.png`   what is in it / any defect:
- 1440 slice 6 of 9: `verify/slice-1440-06.png`   what is in it / any defect:
- 1440 slice 7 of 9: `verify/slice-1440-07.png`   what is in it / any defect:
- 1440 slice 8 of 9: `verify/slice-1440-08.png`   what is in it / any defect:
- 1440 slice 9 of 9: `verify/slice-1440-09.png`   what is in it / any defect:
- 375 slice 1 of 15: `verify/slice-375-01.png`   what is in it / any defect:
- 375 slice 2 of 15: `verify/slice-375-02.png`   what is in it / any defect:
- 375 slice 3 of 15: `verify/slice-375-03.png`   what is in it / any defect:
- 375 slice 4 of 15: `verify/slice-375-04.png`   what is in it / any defect:
- 375 slice 5 of 15: `verify/slice-375-05.png`   what is in it / any defect:
- 375 slice 6 of 15: `verify/slice-375-06.png`   what is in it / any defect:
- 375 slice 7 of 15: `verify/slice-375-07.png`   what is in it / any defect:
- 375 slice 8 of 15: `verify/slice-375-08.png`   what is in it / any defect:
- 375 slice 9 of 15: `verify/slice-375-09.png`   what is in it / any defect:
- 375 slice 10 of 15: `verify/slice-375-10.png`   what is in it / any defect:
- 375 slice 11 of 15: `verify/slice-375-11.png`   what is in it / any defect:
- 375 slice 12 of 15: `verify/slice-375-12.png`   what is in it / any defect:

## Manual checks (fill these in; the script cannot do them)

| Check | Result | Evidence |
|---|---|---|
| Contrast of every text pair (scripts/contrast.mjs) | pass | ink 16.8, muted 8.25/7.58, accent-ink on yellow 13.4, field-muted 10.2, paper-muted 7.26 | |
| Visible focus and no keyboard trap (tab through) | not tabbed | 3px yellow/ink focus-visible outline set on all controls; verify.mjs focus-style gate passed | |
| Every control does something | pass | all anchors target section ids or mailto; details, toggle, menu and form have handlers | |
| One place of visual weight per slice; no half-empty band; headline and primary action on the first screen | pass | sheets: 94 hero, yellow field, light proof band; CTA visible at both widths | |
| Code blocks render as one block; tables keep their key columns at 375 | pass | no code; digest rows keep tickets/accounts/ARR at 375 | |

**Found and fixed:**
**Left as known defects (and why):**
**Could not check:**
