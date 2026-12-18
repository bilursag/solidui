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
 * The logos of customers or partners in a row, monochrome and quiet so they
 * don't compete with the page; each one takes its color back on hover. A list, with the title as its name.
 *
 *   <LogoCloud title="Trusted by venues across the country">
 *     <LogoCloudItem><img src="/logos/aurora.svg" alt="Aurora" /></LogoCloudItem>
 *   </LogoCloud>
 */
export const LogoCloud = React.forwardRef<HTMLDivElement, LogoCloudProps>(
  ({ title, columns = 6, className, children, ...props }, ref) => {
    const id = React.useId();
    return (
      <div ref={ref} data-slot="logo-cloud" className={cn('sui-marketing flex flex-col items-center gap-8 font-marketing', className)} {...props}>
        {title && (
          <p id={id} className="text-balance text-center text-mk-small text-ink-2">
            {title}
          </p>
        )}
        <ul aria-labelledby={title ? id : undefined} className={cn('grid w-full items-center gap-x-10 gap-y-8', columnClasses[columns])}>
          {children}
        </ul>
      </div>
    );
  },
);
LogoCloud.displayName = 'LogoCloud';

/**
 * One logo, centered and at most 28 px tall: an <img> or <svg> (give it alt
 * text or an aria-label), or a wordmark in text. Gray until hovered.
 */
export const LogoCloudItem = React.forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="logo-cloud-item"
    className={cn(
      'flex h-8 items-center justify-center gap-2 whitespace-nowrap text-[1.0625rem] font-semibold tracking-[-0.03em] text-ink-2',
      'opacity-75 grayscale transition duration-(--sui-dur-fade) ease-mk hover:text-ink hover:opacity-100 hover:grayscale-0',
      '[&_img]:max-h-7 [&_img]:w-auto [&_svg]:max-h-7 [&_svg:not([class*=size-])]:size-[1.125rem]',
      className,
    )}
    {...props}
  />
));
LogoCloudItem.displayName = 'LogoCloudItem';
