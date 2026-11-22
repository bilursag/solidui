import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { cssInterop } from 'nativewind';

/** Joins classes, skipping falsy values. (No tailwind-merge on native: classes go in a fixed order.) */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Animatable Pressable that also takes className (NativeWind does not process
 * className on components made with Animated.createAnimatedComponent).
 */
export const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
cssInterop(AnimatedPressable, { className: 'style' });
