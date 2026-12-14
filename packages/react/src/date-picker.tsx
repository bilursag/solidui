'use client';
import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from './lib/cn.js';
import { toISODate, type DateRange } from './lib/date.js';
import { useField, useFieldInvalid } from './input.js';
import { Calendar, type CalendarLabels } from './calendar.js';
import { PopoverContent } from './popover.js';

export interface DatePickerLabels extends CalendarLabels {
  /** The calendar panel's name. Default "Choose a date" ("Choose dates" for a range). */
  dialog: string;
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

interface DatePickerBaseProps {
  /** Shown while nothing is chosen. Default "Pick a date" ("Pick dates" for a range). */
  placeholder?: string;
  /** How the chosen date is written. Default { dateStyle: 'medium' } (Dec 14, 2026). */
  formatOptions?: Intl.DateTimeFormatOptions;
  /** Language and region, for the field and the calendar ("es-CL"). Default: the browser's. */
  locale?: string;
  /** The earliest day that can be picked. */
  min?: Date;
  /** The latest day that can be picked. */
  max?: Date;
  /** Days that can't be picked. */
  disabledDates?: (date: Date) => boolean;
  /** 0 = Sunday … 6 = Saturday. Default: the locale's. */
  weekStartsOn?: number;
  /** Open state (controlled). Pair it with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 44, 52 (default) or 56 px tall, like Input and Select; 36, 40 or 44 on a desktop. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  disabled?: boolean;
  /** For forms: a hidden input with the day as 2026-12-14 (a range sends `${name}From` and `${name}To`). */
  name?: string;
  id?: string;
  /** Where the calendar lines up under the field. Default `start`. */
  align?: 'start' | 'center' | 'end';
  /** What screen readers hear for the panel and the calendar's arrows. Translate them here. */
  labels?: Partial<DatePickerLabels>;
  /** Classes for the field. */
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  /** Pick one day (default). */
  mode?: 'single';
  /** The chosen day (controlled). Pair it with `onValueChange`. */
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /** Pick a first and a last day. The calendar closes when both are chosen. */
  mode: 'range';
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

/**
 * A field that opens a Calendar to pick a day or a range: it looks like Select,
 * shows the date in the locale's words, and the calendar opens under it with the
 * chosen day in focus. Picking a day (or the last day of a range) closes it and
 * returns focus to the field. Inside a Field it takes the label and the error.
 *
 *   <Field label="Delivery date">
 *     <DatePicker value={date} onValueChange={setDate} min={new Date()} />
 *   </Field>
 *   <DatePicker mode="range" value={stay} onValueChange={setStay} />
 */
export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>((props, ref) => {
  const {
    placeholder,
    formatOptions,
    locale,
    min,
    max,
    disabledDates,
    weekStartsOn,
    open: openProp,
    onOpenChange,
    size = 'md',
    invalid,
    disabled,
    name,
    id,
    align = 'start',
    labels,
    className,
  } = props;
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);
  const range = props.mode === 'range';

  const [innerOpen, setInnerOpen] = React.useState(false);
  const open = openProp ?? innerOpen;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const [innerValue, setInnerValue] = React.useState<Date | DateRange | undefined>(props.defaultValue);
  const value = props.value === undefined ? innerValue : (props.value ?? undefined);
  const single = range ? undefined : (value as Date | undefined);
  const span = range ? (value as DateRange | undefined) : undefined;

  const format = React.useMemo(
    () => new Intl.DateTimeFormat(locale, formatOptions ?? { dateStyle: 'medium' }),
    [locale, formatOptions],
  );
  const text = range
    ? span?.from
      ? `${format.format(span.from)} – ${span.to ? format.format(span.to) : '…'}`
      : undefined
    : single
      ? format.format(single)
      : undefined;

  const calendarProps = { min, max, disabledDates, locale, weekStartsOn, labels, autoFocus: true };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        ref={ref}
        type="button"
        id={id ?? field?.id}
        disabled={disabled}
        aria-label={props['aria-label']}
        aria-invalid={isInvalid || undefined}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        data-placeholder={text === undefined ? '' : undefined}
        data-slot="date-picker"
        className={cn(
          'group/date press-spring flex w-full cursor-pointer items-center gap-2.5 rounded-row bg-fill px-4 text-left',
          'font-rounded text-body font-medium text-ink outline-none',
          'hover:bg-fill-strong',
          'focus-visible:bg-surface focus-visible:shadow-raised focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-focus focus-visible:outline-offset-0',
          'data-[state=open]:bg-surface data-[state=open]:shadow-raised',
          'aria-invalid:outline-2 aria-invalid:outline-solid aria-invalid:outline-danger aria-invalid:outline-offset-0',
          'disabled:pointer-events-none disabled:opacity-45',
          'data-placeholder:text-ink-3',
          heights[size],
          className,
        )}
      >
        <span className="min-w-0 flex-1 truncate tabular-nums">
          {text ?? placeholder ?? (range ? 'Pick dates' : 'Pick a date')}
        </span>
        <CalendarIcon className="size-5 shrink-0 text-ink-2" />
      </PopoverPrimitive.Trigger>
      {name &&
        (range ? (
          <>
            <input type="hidden" name={`${name}From`} value={span?.from ? toISODate(span.from) : ''} />
            <input type="hidden" name={`${name}To`} value={span?.to ? toISODate(span.to) : ''} />
          </>
        ) : (
          <input type="hidden" name={name} value={single ? toISODate(single) : ''} />
        ))}
      <PopoverContent
        align={align}
        className="w-auto p-3"
        aria-label={labels?.dialog ?? (range ? 'Choose dates' : 'Choose a date')}
        // The calendar puts focus on the chosen day itself.
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {props.mode === 'range' ? (
          <Calendar
            mode="range"
            value={span ?? null}
            onValueChange={(next) => {
              if (props.value === undefined) setInnerValue(next);
              props.onValueChange?.(next);
              if (next.to) setOpen(false);
            }}
            {...calendarProps}
          />
        ) : (
          <Calendar
            value={single ?? null}
            onValueChange={(next) => {
              if (props.value === undefined) setInnerValue(next);
              props.onValueChange?.(next);
              setOpen(false);
            }}
            {...calendarProps}
          />
        )}
      </PopoverContent>
    </PopoverPrimitive.Root>
  );
});
DatePicker.displayName = 'DatePicker';
