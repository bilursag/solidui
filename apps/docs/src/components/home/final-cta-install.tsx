'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SegmentedControl, SegmentedControlItem } from '@bilursag/solidui-react';
import { InstallCommand } from '../code';

// What each package needs beyond the install, and where the install guide covers it.
const targets = {
  web: {
    pkg: '@bilursag/solidui-react',
    note: (
      <>
        Then import its <code className="font-mono text-[0.8125rem] text-ink">styles.css</code> after Tailwind CSS v4.
      </>
    ),
    guide: '/docs/install#web-react-tailwind-css-v4',
  },
  native: {
    pkg: '@bilursag/solidui-native',
    note: <>It also needs NativeWind, Reanimated, a few Expo modules and the Tailwind preset.</>,
    guide: '/docs/install#react-native-expo-nativewind-v4',
  },
} as const;

type Target = keyof typeof targets;

/**
 * The closing install command: React or React Native, then the package with
 * the package-manager menu the hero uses (the choice is shared, remembered in
 * this browser). A line under it says what else the setup takes and links to
 * that part of the install guide; the command alone is never the whole setup.
 */
export function FinalCtaInstall() {
  const [target, setTarget] = React.useState<Target>('web');
  const t = targets[target];
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-mk-small font-medium text-ink">Install</span>
        <SegmentedControl size="sm" value={target} onValueChange={(v) => setTarget(v as Target)} aria-label="Platform">
          <SegmentedControlItem value="web">React</SegmentedControlItem>
          <SegmentedControlItem value="native">React Native</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <InstallCommand pkg={t.pkg} className="h-11 w-full [&>code]:flex-1" />
      <p className="text-mk-small text-ink-2">
        {t.note}{' '}
        <Link
          href={t.guide}
          className="inline-flex items-center gap-1 rounded-mk-sm font-medium text-ink underline-offset-4 hover:underline focus-visible:focus-ring"
        >
          Setup guide <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </p>
    </div>
  );
}
