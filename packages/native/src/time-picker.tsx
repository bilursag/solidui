import * as React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { size as controlSize } from '@bilursag/solidui-tokens';
import { cx, pickedProps } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useField, useFieldInvalid } from './input.js';
import { Button } from './button.js';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './dialog.js';
import { useHint } from './hint.js';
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
} from './time.js';

export interface TimePickerLabels {
  /** The sheet's title. Default "Choose a time". */
  dialog: string;
  /** The columns' names, read before each option. Default "Hours", "Minutes" and "AM or PM". */
  hours: string;
  minutes: string;
  period: string;
  /** The button that closes the sheet. Default "Done". */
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
  /** The chosen time as "HH:mm", 24-hour (controlled). Pair it with `onValueChange`. */
  value?: string | null;
  defaultValue?: string;
  /** Gets the new time as "HH:mm" each time a column changes. */
  onValueChange?: (value: string) => void;
  /** Shown while nothing is chosen. Default "Pick a time". */
  placeholder?: string;
  /** Language and region: how the time is written and whether it has AM/PM ("es-CL"). Default: the device's. */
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
  /** 44, 52 (default) or 56 pt tall, like Input and Select. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  disabled?: boolean;
  /** Selection haptic when an option is picked (on by default). */
  haptics?: boolean;
  /** What screen readers hear, the sheet's title and the Done button. Translate them here. */
  labels?: Partial<TimePickerLabels>;
  accessibilityLabel?: string;
  className?: string;
}

/** A small clock: a ring with two hands. */
function ClockGlyph({ color }: { color: string }) {
  return (
    <View style={[styles.face, { borderColor: color }]}>
      <View style={[styles.hand, { height: 6, top: 2, left: 6, backgroundColor: color }]} />
      <View style={[styles.hand, { width: 4.5, height: 2, top: 6, left: 6, backgroundColor: color }]} />
    </View>
  );
}

interface ColumnOption {
  value: number;
  label: string;
  disabled?: boolean;
}

const ITEM = controlSize['control-sm'];
const GAP = 4;
const VISIBLE = 5;
const COLUMN_HEIGHT = ITEM * VISIBLE + GAP * (VISIBLE - 1);

/** One column of options that scrolls; it opens with the current one in the middle. */
function TimeColumn({
  label,
  options,
  selected,
  current,
  onPick,
}: {
  label: string;
  options: ColumnOption[];
  selected?: number;
  current: number;
  onPick: (value: number) => void;
}) {
  const scrollRef = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const index = Math.max(0, options.findIndex((o) => o.value === current));
  const offset = Math.max(0, index * (ITEM + GAP) - (COLUMN_HEIGHT - ITEM) / 2);
  return (
    <ScrollView
      ref={scrollRef}
      accessibilityLabel={label}
      style={{ height: Math.min(COLUMN_HEIGHT, options.length * (ITEM + GAP)), width: 72 }}
      contentContainerStyle={{ gap: GAP }}
      showsVerticalScrollIndicator={false}
      onLayout={() => scrollRef.current?.scrollTo({ y: offset, animated: false })}
    >
      {options.map((o) => {
        const isSelected = o.value === selected;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityLabel={`${o.label}, ${label}`}
            {...pickedProps(isSelected)}
            aria-disabled={o.disabled || undefined}
            disabled={o.disabled}
            onPress={() => onPick(o.value)}
            className={cx(
              'items-center justify-center rounded-item',
              isSelected ? 'bg-brand' : 'active:bg-fill-strong',
              o.disabled && 'opacity-50',
            )}
            style={{ height: ITEM }}
          >
            <Text
              variant="body"
              weight={isSelected ? 'semibold' : 'medium'}
              tone={isSelected ? 'on-brand' : o.disabled ? 'ink-3' : 'ink'}
              style={styles.tabular}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/**
 * A field that opens a bottom sheet to pick a time of day: columns of hours and
 * minutes, plus AM/PM where the locale uses it. The same props as
 * @bilursag/solidui-react's: the value is "HH:mm" (24-hour) whatever the clock shown,
 * picking in a column changes the time at once, and Done closes the sheet.
 * Inside a Field it takes the label, the hint and the error.
 *
 *   <Field label="Pickup time">
 *     <TimePicker value={time} onValueChange={setTime} min="09:00" max="18:00" minuteStep={15} />
 *   </Field>
 */
export function TimePicker(props: TimePickerProps) {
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
    haptics = true,
    accessibilityLabel,
    className,
  } = props;
  const labels = { ...defaultLabels, ...props.labels };
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);
  const { hintProps, hintNode } = useHint(field?.hint);
  const { colors, shadows } = useTheme();

  const [innerOpen, setInnerOpen] = React.useState(false);
  const open = openProp ?? innerOpen;

  const [inner, setInner] = React.useState<string | undefined>(defaultValue);
  const time = parseTime(valueProp === undefined ? inner : valueProp);

  const twelve = hourCycle ? hourCycle === 12 : uses12Hours(locale);
  const min = parseTime(minProp);
  const max = parseTime(maxProp);
  const minutes = minuteOptions(minuteStep, time?.minutes);
  const [start, setStart] = React.useState<TimeParts>(() => startTime(minuteStep, min, max));
  const base = time ?? start;
  const text = time ? timeText(time, locale, twelve) : undefined;

  const setOpen = (next: boolean) => {
    if (next && !time) setStart(startTime(minuteStep, min, max));
    if (openProp === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const setTime = (next: TimeParts) => {
    const value = formatTime(next);
    if (time && value === formatTime(time)) return;
    if (haptics) Haptics.selectionAsync().catch(() => {});
    if (valueProp === undefined) setInner(value);
    onValueChange?.(value);
  };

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
          {text ?? placeholder ?? 'Pick a time'}
        </Text>
        <ClockGlyph color={colors['ink-2']} />
      </Pressable>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent placement="bottom">
          <DialogHeader>
            <DialogTitle>{labels.dialog}</DialogTitle>
          </DialogHeader>
          <View className="flex-row justify-center gap-2">
            <TimeColumn
              label={labels.hours}
              options={hourOptions}
              selected={time ? (twelve ? to12(time.hours).hour : time.hours) : undefined}
              current={twelve ? to12(base.hours).hour : base.hours}
              onPick={(h) => setTime(withHours(base, hour24(h), minutes, min, max))}
            />
            <TimeColumn
              label={labels.minutes}
              options={minuteColumn}
              selected={time?.minutes}
              current={base.minutes}
              onPick={(m) => setTime({ hours: base.hours, minutes: m })}
            />
            {twelve && (
              <TimeColumn
                label={labels.period}
                options={periodColumn}
                selected={time ? to12(time.hours).period : undefined}
                current={to12(base.hours).period}
                onPick={(p) => setTime(withHours(base, from12(to12(base.hours).hour, p), minutes, min, max))}
              />
            )}
          </View>
          <DialogFooter>
            <Button block onPress={() => setOpen(false)}>
              {labels.done}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const styles = StyleSheet.create({
  tabular: { fontVariant: ['tabular-nums'] },
  face: { width: 18, height: 18, borderWidth: 2, borderRadius: 9 },
  hand: { position: 'absolute', width: 2, borderRadius: 1 },
});
