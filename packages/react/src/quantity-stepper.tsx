'use client';
import * as React from 'react';
import { Button } from './button.js';
import { cn } from './lib/cn.js';
import { useFieldGroup } from './input.js';

export interface QuantityStepperProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Controlled value. Pair it with `onValueChange`. */
  value?: number;
  /** Starting value when uncontrolled. Defaults to `min`. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Lowest value (0 by default). */
  min?: number;
  /** Highest value (no limit by default). */
  max?: number;
  /** How much each press adds or removes (1 by default). */
  step?: number;
  size?: 'sm' | 'md';
  /** Button style. Use `surface` on gray backgrounds (a muted card), where `secondary` blends in. */
  variant?: 'secondary' | 'surface';
  disabled?: boolean;
  /** Accessible name of the − button. */
  decrementLabel?: string;
  /** Accessible name of the + button. */
  incrementLabel?: string;
  /** Replaces the − icon. */
  decrementIcon?: React.ReactNode;
  /** Replaces the + icon. */
  incrementIcon?: React.ReactNode;
}

const numberClass = { sm: 'text-heading', md: 'text-title' } as const;
const buttonSize = { sm: 'icon-sm', md: 'icon' } as const;

/**
 * − value + control. The number rolls up when it grows and down when it
 * shrinks. At a limit the button looks disabled but still answers: the number
 * gives a short shake, so it is clear why it does not change. Each digit has the
 * same width and the box fits the largest value, so the layout never jumps.
 * Every motion turns instant under prefers-reduced-motion. Inside <Field label>
 * the field's label names the group and its hint describes it.
 */
export const QuantityStepper = React.forwardRef<HTMLDivElement, QuantityStepperProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      min = 0,
      max = Infinity,
      step = 1,
      size = 'md',
      variant = 'secondary',
      disabled = false,
      decrementLabel = 'Decrease',
      incrementLabel = 'Increase',
      decrementIcon,
      incrementIcon,
      className,
      ...props
    },
    ref,
  ) => {
    const field = useFieldGroup();
    const [inner, setInner] = React.useState(() => clamp(defaultValue ?? min, min, max));
    const value = valueProp ?? inner;
    const numberRef = React.useRef<HTMLOutputElement>(null);

    // What is on screen: the current number, the one rolling out and which way.
    // Updated during render so a controlled value changed from outside rolls too.
    const [shown, setShown] = React.useState({ value, prev: null as number | null, dir: 1, n: 0 });
    if (shown.value !== value) {
      setShown({ value, prev: shown.value, dir: value > shown.value ? 1 : -1, n: shown.n + 1 });
    }

    const atMin = value <= min;
    const atMax = value >= max;

    const change = (direction: 1 | -1) => {
      if (disabled) return;
      if (direction < 0 ? atMin : atMax) {
        shake(numberRef.current);
        return;
      }
      const next = clamp(value + direction * step, min, max);
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    };

    const digits = String(Number.isFinite(max) ? Math.max(max, value) : Math.max(value, 99)).length;
    const roll = { '--sui-roll': shown.dir } as React.CSSProperties;

    return (
      <div
        ref={ref}
        role="group"
        data-slot="quantity-stepper"
        data-disabled={disabled || undefined}
        aria-labelledby={props['aria-label'] ? undefined : field?.labelId}
        aria-describedby={field?.describedBy}
        className={cn('inline-flex items-center gap-3', className)}
        {...props}
      >
        <Button
          type="button"
          variant={variant}
          size={buttonSize[size]}
          aria-label={decrementLabel}
          aria-disabled={atMin || undefined}
          disabled={disabled}
          onClick={() => change(-1)}
          className="aria-disabled:opacity-45"
        >
          {decrementIcon ?? <StrokeIcon d="M5 12h14" />}
        </Button>
        <output
          ref={numberRef}
          aria-live="polite"
          aria-atomic
          className={cn(
            'inline-grid overflow-hidden text-center font-rounded font-semibold text-ink tabular-nums',
            numberClass[size],
            disabled && 'opacity-45',
          )}
          style={{ minWidth: `${digits + 0.5}ch` }}
        >
          <span
            key={shown.n}
            className={cn('col-start-1 row-start-1', shown.n > 0 && 'animate-sui-roll-in')}
            style={roll}
          >
            {value}
          </span>
          {shown.prev !== null && (
            <span
              key={`out-${shown.n}`}
              aria-hidden
              className="col-start-1 row-start-1 animate-sui-roll-out"
              style={roll}
              onAnimationEnd={() => setShown((s) => ({ ...s, prev: null }))}
            >
              {shown.prev}
            </span>
          )}
        </output>
        <Button
          type="button"
          variant={variant}
          size={buttonSize[size]}
          aria-label={incrementLabel}
          aria-disabled={atMax || undefined}
          disabled={disabled}
          onClick={() => change(1)}
          className="aria-disabled:opacity-45"
        >
          {incrementIcon ?? <StrokeIcon d="M12 5v14M5 12h14" />}
        </Button>
      </div>
    );
  },
);
QuantityStepper.displayName = 'QuantityStepper';

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

/** A short side-to-side shake, timed by the motion tokens (none under reduced motion). */
function shake(el: HTMLElement | null) {
  if (!el?.animate) return;
  const duration = parseFloat(getComputedStyle(el).getPropertyValue('--sui-dur-fade')) * 1.6;
  if (!duration) return;
  el.animate(
    ['0', '-4px', '4px', '-3px', '3px', '0'].map((x) => ({ transform: `translateX(${x})` })),
    { duration, easing: 'ease-out' },
  );
}

function StrokeIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
