'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { controlSizes, controlWrapper, radioInput, type ControlSize } from './lib/control.js';
import { useFieldGroup, useFieldInvalid } from './input.js';

type RadioCtx = {
  name: string;
  value: string | undefined;
  select: (value: string) => void;
  size: ControlSize;
  disabled?: boolean;
  required?: boolean;
  invalid: boolean;
};
const RadioContext = React.createContext<RadioCtx | null>(null);

export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'dir'> {
  /** Controlled value (the chosen item's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The form field name. Generated when left out (radios need one to work as a group). */
  name?: string;
  /** Box of 20 (sm) or 24 px (md), for every item. */
  size?: ControlSize;
  disabled?: boolean;
  /** The form will not submit until one item is chosen. */
  required?: boolean;
  /** Red borders. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** Stacked (default) or in a row that wraps. */
  orientation?: 'vertical' | 'horizontal';
}

/**
 * One choice out of a few, all visible. Real radio inputs sharing a name, so Tab
 * enters the group once and the arrow keys move the choice. Inside <Field label>
 * the field's label names the group.
 */
export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      name,
      size = 'md',
      disabled,
      required,
      invalid,
      orientation = 'vertical',
      className,
      ...props
    },
    ref,
  ) => {
    const field = useFieldGroup();
    const autoName = React.useId();
    const [inner, setInner] = React.useState(defaultValue);
    const value = valueProp ?? inner;
    const isInvalid = useFieldInvalid(invalid);
    const ctx: RadioCtx = {
      name: name ?? `radio-${autoName}`,
      value,
      select: (v) => {
        if (valueProp === undefined) setInner(v);
        onValueChange?.(v);
      },
      size,
      disabled,
      required,
      invalid: isInvalid,
    };
    return (
      <RadioContext.Provider value={ctx}>
        <div
          ref={ref}
          role="radiogroup"
          data-slot="radio-group"
          aria-labelledby={props['aria-label'] ? undefined : field?.labelId}
          aria-describedby={field?.describedBy}
          aria-invalid={isInvalid || undefined}
          aria-required={required || undefined}
          aria-orientation={orientation}
          className={cn(
            'flex font-rounded',
            orientation === 'vertical' ? 'flex-col gap-3' : 'flex-row flex-wrap gap-x-6 gap-y-3',
            className,
          )}
          {...props}
        />
      </RadioContext.Provider>
    );
  },
);
RadioGroup.displayName = 'RadioGroup';

export interface RadioGroupItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'name' | 'size' | 'value'> {
  value: string;
}

/**
 * One option. Label it by wrapping both in a <label> or with <label htmlFor>.
 * When chosen it fills with the brand and the dot springs in.
 * `className` goes to the circle's wrapper; every other prop goes to the <input>.
 */
export const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ value, disabled, className, onChange, ...props }, ref) => {
    const ctx = React.useContext(RadioContext);
    if (!ctx) throw new Error('RadioGroupItem must be inside a RadioGroup.');
    return (
      <span data-slot="radio-group-item" className={cn(controlWrapper, controlSizes[ctx.size], className)}>
        <input
          ref={ref}
          type="radio"
          name={ctx.name}
          value={value}
          checked={ctx.value === value}
          disabled={disabled || ctx.disabled}
          required={ctx.required}
          aria-invalid={ctx.invalid || undefined}
          onChange={(e) => {
            onChange?.(e);
            if (e.currentTarget.checked) ctx.select(value);
          }}
          className={radioInput}
          {...props}
        />
        <span
          aria-hidden
          className={cn(
            'pointer-events-none col-start-1 row-start-1 size-(--ctl-dot) rounded-pill bg-on-brand',
            'scale-0 peer-checked:scale-100 transition-[scale] duration-(--sui-dur-spring) ease-spring',
          )}
        />
      </span>
    );
  },
);
RadioGroupItem.displayName = 'RadioGroupItem';
