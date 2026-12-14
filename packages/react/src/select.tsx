'use client';
import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';

/**
 * Pick one option from a list that opens over the page, built on Radix Select:
 * typeahead, arrow keys, Home/End, and a hidden native <select> so forms get the
 * value (pass `name`). The trigger looks like Input; the list grows in on the spring.
 *
 *   <Field label="Country">
 *     <Select value={country} onValueChange={setCountry}>
 *       <SelectTrigger><SelectValue placeholder="Choose a country" /></SelectTrigger>
 *       <SelectContent>
 *         <SelectItem value="cl">Chile</SelectItem>
 *         <SelectItem value="ar">Argentina</SelectItem>
 *       </SelectContent>
 *     </Select>
 *   </Field>
 *
 * For two to five options always in view, SegmentedControl or RadioGroup are quicker.
 */
export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;

export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>;

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

const Chevron = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export interface SelectTriggerProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> {
  /** 44, 52 (default) or 56 px tall, like Input; 36, 40 or 44 on a desktop. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** An icon before the value. */
  leading?: React.ReactNode;
}

/** The field that shows the chosen option (put a SelectValue inside) and opens the list. */
export const SelectTrigger = React.forwardRef<React.ComponentRef<typeof SelectPrimitive.Trigger>, SelectTriggerProps>(
  ({ className, size = 'md', invalid, leading, children, ...props }, ref) => {
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    return (
      <SelectPrimitive.Trigger
        ref={ref}
        data-slot="select-trigger"
        id={props.id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        className={cn(
          'group/select press-spring flex w-full cursor-pointer items-center gap-2.5 rounded-row bg-fill px-4 text-left',
          'font-rounded text-body font-medium text-ink outline-none',
          'hover:bg-fill-strong',
          // outline-solid as well: outline-none above leaves the style at none, and a width alone draws nothing.
          'focus-visible:bg-surface focus-visible:shadow-raised focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-focus focus-visible:outline-offset-0',
          'data-[state=open]:bg-surface data-[state=open]:shadow-raised',
          'aria-invalid:outline-2 aria-invalid:outline-solid aria-invalid:outline-danger aria-invalid:outline-offset-0',
          'disabled:pointer-events-none disabled:opacity-45',
          // The placeholder is lighter, like Input's.
          'data-placeholder:text-ink-3',
          heights[size],
          className,
        )}
        {...props}
      >
        {leading && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{leading}</span>}
        {children}
        <SelectPrimitive.Icon asChild>
          <Chevron className="ml-auto size-4.5 shrink-0 text-ink-2 transition-transform duration-(--sui-dur-fade) ease-spring group-data-[state=open]/select:rotate-180" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
    );
  },
);
SelectTrigger.displayName = 'SelectTrigger';

/** The chosen option's text, or the placeholder. */
export const SelectValue = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Value>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>
>(({ className, ...props }, ref) => (
  <span data-slot="select-value" className={cn('min-w-0 flex-1 truncate', className)}>
    <SelectPrimitive.Value ref={ref} {...props} />
  </span>
));
SelectValue.displayName = 'SelectValue';

const scrollButton = 'flex h-7 cursor-default items-center justify-center text-ink-2';

export interface SelectContentProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> {
  /**
   * popper (default): a list under the trigger, at least as wide as it.
   * item-aligned: the list opens over the trigger with the chosen option on top of it (as on macOS).
   */
  position?: 'popper' | 'item-aligned';
  /**
   * Where the list is mounted (document.body by default). Pass an element
   * inside a `.dark`/`.light` area or a themed wrapper so the list takes its colors.
   */
  container?: HTMLElement | null;
}

/** The list of options. */
export const SelectContent = React.forwardRef<React.ComponentRef<typeof SelectPrimitive.Content>, SelectContentProps>(
  ({ className, children, position = 'popper', sideOffset = 6, container, ...props }, ref) => (
    <SelectPrimitive.Portal container={container}>
      <SelectPrimitive.Content
        ref={ref}
        data-slot="select-content"
        position={position}
        sideOffset={position === 'popper' ? sideOffset : undefined}
        className={cn(
          'relative z-50 overflow-hidden rounded-row bg-surface font-rounded text-ink shadow-overlay',
          'origin-(--radix-select-content-transform-origin)',
          'data-[state=open]:animate-sui-popover-in data-[state=closed]:animate-sui-popover-out',
          position === 'popper' &&
            'max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) max-w-[calc(100vw-2rem)]',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className={scrollButton}>
          <Chevron className="size-4 rotate-180" />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport data-slot="select-viewport" className="p-1.5">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className={scrollButton}>
          <Chevron className="size-4" />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  ),
);
SelectContent.displayName = 'SelectContent';

export interface SelectItemProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> {
  /** An icon before the text. */
  leading?: React.ReactNode;
}

/** One option. Its text (the children) is what the trigger shows once chosen. */
export const SelectItem = React.forwardRef<React.ComponentRef<typeof SelectPrimitive.Item>, SelectItemProps>(
  ({ className, children, leading, ...props }, ref) => (
    <SelectPrimitive.Item
      ref={ref}
      data-slot="select-item"
      className={cn(
        // The content's 16 px radius minus its 6 px padding, so the corners stay concentric.
        'relative flex min-h-11 cursor-pointer select-none items-center gap-2.5 rounded-item py-2 pl-3 pr-9',
        'text-body font-medium text-ink outline-none',
        'data-highlighted:bg-fill data-[state=checked]:font-semibold',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        '[&_svg:not([class*=size-])]:size-5 [&_svg]:shrink-0',
        className,
      )}
      {...props}
    >
      {leading && <span className="flex text-ink-2">{leading}</span>}
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-3 flex text-brand-ink">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  ),
);
SelectItem.displayName = 'SelectItem';

/** A heading over a SelectGroup's options. */
export const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    data-slot="select-label"
    className={cn('px-3 pb-1 pt-2.5 text-caption font-semibold text-ink-2', className)}
    {...props}
  />
));
SelectLabel.displayName = 'SelectLabel';

/** A thin line between groups. */
export const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    data-slot="select-separator"
    className={cn('mx-3 my-1.5 h-px bg-line', className)}
    {...props}
  />
));
SelectSeparator.displayName = 'SelectSeparator';
