# World 25. Poster Wordmark

**Family:** Loud and Graphic. **Metaphor:** a street poster where the name or the claim is the picture.
**Use when:** studios, agencies, labels, events, shops with a strong name, any page whose first job is to be remembered. Seen across the 2026 gallery sweep: one huge condensed word on a plain field, or one wide-tracked wordmark over a full-bleed photograph.
**Never when:** the buyer needs to compare, read or operate before they trust; the name is long or generic; the brief asks for quiet, dry, calm or precise (a shouting poster contradicts it).
**Grounds:** light neutral, saturated colour field, dark.
**Fonts:** Anton or Barlow Condensed for the word; Inter Tight or Hanken Grotesk for small labels. Google Fonts.

```css
:root {
  --surface:#f4f2ec; --surface-raised:#e9e6dc; --ink:#0d0d0d; --ink-muted:#4a4a45; --accent:#c4260f; --accent-ink:#ffffff; --border:#0d0d0d;
  --font-display:'Anton','Barlow Condensed',Impact,sans-serif; --font-text:'Hanken Grotesk',system-ui,sans-serif; --font-mono:'IBM Plex Mono',ui-monospace,monospace;
  --step--1:.75rem; --step-0:1rem; --step-1:1.25rem; --step-2:2rem; --step-3:clamp(3rem,9vw,7rem); --step-4:clamp(5rem,22vw,20rem);
  --space-1:4px; --space-2:8px; --space-3:16px; --space-4:24px; --space-5:48px; --space-6:96px;
  --radius:0; --dur-fast:120ms; --dur:200ms; --ease:cubic-bezier(.2,.7,.2,1);
}
```
**Signature:** the word is set so large it is cropped by the viewport edge or fills the full width, with every other element at label size (12 to 14 px) in the corners. Scale contrast of 10 to 1 or more does the work; there is no decoration.
**Refuse:** 1. the huge word plus a gradient or a blob. 2. a second display voice. 3. more than one hero claim, or a poster hero with no way into the content under it (a plain list of work or offers must follow, in normal text).
**First screen:** the word at step-4, one sentence at step-1, a plain nav in the corners, one action. At 375 the word still fills the width; check it does not clip letters that carry meaning.
