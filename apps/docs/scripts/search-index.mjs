#!/usr/bin/env node
/**
 * Builds src/lib/search-index.json for the ⌘K search: the subsection headings and
 * the props of every docs page, read from the section components' source.
 * Runs before `dev` and `build`; the output is committed so typecheck works without it.
 *
 * It reads literal text only: <Section id="…">, <Subsection title="…"> and the
 * `{ name: '…', …, description: '…' }` rows of a PropsTable (with `of: '…'`
 * when the row belongs to a page's second component). Pages with the
 * documentation layout (app/docs/<slug>/page.tsx) are read whole: their
 * headings are <ArticleSection>, <ArticleSubsection>, <Step> and <Example>
 * with a literal title="…" (and id="…" when the anchor isn't the title's slug).
 *
 * An entry inside <PlatformOnly platform="…"> (or a prop row with
 * `platforms: ['…']`) records that platform: the search shows it next to the
 * page's name ("Install · React Native") and opens the page on that platform.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { platformAt, platformRanges } from './platform-ranges.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = ['components.tsx', 'marketing-docs.tsx', 'foundations.tsx', 'guides.tsx'].map((f) => join(root, 'src/components', f));
/** Pages with their own route: the slug is the folder's name. */
const articlePages = ['button', 'install', 'input', 'field', 'textarea', 'checkbox', 'radio-group', 'switch'];

/** Same as slugify() in src/lib/slugify.ts: the ids the entries link to. */
const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// A JS string literal in any of the three quotes, with escapes.
const str = String.raw`(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|\x60((?:[^\x60\\]|\\.)*)\x60)`;
const unquote = (m, i) => (m[i] ?? m[i + 1] ?? m[i + 2] ?? '').replace(/\\(.)/g, '$1');

const entries = [];
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  // Each <Section … id="x"> (or <DocsSection, its alias in marketing-docs.tsx) runs until the next one.
  const starts = [...source.matchAll(/<(?:Docs)?Section\s+id="([^"]+)"/g)];
  starts.forEach((start, i) => {
    const page = start[1];
    const body = source.slice(start.index, starts[i + 1]?.index ?? source.length);
    for (const m of body.matchAll(/<Subsection[^>]*?\stitle="([^"]+)"(?:[^>]*?\sdescription="([^"]*)")?/g)) {
      entries.push({ kind: 'heading', page, anchor: slugify(m[1]), title: m[1], text: m[2] ?? '' });
    }
    for (const m of body.matchAll(new RegExp(String.raw`\{\s*name:\s*${str},.*?description:\s*${str}\s*\}`, 'g'))) {
      const name = unquote(m, 1);
      entries.push({ kind: 'prop', page, anchor: `${page}-prop-${slugify(name)}`, title: name, text: unquote(m, 4) });
    }
  });
}

const props = (body, page, ranges) => {
  for (const m of body.matchAll(new RegExp(String.raw`\{\s*name:\s*${str},.*?description:\s*${str}\s*\}`, 'g'))) {
    const name = unquote(m, 1);
    const only = /platforms:\s*\[\s*'(react|native)'\s*\]/.exec(m[0])?.[1] ?? platformAt(ranges, m.index);
    // A row of a second component on the page (of: 'Fieldset'): its own anchor and title (propAnchor in props-table.tsx).
    const of = /\bof:\s*'([^']+)'/.exec(m[0].slice(0, m[0].lastIndexOf('description:')))?.[1];
    const anchor = `${page}-prop-${slugify(of ? `${of}-${name}` : name)}`;
    entries.push({ kind: 'prop', page, anchor, title: of ? `${of} ${name}` : name, text: unquote(m, 4), ...(only ? { platform: only } : {}) });
  }
};

for (const page of articlePages) {
  const source = readFileSync(join(root, 'src/app/docs', page, 'page.tsx'), 'utf8');
  const ranges = platformRanges(source);
  for (const m of source.matchAll(/<(?:ArticleSection|ArticleSubsection|Step|Example)\b([^>]*?)\stitle="([^"]+)"/g)) {
    const title = m[2];
    // The tag's attributes up to its first `>`: an id="…" there is the anchor.
    const tag = source.slice(m.index, source.indexOf('>', m.index + m[0].length));
    const id = /\sid="([^"]+)"/.exec(tag)?.[1];
    const description = /\sdescription="([^"]*)"/.exec(tag)?.[1] ?? '';
    const only = platformAt(ranges, m.index);
    entries.push({ kind: 'heading', page, anchor: id ?? slugify(title), title, text: description, ...(only ? { platform: only } : {}) });
  }
  props(source, page, ranges);
}

const out = join(root, 'src/lib/search-index.json');
writeFileSync(out, JSON.stringify(entries, null, 1) + '\n');
const count = (k) => entries.filter((e) => e.kind === k).length;
process.stderr.write(`✓ search index: ${count('heading')} headings, ${count('prop')} props → src/lib/search-index.json\n`);
