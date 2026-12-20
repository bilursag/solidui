import * as React from 'react';
import { cn } from './lib/cn.js';

const sizes = { sm: 'size-3.5', md: 'size-4', lg: 'size-5' } as const;

export interface RatingProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The score, from 0 to `max`. Fractions fill part of a star (4.5 fills half of the fifth). */
  value: number;
  /** Number of stars. Default 5. */
  max?: number;
  /** Shows the number after the stars. */
  showValue?: boolean;
  /** sm 14, md (default) 16 or lg 20 px stars. */
  size?: keyof typeof sizes;
  /** What screen readers hear. Default "{value} out of {max}"; translate it here. */
  label?: string;
}

const STAR = 'M8 1.3l1.98 4.1 4.52.62-3.29 3.13.8 4.47L8 11.48l-4.01 2.14.8-4.47L1.5 6.02l4.52-.62L8 1.3z';

/** A read-only score in stars, for reviews and testimonials. Announced as one image ("4.9 out of 5"). */
export const Rating = React.forwardRef<HTMLSpanElement, RatingProps>(
  ({ value, max = 5, showValue, size = 'md', label, className, ...props }, ref) => {
    const v = Math.min(Math.max(value, 0), max);
    return (
      <span
        ref={ref}
        role="img"
        aria-label={label ?? `${v} out of ${max}`}
        data-slot="rating"
        className={cn('inline-flex items-center gap-0.5', className)}
        {...props}
      >
        {Array.from({ length: max }, (_, i) => {
          const fill = Math.min(Math.max(v - i, 0), 1);
          return (
            <span key={i} aria-hidden className={cn('relative inline-flex shrink-0', sizes[size])}>
              <svg viewBox="0 0 16 16" className="size-full fill-fill-strong">
                <path d={STAR} />
              </svg>
              {fill > 0 && (
                <svg
                  viewBox="0 0 16 16"
                  className="absolute inset-0 size-full fill-warning"
                  style={fill < 1 ? { clipPath: `inset(0 ${100 - fill * 100}% 0 0)` } : undefined}
                >
                  <path d={STAR} />
                </svg>
              )}
            </span>
          );
        })}
        {showValue && <span aria-hidden className="ml-1.5 text-[0.8125rem] font-semibold tabular-nums text-ink">{v}</span>}
      </span>
    );
  },
);
Rating.displayName = 'Rating';
