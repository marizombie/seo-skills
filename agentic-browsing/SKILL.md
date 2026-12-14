---
name: agentic-browsing
description: Make a website pass Lighthouse's Agentic Browsing category — llms.txt at the domain root, declarative WebMCP tool metadata on forms, accessible names on every interactive element, and zero layout shift. Use when asked to make a site agent-ready or AI-agent friendly, to add or review llms.txt or WebMCP, when a Lighthouse agentic browsing audit fails, or when auditing a site for how well an AI browser agent can read and operate it.
---

# Lighthouse agentic browsing

Lighthouse 13.3 added an **Agentic Browsing** category: deterministic checks on how well a site can be read and operated by a browser agent. It reports a pass ratio over its readiness checks, not a 0-100 score, and several audits are informational rather than pass/fail.

Source: https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring

Four groups of checks:

| Group | Audit | Verdict type |
|---|---|---|
| WebMCP integration | Registered WebMCP tools | informational list |
| WebMCP integration | Forms missing declarative WebMCP | informational |
| WebMCP integration | WebMCP schema validity | error on invalid schema |
| Discoverability | llms.txt | fails on server error, N/A on 404 |
| Accessibility | Accessibility for agents | pass/fail |
| Layout stability | Cumulative Layout Shift | pass/fail |

Running the category in Lighthouse itself needs Chrome 150+, and the WebMCP audits need the site registered for the WebMCP origin trial. Neither is needed to fix the underlying problems, and `scripts/audit-agentic.mjs` in this skill checks all four groups against any running site without them.

## 1. llms.txt

A Markdown summary of the site at the domain root, for agents that would otherwise crawl the whole site to work out its shape. Spec: https://llmstxt.org/

The audit is Not Applicable on a 404 (the file is optional) and **fails on a server error**, so a broken or half-configured route is worse than no file. Check three things beyond existence: status 200, `Content-Type: text/plain`, and that no edge rule, rewrite, or middleware exclusion swallows the path.

Structure it as:

```markdown
# Site or product name

> One-paragraph summary: what it is, who it is for, what it does.

## Product facts

- Platform, pricing, licensing, privacy stance — the answers an agent gets asked for
- Anything an agent would otherwise have to infer from marketing copy

## Useful pages

- [Page name](https://example.com/page/): what this page answers.
```

Write facts an agent can quote, not adjectives. Absolute URLs, one line per link, a short gloss after each. Keep it in the deployed static directory (`public/llms.txt` for Next.js) so it ships with the build, and re-check it whenever routes move.

## 2. Declarative WebMCP on forms

Lighthouse flags every `<form>` without both `toolname` and `tooldescription`. They turn the form into a tool an agent can call instead of guessing field by field:

```html
<form toolname="newsletter_signup" tooldescription="Subscribes the user to the weekly newsletter">
  <input name="email" type="email" toolparamdescription="The user's email address">
  <button type="submit">Sign Up</button>
</form>
```

Rules that matter:

- `toolname` is action-oriented and snake_case: `book_appointment`, `request_restore_link`.
- `tooldescription` says what the tool does **and when an agent should reach for it**.
- Every field carries a real `name` attribute. An agent maps parameters by name, and a React form driven only by `useState` often has an `id` and no `name` at all.
- `toolparamdescription` on each input says what the value should be, not what the label already says.

### In a React/TypeScript codebase

These are plain lowercase HTML attributes, so React passes them through to the DOM untouched. TypeScript is the only thing that objects. Add a declaration file once (see `templates/webmcp.d.ts`), which augments `FormHTMLAttributes`, `InputHTMLAttributes`, `SelectHTMLAttributes` and `TextareaHTMLAttributes`.

### Imperative registration

`navigator.modelContext.registerTool()` exposes actions that are not forms. It is gated behind the WebMCP origin trial and the API surface is still moving, so do not add it to a production site on your own initiative: flag it as a decision, and if it goes in, feature-detect before touching the object.

## 3. Accessibility for agents

The filtered subset of the accessibility audits an agent depends on. An agent reads the accessibility tree; an unnamed control is a control it cannot ask for by name.

- Every interactive element has an accessible name: text content, `aria-label`, `aria-labelledby`, or an `alt` on a nested image. Icon-only buttons are the usual offender — a close button, a copy button, a hamburger menu.
- Every form control has a programmatic label: `<label for>`, a wrapping `<label>`, or `aria-label`. Placeholder text is not a label.
- Roles are valid and nested correctly: no `role="listitem"` outside a list, no ARIA attribute on an element whose role forbids it.
- Content an agent has to read is in the tree, not hidden behind `aria-hidden` on an ancestor or a zero-size container.
- `<html lang>` is set.

Prefer semantic HTML over ARIA patched on afterwards. A `<button>` needs no role.

## 4. Layout stability (CLS)

An agent clicks by coordinate. A layout that moves after paint makes it click the wrong thing, so CLS is a correctness problem here, not a comfort one.

- Every `<img>` and `<video>` carries `width` and `height` attributes at the file's real pixel size, or an explicit `aspect-ratio` in CSS. With Tailwind preflight (`height: auto`) the attributes only set the ratio, so the rendered layout does not change — the space is just reserved before the file loads.
- Store the intrinsic size next to the asset path, so the next capture cannot be added without one. Enforce it in the type if the media list is typed.
- Self-host fonts with `font-display: swap` and a metric-matched fallback. `next/font` does both.
- Reserve space for anything injected after load: banners, embeds, consent bars.
- Never insert content above existing content once the page has painted.

## Running the audit

```bash
node ~/.claude/skills/lighthouse-agentic-browsing/scripts/audit-agentic.mjs \
  http://localhost:3000 / /pricing/ /restore/
```

It needs Playwright resolvable from the current directory (`npx playwright install chromium --no-shell` if the browser is missing). Paths default to `/`. It prints a per-page verdict, exits non-zero on a failure, and covers:

- llms.txt status, content type, and structure, once per origin
- forms without `toolname`/`tooldescription`, fields without `name`/`toolparamdescription`
- interactive elements with no accessible name, plus `<html lang>`
- images and videos with no reserved space
- measured CLS
- WebMCP tools registered at runtime, when the API is present

A clean run is evidence the underlying problems are fixed. It is not a substitute for the real category on a site that has the origin trial: run Lighthouse in Chrome 150+ for the schema-validity audit.

## Order of work

1. Run the script and read the actual failures. Do not guess at them.
2. llms.txt first: highest value, no code risk.
3. CLS and accessible names next: both are real user-facing bugs, not agent-only.
4. Declarative WebMCP on forms last, since it is informational in the report.
5. Re-run the script. Typecheck if the codebase is TypeScript.
