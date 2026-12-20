import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * Pill label. For states use `success`, `warning`, `danger` or `brand`
 * (tint + ink), never raw Tailwind colors (bg-green-100…), so light and dark both work.
 */
export const badgeVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap',
    'rounded-control border border-transparent px-2.5 py-0.5 font-rounded text-xs font-semibold leading-5',
    'transition-colors [&>svg]:pointer-events-none [&>svg]:size-3',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
  ],
  {
    variants: {
      variant: {
        default: 'bg-brand text-on-brand [a&]:hover:bg-brand-hover',
        secondary: 'bg-fill text-ink-2 [a&]:hover:bg-fill-strong',
        outline: 'border-line bg-transparent text-ink-2 [a&]:hover:bg-fill',
        brand: 'bg-brand-tint text-brand-ink',
        success: 'bg-success-tint text-success-ink',
        warning: 'bg-warning-tint text-warning-ink',
        danger: 'bg-danger-tint text-danger-ink',
        /** Alias of `danger`, for shadcn compatibility. */
        destructive: 'bg-danger-tint text-danger-ink',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export type BadgeProps = React.ComponentPropsWithoutRef<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean };

// Forwards its ref, so it can be a TooltipTrigger (asChild) on React 18 too.
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'span';
  return <Comp ref={ref} data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
});
Badge.displayName = 'Badge';
