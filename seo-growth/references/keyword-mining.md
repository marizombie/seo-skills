# Finding what people actually type, without a keyword subscription

Paid tools sell search volume. Volume is the least useful number a small site has, because every term with real volume is already owned by a domain with 10 years and 50,000 referring domains. What a small site can win is phrasing nobody optimised for, and that phrasing is free to collect.

The organising insight: **people describe problems literally.** Nobody has ever searched "omnichannel messaging integration". They search "why cant i export my whatsapp chats into my crm". Every mine below is a way of harvesting literal language.

## Mine 1 — Competitor complaints

Where: G2, Capterra, Trustpilot, Software Advice, the Mac App Store / Google Play, the Chrome Web Store, AlternativeTo news, Reddit, the vendor's own support forum.

Pull the 1- and 2-star reviews for the products people actually compare against. Group the complaints into themes, rank the themes by how many independent reviewers raised each one.

For each theme record: the theme in the reviewer's own words, number of independent sources, source URLs, and whether your product genuinely does better.

Then:
- Theme with 3+ independent sources **and** a genuine answer from your product → a section on an existing page, or a new page if none fits.
- Theme with no answer → keep it in the file, flagged. That is product input, not content. It also belongs on the page as an honest "what we don't do" section, which is what makes the page read as a comparison rather than an advertorial.

Scale the competitor set to the market. "Top 50 competitors" is advice written for a market with 50 real competitors. Ten is plenty for a niche Mac app. Say so in writing when you deviate, with the reason, so the next run doesn't silently drift back.

Cadence: quarterly. Review corpora accumulate slowly and monthly runs return the same themes.

## Mine 2 — People Also Ask

Search each seed term, collect every question in the People Also Ask / related-questions block, then search each question found and collect its questions too. Two levels is enough. Deduplicate, and record how many seeds surfaced each question. That count is the closest free proxy for demand you will get.

The PAA box is Google stating, in its own words, which questions it wants answered on this topic.

The generic advice says one question per page. That collides with the no-thin-pages rule and produces a pile of 200-word pages. What works instead:

| Situation | What to do |
|---|---|
| Question already answered on the site | Make an H2 match the question's wording, answer it in the first sentence under it. Usually a two-line edit. |
| Cluster of related unanswered questions | **One** page whose H2s are the questions verbatim, each answered in its first sentence, with FAQ schema carrying the same pairs |
| One unanswered question big enough to carry a page | Its own page |

Cadence: monthly. PAA boxes change faster than review corpora.

## Mine 3 — Search Console and Bing, once you have data

This is the highest-yield mine, and the only one that needs credentials. Two queries:

1. Every query with 10+ impressions and zero clicks.
2. Every query where a page ranks 5-20 with a CTR below the position average.

For each: name the page that ranks, the query people actually typed, the current title. Propose a new title and meta description using the query's wording, and say which section of the page has to change so the new title stays honest.

Then apply the top 10 and bump the post's `updated` date. **Refreshing a page that already has impressions moves faster than publishing a new one.** Freshness on a page Google already knows beats volume on a page it has never seen.

Cadence: weekly. This is the one play that genuinely earns a recurring slot.

## Mine 4 — The brand query

Search your exact product name. If your own site is not the first result, nothing else in this file matters yet: the problem is indexing or authority, not content. Re-run monthly. A brand query still returning nothing a month after the sitemap was submitted is an indexing problem with a specific cause worth chasing, not a content problem to write your way out of.

## Turning a mine into pages

Write the mine output to a dated file (`manual_qa/paa-YYYY-MM-DD.md`) **before** writing any page. Two reasons: the next run diffs against it, and the file is the evidence that the pages came from observed demand rather than from a guess. Keep the questions with no page yet in a "backlog" section, with why they were skipped.
