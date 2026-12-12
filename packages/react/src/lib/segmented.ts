/**
 * Shared look of SegmentedControl and TabsList: a gray track whose segments
 * share the width equally, and a surface thumb that slides on the spring to the
 * chosen one. The track sets --seg-n (segment count) and --seg-i (chosen index).
 * Classes are written out in full: Tailwind only generates classes it finds as literal text.
 */
import * as React from 'react';
import { cn } from './cn.js';

export type SegmentedSize = 'sm' | 'md';
export type SegmentedShape = 'pill' | 'rounded';

// Track height and padding; the thumb and segments fill the rest.
const sizes = {
  sm: 'h-control-xs p-1 text-label',
  md: 'h-control-sm p-1 text-body-sm',
} as const;

// With shape="rounded" the segments' radius is the track's minus its 4 px padding, so the corners stay concentric.
const shapes = {
  pill: { track: 'rounded-pill', segment: 'rounded-pill' },
  rounded: {
    track: { sm: 'rounded-item', md: 'rounded-row' },
    segment: { sm: 'rounded-[calc(var(--radius-item)-4px)]', md: 'rounded-[calc(var(--radius-row)-4px)]' },
  },
} as const;

/** The segments' (and thumb's) radius, so the focus ring follows the shape. */
export function segmentRadius(shape: SegmentedShape, size: SegmentedSize) {
  return shape === 'pill' ? shapes.pill.segment : shapes.rounded.segment[size];
}

export function trackClass(shape: SegmentedShape, size: SegmentedSize, block?: boolean) {
  return cn(
    'relative isolate grid auto-cols-fr grid-flow-col bg-fill font-rounded font-semibold',
    block ? 'w-full' : 'inline-grid',
    'data-disabled:opacity-45',
    sizes[size],
    shape === 'pill' ? shapes.pill.track : shapes.rounded.track[size],
  );
}

/** The track's custom properties for the thumb's width and position. */
export function trackStyle(count: number, index: number, style?: React.CSSProperties) {
  return { ...style, '--seg-n': Math.max(count, 1), '--seg-i': Math.max(index, 0) } as React.CSSProperties;
}

export function thumbClass(radius: string, hidden: boolean) {
  return cn(
    'pointer-events-none absolute inset-y-1 left-1 -z-10 w-[calc((100%-8px)/var(--seg-n))] bg-surface shadow-raised',
    'translate-x-[calc(var(--seg-i)*100%)] transition-[translate,opacity] duration-(--sui-dur-spring) ease-spring',
    radius,
    hidden && 'opacity-0',
  );
}

/** A segment's base look (text color, press, icon sizes); add the focus and disabled selectors of the element. */
export function segmentClass(size: SegmentedSize, radius: string) {
  return cn(
    'press-spring relative flex min-w-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap px-3.5',
    'text-ink-2 hover:text-ink',
    size === 'sm' ? '[&_svg:not([class*=size-])]:size-4' : '[&_svg:not([class*=size-])]:size-4.5',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    radius,
  );
}

/** The `value` props of the direct children (an array from .map() included), in order. */
export function childValues(children: React.ReactNode) {
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ value?: unknown }>(child) && typeof child.props.value === 'string' ? [child.props.value] : [],
  );
}
