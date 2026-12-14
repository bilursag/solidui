import * as React from 'react';
import { Pressable, View, StyleSheet, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import {
  addMonths, compareDays, formatMonth, isDayDisabled, isSameDay, isSameMonth, monthGrid, nextRange, startOfDay,
  startOfMonth, toISODate, weekStartOf, weekdayNames, type DateRange,
} from './date.js';

export type { DateRange } from './date.js';

export interface CalendarLabels {
  /** Default "Previous month". */
  previousMonth: string;
  /** Default "Next month". */
  nextMonth: string;
  /** Added to today's name. Default "today". */
  today: string;
}

const defaultLabels: CalendarLabels = { previousMonth: 'Previous month', nextMonth: 'Next month', today: 'today' };

interface CalendarBaseProps extends Omit<ViewProps, 'children'> {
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
  /** Language and region for the names ("es-CL"). Default: the device's. */
  locale?: string;
  /** 0 = Sunday … 6 = Saturday. Default: the locale's (Monday where it can't tell). */
  weekStartsOn?: number;
  /** The days of the months before and after, faint (on by default). */
  showOutsideDays?: boolean;
  /** Selection haptic when a day is picked (on by default). */
  haptics?: boolean;
  /** What screen readers hear. Translate them here. */
  labels?: Partial<CalendarLabels>;
  className?: string;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  /** Pick one day (default). */
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  /** Pick a first and a last day. */
  mode: 'range';
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

/** A day's name for screen readers: "Monday, December 14, 2026". */
export function fullDateFormat(locale?: string) {
  return new Intl.DateTimeFormat(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function Chevron({ direction, color }: { direction: 'left' | 'right'; color: string }) {
  return (
    <View
      style={{
        width: 8,
        height: 8,
        borderColor: color,
        borderTopWidth: 2,
        ...(direction === 'left' ? { borderLeftWidth: 2 } : { borderRightWidth: 2 }),
        transform: [{ translateX: direction === 'left' ? 1.5 : -1.5 }, { rotate: direction === 'left' ? '-45deg' : '45deg' }],
      }}
    />
  );
}

/** A round pressable that gives on the spring: the arrows and the days. */
function Spring({
  className,
  style,
  children,
  disabled,
  ...props
}: React.ComponentProps<typeof Pressable> & { className?: string; children: React.ReactNode }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  // The scale lives on an outer Animated.View: NativeWind drops the classes of an
  // element whose style also holds an animated style.
  return (
    <Animated.View style={animated}>
      <Pressable
        disabled={disabled}
        onPressIn={() => { if (!disabled) scale.value = withSpring(motion.pressScale.icon, motion.spring); }}
        onPressOut={() => { scale.value = withSpring(1, motion.spring); }}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

const pill = 999;

/**
 * A month of days to pick one day or a range from. The same props as
 * @bilursag/solidui-react's; days give on the spring with a selection haptic, the
 * chosen day sits on the brand and today is marked with a dot. Names and the first
 * day of the week come from the locale.
 *
 *   <Calendar value={date} onValueChange={setDate} />
 *   <Calendar mode="range" value={stay} onValueChange={setStay} min={new Date()} />
 */
export function Calendar(props: CalendarProps) {
  const {
    mode: _mode,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    min,
    max,
    disabledDates,
    locale,
    weekStartsOn: weekStartsOnProp,
    showOutsideDays = true,
    haptics = true,
    labels: labelsProp,
    className,
    ...viewProps
  } = props;
  const { colors } = useTheme();
  const labels = { ...defaultLabels, ...labelsProp };
  const range = props.mode === 'range';

  const [innerValue, setInnerValue] = React.useState<Date | DateRange | undefined>(props.defaultValue);
  const value = props.value === undefined ? innerValue : (props.value ?? undefined);
  const single = range ? undefined : (value as Date | undefined);
  const span = range ? (value as DateRange | undefined) : undefined;

  const today = startOfDay(new Date());
  const [innerMonth, setInnerMonth] = React.useState(() => startOfMonth(defaultMonth ?? single ?? span?.from ?? today));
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
  const dayLabel = React.useMemo(() => fullDateFormat(locale), [locale]);

  const pick = (day: Date) => {
    if (isDayDisabled(day, min, max, disabledDates)) return;
    if (haptics) Haptics.selectionAsync().catch(() => {});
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

  const prevDisabled = !!min && compareDays(new Date(month.getFullYear(), month.getMonth(), 0), min) < 0;
  const nextDisabled = !!max && compareDays(addMonths(month, 1), max) > 0;

  const arrow = (direction: 'left' | 'right', disabled: boolean) => (
    <Spring
      accessibilityRole="button"
      accessibilityLabel={direction === 'left' ? labels.previousMonth : labels.nextMonth}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => setMonth(addMonths(month, direction === 'left' ? -1 : 1))}
      className={cx('h-10 w-10 items-center justify-center rounded-pill active:bg-fill-press', disabled && 'opacity-35')}
    >
      <Chevron direction={direction} color={colors['ink-2']} />
    </Spring>
  );

  return (
    <View className={cx('gap-2', className)} {...viewProps}>
      <View className="flex-row items-center justify-between">
        {arrow('left', prevDisabled)}
        <Text variant="body" weight="semibold" accessibilityRole="header" accessibilityLiveRegion="polite">
          {formatMonth(month, locale)}
        </Text>
        {arrow('right', nextDisabled)}
      </View>
      <View className="flex-row" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        {weekdays.map((w) => (
          <View key={w.long} className="h-8 flex-1 items-center justify-center">
            <Text variant="caption" weight="semibold" tone="ink-3">
              {w.short.charAt(0).toLocaleUpperCase(locale) + w.short.slice(1)}
            </Text>
          </View>
        ))}
      </View>
      <View className="gap-1">
        {weeks.map((week) => (
          <View key={toISODate(week[0]!)} className="flex-row">
            {week.map((day, col) => {
              const outside = !isSameMonth(day, month);
              const iso = toISODate(day);
              if (outside && !showOutsideDays) return <View key={iso} className="h-10 flex-1" />;
              const disabled = isDayDisabled(day, min, max, disabledDates);
              const isToday = isSameDay(day, today);
              const start = range && isSameDay(day, span?.from);
              const end = range && isSameDay(day, span?.to);
              const inRange =
                range && !!span?.from && !!span?.to && compareDays(day, span.from) >= 0 && compareDays(day, span.to) <= 0;
              const filled = range ? start || end : isSameDay(day, single);
              const selected = filled || inRange;
              return (
                <View
                  key={iso}
                  className={cx('h-10 flex-1 items-center justify-center', inRange && !outside && 'bg-brand-tint')}
                  style={
                    inRange
                      ? {
                          ...((start || col === 0) && { borderTopLeftRadius: pill, borderBottomLeftRadius: pill }),
                          ...((end || col === 6) && { borderTopRightRadius: pill, borderBottomRightRadius: pill }),
                        }
                      : undefined
                  }
                >
                  <Spring
                    accessibilityRole="button"
                    accessibilityLabel={`${dayLabel.format(day)}${isToday ? `, ${labels.today}` : ''}`}
                    accessibilityState={{ selected, disabled }}
                    aria-selected={selected}
                    disabled={disabled}
                    onPress={() => pick(day)}
                    className={cx(
                      'h-10 w-10 items-center justify-center rounded-pill',
                      filled ? 'bg-brand' : 'active:bg-fill-press',
                      disabled && 'opacity-50',
                    )}
                  >
                    <Text
                      variant="body-sm"
                      weight={filled || isToday ? 'semibold' : 'medium'}
                      tone={filled ? 'on-brand' : isToday ? 'brand' : outside || disabled ? 'ink-3' : 'ink'}
                      style={[styles.tabular, disabled && styles.struck]}
                    >
                      {day.getDate()}
                    </Text>
                    {isToday && (
                      <View
                        className="absolute bottom-1 h-1 w-1 rounded-pill"
                        style={{ backgroundColor: filled ? colors['on-brand'] : colors['brand-ink'] }}
                      />
                    )}
                  </Spring>
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabular: { fontVariant: ['tabular-nums'] },
  struck: { textDecorationLine: 'line-through' },
});
