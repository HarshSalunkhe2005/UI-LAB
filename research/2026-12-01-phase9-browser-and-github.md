# Phase 9 research pass: galleries, a live SaaS page, YouTube, GitHub (1 Dec 2026)

Done in Chrome (the browser the manager named by deviceId; its display name is "Browser 2", not "Browser 1" as the order said) and with the `gh` CLI. No site needed a login, so no one had to sign in. Patterns only: nothing here is copied code or assets.

## What was read, and how much it told me

| Source | Reached? | What the page text gave |
|---|---|---|
| Awwwards annual awards | Yes | Only the menu (annual, trophy, hall of fame, winners of 2025). No design content as text. |
| Land-book home | Yes | A list of titles and categories only (landing, portfolio, ecommerce; "Landing Page" entries such as an AI compliance firm, an engineering-intelligence tool, an agentic B2B support tool, a text-to-speech model page). No layout information in text. |
| Siteinspire home | Yes | One entry name and a date. No design content as text. |
| Godly | Redirected to recent.design | Slide count only. |
| Mobbin, Dribbble, Instagram | Not attempted | These are image-first or login-gated; text extraction would give nothing useful, and I did not use anyone's credentials. |
| YouTube search results | Loaded, but page text was empty (results render as video cards) | Nothing usable. Transcripts were not retrieved. |
| One live SaaS page (Pylon, usepylon.com, found via Land-book) | Yes, full text | See below. |
| GitHub sweep | Yes, via `gh search repos` | Popularity and licence only, see below. |

Honest summary: the gallery sites are visual. Text extraction returns titles, not designs. To learn from them I would have to open screenshots page by page, which I did not do. The only design evidence from this pass is the one SaaS page and the repo list. I am not claiming a gallery sweep.

## Pylon (live B2B support platform page), as a structure example

Observed from the page text, about how the page is built (my paraphrase, not a measurement of how it renders):

- One plain statement of the category in the first line ("the agentic support platform"), then the promise in two short sentences, then one proof line (a customer count).
- The product is explained as four verbs in order: set up, take in, give context, operate. Each is one short paragraph. This is "capabilities as jobs", in the same spirit as the SaaS-landing reference.
- A product-family block repeats five named agents with one sentence each. The same five appear twice, which reads as a tabbed or carousel block.
- Integrations are a labelled grid (name plus the kind of system it is: channel, CRM, data warehouse, issue tracker). Labelling each logo with its category makes the logo wall informative.
- One named quote with the person's role and company; a resources strip with dated releases; a footer with comparison pages against named competitors and a line addressed to AI agents.

Relevance to UI Lab: it supports three existing rules (product-led first screen, capabilities as jobs, specific proof with a named role) and adds one idea worth keeping: **label each logo with what kind of thing it is**, so a logo row carries information.

## GitHub sweep (licence checked with `gh search repos`)

Counts are as returned on 1 Dec 2026 and change daily.

| Repo | Stars | Licence | Use for UI Lab |
|---|---|---|---|
| VoltAgent/awesome-design-md | about 130k | MIT | Already noted in the first pass: fixed markdown template per direction. |
| google-labs-code/design.md | about 29k | Apache-2.0 | A design-spec-as-markdown format. Not read in depth here; worth a later look for the direction-card shape. |
| meta/astryx | about 34k | MIT | Not read; topic match only. |
| alexpate/awesome-design-systems | about 26k | Unlicense | List of design systems; noted before. |
| birobirobiro/awesome-shadcn-ui | about 21k | MIT | A list of shadcn-based components; not read. |
| leoMirandaa/shadcn-landing-page | about 2k | MIT | A landing template; no content taken. |
| ixartz/Next-JS-Landing-Page-Starter-Template | about 2k | MIT | A landing template; no content taken. |
| cruip landing page templates | about 4.5k | no licence shown by the search | Not used. |

I did not open these repos' source. They are recorded so a later pass knows which are safe to study (permissive licences) and which have no clear licence (do not adapt).

## What this changed

Nothing in the skill beyond one idea, recorded in `skill/ui-lab/references/saas-landing.md`: label logos with the kind of system they are. The honest reason for so little: most of the sources are image-first. A real gallery pass needs screenshot reading, which costs more than this order budgeted.
