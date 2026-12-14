# Authority, backlinks, and what Domain Rating is actually worth

## Domain Rating is not a target

DR is Ahrefs' 0-100 estimate of a site's backlink profile, on a logarithmic curve. Moz's DA, Semrush's AS and Similarweb's score are the same kind of thing with different arithmetic. Google uses none of them. They are third-party guesses at one input.

That matters practically, not philosophically. Setting "get to DR 30" as the goal invites every tactic that moves the number without moving the business: directory blasts, link exchanges, paid placements, guest-post farms. Those carry manual-action risk and bring no qualified readers. DR rises as a **side effect** of the work that also moves rankings, which is earning links people chose to give.

So measure: referring domains and their relevance, organic conversions, branded search volume, earned mentions, assisted revenue. Report DR alongside those if someone asks for it, never instead of them.

## When links are actually the bottleneck

They are the bottleneck less often than people assume. Diagnose before building:

| Symptom | Link problem? |
|---|---|
| GSC says "Discovered – currently not indexed" across the site | **Yes.** Google hasn't spent crawl budget. Authority and patience are the levers. |
| GSC says "Crawled – currently not indexed" | No. It fetched and declined. That is a content differentiation problem. |
| Pages indexed, impressions exist, clicks don't | No. Titles and snippets. |
| Pages indexed, ranking 5-20, stuck for months | Partly. Links help, but so does consolidating overlapping pages. |
| New domain, under ~8 weeks old, few pages indexed | Normal. Not yet a diagnosis. |

## What earns links without a budget

Ranked by how well it has actually worked, best first.

1. **Be in other people's roundups.** For a small product this is the single highest-value placement, and it is where AI assistants get their answers from. When an assistant is asked "best X for Y" it repeats listicles, not vendor sites. Note who publishes the roundups that currently answer your buying-intent queries, often competitors publishing "best X" posts that name themselves, and get added to the third-party ones.
2. **A citeable original asset.** A transparent test methodology, a privacy checklist, a small benchmark from real testing, a dated pricing-change log. Give it a stable URL, sources, an update date, and a summary short enough to quote. People link to the thing they need to cite.
3. **YouTube.** One video per top-ranking page. The description's second line is the canonical URL of that page, which is a link from one of the highest-authority domains there is, and the script goes on the page as a visible `## Transcript` section so the same work ranks twice. Google puts video above text on most how-to queries, and assistants cite YouTube far more often than blogs. An agent can write the title, script, chapters, description and transcript; recording is the human bottleneck, so queue scripts in batches.
4. **Directories and launch platforms.** Useful, with caveats below.
5. **Expert contribution.** Offer a tested workflow, original screenshots, or one real data point to writers already covering your subject. Track outreach, response, live link, referring-domain quality, and which landing page got linked.
6. **Customer stories the customer wants to share.** Never make a testimonial conditional on a backlink. That poisons the story and the link.

## Directories and launch platforms: verify before you plan

This part rots faster than any other. What was true a year ago is often false now:

- "Free" tiers quietly became paid, or paid-to-skip-the-queue.
- Queues of 60+ days are common, so a launch-day plan that depends on one is not a plan.
- Some sell the backlink separately from the listing.
- Pricing is often invisible until you are inside the submit flow and signed in.

Rules that follow: never publish a platform's price you could not read first-hand; if it is behind a sign-in, say "verify current cost in the submit flow" rather than guessing. Categorise platforms by what they actually are (launch-day audience, paid visibility, queue-based directory, tool directory), because founders pick wrongly when all four are called "launch sites". Re-verify every time the post is refreshed.

## What to reject outright

Paid link schemes, reciprocal-link pages with no editorial value, automated directory blasts, guest-post farms, fabricated testimonials, and any "DR guarantee" product. They create manual action risk and produce no qualified traffic. If a site sells placement, the honest version is the one that states plainly that paid placement buys position and a badge, never a favourable review.

## Housekeeping that quietly costs links

- **The www variant must resolve.** A `www.` host returning 522 or hanging means every link anyone builds to the www spelling is dead. Add the redirect to the apex (or the reverse) and test it with curl, not in a browser that silently corrects.
- **Trailing slashes must agree** across internal links, canonical, OG url, and the sitemap. Pick one spelling, redirect the other with a 301/308, and make internal links use the canonical form directly instead of relying on the redirect.
- **No catch-all 404.** An SPA that renders a blank shell with the homepage title for unmatched URLs turns every mistyped inbound link into a soft 404 that Google may index.
