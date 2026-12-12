'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value' | 'defaultValue' | 'type'> {
  /** Controlled state. Pair it with `onCheckedChange`. */
  checked?: boolean;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Track of 40×24 (sm) or 52×32 px (md). */
  size?: 'sm' | 'md';
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** With a name, a checked switch sends `value` with its form, like a checkbox. */
  name?: string;
  /** Sent with the form when checked ("on" by default). */
  value?: string;
}

// Track width and height, thumb and pressed-thumb width. The thumb sits 3 px from the edge.
const sizes = {
  sm: '[--sw-w:40px] [--sw-h:24px] [--sw-thumb:18px] [--sw-thumb-press:22px]',
  md: '[--sw-w:52px] [--sw-h:32px] [--sw-thumb:26px] [--sw-thumb-press:31px]',
} as const;

/**
 * On/off control. The thumb slides on the spring and stretches a little while
 * pressed; the track fades between gray (ink-3, 3:1 against every surface) and
 * the brand. The thumb is on-brand in both states, so it reads on any brand color.
 * Label it with <Field label>, a <label htmlFor> or aria-label.
 */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked: checkedProp,
      defaultChecked = false,
      onCheckedChange,
      size = 'md',
      invalid,
      name,
      value = 'on',
      disabled,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const field = useField();
    const [inner, setInner] = React.useState(defaultChecked);
    const checked = checkedProp ?? inner;
    const isInvalid = useFieldInvalid(invalid);

    return (
      <>
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={checked}
          aria-invalid={isInvalid || undefined}
          data-slot="switch"
          data-state={checked ? 'checked' : 'unchecked'}
          id={props.id ?? field?.id}
          aria-describedby={props['aria-describedby'] ?? field?.describedBy}
          disabled={disabled}
          onClick={(e) => {
            onClick?.(e);
            if (e.defaultPrevented) return;
            if (checkedProp === undefined) setInner(!checked);
            onCheckedChange?.(!checked);
          }}
          className={cn(
            'group/switch relative inline-flex h-(--sw-h) w-(--sw-w) shrink-0 cursor-pointer items-center rounded-pill p-[3px]',
            'transition-colors duration-(--sui-dur-fast) ease-fade',
            'data-[state=unchecked]:bg-ink-3 data-[state=unchecked]:hover:bg-ink-2',
            'data-[state=checked]:bg-brand data-[state=checked]:hover:bg-brand-hover',
            'focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-45',
            'aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-danger',
            sizes[size],
            className,
          )}
          {...props}
        >
          <span
            aria-hidden
            data-slot="switch-thumb"
            className={cn(
              'pointer-events-none block h-(--sw-thumb) w-(--sw-now) rounded-pill bg-on-brand shadow-raised',
              '[--sw-now:var(--sw-thumb)] group-active/switch:[--sw-now:var(--sw-thumb-press)]',
              'transition-[translate,width] duration-(--sui-dur-spring) ease-spring',
              'group-data-[state=checked]/switch:translate-x-[calc(var(--sw-w)-var(--sw-now)-6px)]',
            )}
          />
        </button>
        {name && checked && <input type="hidden" name={name} value={value} disabled={disabled} />}
      </>
    );
  },
);
Switch.displayName = 'Switch';
