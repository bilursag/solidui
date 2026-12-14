'use client';

import * as React from 'react';
import { Check, Link2, RotateCcw, TriangleAlert } from 'lucide-react';
import { Badge, Button, Field, Input, cn } from '@bilursag/solidui-react';
import {
  DEFAULT_BRAND, DEFAULT_BRAND_DARK, checkContrast, createTheme, isHex, themeToCss, type ColorToken, type ThemeOptions,
} from '@bilursag/solidui-tokens';
import { CodeBlock, useCopy } from './code';
import { ContrastTable, Swatch } from './foundations';
import { Preview, Themed } from './preview';

const presets: Array<{ name: string; brand: string; dark?: string }> = [
  // SolidUI's own: ink, with near-white as its dark-mode pair.
  { name: 'Ink', brand: DEFAULT_BRAND, dark: DEFAULT_BRAND_DARK },
  { name: 'Ocean', brand: '#0053cc' },
  { name: 'Forest', brand: '#0a7d5a' },
  { name: 'Rose', brand: '#e11d48' },
  { name: 'Grape', brand: '#7c3aed' },
  { name: 'Amber', brand: '#f59e0b' },
  { name: 'Teal', brand: '#14b8a6' },
  { name: 'Navy', brand: '#111827' },
];

const initial: State = { brand: DEFAULT_BRAND, dark: DEFAULT_BRAND_DARK, accent: '' };

const brandTokens: ColorToken[] = ['brand', 'brand-hover', 'brand-press', 'on-brand', 'brand-tint', 'brand-tint-hover', 'brand-tint-press', 'brand-ink', 'brand-2', 'focus'];

const normalize = (v: string) => {
  const s = v.trim().toLowerCase();
  return s.startsWith('#') ? s : `#${s}`;
};

type State = { brand: string; dark: string; accent: string };

/** The state lives in the URL (?brand=…&dark=…&accent=…) so a theme can be shared. */
function readUrl(): Partial<State> {
  const p = new URLSearchParams(window.location.search);
  const pick = (k: string) => {
    const v = p.get(k);
    return v && isHex(normalize(v)) ? normalize(v) : undefined;
  };
  return { brand: pick('brand'), dark: pick('dark'), accent: pick('accent') };
}

function ColorInput({
  label, hint, value, onChange, placeholder, optional,
}: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; placeholder?: string; optional?: boolean;
}) {
  const [draft, setDraft] = React.useState(value);
  React.useEffect(() => setDraft(value), [value]);
  const valid = draft === '' ? !!optional : isHex(normalize(draft));
  return (
    <Field label={label} hint={hint} optional={optional} error={valid ? undefined : 'Use a 6-digit hex color, like #0a7d5a.'}>
      <Input
        value={draft}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        className="font-mono"
        onChange={(e) => {
          const v = e.target.value;
          setDraft(v);
          if (v === '' && optional) onChange('');
          else if (isHex(normalize(v))) onChange(normalize(v));
        }}
        leading={
          <label className="relative flex size-6 cursor-pointer overflow-hidden rounded-pill shadow-soft">
            <span className="sr-only">Pick {label.toLowerCase()}</span>
            <span aria-hidden className="size-full" style={{ background: isHex(normalize(draft)) ? normalize(draft) : (placeholder ?? '#ffffff') }} />
            <input
              type="color"
              className="absolute inset-0 cursor-pointer opacity-0"
              value={isHex(normalize(draft)) ? normalize(draft) : (placeholder && isHex(placeholder) ? placeholder : '#000000')}
              onChange={(e) => { setDraft(e.target.value); onChange(e.target.value); }}
            />
          </label>
        }
      />
    </Field>
  );
}

export function ThemeBuilder() {
  const [state, setState] = React.useState<State>(initial);
  const [tab, setTab] = React.useState<'css' | 'native' | 'cli'>('css');

  React.useEffect(() => {
    const fromUrl = readUrl();
    // A shared link with a brand but no dark color means "derive it", not SolidUI's near-white.
    setState((s) => ({ brand: fromUrl.brand ?? s.brand, dark: fromUrl.dark ?? (fromUrl.brand ? '' : s.dark), accent: fromUrl.accent ?? '' }));
  }, []);
  React.useEffect(() => {
    const p = new URLSearchParams();
    const isDefault = state.brand === initial.brand && state.dark === initial.dark;
    if (!isDefault) p.set('brand', state.brand.slice(1));
    if (state.dark && !isDefault) p.set('dark', state.dark.slice(1));
    if (state.accent) p.set('accent', state.accent.slice(1));
    const qs = p.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }, [state]);

  const options: ThemeOptions = {
    brand: state.dark ? { light: state.brand, dark: state.dark } : state.brand,
    ...(state.accent && { accent: state.accent }),
  };
  const theme = React.useMemo(() => createTheme(options), [state.brand, state.dark, state.accent]); // eslint-disable-line react-hooks/exhaustive-deps
  const results = checkContrast(theme);
  const failures = results.filter((r) => !r.pass);
  const derived = (k: ColorToken) => theme.colors.light[k];

  const cli = [
    `npx @bilursag/solidui-tokens theme --brand "${state.brand}"`,
    state.dark && `--brand-dark "${state.dark}"`,
    state.accent && `--accent "${state.accent}"`,
    '--out src/solidui-theme.css',
  ].filter(Boolean).join(' ');
  const nativeCode = `import { createTheme, ThemeProvider } from '@bilursag/solidui-native';

const theme = createTheme(${JSON.stringify(options, null, 2).replace(/"(\w+)":/g, '$1:').replace(/"/g, "'")});

<ThemeProvider scheme={scheme} theme={theme}>…</ThemeProvider>`;
  const css = `/* SolidUI theme — import after @bilursag/solidui-react/styles.css */\n${themeToCss(theme)}`;

  const share = useCopy(typeof window === 'undefined' ? '' : window.location.href);

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-8 pt-10 sm:px-6 lg:grid-cols-[340px_1fr]">
      {/* ── Controls ── */}
      <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-col gap-2 px-1">
          <span className="text-label font-semibold text-brand-ink">Theme builder</span>
          <h1 className="font-heading text-title font-bold">One color, a whole theme</h1>
          <p className="text-body-sm font-medium text-ink-2">
            SolidUI derives hover, press, tint, ink, focus and the text on top from your brand color, then checks{' '}
            {results.length} pairs against WCAG AA.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="px-1 text-caption font-semibold text-ink-2">Presets</span>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => {
              const selected = state.brand === p.brand && state.dark === (p.dark ?? '') && !state.accent;
              return (
                <button
                  key={p.name}
                  onClick={() => setState({ brand: p.brand, dark: p.dark ?? '', accent: '' })}
                  aria-pressed={selected}
                  className={cn(
                    'flex items-center gap-2 rounded-pill py-1 pl-1 pr-3 text-label font-semibold transition-shadow focus-visible:focus-ring',
                    selected ? 'bg-surface shadow-raised' : 'bg-fill hover:bg-fill-strong',
                  )}
                >
                  <span aria-hidden className="size-6 rounded-pill shadow-soft" style={{ background: p.brand }} />
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <ColorInput label="Brand" value={state.brand} onChange={(brand) => brand && setState((s) => ({ ...s, brand }))} />
          <ColorInput
            label="Dark-mode brand"
            optional
            hint="Leave empty to derive it."
            placeholder={theme.colors.dark.brand}
            value={state.dark}
            onChange={(dark) => setState((s) => ({ ...s, dark }))}
          />
          <ColorInput
            label="Gradient accent"
            optional
            hint="Leave empty to derive it from the brand."
            placeholder={derived('brand-2')}
            value={state.accent}
            onChange={(accent) => setState((s) => ({ ...s, accent }))}
          />
        </div>

        <div
          role="status"
          className={cn(
            'flex items-start gap-3 rounded-row p-4 text-body-sm font-medium',
            failures.length ? 'bg-danger-tint text-danger-ink' : 'bg-success-tint text-success-ink',
          )}
        >
          {failures.length ? <TriangleAlert className="mt-0.5 size-5 shrink-0" /> : <Check className="mt-0.5 size-5 shrink-0" />}
          <span>
            {failures.length
              ? `${failures.length} of ${results.length} contrast checks fail. Try a darker or more saturated color.`
              : `All ${results.length} contrast checks pass (WCAG AA).`}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="surface" size="sm" onClick={share.copy}>
            {share.copied ? <Check /> : <Link2 />} {share.copied ? 'Link copied' : 'Copy link'}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setState(initial)}>
            <RotateCcw /> Reset
          </Button>
        </div>
      </aside>

      {/* ── Result ── */}
      <div className="flex min-w-0 flex-col gap-10">
        <section aria-label="Preview" className="grid gap-4 xl:grid-cols-2 [&>*]:min-w-0">
          {(['light', 'dark'] as const).map((scheme) => (
            <Themed key={scheme} theme={theme} scheme={scheme} className="relative rounded-panel p-5 pt-11 shadow-soft sm:p-6 sm:pt-12">
              <span className="absolute left-6 top-4 text-micro font-semibold uppercase tracking-wide text-ink-2">{scheme}</span>
              <Preview />
            </Themed>
          ))}
        </section>

        <section aria-labelledby="palette-title" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1 px-1">
            <h2 id="palette-title" className="text-heading font-semibold">Derived brand palette</h2>
            <p className="text-body-sm font-medium text-ink-2">Left half light, right half dark.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {brandTokens.map((t) => <Swatch key={t} token={t} theme={theme} />)}
          </div>
        </section>

        <section aria-labelledby="contrast-title" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h2 id="contrast-title" className="text-heading font-semibold">Brand contrast</h2>
            <Badge variant={failures.length ? 'danger' : 'success'}>
              {results.length - failures.length}/{results.length} pass
            </Badge>
          </div>
          <ContrastTable theme={theme} onlyBrand />
        </section>

        <section aria-labelledby="use-title" className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="use-title" className="text-heading font-semibold">Use it</h2>
            <div role="tablist" aria-label="Output" className="flex w-fit rounded-pill bg-fill p-1">
              {([['css', 'Web CSS'], ['native', 'React Native'], ['cli', 'CLI']] as const).map(([k, label]) => (
                <Button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  size="xs"
                  variant={tab === k ? 'surface' : 'ghost'}
                  className={cn('h-8', tab !== k && 'hover:bg-transparent')}
                  onClick={() => setTab(k)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          {tab === 'css' && <CodeBlock title="solidui-theme.css — import it after @bilursag/solidui-react/styles.css" code={css} className="[&_pre]:max-h-96" />}
          {tab === 'native' && <CodeBlock title="App.tsx" code={nativeCode} />}
          {tab === 'cli' && <CodeBlock title="Terminal" code={cli} />}
        </section>
      </div>
    </div>
  );
}
