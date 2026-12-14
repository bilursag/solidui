'use client';
import * as React from 'react';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';

export type PaginationRangeItem = number | 'ellipsis-start' | 'ellipsis-end';

export interface PaginationRangeOptions {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  count: number;
  /** Pages shown on each side of the current one. Default 1. */
  siblingCount?: number;
  /** Pages always shown at the start and at the end. Default 1. */
  boundaryCount?: number;
}

/**
 * The pages to show, with an ellipsis where a run is left out:
 * paginationRange({ page: 6, count: 20 }) → [1, 'ellipsis-start', 5, 6, 7, 'ellipsis-end', 20].
 * Past the first few pages the list keeps the same length, so the control does not
 * change width as you page through.
 */
export function paginationRange({ page, count, siblingCount = 1, boundaryCount = 1 }: PaginationRangeOptions): PaginationRangeItem[] {
  const range = (from: number, to: number) => Array.from({ length: Math.max(to - from + 1, 0) }, (_, i) => from + i);
  if (count < 1) return [];
  const start = range(1, Math.min(boundaryCount, count));
  const end = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);
  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    end.length > 0 ? end[0]! - 2 : count - 1,
  );
  // An ellipsis that would hide a single page shows that page instead.
  const before: PaginationRangeItem[] =
    siblingsStart > boundaryCount + 2 ? ['ellipsis-start'] : boundaryCount + 1 < count - boundaryCount ? [boundaryCount + 1] : [];
  const after: PaginationRangeItem[] =
    siblingsEnd < count - boundaryCount - 1 ? ['ellipsis-end'] : count - boundaryCount > boundaryCount ? [count - boundaryCount] : [];
  return [...start, ...before, ...range(siblingsStart, siblingsEnd), ...after, ...end];
}

export type PaginationSize = 'sm' | 'md';

export interface PaginationLabels {
  /** The nav's name. Default "Pagination". */
  nav: string;
  /** Default "Previous page". */
  previous: string;
  /** Default "Next page". */
  next: string;
  /** A page's name. Default (p) => `Page ${p}`. */
  page: (page: number) => string;
  /** The compact control's text. Default (page, count) => `${page} of ${count}`. */
  status: (page: number, count: number) => string;
}

const defaultLabels: PaginationLabels = {
  nav: 'Pagination',
  previous: 'Previous page',
  next: 'Next page',
  page: (p) => `Page ${p}`,
  status: (page, count) => `${page} of ${count}`,
};

const SizeContext = React.createContext<PaginationSize>('md');

const sizeClass: Record<PaginationSize, string> = {
  sm: 'h-control-xs min-w-control-xs px-2 text-body-sm [&_svg]:size-4',
  md: 'h-control-sm min-w-control-sm px-2.5 text-body [&_svg]:size-4.5',
};

/** The look of a page, an arrow or the ellipsis. Exported for your own items. */
export function paginationItemClass({ size = 'md', active = false }: { size?: PaginationSize; active?: boolean } = {}) {
  return cn(
    'inline-flex shrink-0 select-none items-center justify-center gap-1.5 rounded-pill font-rounded font-semibold tabular-nums',
    'outline-none focus-visible:focus-ring [&_svg]:pointer-events-none [&_svg]:shrink-0',
    sizeClass[size],
    active
      ? 'cursor-default bg-ink text-canvas'
      : [
          'press-spring cursor-pointer text-ink-2 transition-colors duration-(--sui-dur-fast)',
          'hover:bg-fill hover:text-ink active:bg-fill-press active:scale-[var(--sui-press-icon)]',
          'aria-disabled:pointer-events-none aria-disabled:opacity-45 disabled:pointer-events-none disabled:opacity-45',
        ],
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

function Dots() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="5" cy="12" r="1.75" />
      <circle cx="12" cy="12" r="1.75" />
      <circle cx="19" cy="12" r="1.75" />
    </svg>
  );
}

export interface PaginationProps extends Omit<React.ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  /** The current page, from 1 (controlled). Pair it with `onPageChange`. */
  page?: number;
  /** The starting page when uncontrolled. Default 1. */
  defaultPage?: number;
  /**
   * How many pages there are. With it, Pagination draws the whole control (arrows,
   * pages, ellipses); without it, it's only the <nav> around your own parts.
   */
  count?: number;
  onPageChange?: (page: number) => void;
  /** Makes the pages links (plain <a href>) instead of buttons. onPageChange still fires on click. */
  getHref?: (page: number) => string;
  /** Pages on each side of the current one. Default 1. */
  siblingCount?: number;
  /** Pages always shown at each end. Default 1. */
  boundaryCount?: number;
  /** Only the arrows and "3 of 20": for narrow spaces. */
  compact?: boolean;
  /** Items of 36 (sm) or 44 px (md); 32 or 36 on a desktop. */
  size?: PaginationSize;
  disabled?: boolean;
  /** The texts screen readers hear (and compact shows). Translate them here. */
  labels?: Partial<PaginationLabels>;
}

/**
 * Moves through pages of results: ‹ 1 … 5 6 7 … 20 ›. The current page sits on
 * a dark pill and is marked aria-current="page". The arrows stay in place and are
 * disabled at the ends; past the first pages the control keeps its width.
 *
 *   <Pagination page={page} count={20} onPageChange={setPage} />
 *
 * Without `count` it's the <nav> for your own parts (with your router's Link):
 * PaginationContent, PaginationItem, PaginationLink, PaginationPrevious,
 * PaginationNext and PaginationEllipsis, with paginationRange() to pick the pages.
 */
export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      page: pageProp,
      defaultPage = 1,
      count,
      onPageChange,
      getHref,
      siblingCount,
      boundaryCount,
      compact,
      size = 'md',
      disabled,
      labels: labelsProp,
      'aria-label': ariaLabel,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const labels = { ...defaultLabels, ...labelsProp };
    const [inner, setInner] = React.useState(defaultPage);
    const total = count === undefined ? undefined : Math.max(0, Math.floor(count));
    const page = total === undefined ? (pageProp ?? inner) : Math.min(Math.max(pageProp ?? inner, 1), Math.max(total, 1));

    const go = (p: number) => {
      if (disabled || total === undefined || p < 1 || p > total || p === page) return;
      if (pageProp === undefined) setInner(p);
      onPageChange?.(p);
    };

    // One page or a link: the arrows and numbers share this.
    const item = (p: number, content: React.ReactNode, extra: { label: string; current?: boolean; off?: boolean }) => {
      const cls = paginationItemClass({ size, active: extra.current });
      const common = {
        'aria-label': extra.label,
        'aria-current': extra.current ? ('page' as const) : undefined,
        className: cls,
      };
      if (getHref) {
        return extra.off ? (
          <a role="link" aria-disabled="true" {...common}>
            {content}
          </a>
        ) : (
          <a href={getHref(p)} onClick={() => go(p)} {...common}>
            {content}
          </a>
        );
      }
      // aria-disabled, not disabled: the arrow you just pressed keeps focus when it reaches an end.
      return (
        <button
          type="button"
          aria-disabled={extra.off || undefined}
          onClick={extra.off || extra.current ? undefined : () => go(p)}
          {...common}
        >
          {content}
        </button>
      );
    };

    let body = children;
    if (total !== undefined) {
      const atStart = disabled || page <= 1;
      const atEnd = disabled || page >= total;
      body = (
        <PaginationContent>
          <PaginationItem>{item(page - 1, <Chevron direction="left" />, { label: labels.previous, off: atStart })}</PaginationItem>
          {compact ? (
            <PaginationItem>
              <span
                aria-live="polite"
                data-slot="pagination-status"
                className={cn(
                  'px-2 font-rounded font-medium tabular-nums text-ink-2',
                  size === 'sm' ? 'text-body-sm' : 'text-body',
                  disabled && 'opacity-45',
                )}
              >
                {labels.status(page, total)}
              </span>
            </PaginationItem>
          ) : (
            paginationRange({ page, count: total, siblingCount, boundaryCount }).map((p) =>
              typeof p === 'number' ? (
                <PaginationItem key={p}>
                  {item(p, p, { label: labels.page(p), current: p === page, off: disabled && p !== page })}
                </PaginationItem>
              ) : (
                <PaginationItem key={p}>
                  <PaginationEllipsis />
                </PaginationItem>
              ),
            )
          )}
          <PaginationItem>{item(page + 1, <Chevron direction="right" />, { label: labels.next, off: atEnd })}</PaginationItem>
        </PaginationContent>
      );
    }

    return (
      <SizeContext.Provider value={size}>
        <nav
          ref={ref}
          aria-label={ariaLabel ?? labels.nav}
          data-slot="pagination"
          data-disabled={disabled || undefined}
          className={className}
          {...props}
        >
          {body}
        </nav>
      </SizeContext.Provider>
    );
  },
);
Pagination.displayName = 'Pagination';

/** The list of items. */
export const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<'ul'>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} data-slot="pagination-content" className={cn('flex flex-wrap items-center gap-1', className)} {...props} />
  ),
);
PaginationContent.displayName = 'PaginationContent';

export const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => <li ref={ref} data-slot="pagination-item" className={cn('flex', className)} {...props} />,
);
PaginationItem.displayName = 'PaginationItem';

export interface PaginationLinkProps extends React.ComponentPropsWithoutRef<'a'> {
  /** The current page: a dark pill, aria-current="page". */
  isActive?: boolean;
  /** Render your router's Link (with its href), or a <button>, with these styles. */
  asChild?: boolean;
}

/** One page. Set aria-disabled to turn it off. */
export const PaginationLink = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  ({ isActive, asChild, className, ...props }, ref) => {
    const size = React.useContext(SizeContext);
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        aria-current={isActive ? 'page' : undefined}
        data-slot="pagination-link"
        className={cn(paginationItemClass({ size, active: isActive }), className)}
        {...props}
      />
    );
  },
);
PaginationLink.displayName = 'PaginationLink';

export interface PaginationArrowProps extends Omit<PaginationLinkProps, 'isActive'> {
  /** Its name for screen readers; translate it here. */
  label?: string;
}

function arrow(direction: 'left' | 'right', defaultLabel: string, displayName: string) {
  const Arrow = React.forwardRef<HTMLAnchorElement, PaginationArrowProps>(
    ({ label = defaultLabel, asChild, children, className, ...props }, ref) => {
      const size = React.useContext(SizeContext);
      const Comp = asChild ? Slot : 'a';
      return (
        <Comp
          ref={ref}
          aria-label={label}
          data-slot={direction === 'left' ? 'pagination-previous' : 'pagination-next'}
          className={cn(paginationItemClass({ size }), className)}
          {...props}
        >
          {direction === 'left' && <Chevron direction="left" />}
          {asChild ? <Slottable>{children}</Slottable> : children}
          {direction === 'right' && <Chevron direction="right" />}
        </Comp>
      );
    },
  );
  Arrow.displayName = displayName;
  return Arrow;
}

/** The arrow to the page before. Set aria-disabled on the first page. Text in children shows next to the arrow. */
export const PaginationPrevious = arrow('left', 'Previous page', 'PaginationPrevious');
/** The arrow to the page after. Set aria-disabled on the last page. */
export const PaginationNext = arrow('right', 'Next page', 'PaginationNext');

/** Stands in for the pages left out. Hidden from screen readers. */
export function PaginationEllipsis({ className, ...props }: React.ComponentPropsWithoutRef<'span'>) {
  const size = React.useContext(SizeContext);
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        'inline-flex shrink-0 items-center justify-center text-ink-3',
        // As wide as a page, so the control keeps its width whichever end the ellipsis moves to.
        size === 'sm' ? 'size-control-xs [&_svg]:size-4' : 'size-control-sm [&_svg]:size-4.5',
        className,
      )}
      {...props}
    >
      <Dots />
    </span>
  );
}
