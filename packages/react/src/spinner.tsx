import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * A spinning ring for work in progress: loading a list, sending a form. It takes the
 * text color (currentColor), so it matches whatever it sits in. Button's `loading`
 * uses it; reach for Skeleton instead when you know the shape of what's coming.
 *
 *   <Spinner />                      // announced as "Loading"
 *   <Spinner label="Saving" />
 *   <Spinner label={null} />         // decorative: next to text that already says it
 */
export const spinnerVariants = cva(
  [
    'inline-block shrink-0 animate-spin rounded-full border-current border-r-transparent',
    // Under reduced motion it keeps turning (that's what says "working"), but slower.
    'motion-reduce:animate-[spin_1.6s_linear_infinite]',
  ],
  {
    variants: {
      /** 16, 20 (default) or 32 px. */
      size: { sm: 'size-4 border-2', md: 'size-5 border-2', lg: 'size-8 border-3' },
    },
    defaultVariants: { size: 'md' },
  },
);

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof spinnerVariants> {
  /**
   * What screen readers announce (role="status"); translate it here. Default "Loading".
   * null makes it decorative (aria-hidden), for when nearby text already says it.
   */
  label?: string | null;
}

export const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, size, label = 'Loading', ...props }, ref) => (
    <span
      ref={ref}
      data-slot="spinner"
      {...(label === null ? { 'aria-hidden': true } : { role: 'status', 'aria-label': label })}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  ),
);
Spinner.displayName = 'Spinner';
