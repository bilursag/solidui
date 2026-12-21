'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { ArrowRight, Github, Moon, Sun } from 'lucide-react';
import {
  Button, DialogFooter, NavItem, Navbar, NavbarActions, NavbarBrand, NavbarLinks, NavbarMenu, cn,
} from '@bilursag/solidui-react';
import { homeNav, nav, site } from '@/lib/site';
import { DocsSearch } from './docs-search';

/** The two capsules of the SolidUI "S" (brand/isotipo.svg), in a 343×343 box. */
function MarkPaths() {
  return (
    <g transform="translate(-126 -260)">
      <path d="M218 449 C173 446 141 421 141 382 C141 355 157 334 182 322 L320 264 C346 253 373 265 384 290 C396 317 383 342 357 353 L229 403 C207 412 198 433 218 449 Z" />
      <path d="M310 391 C357 398 388 423 388 461 C388 489 370 511 344 522 L195 584 C168 595 140 582 130 558 C118 532 132 504 158 493 L294 439 C317 430 331 407 310 391 Z" />
    </g>
  );
}

/** The isotipo alone. Takes the text color. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 343 343" fill="currentColor" aria-hidden className={className}>
      <g transform="translate(40 7)">
        <MarkPaths />
      </g>
    </svg>
  );
}

/** Isotipo + wordmark (brand/logo-currentColor.svg). Takes the text color. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 370 106" fill="currentColor" role="img" aria-label={site.name} className={cn('h-7 w-auto text-ink', className)}>
      <g transform="translate(5 5) scale(.29)">
        <MarkPaths />
      </g>
      <g transform="translate(104 21) scale(1.02)">
        <path
          d="M35 15 C32 9 26 6 20 6 C11 6 5 11 5 18 C5 26 12 28 21 30 C31 32 36 35 36 42 C36 50 29 55 20 55 C12 55 6 52 3 45"
          fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"
        />
        <circle cx="66" cy="38" r="17" fill="none" stroke="currentColor" strokeWidth="10" />
        <rect x="94" y="1" width="11" height="59" rx="3" />
        <rect x="114" y="20" width="11" height="40" rx="3" />
        <circle cx="119.5" cy="8" r="6" />
        <circle cx="153" cy="38" r="17" fill="none" stroke="currentColor" strokeWidth="10" />
        <rect x="164" y="1" width="11" height="59" rx="3" />
        <path
          d="M190.5 6 L190.5 35 C190.5 48 198 55 209 55 C220 55 227.5 48 227.5 35 L227.5 6"
          fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"
        />
        <rect x="242" y="1" width="11" height="59" rx="3" />
      </g>
    </svg>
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

/**
 * The homepage's bar: the library's Navbar in the Marketing scope, with the
 * same logo, search, GitHub link and theme switch as the docs bar, the four
 * main destinations, and Get started. Below 1024 px the links fold into the
 * Navbar's drawer.
 */
function HomeHeader() {
  const links = (
    <NavbarLinks aria-label="Main">
      {homeNav.map((item) => (
        <NavItem key={item.href} asChild className="text-sm @min-[64rem]/navbar:text-sm">
          <Link href={item.href}>{item.label}</Link>
        </NavItem>
      ))}
    </NavbarLinks>
  );
  return (
    <Navbar collapse="lg" className="sui-marketing border-b border-mk-line font-marketing" containerClassName="gap-3 lg:px-10">
      <NavbarBrand asChild aria-label={`${site.name} home`}>
        <Link href="/" className="p-1">
          <Logo className="h-6.5" />
        </Link>
      </NavbarBrand>
      {links}
      <NavbarActions className="gap-1">
        <DocsSearch className="md:h-8 md:w-40 lg:w-44 md:rounded-mk-md md:pl-3 [&>span]:font-medium" />
        <Button asChild variant="ghost" size="icon-sm" className="hidden sm:inline-flex">
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="SolidUI on GitHub">
            <Github />
          </a>
        </Button>
        <ThemeSwitch />
        <Button asChild size="sm" className="ml-2 hidden sm:inline-flex">
          <Link href="/docs/install">Get started</Link>
        </Button>
      </NavbarActions>
      <NavbarMenu title={site.name} triggerClassName="-mr-1">
        {links}
        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button asChild block>
            <Link href="/docs/install">Get started <ArrowRight /></Link>
          </Button>
          <Button asChild block variant="secondary">
            <a href={site.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
          </Button>
        </DialogFooter>
      </NavbarMenu>
    </Navbar>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  // /examples pages are full pages with their own header and footer.
  if (pathname.startsWith('/examples')) return null;
  if (pathname === '/') return <HomeHeader />;
  // The docs are wider (1440 px, three columns): the bar lines up with them.
  const docs = pathname.startsWith('/docs');
  return (
    <header className="sticky top-0 z-40 bg-canvas/80 backdrop-blur-md">
      <div className={cn('mx-auto flex h-16 items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6', docs ? 'max-w-[90rem] lg:px-8' : 'max-w-7xl')}>
        {/* Below 360 px only the mark fits next to the links. */}
        <Link href="/" className="shrink-0 rounded-item p-1 focus-visible:focus-ring" aria-label={`${site.name} home`}>
          <Logo className="h-7 max-[359px]:hidden" />
          <Mark className="size-8 text-ink min-[360px]:hidden" />
        </Link>
        <div className="flex min-w-0 items-center gap-0.5 sm:gap-1">
          <DocsSearch />
          <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap rounded-pill px-2.5 py-1.5 text-label font-semibold transition-colors focus-visible:focus-ring sm:px-3',
                    active ? 'bg-fill text-ink' : 'text-ink-2 hover:text-ink',
                  )}
                >
                  <span className="sm:hidden">{item.short}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
            <Button asChild variant="ghost" size="icon-sm" className="ml-1 hidden sm:inline-flex">
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="SolidUI on GitHub">
                <Github />
              </a>
            </Button>
            <ThemeSwitch />
          </nav>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith('/examples')) return null;
  // The homepage renders its own footer (components/home/home-footer.tsx).
  if (pathname === '/') return null;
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
