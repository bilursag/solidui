'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { checkboxInput, controlSizes, controlWrapper, type ControlSize } from './lib/control.js';
import { useField, useFieldInvalid } from './input.js';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'size'> {
  /** Controlled state; `'indeterminate'` shows a dash (some items of a group are on). Pair it with `onCheckedChange`. */
  checked?: CheckedState;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Box of 20 (sm) or 24 px (md). */
  size?: ControlSize;
  /** Red border. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
}

/**
 * A real checkbox, styled. On, the box fills with the brand and the tick draws
 * itself; while pressed the box gives on the spring. Label it by wrapping both
 * in a <label>, with <label htmlFor> or with <Field label>.
 * `className` goes to the box's wrapper; every other prop goes to the <input>.
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, defaultChecked, onCheckedChange, size = 'md', invalid, className, onChange, ...props }, ref) => {
    const field = useField();
    const inner = React.useRef<HTMLInputElement | null>(null);
    const setRefs = React.useCallback(
      (el: HTMLInputElement | null) => {
        inner.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      },
      [ref],
    );
    // `indeterminate` only exists as a DOM property.
    React.useEffect(() => {
      if (inner.current) inner.current.indeterminate = checked === 'indeterminate';
    }, [checked]);
    const isInvalid = useFieldInvalid(invalid);

    return (
      <span data-slot="checkbox" className={cn(controlWrapper, controlSizes[size], className)}>
        <input
          ref={setRefs}
          type="checkbox"
          id={props.id ?? field?.id}
          aria-describedby={props['aria-describedby'] ?? field?.describedBy}
          aria-invalid={isInvalid || undefined}
          checked={checked === undefined ? undefined : checked === true}
          defaultChecked={defaultChecked}
          onChange={(e) => {
            onChange?.(e);
            // The browser clears indeterminate on click; keep it until the parent says otherwise.
            e.currentTarget.indeterminate = checked === 'indeterminate';
            onCheckedChange?.(e.currentTarget.checked);
          }}
          className={checkboxInput}
          {...props}
        />
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          className={cn(
            'pointer-events-none col-start-1 row-start-1 size-(--ctl-mark) text-on-brand',
            // The tick's dash: drawn at offset 0, hidden at 1.2 (far enough that no round cap peeks out).
            '[--tick:1.2] peer-checked:[--tick:0]',
          )}
        >
          <path
            d="M3.5 8.25 6.75 11.5 12.5 5"
            pathLength={1}
            strokeDasharray="1 1.5"
            stroke="currentColor"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-[stroke-dashoffset] duration-(--sui-dur-fade) ease-fade [stroke-dashoffset:var(--tick)]"
          />
        </svg>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          className={cn(
            'pointer-events-none col-start-1 row-start-1 size-(--ctl-mark) text-on-brand',
            'scale-x-0 opacity-0 peer-indeterminate:scale-x-100 peer-indeterminate:opacity-100',
            'transition-[scale,opacity] duration-(--sui-dur-spring) ease-spring',
          )}
        >
          <path d="M4 8h8" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" />
        </svg>
      </span>
    );
  },
);
Checkbox.displayName = 'Checkbox';
