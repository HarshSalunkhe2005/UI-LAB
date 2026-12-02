# Harden, polish and review: the passes after the page looks right

Read at Gate 5 once the first slices pass `verify`, and in Critique mode. Four short passes. Each ends with something you can see or run, not an intention. (Ideas gathered from public design-review practice and the author's own evals; written fresh.)

## 1. Harden: break it on purpose

A page that only works with perfect data is not finished. Feed it the worst case and look.

- **Text:** a 60-character name with no spaces, a 3-line title, a number with 9 digits, a translated string 40 percent longer (German, Finnish), a right-to-left string. Cards and rows must wrap or truncate with a title attribute; nothing overlaps; use `min-width: 0` on flex and grid children and `overflow-wrap: anywhere` where a long token can occur.
- **States for every data area:** loading (skeleton the size of the real thing), empty (says what goes here and the next step), error (what failed, what to do, retry), partial, and no-permission (why, who can grant it). First use, cleared, no-results and no-access are four different empty states.
- **Volume:** 0, 1, 2 and 500 rows. Long lists paginate or window; counts and totals still add up.
- **Interrupted action:** double-click on submit, back during a request, a drag released outside the control, touch scroll starting on a slider. The control recovers and never submits twice.
- **Forms:** validate on blur and on submit, keep what the person typed on error, name the field and the fix in the message, and never colour alone.
- **Dates, numbers, plurals:** use `Intl` with the user's locale; "1 item" and "2 items"; no hard-coded formats.

## 2. Polish: one whole path, system first

Polish a whole path (arrive, act, finish), not isolated screens. Before touching a pixel, classify each defect: missing token (add it), one-off that should reuse a shared piece (replace it), mismatch with sibling screens (align it), or a plain local slip (fix it). Then, in order: flow and hierarchy, layout and type (alignment on the grid, one spacing scale, line length), colour and imagery (one icon set, one image treatment), interaction (hover, focus, active, disabled, pressed all present, 150 ms), content (cut a third, no placeholder). Re-run `verify`, then look at each slice once.

## 3. Review: a score you can defend (Critique mode, audits)

Score five dimensions 0 to 4 with one line of evidence each, then list at most five fixes ranked by cost to a reviewer:

| Dimension | Look for |
|---|---|
| Accessibility | contrast under 4.5:1, no visible focus, divs as buttons, unlabeled fields, heading order, reduced motion that still shows state changes |
| Performance | animating layout properties, unbounded blur or shadow, images with no size or lazy loading, long main thread tasks |
| Theming | hard-coded colours outside the token block, a dark mode that was never opened |
| Responsive | fixed widths, targets under 44 px, sideways scroll, a squashed desktop at 375 |
| Integrity | the same thing built three ways, drift from the direction card |

Totals under 12 of 20 go back to Gate 3; 12 to 16 get the polish pass; above 16 ship with the listed fixes. For accessibility depth, `references/accessibility.md`; the Pro build also ships an automated axe sweep script in the repo's `tools/`.

## 4. Words: microcopy and empty states

- **Actions** are verbs naming the result ("Save changes", "Send invoice"), not "Submit" or "OK". The destructive one names what is lost.
- **Errors** say what happened, why in one clause, and the next step; never blame the person, never "Something went wrong" alone.
- **Empty states** give the value of the thing, the first action as a button, and optionally a sample. **Loading** says what is loading if it takes more than a second. **Success** confirms the result and the next likely step.
- **Help text** sits at the field, before the error; tooltips never hold required information.
- **Voice:** one person speaking, present tense, active voice, the same word for the same thing everywhere; read every string aloud once.

## 5. Handoff: the spec an engineer can build from

Beyond `templates/handoff.md`: list tokens actually used (colours, type, spacing, radius, motion) with their values and roles; list components with variants and every state; list breakpoints and what changes at each; list animation (what moves, duration, easing, reduced-motion alternative); list edge cases from pass 1; list invented content to be replaced. Grep the CSS for hard-coded hex values and magic numbers outside the token block and either name them or remove them.
