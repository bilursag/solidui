'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, Columns2, Menu, Square } from 'lucide-react';
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger, SegmentedControl, SegmentedControlItem, cn,
} from '@bilursag/solidui-react';
import { ViewModeContext, type ViewMode } from './parts';
import { TocMenu } from './docs/toc';
import { docsNav, findDocsPage } from '@/lib/docs-nav';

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
function keepCurrentInView(box: HTMLElement | null) {
  const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
  if (!box || !link) return;
  const margin = 48;
  const boxRect = box.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const top = linkRect.top - boxRect.top + box.scrollTop;
  if (top < box.scrollTop + margin) box.scrollTo({ top: Math.max(0, top - margin) });
  else if (top + link.offsetHeight > box.scrollTop + box.clientHeight - margin) {
    box.scrollTo({ top: top + link.offsetHeight - box.clientHeight + margin });
  }
}

/*
 * The docs navigation: groups and their pages, from docsNav. The side
 * navigation and the mobile drawer render the same tree.
 * Geist, like the marketing site (M1.7, reviewed): group headings in the
 * primary ink and semibold, links lighter in the secondary ink. The current
 * page and hover only change the fill and the ink (hover keeps the weight, so
 * nothing moves).
 */
function NavTree({ slug, onNavigate }: { slug?: string; onNavigate?: () => void }) {
  return (
    <>
      {docsNav.map((g) => (
        <div key={g.group} className="flex flex-col gap-0.5">
          <span className="px-3 pb-1.5 text-mk-small/5 font-semibold text-ink">{g.group}</span>
          {g.pages.map((p) => (
            <Link
              key={p.slug}
              href={`/docs/${p.slug}`}
              onClick={onNavigate}
              aria-current={p.slug === slug ? 'page' : undefined}
              className={cn(
                'flex h-8 shrink-0 items-center rounded-mk-sm px-3 text-mk-small/5 transition-colors focus-visible:focus-ring',
                p.slug === slug ? 'bg-fill font-medium text-ink' : 'font-normal text-ink-2 hover:bg-fill/60 hover:text-ink',
              )}
            >
              {p.label}
            </Link>
          ))}
        </div>
      ))}
    </>
  );
}

/**
 * Below 1024 px the navigation is a drawer from the left, opened from the docs
 * bar: the whole tree, with the current page in view and focused. It replaces
 * the strip of 64 chips scrolled sideways, which hid where a page sat.
 */
function NavDrawer({ slug, className }: { slug?: string; className?: string }) {
  const [open, setOpen] = React.useState(false);
  const list = React.useRef<HTMLDivElement>(null);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={cn('inline-flex h-9 shrink-0 items-center gap-2 rounded-mk-sm pl-2 pr-3 font-marketing text-doc-small font-medium text-ink transition-colors hover:bg-fill focus-visible:focus-ring [&_svg]:size-4', className)}>
        <Menu aria-hidden />
        Menu
      </DialogTrigger>
      <DialogContent
        placement="left"
        size="sm"
        className="sui-marketing gap-4 px-4 pb-8 pt-5 font-marketing"
        onOpenAutoFocus={(e) => {
          // Start at the current page rather than the first link.
          const current = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
          if (current) {
            e.preventDefault();
            keepCurrentInView(list.current?.parentElement ?? null);
            current.focus({ preventScroll: true });
          }
        }}
      >
        <div className="flex flex-col gap-0.5 px-3 pr-12">
          <DialogTitle className="text-doc-body font-semibold text-ink">Documentation</DialogTitle>
          <DialogDescription className="sr-only">Every page of the documentation, by group.</DialogDescription>
        </div>
        <nav aria-label="Docs" className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
          <div ref={list} className="flex flex-col gap-7 pb-4">
            <NavTree slug={slug} onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      </DialogContent>
    </Dialog>
  );
}

/**
 * The docs frame: navigation, the docs bar, the page, and (on the pages that
 * keep the original layout) the demo view switch and links to the previous and
 * next pages. Pages with the documentation layout (docs-nav `layout:
 * 'article'`) bring their own header, index and pager (docs/article.tsx).
 */
export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const slug = pathname.split('/')[2];
  const current = slug ? findDocsPage(slug) : undefined;
  const article = current?.page.layout === 'article';
  const [mode, setMode] = React.useState<ViewMode>('split');
  const sideNav = React.useRef<HTMLDivElement>(null);
  const bar = React.useRef<HTMLDivElement>(null);

  // Keeps the current page's link in view in the side navigation.
  React.useEffect(() => {
    keepCurrentInView(sideNav.current);
  }, [slug]);

  // Anchors stop below this bar (globals.css, --docs-bar-h): its measured height
  // replaces the stylesheet's estimate, and is dropped when leaving the docs.
  // Hidden (desktop, article pages), it measures 0.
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
  // On a page change the bar's variant changes too: it is measured in the same commit,
  // before a jump to the new page's anchor (the search) reads the offset.
  React.useLayoutEffect(() => {
    if (bar.current) document.documentElement.style.setProperty('--docs-bar-h', `${bar.current.offsetHeight}px`);
  }, [slug]);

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
      <div className="mx-auto flex max-w-[90rem] flex-col px-4 sm:px-6 lg:px-8">
        {/* ── The docs bar ── */}
        {/*
          Below 1024 px: the navigation drawer, where the page sits, and on
          article pages "On this page". From 1024 px the side navigation replaces
          the drawer: article pages keep the bar for "On this page" until the
          index column appears (1280 px); the original pages keep it for the demo
          view switch.
        */}
        <div
          ref={bar}
          data-docs-bar={!current ? 'index' : article ? 'article' : 'page'}
          className={cn(
            'sticky top-16 z-20 -mx-4 flex flex-col gap-2 border-b border-mk-line bg-canvas/90 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8',
            !current ? 'lg:hidden' : article ? 'lg:border-b-0 lg:py-2.5 xl:hidden' : 'lg:flex-row lg:items-center lg:justify-between lg:border-b-0 lg:py-2.5',
          )}
        >
          <div className={cn('flex min-w-0 items-center gap-2', article ? 'lg:h-9' : 'lg:hidden')}>
            <NavDrawer slug={slug} className="lg:hidden" />
            {current && (
              <span className="min-w-0 flex-1 truncate font-marketing text-doc-small text-ink-2 max-[359px]:hidden">
                <span aria-hidden className="mr-2 text-mk-line-strong lg:hidden">|</span>
                <span className="max-sm:hidden">{current.group} <span aria-hidden>/</span> </span>
                <span className="text-ink">{current.page.label}</span>
              </span>
            )}
            {article && <TocMenu className="ml-auto" />}
          </div>
          {current && !article && (
            <>
              <span className="hidden text-label font-semibold text-ink-2 lg:block">
                {current.group} · <span className="text-ink">{current.page.label}</span>
              </span>
              {/* A fixed row height, so the bar is as tall with touch and mouse control sizes (globals.css, --docs-bar-h). */}
              <div className="flex h-11 items-center lg:h-9">
                <ViewModeSwitch mode={mode} onChange={changeMode} />
              </div>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-10 xl:gap-12">
          {/* ── Side navigation (desktop) ── */}
          <nav aria-label="Docs" className="hidden font-marketing lg:block">
            {/* Scrolls on its own, so its last links are reachable without scrolling the page to the end. */}
            <div
              ref={sideNav}
              className="sticky top-[calc(var(--site-header-h)+var(--docs-bar-h)+1.5rem)] -mx-2 mt-8 flex max-h-[calc(100dvh-var(--site-header-h)-var(--docs-bar-h)-3rem)] flex-col gap-7 overflow-y-auto overscroll-contain px-2 pb-4 [scrollbar-width:thin] lg:mt-10"
            >
              <NavTree slug={slug} />
            </div>
          </nav>

          <main className={cn('min-w-0', current && !article && 'flex flex-col gap-16 pb-8 pt-8')}>
            {children}
            {current && !article && (current.prev || current.next) && (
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
