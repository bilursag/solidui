'use client';

import * as React from 'react';
import { Heart } from 'lucide-react';
import { Badge, Button, cn } from '@bilursag/solidui-react';
import {
  checkContrast, defaultTheme, desktopSize, motion, radius, size, typeScale,
  type ColorToken, type Theme, type TypeStyleName,
} from '@bilursag/solidui-tokens';
import { CodeBlock } from './docs/code-block';
import { C, Section, Subsection } from './parts';

// Color groups, in the order the layers stack.
const colorGroups: { title: string; description: string; tokens: ColorToken[] }[] = [
  { title: 'Surfaces', description: 'Back to front. No borders: fills and shadows do the separating.', tokens: ['canvas', 'panel', 'surface', 'fill', 'fill-strong', 'fill-press', 'line'] },
  { title: 'Ink', description: 'ink and ink-2 are text (≥ 4.5:1). ink-3 is for icons, placeholders and decoration only (≥ 3:1).', tokens: ['ink', 'ink-2', 'ink-3'] },
  { title: 'Brand', description: 'Derived from one color. brand for fills with on-brand text; brand-ink for brand-colored text and icons.', tokens: ['brand', 'brand-hover', 'brand-press', 'on-brand', 'brand-tint', 'brand-tint-hover', 'brand-tint-press', 'brand-ink', 'brand-2', 'focus'] },
  { title: 'Status', description: 'Each status has a fill, a tint (soft background) and an ink (text on the tint).', tokens: ['success', 'success-tint', 'success-ink', 'warning', 'warning-tint', 'warning-ink', 'danger', 'on-danger', 'danger-tint', 'danger-ink'] },
];

export function Swatch({ token, theme = defaultTheme }: { token: ColorToken; theme?: Theme }) {
  const { light, dark } = theme.colors;
  return (
    <div className="flex min-w-0 flex-col gap-2">
      {/* Left half light | right half dark: both values of the token. */}
      <div
        className="h-14 rounded-row shadow-soft"
        style={{ background: `linear-gradient(90deg, ${light[token]} 50%, ${dark[token]} 50%)` }}
        role="img"
        aria-label={`${token}: ${light[token]} in light, ${dark[token]} in dark`}
      />
      <div className="flex flex-col px-0.5">
        <span className="truncate font-mono text-caption font-semibold text-ink">{token}</span>
        <span className="font-mono text-micro text-ink-2">
          {light[token]}
          <span className="text-ink-3"> · </span>
          {dark[token]}
        </span>
      </div>
    </div>
  );
}

/** Every pair in contrastChecks with its ratio in both schemes. */
export function ContrastTable({ theme = defaultTheme, onlyBrand }: { theme?: Theme; onlyBrand?: boolean }) {
  const results = checkContrast(theme);
  const pairs = results
    .filter((r) => r.scheme === 'light')
    .filter((r) => !onlyBrand || /brand|focus/.test(r.fg + r.bg));
  const ratio = (fg: ColorToken, bg: ColorToken, scheme: 'light' | 'dark') =>
    results.find((r) => r.fg === fg && r.bg === bg && r.scheme === scheme)!;
  return (
    <div className="overflow-x-auto rounded-card bg-surface shadow-soft">
      <table className="w-full min-w-[560px] text-left">
        <thead>
          <tr className="whitespace-nowrap border-b border-line text-caption font-semibold text-ink-2">
            <th scope="col" className="px-5 py-3">Text / background</th>
            <th scope="col" className="px-5 py-3">Sample</th>
            <th scope="col" className="px-5 py-3">Minimum</th>
            <th scope="col" className="px-5 py-3">Light</th>
            <th scope="col" className="px-5 py-3">Dark</th>
          </tr>
        </thead>
        <tbody className="text-body-sm">
          {pairs.map(({ fg, bg, min }) => (
            <tr key={`${fg}-${bg}`} className="border-b border-line last:border-0">
              <td className="px-5 py-2.5 font-mono text-caption text-ink">
                {fg} <span className="text-ink-3">/</span> {bg}
              </td>
              <td className="px-5 py-2.5">
                <div className="flex gap-1.5">
                  {(['light', 'dark'] as const).map((s) => (
                    <span
                      key={s}
                      className="rounded-item px-2 py-0.5 text-caption font-semibold"
                      style={{ color: theme.colors[s][fg], background: theme.colors[s][bg] }}
                    >
                      Aa
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-5 py-2.5 font-mono text-caption text-ink-2">{min}:1</td>
              {(['light', 'dark'] as const).map((s) => {
                const r = ratio(fg, bg, s);
                return (
                  <td key={s} className="px-5 py-2.5">
                    <Badge variant={r.pass ? 'success' : 'danger'} className="font-mono tabular-nums">
                      {r.ratio.toFixed(2)}
                    </Badge>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ColorsSection() {
  const count = checkContrast().length;
  return (
    <Section
      id="colors"
      eyebrow="Foundations"
      title="Colors"
      description={<>Each token has a light value (left half) and a dark one (right half). In code they are classes: <C>bg-surface</C>, <C>text-ink-2</C>, <C>bg-brand-tint</C>…</>}
    >
      {colorGroups.map((g) => (
        <Subsection key={g.title} title={g.title} description={g.description}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
            {g.tokens.map((t) => <Swatch key={t} token={t} />)}
          </div>
        </Subsection>
      ))}
      <Subsection title="Brand gradient" description="brand → brand-2, for headers and highlights (bg-brand-gradient).">
        <div className="h-16 rounded-card bg-brand-gradient shadow-soft" role="img" aria-label="Brand gradient" />
      </Subsection>
      <Subsection
        title="WCAG contrast"
        description={`The ${count} checks (both schemes) that every theme runs. The build fails if the default theme misses one; the theme CLI refuses to write a theme that does.`}
      >
        <ContrastTable />
      </Subsection>
    </Section>
  );
}

// ── Typography ───────────────────────────────────────────────────────────────
// Literal classes: Tailwind only generates what it finds written in the code.
const typeClass: Record<TypeStyleName, string> = {
  display: 'text-display',
  title: 'text-title',
  heading: 'text-heading',
  body: 'text-body',
  'body-sm': 'text-body-sm',
  label: 'text-label',
  caption: 'text-caption',
  micro: 'text-micro',
  btn: 'text-btn',
};
const familyClass = { heading: 'font-heading', rounded: 'font-rounded' } as const;
const weightClass = { regular: 'font-normal', medium: 'font-medium', semibold: 'font-semibold', bold: 'font-bold', extrabold: 'font-extrabold' } as const;
const weightNumber = { regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 } as const;
const typeSample: Record<TypeStyleName, string> = {
  display: 'Make it soft',
  title: 'Everything at hand',
  heading: 'Order summary · 3 items',
  body: 'Body text: descriptions, paragraphs and main content.',
  'body-sm': 'Secondary text under a title or in dense lists.',
  label: 'Field label',
  caption: 'Small print: hints, dates, metadata.',
  micro: 'COUNTER · BADGE',
  btn: 'Continue to checkout',
};

export function TypographySection() {
  return (
    <Section
      id="typography"
      eyebrow="Foundations"
      title="Typography"
      description="Montserrat for large titles (display and title), Open Runde for everything else. Each style carries its size and line height together. On the web, text steps down one size on a desktop (a wide screen with a mouse or a trackpad); phones, tablets and React Native keep the touch sizes, and inputs keep 16 px there so iOS doesn’t zoom in."
      importLine="import { typeScale, textMetrics } from '@bilursag/solidui-tokens'"
    >
      <div className="flex flex-col overflow-hidden rounded-card bg-surface shadow-soft">
        {(Object.keys(typeScale) as TypeStyleName[]).map((name) => {
          const t = typeScale[name];
          return (
            <div key={name} className="grid gap-2 border-b border-line px-5 py-4 last:border-0 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-6 sm:px-6">
              <div className="flex flex-col">
                <span className="font-mono text-caption font-semibold text-brand-ink">text-{name}</span>
                <span className="font-mono text-micro text-ink-2">
                  {t.size}/{t.lineHeight} · {t.family === 'heading' ? 'Montserrat' : 'Open Runde'} {weightNumber[t.weight]}
                </span>
                {'desktop' in t && (
                  <span className="font-mono text-micro text-ink-2">
                    desktop {t.desktop.size}/{t.desktop.lineHeight}
                  </span>
                )}
              </div>
              <p className={cn('min-w-0 text-ink', typeClass[name], familyClass[t.family], weightClass[t.weight])}>
                {typeSample[name]}
              </p>
            </div>
          );
        })}
      </div>
      <CodeBlock
        title="Web and native"
        code={`
// Web: the class brings size + line height (+ tracking on titles)
<h2 className="font-heading text-title font-bold">Your orders</h2>
<p className="text-body-sm font-medium text-ink-2">3 this month</p>

// React Native with @bilursag/solidui-native
<Text variant="title">Your orders</Text>
<Text variant="body-sm">3 this month</Text>

// React Native with StyleSheet
const styles = StyleSheet.create({ title: { ...textMetrics('title'), fontFamily: 'Montserrat-Bold' } });
`}
      />
    </Section>
  );
}

// ── Shape: radii and heights ─────────────────────────────────────────────────
const radiusUse: Record<keyof typeof radius, string> = {
  item: 'Menu items',
  check: 'Checkbox',
  row: 'Inputs, rows',
  card: 'Cards',
  sheet: 'Sheets, dialogs',
  panel: 'Large panels',
  pill: 'Switches, sliders, avatars',
  control: 'Buttons, badges (8 px in Marketing)',
};
// Written out in full: Tailwind only generates classes it finds as literal text.
const heightClass: Record<keyof typeof size, string> = {
  'control-xs': 'h-control-xs',
  'control-sm': 'h-control-sm',
  'control-md': 'h-control-md',
  'control-lg': 'h-control-lg',
  'control-xl': 'h-control-xl',
};
const sizeUse: Record<keyof typeof size, string> = {
  'control-xs': 'Button xs, chips',
  'control-sm': 'Button sm, input sm',
  'control-md': 'Button and input md',
  'control-lg': 'Button lg, CTAs',
  'control-xl': 'Highlights',
};

export function ShapeSection() {
  return (
    <Section
      id="shape"
      eyebrow="Foundations"
      title="Radii and heights"
      description="Generous corners and touch-friendly controls that step down on a desktop. A pill is half the control height."
    >
      <Subsection title="Radii" description="Classes rounded-item, rounded-row, rounded-card…">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {(Object.keys(radius) as (keyof typeof radius)[]).map((k) => (
            <div key={k} className="flex flex-col gap-2">
              <div className="h-20 bg-brand-tint" style={{ borderRadius: Math.min(radius[k], 40) }} />
              <div className="flex flex-col px-0.5">
                <span className="font-mono text-caption font-semibold text-ink">rounded-{k}</span>
                <span className="text-micro font-medium text-ink-2">{radius[k] === 9999 ? 'pill' : `${radius[k]} px`} · {radiusUse[k]}</span>
              </div>
            </div>
          ))}
        </div>
      </Subsection>
      <Subsection
        title="Control heights"
        description="Classes h-control-md, size-control-sm… (on native too). Touch heights on phones, tablets and React Native; a step lower on a desktop, where a mouse needs smaller targets. Every control steps down together."
      >
        <div className="flex flex-wrap items-end gap-4">
          {(Object.keys(size) as (keyof typeof size)[]).map((k) => (
            <div key={k} className="flex flex-col items-start gap-2">
              <div className={`flex w-36 items-center justify-center rounded-pill bg-brand text-label font-semibold text-on-brand ${heightClass[k]}`}>
                {size[k]} px · {desktopSize[k]} desktop
              </div>
              <div className="flex flex-col px-0.5">
                <span className="font-mono text-caption font-semibold text-ink">{k}</span>
                <span className="text-micro font-medium text-ink-2">{sizeUse[k]}</span>
              </div>
            </div>
          ))}
        </div>
      </Subsection>
    </Section>
  );
}

// ── Elevation ────────────────────────────────────────────────────────────────
export function ElevationSection() {
  const levels = [
    { cls: 'shadow-soft', name: 'soft', use: 'Cards and light buttons at rest' },
    { cls: 'shadow-raised', name: 'raised', use: 'Hover, focused field' },
    { cls: 'shadow-overlay', name: 'overlay', use: 'Menus, dialogs, sheets' },
  ];
  return (
    <Section
      id="elevation"
      eyebrow="Foundations"
      title="Elevation"
      description="Shadows instead of borders. A shadow disappears on dark backgrounds, so in dark mode every level adds a 1 px ring of light."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {(['light', 'dark'] as const).map((scheme) => (
          <div key={scheme} className={cn(scheme, 'grid grid-cols-3 gap-4 rounded-card bg-canvas p-6 text-ink')}>
            {levels.map((l) => (
              <div key={l.name} className={cn('flex aspect-square flex-col justify-end gap-0.5 rounded-card bg-surface p-4', l.cls)}>
                <span className="font-mono text-caption font-semibold">{l.cls}</span>
                <span className="text-micro font-medium text-ink-2">{l.use}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Motion ───────────────────────────────────────────────────────────────────
function SpringCurve() {
  // The token's linear() curve, drawn: it overshoots 1 (~3 %) and settles.
  const pts = motion.easeSpring.match(/-?\d*\.?\d+/g)!.map(Number);
  const w = 280, h = 120, pad = 12, max = 1.08;
  const d = pts
    .map((v, i) => `${pad + (i / (pts.length - 1)) * (w - pad * 2)},${h - pad - (v / max) * (h - pad * 2)}`)
    .join(' ');
  const y1 = h - pad - (1 / max) * (h - pad * 2);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full max-w-[280px]" role="img" aria-label="Spring curve with 3 % overshoot">
      <line x1={pad} x2={w - pad} y1={y1} y2={y1} stroke="var(--sui-line)" strokeDasharray="4 4" />
      <polyline points={d} fill="none" stroke="var(--sui-brand)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MotionSection() {
  return (
    <Section
      id="motion"
      eyebrow="Foundations"
      title="Motion"
      description="When pressed, controls give on a spring and barely bounce back; colors change with a short fade. With the system's reduce-motion setting, durations drop to 0."
    >
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-3 rounded-card bg-surface p-6 shadow-soft">
          <span className="text-caption font-semibold text-ink-2">Spring (ease-spring · {motion.durationSpring} ms)</span>
          <SpringCurve />
          <div className="flex flex-wrap gap-3 pt-1">
            <Button size="sm">Press me</Button>
            <Button size="icon-sm" variant="secondary" aria-label="Round button example"><Heart /></Button>
          </div>
          <p className="text-caption font-medium text-ink-2">
            Pills scale to {motion.pressScale.pill}; round buttons give more, to {motion.pressScale.icon}.
          </p>
        </div>
        <div className="overflow-hidden rounded-card bg-surface shadow-soft">
          {[
            ['press-spring', 'Utility: spring scale + faded colors'],
            ['--sui-dur-fast', `${motion.durationFast} ms · colors and shadows`],
            ['--sui-dur-fade', `${motion.durationFade} ms · opacity`],
            ['--sui-dur-spring', `${motion.durationSpring} ms · spring scale`],
            ['ease-fade', motion.easeFade],
            ['Reanimated', `withSpring(v, { damping: ${motion.spring.damping}, stiffness: ${motion.spring.stiffness} })`],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5 border-b border-line px-5 py-3 last:border-0">
              <span className="font-mono text-caption font-semibold text-brand-ink">{k}</span>
              <span className="break-all font-mono text-caption text-ink-2">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
