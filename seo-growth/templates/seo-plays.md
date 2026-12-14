# SEO plays: agent runbook

<!-- Template. Replace every <PLACEHOLDER>, delete plays that do not apply, and keep the
     "Rules that apply to every play" section at the top of whatever survives. -->

Seven repeatable plays for search and AI-answer visibility. Each is written so an agent can run it start to finish without asking what to do, and so a human can tell afterwards whether it was run properly.

Nothing here is scheduled. Run a play when you want it run:

```
/seo-play 2              # run one play
/seo-play 1,7            # run several
```

## Rules that apply to every play

These override anything a play seems to suggest.

1. **The content plan's guardrails win.** No page per keyword, per competitor, or per city. Overlapping intents merge into one strong page. A topic with no original answer gets dropped, not padded.
2. **Never invent a fact about a competitor, a review, or a customer.** Quote only what a source actually says, link it, and put `Last verified: YYYY-MM-DD` next to any claim that can change. Check review-site snippets against the vendor's own page before publishing them.
3. **No fabricated review quotes.** Complaint themes in aggregate are fine. An invented one-star quote is not.
4. **Every new page** gets: a registry/sitemap entry, a unique title/description/canonical, one H1, at least one contextual inbound link from body copy on an existing page, and a dated note in <QA_DIR>. Then <SITEMAP_CHECK_COMMAND>.
5. **Verification commands:** <SAFE_CHECK_COMMANDS>. <ANY_COMMANDS_NOT_TO_RUN>
6. **Product facts come from <SOURCE_OF_TRUTH_FILES>**, not from memory. If a play produces a claim those files contradict, the files win.

---

## Play 1 — Mine competitor complaints

**Sources:** G2, Capterra, Trustpilot, the app stores, Reddit, vendor support forums. **Competitor set:** <LIST>. Size it to the market; ten is plenty for a niche.

**Prompt.**
> Search <SOURCES> for 1- and 2-star reviews of <COMPETITORS>. Collect complaints verbatim where the source quotes them. Group into themes, rank by how many independent reviewers raised each. For each theme give: the theme in the reviewer's own words, number of sources, source URLs, and whether <PRODUCT> genuinely does better (check <SOURCE_OF_TRUTH>; if it does not, say so). Output a table to <QA_DIR>/competitor-complaints-YYYY-MM-DD.md. Do not write any page yet.

**Then.** Themes with 3+ independent sources and a genuine answer become a section or a page. Themes with no answer stay in the file, flagged as product input.

**Cadence:** quarterly.

## Play 2 — Mine People Also Ask

**Seeds:** <6 SEED TERMS>

**Prompt.**
> For each seed term, collect every question in a People Also Ask or related-questions block. Expand two levels. Deduplicate. For each surviving question record the exact wording, the seed it came from, how many seeds surfaced it, and which existing page already answers it. Write to <QA_DIR>/paa-YYYY-MM-DD.md sorted by how many seeds surfaced each question.

**Then.** Already answered → make an H2 match the wording. A cluster of unanswered related questions → one page, questions verbatim as H2s, each answered in its first sentence, with FAQ schema whose text matches the visible body word for word. One big unanswered question → its own page.

**Cadence:** monthly.

## Play 3 — Make YouTube carry the ranking pages

**Prompt.**
> Take the top 10 pages by impressions from the latest Search Console export. For each, write a YouTube title under 60 characters using the page's keyword; a 2-4 minute script in the voice of <WRITING_STYLE_SKILL>, written to be spoken, with every on-screen action called out; chapter markers; and a description whose first line is the answer and whose second line is the page's canonical URL. Save each to video-scripts/<slug>.md. Do not publish anything.

**Then.** After a video is up, add the script to the page as a visible `## Transcript` section and record the video URL in the post's registry entry.

**Needs a human** to record. Queue scripts in batches.

## Play 4 — Keep the clusters linked

**Prompt.**
> For every page, list the internal links it contains and the ones pointing at it. Flag: pages with no contextual inbound link from body copy (a hub listing does not count); child pages not linking up to their pillar; pillars missing a child; links to paths that do not exist; generic anchor text ("learn more", "click here"). Write to <QA_DIR>/internal-links-YYYY-MM-DD.md, then fix everything flagged with descriptive anchors. Do not add a link that does not help the reader at that point in the sentence.

**Cadence:** after every batch of two or more new pages, monthly otherwise.

## Play 5 — Keep the AI-readable layer current

**Prompt.**
> (1) Fetch <SITE>/llms.txt and compare every URL in it against the sitemap and the content registry: list pages missing from llms.txt that belong there, URLs in it that 404, and product facts that disagree with <SOURCE_OF_TRUTH>. (2) Find pages with a visible FAQ section and no FAQ schema, and FAQ schema whose questions are not visible on the page. (3) Record AI crawler visits per bot for the last 30 days; if any of GPTBot, ClaudeBot or PerplexityBot is at zero, say so plainly, because a zero there means the site cannot be cited. Report to <QA_DIR>/ai-layer-YYYY-MM-DD.md.

**Cadence:** monthly, and after any page ships.

## Play 6 — Test whether you get recommended

**The queries.** Keep this list stable so runs are comparable: <8 BUYING-INTENT QUERIES>

**Prompt (extraction half).**
> Here are the answers from <assistant> for the eight buying-intent queries. For each query record: every product named, in order; whether <PRODUCT> was named at all; and the exact sentence describing it if so. Compare against the previous run. Report what changed, which competitors are named most often across all four assistants, and which specific claim about each frequently-named competitor is doing the work. Write to <QA_DIR>/ai-recommendation-YYYY-MM-DD.md.

**Needs a human** with fresh, personalisation-off sessions in four assistants, or an agent web-search baseline labelled as such.

**Cadence:** monthly.

## Play 7 — Mine Search Console and Bing weekly

**Prompt.**
> Pull the last 28 days from Search Console and Bing Webmaster Tools. Find every query with 10+ impressions and zero clicks, and every query where a page ranks 5-20 with a CTR below the position average. For each, name the page that ranks, the query people typed, and the current title. Propose a new title and meta description using the query's wording, and say which section of the page must change so the new title is honest. Write to <QA_DIR>/gsc-YYYY-MM-DD.md as a table. Then apply the top 10 and update each touched post's `updated` date.

**Cadence:** weekly. This is the one play that earns a recurring slot.

---

## Putting a play on a schedule

Schedule nothing that needs a human or a credential you do not have. Play 7 is the first candidate once both properties are connected:

```
/schedule create "weekly SEO mining" --cron "0 9 * * 1" --prompt "/seo-play 7"
```
