'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';

/** Which characters a slot takes: digits (the default), letters and digits, or your own test for one character. */
export type InputOTPPattern = 'digits' | 'alphanumeric' | RegExp;

export interface InputOTPProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'size' | 'value' | 'defaultValue' | 'onChange' | 'pattern' | 'maxLength' | 'type' | 'children'
  > {
  /** How many characters the code has (6 by default). */
  length?: number;
  /** Controlled value. Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called once the last slot is filled, with the whole code: submit it here. */
  onComplete?: (value: string) => void;
  /** Which characters it takes; others are dropped as you type or paste. */
  pattern?: InputOTPPattern;
  /** Splits the slots into groups with a dash between them: `[3, 3]` shows 123–456. */
  groups?: number[];
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
}

/** One character at a time, against the pattern. Internal. */
export function otpCharTest(pattern: InputOTPPattern = 'digits'): (char: string) => boolean {
  if (pattern === 'digits') return (c) => c >= '0' && c <= '9';
  if (pattern === 'alphanumeric') return (c) => /^[A-Za-z0-9]$/.test(c);
  // Without the g and y flags, so test() doesn't keep a position between calls.
  const re = new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, ''));
  return (c) => re.test(c);
}

/** The characters of `text` that the pattern takes, up to `length`: "123 456" and "123-456" both give "123456". Internal. */
export function otpSanitize(text: string, length: number, test: (char: string) => boolean) {
  return Array.from(text).filter(test).join('').slice(0, length);
}

/** The slot indexes a separator goes after, from `groups`. */
function separatorsAfter(groups: number[] | undefined, length: number) {
  const after = new Set<number>();
  if (!groups) return after;
  let end = 0;
  for (const g of groups.slice(0, -1)) {
    end += g;
    if (end > 0 && end < length) after.add(end - 1);
  }
  return after;
}

// Each slot's width is its size; in a narrow container they shrink alike to fit.
const slotSize = {
  sm: 'h-control-sm w-[calc(var(--spacing-control-sm)*0.85)] rounded-item text-heading',
  md: 'h-control-md w-[calc(var(--spacing-control-md)*0.85)] rounded-row text-title',
  lg: 'h-control-lg w-[calc(var(--spacing-control-lg)*0.9)] rounded-row text-title',
} as const;

/**
 * A one-time code: a row of slots, one character each. It is a single text field
 * under the slots, so pasting the whole code, the code the phone suggests from a
 * text message (autocomplete="one-time-code"), screen readers and form submission
 * work as with any input. Typing always fills the next slot and Backspace clears
 * the last one; only the characters the `pattern` takes get in.
 *
 * Inside a <Field>, the label names it and the hint and error describe it.
 * `className` goes to the row; other props (name, autoFocus, required…) to the input.
 */
export const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(
  (
    {
      length = 6,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      onComplete,
      pattern = 'digits',
      groups,
      size = 'md',
      invalid,
      disabled,
      className,
      id,
      onFocus,
      onBlur,
      onSelect,
      ...props
    },
    ref,
  ) => {
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    const test = React.useMemo(() => otpCharTest(pattern), [pattern]);
    const [inner, setInner] = React.useState(() => otpSanitize(defaultValue, length, test));
    const value = valueProp === undefined ? inner : otpSanitize(valueProp, length, test);
    const [focused, setFocused] = React.useState(false);
    const after = separatorsAfter(groups, length);

    const setValue = (next: string) => {
      if (next === value) return;
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
      if (next.length === length) onComplete?.(next);
    };

    // The caret stays after the last character, so typing fills the next slot and
    // Backspace clears the last one. A selection (select all, to retype) is left alone.
    const keepCaretAtEnd = (el: HTMLInputElement) => {
      const end = el.value.length;
      if (el.selectionStart === el.selectionEnd && el.selectionStart !== end) el.setSelectionRange(end, end);
    };

    const active = focused ? Math.min(value.length, length - 1) : -1;

    return (
      <div
        data-slot="input-otp"
        data-invalid={isInvalid || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          'group/otp relative inline-flex w-fit max-w-full items-center gap-2 font-rounded',
          'data-disabled:opacity-45 has-[input:disabled]:opacity-45 has-[input:disabled]:pointer-events-none',
          className,
        )}
      >
        {Array.from({ length }, (_, i) => {
          const char = value[i];
          const isActive = i === active;
          return (
            <React.Fragment key={i}>
              <div
                aria-hidden
                data-slot="input-otp-slot"
                data-active={isActive || undefined}
                data-filled={char ? true : undefined}
                className={cn(
                  'press-spring flex min-w-0 items-center justify-center bg-fill font-semibold text-ink tabular-nums',
                  'group-hover/otp:bg-fill-strong',
                  slotSize[size],
                  isActive && 'bg-surface shadow-raised outline-2 outline-offset-0 outline-focus group-hover/otp:bg-surface',
                  isInvalid && 'outline-2 outline-offset-0 outline-danger',
                )}
              >
                {char ? (
                  <span key={char} className="animate-sui-pop-in">{char}</span>
                ) : (
                  isActive && (
                    <span className="h-[1em] w-0.5 rounded-full bg-ink animate-sui-caret-blink motion-reduce:animate-none" />
                  )
                )}
              </div>
              {after.has(i) && (
                <span aria-hidden data-slot="input-otp-separator" className="h-0.5 w-2.5 shrink-0 rounded-full bg-ink-3" />
              )}
            </React.Fragment>
          );
        })}
        <input
          ref={ref}
          id={id ?? field?.id}
          type="text"
          inputMode={pattern === 'digits' ? 'numeric' : 'text'}
          autoComplete="one-time-code"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-invalid={isInvalid || undefined}
          aria-describedby={props['aria-describedby'] ?? field?.describedBy}
          disabled={disabled}
          value={value}
          onChange={(e) => setValue(otpSanitize(e.target.value, length, test))}
          onSelect={(e) => {
            keepCaretAtEnd(e.currentTarget);
            onSelect?.(e);
          }}
          onFocus={(e) => {
            setFocused(true);
            keepCaretAtEnd(e.currentTarget);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          // Over the slots and invisible: 16 px text so iOS doesn't zoom in on focus.
          className={cn(
            'absolute inset-0 size-full cursor-text appearance-none border-0 bg-transparent p-0 text-[16px] text-transparent caret-transparent outline-none',
            '[-webkit-text-fill-color:transparent] selection:bg-transparent disabled:cursor-not-allowed',
          )}
          {...props}
        />
      </div>
    );
  },
);
InputOTP.displayName = 'InputOTP';
