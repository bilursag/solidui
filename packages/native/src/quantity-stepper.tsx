import * as React from 'react';
import { Platform, StyleSheet, View, type AccessibilityActionEvent, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  LayoutAnimationConfig,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  type EntryExitAnimationFunction,
  type SharedValue,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion, typeScale } from '@bilursag/solidui-tokens';
import { Button, type IconComponent } from './button.js';
import { useField } from './input.js';
import { Text } from './text.js';
import { useHint } from './hint.js';

export interface QuantityStepperProps extends Omit<ViewProps, 'children'> {
  /** Controlled value. Pair it with `onValueChange`. */
  value?: number;
  /** Starting value when uncontrolled. Defaults to `min`. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Lowest value (0 by default). */
  min?: number;
  /** Highest value (no limit by default). */
  max?: number;
  /** How much each press adds or removes (1 by default). */
  step?: number;
  size?: 'sm' | 'md';
  /** Button style. Use `surface` on gray backgrounds (a muted card), where `secondary` blends in. */
  variant?: 'secondary' | 'surface';
  disabled?: boolean;
  /** Name read by screen readers for the whole control: the surrounding Field's label, else "Quantity". */
  accessibilityLabel?: string;
  /** Name of the − button on the web (“Decrease” by default). */
  decrementLabel?: string;
  /** Name of the + button on the web (“Increase” by default). */
  incrementLabel?: string;
  /** Replaces the − icon. */
  decrementIcon?: IconComponent;
  /** Replaces the + icon. */
  incrementIcon?: IconComponent;
  /** Selection tick on each change and a warning buzz at a limit (on by default). */
  haptics?: boolean;
  className?: string;
}

const numberVariant = { sm: 'heading', md: 'title' } as const;
const buttonSize = { sm: 'icon-sm', md: 'icon' } as const;

/**
 * − value + control. The number rolls up when it grows and down when it
 * shrinks. At a limit the button looks disabled but still answers: the number
 * gives a short shake with a warning buzz, so it is clear why it does not change.
 * Screen readers get one "adjustable" element (swipe up/down to change it). On the
 * web, as in @bilursag/solidui-react, it is a named group of two labelled buttons
 * and a number that is announced when it changes.
 * Every motion turns instant with the system's Reduce Motion setting.
 */
export function QuantityStepper({
  value: valueProp,
  defaultValue,
  onValueChange,
  min = 0,
  max = Infinity,
  step = 1,
  size = 'md',
  variant = 'secondary',
  disabled = false,
  accessibilityLabel,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
  decrementIcon = MinusIcon,
  incrementIcon = PlusIcon,
  haptics = true,
  className,
  style,
  ...props
}: QuantityStepperProps) {
  const field = useField();
  const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);
  const [inner, setInner] = React.useState(() => clamp(defaultValue ?? min, min, max));
  const value = valueProp ?? inner;
  const atMin = value <= min;
  const atMax = value >= max;

  const type = typeScale[numberVariant[size]];
  const distance = type.lineHeight * 0.7;
  // Which way the number rolls, read by the entering/exiting worklets on the UI thread.
  const dir = useSharedValue(1);
  const rollIn = React.useMemo(() => makeRollIn(dir, distance), [dir, distance]);
  const rollOut = React.useMemo(() => makeRollOut(dir, distance), [dir, distance]);

  // Direction of the last change, worked out while rendering, so a controlled
  // value changed from outside rolls the right way too.
  const [shown, setShown] = React.useState({ value, dir: 1 });
  if (shown.value !== value) setShown({ value, dir: value > shown.value ? 1 : -1 });
  React.useLayoutEffect(() => {
    dir.value = shown.dir;
  }, [shown, dir]);

  // Reanimated on the web only runs its preset layout animations: there the new
  // number slides in from the right side and the old one just goes (the exit is
  // fixed when it mounts, so it could leave the wrong way after a reversal).
  const entering = isWeb ? (shown.dir > 0 ? FadeInDown : FadeInUp).duration(FADE) : rollIn;
  const exiting = isWeb ? undefined : rollOut;

  const shakeX = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shakeX.value }] }));

  const change = (direction: 1 | -1) => {
    if (disabled) return;
    if (direction < 0 ? atMin : atMax) {
      shakeX.value = withSequence(
        ...[-4, 4, -3, 3, 0].map((x, i) => withTiming(x, { duration: i === 0 ? 40 : 65 })),
      );
      if (haptics) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
      return;
    }
    const next = clamp(value + direction * step, min, max);
    dir.value = direction;
    if (haptics) Haptics.selectionAsync().catch(() => {});
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  const onAccessibilityAction = (e: AccessibilityActionEvent) => {
    if (e.nativeEvent.actionName === 'increment') change(1);
    if (e.nativeEvent.actionName === 'decrement') change(-1);
  };

  const digits = String(Number.isFinite(max) ? Math.max(max, value) : Math.max(value, 99)).length;

  return (
    <View
      accessibilityLabel={accessibilityLabel ?? field?.label ?? 'Quantity'}
      {...hintProps}
      aria-disabled={disabled}
      {...(isWeb
        ? { role: 'group' as const }
        : {
            accessible: true,
            accessibilityRole: 'adjustable' as const,
            'aria-valuemin': Number.isFinite(min) ? min : undefined,
            'aria-valuemax': Number.isFinite(max) ? max : undefined,
            'aria-valuenow': value,
            'aria-valuetext': String(value),
            accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }],
            onAccessibilityAction,
          })}
      className={className}
      style={[styles.row, style]}
      {...props}
    >
      <Button
        variant={variant}
        size={buttonSize[size]}
        icon={decrementIcon}
        haptics={false}
        disabled={disabled}
        className={atMin && !disabled ? 'opacity-45' : undefined}
        onPress={() => change(-1)}
        {...(isWeb ? { accessibilityLabel: decrementLabel } : { 'aria-hidden': true })}
      />
      <Animated.View
        aria-live={isWeb ? 'polite' : undefined}
        style={[
          styles.number,
          { height: type.lineHeight, minWidth: (digits + 0.5) * type.size * 0.62, opacity: disabled ? 0.45 : 1 },
          shakeStyle,
        ]}
      >
        <LayoutAnimationConfig skipEntering>
          <Animated.View key={value} entering={entering} exiting={exiting} style={styles.digit}>
            <Text variant={numberVariant[size]} family="rounded" weight="semibold" style={styles.tabular}>
              {value}
            </Text>
          </Animated.View>
        </LayoutAnimationConfig>
      </Animated.View>
      <Button
        variant={variant}
        size={buttonSize[size]}
        icon={incrementIcon}
        haptics={false}
        disabled={disabled}
        className={atMax && !disabled ? 'opacity-45' : undefined}
        onPress={() => change(1)}
        {...(isWeb ? { accessibilityLabel: incrementLabel } : { 'aria-hidden': true })}
      />
      {hintNode}
    </View>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

const FADE = motion.durationFade;
const isWeb = Platform.OS === 'web';
const EASE = Easing.bezier(0.2, 0, 0, 1);

function makeRollIn(dir: SharedValue<number>, distance: number): EntryExitAnimationFunction {
  return () => {
    'worklet';
    return {
      initialValues: { opacity: 0, transform: [{ translateY: dir.value * distance }] },
      animations: {
        opacity: withTiming(1, { duration: FADE, easing: EASE }),
        transform: [{ translateY: withTiming(0, { duration: FADE, easing: EASE }) }],
      },
    };
  };
}

function makeRollOut(dir: SharedValue<number>, distance: number): EntryExitAnimationFunction {
  return () => {
    'worklet';
    return {
      initialValues: { opacity: 1, transform: [{ translateY: 0 }] },
      animations: {
        opacity: withTiming(0, { duration: FADE, easing: EASE }),
        transform: [{ translateY: withTiming(-dir.value * distance, { duration: FADE, easing: EASE }) }],
      },
    };
  };
}

function MinusIcon({ size = 18, color }: { size?: number; color?: string }) {
  return <View style={{ width: size * 0.75, height: 2, borderRadius: 1, backgroundColor: color }} />;
}

function PlusIcon({ size = 18, color }: { size?: number; color?: string }) {
  const bar = size * 0.75;
  return (
    <View style={{ width: bar, height: bar, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: bar, height: 2, borderRadius: 1, backgroundColor: color }} />
      <View style={{ position: 'absolute', width: 2, height: bar, borderRadius: 1, backgroundColor: color }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  number: { overflow: 'hidden' },
  digit: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  tabular: { fontVariant: ['tabular-nums'] },
});
