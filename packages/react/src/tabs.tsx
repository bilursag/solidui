'use client';
import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from './lib/cn.js';
import {
  childValues, segmentClass, segmentRadius, thumbClass, trackClass, trackStyle, type SegmentedShape, type SegmentedSize,
} from './lib/segmented.js';

type TabsCtx = { value: string | undefined };
const TabsContext = React.createContext<TabsCtx | null>(null);

type ListCtx = { size: SegmentedSize; radius: string };
const ListContext = React.createContext<ListCtx | null>(null);

export interface TabsProps extends Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, 'orientation'> {}

/**
 * Panels of content under a row of tabs, built on Radix Tabs: one panel shows at
 * a time, the arrow keys move between tabs and Tab moves into the panel. The
 * list looks like SegmentedControl: the thumb slides on the spring.
 *
 *   <Tabs defaultValue="overview">
 *     <TabsList aria-label="Project">
 *       <TabsTrigger value="overview">Overview</TabsTrigger>
 *       <TabsTrigger value="activity">Activity</TabsTrigger>
 *     </TabsList>
 *     <TabsContent value="overview">…</TabsContent>
 *     <TabsContent value="activity">…</TabsContent>
 *   </Tabs>
 *
 * Use SegmentedControl instead when the choice changes a value (a filter, a
 * unit) rather than which panel is shown.
 */
export const Tabs = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ value: valueProp, defaultValue, onValueChange, className, ...props }, ref) => {
    // The value is kept here as well, so the list can place its thumb.
    const [inner, setInner] = React.useState(defaultValue);
    const value = valueProp ?? inner;
    return (
      <TabsContext.Provider value={{ value }}>
        <TabsPrimitive.Root
          ref={ref}
          data-slot="tabs"
          value={value}
          onValueChange={(v) => {
            if (valueProp === undefined) setInner(v);
            onValueChange?.(v);
          }}
          className={cn('flex flex-col gap-4', className)}
          {...props}
        />
      </TabsContext.Provider>
    );
  },
);
Tabs.displayName = 'Tabs';

export interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  /** Track of 36 (sm) or 44 px (md); 32 or 36 on a desktop. */
  size?: SegmentedSize;
  /** pill (default): fully round ends. rounded: rounded corners, like Button's shape="rounded". */
  shape?: SegmentedShape;
  /** Takes the full available width. */
  block?: boolean;
}

/** The row of tabs. Triggers must be direct children (an array from .map() is fine). Name it with aria-label. */
export const TabsList = React.forwardRef<React.ComponentRef<typeof TabsPrimitive.List>, TabsListProps>(
  ({ size = 'md', shape = 'pill', block, className, style, children, ...props }, ref) => {
    const ctx = React.useContext(TabsContext);
    if (!ctx) throw new Error('TabsList must be inside Tabs.');
    const values = childValues(children);
    const index = ctx.value === undefined ? -1 : values.indexOf(ctx.value);
    const radius = segmentRadius(shape, size);
    return (
      <ListContext.Provider value={{ size, radius }}>
        <TabsPrimitive.List
          ref={ref}
          data-slot="tabs-list"
          className={cn(trackClass(shape, size, block), 'self-start', block && 'self-stretch', className)}
          style={trackStyle(values.length, index, style)}
          {...props}
        >
          <span aria-hidden data-slot="tabs-thumb" className={thumbClass(radius, index < 0)} />
          {children}
        </TabsPrimitive.List>
      </ListContext.Provider>
    );
  },
);
TabsList.displayName = 'TabsList';

/** One tab: text, an icon, or both. An icon-only tab needs an aria-label. */
export const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const list = React.useContext(ListContext);
  if (!list) throw new Error('TabsTrigger must be inside a TabsList.');
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      data-slot="tabs-trigger"
      className={cn(
        segmentClass(list.size, list.radius),
        'data-[state=active]:text-ink enabled:active:scale-[var(--sui-press-pill)]',
        'outline-none focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:text-ink-2',
        className,
      )}
      {...props}
    />
  );
});
TabsTrigger.displayName = 'TabsTrigger';

/** The panel of one tab. It fades in when its tab is chosen. */
export const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    data-slot="tabs-content"
    className={cn(
      'rounded-row font-rounded text-ink outline-none focus-visible:focus-ring data-[state=active]:animate-sui-fade-in',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = 'TabsContent';
