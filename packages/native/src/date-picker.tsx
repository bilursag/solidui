import * as React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useField, useFieldInvalid } from './input.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog.js';
import { Calendar, type CalendarLabels } from './calendar.js';
import type { DateRange } from './date.js';
import { useHint } from './hint.js';

export interface DatePickerLabels extends CalendarLabels {
  /** The sheet's title. Default "Choose a date" ("Choose dates" for a range). */
  dialog: string;
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

interface DatePickerBaseProps {
  /** Shown while nothing is chosen. Default "Pick a date" ("Pick dates" for a range). */
  placeholder?: string;
  /** How the chosen date is written. Default { year: 'numeric', month: 'short', day: 'numeric' }. */
  formatOptions?: Intl.DateTimeFormatOptions;
  /** Language and region, for the field and the calendar ("es-CL"). Default: the device's. */
  locale?: string;
  min?: Date;
  max?: Date;
  /** Days that can't be picked. */
  disabledDates?: (date: Date) => boolean;
  /** 0 = Sunday … 6 = Saturday. Default: the locale's. */
  weekStartsOn?: number;
  /** Open state (controlled). Pair it with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 44, 52 (default) or 56 pt tall, like Input and Select. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  disabled?: boolean;
  /** Selection haptic when a day is picked (on by default). */
  haptics?: boolean;
  /** What screen readers hear, and the sheet's title. Translate them here. */
  labels?: Partial<DatePickerLabels>;
  accessibilityLabel?: string;
  className?: string;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /** Pick a first and a last day. The sheet closes when both are chosen. */
  mode: 'range';
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

/** A small calendar: a rounded box with a bar along its top and two rings. */
function CalendarGlyph({ color }: { color: string }) {
  return (
    <View style={{ width: 18, height: 18, justifyContent: 'flex-end' }}>
      <View style={{ height: 15, borderWidth: 2, borderColor: color, borderRadius: 4 }}>
        <View style={{ height: 2, marginTop: 3, backgroundColor: color }} />
      </View>
      <View style={[styles.ring, { left: 4, backgroundColor: color }]} />
      <View style={[styles.ring, { right: 4, backgroundColor: color }]} />
    </View>
  );
}

/**
 * A field that opens a Calendar in a bottom sheet to pick a day or a range. The
 * same props as @bilursag/solidui-react's; it looks like Select, writes the date in
 * the locale's words, and closes when a day (or a range's last day) is picked.
 * Inside a Field it takes the label, the hint and the error.
 *
 *   <Field label="Delivery date">
 *     <DatePicker value={date} onValueChange={setDate} min={new Date()} />
 *   </Field>
 */
export function DatePicker(props: DatePickerProps) {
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
    haptics,
    labels,
    accessibilityLabel,
    className,
  } = props;
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);
  const { hintProps, hintNode } = useHint(field?.hint);
  const { colors, shadows } = useTheme();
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
    () => new Intl.DateTimeFormat(locale, formatOptions ?? { year: 'numeric', month: 'short', day: 'numeric' }),
    [locale, formatOptions],
  );
  const text = range
    ? span?.from
      ? `${format.format(span.from)} – ${span.to ? format.format(span.to) : '…'}`
      : undefined
    : single
      ? format.format(single)
      : undefined;

  const calendarProps = { min, max, disabledDates, locale, weekStartsOn, labels, haptics };

  return (
    <>
      {hintNode}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? field?.label}
        {...hintProps}
        aria-valuetext={text || undefined}
        aria-expanded={open}
        aria-disabled={!!disabled}
        aria-invalid={isInvalid || undefined}
        disabled={disabled}
        onPress={() => setOpen(true)}
        className={cx(
          'flex-row items-center gap-2.5 rounded-row border-2 px-4',
          heights[size],
          open ? 'bg-surface' : 'bg-fill active:bg-fill-strong',
          isInvalid ? 'border-danger' : open ? 'border-focus' : 'border-transparent',
          disabled && 'opacity-45',
          className,
        )}
        style={open ? { boxShadow: shadows.raised } : undefined}
      >
        <Text
          variant="body"
          weight="medium"
          tone={text === undefined ? 'ink-3' : 'ink'}
          numberOfLines={1}
          className="flex-1"
          style={styles.tabular}
        >
          {text ?? placeholder ?? (range ? 'Pick dates' : 'Pick a date')}
        </Text>
        <CalendarGlyph color={colors['ink-2']} />
      </Pressable>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent placement="bottom">
          <DialogHeader>
            <DialogTitle>{labels?.dialog ?? (range ? 'Choose dates' : 'Choose a date')}</DialogTitle>
          </DialogHeader>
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
        </DialogContent>
      </Dialog>
    </>
  );
}

const styles = StyleSheet.create({
  tabular: { fontVariant: ['tabular-nums'] },
  ring: { position: 'absolute', top: 0, width: 2, height: 5, borderRadius: 1 },
});
