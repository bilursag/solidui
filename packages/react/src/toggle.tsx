'use client';
import * as React from 'react';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './lib/cn.js';

/**
 * The look of Toggle and ToggleGroupItem. ghost: quiet while off, the brand tint
 * while on. secondary: the gray fill while off, the brand color while on.
 * Square with an icon alone (the min width is the height), wider with text.
 */
export const toggleVariants = cva(
  [
    'press-spring inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2',
    'whitespace-nowrap font-rounded font-semibold leading-none outline-none',
    'transition-colors duration-(--sui-dur-fast) ease-fade',
    'focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-45',
    'active:not-disabled:scale-[var(--sui-press-icon)]',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        ghost: [
          'bg-transparent text-ink-2 hover:bg-fill hover:text-ink active:bg-fill-press',
          'data-[state=on]:bg-brand-tint data-[state=on]:text-brand-ink data-[state=on]:hover:bg-brand-tint-hover data-[state=on]:hover:text-brand-ink data-[state=on]:active:bg-brand-tint-press',
        ],
        // On the fill, a tint would barely differ from it: on is the brand itself, like a primary Button.
        secondary: [
          'bg-fill text-ink hover:bg-fill-strong active:bg-fill-press',
          'data-[state=on]:bg-brand data-[state=on]:text-on-brand data-[state=on]:hover:bg-brand-hover data-[state=on]:hover:text-on-brand data-[state=on]:active:bg-brand-press',
        ],
      },
      size: {
        sm: 'h-control-xs min-w-control-xs px-2.5 text-label [&_svg:not([class*=size-])]:size-4',
        md: 'h-control-sm min-w-control-sm px-3 text-body-sm [&_svg:not([class*=size-])]:size-4.5',
        lg: 'h-control-md min-w-control-md px-4 text-btn [&_svg:not([class*=size-])]:size-5',
      },
      /** pill: fully round ends. rounded: corners whose radius grows with the size, like Button. */
      shape: { pill: 'rounded-pill', rounded: '' },
    },
    compoundVariants: [
      { shape: 'rounded', size: ['sm', 'md'], class: 'rounded-item' },
      { shape: 'rounded', size: 'lg', class: 'rounded-row' },
    ],
    defaultVariants: { variant: 'ghost', size: 'md', shape: 'pill' },
  },
);

type ToggleLook = VariantProps<typeof toggleVariants>;

export interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>,
    ToggleLook {}

/**
 * A button that stays pressed until it's pressed again: bold in an editor, a
 * favorite, "show grid". Screen readers hear it as pressed or not (aria-pressed).
 * For a setting that applies at once in a form or a list, use Switch.
 *
 *   <Toggle aria-label="Bold" pressed={bold} onPressedChange={setBold}><Bold /></Toggle>
 *   <Toggle variant="secondary"><Heart /> Favorite</Toggle>
 */
export const Toggle = React.forwardRef<React.ComponentRef<typeof TogglePrimitive.Root>, ToggleProps>(
  ({ className, variant, size, shape, ...props }, ref) => (
    <TogglePrimitive.Root
      ref={ref}
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, shape }), className)}
      {...props}
    />
  ),
);
Toggle.displayName = 'Toggle';

const GroupContext = React.createContext<ToggleLook>({});

type GroupRootProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>;

export type ToggleGroupProps = GroupRootProps & ToggleLook;

/**
 * A row of Toggles that work as one: type="single" keeps at most one on (text
 * alignment), type="multiple" any number (bold, italic, underline). Tab enters the
 * group once and the arrow keys move between its items. Every item takes the
 * group's variant, size and shape.
 *
 *   <ToggleGroup type="multiple" value={marks} onValueChange={setMarks} aria-label="Text style">
 *     <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
 *     <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
 *   </ToggleGroup>
 *
 * Unlike SegmentedControl, a single group can be left with nothing on.
 */
export const ToggleGroup = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Root>, ToggleGroupProps>(
  ({ className, variant, size, shape, children, ...props }, ref) => {
    const look = React.useMemo(() => ({ variant, size, shape }), [variant, size, shape]);
    return (
      <ToggleGroupPrimitive.Root
        ref={ref}
        data-slot="toggle-group"
        className={cn(
          'inline-flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
          className,
        )}
        {...props}
      >
        <GroupContext.Provider value={look}>{children}</GroupContext.Provider>
      </ToggleGroupPrimitive.Root>
    );
  },
);
ToggleGroup.displayName = 'ToggleGroup';

export interface ToggleGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>,
    ToggleLook {}

/** One toggle in the group. With an icon alone, give it an aria-label. */
export const ToggleGroupItem = React.forwardRef<React.ComponentRef<typeof ToggleGroupPrimitive.Item>, ToggleGroupItemProps>(
  ({ className, variant, size, shape, ...props }, ref) => {
    const group = React.useContext(GroupContext);
    return (
      <ToggleGroupPrimitive.Item
        ref={ref}
        data-slot="toggle-group-item"
        className={cn(
          toggleVariants({
            variant: variant ?? group.variant,
            size: size ?? group.size,
            shape: shape ?? group.shape,
          }),
          className,
        )}
        {...props}
      />
    );
  },
);
ToggleGroupItem.displayName = 'ToggleGroupItem';
