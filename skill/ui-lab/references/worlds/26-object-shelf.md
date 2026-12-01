# World 26. Object Shelf

**Family:** Soft and Living. **Metaphor:** a shelf or desk where each thing you offer is an object you can pick up; the objects are the navigation.
**Use when:** publishers, record labels, small catalogues, a product line of two to twelve items, any brand whose offer is a set of distinct things (books, tools, issues, instruments). Seen in the gallery sweep: a row of book spines as the menu; a retro screen as the hero object.
**Never when:** there is one product, or the items are services with nothing to draw.
**Grounds:** light neutral, tinted mid-tone, dark.
**Fonts:** a text serif such as Newsreader for titles; Hanken Grotesk for small labels. Google Fonts.

```css
:root {
  --surface:#ece8df; --surface-raised:#f6f3ec; --ink:#1f1d19; --ink-muted:#5b574d; --accent:#7a3b21; --accent-ink:#fffaf2; --border:#cfc9ba;
  --font-display:'Newsreader',Georgia,serif; --font-text:'Hanken Grotesk',system-ui,sans-serif; --font-mono:'IBM Plex Mono',ui-monospace,monospace;
  --step--1:.8125rem; --step-0:1rem; --step-1:1.25rem; --step-2:1.75rem; --step-3:2.75rem; --step-4:clamp(3rem,7vw,5.5rem);
  --space-1:4px; --space-2:8px; --space-3:16px; --space-4:28px; --space-5:48px; --space-6:96px;
  --radius:3px; --dur-fast:120ms; --dur:240ms; --ease:cubic-bezier(.2,.7,.2,1);
}
```
**Signature:** each item is drawn as one consistent object (spine, sleeve, tin, card) in CSS or inline SVG, lined up on a shelf; hover lifts the object a few pixels and the title appears; choosing one opens its page. A real list sits under the shelf for keyboard and screen-reader users.
**Refuse:** 1. objects in different drawing styles. 2. the shelf as decoration while the real navigation is a plain bar. 3. motion beyond lift and a shadow change.
**First screen:** the shelf across the width, a one-line statement of what the house makes, and the newest object pulled forward. At 375 the shelf scrolls sideways with visible edge items, or stacks as a list of objects.
