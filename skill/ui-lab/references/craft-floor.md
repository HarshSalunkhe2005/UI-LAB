# Craft floor: the finish checks, the dials and the copy rules

Read this after the direction is chosen and before you write the first slice, and again at Gate 5. The direction decides what the page is. This file decides whether it is finished. A world or a brief that says otherwise wins over anything here; your own habit does not.

## 1. Three dials (record them in the direction card)

Score the brief 1 to 10 on each, in one line, before choosing a world. They keep a quiet brief quiet and stop a loud one from turning timid.

| Dial | Low | High |
|---|---|---|
| Variance | familiar structure, one column, symmetric | asymmetric, overlap, unusual grid |
| Motion | static; state changes only | one authored moment, scroll that explains |
| Density | airy, one idea per screen | many figures per screen, small type, tables |

Rules of thumb: a tool people use all day wants low variance, low motion, high density. A brand story told once wants high variance, one authored motion moment, low density. A brief that names no audience gets the middle, and says so.

## 2. Priority when rules collide

Decide in this order. A higher item is never traded for a lower one.

1. Accessibility: contrast, keyboard, labels, focus.
2. Touch and interaction: targets at least 44 px with room around them, feedback within 100 ms, nothing that works on hover only.
3. Layout at 375: no sideways scroll, nothing clipped, text readable without zoom.
4. Hierarchy and type.
5. Colour and style.
6. Motion.

## 3. Verify on the built page, not as an intention

- **Contrast.** Body and placeholder text 4.5:1 or better; large text 3:1. On a coloured surface, tint secondary text from that surface's hue instead of grey.
- **Depth.** Shadows have an offset and a soft blur. A zero-offset coloured halo is decoration. Declare elevation once per surface: a border or a shadow, not a border under a wide soft shadow.
- **Radius.** One vocabulary: small controls, cards, pills. Cards stay in a modest range; pills are for small controls.
- **Spacing.** Tight inside a group, generous between groups, more space above a heading than below it. Read the computed values.
- **Type.** Body measure 65 to 75 characters. Display no larger than about 6 rem. Headings balanced. Tracking tightened on display only, and not tighter than about -0.03em. Run the real copy at every width and fix what overflows. Open one body slice at native scale and read a paragraph: commas, full stops and colons must sit tight to the word. If they float away from it, that face is rendering badly here (seen with a web font in a headless render): change the face, because a reader will take it for a broken page.
- **Motion.** One authored moment, not an identical entrance on every section. Ease out from a visible default. Routine actions 100 to 150 ms. Transform and opacity first; filters, masks and clips only where they stay smooth.
- **States.** Rest, hover, focus, active, disabled, loading, error and empty, for everything a person can touch.
- **Browser surfaces.** The parts you did not draw still carry the design: text selection colour, caret colour, scrollbars, focus rings, link underline offset, tabular figures in data. Theme them from the palette. Browser defaults here are the cheapest sign that a page was assembled rather than built.
- **Pinned bars.** A bottom tab bar or floating bar needs bottom space in the scrolling area at least its own height. Scroll to the last item and confirm it clears the bar, at 375 and in any device frame.
- **Coverage.** Every requirement in the brief is present and can be found in seconds.

## 4. Refuse, unless the brief earns it

- A kicker or eyebrow above every heading: delete it and let the heading carry the weight. Keep one only where it carries a fact.
- Section numbers where the order carries no meaning.
- A modal for a task that needs neither interruption nor protected focus; an inline expansion or a panel does the job.
- A hero metric block (big number, small label, supporting stats, accent) as the default opening. Use it only when the number is the product.
- A coloured side border thicker than 1 px on cards, list items or callouts, unless it encodes status.
- Hard offset shadows outside a world that is built on them.
- Sparklines, progress rings and soft cards used as stand-ins for content.
- A circle, polygon or gradient cut-out approximating a photo's outline. Use a real cut-out or leave it rectangular.
- Light or dark chosen by category. Choose from the use scene: who, where, under what light, for how long.
- A page that switches theme half-way down. Pick one and keep every section on it.
- Animating an image on hover: the container gives the feedback.
- Sketch-style SVG scenes, hand-drawn textures and noise filters standing in for illustration. Geometry (diagrams, charts, linework) is fine; pictures are not.
- Stripes or grid backgrounds with no canvas, map or measuring tool under them.

## 5. Words in the interface

- A control names its action: "Save changes", not "Submit". The same action keeps its name through the whole flow: the button says "Publish", the toast says "Published".
- Name things by what a person understands, not by how the system is built: people manage notifications, not webhook settings.
- Active voice, sentence case, plain verbs, no filler.
- An error says what happened and how to recover. It does not apologise and it is never vague.
- An empty screen is an invitation to the next action, in one line.
- One job per written element. Cut a third of the copy and see whether the page improves.
- Claims, numbers and settings come from the brief. Where you must invent an illustrative value, label it so.

## 6. Spend boldness in one place

Pick the single thing a visitor will remember. Keep everything else quiet and finished. When torn between refined and committed, commit to the world you chose, but only after every check above passes.
