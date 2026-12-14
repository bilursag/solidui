'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import {
  addDays, addMonths, compareDays, formatMonth, isDayDisabled, isSameDay, isSameMonth, monthGrid, nextRange,
  startOfDay, startOfMonth, toISODate, weekStartOf, weekdayNames, type DateRange,
} from './lib/date.js';

export type { DateRange } from './lib/date.js';

export interface CalendarLabels {
  /** Default "Previous month". */
  previousMonth: string;
  /** Default "Next month". */
  nextMonth: string;
}

const defaultLabels: CalendarLabels = { previousMonth: 'Previous month', nextMonth: 'Next month' };

interface CalendarBaseProps {
  /** The month shown (controlled; any day in it). Pair it with `onMonthChange`. */
  month?: Date;
  /** The month shown first when uncontrolled. Default: the chosen date's, or this month. */
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** The earliest day that can be picked. */
  min?: Date;
  /** The latest day that can be picked. */
  max?: Date;
  /** Days that can't be picked (say, weekends or booked nights). */
  disabledDates?: (date: Date) => boolean;
  /** Language and region for the names and the first day of the week ("es-CL"). Default: the browser's. */
  locale?: string;
  /** 0 = Sunday … 6 = Saturday. Default: the locale's (Monday where it can't tell). */
  weekStartsOn?: number;
  /** The days of the months before and after, faint (on by default). */
  showOutsideDays?: boolean;
  /** Focus the chosen day (or today) when it appears: for a calendar that opens in a popover. */
  autoFocus?: boolean;
  /** What screen readers hear for the arrows. Translate them here. */
  labels?: Partial<CalendarLabels>;
  className?: string;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  /** Pick one day (default). */
  mode?: 'single';
  /** The chosen day (controlled). Pair it with `onValueChange`. */
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  /** Pick a first and a last day. */
  mode: 'range';
  /** The chosen range (controlled). `to` is missing while only the first day is picked. */
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-4.5 rtl:-scale-x-100"
    >
      <path d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

const arrowClass = cn(
  'press-spring flex size-9 cursor-pointer items-center justify-center rounded-pill text-ink-2 outline-none',
  'transition-colors duration-(--sui-dur-fast) hover:bg-fill hover:text-ink active:bg-fill-press active:scale-[var(--sui-press-icon)]',
  'focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-35',
);

/**
 * A month of days to pick one day or a range from. The arrow keys move by day and
 * week, Page Up/Down by month (with Shift, by year), Home/End to the week's ends,
 * Enter picks. Month and weekday names, and the first day of the week, come from
 * the locale. The chosen day sits on the brand; today is marked with a dot.
 *
 *   <Calendar value={date} onValueChange={setDate} />
 *   <Calendar mode="range" value={stay} onValueChange={setStay} min={new Date()} />
 */
export function Calendar(props: CalendarProps) {
  const {
    month: monthProp,
    defaultMonth,
    onMonthChange,
    min,
    max,
    disabledDates,
    locale,
    weekStartsOn: weekStartsOnProp,
    showOutsideDays = true,
    autoFocus,
    labels: labelsProp,
    className,
  } = props;
  const labels = { ...defaultLabels, ...labelsProp };
  const range = props.mode === 'range';

  // The value, controlled or not.
  const [innerValue, setInnerValue] = React.useState<Date | DateRange | undefined>(props.defaultValue);
  const value = props.value === undefined ? innerValue : (props.value ?? undefined);
  const single = range ? undefined : (value as Date | undefined);
  const span = range ? (value as DateRange | undefined) : undefined;
  const anchor = single ?? span?.from;

  const today = startOfDay(new Date());
  const [innerMonth, setInnerMonth] = React.useState(() => startOfMonth(defaultMonth ?? anchor ?? today));
  const month = startOfMonth(monthProp ?? innerMonth);
  const setMonth = (m: Date) => {
    const next = startOfMonth(m);
    if (monthProp === undefined) setInnerMonth(next);
    onMonthChange?.(next);
  };

  const weekStartsOn = weekStartsOnProp ?? weekStartOf(locale);
  const monthTime = month.getTime();
  const weeks = React.useMemo(() => monthGrid(new Date(monthTime), weekStartsOn), [monthTime, weekStartsOn]);
  const weekdays = React.useMemo(() => weekdayNames(locale, weekStartsOn), [locale, weekStartsOn]);
  const dayLabel = React.useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: 'full' }), [locale]);

  // The one day in the tab order: the one last moved to, else the chosen day, today or the 1st.
  const [focused, setFocused] = React.useState<Date | undefined>(undefined);
  const focusDay =
    [focused, anchor, today].find((d): d is Date => !!d && isSameMonth(d, month)) ?? month;
  const gridRef = React.useRef<HTMLTableElement>(null);
  const moveFocus = React.useRef(!!autoFocus);
  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`button[data-day="${toISODate(focusDay)}"]`)?.focus();
  });

  // While the end of a range is being chosen, the days up to the hovered one show as a preview.
  const [hovered, setHovered] = React.useState<Date | undefined>(undefined);
  const rangeEnd =
    span?.to ?? (span?.from && hovered && compareDays(hovered, span.from) >= 0 ? hovered : undefined);

  const pick = (day: Date) => {
    if (isDayDisabled(day, min, max, disabledDates)) return;
    setFocused(day);
    if (!isSameMonth(day, month)) setMonth(day);
    if (props.mode === 'range') {
      const next = nextRange(span, day);
      if (props.value === undefined) setInnerValue(next);
      props.onValueChange?.(next);
    } else {
      if (props.value === undefined) setInnerValue(day);
      props.onValueChange?.(day);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, day: Date) => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const offset = (day.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(day, rtl ? 1 : -1),
      ArrowRight: () => addDays(day, rtl ? -1 : 1),
      ArrowUp: () => addDays(day, -7),
      ArrowDown: () => addDays(day, 7),
      Home: () => addDays(day, -offset),
      End: () => addDays(day, 6 - offset),
      PageUp: () => addMonths(day, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(day, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = move();
    setFocused(next);
    if (!isSameMonth(next, month)) setMonth(next);
    moveFocus.current = true;
  };

  const titleId = React.useId();
  const prevDisabled = !!min && compareDays(addDays(month, -1), min) < 0;
  const nextDisabled = !!max && compareDays(addMonths(month, 1), max) > 0;

  return (
    <div data-slot="calendar" className={cn('flex w-fit flex-col gap-2 font-rounded text-ink', className)}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label={labels.previousMonth}
          disabled={prevDisabled}
          onClick={() => setMonth(addMonths(month, -1))}
          className={arrowClass}
        >
          <Chevron direction="left" />
        </button>
        <div id={titleId} aria-live="polite" className="text-body font-semibold">
          {formatMonth(month, locale)}
        </div>
        <button
          type="button"
          aria-label={labels.nextMonth}
          disabled={nextDisabled}
          onClick={() => setMonth(addMonths(month, 1))}
          className={arrowClass}
        >
          <Chevron direction="right" />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={titleId} className="-my-1 border-separate border-spacing-x-0 border-spacing-y-1" onMouseLeave={() => setHovered(undefined)}>
        <thead>
          <tr>
            {weekdays.map((w) => (
              <th key={w.long} scope="col" abbr={w.long} className="h-8 w-9 p-0 text-center text-caption font-semibold text-ink-3">
                {w.short.charAt(0).toLocaleUpperCase(locale) + w.short.slice(1)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={toISODate(week[0]!)}>
              {week.map((day, col) => {
                const outside = !isSameMonth(day, month);
                if (outside && !showOutsideDays) return <td key={toISODate(day)} role="gridcell" className="p-0" />;
                const disabled = isDayDisabled(day, min, max, disabledDates);
                const isToday = isSameDay(day, today);
                const start = range && isSameDay(day, span?.from);
                const end = range && isSameDay(day, rangeEnd);
                const inRange =
                  range && !!span?.from && !!rangeEnd && compareDays(day, span.from) >= 0 && compareDays(day, rangeEnd) <= 0;
                const selected = range ? start || (end && !!span?.to) || (inRange && !!span?.to) : isSameDay(day, single);
                const filled = range ? start || (end && !!span?.to) : selected;
                const iso = toISODate(day);
                return (
                  <td
                    key={iso}
                    role="gridcell"
                    aria-selected={selected || undefined}
                    className={cn(
                      'p-0',
                      // The range is one tinted strip, rounded at its ends and at the week's edges.
                      inRange && !outside && (span?.to ? 'bg-brand-tint' : 'bg-fill'),
                      inRange && (start || col === 0) && 'rounded-s-pill',
                      inRange && (end || col === 6) && 'rounded-e-pill',
                    )}
                  >
                    <button
                      type="button"
                      data-day={iso}
                      tabIndex={isSameDay(day, focusDay) ? 0 : -1}
                      aria-label={dayLabel.format(day)}
                      aria-current={isToday ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      onClick={() => pick(day)}
                      onKeyDown={(e) => onKeyDown(e, day)}
                      onFocus={() => setFocused(day)}
                      onMouseEnter={() => range && setHovered(day)}
                      className={cn(
                        'press-spring relative flex size-9 cursor-pointer items-center justify-center rounded-pill text-body-sm font-medium tabular-nums outline-none',
                        'transition-colors duration-(--sui-dur-fast) focus-visible:focus-ring',
                        filled
                          ? 'bg-brand font-semibold text-on-brand hover:bg-brand-hover'
                          : [
                              outside ? 'text-ink-3' : 'text-ink',
                              'hover:bg-fill-strong active:bg-fill-press active:scale-[var(--sui-press-icon)]',
                            ],
                        isToday && !filled && 'font-semibold text-brand-ink',
                        // Today's dot, under the number.
                        isToday && 'after:absolute after:bottom-1 after:size-1 after:rounded-full after:bg-current',
                        disabled && 'cursor-default text-ink-3 line-through opacity-50 hover:bg-transparent active:scale-100',
                      )}
                    >
                      {day.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
