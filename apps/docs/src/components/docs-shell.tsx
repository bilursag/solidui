'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, Columns2, Square } from 'lucide-react';
import { SegmentedControl, SegmentedControlItem, cn } from '@bilursag/solidui-react';
import { ViewModeContext, type ViewMode } from './parts';
import { docsNav, docsPages, findDocsPage } from '@/lib/docs-nav';

function ViewModeSwitch({ mode, onChange }: { mode: ViewMode; onChange: (m: ViewMode) => void }) {
  return (
    <SegmentedControl size="sm" value={mode} onValueChange={(v) => onChange(v as ViewMode)} aria-label="Demo view">
      <SegmentedControlItem value="split">
        <Columns2 />
        <span className="sm:hidden">Both</span>
        <span className="hidden sm:inline">Light and dark</span>
      </SegmentedControlItem>
      <SegmentedControlItem value="current">
        <Square />
        <span className="sm:hidden">Current</span>
        <span className="hidden sm:inline">Current theme</span>
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

/** Scrolls `box` so its `[aria-current]` link is in view, without moving the page. */
function keepCurrentInView(box: HTMLElement | null, axis: 'x' | 'y') {
  const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
  if (!box || !link) return;
  const margin = 48;
  const boxRect = box.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  if (axis === 'y') {
    const top = linkRect.top - boxRect.top + box.scrollTop;
    if (top < box.scrollTop + margin) box.scrollTo({ top: Math.max(0, top - margin) });
    else if (top + link.offsetHeight > box.scrollTop + box.clientHeight - margin) {
      box.scrollTo({ top: top + link.offsetHeight - box.clientHeight + margin });
    }
  } else {
    const left = linkRect.left - boxRect.left + box.scrollLeft;
    box.scrollTo({ left: Math.max(0, left - (box.clientWidth - link.offsetWidth) / 2) });
  }
}

/** The docs frame: navigation, the demo view switch, the page, and links to the previous and next pages. */
export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const slug = pathname.split('/')[2];
  const current = slug ? findDocsPage(slug) : undefined;
  const [mode, setMode] = React.useState<ViewMode>('split');
  const sideNav = React.useRef<HTMLDivElement>(null);
  const topNav = React.useRef<HTMLElement>(null);
  const bar = React.useRef<HTMLDivElement>(null);

  // Keeps the current page's link in view in both navigations.
  React.useEffect(() => {
    keepCurrentInView(sideNav.current, 'y');
    keepCurrentInView(topNav.current, 'x');
  }, [slug]);

  // Anchors stop below this bar (globals.css, --docs-bar-h): its measured height
  // replaces the stylesheet's estimate, and is dropped when leaving the docs.
  React.useEffect(() => {
    const el = bar.current;
    const root = document.documentElement;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => root.style.setProperty('--docs-bar-h', `${el.offsetHeight}px`));
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--docs-bar-h');
    };
  }, []);

  // The view preference is remembered in this browser (when storage is available).
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('solidui-docs-view');
      if (saved === 'split' || saved === 'current') setMode(saved);
    } catch {}
  }, []);
  const changeMode = (m: ViewMode) => {
    setMode(m);
    try { localStorage.setItem('solidui-docs-view', m); } catch {}
  };

  return (
    <ViewModeContext.Provider value={mode}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-8 pt-8 sm:px-6">
        {/* ── Controls + mobile navigation ── */}
        {/* On the docs index there is nothing to switch, so on desktop the bar is left out. */}
        <div
          ref={bar}
          data-docs-bar={current ? 'page' : 'index'}
          className={cn(
            'sticky top-16 z-20 -mx-4 flex flex-col gap-3 bg-canvas/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between',
            !current && 'lg:hidden',
          )}
        >
          <nav ref={topNav} aria-label="Docs" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 lg:hidden">
            {docsPages.map((p) => (
              <Link
                key={p.slug}
                href={`/docs/${p.slug}`}
                aria-current={p.slug === slug ? 'page' : undefined}
                className={cn(
                  'shrink-0 rounded-pill px-3 py-1.5 text-label font-semibold transition-colors',
                  p.slug === slug ? 'bg-brand text-on-brand' : 'bg-fill text-ink-2 hover:text-ink',
                )}
              >
                {p.label}
              </Link>
            ))}
          </nav>
          {current && (
            <>
              <span className="hidden text-label font-semibold text-ink-2 lg:block">
                {current.group} · <span className="text-ink">{current.page.label}</span>
              </span>
              <ViewModeSwitch mode={mode} onChange={changeMode} />
            </>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-[200px_1fr]">
          {/* ── Side navigation (desktop) ── */}
          {/*
            Geist, like the marketing site: group headings in the primary ink and
            semibold, links lighter in the secondary ink. The current page and hover
            only change the fill and the ink (hover keeps the weight, so nothing moves).
          */}
          <nav aria-label="Docs" className="hidden font-marketing lg:block">
            {/* Scrolls on its own, so its last links are reachable without scrolling the page to the end. */}
            <div
              ref={sideNav}
              className="sticky top-36 -mx-2 flex max-h-[calc(100dvh-10rem)] flex-col gap-7 overflow-y-auto overscroll-contain px-2 pb-4 [scrollbar-width:thin]"
            >
              {docsNav.map((g) => (
                <div key={g.group} className="flex flex-col gap-0.5">
                  <span className="px-3 pb-1.5 text-mk-small/5 font-semibold text-ink">{g.group}</span>
                  {g.pages.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/docs/${p.slug}`}
                      aria-current={p.slug === slug ? 'page' : undefined}
                      className={cn(
                        'flex h-8 items-center rounded-mk-sm px-3 text-mk-small/5 transition-colors focus-visible:focus-ring',
                        p.slug === slug ? 'bg-fill font-medium text-ink' : 'font-normal text-ink-2 hover:bg-fill/60 hover:text-ink',
                      )}
                    >
                      {p.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </nav>

          <main className="flex min-w-0 flex-col gap-16">
            {children}
            {current && (current.prev || current.next) && (
              <nav aria-label="Previous and next" className="grid gap-3 sm:grid-cols-2">
                {current.prev ? (
                  <PagerLink href={`/docs/${current.prev.slug}`} direction="Previous" label={current.prev.label} />
                ) : (
                  <span className="hidden sm:block" />
                )}
                {current.next && <PagerLink href={`/docs/${current.next.slug}`} direction="Next" label={current.next.label} />}
              </nav>
            )}
          </main>
        </div>
      </div>
    </ViewModeContext.Provider>
  );
}

function PagerLink({ href, direction, label }: { href: string; direction: 'Previous' | 'Next'; label: string }) {
  const next = direction === 'Next';
  return (
    <Link
      href={href}
      rel={next ? 'next' : 'prev'}
      className={cn(
        'group flex flex-col gap-0.5 rounded-card bg-surface px-5 py-4 shadow-soft transition-shadow hover:shadow-raised focus-visible:focus-ring',
        next && 'sm:items-end sm:text-right',
      )}
    >
      <span className="flex items-center gap-1 text-caption font-semibold text-ink-2">
        {!next && <ArrowLeft className="size-3.5" aria-hidden />}
        {direction}
        {next && <ArrowRight className="size-3.5" aria-hidden />}
      </span>
      <span className="text-body font-semibold text-ink group-hover:text-brand-ink">{label}</span>
    </Link>
  );
}
