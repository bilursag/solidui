'use client';
import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from './lib/cn.js';

/**
 * A short label that appears over an element while it's hovered or focused,
 * built on Radix Tooltip: it waits a moment before opening, follows the keyboard
 * focus, closes with Escape and is announced as the element's description.
 * Use it to name icon-only buttons; don't put anything essential only in a
 * tooltip, since touch screens never show it.
 *
 *   <Tooltip>
 *     <TooltipTrigger asChild>
 *       <Button variant="ghost" size="icon-sm" aria-label="Copy link"><Copy /></Button>
 *     </TooltipTrigger>
 *     <TooltipContent>Copy link</TooltipContent>
 *   </Tooltip>
 */

/** Set by TooltipProvider so a Tooltip inside doesn't start a provider of its own. */
const ProviderContext = React.createContext(false);

export type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;

/**
 * Optional. Wrap a toolbar or the whole app in it so its tooltips share the delay:
 * once one is open, moving to the next one opens it at once.
 */
export function TooltipProvider({ delayDuration = 300, skipDelayDuration = 300, ...props }: TooltipProviderProps) {
  return (
    <ProviderContext.Provider value={true}>
      <TooltipPrimitive.Provider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration} {...props} />
    </ProviderContext.Provider>
  );
}

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root>;

/** One tooltip: its trigger and its content. Works on its own, without a TooltipProvider. */
export function Tooltip({ delayDuration, ...props }: TooltipProps) {
  const inProvider = React.useContext(ProviderContext);
  const root = <TooltipPrimitive.Root delayDuration={delayDuration} {...props} />;
  return inProvider ? root : <TooltipProvider delayDuration={delayDuration}>{root}</TooltipProvider>;
}

/** The element the tooltip belongs to. With asChild, your own button. */
export const TooltipTrigger = TooltipPrimitive.Trigger;

export interface TooltipContentProps extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  /**
   * Where the tooltip is mounted (document.body by default). Pass an element
   * inside a `.dark`/`.light` area or a themed wrapper so it takes its colors.
   */
  container?: HTMLElement | null;
}

/** The label: a small inverted bubble above the trigger (`side`, `align` and `sideOffset` move it). */
export const TooltipContent = React.forwardRef<React.ComponentRef<typeof TooltipPrimitive.Content>, TooltipContentProps>(
  ({ className, sideOffset = 6, collisionPadding = 8, container, ...props }, ref) => (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Content
        ref={ref}
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          'z-50 max-w-64 rounded-item bg-ink px-2.5 py-1.5 font-rounded text-caption font-semibold text-canvas shadow-raised',
          'origin-(--radix-tooltip-content-transform-origin)',
          'data-[state=delayed-open]:animate-sui-popover-in data-[state=instant-open]:animate-sui-popover-in data-[state=closed]:animate-sui-popover-out',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  ),
);
TooltipContent.displayName = 'TooltipContent';
