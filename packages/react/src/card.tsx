'use client';
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * Card: a surface with a large radius and a soft shadow (no border).
 * `muted` = gray fill without shadow (to group things inside another card);
 * `brand` = brand color with on-brand text (highlights).
 * `interactive` lifts on hover and gives when pressed (use it with asChild + a link).
 */
export const cardVariants = cva('flex flex-col rounded-card font-rounded text-ink', {
  variants: {
    variant: {
      default: 'bg-surface shadow-soft',
      muted: 'bg-fill',
      brand: 'bg-brand text-on-brand [&_[data-slot=card-description]]:text-on-brand/80',
    },
    padding: {
      none: '',
      sm: 'gap-3 p-4',
      md: 'gap-4 p-6',
      lg: 'gap-5 p-8',
    },
    interactive: {
      true: 'press-spring cursor-pointer hover:shadow-raised active:scale-[0.985] focus-visible:focus-ring',
    },
  },
  defaultVariants: { variant: 'default', padding: 'md' },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, interactive, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        ref={ref}
        data-slot="card"
        className={cn(cardVariants({ variant, padding, interactive }), className)}
        {...props}
      />
    );
  },
);
Card.displayName = 'Card';

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-header" className={cn('flex flex-col gap-1.5', className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 data-slot="card-title" className={cn('font-rounded text-heading font-semibold', className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p data-slot="card-description" className={cn('text-body-sm font-medium text-ink-2', className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-content" className={cn('flex flex-col gap-3', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-footer" className={cn('mt-auto flex items-center gap-3 pt-2', className)} {...props} />;
}
