import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * A gray placeholder in the shape of content that's still loading, so the layout
 * doesn't jump when it arrives. Size it with classes. It pulses softly (and holds
 * still under reduced motion) and is hidden from screen readers: mark the region
 * that's loading with aria-busy instead.
 *
 *   <div aria-busy={loading} className="flex items-center gap-3">
 *     <Skeleton shape="circle" className="size-10" />
 *     <SkeletonText lines={2} className="flex-1" />
 *   </div>
 */
export const skeletonVariants = cva(
  'block shrink-0 animate-sui-pulse bg-fill-strong motion-reduce:animate-none',
  {
    variants: {
      /** rounded: 10 px corners (default), for cards and images. pill: text lines, buttons. circle: avatars. */
      shape: { rounded: 'rounded-item', pill: 'rounded-pill', circle: 'rounded-full' },
    },
    defaultVariants: { shape: 'rounded' },
  },
);

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof skeletonVariants> {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(({ className, shape, ...props }, ref) => (
  <div ref={ref} data-slot="skeleton" aria-hidden className={cn(skeletonVariants({ shape }), className)} {...props} />
));
Skeleton.displayName = 'Skeleton';

export interface SkeletonTextProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How many lines. Default 3; the last one is shorter, like the end of a paragraph. */
  lines?: number;
}

/**
 * A paragraph's worth of lines. Each one is as tall as a line of the text around it
 * (1lh), with a bar in the middle, so it takes the space the text will.
 */
export const SkeletonText = React.forwardRef<HTMLDivElement, SkeletonTextProps>(
  ({ className, lines = 3, ...props }, ref) => (
    <div ref={ref} data-slot="skeleton-text" aria-hidden className={cn('flex flex-col text-body', className)} {...props}>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="flex h-[1lh] items-center">
          <Skeleton shape="pill" className={cn('h-[0.6em] w-full', lines > 1 && i === lines - 1 && 'w-3/5')} />
        </div>
      ))}
    </div>
  ),
);
SkeletonText.displayName = 'SkeletonText';
