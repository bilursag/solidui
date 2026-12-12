'use client';
import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from './lib/cn.js';
import { useField, useFieldGroup } from './input.js';

const sizes = {
  sm: { root: 'h-9', track: 'h-1', thumb: 'size-[18px]' },
  md: { root: 'h-11', track: 'h-2', thumb: 'size-6' },
} as const;

type Value = number | number[];

export interface SliderProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    'value' | 'defaultValue' | 'onValueChange' | 'onValueCommit' | 'orientation' | 'inverted'
  > {
  /**
   * Controlled value: a number for one thumb, or [from, to] for a range (any
   * number of thumbs works). Callbacks give back the same shape.
   */
  value?: Value;
  /** Starting value when uncontrolled. Default min. */
  defaultValue?: Value;
  /** While the thumb moves. */
  onValueChange?: (value: Value) => void;
  /** Once, when the thumb is let go (or a key changes it): save or fetch here. */
  onValueCommit?: (value: Value) => void;
  /** Track of 4 px with an 18 px thumb (sm), or 8 px with a 24 px thumb (md, default). */
  size?: keyof typeof sizes;
  /**
   * The value as text, read by screen readers (aria-valuetext) and shown in the
   * bubble: "$40", "3 km", "22 °C". Default the number.
   */
  formatValue?: (value: number) => string;
  /** A bubble with the value above the thumb while it's hovered, focused or dragged. */
  showValue?: boolean;
  /**
   * One name per thumb for screen readers, for a range: ["Minimum price", "Maximum price"].
   * With one thumb, <Field label>, aria-label or aria-labelledby names it.
   */
  thumbLabels?: string[];
}

/**
 * Pick a number, or a range, by dragging along a track. Built on Radix Slider:
 * the arrow keys move it by `step`, Page Up/Down by ten steps, Home and End jump to
 * the ends, and each thumb is a slider for screen readers. The thumb gives on the
 * spring while pressed. With `name` inside a form, it sends its value(s).
 *
 *   <Field label="Volume">
 *     <Slider defaultValue={60} />
 *   </Field>
 *   <Slider defaultValue={[20, 80]} thumbLabels={['Minimum price', 'Maximum price']}
 *     formatValue={(v) => `$${v}`} showValue />
 */
export const Slider = React.forwardRef<React.ComponentRef<typeof SliderPrimitive.Root>, SliderProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      onValueCommit,
      min = 0,
      max = 100,
      size = 'md',
      formatValue = String,
      showValue,
      thumbLabels,
      className,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const field = useField();
    // The Field's label names the thumbs (aria-labelledby), so it drops its htmlFor.
    useFieldGroup();
    // A single number in, a single number out.
    const single = !Array.isArray(valueProp ?? defaultValue ?? 0);
    const toList = (v: Value | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);
    const out = (v: number[]): Value => (single ? v[0]! : v);
    const [inner, setInner] = React.useState(() => toList(defaultValue) ?? [min]);
    const values = toList(valueProp) ?? inner;
    const s = sizes[size];

    return (
      <SliderPrimitive.Root
        ref={ref}
        data-slot="slider"
        min={min}
        max={max}
        value={values}
        onValueChange={(v) => {
          if (valueProp === undefined) setInner(v);
          onValueChange?.(out(v));
        }}
        onValueCommit={(v) => onValueCommit?.(out(v))}
        className={cn(
          'relative flex w-full touch-none select-none items-center font-rounded',
          'data-disabled:cursor-not-allowed data-disabled:opacity-45',
          s.root,
          className,
        )}
        {...props}
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={cn('relative grow cursor-pointer overflow-hidden rounded-pill bg-fill-strong', s.track)}
        >
          <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full rounded-pill bg-brand" />
        </SliderPrimitive.Track>
        {values.map((v, i) => {
          const text = formatValue(v);
          return (
            <SliderPrimitive.Thumb
              key={i}
              data-slot="slider-thumb"
              aria-label={thumbLabels?.[i] ?? ariaLabel}
              aria-labelledby={thumbLabels?.[i] || ariaLabel ? undefined : (ariaLabelledBy ?? field?.labelId)}
              aria-describedby={ariaDescribedBy ?? field?.describedBy}
              aria-valuetext={text}
              className={cn(
                'group/thumb relative block cursor-grab rounded-pill outline-none focus-visible:focus-ring active:cursor-grabbing',
                'data-disabled:pointer-events-none',
                s.thumb,
              )}
            >
              {/* The knob is its own layer, so it can grow while pressed without growing the bubble. White in both schemes, like a physical knob; the shadow (with its ring of light in dark) sets it off a white range. */}
              <span
                aria-hidden
                className="press-spring absolute inset-0 rounded-pill bg-white shadow-raised group-hover/thumb:scale-110 group-active/thumb:scale-125"
              />
              {showValue && (
                <span
                  aria-hidden
                  data-slot="slider-value"
                  className={cn(
                    'pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 scale-90 whitespace-nowrap rounded-pill',
                    'bg-ink px-2 py-0.5 text-label font-semibold tabular-nums text-canvas opacity-0 shadow-overlay',
                    'transition-[opacity,scale] duration-(--sui-dur-fast) ease-fade',
                    'group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100',
                    'group-active/thumb:scale-100 group-active/thumb:opacity-100',
                  )}
                >
                  {text}
                </span>
              )}
            </SliderPrimitive.Thumb>
          );
        })}
      </SliderPrimitive.Root>
    );
  },
);
Slider.displayName = 'Slider';
