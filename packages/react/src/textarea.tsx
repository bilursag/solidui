'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /**
   * Grows with its text, from `rows` lines up to `maxRows` (then it scrolls).
   * Uses CSS field-sizing; browsers without it keep the `rows` height and can be resized by hand.
   */
  autoResize?: boolean;
  /** With autoResize, the most lines it grows to. */
  maxRows?: number;
}

/**
 * Multi-line text field with the same look as Input: a gray fill that turns into
 * a white surface with the raised shadow and the focus ring on focus, and a red
 * ring when invalid. Three lines tall by default.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, autoResize, maxRows, rows = 3, disabled, style, ...props }, ref) => {
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        rows={rows}
        id={props.id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        disabled={disabled}
        className={cn(
          'press-spring block w-full rounded-row bg-fill px-4 py-3',
          'font-rounded text-body font-medium text-ink placeholder:text-ink-3',
          'hover:bg-fill-strong',
          'focus-visible:bg-surface focus-visible:shadow-raised focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-0',
          'aria-invalid:outline-2 aria-invalid:outline-danger aria-invalid:outline-offset-0',
          'disabled:pointer-events-none disabled:opacity-45',
          autoResize ? 'field-sizing-content resize-none' : 'resize-y',
          className,
        )}
        style={
          autoResize
            ? {
                // field-sizing ignores rows: the minimum (and maximum) height come from the line height.
                minHeight: `calc(${rows}lh + 1.5rem)`,
                maxHeight: maxRows ? `calc(${maxRows}lh + 1.5rem)` : undefined,
                ...style,
              }
            : style
        }
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
