---
description: Run one of the seven SEO plays from SEO-PLAYS.md
argument-hint: <play numbers, e.g. 2 or 1,7>
allowed-tools: Read, Write, Edit, Bash, Grep, Glob, WebSearch, WebFetch
---

Run SEO play(s) **$ARGUMENTS** from `SEO-PLAYS.md`.

1. Read `SEO-PLAYS.md`. Follow "Rules that apply to every play" — they override anything an individual play seems to suggest.
2. For each requested play, run the prompt in its section verbatim, against the sources and the seed list that section names.
3. Write the play's output file to the path its section gives, dated today.
4. If the play says it needs a human or credentials, do the half an agent can do, then stop and say exactly what the founder has to supply. Do not simulate the blocked half.
5. If the play produced page changes, run the project's sitemap and typecheck commands.
6. Finish by updating the "First run" / "Status" line in that play's section of `SEO-PLAYS.md`.

With no arguments, read `SEO-PLAYS.md` and report which plays are due based on each one's cadence and the date of its last output file.
