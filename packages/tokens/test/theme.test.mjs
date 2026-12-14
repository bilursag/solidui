import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BRAND, DEFAULT_BRAND_DARK, checkContrast, contrast, createTheme, defaultTheme, desktopMedia, desktopSize, mix, nativeVars, size, themeToCss, themeVars,
  typeScale, webCss,
} from '../dist/index.js';

test('contrast matches known WCAG values', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(1), '21.0');
  assert.equal(contrast('#777777', '#ffffff').toFixed(2), '4.48');
});

test('mix interpolates in sRGB', () => {
  assert.equal(mix('#000000', '#ffffff', 0.5), '#808080');
});

test('default theme passes every contrast check', () => {
  assert.deepEqual(checkContrast(defaultTheme).filter((r) => !r.pass), []);
});

for (const brand of ['#0053cc', '#0a7d5a', '#e11d48', '#7c3aed', '#f59e0b', '#14b8a6', '#111827', '#ea580c', '#fde047']) {
  test(`createTheme(${brand}) keeps brand text legible`, () => {
    const theme = createTheme({ brand });
    const failures = checkContrast(theme).filter((r) => !r.pass);
    assert.deepEqual(failures, []);
  });
}

test('light brands get dark text', () => {
  const theme = createTheme({ brand: '#fde047' });
  assert.notEqual(theme.colors.light['on-brand'], '#ffffff');
  assert.ok(checkContrast(theme).filter((r) => r.fg === 'on-brand' && r.bg.startsWith('brand')).every((r) => r.pass));
});

test('explicit dark brand is used as is', () => {
  const theme = createTheme({ brand: { light: '#0053cc', dark: '#1f6bff' } });
  assert.equal(theme.colors.dark.brand, '#1f6bff');
  assert.equal(theme.colors.light.brand, '#0053cc');
});

test('overrides win over derivation', () => {
  const theme = createTheme({ brand: '#0053cc', colors: { light: { 'brand-tint': '#e8f0fc' } } });
  assert.equal(theme.colors.light['brand-tint'], '#e8f0fc');
});

test('rejects non-hex input', () => {
  assert.throws(() => createTheme({ brand: 'blue' }), /6-digit hex/);
});

test('outputs', () => {
  assert.match(themeToCss(defaultTheme), /--sui-brand: #/);
  assert.equal(nativeVars(defaultTheme, 'dark')['--sui-brand'].split(' ').length, 3);
});

test('themeVars matches themeToCss', () => {
  const vars = themeVars(defaultTheme, 'dark');
  assert.equal(vars['--sui-canvas'], defaultTheme.colors.dark.canvas);
  assert.ok(themeToCss(defaultTheme).includes(`--sui-brand-gradient: ${vars['--sui-brand-gradient']}`));
});

test('tint hover/press deepen the tint without costing brand-ink its contrast', () => {
  for (const s of ['light', 'dark']) {
    const c = defaultTheme.colors[s];
    assert.notEqual(c['brand-tint-hover'], c['brand-tint']);
    assert.notEqual(c['brand-tint-press'], c['brand-tint-hover']);
    assert.ok(contrast(c['brand-ink'], c['brand-tint-press']) >= 4.5);
  }
});

test("the default brand is SolidUI's ink, white on near-black in dark mode", () => {
  assert.equal(defaultTheme.colors.light.brand, DEFAULT_BRAND);
  assert.equal(defaultTheme.colors.dark.brand, DEFAULT_BRAND_DARK);
  assert.equal(defaultTheme.colors.light['on-brand'], '#ffffff');
  assert.notEqual(defaultTheme.colors.dark['on-brand'], '#ffffff');
});

test('ink brands still get a visible hover and press', () => {
  for (const theme of [defaultTheme, createTheme({ brand: '#111827' })]) {
    for (const s of ['light', 'dark']) {
      const c = theme.colors[s];
      assert.ok(contrast(c.brand, c['brand-hover']) > 1.15, `${s} hover ${c.brand} → ${c['brand-hover']}`);
      assert.ok(contrast(c['brand-hover'], c['brand-press']) > 1.15, `${s} press ${c['brand-hover']} → ${c['brand-press']}`);
    }
  }
});

test('the web type scale steps down on a desktop and keeps the touch sizes elsewhere', () => {
  const css = webCss();
  const [base, desktop] = css.split(`@media ${desktopMedia}`);
  assert.ok(desktop, 'has the desktop media query');
  // Touch sizes in :root, read by the text-* utilities.
  assert.match(base, /--sui-text-body: 16px;/);
  assert.match(css, /--text-body: var\(--sui-text-body\);/);
  // On a desktop every style with a desktop step gets it; display, title and micro keep theirs.
  for (const [name, t] of Object.entries(typeScale)) {
    const rule = new RegExp(`--sui-text-${name}: (\\d+)px;`);
    if ('desktop' in t) {
      assert.equal(Number(desktop.match(rule)?.[1]), t.desktop.size, name);
      assert.ok(t.desktop.size < t.size, `${name} gets smaller`);
    } else {
      assert.doesNotMatch(desktop.split('@media')[0], rule, name);
    }
  }
});

test('control heights step down on a desktop, together', () => {
  const css = webCss();
  const [base, desktop] = css.split(`@media ${desktopMedia}`);
  for (const [name, px] of Object.entries(size)) {
    assert.match(base, new RegExp(`--sui-${name}: ${px}px;`), name);
    assert.match(css, new RegExp(`--spacing-${name}: var\\(--sui-${name}\\);`), name);
    const step = Number(desktop.split('@media')[0].match(new RegExp(`--sui-${name}: (\\d+)px;`))?.[1]);
    assert.equal(step, desktopSize[name], name);
    assert.ok(step < px, `${name} gets smaller`);
  }
  // Still in order, so sm < md < lg on a desktop too.
  const steps = Object.values(desktopSize);
  assert.deepEqual([...steps].sort((a, b) => a - b), steps);
});
