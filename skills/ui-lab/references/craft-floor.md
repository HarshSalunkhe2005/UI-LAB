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

## 7. First impression, plainness and the last moment (from the Phase 10 research)

- **The first screen decides the rest.** Visitors judge in the first seconds and carry that judgement down the page. Put your best-finished element, not a placeholder, above the fold, and check it at 375 as well as 1440.
- **Remove before you add.** Cognitive load falls when you take things away: one decision per screen, one primary action, a short nav. When a page feels busy, cut a section before restyling one.
- **Plain pages are allowed, lazy ones are not.** A very plain page works when every element removes a reason not to act (price, proof, contact, next step). If you cannot say which reason an element removes, cut it.
- **Spend one authored finishing moment.** People remember the peak and the end. Give the success state, the final call to action or the last row one deliberate touch of craft; everything else stays quiet.
- **Tokens before layout.** Write colours, type and spacing as named tokens (the world's `:root` block) with a sentence of rationale for each before the first section, and check every text pair at 4.5:1. The DESIGN.md format on GitHub does the same with a linter; this is the minimal version.
- **Objects and names can be the interface.** When the offer is a few distinct things, a name set at poster scale (world 25) or a shelf of objects as navigation (world 26) can replace the hero image. Keep a plain list beside it for keyboard and screen readers.

## 8. Lessons from the Phase 10 losses (untested rules; the reviewers' reasons for choosing the plainer page)

- **A reference page starts with the reference.** On docs, help and settings pages the first screen at 1440 and at 375 must show the real content (a heading, prose, a code block), not a hero or a toy. Put any live demo beside or after the first section.
- **Mood must match the thing being sold.** Food, hospitality and shops need warmth in colour and image; a cold grey-white ground with a flat icon reads as a hardware poster. Loud type (world 25) still needs a warm palette when the subject is appetite.
- **Trust sits at the point of purchase.** On a product page put shipping, returns, stock and guarantees next to the buy button, label every swatch in text, and show the chosen variant in any pinned bar.
- **Secondary text must stay readable.** A tinted-on-tinted ground with small faint secondary text (ship dates, review metadata) fails the buyer. Check every secondary line at 4.5:1 and at least 14 px.
- **Show the specialism in the work, not in the claim.** A portfolio gives each project its own figure and a problem, action, outcome block; one headline number must match the project it came from.
- **A hero visual that is the product beats one that decorates.** On a redesign, replace abstract art with the product's real output.
- **At 375, check the header.** The primary action or a menu control must be visible in the header, and nothing may overlap the hero buttons.
- **Scroll-spy starts on the first section.** On load, before any scrolling, the on-this-page outline must highlight the first section, not the last.
- **Tone beats the world's loudness.** If the brief says quiet, dry, calm or precise, drop any world whose signature is a shout (25 Poster Wordmark, 4 Neo-Brutalist Print) even if it fits on subject.
- **Deliver the whole page.** No "rest of the section" comment, no ellipsis standing in for code, no skeleton plus a description of what should go there, no repeated block shown once and described for the rest. If the file is long, write all of it; if it cannot fit, say so and split cleanly.
