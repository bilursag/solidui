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
import searchIndex from '@/lib/search-index.json';

type Entry = { kind: 'heading' | 'prop'; page: string; anchor: string; title: string; text: string };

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
    el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.setAttribute('data-flash', '');
    setTimeout(() => el.removeAttribute('data-flash'), 1600);
  };
  requestAnimationFrame(tick);
}

function Result({ title, text, hint, mono }: { title: string; text?: string; hint?: string; mono?: boolean }) {
  return (
    <>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={cn('truncate', mono && 'font-mono text-body-sm')}>{title}</span>
        {text && <span className="truncate text-caption font-medium text-ink-2">{text}</span>}
      </span>
      {hint && <span className="ml-2 shrink-0 text-caption font-medium text-ink-3">{hint}</span>}
    </>
  );
}

/** The header's search button and the ⌘K palette it opens: pages, headings, props and tokens. */
export function DocsSearch({ className }: { className?: string } = {}) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const deep = search.trim().length >= MIN_DEEP;

  const go = (href: string) => {
    setOpen(false);
    const [path, anchor] = href.split('#');
    if (!anchor) return router.push(path);
    if (location.pathname !== path) router.push(path, { scroll: false });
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
    } else {
      const el = returnFocus.current;
      requestAnimationFrame(() => el?.isConnected && el.focus({ preventScroll: true }));
    }
    setOpen(next);
  };

  const entries = searchIndex as Entry[];
  const isDark = resolvedTheme === 'dark';

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(true)}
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
          <CommandEmpty>No results for “{search.trim()}”</CommandEmpty>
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
                      key={`${e.anchor}-${i}`}
                      value={e.title}
                      keywords={[pageLabel(e.page), e.text]}
                      leading={<Hash />}
                      onSelect={() => go(`/docs/${e.page}#${e.anchor}`)}
                    >
                      <Result title={e.title} hint={pageLabel(e.page)} />
                    </CommandItem>
                  ))}
              </CommandGroup>
              <CommandGroup heading="Props">
                {entries
                  .filter((e) => e.kind === 'prop')
                  .map((e, i) => (
                    <CommandItem
                      key={`${e.anchor}-${i}`}
                      value={e.title}
                      keywords={[pageLabel(e.page)]}
                      leading={<Braces />}
                      onSelect={() => go(`/docs/${e.page}#${e.anchor}`)}
                    >
                      <Result title={e.title} text={e.text} hint={pageLabel(e.page)} mono />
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
      </CommandDialog>
    </>
  );
}
