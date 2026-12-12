'use client';
import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from './lib/cn.js';

/**
 * A small panel that opens from a button and stays until you close it: a filter, a
 * date, a quick form, details. Built on Radix Popover, so focus moves into it,
 * Escape and a click outside close it, and focus returns to the button. Unlike a
 * Tooltip it can hold buttons and fields; unlike a DropdownMenu it's not a list of
 * actions. On React Native it opens as a bottom sheet.
 *
 *   <Popover>
 *     <PopoverTrigger asChild><Button variant="secondary">Filters</Button></PopoverTrigger>
 *     <PopoverContent>
 *       <PopoverHeader>
 *         <PopoverTitle>Filters</PopoverTitle>
 *         <PopoverDescription>Narrow the list down.</PopoverDescription>
 *       </PopoverHeader>
 *       …
 *     </PopoverContent>
 *   </Popover>
 */
export const Popover = PopoverPrimitive.Root;
/** The button that opens and closes it. With asChild, your own Button. */
export const PopoverTrigger = PopoverPrimitive.Trigger;
/** Positions the popover against another element than the trigger. */
export const PopoverAnchor = PopoverPrimitive.Anchor;
/** Closes it. With asChild, your own Button ("Done", "Cancel"). */
export const PopoverClose = PopoverPrimitive.Close;

/** The content's title id, so PopoverTitle names the panel. */
const TitleContext = React.createContext<{ id: string; setTitled: (titled: boolean) => void } | null>(null);

export interface PopoverContentProps extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
  /**
   * Where it's mounted (document.body by default). Pass an element inside a
   * `.dark`/`.light` area or a themed wrapper so it takes its colors.
   */
  container?: HTMLElement | null;
}

/**
 * The panel: a surface with the overlay shadow, 288 px wide (change it with className),
 * under the trigger by default (`side`, `align` and `sideOffset` move it). It flips and
 * shifts to stay on screen, and scrolls when it's taller than the room there is.
 */
export const PopoverContent = React.forwardRef<React.ComponentRef<typeof PopoverPrimitive.Content>, PopoverContentProps>(
  ({ className, sideOffset = 8, collisionPadding = 8, container, children, ...props }, ref) => {
    const id = React.useId();
    const [titled, setTitled] = React.useState(false);
    const title = React.useMemo(() => ({ id, setTitled }), [id]);
    return (
      <PopoverPrimitive.Portal container={container}>
        <PopoverPrimitive.Content
          ref={ref}
          data-slot="popover-content"
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          aria-labelledby={props['aria-label'] ? undefined : titled ? id : undefined}
          className={cn(
            'z-50 flex w-72 max-w-[calc(100vw-1rem)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-row bg-surface p-4 font-rounded text-ink shadow-overlay outline-none',
            'max-h-(--radix-popover-content-available-height) origin-(--radix-popover-content-transform-origin)',
            'data-[state=open]:animate-sui-popover-in data-[state=closed]:animate-sui-popover-out',
            className,
          )}
          {...props}
        >
          <TitleContext.Provider value={title}>{children}</TitleContext.Provider>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    );
  },
);
PopoverContent.displayName = 'PopoverContent';

/** The title and the description, stacked. */
export function PopoverHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="popover-header" className={cn('flex flex-col gap-1 px-1', className)} {...props} />;
}

/** The panel's title. It also names the panel (its dialog role) for screen readers. */
export const PopoverTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, id, ...props }, ref) => {
    const title = React.useContext(TitleContext);
    const setTitled = title?.setTitled;
    React.useEffect(() => {
      if (!setTitled || id) return;
      setTitled(true);
      return () => setTitled(false);
    }, [setTitled, id]);
    return (
      <h2
        ref={ref}
        id={id ?? title?.id}
        data-slot="popover-title"
        className={cn('text-body font-semibold text-ink', className)}
        {...props}
      />
    );
  },
);
PopoverTitle.displayName = 'PopoverTitle';

export const PopoverDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} data-slot="popover-description" className={cn('text-label font-medium text-ink-2', className)} {...props} />
  ),
);
PopoverDescription.displayName = 'PopoverDescription';
