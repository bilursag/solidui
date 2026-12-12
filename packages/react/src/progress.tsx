'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

export const progressVariants = cva('relative w-full overflow-hidden rounded-pill bg-fill-strong', {
  variants: {
    /** 4, 8 (default) or 12 px tall. */
    size: { sm: 'h-1', md: 'h-2', lg: 'h-3' },
  },
  defaultVariants: { size: 'md' },
});

const tones = {
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
} as const;

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof progressVariants> {
  /** How far along, from 0 to `max`. Leave it out (or null) while the amount isn't known: a segment sweeps across. */
  value?: number | null;
  /** Default 100. */
  max?: number;
  /** The bar's color. Default brand. */
  tone?: keyof typeof tones;
  /** A label above the bar ("Uploading photos"). It also names the bar for screen readers; without it, pass aria-label. */
  label?: React.ReactNode;
  /** Shows the value at the end of the label row (a percentage unless `formatValue` says otherwise). */
  showValue?: boolean;
  /**
   * The value as text, shown with showValue and read by screen readers
   * (aria-valuetext): "3 of 12 files", "2.4 MB of 8 MB". Default a rounded percentage.
   */
  formatValue?: (value: number, max: number) => string;
}

const percent = (value: number, max: number) => `${Math.round((value / max) * 100)}%`;

/**
 * How far a task has got: an upload, a setup, the steps of a form. The bar fills on
 * the spring as the value changes. Without a value it's indeterminate: a segment
 * sweeps across (more slowly under reduced motion). Use Spinner for small, short waits.
 *
 *   <Progress value={uploaded} max={total} label="Uploading photos" showValue
 *     formatValue={(v, max) => `${v} of ${max}`} />
 *   <Progress aria-label="Loading" />          // indeterminate
 */
export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    { value: valueProp, max: maxProp = 100, tone = 'brand', size, label, showValue, formatValue = percent, className, ...props },
    ref,
  ) => {
    const labelId = React.useId();
    const max = maxProp > 0 ? maxProp : 100;
    const value = valueProp == null || Number.isNaN(valueProp) ? null : Math.min(Math.max(valueProp, 0), max);
    const text = value === null ? undefined : formatValue(value, max);
    const shownText = showValue ? text : undefined;
    // With a label or a shown value there's a row above the bar, and both go in a wrapper.
    const wrapped = !!label || shownText !== undefined;
    const { 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...rest } = props;

    const bar = (
      <div
        ref={wrapped ? undefined : ref}
        role="progressbar"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy ?? (label && !ariaLabel ? labelId : undefined)}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value ?? undefined}
        aria-valuetext={text}
        data-slot="progress"
        data-state={value === null ? 'indeterminate' : value >= max ? 'complete' : 'loading'}
        className={cn(progressVariants({ size }), !wrapped && className)}
        {...(wrapped ? {} : rest)}
      >
        <div
          data-slot="progress-indicator"
          className={cn(
            'h-full rounded-pill',
            tones[tone],
            value === null
              ? // Indeterminate: a segment sweeps across, slower under reduced motion (it still says "working").
                'absolute inset-y-0 left-0 w-2/5 animate-sui-progress-sweep motion-reduce:[animation-duration:3s]'
              : 'w-full transition-[translate] duration-(--sui-dur-spring) ease-(--sui-ease-spring)',
          )}
          style={value === null ? undefined : { translate: `${(value / max) * 100 - 100}% 0` }}
        />
      </div>
    );
    if (!wrapped) return bar;
    return (
      <div ref={ref} data-slot="progress-field" className={cn('flex w-full flex-col gap-2 font-rounded', className)} {...rest}>
        <div className="flex items-baseline justify-between gap-3 text-label font-semibold">
          {label && <span id={labelId} className="text-ink">{label}</span>}
          {/* Hidden from screen readers: the bar's aria-valuetext says it. */}
          {shownText !== undefined && <span aria-hidden className="ml-auto tabular-nums text-ink-2">{shownText}</span>}
        </div>
        {bar}
      </div>
    );
  },
);
Progress.displayName = 'Progress';
