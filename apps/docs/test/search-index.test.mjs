import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Links shared before the pilot pages moved to their own layout keep working:
// search still finds every anchor the previous Button and Install pages had.
const index = JSON.parse(readFileSync(new URL('../src/lib/search-index.json', import.meta.url), 'utf8'));
const anchors = new Set(index.map((e) => e.anchor));

test('the Button props keep their anchors', () => {
  for (const name of ['variant', 'size', 'shape', 'block', 'loading', 'aschild']) {
    assert.ok(anchors.has(`button-prop-${name}`), `button-prop-${name}`);
  }
});

test('the install guides keep their anchors', () => {
  for (const id of ['web-react-tailwind-css-v4', 'react-native-expo-nativewind-v4']) assert.ok(anchors.has(id), id);
});

test('the React Native–only Button props are searchable', () => {
  for (const name of ['onpress', 'lefticon', 'righticon', 'icon', 'haptics', 'style']) {
    assert.ok(anchors.has(`button-prop-${name}`), `button-prop-${name}`);
  }
});

test('anchors are unique within a page', () => {
  const seen = new Set();
  for (const e of index) {
    const key = `${e.page}#${e.anchor}`;
    assert.ok(!seen.has(key), key);
    seen.add(key);
  }
});

// M1.7.1.1: entries record the platform whose content holds them, so results
// with the same title in two platforms' content can be told apart and open
// the page on the right platform.
import { platformAt, platformRanges } from '../scripts/platform-ranges.mjs';
import { labelWithPlatform } from '../src/lib/platform.ts';

const byAnchor = (page, anchor) => index.find((e) => e.page === page && e.anchor === anchor);

test('one-platform sections and props name their platform; shared ones do not', () => {
  assert.equal(byAnchor('install', 'web-prerequisites').platform, 'react');
  assert.equal(byAnchor('install', 'native-prerequisites').platform, 'native');
  assert.equal(byAnchor('button', 'as-a-link').platform, 'react');
  assert.equal(byAnchor('button', 'haptics').platform, 'native');
  assert.equal(byAnchor('button', 'button-prop-aschild').platform, 'react');
  assert.equal(byAnchor('button', 'button-prop-onpress').platform, 'native');
  for (const [page, anchor] of [['button', 'usage'], ['button', 'button-prop-variant'], ['install', 'next-steps']]) {
    assert.equal(byAnchor(page, anchor).platform, undefined, anchor);
  }
});

test('results with the same title read differently (title + page + platform)', () => {
  const seen = new Map();
  for (const e of index) {
    const label = `${e.kind} ${e.title} — ${labelWithPlatform(e.page, e.platform)}`;
    assert.ok(!seen.has(label), `${label}: ${seen.get(label)} and ${e.anchor}`);
    seen.set(label, e.anchor);
  }
  const prerequisites = index.filter((e) => e.title === 'Check the prerequisites');
  assert.equal(prerequisites.length, 2, 'both guides keep their result');
  assert.deepEqual(prerequisites.map((e) => labelWithPlatform('Install', e.platform)).sort(), ['Install · React', 'Install · React Native']);
});

test('platformRanges follows nesting; platformAt picks the innermost', () => {
  const src = '[1]<PlatformOnly platform="react">[2]<PlatformOnly platform="native">[3]</PlatformOnly>[4]</PlatformOnly>[5]<PlatformOnly as="span" platform="native">[6]</PlatformOnly>';
  const ranges = platformRanges(src);
  const at = (n) => platformAt(ranges, src.indexOf(`[${n}]`));
  assert.equal(at(1), undefined);
  assert.equal(at(2), 'react');
  assert.equal(at(3), 'native');
  assert.equal(at(4), 'react');
  assert.equal(at(5), undefined);
  assert.equal(at(6), 'native');
});
