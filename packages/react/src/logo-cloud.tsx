import * as React from 'react';
import { cn } from './lib/cn.js';

const columnClasses = {
  4: 'grid-cols-2 sm:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
} as const;

export interface LogoCloudProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** A short line over the logos ("Trusted by…"). */
  title?: React.ReactNode;
  /** Logos per row on wide screens: 4, 5 or 6 (default). */
  columns?: keyof typeof columnClasses;
}

/**
 * The logos of customers or partners in a row, muted so they don't compete with
 * the page; each one takes its color back on hover. A list, with the title as its name.
 *
 *   <LogoCloud title="Trusted by venues across the country">
 *     <LogoCloudItem><img src="/logos/aurora.svg" alt="Aurora" /></LogoCloudItem>
 *   </LogoCloud>
 */
export const LogoCloud = React.forwardRef<HTMLDivElement, LogoCloudProps>(
  ({ title, columns = 6, className, children, ...props }, ref) => {
    const id = React.useId();
    return (
      <div ref={ref} data-slot="logo-cloud" className={cn('flex flex-col items-center gap-8 font-rounded', className)} {...props}>
        {title && (
          <p id={id} className="text-center text-label font-semibold text-ink-3">
            {title}
          </p>
        )}
        <ul aria-labelledby={title ? id : undefined} className={cn('grid w-full items-center gap-x-8 gap-y-6', columnClasses[columns])}>
          {children}
        </ul>
      </div>
    );
  },
);
LogoCloud.displayName = 'LogoCloud';

/**
 * One logo, centered and at most 32 px tall: an <img> or <svg> (give it alt
 * text or an aria-label), or a wordmark in text. Gray until hovered.
 */
export const LogoCloudItem = React.forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="logo-cloud-item"
    className={cn(
      'flex h-8 items-center justify-center gap-2 font-heading text-lg font-bold tracking-tight text-ink-3',
      'opacity-80 grayscale transition duration-(--sui-dur-fade) hover:text-ink hover:opacity-100 hover:grayscale-0',
      '[&_img]:max-h-8 [&_img]:w-auto [&_svg]:max-h-8 [&_svg:not([class*=size-])]:size-5',
      className,
    )}
    {...props}
  />
));
LogoCloudItem.displayName = 'LogoCloudItem';
