/**
 * Times of day as "HH:mm" strings, 24-hour, the same as <input type="time">.
 * Shared by TimePicker. The same file lives in @bilursag/solidui-react (src/lib/time.ts).
 */

/** A time of day: 0–23 and 0–59. */
export interface TimeParts {
  hours: number;
  minutes: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** "9:05", "09:05" or "09:05:30" → { hours: 9, minutes: 5 }; anything else → undefined. */
export function parseTime(value: string | null | undefined): TimeParts | undefined {
  const m = value ? /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/.exec(value.trim()) : null;
  if (!m) return undefined;
  const hours = Number(m[1]);
  const minutes = Number(m[2]);
  return hours < 24 && minutes < 60 ? { hours, minutes } : undefined;
}

/** { hours: 9, minutes: 5 } → "09:05". */
export function formatTime({ hours, minutes }: TimeParts) {
  return `${pad(hours)}:${pad(minutes)}`;
}

export const toMinutes = (t: TimeParts) => t.hours * 60 + t.minutes;
export const fromMinutes = (total: number): TimeParts => ({ hours: Math.floor(total / 60), minutes: total % 60 });

/** Whether the locale writes times with AM/PM. Read from how it formats 13:00, which works without hourCycle support. */
export function uses12Hours(locale?: string) {
  try {
    return new Intl.DateTimeFormat(locale, { hour: 'numeric' })
      .formatToParts(new Date(2000, 0, 1, 13))
      .some((p) => p.type === 'dayPeriod');
  } catch {
    return false;
  }
}

/** The locale's words for morning and afternoon: ["AM", "PM"], ["a. m.", "p. m."]… */
export function periodLabels(locale?: string): [string, string] {
  const word = (hour: number, fallback: string) => {
    try {
      return (
        new Intl.DateTimeFormat(locale, { hour: 'numeric', hour12: true })
          .formatToParts(new Date(2000, 0, 1, hour))
          .find((p) => p.type === 'dayPeriod')?.value ?? fallback
      );
    } catch {
      return fallback;
    }
  };
  return [word(9, 'AM'), word(21, 'PM')];
}

/** The time in the locale's words: "2:30 PM", "14:30". */
export function timeText(time: TimeParts, locale: string | undefined, twelve: boolean) {
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12: twelve }).format(
    new Date(2000, 0, 1, time.hours, time.minutes),
  );
}

/** The minutes offered: every `step` from 0, plus `current` when it falls between them. */
export function minuteOptions(step: number, current?: number) {
  const s = Math.min(Math.max(Math.round(step) || 1, 1), 60);
  const list: number[] = [];
  for (let m = 0; m < 60; m += s) list.push(m);
  if (current !== undefined && !list.includes(current)) list.push(current);
  return list.sort((a, b) => a - b);
}

/** Whether a time is within min and max (both included). */
export function timeInRange(t: TimeParts, min?: TimeParts, max?: TimeParts) {
  const v = toMinutes(t);
  return (!min || v >= toMinutes(min)) && (!max || v <= toMinutes(max));
}

/** Whether any minute of the offered ones, in this hour, is within min and max. */
export function hourHasTime(hours: number, minutes: number[], min?: TimeParts, max?: TimeParts) {
  return minutes.some((m) => timeInRange({ hours, minutes: m }, min, max));
}

/**
 * The time to start from when nothing is chosen: now, rounded up to the step,
 * moved into min…max. The columns open there.
 */
export function startTime(step: number, min?: TimeParts, max?: TimeParts, now = new Date()) {
  const next = minuteOptions(step).find((m) => m >= now.getMinutes());
  let total = (next === undefined ? (now.getHours() + 1) * 60 : now.getHours() * 60 + next) % (24 * 60);
  if (min && total < toMinutes(min)) total = toMinutes(min);
  if (max && total > toMinutes(max)) total = toMinutes(max);
  return fromMinutes(total);
}

/**
 * The time after picking `hours` in the hour column: keeps the minutes if that time
 * is allowed, else takes the closest offered minute in that hour that is.
 */
export function withHours(base: TimeParts, hours: number, minutes: number[], min?: TimeParts, max?: TimeParts): TimeParts {
  const keep = { hours, minutes: base.minutes };
  if (timeInRange(keep, min, max)) return keep;
  const allowed = minutes.filter((m) => timeInRange({ hours, minutes: m }, min, max));
  if (!allowed.length) return keep;
  const closest = allowed.reduce((a, b) => (Math.abs(b - base.minutes) < Math.abs(a - base.minutes) ? b : a));
  return { hours, minutes: closest };
}

/** The 12-hour clock's hour (12, 1 … 11) and period (0 = AM, 1 = PM) of a 24-hour hour, and back. */
export const to12 = (hours: number) => ({ hour: hours % 12 || 12, period: hours < 12 ? 0 : 1 });
export const from12 = (hour: number, period: number) => (hour % 12) + (period ? 12 : 0);
