'use client';
import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from './lib/cn.js';
import {
  formatTime,
  from12,
  hourHasTime,
  minuteOptions,
  parseTime,
  periodLabels,
  startTime,
  timeInRange,
  timeText,
  to12,
  uses12Hours,
  withHours,
  type TimeParts,
} from './lib/time.js';
import { useField, useFieldInvalid } from './input.js';
import { Button } from './button.js';
import { PopoverContent } from './popover.js';

export interface TimePickerLabels {
  /** The panel's name. Default "Choose a time". */
  dialog: string;
  /** The columns' names. Default "Hours", "Minutes" and "AM or PM". */
  hours: string;
  minutes: string;
  period: string;
  /** The button that closes the panel. Default "Done". */
  done: string;
}

const defaultLabels: TimePickerLabels = {
  dialog: 'Choose a time',
  hours: 'Hours',
  minutes: 'Minutes',
  period: 'AM or PM',
  done: 'Done',
};

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

export interface TimePickerProps {
  /** The chosen time as "HH:mm", 24-hour, like <input type="time"> (controlled). Pair it with `onValueChange`. */
  value?: string | null;
  defaultValue?: string;
  /** Gets the new time as "HH:mm" each time a column changes. */
  onValueChange?: (value: string) => void;
  /** Shown while nothing is chosen. Default "Pick a time". */
  placeholder?: string;
  /** Language and region: how the time is written and whether it has AM/PM ("es-CL"). Default: the browser's. */
  locale?: string;
  /** 12 shows an AM/PM column, 24 doesn't. Default: the locale's. */
  hourCycle?: 12 | 24;
  /** Minutes between the offered ones (5 by default; 1 offers all 60). */
  minuteStep?: number;
  /** The earliest time that can be picked, as "HH:mm". */
  min?: string;
  /** The latest time that can be picked, as "HH:mm". */
  max?: string;
  /** Open state (controlled). Pair it with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 44, 52 (default) or 56 px tall, like Input and Select; 36, 40 or 44 on a desktop. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  disabled?: boolean;
  /** For forms: a hidden input with the time as "HH:mm". */
  name?: string;
  id?: string;
  /** Where the panel lines up under the field. Default `start`. */
  align?: 'start' | 'center' | 'end';
  /** What screen readers hear for the panel and its columns, and the Done button. Translate them here. */
  labels?: Partial<TimePickerLabels>;
  /** Classes for the field. */
  className?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

function ClockIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

interface ColumnOption {
  value: number;
  label: string;
  disabled?: boolean;
}

interface TimeColumnProps {
  label: string;
  options: ColumnOption[];
  /** The chosen option, if a time is chosen. */
  selected?: number;
  /** The option that takes Tab focus and is scrolled to: the chosen one, else the starting time's. */
  current: number;
  onPick: (value: number) => void;
  onDone: () => void;
  autoFocus?: boolean;
}

/**
 * One column: a listbox whose options are picked by click or by the arrow keys
 * (selection follows focus). ← → move to the next column, Enter closes the panel.
 */
function TimeColumn({ label, options, selected, current, onPick, onDone, autoFocus }: TimeColumnProps) {
  const listRef = React.useRef<HTMLDivElement>(null);

  // Opens with the current option in the middle of the column.
  React.useLayoutEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>('[tabindex="0"]');
    if (!list || !el) return;
    list.scrollTop = el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2;
    if (autoFocus) el.focus({ preventScroll: true });
    // Only when the panel opens (the column mounts with it).
  }, []);

  const move = (from: number, by: number | 'first' | 'last') => {
    const enabled = options.filter((o) => !o.disabled);
    if (!enabled.length) return;
    let next: ColumnOption | undefined;
    if (by === 'first') next = enabled[0];
    else if (by === 'last') next = enabled[enabled.length - 1];
    else {
      const i = options.findIndex((o) => o.value === from);
      for (let j = i + by; j >= 0 && j < options.length; j += by) {
        if (!options[j].disabled) {
          next = options[j];
          break;
        }
      }
    }
    if (!next) return;
    onPick(next.value);
    const el = listRef.current?.querySelector<HTMLElement>(`[data-value="${next.value}"]`);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: 'nearest' });
  };

  const toColumn = (by: 1 | -1) => {
    const lists = [...(listRef.current?.closest('[data-slot="time-picker-columns"]')?.querySelectorAll('[role="listbox"]') ?? [])];
    const target = lists[lists.indexOf(listRef.current!) + by];
    target?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, value: number) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(value, 1),
      ArrowUp: () => move(value, -1),
      Home: () => move(value, 'first'),
      End: () => move(value, 'last'),
      ArrowRight: () => toColumn(1),
      ArrowLeft: () => toColumn(-1),
      Enter: onDone,
      ' ': () => onPick(value),
    };
    const action = keys[e.key];
    if (!action) return;
    e.preventDefault();
    action();
  };

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label={label}
      data-slot="time-picker-column"
      className={cn(
        'flex max-h-60 w-16 flex-col gap-1 overflow-y-auto overscroll-contain scroll-py-4 px-1 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        // The options fade out at the edges, so a cut one reads as "there is more"; the padding keeps the first and last clear.
        '[mask-image:linear-gradient(transparent,black_1rem,black_calc(100%-1rem),transparent)]',
      )}
    >
      {options.map((o) => {
        const isSelected = o.value === selected;
        return (
          <div
            key={o.value}
            role="option"
            data-value={o.value}
            aria-selected={isSelected}
            aria-disabled={o.disabled || undefined}
            tabIndex={o.value === current ? 0 : -1}
            onClick={() => !o.disabled && onPick(o.value)}
            onKeyDown={(e) => onKeyDown(e, o.value)}
            className={cn(
              'press-spring flex h-control-xs shrink-0 cursor-pointer select-none items-center justify-center rounded-item',
              'font-rounded text-body font-medium tabular-nums outline-none focus-visible:focus-ring',
              isSelected
                ? 'bg-brand font-semibold text-on-brand hover:bg-brand-hover'
                : 'text-ink hover:bg-fill-strong active:bg-fill-press',
              o.disabled && 'cursor-default text-ink-3 opacity-50 hover:bg-transparent',
            )}
          >
            {o.label}
          </div>
        );
      })}
    </div>
  );
}

/**
 * A field that opens a panel to pick a time of day: columns of hours and minutes,
 * plus AM/PM where the locale uses it. It looks like Select and DatePicker and
 * writes the time in the locale's words. The value is "HH:mm" (24-hour), like
 * <input type="time">, whatever the clock shown. Picking in a column changes the
 * time at once; Done, Enter, Escape or a click outside close the panel.
 * Inside a Field it takes the label and the error.
 *
 *   <Field label="Pickup time">
 *     <TimePicker value={time} onValueChange={setTime} min="09:00" max="18:00" minuteStep={15} />
 *   </Field>
 */
export const TimePicker = React.forwardRef<HTMLButtonElement, TimePickerProps>((props, ref) => {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder,
    locale,
    hourCycle,
    minuteStep = 5,
    min: minProp,
    max: maxProp,
    open: openProp,
    onOpenChange,
    size = 'md',
    invalid,
    disabled,
    name,
    id,
    align = 'start',
    className,
  } = props;
  const labels = { ...defaultLabels, ...props.labels };
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);

  const [innerOpen, setInnerOpen] = React.useState(false);
  const open = openProp ?? innerOpen;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const [inner, setInner] = React.useState<string | undefined>(defaultValue);
  const time = parseTime(valueProp === undefined ? inner : valueProp);
  const setTime = (next: TimeParts) => {
    const text = formatTime(next);
    if (time && text === formatTime(time)) return;
    if (valueProp === undefined) setInner(text);
    onValueChange?.(text);
  };

  const twelve = hourCycle ? hourCycle === 12 : uses12Hours(locale);
  const min = parseTime(minProp);
  const max = parseTime(maxProp);
  const minutes = minuteOptions(minuteStep, time?.minutes);
  // Where the columns open while nothing is chosen. Worked out when the panel opens.
  const [start, setStart] = React.useState<TimeParts>(() => startTime(minuteStep, min, max));
  const base = time ?? start;
  const text = time ? timeText(time, locale, twelve) : undefined;

  const hourOptions: ColumnOption[] = twelve
    ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((h) => ({
        value: h,
        label: String(h),
        // On if it can be picked in either half of the day: picking it moves to that half.
        disabled: !hourHasTime(from12(h, 0), minutes, min, max) && !hourHasTime(from12(h, 1), minutes, min, max),
      }))
    : Array.from({ length: 24 }, (_, h) => ({
        value: h,
        label: String(h).padStart(2, '0'),
        disabled: !hourHasTime(h, minutes, min, max),
      }));
  const minuteColumn: ColumnOption[] = minutes.map((m) => ({
    value: m,
    label: String(m).padStart(2, '0'),
    disabled: !timeInRange({ hours: base.hours, minutes: m }, min, max),
  }));
  /** A picked hour on the 24-hour clock: on a 12-hour one, in the current half of the day, else the other if only it's allowed. */
  const hour24 = (h: number) => {
    if (!twelve) return h;
    const period = to12(base.hours).period;
    const here = from12(h, period);
    return hourHasTime(here, minutes, min, max) ? here : from12(h, 1 - period);
  };
  const [am, pm] = periodLabels(locale);
  const periodColumn: ColumnOption[] = [
    { value: 0, label: am, disabled: !hourHasTime(from12(to12(base.hours).hour, 0), minutes, min, max) },
    { value: 1, label: pm, disabled: !hourHasTime(from12(to12(base.hours).hour, 1), minutes, min, max) },
  ];

  const pickHour = (h: number) => setTime(withHours(base, hour24(h), minutes, min, max));
  const pickPeriod = (p: number) => setTime(withHours(base, from12(to12(base.hours).hour, p), minutes, min, max));
  const close = () => setOpen(false);

  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (next && !time) setStart(startTime(minuteStep, min, max));
        setOpen(next);
      }}
    >
      <PopoverPrimitive.Trigger
        ref={ref}
        type="button"
        id={id ?? field?.id}
        disabled={disabled}
        aria-label={props['aria-label']}
        aria-invalid={isInvalid || undefined}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        data-placeholder={text === undefined ? '' : undefined}
        data-slot="time-picker"
        className={cn(
          'group/time press-spring flex w-full cursor-pointer items-center gap-2.5 rounded-row bg-fill px-4 text-left',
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
        <span className="min-w-0 flex-1 truncate tabular-nums">{text ?? placeholder ?? 'Pick a time'}</span>
        <ClockIcon className="size-5 shrink-0 text-ink-2" />
      </PopoverPrimitive.Trigger>
      {name && <input type="hidden" name={name} value={time ? formatTime(time) : ''} />}
      <PopoverContent
        align={align}
        className="w-auto p-2"
        aria-label={labels.dialog}
        // The hour column puts focus on the current hour itself.
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div data-slot="time-picker-columns" className="flex justify-center gap-1">
          <TimeColumn
            label={labels.hours}
            options={hourOptions}
            selected={time ? (twelve ? to12(time.hours).hour : time.hours) : undefined}
            current={twelve ? to12(base.hours).hour : base.hours}
            onPick={pickHour}
            onDone={close}
            autoFocus
          />
          <TimeColumn
            label={labels.minutes}
            options={minuteColumn}
            selected={time?.minutes}
            current={base.minutes}
            onPick={(m) => setTime({ hours: base.hours, minutes: m })}
            onDone={close}
          />
          {twelve && (
            <TimeColumn
              label={labels.period}
              options={periodColumn}
              selected={time ? to12(time.hours).period : undefined}
              current={to12(base.hours).period}
              onPick={pickPeriod}
              onDone={close}
            />
          )}
        </div>
        <Button size="sm" className="mt-2 w-full" onClick={close}>
          {labels.done}
        </Button>
      </PopoverContent>
    </PopoverPrimitive.Root>
  );
});
TimePicker.displayName = 'TimePicker';
