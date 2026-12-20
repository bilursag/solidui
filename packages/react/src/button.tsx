'use client';
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';
import { Spinner } from './spinner.js';

/**
 * Pill button. When pressed it gives on a spring and barely bounces back
 * (icon-only ones give more); colors change with a short fade. The edge of the
 * light buttons is the soft shadow, not a border.
 * `shape="rounded"` swaps the pill for rounded corners (a square with size="icon").
 */
export const buttonVariants = cva(
  [
    'press-spring relative inline-flex shrink-0 select-none items-center justify-center gap-2',
    // The weight is a variable (600) so a scope can lighten it: Marketing sets 500.
    'whitespace-nowrap font-rounded font-(--sui-weight-control) leading-none',
    'focus-visible:focus-ring disabled:pointer-events-none disabled:not-aria-busy:opacity-45',
    'active:not-disabled:scale-[var(--sui-press-pill)] aria-busy:cursor-progress',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-brand text-on-brand hover:bg-brand-hover active:bg-brand-press',
        secondary: 'bg-fill text-ink hover:bg-fill-strong active:bg-fill-press',
        surface: 'bg-surface text-ink shadow-soft hover:shadow-raised active:bg-surface-press',
        tinted: 'bg-brand-tint text-brand-ink hover:bg-brand-tint-hover active:bg-brand-tint-press',
        ghost: 'bg-transparent text-ink hover:bg-fill-strong active:bg-fill-press',
        destructive: 'bg-danger text-on-danger hover:bg-danger-hover',
        link: 'bg-transparent text-brand-ink underline-offset-4 hover:underline',
      },
      size: {
        xs: 'h-control-xs px-3.5 text-label [&_svg:not([class*=size-])]:size-3.5',
        sm: 'h-control-sm px-5 text-body-sm [&_svg:not([class*=size-])]:size-4',
        md: 'h-control-md px-6 text-btn [&_svg:not([class*=size-])]:size-4.5',
        lg: 'h-control-lg px-7 text-btn [&_svg:not([class*=size-])]:size-5',
        icon: 'size-control-md p-0 active:not-disabled:scale-[var(--sui-press-icon)] [&_svg:not([class*=size-])]:size-5',
        'icon-sm': 'size-control-sm p-0 active:not-disabled:scale-[var(--sui-press-icon)] [&_svg:not([class*=size-])]:size-4.5',
      },
      /**
       * pill: fully round ends (the control radius, which the Marketing scope squares to 8 px).
       * rounded: corners whose radius grows with the size (10 or 16 px).
       */
      shape: { pill: 'rounded-control', rounded: '' },
      block: { true: 'w-full' },
    },
    // Comes after `size` in the final string, so tailwind-merge keeps these
    // classes: a link has no pill height or padding and does not give when pressed.
    compoundVariants: [
      { variant: 'link', class: 'h-auto px-0 active:not-disabled:scale-100' },
      { shape: 'rounded', size: ['xs', 'sm', 'icon-sm'], class: 'rounded-item' },
      { shape: 'rounded', size: ['md', 'lg', 'icon'], class: 'rounded-row' },
    ],
    defaultVariants: { variant: 'primary', size: 'md', shape: 'pill' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renders the child (a router <Link>, for instance) with the button's styles. */
  asChild?: boolean;
  /**
   * Shows a spinner, disables the button and sets aria-busy. The width does not
   * change: the label fades out while the spinner grows in.
   */
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, shape, block, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        data-slot="button"
        className={cn(buttonVariants({ variant, size, shape, block }), className)}
        disabled={asChild ? undefined : disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <ButtonSpinner />}
            <span
              className={cn(
                'inline-flex items-center gap-2 transition-opacity duration-(--sui-dur-fast) ease-fade',
                loading && 'opacity-0',
              )}
            >
              {children}
            </span>
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

/** Grows in while the label fades out, so the swap reads as one motion. aria-busy says it's loading. */
function ButtonSpinner() {
  return (
    <span aria-hidden className="absolute inset-0 flex animate-sui-pop-in items-center justify-center">
      <Spinner label={null} />
    </span>
  );
}
