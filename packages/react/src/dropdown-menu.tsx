'use client';
import * as React from 'react';
import * as MenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from './lib/cn.js';

/**
 * A list of actions that opens from a button, built on Radix DropdownMenu: arrow
 * keys, typeahead, Escape, and focus back on the trigger when it closes. It grows
 * in on the spring, like Select's list.
 *
 *   <DropdownMenu>
 *     <DropdownMenuTrigger asChild><Button variant="secondary" size="icon"><MoreHorizontal /></Button></DropdownMenuTrigger>
 *     <DropdownMenuContent align="end">
 *       <DropdownMenuItem leading={<Pencil />} onSelect={rename}>Rename</DropdownMenuItem>
 *       <DropdownMenuSeparator />
 *       <DropdownMenuItem variant="danger" leading={<Trash2 />} onSelect={remove}>Delete</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenu>
 *
 * To choose a value for a form, use Select.
 */
export const DropdownMenu = MenuPrimitive.Root;
export const DropdownMenuTrigger = MenuPrimitive.Trigger;
export const DropdownMenuGroup = MenuPrimitive.Group;

export type DropdownMenuProps = React.ComponentProps<typeof MenuPrimitive.Root>;

export interface DropdownMenuContentProps extends React.ComponentPropsWithoutRef<typeof MenuPrimitive.Content> {
  /**
   * Where the menu is mounted (document.body by default). Pass an element
   * inside a `.dark`/`.light` area or a themed wrapper so the menu takes its colors.
   */
  container?: HTMLElement | null;
}

/** The menu itself: under the trigger by default (`side`, `align` and `sideOffset` move it). */
export const DropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Content>,
  DropdownMenuContentProps
>(({ className, sideOffset = 6, collisionPadding = 8, container, ...props }, ref) => (
  <MenuPrimitive.Portal container={container}>
    <MenuPrimitive.Content
      ref={ref}
      data-slot="dropdown-menu-content"
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(
        'z-50 min-w-52 max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-row bg-surface p-1.5 font-rounded text-ink shadow-overlay outline-none',
        'max-h-(--radix-dropdown-menu-content-available-height) origin-(--radix-dropdown-menu-content-transform-origin)',
        'data-[state=open]:animate-sui-popover-in data-[state=closed]:animate-sui-popover-out',
        className,
      )}
      {...props}
    />
  </MenuPrimitive.Portal>
));
DropdownMenuContent.displayName = 'DropdownMenuContent';

// The content's 16 px radius minus its 6 px padding, so the corners stay concentric.
const itemBase = [
  'relative flex min-h-11 cursor-pointer select-none items-center gap-2.5 rounded-item px-3 py-2',
  'text-body font-medium text-ink outline-none',
  'data-highlighted:bg-fill',
  'data-disabled:pointer-events-none data-disabled:opacity-45',
  '[&_svg:not([class*=size-])]:size-5 [&_svg]:shrink-0',
].join(' ');

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

function Shortcut({ children }: { children: React.ReactNode }) {
  return (
    <span data-slot="dropdown-menu-shortcut" className="ml-auto pl-4 text-caption font-medium tracking-wide text-ink-3">
      {children}
    </span>
  );
}

export interface DropdownMenuItemProps extends React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item> {
  /** An icon before the text. */
  leading?: React.ReactNode;
  /** A keyboard shortcut on the right, as a hint (it doesn't bind the keys). Not shown on React Native. */
  shortcut?: string;
  /** danger: red text and tint, for deleting or leaving. `destructive` is an alias. */
  variant?: 'default' | 'danger' | 'destructive';
}

/** One action. `onSelect` runs it; the menu then closes (call event.preventDefault() to keep it open). */
export const DropdownMenuItem = React.forwardRef<React.ComponentRef<typeof MenuPrimitive.Item>, DropdownMenuItemProps>(
  ({ className, leading, shortcut, variant = 'default', children, ...props }, ref) => {
    const danger = variant === 'danger' || variant === 'destructive';
    return (
      <MenuPrimitive.Item
        ref={ref}
        data-slot="dropdown-menu-item"
        data-variant={danger ? 'danger' : undefined}
        className={cn(itemBase, danger && 'text-danger-ink data-highlighted:bg-danger-tint', className)}
        {...props}
      >
        {leading && <span className={cn('flex', danger ? 'text-danger-ink' : 'text-ink-2')}>{leading}</span>}
        {children}
        {shortcut && <Shortcut>{shortcut}</Shortcut>}
      </MenuPrimitive.Item>
    );
  },
);
DropdownMenuItem.displayName = 'DropdownMenuItem';

export interface DropdownMenuCheckboxItemProps extends React.ComponentPropsWithoutRef<typeof MenuPrimitive.CheckboxItem> {
  /** An icon before the text. */
  leading?: React.ReactNode;
}

/** An on/off option, ticked on the right when on (like a chosen option in Select). */
export const DropdownMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.CheckboxItem>,
  DropdownMenuCheckboxItemProps
>(({ className, leading, children, ...props }, ref) => (
  <MenuPrimitive.CheckboxItem
    ref={ref}
    data-slot="dropdown-menu-checkbox-item"
    className={cn(itemBase, 'pr-9', className)}
    {...props}
  >
    {leading && <span className="flex text-ink-2">{leading}</span>}
    {children}
    <MenuPrimitive.ItemIndicator className="absolute right-3 flex text-brand-ink">
      <Tick />
    </MenuPrimitive.ItemIndicator>
  </MenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

/** One choice out of its DropdownMenuRadioItems (`value` / `onValueChange`). */
export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

export interface DropdownMenuRadioItemProps extends React.ComponentPropsWithoutRef<typeof MenuPrimitive.RadioItem> {
  /** An icon before the text. */
  leading?: React.ReactNode;
}

/** One choice in a DropdownMenuRadioGroup, ticked on the right when chosen. */
export const DropdownMenuRadioItem = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.RadioItem>,
  DropdownMenuRadioItemProps
>(({ className, leading, children, ...props }, ref) => (
  <MenuPrimitive.RadioItem
    ref={ref}
    data-slot="dropdown-menu-radio-item"
    className={cn(itemBase, 'pr-9 data-[state=checked]:font-semibold', className)}
    {...props}
  >
    {leading && <span className="flex text-ink-2">{leading}</span>}
    {children}
    <MenuPrimitive.ItemIndicator className="absolute right-3 flex text-brand-ink">
      <Tick />
    </MenuPrimitive.ItemIndicator>
  </MenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';

/** A heading over a group of items (or who is signed in, at the top). */
export const DropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Label
    ref={ref}
    data-slot="dropdown-menu-label"
    className={cn('px-3 pb-1 pt-2.5 text-caption font-semibold text-ink-2', className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = 'DropdownMenuLabel';

/** A thin line between groups. */
export const DropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof MenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Separator
    ref={ref}
    data-slot="dropdown-menu-separator"
    className={cn('mx-3 my-1.5 h-px bg-line', className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';
