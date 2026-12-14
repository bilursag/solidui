import * as React from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { useField, useFieldInvalid } from './input.js';
import { useTheme } from './theme.js';
import { useHint } from './hint.js';

// Track width and height, thumb and pressed-thumb width (px). The thumb sits 3 px from the edge.
const dims = {
  sm: { w: 40, h: 24, thumb: 18, press: 22 },
  md: { w: 52, h: 32, thumb: 26, press: 31 },
} as const;
const PAD = 3;
/** Touch target of at least 44 px tall. */
const TARGET = 44;

export interface SwitchProps extends Omit<PressableProps, 'children' | 'style' | 'onPress'> {
  /** Controlled state. Pair it with `onCheckedChange`. */
  checked?: boolean;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Track of 40×24 (sm) or 52×32 px (md). */
  size?: keyof typeof dims;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** Outer layout (margins, alignment). */
  style?: StyleProp<ViewStyle>;
  className?: string;
}

/**
 * On/off control. The thumb slides on the spring and stretches a little while
 * pressed; the track fades between gray (ink-3) and the brand. The thumb is
 * on-brand in both states, so it reads on any brand color. Inside <Field> the
 * field's label is read out; otherwise pass accessibilityLabel.
 */
export function Switch({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  size = 'md',
  invalid,
  haptics = true,
  disabled,
  style,
  className,
  onPressIn,
  onPressOut,
  ...props
}: SwitchProps) {
  const field = useField();
  const { colors, shadows } = useTheme();
  const [inner, setInner] = React.useState(defaultChecked);
  const checked = checkedProp ?? inner;
  const isInvalid = useFieldInvalid(invalid);
  const d = dims[size];

  // Position rides the spring (it overshoots a little); color fades, so it never overshoots.
  const position = useSharedValue(checked ? 1 : 0);
  const tone = useSharedValue(checked ? 1 : 0);
  const pressed = useSharedValue(0);
  React.useEffect(() => {
    position.value = withSpring(checked ? 1 : 0, motion.spring);
    tone.value = withTiming(checked ? 1 : 0, { duration: motion.durationFast });
  }, [checked, position, tone]);

  const off = colors['ink-3'];
  const on = colors.brand;
  const trackStyle = useAnimatedStyle(
    () => ({ backgroundColor: interpolateColor(tone.value, [0, 1], [off, on]) }),
    [off, on],
  );
  const thumbStyle = useAnimatedStyle(() => {
    const width = d.thumb + (d.press - d.thumb) * pressed.value;
    return { width, transform: [{ translateX: position.value * (d.w - PAD * 2 - width) }] };
  }, [d]);

  const slop = Math.max(0, (TARGET - d.h) / 2);
  const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);

  // Animated views take plain styles: NativeWind drops the classes of an element
  // whose style array also holds a Reanimated animated style.
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={props.accessibilityLabel ?? field?.label}
      {...hintProps}
      aria-checked={checked}
      aria-disabled={!!disabled}
      aria-invalid={isInvalid || undefined}
      disabled={disabled}
      hitSlop={{ top: slop, bottom: slop, left: 4, right: 4 }}
      onPress={() => {
        if (haptics) Haptics.selectionAsync().catch(() => {});
        if (checkedProp === undefined) setInner(!checked);
        onCheckedChange?.(!checked);
      }}
      onPressIn={(e) => {
        pressed.value = withSpring(1, motion.spring);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = withSpring(0, motion.spring);
        onPressOut?.(e);
      }}
      className={cx('self-start', disabled && 'opacity-45', className)}
      style={style}
      {...props}
    >
      <Animated.View
        style={[
          {
            width: d.w,
            height: d.h,
            borderRadius: d.h / 2,
            padding: PAD,
            flexDirection: 'row',
            alignItems: 'center',
          },
          isInvalid && { outlineWidth: 2, outlineOffset: 2, outlineColor: colors.danger, outlineStyle: 'solid' },
          trackStyle,
        ]}
      >
        <Animated.View
          style={[
            { height: d.thumb, borderRadius: d.thumb / 2, backgroundColor: colors['on-brand'], boxShadow: shadows.raised },
            thumbStyle,
          ]}
        />
      </Animated.View>
      {hintNode}
    </Pressable>
  );
}
