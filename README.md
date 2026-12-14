# SEO skills

[Claude Code skills](https://code.claude.com/docs/en/skills) that help a small website get found on Google, named by AI assistants, and used by AI browser agents.

| Skill | What it does | Try asking |
|---|---|---|
| [`seo-growth`](seo-growth/SKILL.md) | Finds out why a site gets no traffic, then plans what to publish. Covers keyword research without a paid tool, competitor sites, backlinks and AI answers. | "Why are my pages not indexed?" |
| [`agentic-browsing`](agentic-browsing/SKILL.md) | Gets a site ready for Lighthouse's Agentic Browsing checks: `llms.txt`, WebMCP form metadata, accessible names and layout shift. Includes an audit script. | "Make this site agent-ready" |

## Install

```bash
git clone https://github.com/marizombie/seo-skills.git
mkdir -p ~/.claude/skills
cp -r seo-skills/seo-growth seo-skills/agentic-browsing ~/.claude/skills/
```

This makes them available in all your projects. For a single project, copy them into its `.claude/skills/` folder instead.

Claude loads a skill when your request matches it. You can also call one by name: `/seo-growth` or `/agentic-browsing`.

## What's inside `seo-growth`

It starts by working out where you are stuck: crawled, indexed, ranked or cited. Each stage has a different fix.

- **`references/`**: five guides on keyword mining, competitor teardowns, links and Domain Rating, AI answer visibility, and measurement.
- **`templates/seo-plays.md`**: seven repeatable SEO tasks with prompts, such as mining competitor complaints or checking Search Console weekly. Copy it into your repo and fill in the placeholders.
- **`templates/seo-play-command.md`**: a slash command that runs those tasks, for example `/seo-play 2`.
- **`templates/search-visibility-scorecard.csv`**: a monthly tracking sheet.

The skill also sets limits. It tells Claude never to make a page per keyword, invent reviews or metrics, or use paid links. It also asks for your approval before any post goes live.

`seo-growth` mentions two other skills, `seo-metadata` and `writing-style`. They aren't in this repo yet, and it works without them.

## Run the audit script on its own

The script in `agentic-browsing` checks any running site, with or without Claude. It needs Node.js and Playwright. Run this from your website's project folder:

```bash
npm install -D playwright
npx playwright install chromium
node ~/.claude/skills/agentic-browsing/scripts/audit-agentic.mjs http://localhost:3000 / /pricing/
```

The first argument is the site, the rest are the pages to check. Part of the output from a broken test page:

```
  FAIL  <html> has no lang attribute.
  FAIL  2 interactive element(s) with no accessible name:
          <input id="email" type="email">
          <button><svg width="10" height="10"></svg></button>
  FAIL  1 image/video without reserved space:
          img x.png
  ok    CLS 0
```

It exits with code 1 when a check fails, so you can use it in CI.

## License

[MIT](LICENSE). Use, change and share these skills anywhere, including in commercial work. If you share a copy, keep the license file with it.

If they help you, a link back is welcome:

> Based on [SEO skills](https://github.com/marizombie/seo-skills) by marizombie.
