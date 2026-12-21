'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@bilursag/solidui-react';
import { cx } from '@/lib/cx';
import { ATTRIBUTE } from '@/lib/platform';

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Below this many headings a page is short enough to read without an index. */
export const TOC_MIN_ITEMS = 3;

/**
 * The page's headings marked for the index (h2 and h3 with data-toc, see
 * docs/article.tsx), read from the document: the index is the page's real
 * outline. Headings of the platform not shown (display: none) are left out,
 * and the list is read again when the platform changes.
 */
export function useTocItems(): TocItem[] {
  const pathname = usePathname();
  const [items, setItems] = React.useState<TocItem[]>([]);
  React.useEffect(() => {
    const read = () => {
      const headings = [...document.querySelectorAll<HTMLElement>('main [data-toc]')];
      setItems(
        headings
          .filter((h) => h.id && h.getClientRects().length > 0)
          .map((h) => ({ id: h.id, text: h.dataset.toc || h.textContent || '', level: h.tagName === 'H3' ? 3 : 2 })),
      );
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: [ATTRIBUTE] });
    return () => observer.disconnect();
  }, [pathname]);
  return items;
}

/** The scroller's top padding: what is stuck to the top of the page (globals.css, scroll-padding-top). */
function stuckHeight() {
  return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
}

/**
 * The heading being read: the last one whose top has passed under the sticky
 * bars, or the last heading once the page can't scroll further.
 */
export function useActiveId(items: TocItem[]): string | null {
  const [active, setActive] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (items.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = stuckHeight() + 8;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: string | null = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      if (atEnd) current = items[items.length - 1].id;
      setActive(current ?? items[0].id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);
  return active;
}

/**
 * Goes to a heading: scrolls it under the sticky bars (scroll-padding-top),
 * puts its #id in the address without a new history entry (the link stays
 * shareable, Back still leaves the page), and moves focus to it so keyboard
 * and screen reader users continue reading from there.
 */
export function goToHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  window.history.replaceState(window.history.state, '', `#${id}`);
  el.focus({ preventScroll: true });
}

function TocLinks({ items, active, onNavigate }: { items: TocItem[]; active: string | null; onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col border-l border-mk-line">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? 'location' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate?.();
              goToHeading(item.id);
            }}
            className={cx(
              '-ml-px block border-l py-1 pr-2 text-doc-nav transition-colors focus-visible:focus-ring focus-visible:rounded-mk-sm',
              item.level === 3 ? 'pl-6' : 'pl-3',
              active === item.id
                ? 'border-ink font-medium text-ink'
                : 'border-transparent text-ink-2 hover:border-mk-line-strong hover:text-ink',
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** "On this page", beside the content from 1280 px. Not shown on short pages. */
export function TableOfContents({ className }: { className?: string }) {
  const items = useTocItems();
  const active = useActiveId(items);
  if (items.length < TOC_MIN_ITEMS) return null;
  return (
    <nav aria-labelledby="toc-title" className={cx('font-marketing', className)}>
      <p id="toc-title" className="mb-3 text-doc-nav font-semibold text-ink">On this page</p>
      <TocLinks items={items} active={active} />
    </nav>
  );
}

/** The same index as a compact menu, for the docs bar below 1280 px. */
export function TocMenu({ className }: { className?: string }) {
  const items = useTocItems();
  const active = useActiveId(items);
  const [open, setOpen] = React.useState(false);
  const navigating = React.useRef(false);
  if (items.length < TOC_MIN_ITEMS) return null;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cx(
          'inline-flex h-8 shrink-0 items-center gap-1 rounded-mk-sm px-2.5 font-marketing text-doc-small font-medium text-ink-2',
          'transition-colors hover:bg-fill hover:text-ink focus-visible:focus-ring aria-expanded:bg-fill aria-expanded:text-ink',
          className,
        )}
      >
        On this page
        <ChevronDown aria-hidden className="size-3.5" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        // Focus goes to the heading picked, not back to this button.
        onCloseAutoFocus={(e) => {
          if (navigating.current) {
            e.preventDefault();
            navigating.current = false;
          }
        }}
        className="sui-marketing max-h-[min(24rem,calc(100dvh-10rem))] w-64 overflow-y-auto p-3"
      >
        <p className="mb-2 px-1 font-marketing text-doc-caption font-semibold text-ink-2">On this page</p>
        <div className="font-marketing">
          <TocLinks
            items={items}
            active={active}
            onNavigate={() => {
              navigating.current = true;
              setOpen(false);
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
