import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from './lib/cn.js';

/**
 * Where the current page sits in the site: Home › Orders › #1042. A <nav> named
 * "Breadcrumb" around an ordered list, so screen readers announce how many levels
 * there are; the last item is the current page (aria-current="page").
 *
 *   <Breadcrumb>
 *     <BreadcrumbList>
 *       <BreadcrumbItem>
 *         <BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink>
 *       </BreadcrumbItem>
 *       <BreadcrumbSeparator />
 *       <BreadcrumbItem>
 *         <BreadcrumbPage>Orders</BreadcrumbPage>
 *       </BreadcrumbItem>
 *     </BreadcrumbList>
 *   </Breadcrumb>
 */
export const Breadcrumb = React.forwardRef<HTMLElement, React.ComponentPropsWithoutRef<'nav'>>(
  ({ 'aria-label': ariaLabel = 'Breadcrumb', ...props }, ref) => (
    <nav ref={ref} aria-label={ariaLabel} data-slot="breadcrumb" {...props} />
  ),
);
Breadcrumb.displayName = 'Breadcrumb';

/** The ordered list of items and separators. It wraps onto more lines when it has to. */
export const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      data-slot="breadcrumb-list"
      className={cn(
        // The links' padding hangs into the margin, so the first label lines up with the text above.
        '-mx-1.5 flex flex-wrap items-center gap-0.5 font-rounded text-body-sm font-medium text-ink-2',
        className,
      )}
      {...props}
    />
  ),
);
BreadcrumbList.displayName = 'BreadcrumbList';

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} data-slot="breadcrumb-item" className={cn('inline-flex min-w-0 items-center', className)} {...props} />
  ),
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

// A block, not a flex box, so a long label ends in an ellipsis (text-overflow only works on a block's own text).
// An icon sits inline before the label, nudged onto the text's middle.
const crumb =
  'inline-block min-w-0 max-w-64 truncate rounded-pill px-1.5 py-1 align-middle [&_svg]:mr-1.5 [&_svg]:inline [&_svg]:size-4 [&_svg]:align-[-0.2em]';

export interface BreadcrumbLinkProps extends React.ComponentPropsWithoutRef<'a'> {
  /** Render your router's Link as the element (with its href) and pass on these styles. */
  asChild?: boolean;
}

/** A level above the current page. Long labels are cut short with an ellipsis. */
export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        data-slot="breadcrumb-link"
        className={cn(
          crumb,
          'cursor-pointer outline-none transition-colors duration-(--sui-dur-fast)',
          'hover:bg-fill hover:text-ink active:bg-fill-press focus-visible:focus-ring',
          className,
        )}
        {...props}
      />
    );
  },
);
BreadcrumbLink.displayName = 'BreadcrumbLink';

/** The current page: the last item, in ink and semibold, not a link. */
export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      aria-current="page"
      data-slot="breadcrumb-page"
      className={cn(crumb, 'font-semibold text-ink', className)}
      {...props}
    />
  ),
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

/** Between two items: a chevron by default, or your own (children). Hidden from screen readers. */
export function BreadcrumbSeparator({ className, children, ...props }: React.ComponentPropsWithoutRef<'li'>) {
  return (
    <li
      role="presentation"
      aria-hidden
      data-slot="breadcrumb-separator"
      className={cn('flex items-center text-ink-3 [&_svg]:size-3.5', className)}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      )}
    </li>
  );
}

export interface BreadcrumbEllipsisProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Its name for screen readers; translate it here. Default "More pages". */
  label?: string;
}

/**
 * Stands in for the levels left out of a long trail. It's a button: put it in a
 * DropdownMenuTrigger (asChild) to list the hidden levels.
 */
export const BreadcrumbEllipsis = React.forwardRef<HTMLButtonElement, BreadcrumbEllipsisProps>(
  ({ label = 'More pages', className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      data-slot="breadcrumb-ellipsis"
      className={cn(
        'press-spring flex size-7 cursor-pointer items-center justify-center rounded-pill text-ink-2 outline-none',
        'hover:bg-fill hover:text-ink active:scale-[var(--sui-press-icon)] data-[state=open]:bg-fill data-[state=open]:text-ink',
        'focus-visible:focus-ring',
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
        <circle cx="5" cy="12" r="1.75" />
        <circle cx="12" cy="12" r="1.75" />
        <circle cx="19" cy="12" r="1.75" />
      </svg>
    </button>
  ),
);
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis';
