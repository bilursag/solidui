'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField } from './input.js';

type SegmentedCtx = {
  name: string;
  value: string | undefined;
  select: (value: string) => void;
  size: 'sm' | 'md';
  /** The segments' radius (the thumb's too), so the focus ring follows the shape. */
  radius: string;
  disabled?: boolean;
};
const SegmentedContext = React.createContext<SegmentedCtx | null>(null);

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

export interface SegmentedControlProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'dir'> {
  /** Controlled value (the chosen item's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The form field name. Generated when left out. */
  name?: string;
  /** Track of 36 (sm) or 44 px (md). */
  size?: 'sm' | 'md';
  /** pill (default): fully round ends. rounded: rounded corners, like Button's shape="rounded". */
  shape?: 'pill' | 'rounded';
  /** Takes the full available width. */
  block?: boolean;
  disabled?: boolean;
}

/**
 * A few options side by side, one chosen: a white thumb slides on the spring to
 * the chosen segment. Segments share the width equally. Under the hood the
 * segments are radio inputs sharing a name, so Tab enters once, the arrow keys
 * move the choice and forms get the value. Name it with aria-label or a <Field>.
 * Items must be direct children (an array from .map() is fine).
 */
export const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      name,
      size = 'md',
      shape = 'pill',
      block,
      disabled,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const field = useField();
    const autoName = React.useId();
    const [inner, setInner] = React.useState(defaultValue);
    const value = valueProp ?? inner;

    // The thumb's position comes from the chosen item's index, so it renders on the server too.
    const values = React.Children.toArray(children).flatMap((child) =>
      React.isValidElement<{ value?: unknown }>(child) && typeof child.props.value === 'string' ? [child.props.value] : [],
    );
    const count = Math.max(values.length, 1);
    const index = value === undefined ? -1 : values.indexOf(value);

    const radius = shape === 'pill' ? shapes.pill.segment : shapes.rounded.segment[size];
    const ctx: SegmentedCtx = {
      name: name ?? `segmented-${autoName}`,
      value,
      select: (v) => {
        if (valueProp === undefined) setInner(v);
        onValueChange?.(v);
      },
      size,
      radius,
      disabled,
    };

    return (
      <SegmentedContext.Provider value={ctx}>
        <div
          ref={ref}
          role="radiogroup"
          data-slot="segmented-control"
          data-disabled={disabled || undefined}
          aria-labelledby={props['aria-label'] ? undefined : field?.labelId}
          aria-describedby={field?.describedBy}
          className={cn(
            'relative isolate grid auto-cols-fr grid-flow-col bg-fill font-rounded font-semibold',
            block ? 'w-full' : 'inline-grid',
            'data-disabled:opacity-45',
            sizes[size],
            shape === 'pill' ? shapes.pill.track : shapes.rounded.track[size],
            className,
          )}
          style={{ ...style, '--seg-n': count, '--seg-i': Math.max(index, 0) } as React.CSSProperties}
          {...props}
        >
          <span
            aria-hidden
            data-slot="segmented-control-thumb"
            className={cn(
              'pointer-events-none absolute inset-y-1 left-1 -z-10 w-[calc((100%-8px)/var(--seg-n))] bg-surface shadow-raised',
              'translate-x-[calc(var(--seg-i)*100%)] transition-[translate,opacity] duration-(--sui-dur-spring) ease-spring',
              radius,
              index < 0 && 'opacity-0',
            )}
          />
          {children}
        </div>
      </SegmentedContext.Provider>
    );
  },
);
SegmentedControl.displayName = 'SegmentedControl';

export interface SegmentedControlItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'name' | 'size' | 'value'> {
  value: string;
  children: React.ReactNode;
}

/**
 * One segment: text, an icon, or both. An icon-only segment needs an aria-label.
 * `className` goes to the segment; every other prop goes to its radio <input>.
 */
export const SegmentedControlItem = React.forwardRef<HTMLInputElement, SegmentedControlItemProps>(
  ({ value, disabled, className, children, onChange, ...props }, ref) => {
    const ctx = React.useContext(SegmentedContext);
    if (!ctx) throw new Error('SegmentedControlItem must be inside a SegmentedControl.');
    const checked = ctx.value === value;
    const isDisabled = disabled || ctx.disabled;
    return (
      <label
        data-slot="segmented-control-item"
        data-state={checked ? 'checked' : 'unchecked'}
        data-disabled={disabled || undefined}
        className={cn(
          'press-spring relative flex min-w-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap px-3.5',
          'text-ink-2 hover:text-ink data-[state=checked]:text-ink',
          '[&:not(:has(:disabled)):active]:scale-[var(--sui-press-pill)]',
          // A disabled item dims on its own; when the whole control is disabled, the track dims instead (once).
          'has-focus-visible:focus-ring has-disabled:cursor-not-allowed has-disabled:hover:text-ink-2 data-disabled:opacity-45',
          ctx.size === 'sm' ? '[&_svg:not([class*=size-])]:size-4' : '[&_svg:not([class*=size-])]:size-4.5',
          '[&_svg]:pointer-events-none [&_svg]:shrink-0',
          ctx.radius,
          className,
        )}
      >
        <input
          ref={ref}
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={isDisabled}
          onChange={(e) => {
            onChange?.(e);
            if (e.currentTarget.checked) ctx.select(value);
          }}
          className="sr-only"
          {...props}
        />
        {children}
      </label>
    );
  },
);
SegmentedControlItem.displayName = 'SegmentedControlItem';
