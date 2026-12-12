'use client';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * A message that stays in the page: a notice above a form, a warning in a card,
 * an error after a failed save. Tinted with the variant's color, with its mark
 * (a filled circle) in front. For a message that comes and goes, use toast().
 */
export const alertVariants = cva('relative flex w-full gap-3 rounded-row p-4 font-rounded text-ink', {
  variants: {
    variant: {
      default: 'bg-fill [--alert-mark:var(--sui-ink-2)] [--alert-glyph:var(--sui-fill)]',
      brand: 'bg-brand-tint [--alert-mark:var(--sui-brand-ink)] [--alert-glyph:var(--sui-brand-tint)]',
      success: 'bg-success-tint [--alert-mark:var(--sui-success-ink)] [--alert-glyph:var(--sui-success-tint)]',
      warning: 'bg-warning-tint [--alert-mark:var(--sui-warning-ink)] [--alert-glyph:var(--sui-warning-tint)]',
      danger: 'bg-danger-tint [--alert-mark:var(--sui-danger-ink)] [--alert-glyph:var(--sui-danger-tint)]',
      /** Alias of `danger`, for shadcn compatibility. */
      destructive: 'bg-danger-tint [--alert-mark:var(--sui-danger-ink)] [--alert-glyph:var(--sui-danger-tint)]',
    },
  },
  defaultVariants: { variant: 'default' },
});

type Variant = NonNullable<VariantProps<typeof alertVariants>['variant']>;

// The glyph inside the mark: a tick for success, "!" for warning and danger, "i" otherwise.
const glyphs: Record<Variant, string> = {
  default: 'M12 11v5.5M12 7.5v.01',
  brand: 'M12 11v5.5M12 7.5v.01',
  success: 'M7.75 12.25l2.75 2.75 5.75-6',
  warning: 'M12 7v5.5M12 16.25v.01',
  danger: 'M12 7v5.5M12 16.25v.01',
  destructive: 'M12 7v5.5M12 16.25v.01',
};

function Mark({ variant }: { variant: Variant }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-full">
      <circle cx="12" cy="12" r="11" fill="var(--alert-mark)" />
      <path d={glyphs[variant]} fill="none" stroke="var(--alert-glyph)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
  /** Your own icon instead of the variant's mark (it takes the text color), or null for none. */
  icon?: React.ReactNode | null;
  /** Shows a close button in the corner that calls this. */
  onDismiss?: () => void;
  /** The close button's name for screen readers; translate it here. Default "Dismiss". */
  dismissLabel?: string;
}

/**
 * A message that stays in the page, with a title, a description and actions.
 * Danger alerts have role="alert" (read at once when they appear); the rest have
 * role="status" (read when the reader is free).
 *
 *   <Alert variant="warning">
 *     <AlertTitle>Your card expires soon</AlertTitle>
 *     <AlertDescription>Update it before 31 December to keep your plan.</AlertDescription>
 *     <AlertActions><Button size="xs" variant="surface">Update card</Button></AlertActions>
 *   </Alert>
 */
export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant, icon, onDismiss, dismissLabel = 'Dismiss', className, children, ...props }, ref) => {
    const v: Variant = variant ?? 'default';
    return (
      <div
        ref={ref}
        role={v === 'danger' || v === 'destructive' ? 'alert' : 'status'}
        data-slot="alert"
        data-variant={v}
        className={cn(alertVariants({ variant }), onDismiss && 'pr-12', className)}
        {...props}
      >
        {icon !== null && (
          // Centered on the first line of the title (its line height), whatever the type scale.
          <span data-slot="alert-icon" className="flex h-[1lh] shrink-0 items-center text-body text-ink-2 [&_svg]:size-5">
            <span className="flex size-5">{icon ?? <Mark variant={v} />}</span>
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
        {onDismiss && (
          <button
            type="button"
            aria-label={dismissLabel}
            data-slot="alert-dismiss"
            onClick={onDismiss}
            className={cn(
              'press-spring absolute right-2.5 top-2.5 flex size-8 cursor-pointer items-center justify-center rounded-pill text-ink-2',
              'outline-none hover:bg-ink/6 hover:text-ink active:scale-[var(--sui-press-icon)] focus-visible:focus-ring',
            )}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden className="size-4">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
    );
  },
);
Alert.displayName = 'Alert';

/** The alert's title, in semibold. (A div, not a heading: alerts don't belong in the page's outline.) */
export const AlertTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-slot="alert-title" className={cn('text-body font-semibold text-ink', className)} {...props} />
  ),
);
AlertTitle.displayName = 'AlertTitle';

export const AlertDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="alert-description"
      className={cn('text-body-sm font-medium text-ink-2 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline', className)}
      {...props}
    />
  ),
);
AlertDescription.displayName = 'AlertDescription';

/** A row of buttons under the description (xs or sm Buttons fit best). */
export function AlertActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-actions" className={cn('mt-2 flex flex-wrap gap-2', className)} {...props} />;
}
