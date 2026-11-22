'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Github, Moon, Sun } from 'lucide-react';
import { Button, cn } from '@bilursag/solidui-react';
import { nav, site } from '@/lib/site';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span aria-hidden className="size-7 rounded-item bg-brand-gradient shadow-soft" />
      <span className="font-heading text-heading font-extrabold tracking-heading text-ink">{site.name}</span>
    </span>
  );
}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === 'dark';
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="rounded-item focus-visible:focus-ring" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-pill px-3 py-1.5 text-label font-semibold transition-colors focus-visible:focus-ring',
                  active ? 'bg-fill text-ink' : 'text-ink-2 hover:text-ink',
                )}
              >
                <span className="sm:hidden">{item.short}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
          <Button asChild variant="ghost" size="icon-sm" className="ml-1">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="SolidUI on GitHub">
              <Github />
            </a>
          </Button>
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-panel">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo />
        <p className="max-w-xl text-caption font-medium text-ink-2">
          MIT licensed. Visual language and spring curve from{' '}
          <a className="font-semibold text-brand-ink underline-offset-4 hover:underline" href="https://github.com/dominikmartn/plush-ui">
            Plush UI
          </a>{' '}
          by Dominik Martin. Open Runde and Montserrat under the SIL Open Font License.
        </p>
      </div>
    </footer>
  );
}
