# Handoff

**Built:** single-file marketing page for Relay at `../index.html` (open directly in a browser). Sections: hero with giant "94" figure, interactive digest (native details, open a row to see its tickets), how it works (yellow field), six jobs table, proof (light band), three plans with monthly/yearly toggle, FAQ, final email form, footer. World 7 Swiss Grid on a dark ground; patterns adapted: hero-evidence, nav-responsive, pricing-plain, faq-details.

**Rendered:** 1440 and 375 via `scripts/verify.mjs`; final run PASS (console clean, no overflow, targets 44px, one h1, no collisions, no one-word wrapping). Contact sheets opened: at 1440 the hero shows the yellow 94 beside the headline and a three-column method strip; at 375 the hero shows headline and button on the first screen with the 94 directly beneath. First run failed on two h2s wrapping one word per line (proof and FAQ headings in narrow columns); fixed by widening those columns.

**Not tested:** real keyboard tab-through and screen reader (focus style exists on all controls; native details/summary and labelled form used); Google Fonts loading offline (fallback stacks set).

**Placeholders (invented, replace before launch):** all customer names, companies and quotes (Ledgerline, Tallyfield, Hollowpine), every ticket quote and ID, all metrics (94 / 31 / $412k etc.), prices, integrations list, retention terms, hello@relay.example. The email form validates but sends nothing.

**Known defects:** none seen in slices; the footer "Data and privacy" link goes to the FAQ.

**Next:** real proof and numbers, a real form endpoint, a privacy page.
