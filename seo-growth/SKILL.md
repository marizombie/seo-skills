---
name: seo-growth
description: SEO and AI-answer strategy for a small product site — keyword and intent research without a paid subscription, content architecture that avoids thin pages, backlinks and what Domain Rating is actually worth, competitor website teardowns, getting cited by ChatGPT/Claude/Perplexity, and Search Console measurement. Use this whenever the user mentions SEO, keywords, search traffic, ranking, backlinks, domain rating/DR/DA, link building, directories or launch platforms, blog content plans, competitor sites, llms.txt, AI search visibility or GEO, Search Console or Bing Webmaster Tools, or asks why pages are not indexed or not getting clicks — even if they only ask for "a blog post" or "better meta tags" for a site that needs traffic. For the mechanics of robots.txt, noindex, canonicals and hreflang, use the seo-metadata skill instead.
---

# SEO growth

What this covers: deciding what to publish, why a page does or does not get traffic, and how a small site earns authority and gets named by AI assistants. The mechanics of crawl and index control (robots.txt, noindex, canonical, hreflang, X-Robots-Tag) live in the **seo-metadata** skill. Prose written for humans goes through the **writing-style** skill.

## Four stages, and the lever for each

Almost every wasted month comes from working on the wrong stage.

| Stage | Question | Lever | Time to signal |
|---|---|---|---|
| Crawled | Can a bot fetch it? | robots.txt, status codes, www and slash redirects, JS-gated content | hours |
| Indexed | Did Google keep it? | domain age, authority, whether the page adds anything to the index | weeks to months |
| Ranked | Does it beat the pages already there? | intent match, depth, internal links, refreshes | weeks |
| Cited | Do assistants name you? | third-party roundups, llms.txt, schema, crawler access | months |

Diagnose which stage you are stuck at before proposing work. The Search Console status table in `references/measurement-and-tooling.md` does this in one look, and it is the fastest way to stop a rewrite that was never going to help.

## Start here on a new project

1. **Connect Search Console and Bing Webmaster Tools on the production domain**, submit the sitemap to both, turn on IndexNow. Without this every content decision is a guess. It needs the site owner, so raise it immediately rather than working around it.
2. **Mechanical check with curl**, not a browser: robots.txt, a Googlebot-UA fetch, canonicals, `index, follow`, http→https, trailing-slash redirect, a real 404 on a bogus URL, the `www` variant actually resolving, content present in raw HTML.
3. **Search the brand name.** If the site is not the first result, indexing or authority is the problem, not content.
4. **Read the competitors' sites** (`references/competitor-teardown.md`) and write down which page types you could fill with knowledge you genuinely have.
5. **Mine demand before writing** (`references/keyword-mining.md`). Save the mine output as a dated file first, pages second.

## Guardrails

These are the ones that have actually prevented damage. They override any tactic that seems to suggest otherwise.

- **No page per keyword, competitor, city, OS or audience.** Merge overlapping intents into one strong page. Volume-driven page inventories go stale, duplicate each other, and read as doorway pages. A topic with no original answer gets dropped, not padded.
- **Never invent a fact about a competitor, a review, or a customer.** Read prices and limits from the vendor's own page, link the source, and put `Last verified: YYYY-MM-DD` beside anything that can change.
- **Complaint themes in aggregate, never a fabricated quote.**
- **Every post is human-approved before publishing.** Bulk AI publishing is what Google's scaled content abuse policy exists to catch, and it can take a whole site down. Publish as draft by default, cap the rate per site, never as a background job.
- **No paid links, link exchanges, directory blasts, guest-post farms, or "DR guarantee" products.** Manual action risk, no qualified traffic.
- **Do not scrape Google or SEO vendors.** Licensed APIs only. Fetch ordinary pages politely.
- **Product facts come from the repo's source of truth** (a site config file, `llms.txt`), not from memory. If a draft contradicts those files, the files win.
- **Never fabricate a metric to fill a field.** Delete the field instead. See `references/measurement-and-tooling.md`.

## Content architecture

**Pillar and cluster.** One pillar page per broad term, children answering one sub-question each, every child linking up, the pillar linking down to all of them. Internal linking is the part humans stop maintaining around page 15, and it is the part an agent maintains well.

**One page per intent cluster, not per question.** When five questions share a root cause, they are one page whose H2s are the questions verbatim, each answered in its first sentence.

**Comparisons are decision pages.** Verdict near the top, the same visible criteria across the set, an explicit "where the other product wins" section, a date, and facts checked against the competitor's current pricing page. Three honest comparisons beat thirty generated ones.

**Every new page ships with:**

- a registry or sitemap entry, and the sitemap check command run
- a unique title, description and self-referencing canonical
- exactly one H1
- at least one contextual inbound link from body copy on an existing page, with descriptive anchor text ("record Mac system audio", never "learn more")
- product facts readable as HTML text, not only inside screenshots, video, tabs or client-only UI
- a written `alt` on every `<img>`, including video posters and thumbnails inside shared components, that says what the picture shows (reuse the media's existing description or the video's label). Never `alt=""` on a content image: SEO crawlers (Ahrefs, Lighthouse) flag it on every page the component appears on. Grep for `alt=""` before shipping
- a dated QA note recording what was checked

**Refresh before you publish.** A page that already has impressions responds faster to a better title than a new page does to existing. Rewrite the title in the wording people actually typed, change the section that makes the new title honest, bump the `updated` date.

## Authority and links, in one paragraph

Domain Rating is Ahrefs' third-party estimate, not a Google ranking factor and not a target. Chasing the number invites the tactics that carry risk and bring no buyers. What moves both DR and rankings is the same thing: links people chose to give. For a small product, the highest value placements are third-party roundups (which is also where AI assistants get their answers), one citeable original asset, and YouTube descriptions pointing at the page whose transcript the video reuses. Details, plus the directory and launch-platform traps, in `references/authority-and-links.md`.

## AI answer visibility

Being named by an assistant is mostly not an on-site job: assistants repeat the roundups that already answer the query. On-site, three things matter — a current `llms.txt`, schema that matches visible page text (FAQ schema only where the same questions are visible, word for word), and evidence that GPTBot, ClaudeBot and PerplexityBot actually arrive. Measure with a stable set of eight buying-intent queries run monthly. Full method in `references/ai-answer-visibility.md`.

Bing matters as much as Google here, because Copilot and part of ChatGPT's search grounding run on Bing's index.

## Set up the repeatable half

Once a site has content worth maintaining, copy `templates/seo-plays.md` into the repo as `SEO-PLAYS.md`, fill in the placeholders from the project, and copy `templates/seo-play-command.md` to `.claude/commands/seo-play.md`. That gives seven runnable plays (complaint mining, PAA mining, YouTube scripts, cluster linking, the AI layer, recommendation testing, Search Console mining), each with its prompt, output path and cadence. `templates/search-visibility-scorecard.csv` is the monthly tracking sheet.

Do not schedule a play that needs a human or a credential nobody has connected yet. Say plainly which half an agent can run and what the owner must supply; never simulate the blocked half.

## References

| File | Read it when |
|---|---|
| `references/keyword-mining.md` | Planning what to write; no keyword tool budget; a page gets impressions but no clicks |
| `references/competitor-teardown.md` | Analysing a competitor's site; designing comparison, customer-story, tool or use-case pages |
| `references/authority-and-links.md` | Backlinks, DR/DA, directories, launch platforms, link outreach, "why is nothing indexed" |
| `references/ai-answer-visibility.md` | llms.txt, schema, AI crawlers, being recommended by assistants, GEO |
| `references/measurement-and-tooling.md` | Search Console and Bing, new-domain expectations, scorecards, which paid data source to buy |
