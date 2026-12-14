/**
 * Calendar dates as local Dates at midnight, with no time zone surprises: every
 * helper builds dates from year, month and day. Shared by Calendar and DatePicker.
 * The same file lives in @bilursag/solidui-react (src/lib/date.ts).
 */

/** A range of days. `to` is missing while only the first day is picked. */
export interface DateRange {
  from?: Date;
  to?: Date;
}

/** The day of `date` at midnight. */
export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** The same day `months` later, or the month's last day when it's shorter (Jan 31 + 1 → Feb 28). */
export function addMonths(date: Date, months: number) {
  const first = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return new Date(first.getFullYear(), first.getMonth(), Math.min(date.getDate(), last));
}

export function isSameDay(a?: Date, b?: Date) {
  return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function isSameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

/** -1, 0 or 1, by day (times are ignored). */
export function compareDays(a: Date, b: Date) {
  const d = startOfDay(a).getTime() - startOfDay(b).getTime();
  return d < 0 ? -1 : d > 0 ? 1 : 0;
}

/** 2026-12-14: the value a form sends. */
export function toISODate(date: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** The first day of the week for a locale: 0 = Sunday … 6 = Saturday. Monday where it can't tell. */
export function weekStartOf(locale?: string): number {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const firstDay = loc.getWeekInfo?.().firstDay ?? loc.weekInfo?.firstDay;
    return firstDay === undefined ? 1 : firstDay % 7;
  } catch {
    return 1;
  }
}

/** Six weeks of days around `month`, starting on `weekStartsOn`: a calendar page that never changes height. */
export function monthGrid(month: Date, weekStartsOn: number): Date[][] {
  const first = startOfMonth(month);
  const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
}

/** "December 2026", with a capital letter in every language ("diciembre de 2026" → "Diciembre de 2026"). */
export function formatMonth(month: Date, locale?: string) {
  const text = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(month);
  return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
}

/** The seven weekday names from `weekStartsOn`, short ("Mon") and long ("Monday"). */
export function weekdayNames(locale: string | undefined, weekStartsOn: number) {
  const short = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });
  // 2023-01-01 was a Sunday.
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(2023, 0, 1 + ((weekStartsOn + i) % 7));
    return { short: short.format(day).replace(/\.$/, ''), long: long.format(day) };
  });
}

/** Whether `date` falls outside [min, max] or `disabled` says no. */
export function isDayDisabled(date: Date, min?: Date, max?: Date, disabled?: (date: Date) => boolean) {
  return (!!min && compareDays(date, min) < 0) || (!!max && compareDays(date, max) > 0) || !!disabled?.(date);
}

/** The next range when `day` is picked: a new start, or the end (before the start, it starts over). */
export function nextRange(range: DateRange | undefined, day: Date): DateRange {
  if (!range?.from || range.to) return { from: day, to: undefined };
  if (compareDays(day, range.from) < 0) return { from: day, to: undefined };
  return { from: range.from, to: day };
}
