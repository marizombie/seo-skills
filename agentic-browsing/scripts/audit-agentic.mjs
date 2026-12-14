#!/usr/bin/env node
/**
 * Checks a running site against the four groups in Lighthouse's Agentic Browsing
 * category, without needing Chrome 150 or the WebMCP origin trial.
 *
 *   node audit-agentic.mjs <base-url> [path ...]
 *   node audit-agentic.mjs http://localhost:3000 / /pricing/ /restore/
 *
 * Needs Playwright resolvable from the working directory:
 *   npx playwright install chromium --no-shell
 *
 * Exit code 1 when any check fails. Informational findings never fail the run.
 */

const [, , base, ...argPaths] = process.argv;

if (!base || base.startsWith('-')) {
  console.error('usage: audit-agentic.mjs <base-url> [path ...]');
  process.exit(2);
}

const origin = new URL(base).origin;
const paths = argPaths.length ? argPaths : ['/'];

// The script usually lives outside the project it is auditing, so Playwright has to
// be resolved against the working directory rather than against this file.
let chromium;
try {
  const { createRequire } = await import('node:module');
  const { pathToFileURL } = await import('node:url');
  const { join } = await import('node:path');
  const requireFromCwd = createRequire(pathToFileURL(join(process.cwd(), 'noop.js')));
  try {
    // Playwright ships CommonJS, so require gives the named exports directly.
    ({ chromium } = requireFromCwd('playwright'));
  } catch {
    ({ chromium } = await import('playwright'));
  }
  if (!chromium) throw new Error('playwright loaded without a chromium export');
} catch {
  console.error(
    'Playwright is not resolvable from here.\n' +
      'Run this from a project that depends on it, or: npx playwright install chromium --no-shell',
  );
  process.exit(2);
}

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.log(`  FAIL  ${msg}`);
};
const warn = (msg) => console.log(`  info  ${msg}`);
const pass = (msg) => console.log(`  ok    ${msg}`);

// ---------------------------------------------------------------- llms.txt

console.log(`\n== llms.txt (${origin}/llms.txt)`);
try {
  const res = await fetch(`${origin}/llms.txt`, { redirect: 'follow' });
  if (res.status === 404) {
    warn('404 — audit reports Not Applicable. Add one: https://llmstxt.org/');
  } else if (res.status >= 500) {
    fail(`${res.status} — a server error on llms.txt fails the audit outright.`);
  } else if (!res.ok) {
    fail(`${res.status} — llms.txt is not being served.`);
  } else {
    const type = res.headers.get('content-type') || '';
    const body = await res.text();
    if (!type.includes('text/plain') && !type.includes('text/markdown')) {
      fail(`Content-Type is "${type}", expected text/plain.`);
    } else {
      pass(`200, ${type}, ${body.length} bytes`);
    }
    if (!/^#\s+\S/m.test(body)) fail('No "# Title" heading — llms.txt must start with one.');
    if (!/^>\s+\S/m.test(body)) warn('No "> summary" blockquote after the title.');
    if (!/\[[^\]]+\]\(https?:\/\//.test(body)) warn('No absolute links to key pages.');
    if (/<html|<!doctype/i.test(body)) fail('Served HTML, not Markdown — a route is swallowing the path.');
  }
} catch (error) {
  fail(`Could not fetch llms.txt: ${error.message}`);
}

// ---------------------------------------------------------------- pages

const browser = await chromium.launch();
const context = await browser.newContext();

/** Runs in the page. Returns everything the four audit groups need. */
const collect = () => {
  const visible = (el) => el.getClientRects().length > 0;
  const hiddenFromTree = (el) => el.closest('[aria-hidden="true"]') !== null;

  const accessibleName = (el) => {
    const label = el.getAttribute('aria-label');
    if (label && label.trim()) return label.trim();

    const labelledBy = el.getAttribute('aria-labelledby');
    if (labelledBy) {
      const text = labelledBy
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? '')
        .join(' ')
        .trim();
      if (text) return text;
    }

    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName)) {
      if (el.id) {
        const explicit = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (explicit?.textContent.trim()) return explicit.textContent.trim();
      }
      const wrapping = el.closest('label');
      if (wrapping?.textContent.trim()) return wrapping.textContent.trim();
      if (el.type === 'submit' || el.type === 'button') return el.value || '';
      return el.title || '';
    }

    const text = (el.textContent || '').trim();
    if (text) return text;

    const img = el.querySelector('img[alt]:not([alt=""])');
    if (img) return img.getAttribute('alt');

    const svgTitle = el.querySelector('svg > title');
    if (svgTitle?.textContent.trim()) return svgTitle.textContent.trim();

    return el.title || '';
  };

  const brief = (el) => el.outerHTML.replace(/\s+/g, ' ').slice(0, 120);

  const interactive =
    'a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=checkbox], [role=tab], [tabindex]:not([tabindex="-1"])';

  const unnamed = [...document.querySelectorAll(interactive)]
    .filter((el) => visible(el) && !hiddenFromTree(el))
    .filter((el) => !accessibleName(el))
    .map(brief);

  const forms = [...document.querySelectorAll('form')].map((form) => ({
    brief: brief(form),
    toolname: form.getAttribute('toolname'),
    tooldescription: form.getAttribute('tooldescription'),
    fields: [...form.querySelectorAll('input:not([type=hidden]):not([type=submit]), select, textarea')].map(
      (field) => ({
        id: field.id || field.getAttribute('name') || brief(field),
        name: field.getAttribute('name'),
        paramDescription: field.getAttribute('toolparamdescription'),
      }),
    ),
  }));

  const unsizedMedia = [...document.querySelectorAll('img, video')]
    .filter((el) => visible(el))
    .filter((el) => {
      const ratio = getComputedStyle(el).aspectRatio;
      const declared = el.getAttribute('width') && el.getAttribute('height');
      return !declared && (ratio === 'auto' || !ratio);
    })
    .map((el) => `${el.tagName.toLowerCase()} ${el.getAttribute('src') || el.currentSrc || '(no src)'}`);

  const tools = (() => {
    const ctx = navigator.modelContext ?? window.agent ?? null;
    if (!ctx) return null;
    const listed = ctx.tools ?? ctx.listTools?.() ?? [];
    return Array.isArray(listed) ? listed.map((t) => t.name ?? String(t)) : [];
  })();

  return {
    lang: document.documentElement.lang,
    title: document.title,
    unnamed,
    forms,
    unsizedMedia,
    tools,
  };
};

const measureCls = () =>
  new Promise((resolve) => {
    let total = 0;
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) total += entry.value;
    });
    observer.observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => {
      observer.disconnect();
      resolve(Number(total.toFixed(4)));
    }, 2000);
  });

for (const path of paths) {
  const url = new URL(path, origin).href;
  console.log(`\n== ${url}`);
  const page = await context.newPage();

  try {
    const response = await page.goto(url, { waitUntil: 'load' });
    if (!response || !response.ok()) {
      fail(`HTTP ${response?.status() ?? 'no response'}`);
      await page.close();
      continue;
    }

    const clsValue = await page.evaluate(measureCls);
    const result = await page.evaluate(collect);

    // Accessibility for agents
    if (!result.lang) fail('<html> has no lang attribute.');
    if (result.unnamed.length) {
      fail(`${result.unnamed.length} interactive element(s) with no accessible name:`);
      for (const el of result.unnamed.slice(0, 10)) console.log(`          ${el}`);
    } else {
      pass('every interactive element has an accessible name');
    }

    // Layout stability
    if (result.unsizedMedia.length) {
      fail(`${result.unsizedMedia.length} image/video without reserved space:`);
      for (const el of result.unsizedMedia.slice(0, 10)) console.log(`          ${el}`);
    } else {
      pass('all media reserves its space');
    }
    if (clsValue > 0.1) fail(`CLS ${clsValue} (needs <= 0.1)`);
    else pass(`CLS ${clsValue}`);

    // WebMCP
    for (const form of result.forms) {
      if (!form.toolname || !form.tooldescription) {
        warn(`form missing toolname/tooldescription: ${form.brief}`);
      }
      for (const field of form.fields) {
        if (!field.name) warn(`field "${field.id}" has no name attribute — an agent cannot map it`);
        else if (!field.paramDescription) warn(`field "${field.name}" has no toolparamdescription`);
      }
    }
    if (result.forms.length && result.forms.every((f) => f.toolname && f.tooldescription)) {
      pass(`${result.forms.length} form(s) carry declarative WebMCP metadata`);
    }
    if (result.tools === null) warn('no WebMCP runtime API on this page (expected without the origin trial)');
    else warn(`registered WebMCP tools: ${result.tools.join(', ') || 'none'}`);
  } catch (error) {
    fail(error.message);
  }

  await page.close();
}

await browser.close();

console.log(`\n${failures === 0 ? 'All checks passed.' : `${failures} check(s) failed.`}`);
process.exit(failures === 0 ? 0 : 1);
