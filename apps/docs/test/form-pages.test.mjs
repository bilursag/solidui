import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { docsPages } from '../src/lib/docs-nav.ts';

// M1.7.2: the six form pages on the documentation layout. Their registration,
// the anchors links already point at, the search entries and the samples.

const read = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
const index = JSON.parse(read('lib/search-index.json'));
const pages = ['input', 'field', 'textarea', 'checkbox', 'radio-group', 'switch'];
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** The ids a page's source renders: prop rows (with `of`), their aliases, LegacyAnchors and explicit heading ids. */
function renderedIds(page) {
  const src = read(`app/docs/${page}/page.tsx`);
  const ids = new Set();
  for (const m of src.matchAll(/\{\s*name:\s*'([^']+)'(.*?)description:/g)) {
    const of = /\bof:\s*'([^']+)'/.exec(m[2])?.[1];
    ids.add(`${page}-prop-${slugify(of ? `${of}-${m[1]}` : m[1])}`);
    for (const a of /aliases:\s*\[([^\]]*)\]/.exec(m[2])?.[1].matchAll(/'([^']+)'/g) ?? []) ids.add(a[1]);
  }
  for (const m of src.matchAll(/<LegacyAnchors ids=\{\[([^\]]*)\]\}/g)) for (const a of m[1].matchAll(/'([^']+)'/g)) ids.add(a[1]);
  for (const m of src.matchAll(/\stitle="([^"]+)"/g)) ids.add(slugify(m[1]));
  return ids;
}

test('the six pages use the documentation layout, with their own route and out of [slug]', () => {
  const slugRoute = read('app/docs/[slug]/page.tsx');
  for (const page of pages) {
    assert.equal(docsPages.find((p) => p.slug === page)?.layout, 'article', page);
    assert.ok(existsSync(new URL(`../src/app/docs/${page}/page.tsx`, import.meta.url)), page);
    assert.doesNotMatch(slugRoute, new RegExp(`^\\s+'?${page}'?: `, 'm'), `${page} still in the [slug] map`);
  }
  assert.doesNotMatch(read('components/components.tsx'), /export function (Input|Field|Textarea|Checkbox|RadioGroup|Switch)Section\b/);
});

test('every anchor of the previous pages still exists', () => {
  const legacy = {
    input: ['input-prop-size', 'input-prop-leading-trailing', 'input-prop-invalid', 'input-prop-classname', 'input-prop-field-label-hint-error', 'input-prop-field-optional'],
    field: ['field-prop-label', 'field-prop-hint-error', 'field-prop-optional', 'field-prop-id', 'field-prop-legend', 'field-prop-disabled', 'field-prop-orientation'],
    textarea: ['textarea-prop-rows', 'textarea-prop-autoresize', 'textarea-prop-maxrows', 'textarea-prop-invalid'],
    checkbox: ['checkbox-prop-checked', 'checkbox-prop-defaultchecked', 'checkbox-prop-oncheckedchange', 'checkbox-prop-size', 'checkbox-prop-invalid', 'checkbox-prop-name-value-required'],
    'radio-group': ['radio-group-prop-value-defaultvalue', 'radio-group-prop-onvaluechange', 'radio-group-prop-name', 'radio-group-prop-size', 'radio-group-prop-orientation', 'radio-group-prop-required-disabled-invalid', 'radio-group-prop-radiogroupitem-value'],
    switch: ['switch-prop-checked-defaultchecked', 'switch-prop-oncheckedchange', 'switch-prop-size', 'switch-prop-invalid', 'switch-prop-name-value', 'switch-prop-disabled'],
  };
  for (const [page, anchors] of Object.entries(legacy)) {
    const ids = renderedIds(page);
    for (const a of anchors) assert.ok(ids.has(a), `${page}#${a}`);
  }
});

test('the search indexes each page: its sections, its props, one platform where the content is one platform’s', () => {
  for (const page of pages) {
    const entries = index.filter((e) => e.page === page);
    for (const anchor of ['installation', 'usage', 'examples', 'api-reference', 'accessibility']) {
      assert.ok(entries.some((e) => e.anchor === anchor), `${page}#${anchor}`);
    }
    assert.ok(entries.filter((e) => e.kind === 'prop').length >= 6, `${page}: props`);
    // Every indexed anchor is rendered by the page.
    const ids = renderedIds(page);
    for (const e of entries) assert.ok(ids.has(e.anchor), `${page}#${e.anchor} is not on the page`);
  }
  const at = (page, anchor) => index.find((e) => e.page === page && e.anchor === anchor);
  assert.equal(at('input', 'input-prop-leading').platform, 'react');
  assert.equal(at('input', 'input-prop-lefticon').platform, 'native');
  assert.equal(at('input', 'input-prop-size').platform, undefined);
  assert.equal(at('checkbox', 'checkbox-prop-label').platform, 'native');
  assert.equal(at('field', 'disabled-group').platform, 'react');
  assert.equal(at('field', 'disabling-a-group').platform, 'native');
});

test('a second component’s props get their own anchor and title', () => {
  const at = (page, anchor) => index.find((e) => e.page === page && e.anchor === anchor);
  assert.equal(at('field', 'field-prop-hint').title, 'hint');
  assert.equal(at('field', 'field-prop-fieldset-hint').title, 'Fieldset hint');
  assert.equal(at('radio-group', 'radio-group-prop-radiogroupitem-value').title, 'RadioGroupItem value');
  assert.equal(at('field', 'field-prop-fieldset-disabled').platform, 'react');
});

test('one-platform sections name their counterpart, and it exists', () => {
  const src = read('app/docs/field/page.tsx');
  assert.match(src, /title="Disabled group"\s+equivalent="disabling-a-group"/);
  assert.match(src, /title="Disabling a group"\s+equivalent="disabled-group"/);
});

test('samples use public imports, real React Native code, and "use client" where React state needs it', () => {
  for (const page of pages) {
    const src = read(`app/docs/${page}/page.tsx`);
    const samples = [...src.matchAll(/`((?:[^`\\]|\\.)*)`/g)].map((m) => m[1]).filter((s) => s.includes("from '@bilursag/solidui-"));
    assert.ok(samples.length >= 6, `${page}: samples`);
    for (const s of samples) {
      const native = s.includes('@bilursag/solidui-native');
      assert.doesNotMatch(s, /from '@\/|from '\.\.?\/|packages\//, `${page}: internal import`);
      assert.ok(!(native && s.includes('@bilursag/solidui-react')), `${page}: both packages in one sample`);
      if (native) {
        assert.doesNotMatch(s, /'use client'|lucide-react|<(div|label|p|input|form|span)\b|onChange=|aria-label=/, `${page}: web code in a React Native sample`);
      } else {
        assert.doesNotMatch(s, /phosphor-react-native|react-native'|accessibilityLabel|onChangeText/, `${page}: native code in a React sample`);
        assert.equal(/\buse(State|Id)\b/.test(s), s.trimStart().startsWith("'use client';"), `${page}: 'use client' ⇔ hooks`);
      }
    }
  }
});

test('demo inputs keep the browser from offering their text back', () => {
  for (const file of ['components/docs/playgrounds/input.tsx', 'components/docs/playgrounds/field.tsx', 'components/docs/examples/field.tsx', 'components/docs/examples/input.tsx']) {
    assert.match(read(file), /autoComplete[=:] ?['"{]?off/, file);
    assert.doesNotMatch(read(file), /localStorage|sessionStorage|fetch\(|searchParams/, file);
  }
});
