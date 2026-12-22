import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { InstallCommand } from '@/components/code';
import { ArticleSubsection, InlineCode, Prose } from './article';
import { CodeFrame } from './code-frame';
import { ExampleFrame } from './component-preview';
import { PlatformOnly } from './platform-boot';
import { PlatformSelector } from './platform';
import { ScrollRegion } from './scroll-region';

/*
 * The parts every component page shares (M1.7.1's Button page, M1.7.2's form
 * pages): the meta row, an example on both platforms, the install section's
 * body, the platform comparison and related components. Server components.
 *
 * Section and example titles stay literal in each page (title="…"): the search
 * index reads them from the page's source.
 */

/** The platform selector and the Source link of the platform shown. */
export function ComponentMeta({ source }: { source: { react: string; native: string } }) {
  return (
    <>
      <PlatformSelector />
      <PlatformOnly platform="react" as="span">
        <SourceLink href={source.react} />
      </PlatformOnly>
      <PlatformOnly platform="native" as="span">
        <SourceLink href={source.native} />
      </PlatformOnly>
    </>
  );
}

export function SourceLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-mk-sm font-marketing text-doc-small font-medium text-ink-2 transition-colors hover:text-ink focus-visible:focus-ring"
    >
      Source <ArrowUpRight aria-hidden className="size-3.5" />
      <span className="sr-only">(opens GitHub in a new tab)</span>
    </a>
  );
}

export function GuideLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1 rounded-mk-sm font-medium text-ink underline-offset-4 hover:underline focus-visible:focus-ring">
      {children} <ArrowRight aria-hidden className="size-3.5" />
    </Link>
  );
}

/**
 * An example for both platforms: live with its code on React, code only on
 * React Native. With only one of `react` / `native`, the other platform shows
 * nothing (wrap the call in PlatformOnly so the heading follows it too).
 */
export function Example({
  title, id, equivalent, description, react, native, preview, className,
}: {
  title: string;
  id?: string;
  /** Inside one platform's content: the anchor of the same example on the other platform. */
  equivalent?: string;
  description: React.ReactNode;
  react?: string;
  native?: string;
  preview?: React.ReactNode;
  className?: string;
}) {
  return (
    <ArticleSubsection title={title} id={id} equivalent={equivalent} description={description}>
      {react !== undefined && (
        <PlatformOnly platform="react">
          <ExampleFrame code={react} label={title} className={className}>{preview}</ExampleFrame>
        </PlatformOnly>
      )}
      {native !== undefined && (
        <PlatformOnly platform="native">
          <CodeFrame code={native} title={`${title} · React Native`} />
        </PlatformOnly>
      )}
    </ArticleSubsection>
  );
}

/** The install command of each package and where its setup is explained. */
export function InstallBody() {
  return (
    <>
      <PlatformOnly platform="react" className="flex flex-col gap-3">
        <InstallCommand font="font-doc-mono" pkg="@bilursag/solidui-react" className="w-full sm:w-fit" />
        <Prose>
          <p>
            Then import <InlineCode>@bilursag/solidui-react/styles.css</InlineCode> once, after Tailwind CSS v4.{' '}
            <GuideLink href="/docs/install#web-react-tailwind-css-v4">Installation guide</GuideLink>
          </p>
        </Prose>
      </PlatformOnly>
      <PlatformOnly platform="native" className="flex flex-col gap-3">
        <InstallCommand font="font-doc-mono" pkg="@bilursag/solidui-native" className="w-full sm:w-fit" />
        <Prose>
          <p>
            It also needs NativeWind, Reanimated, a few Expo modules and the Tailwind preset.{' '}
            <GuideLink href="/docs/install#react-native-expo-nativewind-v4">Installation guide</GuideLink>
          </p>
        </Prose>
      </PlatformOnly>
    </>
  );
}

/** What differs between the React and the React Native component, side by side. */
export function PlatformTable({ label, rows }: { label: string; rows: [string, React.ReactNode, React.ReactNode][] }) {
  return (
    <ScrollRegion label={label} className="rounded-mk-md border border-mk-line">
      <table className="w-full min-w-[30rem] border-collapse text-left font-marketing text-doc-small">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr className="border-b border-mk-line bg-panel text-doc-caption font-medium text-ink-2">
            <th scope="col" className="w-1/4 px-4 py-2.5 font-medium"><span className="sr-only">Feature</span></th>
            <th scope="col" className="px-4 py-2.5 font-medium">React</th>
            <th scope="col" className="px-4 py-2.5 font-medium">React Native</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([feature, react, native]) => (
            <tr key={feature} className="border-b border-mk-line align-top last:border-b-0">
              <th scope="row" className="px-4 py-2.5 font-medium text-ink">{feature}</th>
              <td className="px-4 py-2.5 text-ink-2">{react}</td>
              <td className="px-4 py-2.5 text-ink-2">{native}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
  );
}

/** Links to the components that go with this one. */
export function RelatedComponents({ items }: { items: { slug: string; label: string; text: string }[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
      {items.map((r) => (
        <li key={r.slug}>
          <Link href={`/docs/${r.slug}`} className="group flex items-baseline gap-2 rounded-mk-sm py-1.5 focus-visible:focus-ring">
            <span className="text-doc-body font-medium text-ink underline-offset-4 group-hover:underline">{r.label}</span>
            <span className="text-doc-small text-ink-2">{r.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Ids an earlier version of the page had, kept so links to them still land on
 * the same content. Empty inline spans: put them inside a line of text, where
 * they take no room (as a flex item they would add a gap).
 */
export function LegacyAnchors({ ids }: { ids: string[] }) {
  return (
    <>
      {ids.map((id) => (
        <span key={id} id={id} />
      ))}
    </>
  );
}
