import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { findDocsPage } from '@/lib/docs-nav';
import { InstallCommand } from '@/components/code';
import { ArticleSection, DocsArticle, InlineCode } from '@/components/docs/article';
import { CodeFrame } from '@/components/docs/code-frame';
import { PlatformOnly } from '@/components/docs/platform-boot';
import { PlatformSelector } from '@/components/docs/platform';
import { Step, Steps } from '@/components/docs/steps';

/*
 * /docs/install: a guided quickstart per platform (M1.7.1). The two sections
 * keep the ids links already use (#web-react-tailwind-css-v4,
 * #react-native-expo-nativewind-v4): opening one selects its platform. The
 * React Native configuration files are the ones the repository's Expo
 * playground runs with (apps/playground).
 */

const SLUG = 'install';

export function generateMetadata(): Metadata {
  const { page } = findDocsPage(SLUG)!;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${SLUG}` });
}

const web = {
  css: `
@import "tailwindcss";
@import "@bilursag/solidui-react/styles.css";
`,
  use: `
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
`,
};

const native = {
  install: `
npx expo install @bilursag/solidui-native nativewind react-native-reanimated react-native-worklets expo-haptics expo-linear-gradient expo-font react-native-safe-area-context
npm install -D tailwindcss@^3.4
`,
  tailwind: `
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{ts,tsx}',
    './node_modules/@bilursag/solidui-native/lib/**/*.js', // the classes SolidUI uses
  ],
  presets: [require('nativewind/preset'), require('@bilursag/solidui-native/tailwind-preset')],
};
`,
  babel: `
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
  };
};
`,
  metro: `
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// inlineRem: 16 → 1rem = 16 px, the same as on the web (NativeWind's default is 14).
module.exports = withNativeWind(getDefaultConfig(__dirname), { input: './global.css', inlineRem: 16 });
`,
  globalCss: `
@tailwind base;
@tailwind components;
@tailwind utilities;
`,
  app: `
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
`,
};

export default function InstallPage() {
  return (
    <DocsArticle
      slug={SLUG}
      title="Install"
      platforms
      description={
        <>
          One package per platform: <InlineCode>@bilursag/solidui-react</InlineCode> for the web and{' '}
          <InlineCode>@bilursag/solidui-native</InlineCode> for React Native, both built on the same design tokens (
          <InlineCode>@bilursag/solidui-tokens</InlineCode>). Pick your platform and follow its steps.
        </>
      }
      meta={<PlatformSelector />}
    >
      <PlatformOnly platform="react">
        <ArticleSection
          id="web-react-tailwind-css-v4"
          equivalent="react-native-expo-nativewind-v4"
          title="Web — React + Tailwind CSS v4"
          description="Works with Next.js, Vite, Remix… anything that runs Tailwind v4."
        >
          <Steps className="mt-2">
            <Step
              n={1}
              id="web-prerequisites"
              equivalent="native-prerequisites"
              title="Check the prerequisites"
              description={
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  <li>A React project with Tailwind CSS v4 set up.</li>
                  <li>React and React DOM 18 or later.</li>
                </ul>
              }
            />
            <Step
              n={2}
              id="web-install-the-package"
              equivalent="native-install-the-packages"
              title="Install the package"
              description={<p>It brings <InlineCode>@bilursag/solidui-tokens</InlineCode> with it.</p>}
            >
              <InstallCommand font="font-doc-mono" pkg="@bilursag/solidui-react" className="w-full sm:w-fit" />
            </Step>
            <Step
              n={3}
              id="web-import-the-styles"
              equivalent="native-configure-tailwind"
              title="Import the styles"
              description={<p>In your global stylesheet, after Tailwind CSS. In a Next.js app that is <InlineCode>app/globals.css</InlineCode>.</p>}
            >
              <CodeFrame code={web.css} title="app/globals.css" lang="css" />
            </Step>
            <Step
              n={4}
              id="web-render-your-first-component"
              equivalent="native-render-your-first-component"
              title="Render your first component"
              description={<p>Import the components from the package and use them like any other.</p>}
            >
              <CodeFrame code={web.use} title="sign-up.tsx" />
            </Step>
            <Step
              n={5}
              id="web-configure-your-project"
              title="Configure your project"
              description={
                <ul className="flex list-disc flex-col gap-2 pl-5">
                  <li>Dark mode: add the <InlineCode>dark</InlineCode> class to <InlineCode>&lt;html&gt;</InlineCode> or any ancestor (<InlineCode>light</InlineCode> forces light inside a dark area).</li>
                  <li>Next.js App Router: the components are marked <InlineCode>&apos;use client&apos;</InlineCode>, so Server Components can render them.</li>
                  <li>Your own fonts: import <InlineCode>@bilursag/solidui-react/no-fonts.css</InlineCode> and set <InlineCode>--sui-font-rounded</InlineCode> / <InlineCode>--sui-font-heading</InlineCode>.</li>
                  <li>
                    Faster first paint: preload the fonts your first screen uses, from <InlineCode>@bilursag/solidui-react/fonts/</InlineCode> (for example{' '}
                    <InlineCode>open-runde-latin-500.woff2</InlineCode>). In Next.js, pass{' '}
                    <InlineCode>new URL(&apos;@bilursag/solidui-react/fonts/open-runde-latin-500.woff2&apos;, import.meta.url).href</InlineCode> to{' '}
                    <InlineCode>preload()</InlineCode> from <InlineCode>react-dom</InlineCode> with <InlineCode>as: &apos;font&apos;</InlineCode> and{' '}
                    <InlineCode>crossOrigin: &apos;anonymous&apos;</InlineCode>.
                  </li>
                </ul>
              }
            />
          </Steps>
        </ArticleSection>
      </PlatformOnly>

      <PlatformOnly platform="native">
        <ArticleSection
          id="react-native-expo-nativewind-v4"
          equivalent="web-react-tailwind-css-v4"
          title="React Native — Expo + NativeWind v4"
          description="Shared component names, many of the same props and the same design tokens as on the web. Events, icons, accessibility props and setup differ; each component page lists the differences."
        >
          <Steps className="mt-2">
            <Step
              n={1}
              id="native-prerequisites"
              equivalent="web-prerequisites"
              title="Check the prerequisites"
              description={
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  <li>An Expo app with React Native 0.81 or later and React 19 or later.</li>
                  <li>NativeWind 4.2 and Reanimated 4 or later; the next step installs them.</li>
                </ul>
              }
            />
            <Step
              n={2}
              id="native-install-the-packages"
              equivalent="web-install-the-package"
              title="Install the packages"
              description={<p>SolidUI, NativeWind, Reanimated, the Expo modules it uses, and Tailwind CSS 3 for NativeWind.</p>}
            >
              <CodeFrame code={native.install} title="Terminal" lang="bash" />
            </Step>
            <Step
              n={3}
              id="native-configure-tailwind"
              equivalent="web-import-the-styles"
              title="Configure Tailwind"
              description={<p>Add SolidUI&apos;s compiled components to <InlineCode>content</InlineCode> and its preset after NativeWind&apos;s.</p>}
            >
              <CodeFrame code={native.tailwind} title="tailwind.config.js" />
            </Step>
            <Step
              n={4}
              id="native-set-up-nativewind"
              equivalent="web-import-the-styles"
              title="Set up NativeWind"
              description={
                <p>
                  <InlineCode>jsxImportSource: &apos;nativewind&apos;</InlineCode> in Babel, <InlineCode>withNativeWind</InlineCode> in Metro (with{' '}
                  <InlineCode>inlineRem: 16</InlineCode>, so rem spacing matches the web) and a <InlineCode>global.css</InlineCode> with the three Tailwind
                  directives.
                </p>
              }
            >
              <CodeFrame code={native.babel} title="babel.config.js" />
              <CodeFrame code={native.metro} title="metro.config.js" />
              <CodeFrame code={native.globalCss} title="global.css" lang="css" />
            </Step>
            <Step
              n={5}
              id="native-render-your-first-component"
              equivalent="web-render-your-first-component"
              title="Render your first component"
              description={<p>Load the fonts, wrap the app in <InlineCode>ThemeProvider</InlineCode> with the color scheme, and use the components.</p>}
            >
              <CodeFrame code={native.app} title="App.tsx" />
            </Step>
          </Steps>
        </ArticleSection>
      </PlatformOnly>

      <ArticleSection title="Next steps">
        <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {[
            { href: '/docs/theming', label: 'Theming', text: 'Re-brand everything from one color.' },
            { href: '/theme', label: 'Theme builder', text: 'Pick a color and copy the theme.' },
            { href: '/docs/button', label: 'Button', text: 'The reference component page.' },
            { href: '/docs#group-Components', label: 'All components', text: 'The full catalog.' },
          ].map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="group flex items-baseline gap-2 rounded-mk-sm py-1.5 focus-visible:focus-ring">
                <span className="text-doc-body font-medium text-ink underline-offset-4 group-hover:underline">{r.label}</span>
                <span className="text-doc-small text-ink-2">{r.text}</span>
                <ArrowRight aria-hidden className="size-3.5 shrink-0 self-center text-ink-2" />
              </Link>
            </li>
          ))}
        </ul>
      </ArticleSection>
    </DocsArticle>
  );
}
