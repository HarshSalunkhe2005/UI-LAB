# Imagery (read when the page needs photos, illustrations, product shots or hero art)

Rule M6 in the audit ("hero-no-visual") and blind reviewers agree: a text-only first screen loses. But a bad image loses harder than none. Pick the first source in this order that you actually have.

## 1. Where images come from (in order)

1. **The user's own assets.** Logos, product shots, screenshots, team photos in the repo or the brief. Always first; ask once if the brief mentions them but they are missing.
2. **An image-generation tool you have.** If your environment exposes one (an MCP image tool, a marketplace tool your host has enabled, an API key the user gave you for this), use it. Write the prompt from `design/research.md`, not from adjectives:
   - subject from "The subject's own world" (the actual objects and place),
   - light and palette from the chosen world's tokens (name the hex colours),
   - camera or medium (35 mm photo, overhead flat lay, risograph print, ink line drawing),
   - composition that leaves room for the text (subject right third, empty left),
   - and exclusions: no text, no logos, no watermarks, no extra fingers, no plastic 3D look.
   Generate 3 to 4, pick one by looking at it, crop it, and keep the prompt in `design/assets.md`.
3. **Licensed stock.** Only when the user allows network use and only sources whose licence permits it (for example the Unsplash or Pexels licences). Record photographer, source URL and licence in `design/assets.md`. Never hotlink: download into the project only if the user agreed to downloads.
4. **Drawn art (always available).** SVG or CSS art built from the research list: a line drawing of the product's object, a pattern from its material (woven, grain, grid of tickets), a chart that is the hero, a large typographic mark. One motif, drawn well, repeated with intent. This beats a mediocre photo every time.

Never: placeholder services (picsum, placehold, via.placeholder: the audit flags them), AI images of people presented as real customers or team, logos of companies that are not customers, images with baked-in text you cannot translate or read at 375.

## 2. Art direction

- One image style per page: all photos share light and grade, all illustrations share stroke and palette. Mixed styles read as a template.
- Set the image into the layout: bleed it, crop it tight, or let the page ground run behind it. Avoid the framed screenshot with border, radius and shadow (audit "framed-image").
- Text over images needs a scrim or a quiet area and must pass 4.5:1 on the busiest part; check in the render.
- The hero image shows the subject doing its job (the coffee in the cup at the dock, the dashboard with real numbers), not a mood.

## 3. Technical floor

- `alt` that says what matters in the image; `alt=""` for decoration.
- Width and height attributes (or `aspect-ratio`) so nothing shifts on load.
- Modern formats (AVIF or WebP with a JPEG fallback), `srcset` and `sizes` for widths up to 2x, under ~200 KB for the hero at 1440.
- The hero image is `fetchpriority="high"` and not lazy; everything below the first screen is `loading="lazy"`.
- SVG art: `viewBox`, no fixed width, `aria-hidden="true"` when decorative, colours from CSS variables so it follows the theme.

## 4. Record

`design/assets.md`: every image, its source (own, generated with prompt, stock with licence, drawn), its size and where it is used. The handoff names anything that is a stand-in the user must replace.
