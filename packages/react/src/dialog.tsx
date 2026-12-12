'use client';
import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from './lib/cn.js';
import { buttonVariants } from './button.js';

/**
 * A modal window over a scrim, built on Radix Dialog: focus moves in and stays
 * there, Escape and a click on the scrim close it, the page behind stops
 * scrolling and focus returns to the trigger on close.
 *
 *   <Dialog>
 *     <DialogTrigger asChild><Button>Delete</Button></DialogTrigger>
 *     <DialogContent>
 *       <DialogHeader>
 *         <DialogTitle>Delete this list?</DialogTitle>
 *         <DialogDescription>Its 12 items go with it.</DialogDescription>
 *       </DialogHeader>
 *       <DialogFooter>
 *         <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
 *         <Button variant="destructive">Delete</Button>
 *       </DialogFooter>
 *     </DialogContent>
 *   </Dialog>
 */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;

const widths = { sm: 'sm:max-w-sm', md: 'sm:max-w-md', lg: 'sm:max-w-xl' } as const;

// Classes are written out in full: Tailwind only generates classes it finds as literal text.
const sheet = [
  'inset-x-0 bottom-0 max-h-[calc(100dvh-2rem)] rounded-t-sheet px-6 pt-8',
  'pb-[max(1.5rem,env(safe-area-inset-bottom))]',
  'data-[state=open]:animate-sui-sheet-in data-[state=closed]:animate-sui-sheet-out',
].join(' ');
const sheetHandle =
  'before:absolute before:left-1/2 before:top-2.5 before:h-1.5 before:w-10 before:-translate-x-1/2 before:rounded-pill before:bg-fill-strong';
const center = [
  'inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] rounded-sheet p-6',
  'data-[state=open]:animate-sui-dialog-in data-[state=closed]:animate-sui-dialog-out',
].join(' ');
// The bottom sheet on small screens, centered from the sm breakpoint (640 px) up.
const responsive = [
  sheet,
  sheetHandle,
  'sm:inset-0 sm:m-auto sm:h-fit sm:w-[calc(100%-2rem)] sm:rounded-sheet sm:p-6 sm:before:hidden',
  'sm:data-[state=open]:animate-sui-dialog-in sm:data-[state=closed]:animate-sui-dialog-out',
].join(' ');
// A drawer from the left or right edge, full height. --sui-side (-1 left, 1 right)
// tells the slide animation which way to go.
const side = [
  'inset-y-0 h-dvh max-w-[calc(100%-3rem)]',
  'pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]',
  'data-[state=open]:animate-sui-drawer-in data-[state=closed]:animate-sui-drawer-out',
].join(' ');
const left = 'left-0 rounded-r-sheet pl-[max(1.5rem,env(safe-area-inset-left))] pr-6 [--sui-side:-1]';
const right = 'right-0 rounded-l-sheet pl-6 pr-[max(1.5rem,env(safe-area-inset-right))] [--sui-side:1]';
const sideWidths = { sm: 'w-80', md: 'w-96', lg: 'w-[28rem]' } as const;

type Placement = 'responsive' | 'center' | 'bottom' | 'left' | 'right';
// Lets DialogFooter lay its actions out for the drawer.
const PlacementContext = React.createContext<Placement>('responsive');

export interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /**
   * responsive (default): a bottom sheet on small screens, centered from 640 px up.
   * center: always centered. bottom: always a bottom sheet.
   * left / right: a full-height drawer from that edge (a menu or a side panel).
   */
  placement?: Placement;
  /**
   * Centered: most width, 384 (sm), 448 (md) or 576 px (lg). A drawer: its width,
   * 320 (sm), 384 (md) or 448 px (lg), leaving 48 px of scrim on narrow screens.
   * A bottom sheet takes the full width.
   */
  size?: keyof typeof widths;
  /** The round close button in the corner (on by default). */
  showClose?: boolean;
  /** Its accessible name; translate it here. */
  closeLabel?: string;
  /**
   * Where the dialog is mounted (document.body by default). Pass an element
   * inside a `.dark`/`.light` area or a themed wrapper so the dialog takes its colors.
   */
  container?: HTMLElement | null;
}

/** The window itself, with its scrim. Give it a DialogTitle (screen readers announce it). */
export const DialogContent = React.forwardRef<React.ComponentRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  (
    { className, children, placement = 'responsive', size = 'md', showClose = true, closeLabel = 'Close', container, ...props },
    ref,
  ) => {
    const isSide = placement === 'left' || placement === 'right';
    return (
      <PlacementContext.Provider value={placement}>
        <DialogPrimitive.Portal container={container}>
          <DialogPrimitive.Overlay
            data-slot="dialog-overlay"
            className="fixed inset-0 z-50 bg-scrim data-[state=open]:animate-sui-fade-in data-[state=closed]:animate-sui-fade-out"
          />
          <DialogPrimitive.Content
            ref={ref}
            data-slot="dialog-content"
            data-placement={placement}
            className={cn(
              'fixed z-50 flex flex-col gap-5 overflow-y-auto overscroll-contain bg-surface font-rounded text-ink shadow-overlay outline-none',
              placement === 'center'
                ? center
                : placement === 'bottom'
                  ? cn(sheet, sheetHandle)
                  : isSide
                    ? cn(side, placement === 'left' ? left : right, sideWidths[size])
                    : responsive,
              (placement === 'center' || placement === 'responsive') && widths[size],
              className,
            )}
            {...props}
          >
            {children}
            {showClose && (
              <DialogPrimitive.Close
                data-slot="dialog-close"
                aria-label={closeLabel}
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'icon-sm' }),
                  'absolute right-4 top-4 size-9 [&_svg:not([class*=size-])]:size-4',
                  isSide && 'top-[max(1rem,env(safe-area-inset-top))]',
                  placement === 'right' && 'right-[max(1rem,env(safe-area-inset-right))]',
                )}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </DialogPrimitive.Close>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </PlacementContext.Provider>
    );
  },
);
DialogContent.displayName = 'DialogContent';

/** Title and description, with room on the right for the close button. */
export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-header" className={cn('flex flex-col gap-1.5 pr-10', className)} {...props} />;
}

/**
 * The actions: stacked full-width on small screens (main action on top), in a row on the right from 640 px up.
 * In a drawer they stay stacked and sit at the bottom.
 */
export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const placement = React.useContext(PlacementContext);
  const isSide = placement === 'left' || placement === 'right';
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        'flex flex-col-reverse gap-2 [&>*]:w-full',
        isSide ? 'mt-auto' : 'sm:flex-row sm:justify-end sm:[&>*]:w-auto',
        className,
      )}
      {...props}
    />
  );
}

export const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    data-slot="dialog-title"
    className={cn('font-rounded text-heading font-semibold text-ink', className)}
    {...props}
  />
));
DialogTitle.displayName = 'DialogTitle';

export const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    data-slot="dialog-description"
    className={cn('text-body font-medium text-ink-2', className)}
    {...props}
  />
));
DialogDescription.displayName = 'DialogDescription';
