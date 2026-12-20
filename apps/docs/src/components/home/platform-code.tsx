'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import {
  SegmentedControl, SegmentedControlItem, Tabs, TabsContent, TabsList, TabsTrigger, cn,
} from '@bilursag/solidui-react';
import { useCopy } from '../code';

export type Platform = 'web' | 'native';

export type PlatformExample = {
  id: string;
  label: string;
  file: string;
  shared: string[];
  changes: { topic: string; web: string; native: string }[];
  /** Each side's source (what Copy copies) and its highlighted lines, rendered on the server. */
  panes: Record<Platform, { code: string; lines: React.ReactNode }>;
};

const platforms: Record<Platform, { name: string; runs: string }> = {
  web: { name: 'React', runs: 'Web' },
  native: { name: 'React Native', runs: 'iOS and Android' },
};

function CopyCode({ code, what }: { code: string; what: string }) {
  const { copied, copy } = useCopy(code);
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy the ${what} example`}
        className="flex h-8 shrink-0 items-center gap-1.5 rounded-mk-sm px-2 text-[0.8125rem] text-ink-2 transition-colors duration-(--sui-dur-fast) ease-mk hover:bg-mk-subtle hover:text-ink focus-visible:focus-ring [&_svg]:size-4"
      >
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
        <span aria-hidden className="max-sm:sr-only">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span role="status" className="sr-only">{copied ? `${what} example copied to the clipboard` : ''}</span>
    </>
  );
}

/** A short code term, as in the list of differences. */
function Term({ children }: { children: string }) {
  return (
    <code className="rounded-mk-sm border border-mk-line bg-mk-subtle px-1.5 py-0.5 font-mono text-[0.75rem] text-ink">
      {children}
    </code>
  );
}

/**
 * The cross-platform comparison: a tab per example, then the React and React
 * Native files side by side from 1280 px (one at a time below, with a platform
 * switch that keeps the example), each with its own Copy. Under the code, what
 * stays the same and what changes, in words. The surface is graphite in both
 * site themes (the `dark` scope), so the highlighted code reads the same.
 */
export function PlatformCode({ header, examples }: { header: React.ReactNode; examples: PlatformExample[] }) {
  const [example, setExample] = React.useState(examples[0].id);
  const [platform, setPlatform] = React.useState<Platform>('web');
  return (
    <Tabs value={example} onValueChange={setExample} className="flex flex-col gap-8 sm:gap-10">
      <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
        {header}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabsList aria-label="Examples" size="sm" className="max-sm:self-stretch [&>*]:max-sm:flex-1">
            {examples.map((ex) => (
              <TabsTrigger key={ex.id} value={ex.id}>
                {ex.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <SegmentedControl
            size="sm"
            value={platform}
            onValueChange={(v) => setPlatform(v as Platform)}
            aria-label="Platform"
            className="xl:hidden max-sm:self-stretch [&>*]:max-sm:flex-1"
          >
            <SegmentedControlItem value="web">React</SegmentedControlItem>
            <SegmentedControlItem value="native">React Native</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>
      {examples.map((ex) => (
        <TabsContent key={ex.id} value={ex.id} tabIndex={-1} className="mt-0 flex flex-col gap-8 outline-none">
          <div className="dark grid overflow-hidden rounded-mk-xl border border-mk-line bg-panel text-ink shadow-mk-sm xl:grid-cols-2 xl:divide-x xl:divide-mk-line">
            {(['web', 'native'] as const).map((p) => (
              <div key={p} className={cn('min-w-0', p !== platform && 'max-xl:hidden')}>
                <div className="flex h-12 items-center justify-between gap-3 border-b border-mk-line pl-4 pr-2 sm:pl-5">
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <h3 className="shrink-0 text-[0.8125rem] font-medium text-ink">{platforms[p].name}</h3>
                    <span className="truncate font-mono text-[0.75rem] text-ink-2">{ex.file}</span>
                    <span className="hidden shrink-0 text-[0.75rem] text-ink-3 md:inline">{platforms[p].runs}</span>
                  </div>
                  <CopyCode code={ex.panes[p].code} what={platforms[p].name} />
                </div>
                {ex.panes[p].lines}
              </div>
            ))}
          </div>
          <div className="grid gap-6 text-mk-small md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
            <div className="flex flex-col gap-3">
              <span className="font-medium text-ink">Same on both</span>
              <ul className="flex flex-wrap gap-1.5" aria-label="Props shared by both platforms">
                {ex.shared.map((s) => (
                  <li key={s}>
                    <Term>{s}</Term>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <span className="flex items-center gap-2 font-medium text-ink">
                <span aria-hidden className="h-3.5 w-0.5 rounded-full bg-ink-3" />
                What changes
              </span>
              <dl className="flex flex-col gap-2.5">
                {ex.changes.map((c) => (
                  <div key={c.topic} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <dt className="w-20 shrink-0 text-ink-2">{c.topic}</dt>
                    <dd className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <Term>{c.web}</Term>
                      <span aria-hidden className="text-ink-3">→</span>
                      <span className="sr-only">on the web, becomes</span>
                      <Term>{c.native}</Term>
                      <span className="sr-only">in React Native</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
