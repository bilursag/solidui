import * as React from 'react';
import { cn } from './lib/cn.js';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A line across (default) or a line up and down, between items in a row. */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Only for looks (default): screen readers skip it. Set it to false when the
   * line splits the content into parts, and it's announced as a separator.
   */
  decorative?: boolean;
}

/**
 * A thin line in the theme's line color, between groups of content: sections of
 * a card, links in a footer, buttons in a toolbar. Give it text ("or") and the
 * text sits in the middle of the line.
 *
 *   <Separator />
 *   <div className="flex h-5 items-center gap-3">Docs <Separator orientation="vertical" /> Blog</div>
 *   <Separator>or</Separator>
 */
export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = 'horizontal', decorative = true, className, children, ...props }, ref) => {
    const vertical = orientation === 'vertical';
    // role="none" hides a decorative line; aria-orientation is only valid (and only needed) on a vertical separator.
    const a11y = decorative
      ? { role: 'none' as const }
      : { role: 'separator' as const, 'aria-orientation': vertical ? ('vertical' as const) : undefined };
    if (children != null && children !== false) {
      return (
        <div
          ref={ref}
          {...a11y}
          data-slot="separator"
          data-orientation={orientation}
          className={cn(
            'flex shrink-0 items-center gap-3 font-rounded text-caption font-semibold text-ink-2',
            vertical ? 'h-full min-h-4 flex-col' : 'w-full',
            className,
          )}
          {...props}
        >
          <span aria-hidden className={cn('flex-1 bg-line', vertical ? 'w-px' : 'h-px')} />
          {children}
          <span aria-hidden className={cn('flex-1 bg-line', vertical ? 'w-px' : 'h-px')} />
        </div>
      );
    }
    return (
      <div
        ref={ref}
        {...a11y}
        data-slot="separator"
        data-orientation={orientation}
        className={cn('shrink-0 bg-line', vertical ? 'h-full min-h-4 w-px self-stretch' : 'h-px w-full', className)}
        {...props}
      />
    );
  },
);
Separator.displayName = 'Separator';
