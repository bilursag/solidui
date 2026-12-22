'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { BookOpen, Braces, Component, Hash, House, LayoutTemplate, Moon, Paintbrush, Palette, Search, Sun } from 'lucide-react';
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, Kbd, cn,
} from '@bilursag/solidui-react';
import { colorNames, radius, size, typeScale } from '@bilursag/solidui-tokens';
import { docsNav, docsPages } from '@/lib/docs-nav';
import { ONLY_ATTRIBUTE, QUERY_PARAM, labelWithPlatform, parsePlatform, platformLabels, withPlatform, type Platform } from '@/lib/platform';
import type { SearchEntry } from '@/lib/search-entry';
import { platformStore } from '@/components/docs/platform';

/*
 * The section and prop index (about 15 kB gzip, scripts/search-index.mjs) is a
 * chunk of its own, fetched the first time it may be needed: when the pointer
 * or focus reaches the search button, or when the palette opens (⌘K, /). The
 * palette opens at once either way; page names, tokens and the site commands
 * don't need the index. One request per page load, shared by every opening;
 * a failed one can be retried from the palette.
 */
let indexRequest: Promise<SearchEntry[]> | null = null;
function loadSearchIndex(): Promise<SearchEntry[]> {
  indexRequest ??= import('@/lib/search-index.json').then(
    (m) => m.default as unknown as SearchEntry[],
    (error) => {
      indexRequest = null;
      throw error;
    },
  );
  return indexRequest;
}

type IndexState = { status: 'idle' | 'loading' | 'error' } | { status: 'ready'; entries: SearchEntry[] };

function useSearchIndex() {
  const [state, setState] = React.useState<IndexState>({ status: 'idle' });
  const load = React.useCallback(() => {
    setState((s) => (s.status === 'ready' || s.status === 'loading' ? s : { status: 'loading' }));
    loadSearchIndex().then(
      (entries) => setState({ status: 'ready', entries }),
      () => setState({ status: 'error' }),
    );
  }, []);
  return [state, load] as const;
}

const groupIcons: Record<string, React.ReactNode> = {
  'Getting started': <BookOpen />,
  Foundations: <Palette />,
  Components: <Component />,
  Patterns: <LayoutTemplate />,
};

const pageLabel = (slug: string) => docsPages.find((p) => p.slug === slug)?.label ?? slug;

// Design tokens, by the class or variable you would type.
const tokens = [
  ...colorNames.map((n) => ({
    title: n,
    hint: 'Color',
    href: '/docs/colors',
    keywords: [`bg-${n}`, `text-${n}`, `--sui-${n}`, 'color'],
  })),
  ...Object.keys(radius).map((k) => ({
    title: `rounded-${k}`,
    hint: 'Radius',
    href: '/docs/shape#radii',
    keywords: ['radius', 'corner'],
  })),
  ...Object.keys(size).map((k) => ({
    title: `h-${k}`,
    hint: 'Height',
    href: '/docs/shape#control-heights',
    keywords: [`size-${k}`, 'height'],
  })),
  ...Object.keys(typeScale).map((k) => ({
    title: `text-${k}`,
    hint: 'Type',
    href: '/docs/typography',
    keywords: ['font', 'type scale'],
  })),
];

/** Searches below the page names only once something is typed: two letters and up. */
const MIN_DEEP = 2;

/** Scrolls to `id` once the page that has it has rendered, and briefly tints it. */
function revealWhenReady(id: string) {
  const until = performance.now() + 3000;
  const tick = () => {
    const el = document.getElementById(id);
    if (!el) {
      if (performance.now() < until) requestAnimationFrame(tick);
      return;
    }
    // A result in the other platform's content (React or React Native) shows that platform first. The
    // index names the platform of such results and the URL already carries it; this covers any it doesn't.
    const only = parsePlatform(el.closest(`[${ONLY_ATTRIBUTE}]`)?.getAttribute(ONLY_ATTRIBUTE));
    if (only && platformStore.get() !== only) {
      platformStore.set(only);
      window.history.replaceState(window.history.state, '', withPlatform(location.href, only));
    }
    el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.setAttribute('data-flash', '');
    setTimeout(() => el.removeAttribute('data-flash'), 1600);
  };
  requestAnimationFrame(tick);
}

/** A title with a line-break opportunity between camelCase words ("RadioGroup·Item"), for the two lines it may take on phones. */
function breakable(title: string): React.ReactNode {
  const parts = title.split(/(?<=[a-z])(?=[A-Z])/);
  return parts.length < 2 ? title : parts.flatMap((part, i) => (i ? [<wbr key={i} />, part] : [part]));
}

function Result({ title, text, hint, mono }: { title: string; text?: string; hint?: string; mono?: boolean }) {
  return (
    <>
      <span className="flex min-w-0 flex-1 flex-col">
        {/* On phones a long title takes a second line rather than pushing out the hint. */}
        <span className={cn('max-sm:line-clamp-2 max-sm:break-words sm:truncate', mono && 'font-mono text-body-sm')}>{breakable(title)}</span>
        {text && <span className="truncate text-caption font-medium text-ink-2">{text}</span>}
      </span>
      {/* Secondary ink, not tertiary: the hint is what tells apart results with the same title ("Install · React Native").
          On phones it may wrap within 40 % of the row, so a long title keeps room for its two lines. */}
      {hint && <span className="ml-2 shrink-0 text-caption font-medium text-ink-2 max-sm:max-w-[40%] max-sm:text-right">{hint}</span>}
    </>
  );
}

/**
 * Under the list, while sections and props are on their way or failed to
 * load. Outside the listbox (it isn't a result); the live region is always
 * there so its message is announced.
 */
function IndexStatus({ pending, failed, onRetry }: { pending: boolean; failed: boolean; onRetry: () => void }) {
  return (
    <div role="status" className={cn('flex items-center gap-3 border-t border-line px-4 py-2.5 text-caption font-medium text-ink-2', !pending && !failed && 'sr-only')}>
      {pending && 'Loading sections and props…'}
      {failed && (
        <>
          <span className="flex-1">Sections and props couldn’t be loaded.</span>
          <button type="button" onClick={onRetry} className="rounded-pill px-2 py-1 font-semibold text-ink hover:bg-fill focus-visible:focus-ring">
            Try again
          </button>
        </>
      )}
    </div>
  );
}

/** The header's search button and the ⌘K palette it opens: pages, headings, props and tokens. */
export function DocsSearch({ className }: { className?: string } = {}) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const deep = search.trim().length >= MIN_DEEP;

  const [index, loadIndex] = useSearchIndex();

  /**
   * Opens a result. One inside a platform's content opens the page on that
   * platform (?platform=, shown but not remembered, like a shared link). On the
   * page already open the address is replaced, as the index does, not added to.
   */
  const go = (href: string, platform?: Platform) => {
    setOpen(false);
    const target = platform ? withPlatform(href, platform) : href;
    const [pathAndQuery, anchor] = target.split('#');
    const path = pathAndQuery.split('?')[0];
    if (!anchor) return router.push(target);
    if (location.pathname !== path) router.push(target, { scroll: false });
    else if (platform) {
      platformStore.set(platform);
      if (new URLSearchParams(location.search).get(QUERY_PARAM) !== platform || location.hash !== `#${anchor}`) {
        window.history.replaceState(window.history.state, '', withPlatform(`${location.pathname}${location.search}#${anchor}`, platform));
      }
    }
    revealWhenReady(anchor);
  };

  // Where focus was when the palette opened (this button, or anywhere with ⌘K).
  // Radix gives focus back to a Dialog's Trigger, and CommandDialog has none, so
  // closing it (Escape, a click outside) would drop focus on the page body.
  const returnFocus = React.useRef<HTMLElement | null>(null);
  const onOpenChange = (next: boolean) => {
    if (next) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setSearch('');
      loadIndex();
    } else {
      const el = returnFocus.current;
      requestAnimationFrame(() => el?.isConnected && el.focus({ preventScroll: true }));
    }
    setOpen(next);
  };

  const entries = index.status === 'ready' ? index.entries : [];
  const indexPending = deep && (index.status === 'loading' || index.status === 'idle');
  const indexFailed = deep && index.status === 'error';
  const isDark = resolvedTheme === 'dark';

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        // Intent to search: fetch the index now, so it is there by the time two letters are typed.
        onPointerEnter={loadIndex}
        onFocus={loadIndex}
        aria-keyshortcuts="Meta+K Control+K /"
        className={cn(
          'press-spring flex size-control-sm items-center justify-center gap-2 rounded-pill text-ink-2 transition-colors',
          'hover:bg-fill hover:text-ink focus-visible:focus-ring [&_svg]:size-4.5',
          'md:h-9 md:w-52 md:justify-start md:bg-fill md:pl-3.5 md:pr-1.5 md:hover:bg-fill-strong',
          className,
        )}
      >
        {/* Named by its text, so the name holds the visible label (WCAG 2.5.3): "Search…" when shown, else read only. The shortcut is in aria-keyshortcuts. */}
        <Search aria-hidden />
        <span className="sr-only md:hidden">Search the docs</span>
        <span className="hidden flex-1 text-left text-label font-semibold md:inline">Search…</span>
        <Kbd keys="mod+k" aria-hidden className="hidden md:inline-flex [&>kbd]:bg-surface" />
      </button>

      <CommandDialog
        open={open}
        onOpenChange={onOpenChange}
        shortcut={['mod+k', '/']}
        title="Search the docs"
        search={search}
        onSearchChange={setSearch}
      >
        <CommandInput placeholder="Components, props, tokens…" trailing={<Kbd keys="esc" className="hidden sm:inline-flex" />} />
        <CommandList>
          {/* "No results" only once sections and props were searched too. */}
          {!indexPending && !indexFailed && <CommandEmpty>No results for “{search.trim()}”</CommandEmpty>}
          {docsNav.map((group) => (
            <CommandGroup key={group.group} heading={group.group}>
              {group.pages.map((page) => (
                <CommandItem
                  key={page.slug}
                  value={page.label}
                  keywords={[page.slug, group.group, ...(deep ? [page.description] : [])]}
                  leading={groupIcons[group.group]}
                  onSelect={() => go(`/docs/${page.slug}`)}
                >
                  {page.label}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          {deep && (
            <>
              <CommandGroup heading="Sections">
                {entries
                  .filter((e) => e.kind === 'heading')
                  .map((e, i) => (
                    <CommandItem
                      key={`${e.page}-${e.anchor}-${i}`}
                      value={e.title}
                      keywords={[pageLabel(e.page), e.text, ...(e.platform ? [platformLabels[e.platform]] : [])]}
                      leading={<Hash />}
                      onSelect={() => go(`/docs/${e.page}#${e.anchor}`, e.platform)}
                    >
                      <Result title={e.title} hint={labelWithPlatform(pageLabel(e.page), e.platform)} />
                    </CommandItem>
                  ))}
              </CommandGroup>
              <CommandGroup heading="Props">
                {entries
                  .filter((e) => e.kind === 'prop')
                  .map((e, i) => (
                    <CommandItem
                      key={`${e.page}-${e.anchor}-${i}`}
                      value={e.title}
                      keywords={[pageLabel(e.page), ...(e.platform ? [platformLabels[e.platform]] : [])]}
                      leading={<Braces />}
                      onSelect={() => go(`/docs/${e.page}#${e.anchor}`, e.platform)}
                    >
                      <Result title={e.title} text={e.text} hint={labelWithPlatform(pageLabel(e.page), e.platform)} mono />
                    </CommandItem>
                  ))}
              </CommandGroup>
              <CommandGroup heading="Tokens">
                {tokens.map((t) => (
                  <CommandItem
                    key={t.title}
                    value={t.title}
                    keywords={t.keywords}
                    leading={<Paintbrush />}
                    onSelect={() => go(t.href)}
                  >
                    <Result title={t.title} hint={t.hint} mono />
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
          <CommandSeparator />
          <CommandGroup heading="Site">
            <CommandItem value="Home" keywords={['landing', 'start']} leading={<House />} onSelect={() => go('/')}>
              Home
            </CommandItem>
            <CommandItem value="Theme builder" keywords={['brand', 'color', 'theme']} leading={<Palette />} onSelect={() => go('/theme')}>
              Theme builder
            </CommandItem>
            <CommandItem
              value={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              keywords={['theme', 'dark', 'light', 'appearance']}
              leading={isDark ? <Sun /> : <Moon />}
              onSelect={() => {
                setOpen(false);
                setTheme(isDark ? 'light' : 'dark');
              }}
            >
              {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <IndexStatus pending={indexPending} failed={indexFailed} onRetry={loadIndex} />
      </CommandDialog>
    </>
  );
}
