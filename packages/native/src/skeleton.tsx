import * as React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { typeScale } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { useTheme } from './theme.js';

const shapeClass = { rounded: 'rounded-item', pill: 'rounded-pill', circle: 'rounded-full' } as const;

export interface SkeletonProps extends ViewProps {
  /** rounded: 10 px corners (default), for cards and images. pill: text lines, buttons. circle: avatars. */
  shape?: keyof typeof shapeClass;
  className?: string;
}

/**
 * A gray placeholder in the shape of content that's still loading. Size it with
 * classes (h-4 w-40, size-10). It pulses softly, holds still under Reduce Motion,
 * and is hidden from screen readers: set accessibilityState={{ busy: true }} on the
 * region that's loading instead.
 */
export function Skeleton({ shape = 'rounded', className, children, ...props }: SkeletonProps) {
  const { colors } = useTheme();
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);
  React.useEffect(() => {
    if (reduceMotion) return;
    // The web's sui-pulse: 1.6 s there and back, down to 60 %.
    opacity.value = withRepeat(withTiming(0.6, { duration: 800, easing: Easing.inOut(Easing.ease) }), -1, true);
    return () => {
      cancelAnimation(opacity);
      opacity.value = 1;
    };
  }, [opacity, reduceMotion]);
  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));
  // The fill is an animated layer inside: Animated.View takes no className, the outer View does.
  return (
    <View
      className={cx('overflow-hidden', shapeClass[shape], className)}
      aria-hidden
      {...props}
    >
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: colors['fill-strong'] }, pulse]} />
      {children}
    </View>
  );
}

export interface SkeletonTextProps extends ViewProps {
  /** How many lines. Default 3; the last one is shorter, like the end of a paragraph. */
  lines?: number;
  className?: string;
}

const lineHeight = typeScale.body.lineHeight;
const barHeight = Math.round(typeScale.body.size * 0.6);

/** A paragraph's worth of lines, each as tall as a line of body text, so it takes the space the text will. */
export function SkeletonText({ lines = 3, className, ...props }: SkeletonTextProps) {
  return (
    <View className={className} aria-hidden {...props}>
      {Array.from({ length: lines }, (_, i) => (
        <View key={i} style={{ height: lineHeight, justifyContent: 'center' }}>
          <Skeleton shape="pill" style={{ height: barHeight, width: lines > 1 && i === lines - 1 ? '60%' : '100%' }} />
        </View>
      ))}
    </View>
  );
}
