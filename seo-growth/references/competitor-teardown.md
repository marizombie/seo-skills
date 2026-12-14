# Reading a competitor's website, and what to take from it

The point of a teardown is to steal **architecture**, never positioning, prose, or scale. Architecture transfers between products. Positioning does not: copying the positioning of a bigger, differently-shaped competitor produces pages that are misleading about your own product, which is the one failure mode search engines and buyers both punish.

## How to run one

1. Crawl the footer and the sitemap first. The footer is the site's own map of what it thinks matters, and it is the fastest way to see the page **types** a competitor runs.
2. For each page type, name the job it does: category pillar, audience page, comparison, customer story, use case, free tool, hub, changelog, legal.
3. For each type, ask the only question that matters: **would a version of this page contain original knowledge we actually have?** If not, drop it. A type that would only be filled with paraphrase is a type you skip, no matter how well it works for them.
4. Write the teardown down with dates and source links. Competitor facts rot in weeks.

## Page types worth borrowing, and what makes each one work

### Category pillar

One broad page owning the generic intent, with an exact-match H1, platform and capability facts, a clear workflow, social proof, and task-focused FAQs. Not a thin download page.

The transferable part is that the pillar is a real page with its own content, and that everything else links up to it.

### Audience / use-case pages

One repeatable model per audience with a unique H1, that audience's language, the relevant integrations, and links to supporting articles and adjacent audiences. They target a job to be done rather than repeating the category word.

Borrow this **only** where the workflow genuinely differs by audience. Creating a "for sales teams" page because a competitor has one, when your product does the same thing for everyone, gives you a near-duplicate page with a different heading. That is the doorway-page pattern.

### Comparison pages, done as decisions

The strong version, seen on sites that do it well:

- a useful verdict near the top, before the table
- consistent, visible comparison criteria across the whole set (platforms, capture/feature modes, workflow, data and privacy model, sharing, collaboration, export, pricing, best fit)
- an explicit "where the other product wins" section
- use-case recommendations and migration guidance
- FAQs and onward links
- a visible date, and facts that match the competitor's current pricing page

The weak version is a catalogue: dozens of `X vs Y` pages generated for keyword coverage. Large comparison counts do not create authority. They go stale, duplicate each other, and read as doorway pages. Start with three competitors you can write about honestly.

The "where they win" section is not modesty, it is the mechanism. It is what separates a comparison from an advertorial, and it keeps the page useful to a reader you are going to lose anyway, which is how the page earns links.

### Tool / product pages with a "not best for" block

A reusable page shape for reviewing any product, yours or a third party's: quick verdict, best for, **not best for**, where it fits in the buyer's stage, the problem it solves, how it works, setup steps, the practical workflow, limitations.

The "not best for" list does the same job as "where they win": it is the cheapest available proof that the page is not an ad, and it deflects the wrong-fit traffic that would otherwise bounce.

### Customer stories

Worth building only when they create original proof. The shape that works: outcome-led H1; named customer, role, industry, date, permitted external link; the starting constraint; the actual workflow; a direct quote; a factual outcome with a timeframe and how it was measured; the limitations; a next step for the same reader.

Requirements: written permission for name, logo, quote, metrics and screenshots; only reproducible outcomes, stated as the customer states them; meaningfully different stories, not three variations of the same setup. A hub page comes after the first two stories exist, not before.

### Free tools as an acquisition channel

Some competitors run a free-tools directory. Treat this as a separate product investment, not an SEO tactic. A tool earns its place only if it serves a future customer of the main product, runs privately in the browser, and gives a useful result without a download. Measure its traffic separately, because tool traffic that never converts will otherwise flatter every content metric you have.

### Footer as a crawlable hub

A sitewide footer linking to hubs, directories, comparisons, legal and social pages. Two guardrails learned the hard way: add no destination until it is published and has a purpose, and keep 5-8 curated links per column instead of reproducing 70 sitewide links. The footer is also a mobile UI, not only a crawl surface.

### Legal and trust pages

Easy to dismiss as non-SEO, but they are what an evaluator (human or model) reads to decide whether you are a real business. Peer norm from tearing down four competitors: every one names a person or legal entity as operator, even when that is one sentence with no company behind it. Governing law, a refund clause that matches what the marketing pages promise, and named subprocessors in the privacy policy are the rest of the set.

The mismatch to check on your own site: pages promising **more** than the terms document (refunds, cancellation, response times) is backwards, and it is the version that actually costs trust.

## Competitor facts rot. Handle them like data, not prose

- Read every price, plan name and limit from the vendor's own page, not from a review site, a roundup, or a model's memory.
- Put `Last verified: YYYY-MM-DD` next to any claim that can change, and link the source.
- Re-verify at every refresh, and before quoting the fact in a new place.
- A JavaScript-rendered pricing block fetched once by an agent is weaker evidence than a human reading the page. Report the discrepancy, do not silently overwrite a hand-verified fact.
- Watch for arguments built on a number. A comparison page that says "one month of theirs costs the same as owning ours" stops being true the day they drop the price, and the whole section has to be rewritten, not just the figure. Flag those sentences when you write them.
- If a vendor's store page 404s, publish no price for them at all rather than an inferred one.
- Never use a competitor's logo, screenshots or recordings without permission or a documented fair-use review.
