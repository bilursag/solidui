import * as React from 'react';
import { cn } from './lib/cn.js';

export interface EmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** plain (default): on whatever is behind it, as in a card or a table. fill: on the gray fill with large corners, to mark out an area of a page. */
  variant?: 'plain' | 'fill';
}

/**
 * What a list, a table or a page shows while it has nothing in it: an icon, a
 * title that says what's missing, a line on what to do about it, and the action
 * that fixes it. Centered, with room around it.
 *
 *   <Empty>
 *     <EmptyMedia><Inbox /></EmptyMedia>
 *     <EmptyTitle>No messages yet</EmptyTitle>
 *     <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
 *     <EmptyActions><Button size="sm">Write a message</Button></EmptyActions>
 *   </Empty>
 *
 * Inside CommandList use CommandEmpty, and inside a Table, TableEmpty.
 */
export const Empty = React.forwardRef<HTMLDivElement, EmptyProps>(({ variant = 'plain', className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="empty"
    data-variant={variant}
    className={cn(
      'group/empty flex w-full min-w-0 flex-col items-center justify-center gap-2 px-6 py-10 text-center font-rounded text-ink',
      variant === 'fill' && 'rounded-card bg-fill',
      className,
    )}
    {...props}
  />
));
Empty.displayName = 'Empty';

export interface EmptyMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** icon (default): an icon in a soft circle. default: what you put in as it is (an illustration, an avatar). */
  variant?: 'icon' | 'default';
}

/** The icon or picture on top. */
export const EmptyMedia = React.forwardRef<HTMLDivElement, EmptyMediaProps>(({ variant = 'icon', className, ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden={variant === 'icon' || undefined}
    data-slot="empty-media"
    data-variant={variant}
    className={cn(
      'mb-2 flex shrink-0 items-center justify-center',
      variant === 'icon' &&
        'size-14 rounded-pill bg-fill text-ink-2 group-data-[variant=fill]/empty:bg-surface [&_svg:not([class*=size-])]:size-7',
      className,
    )}
    {...props}
  />
));
EmptyMedia.displayName = 'EmptyMedia';

/** What's missing ("No orders yet"), in semibold. An <h3>, like CardTitle. */
export const EmptyTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} data-slot="empty-title" className={cn('text-heading font-semibold text-ink', className)} {...props} />
  ),
);
EmptyTitle.displayName = 'EmptyTitle';

/** A line or two on why it's empty or what to do. Links in it are underlined. */
export const EmptyDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="empty-description"
      className={cn(
        'max-w-sm text-body-sm font-medium text-balance text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline',
        className,
      )}
      {...props}
    />
  ),
);
EmptyDescription.displayName = 'EmptyDescription';

/** The buttons that fix it, centered under the text (sm Buttons fit best). */
export function EmptyActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="empty-actions" className={cn('mt-4 flex flex-wrap justify-center gap-2', className)} {...props} />;
}
