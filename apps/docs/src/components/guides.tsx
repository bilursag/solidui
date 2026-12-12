'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';
import { CodeBlock, InstallTabs } from './code';
import { C, Section, Subsection } from './parts';

export function InstallSection() {
  return (
    <Section
      id="install"
      eyebrow="Getting started"
      title="Install"
      description="Three packages share one set of tokens. Use @bilursag/solidui-react on the web and @bilursag/solidui-native in React Native; both depend on @bilursag/solidui-tokens."
    >
      <Subsection title="Web — React + Tailwind CSS v4" description="Works with Next.js, Vite, Remix… anything that runs Tailwind v4.">
        <InstallTabs pkg="@bilursag/solidui-react" />
        <CodeBlock
          title="app/globals.css"
          code={`
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
`}
        />
        <CodeBlock
          title="Use it"
          code={`
import { Button, Card, CardHeader, CardTitle, Field, Input } from '@bilursag/solidui-react';

export function SignUp() {
  return (
    <Card>
      <CardHeader><CardTitle>Create an account</CardTitle></CardHeader>
      <Field label="Email" hint="We never share it.">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Button block>Continue</Button>
    </Card>
  );
}
`}
        />
        <ul className="flex list-disc flex-col gap-1.5 pl-6 text-body-sm font-medium text-ink-2">
          <li>Dark mode: add the <C>dark</C> class to <C>&lt;html&gt;</C> or any ancestor (<C>light</C> forces light inside a dark area).</li>
          <li>Next.js App Router: the components are marked <C>&apos;use client&apos;</C>, so Server Components can render them.</li>
          <li>Your own fonts: import <C>@bilursag/solidui-react/no-fonts.css</C> and set <C>--sui-font-rounded</C> / <C>--sui-font-heading</C>.</li>
          <li>
            Faster first paint: preload the fonts your first screen uses, from <C>@bilursag/solidui-react/fonts/</C> (for
            example <C>open-runde-latin-500.woff2</C>). In Next.js, pass{' '}
            <C>new URL(&apos;@bilursag/solidui-react/fonts/open-runde-latin-500.woff2&apos;, import.meta.url).href</C> to{' '}
            <C>preload()</C> from <C>react-dom</C> with <C>as: &apos;font&apos;</C> and <C>crossOrigin: &apos;anonymous&apos;</C>.
          </li>
        </ul>
      </Subsection>

      <Subsection title="React Native — Expo + NativeWind v4" description="The same components and API, with Reanimated springs and haptics.">
        <CodeBlock
          title="Terminal"
          code={`
npx expo install @bilursag/solidui-native nativewind react-native-reanimated react-native-worklets expo-haptics expo-linear-gradient expo-font react-native-safe-area-context
npm install -D tailwindcss@^3.4
`}
        />
        <CodeBlock
          title="tailwind.config.js"
          code={`
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{ts,tsx}',
    './node_modules/@bilursag/solidui-native/lib/**/*.js', // the classes SolidUI uses
  ],
  presets: [require('nativewind/preset'), require('@bilursag/solidui-native/tailwind-preset')],
};
`}
        />
        <CodeBlock
          title="App.tsx"
          code={`
import './global.css';
import { useFonts } from 'expo-font';
import { useColorScheme } from 'react-native';
import { Button, ThemeProvider } from '@bilursag/solidui-native';
import { fonts } from '@bilursag/solidui-native/fonts';

export default function App() {
  const [loaded] = useFonts(fonts);
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  if (!loaded) return null;
  return (
    <ThemeProvider scheme={scheme}>
      <Button onPress={() => {}}>Continue</Button>
    </ThemeProvider>
  );
}
`}
        />
        <p className="px-1 text-body-sm font-medium text-ink-2">
          Set up NativeWind as usual: <C>jsxImportSource: &apos;nativewind&apos;</C> in <C>babel.config.js</C>,{' '}
          <C>withNativeWind</C> in <C>metro.config.js</C> (pass <C>inlineRem: 16</C> so rem spacing matches the web) and a{' '}
          <C>global.css</C> with the three <C>@tailwind</C> directives.
        </p>
      </Subsection>
    </Section>
  );
}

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
