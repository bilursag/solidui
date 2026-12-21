import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BUTTON_SIZES, buttonCode, defaultButtonOptions } from '../src/lib/button-code.ts';

const opts = (o = {}) => ({ ...defaultButtonOptions, ...o });

test('defaults are left out', () => {
  assert.equal(buttonCode(opts(), 'react'), "import { Button } from '@bilursag/solidui-react';\n\n<Button>\n  Continue\n</Button>");
  assert.equal(buttonCode(opts(), 'native'), "import { Button } from '@bilursag/solidui-native';\n\n<Button>Continue</Button>");
});

test('changed options appear in the API order, on both platforms', () => {
  const o = opts({ disabled: true, loading: true, shape: 'rounded', size: 'lg', variant: 'secondary' });
  const expected = 'variant="secondary" size="lg" shape="rounded" loading disabled';
  assert.ok(buttonCode(o, 'react').includes(`<Button ${expected}>`));
  assert.ok(buttonCode(o, 'native').includes(`<Button ${expected}>Continue</Button>`));
});

test('icon-only sizes: an icon and a name, in each platform’s own way', () => {
  for (const size of ['icon', 'icon-sm']) {
    const react = buttonCode(opts({ size }), 'react');
    assert.ok(react.startsWith("import { Plus } from 'lucide-react';"));
    assert.ok(react.includes(`<Button size="${size}" aria-label="Add">\n  <Plus />\n</Button>`));
    const native = buttonCode(opts({ size }), 'native');
    assert.ok(native.startsWith("import { Plus } from 'phosphor-react-native';"));
    assert.ok(native.endsWith(`<Button size="${size}" icon={Plus} accessibilityLabel="Add" />`));
    assert.doesNotMatch(native, /aria-label|lucide/);
    assert.doesNotMatch(react, /accessibilityLabel|phosphor/);
  }
});

test('text sizes have a label and no icon import', () => {
  for (const size of BUTTON_SIZES.filter((s) => !s.startsWith('icon'))) {
    for (const platform of ['react', 'native']) {
      const code = buttonCode(opts({ size }), platform);
      assert.ok(code.includes('Continue'));
      assert.doesNotMatch(code, /Plus/);
    }
  }
});
