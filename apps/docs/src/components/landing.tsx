'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Contrast, Layers, MonitorSmartphone, Palette, Sparkles, Waves } from 'lucide-react';
import { Button, Card, CardDescription, CardHeader, CardTitle, cn } from '@bilursag/solidui-react';
import { checkContrast, createTheme, DEFAULT_BRAND, defaultTheme } from '@bilursag/solidui-tokens';
import { CodeBlock, InstallTabs } from './code';
import { Preview, Themed, useScheme } from './preview';
import { Mark } from './site-header';
import reactPackage from '@bilursag/solidui-react/package.json';

// The published version, major.minor ("0.5").
const version = reactPackage.version.split('.').slice(0, 2).join('.');

// SolidUI's own ink first (the default theme, with its dark-mode pair), then a few brand colors.
const swatches = [DEFAULT_BRAND, '#0053cc', '#0a7d5a', '#7c3aed', '#e11d48', '#f59e0b'];

const features = [
  {
    icon: Palette,
    title: 'One color, a whole theme',
    body: 'createTheme derives hover, press, tint, ink, focus and the text on top — for light and dark — from your brand color.',
  },
  {
    icon: Contrast,
    title: 'Contrast you can trust',
    body: `Every theme runs ${checkContrast().length} WCAG AA checks. The CLI refuses to write a theme that fails one.`,
  },
  {
    icon: MonitorSmartphone,
    title: 'Web and native, one API',
    body: 'The same Button, Input, Field, Card and Badge for React with Tailwind v4 and for React Native with NativeWind.',
  },
  {
    icon: Waves,
    title: 'Soft by default',
    body: 'Shadows instead of borders, pill controls, rounded type, and a spring that gives when you press.',
  },
  {
    icon: Layers,
    title: 'Just Tailwind classes',
    body: 'Tokens become utilities — bg-surface, text-ink-2, rounded-card — so your own markup matches the components.',
  },
  {
    icon: Sparkles,
    title: 'Accessible details',
    body: 'Fields wire labels, hints and errors to screen readers; focus rings, reduced motion and busy states built in.',
  },
];

export function Landing() {
  const scheme = useScheme();
  const [brand, setBrand] = React.useState(DEFAULT_BRAND);
  const theme = React.useMemo(() => (brand === DEFAULT_BRAND ? defaultTheme : createTheme({ brand })), [brand]);

  return (
    <main className="flex flex-col gap-28 pb-8">
      {/* ── Hero ── */}
      {/* min-w-0 on the columns: grid items otherwise never shrink below their content, which widened the phone layout. */}
      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
        <div className="flex flex-col items-start gap-7">
          <span className="rounded-pill bg-brand-tint px-3 py-1 text-label font-semibold text-brand-ink">
            v{version} · React + React Native
          </span>
          {/* On a phone the size follows the screen, so "Soft components." never runs past it. */}
          <h1 className="font-heading text-[min(2.75rem,calc((100vw-2rem)/10))] leading-[1.05] font-extrabold tracking-heading text-ink sm:text-6xl">
            Soft components.
            <br />
            <span className="bg-brand-gradient bg-clip-text text-transparent">Solid contrast.</span>
          </h1>
          <p className="max-w-xl text-body font-medium text-ink-2 sm:text-lg sm:leading-7">
            SolidUI is a small design system for React and React Native: soft surfaces without borders, pill controls,
            rounded type and spring motion. Bring one brand color — every text and background pair is checked against WCAG AA.
          </p>
          <InstallTabs pkg="@bilursag/solidui-react" />
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/docs/install">Get started <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="surface">
              <Link href="/theme"><Palette /> Build a theme</Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 px-1">
            <span className="text-caption font-semibold text-ink-2">Try a brand color</span>
            <div className="flex gap-2" role="radiogroup" aria-label="Preview brand color">
              {swatches.map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={brand === s}
                  aria-label={s}
                  onClick={() => setBrand(s)}
                  className={cn(
                    'size-7 rounded-pill shadow-raised ring-offset-2 ring-offset-canvas transition-transform focus-visible:focus-ring',
                    brand === s ? 'scale-110 ring-2 ring-ink' : 'hover:scale-105',
                  )}
                  style={{ background: s === DEFAULT_BRAND ? 'var(--sui-brand)' : s }}
                />
              ))}
            </div>
          </div>
          <Themed theme={theme} scheme={scheme} className="rounded-panel bg-panel p-4 shadow-soft sm:p-5">
            <Preview />
          </Themed>
        </div>
      </section>

      {/* ── Features ── */}
      <section aria-labelledby="features-title" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-2 px-1">
          <span className="text-label font-semibold text-brand-ink">Why SolidUI</span>
          <h2 id="features-title" className="font-heading text-title font-bold">Friendly to look at, strict where it counts</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} padding="md">
              <span className="flex size-11 items-center justify-center rounded-row bg-brand-tint text-brand-ink">
                <f.icon className="size-5" />
              </span>
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription>{f.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Same API ── */}
      <section aria-labelledby="api-title" className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-2 px-1">
          <span className="text-label font-semibold text-brand-ink">One API</span>
          <h2 id="api-title" className="font-heading text-title font-bold">Write it once in your head</h2>
          <p className="text-body font-medium text-ink-2">
            Variants, sizes and states match across platforms. Only platform details differ: icons are elements on the web
            and components on native.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock
            title="Web · @bilursag/solidui-react"
            code={`
import { Button, Field, Input } from '@bilursag/solidui-react';
import { Mail, ShoppingBag } from 'lucide-react';

<Field label="Email" error={errors.email}>
  <Input type="email" leading={<Mail />} />
</Field>

<Button size="lg" block loading={paying} onClick={pay}>
  <ShoppingBag /> Checkout
</Button>
`}
          />
          <CodeBlock
            title="React Native · @bilursag/solidui-native"
            code={`
import { Button, Field, Input } from '@bilursag/solidui-native';
import { EnvelopeIcon, BagIcon } from 'phosphor-react-native';

<Field label="Email" error={errors.email}>
  <Input keyboardType="email-address" leftIcon={EnvelopeIcon} />
</Field>

<Button size="lg" block loading={paying} onPress={pay} leftIcon={BagIcon}>
  Checkout
</Button>
`}
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-panel bg-brand-gradient p-8 text-on-brand shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <Mark className="pointer-events-none absolute -right-10 -bottom-16 -z-10 size-72 opacity-[0.07]" />
          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-title font-bold">Make it yours in a minute</h2>
            <p className="max-w-xl text-body font-medium opacity-90">
              Pick a color in the theme builder, check the contrast, copy one CSS file.
            </p>
          </div>
          <Button asChild size="lg" variant="surface">
            <Link href="/theme">Open the theme builder <ArrowRight /></Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
