import * as React from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion, radius } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { useField, useFieldInvalid } from './input.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useHint } from './hint.js';

/** Box, checkmark and radio dot sizes (px). */
export const controlDims = {
  sm: { box: 20, mark: 14, dot: 8 },
  md: { box: 24, mark: 16, dot: 10 },
} as const;
export type ControlSize = keyof typeof controlDims;

/** Line height of the body text, so the box centers on the label's first line. */
const LABEL_LINE = 24;
const TARGET = 44;
const BORDER = 2;

/** What Checkbox and RadioGroupItem share, beyond their own state. */
export interface ControlProps extends Omit<PressableProps, 'children' | 'style' | 'onPress' | 'role'> {
  /** Text next to the box; the whole row is pressable. React Native has no <label>, so it lives here. */
  label?: string;
  /** Smaller second line under the label. */
  description?: string;
  /** Box of 20 (sm) or 24 px (md). */
  size?: ControlSize;
  /** Red border while off. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** Outer layout (margins, alignment). */
  style?: StyleProp<ViewStyle>;
  className?: string;
}

interface ControlRowProps extends ControlProps {
  kind: 'checkbox' | 'radio';
  /** Screen-reader state. */
  checked: boolean | 'mixed';
  /** Whether the box shows filled (on or mixed). */
  filled: boolean;
  shape: 'check' | 'circle';
  onActivate: () => void;
  /** The mark drawn inside the box, sized for `size`. */
  mark: React.ReactNode;
}

/**
 * A box (and optional label) that fills with the brand when on and gives on the
 * spring while pressed. Animated views take plain styles: NativeWind drops the
 * classes of an element whose style array also holds a Reanimated animated style.
 */
export function ControlRow({
  kind,
  checked,
  filled,
  shape,
  onActivate,
  mark,
  label,
  description,
  size = 'md',
  invalid,
  haptics = true,
  disabled,
  style,
  className,
  onPressIn,
  onPressOut,
  ...props
}: ControlRowProps) {
  const field = useField();
  const { colors } = useTheme();
  const d = controlDims[size];
  const isInvalid = useFieldInvalid(invalid);

  const tone = useSharedValue(filled ? 1 : 0);
  const pressed = useSharedValue(0);
  React.useEffect(() => {
    tone.value = withTiming(filled ? 1 : 0, { duration: motion.durationFast });
  }, [filled, tone]);

  const offBorder = isInvalid ? colors.danger : colors['ink-3'];
  const { surface, brand } = colors;
  const boxStyle = useAnimatedStyle(
    () => ({
      backgroundColor: interpolateColor(tone.value, [0, 1], [surface, brand]),
      borderColor: interpolateColor(tone.value, [0, 1], [offBorder, brand]),
      transform: [{ scale: 1 - (1 - motion.pressScale.icon) * pressed.value }],
    }),
    [surface, brand, offBorder],
  );

  const slop = label ? 0 : Math.max(0, (TARGET - d.box) / 2);
  const { hintProps, hintNode } = useHint(props.accessibilityHint ?? description ?? (kind === 'checkbox' ? field?.hint : undefined));

  return (
    <Pressable
      accessibilityRole={kind}
      // In a <Field>, a lone checkbox takes the field's label; radios leave it to their group.
      accessibilityLabel={props.accessibilityLabel ?? label ?? (kind === 'checkbox' ? field?.label : undefined)}
      {...hintProps}
      aria-checked={checked}
      aria-disabled={!!disabled}
      aria-invalid={isInvalid || undefined}
      disabled={disabled}
      hitSlop={slop}
      onPress={() => {
        if (haptics) Haptics.selectionAsync().catch(() => {});
        onActivate();
      }}
      onPressIn={(e) => {
        pressed.value = withSpring(1, motion.spring);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = withSpring(0, motion.spring);
        onPressOut?.(e);
      }}
      className={cx('flex-row items-start gap-3', !label && 'self-start', disabled && 'opacity-45', className)}
      style={style}
      {...props}
    >
      <Animated.View
        style={[
          {
            width: d.box,
            height: d.box,
            marginTop: label ? (LABEL_LINE - d.box) / 2 : 0,
            borderWidth: BORDER,
            borderRadius: shape === 'check' ? radius.check : d.box / 2,
            alignItems: 'center',
            justifyContent: 'center',
          },
          boxStyle,
        ]}
      >
        {mark}
      </Animated.View>
      {label ? (
        <View className="flex-1 gap-0.5">
          <Text variant="body" tone="ink">{label}</Text>
          {description ? <Text variant="caption" tone="ink-2">{description}</Text> : null}
        </View>
      ) : null}
      {hintNode}
    </Pressable>
  );
}

/** A spring from 0 to 1 that follows `on`. */
export function useSpringFlag(on: boolean) {
  const v = useSharedValue(on ? 1 : 0);
  React.useEffect(() => {
    v.value = withSpring(on ? 1 : 0, motion.spring);
  }, [on, v]);
  return v;
}
