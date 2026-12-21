'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';
import { CodeBlock } from './docs/code-block';
import { Section } from './parts';

export function ThemingSection() {
  return (
    <Section
      id="theming"
      eyebrow="Getting started"
      title="Theming"
      description="Neutrals and status colors stay fixed. The brand group — brand, hover, press, tint, ink, on-brand, focus and the gradient — is derived from one color, and every pair is checked against WCAG AA."
    >
      <div className="flex flex-col gap-4 rounded-card bg-brand-tint p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-heading font-semibold text-ink">Try it live</span>
          <span className="text-body-sm font-medium text-ink-2">Pick a color, see every component and its contrast, copy the result.</span>
        </div>
        <Button asChild>
          <Link href="/theme">Theme builder <ArrowRight /></Link>
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock
          title="Web: generate the CSS once"
          code={`
npx @bilursag/solidui-tokens theme --brand "#0a7d5a" --out src/solidui-theme.css
# ✓ 56 contrast checks pass (WCAG AA)

/* globals.css */
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
@import "./solidui-theme.css";
`}
        />
        <CodeBlock
          title="React Native: build it in JS"
          code={`
import { createTheme, ThemeProvider } from '@bilursag/solidui-native';

// Outside render
const theme = createTheme({ brand: '#0a7d5a' });

<ThemeProvider scheme={scheme} theme={theme}>
  …
</ThemeProvider>
`}
        />
      </div>
      <CodeBlock
        title="createTheme options"
        code={`
createTheme({
  brand: '#0a7d5a',                         // or { light: '#0053cc', dark: '#1f6bff' }
  accent: '#22d3fe',                        // second gradient color (default: a neighbouring hue that keeps on-brand legible)
  colors: { light: { 'brand-tint': '…' } }, // exact overrides per token and scheme
  fonts: { rounded: '"Inter", sans-serif' },// web font stacks
});

checkContrast(theme); // [{ scheme, fg, bg, ratio, min, pass }, …]
themeVars(theme, 'light'); // { '--sui-brand': '#0a7d5a', … } for a style prop
`}
      />
    </Section>
  );
}
