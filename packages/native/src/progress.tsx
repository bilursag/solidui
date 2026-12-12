import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';

const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' } as const;
const tones = { brand: 'bg-brand', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' } as const;

export interface ProgressProps extends Omit<ViewProps, 'children'> {
  /** How far along, from 0 to `max`. Leave it out (or null) while the amount isn't known: a segment sweeps across. */
  value?: number | null;
  /** Default 100. */
  max?: number;
  /** 4, 8 (default) or 12 px tall. */
  size?: keyof typeof heights;
  /** The bar's color. Default brand. */
  tone?: keyof typeof tones;
  /** A label above the bar. It's also what screen readers announce; without it, pass accessibilityLabel. */
  label?: string;
  /** Shows the value at the end of the label row (a percentage unless `formatValue` says otherwise). */
  showValue?: boolean;
  /** The value as text, shown with showValue and read by screen readers: "3 of 12 files". Default a rounded percentage. */
  formatValue?: (value: number, max: number) => string;
  className?: string;
}

const percent = (value: number, max: number) => `${Math.round((value / max) * 100)}%`;

/**
 * How far a task has got, the same as on the web: the bar fills on the spring as
 * the value changes. Without a value a segment sweeps across (slower with Reduce
 * Motion on). Screen readers hear a progress bar with its value.
 */
export function Progress({
  value: valueProp,
  max: maxProp = 100,
  size = 'md',
  tone = 'brand',
  label,
  showValue,
  formatValue = percent,
  accessibilityLabel,
  className,
  ...props
}: ProgressProps) {
  const max = maxProp > 0 ? maxProp : 100;
  const value = valueProp == null || Number.isNaN(valueProp) ? null : Math.min(Math.max(valueProp, 0), max);
  const text = value === null ? undefined : formatValue(value, max);
  const reduceMotion = useReducedMotion();

  // Determinate: the fill's share of the track, from 0 to 1.
  const fill = useSharedValue(value === null ? 0 : value / max);
  React.useEffect(() => {
    if (value !== null) fill.value = withSpring(value / max, motion.spring);
  }, [value, max, fill]);

  // Indeterminate: the segment's position across the track, from 0 to 1.
  const [trackW, setTrackW] = React.useState(0);
  const sweep = useSharedValue(0);
  React.useEffect(() => {
    if (value !== null) return;
    sweep.value = 0;
    sweep.value = withRepeat(
      withTiming(1, { duration: reduceMotion ? 3000 : 1400, easing: Easing.bezier(0.65, 0, 0.35, 1) }),
      -1,
      false,
    );
    return () => cancelAnimation(sweep);
  }, [value, sweep, reduceMotion]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.value * 100}%` }));
  // A segment of 2/5 of the track, from off the left edge to off the right one.
  const sweepStyle = useAnimatedStyle(() => ({
    width: trackW * 0.4,
    transform: [{ translateX: -trackW * 0.4 + sweep.value * trackW * 1.4 }],
  }));

  const bar = (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? label}
      aria-busy={value === null || value < max}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value ?? undefined}
      aria-valuetext={text}
      onLayout={(e) => setTrackW(e.nativeEvent.layout.width)}
      className={cx('w-full overflow-hidden rounded-pill bg-fill-strong', heights[size], !(label || showValue) && className)}
      {...(label || showValue ? {} : props)}
    >
      {/* Animated.View takes no className (NativeWind skips animated components): the color goes on an inner View. */}
      <Animated.View style={[{ height: '100%' }, value === null ? sweepStyle : fillStyle]}>
        <View className={cx('h-full w-full rounded-pill', tones[tone])} />
      </Animated.View>
    </View>
  );

  if (!label && !showValue) return bar;
  return (
    <View className={cx('w-full gap-2', className)} {...props}>
      <View className="flex-row items-baseline justify-between gap-3" aria-hidden>
        {label ? (
          <Text variant="label" weight="semibold" className="flex-shrink">
            {label}
          </Text>
        ) : null}
        {showValue && text !== undefined ? (
          <Text variant="label" weight="semibold" tone="ink-2" className="ml-auto" style={{ fontVariant: ['tabular-nums'] }}>
            {text}
          </Text>
        ) : null}
      </View>
      {bar}
    </View>
  );
}
