import * as React from 'react';
import { View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from './theme.js';

const sizes = { sm: { px: 16, border: 2 }, md: { px: 20, border: 2 }, lg: { px: 32, border: 3 } } as const;

export interface SpinnerProps extends Omit<ViewProps, 'style'> {
  /** 16, 20 (default) or 32 px. */
  size?: keyof typeof sizes;
  /** The ring's color. Default the secondary text color (ink-2). */
  color?: string;
  /**
   * What screen readers announce; translate it here. Default "Loading".
   * null makes it decorative, for when nearby text already says it.
   */
  label?: string | null;
  style?: StyleProp<ViewStyle>;
  className?: string;
}

/**
 * A spinning ring for work in progress, the same as on the web (Button's `loading`
 * uses it). Reach for Skeleton instead when you know the shape of what's coming.
 * Under Reduce Motion it keeps turning, slower.
 */
export function Spinner({ size = 'md', color, label = 'Loading', style, className, ...props }: SpinnerProps) {
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const turn = useSharedValue(0);
  React.useEffect(() => {
    turn.value = 0;
    turn.value = withRepeat(withTiming(360, { duration: reduceMotion ? 1600 : 1000, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(turn);
  }, [turn, reduceMotion]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  const { px, border } = sizes[size];
  const ink = color ?? colors['ink-2'];
  const a11y =
    label === null
      ? ({ accessible: false, 'aria-hidden': true } as const)
      : ({ accessible: true, accessibilityRole: 'progressbar', accessibilityLabel: label, accessibilityState: { busy: true } } as const);
  // Animated.View takes no className (NativeWind skips animated components): the class goes on the outer View.
  return (
    <View className={className} style={[{ width: px, height: px }, style]} {...a11y} {...props}>
      <Animated.View
        style={[
          { width: px, height: px, borderRadius: px / 2, borderWidth: border, borderColor: ink, borderRightColor: 'transparent' },
          spin,
        ]}
      />
    </View>
  );
}
