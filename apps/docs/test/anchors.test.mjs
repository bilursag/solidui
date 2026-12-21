import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Anchors stop below the sticky header and docs bar through one rule on the
// scroller (app/globals.css). These checks keep the pieces of that rule together.
const src = new URL('../src/', import.meta.url).pathname;
const read = (path) => readFileSync(join(src, path), 'utf8');

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|css)$/.test(name) ? [path] : [];
  });
}

test('the scroller reserves the header, the docs bar and a gap', () => {
  const css = read('app/globals.css');
  assert.match(css, /scroll-padding-top:\s*calc\(var\(--site-header-h\) \+ var\(--docs-bar-h\) \+ var\(--anchor-gap\)\)/);
});

test('every docs bar variant has a first-paint height in the stylesheet', () => {
  const css = read('app/globals.css');
  const shell = read('components/docs-shell.tsx');
  const mark = shell.match(/data-docs-bar=\{([^}]+)\}/);
  assert.ok(mark, 'the shell marks its bar');
  const variants = [...mark[1].matchAll(/'(\w+)'/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(variants)].sort(), ['article', 'index', 'page']);
  for (const v of new Set(variants)) {
    assert.ok((css.match(new RegExp(`\\[data-docs-bar='${v}'\\]`, 'g'))?.length ?? 0) >= 2, `${v}: one height below 1024 px, one above`);
  }
});

test('the site header height matches --site-header-h (4rem = h-16)', () => {
  assert.match(read('app/globals.css'), /--site-header-h:\s*4rem/);
  assert.match(read('components/site-header.tsx'), /sticky top-0[^"]*"[\s\S]{0,80}h-16/);
});

test('no target adds its own scroll margin on top of the shared offset', () => {
  const offenders = files(src).filter((f) => /\bscroll-mt-|scroll-margin-top/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(offenders, []);
});
