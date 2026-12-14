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

/*
 * Where the week doesn't start on Monday, from CLDR (generated with Node's Intl): regions
 * in capitals, and languages in lowercase for a locale without a region ("en" is the US).
 * Used where Intl.Locale has no week info, as in Hermes on React Native.
 */
const FIRST_DAY: Record<string, number> = {};
for (const [day, codes] of [
  [
    0,
    'AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN IS JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH ' +
      'PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW ' +
      'aa af am as bn ch cr dz en fil gn gu haw he hi id ik in is iu iw ja jv ki km kn ko ks lo mh ml mr mt my nd ne nr ' +
      'nv oj om or pa pt qu sa sd sm sn ss st su ta te th ti tn ts ur ve xh yue zu',
  ],
  [6, 'AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY ae ar ckb fa ps'],
  [5, 'MV dv'],
] as const) {
  for (const code of codes.split(' ')) FIRST_DAY[code] = day;
}
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/** weekStartOf without Intl week info: reads the locale tag itself. */
export function weekStartFromTag(tag: string): number {
  const parts = tag.replace(/_/g, '-').split('-');
  const u = parts.findIndex((p, i) => i > 0 && p.toLowerCase() === 'u');
  const fw = u > 0 ? parts.findIndex((p, i) => i > u && p.toLowerCase() === 'fw') : -1;
  const named = fw > 0 ? WEEKDAYS.indexOf(parts[fw + 1]?.toLowerCase() ?? '') : -1;
  if (named >= 0) return named;
  const singleton = parts.findIndex((p, i) => i > 0 && p.length === 1);
  const base = singleton > 0 ? parts.slice(0, singleton) : parts;
  const region = base.slice(1).find((p) => /^([A-Za-z]{2}|\d{3})$/.test(p));
  if (region) return FIRST_DAY[region.toUpperCase()] ?? 1;
  return FIRST_DAY[base[0].toLowerCase()] ?? 1;
}

/**
 * The first day of the week for a locale: 0 = Sunday … 6 = Saturday. From Intl where it
 * knows, else from CLDR data kept here; Monday where neither can tell.
 */
export function weekStartOf(locale?: string): number {
  let tag = locale;
  try {
    tag ??= new Intl.DateTimeFormat().resolvedOptions().locale;
    const loc = new Intl.Locale(tag) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const firstDay = loc.getWeekInfo?.().firstDay ?? loc.weekInfo?.firstDay;
    if (firstDay !== undefined) return firstDay % 7;
  } catch {
    // No Intl.Locale (Hermes), or a tag it can't read: fall through to the table.
  }
  return tag ? weekStartFromTag(tag) : 1;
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
