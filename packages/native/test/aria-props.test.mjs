import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// React Native reads these, but React Native Web drops them: state set this way never
// reaches the DOM. Use the aria-* props (and the helpers in src/lib.ts) instead.
const DROPPED_ON_WEB = [
  'accessibilityState',
  'accessibilityValue',
  'accessibilityElementsHidden',
  'importantForAccessibility',
  'accessibilityViewIsModal',
  'accessibilityLiveRegion',
];

test('components set accessibility state with aria-* props', () => {
  const src = new URL('../src/', import.meta.url);
  const pattern = new RegExp(`\\b(${DROPPED_ON_WEB.join('|')})\\b`);
  const found = [];
  for (const file of readdirSync(src).filter((f) => /\.tsx?$/.test(f))) {
    // Blank out comments, keeping line numbers.
    const code = readFileSync(new URL(file, src), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
      .replace(/(^|[^:])\/\/.*$/gm, '$1');
    code.split('\n').forEach((line, i) => {
      const m = line.match(pattern);
      if (m) found.push(`${file}:${i + 1} ${m[1]}`);
    });
  }
  assert.deepEqual(found, []);
});
