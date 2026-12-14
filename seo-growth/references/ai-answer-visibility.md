# Getting cited by AI answers

A growing share of buying decisions never touch a results page. Someone asks an assistant "best X for Y" and reads the three products it names. Rank tracking cannot see this, so it has to be measured separately and worked on separately.

## What actually decides whether you get named

Mostly not your own site. When assistants answer a buying-intent query they synthesise the pages that already answer it, which are third-party roundups, review sites, and competitors' own "best X" posts. Being absent from those is the usual reason a product is never named, and the fix is distribution (see `authority-and-links.md`), not more on-site copy.

Your own site's job is narrower but real: be crawlable, be unambiguous about what the product is, and give a model sentences it can quote without paraphrasing you into something false.

## The three on-site pieces

### llms.txt

A plain-text file at the domain root describing what the product is and linking to the pages that matter, in absolute URLs. Serve it as `text/plain` with a 200. Check it is not excluded from whatever middleware counts traffic, or crawler arrivals there go uncounted.

Keep it honest and current: every significant new page gets an entry, and product facts in it must match the single source of truth in the codebase. Add a "Common questions and short answers" block written in the wording people search with, not in marketing wording. That block is the part models quote.

### Schema

Useful set for a small product site: `SoftwareApplication` and `Organization` sitewide, `BreadcrumbList` per page, `Article`/`BlogPosting` per post, `FAQPage` where there are visible questions.

One rule carries most of the value: **FAQ schema goes on a page only when the same questions and answers are visible on it, word for word.** Google ignores the rest, and Bing treats invisible markup as a quality signal pointing the wrong way. When a layout component gains an `faq` prop, document that contract on the component so the next person cannot get it wrong.

Never add self-serving aggregate-rating or review markup to chase star results.

### Crawler arrivals

If GPTBot, ClaudeBot, PerplexityBot and Googlebot are not arriving, you cannot be cited, and that is a different problem from not being chosen. Track it server-side: edge middleware that logs AI user agents (`@datafast/ai-crawl` does this in one line on Cloudflare Pages) beats reading log files. A zero for a bot over 30 days is a finding worth stating plainly.

## Measuring whether you get recommended

Keep a stable list of 8 buying-intent queries, phrased the way a buyer would phrase them, not the way you would:

- best <category> with <your differentiator>
- <category> with no subscription
- <big competitor> alternative that <the thing their users complain about>
- how do I <job to be done> and <the hard part>
- <category> that does not <thing people fear>
- cheap <premium competitor> alternative
- <category> with <specific feature>
- free <category> with no <common annoyance>

Run all eight through ChatGPT, Claude, Gemini and Perplexity in fresh sessions with memory and personalisation off. Twenty minutes by hand. An agent with web search can produce a web-grounded baseline, which is weaker but comparable over time — label which kind of run it was, because mixing them makes the trend meaningless.

For each query record: every product named, in order; whether you were named at all; the exact sentence describing you if so. Then diff against the previous run and note which competitors are named most often and **which specific claim about each one is doing the work**. That last column is the useful output: it tells you what sentence you are missing, and where it needs to exist for a model to find it.

Cadence: monthly. It moves slowly and the signal is the trend.

## Bing is not optional

Copilot and part of ChatGPT's search grounding run on Bing's index. A page Bing has not indexed cannot be cited by either. Submit the sitemap to Bing Webmaster Tools as well as Google, turn on IndexNow, and read Bing's AI Performance report once the site has enough indexed content for it to say anything.
