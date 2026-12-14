# Measuring, and choosing what data to pay for

## Connect these before writing anything

Google Search Console and Bing Webmaster Tools, both verified on the **production** property, sitemap submitted to both, IndexNow on in Bing. Until that exists there is nothing to mine, every content decision is a guess, and the weekly play that produces most of the compounding value cannot run. It is a 20-minute job that is almost always the blocking item, so say so explicitly and early rather than working around it.

Then capture a baseline: query, page, crawl and index reports, dated, in the repo.

## Reading Search Console per URL

The per-URL status names the problem. Confusing these wastes months:

| Status | What it means | The lever |
|---|---|---|
| Discovered – currently not indexed | Google has not fetched it. Crawl budget, authority, age. | Links, patience. Not rewriting. |
| Crawled – currently not indexed | Fetched, then declined. | Differentiation. The page says nothing the index lacks. |
| Duplicate, Google chose different canonical | A real bug. | Canonical, trailing slash, near-duplicate pages. |
| Indexed, impressions, no clicks | Ranking too low, or the title does not match the query. | Titles from real query wording; refresh the page. |

## What a new domain looks like when nothing is wrong

Eight days old, 36 URLs, homepage indexed, everything else "Discovered": that is the normal phase, not a fault. Google indexes the homepage, then sits on the rest for weeks deciding whether the site is worth the crawl budget. Six weeks to a few months before the long tail lands is typical.

Two things follow. First, do not let anyone conclude the content is bad at week two. Second, editing pages during that window neither blocks nor resets indexing: there is no cooling-off penalty, and a re-crawl of a changed page never removes it from the queue.

The one way editing can hurt: moving `lastModified` in the sitemap on every deploy. Google learns to ignore a field that always says "today". Bump it only when the content materially changed.

Before blaming authority, rule out the mechanical causes with curl, not a browser: robots.txt, a Googlebot-UA fetch returning 200, self-referencing canonicals, `index, follow`, http→https and slash redirects, a real 404 on a bogus URL, content present in the raw HTML rather than JS-gated, and a valid sitemap. If all of those pass, it is age and links.

## The scorecard

One row per page, reviewed monthly: URL, intended query/intent, rank, impressions, CTR, AI citations where available, conversion assists, freshness date, next action. The value is the last column. A scorecard with no "next action" is a report nobody acts on.

Measure organic **conversions**, not sessions. A page attracting readers who never buy is a cost, and the free-tool pages are where this shows up first.

## Never fabricate a metric

A placeholder search volume (`Math.random()`, a made-up difficulty score, an invented monthly traffic figure) is worse than a missing field, because it flows downstream into decisions and into documents nobody re-checks. Delete the field rather than filling it. If the number matters and you cannot source it, say the number is unavailable and what it would cost to get.

The same applies to competitor metrics, review counts, and "X% of users" claims.

## Choosing a data source

| Question you have | What answers it | Notes |
|---|---|---|
| What are people typing to reach **my** pages? | Search Console, Bing WMT | Free, owner-only, the best data you will have. A GSC MCP server or a 90-day CSV export both work. |
| Who currently occupies this results page, and what intent is Google serving? | A live SERP API (SerpApi and similar) | This is a *sensor*. Cache it; SERPs move slowly and every call is billed. |
| Volume, keyword difficulty, rank history, backlink profiles | DataForSEO, or Ahrefs/Semrush | Pay per request or per seat. Ask first whether any decision actually changes based on the answer. |
| Am I being cited by assistants? | Bing's AI Performance report, plus the manual query panel | See `ai-answer-visibility.md`. |
| Are AI crawlers arriving? | Server-side bot tracking at the edge | Not a third-party tool's job. |

Two traps worth naming:

- **A self-hosted SEO platform is not a library.** Open-source alternatives to Ahrefs are full applications with their own database, and most are a UI and agent layer over a paid data API you still bring a key for. Adopting one to fix a single API call means running a second service, and it often exposes MCP rather than HTTP, which is the wrong shape for a route handler. If the underlying data is what you want, call the data vendor directly.
- **Do not scrape search engines or SEO vendors.** It breaks their terms, gets IPs banned, and breaks constantly. Licensed APIs only. Fetching ordinary web pages politely is a different thing and is fine: honour robots.txt, identify yourself, one or two requests per host at a time, respect `Retry-After`, and take no for an answer — a 403 or a bot challenge is itself the finding, not an obstacle to route around.
