import * as React from 'react';
import { Platform, Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Spinner } from './spinner.js';
import { Text, type TextTone } from './text.js';
import { useTheme } from './theme.js';

/** Compatible icons: phosphor-react-native, lucide-react-native, etc. (they take size and color). */
export type IconComponent = React.ComponentType<{ size?: number; color?: string }>;

const variantClass = {
  primary: 'bg-brand active:bg-brand-press',
  secondary: 'bg-fill active:bg-fill-press',
  surface: 'bg-surface active:bg-surface-press',
  tinted: 'bg-brand-tint active:bg-brand-tint-press',
  ghost: 'bg-transparent active:bg-fill-press',
  destructive: 'bg-danger active:bg-danger-hover',
  link: 'bg-transparent',
} as const;

const variantTone: Record<keyof typeof variantClass, TextTone> = {
  primary: 'on-brand',
  secondary: 'ink',
  surface: 'ink',
  tinted: 'brand',
  ghost: 'ink',
  destructive: 'on-danger',
  link: 'brand',
};

const toneToken = { 'on-brand': 'on-brand', 'on-danger': 'on-danger', brand: 'brand-ink', ink: 'ink' } as const;

const sizeClass = {
  xs: 'h-control-xs px-3.5 gap-1.5',
  sm: 'h-control-sm px-5 gap-2',
  md: 'h-control-md px-6 gap-2',
  lg: 'h-control-lg px-7 gap-2',
  icon: 'h-control-md w-control-md',
  'icon-sm': 'h-control-sm w-control-sm',
} as const;

/** shape="rounded": the corner radius grows with the size, so every size looks like the same shape. */
const roundedClass = {
  xs: 'rounded-item',
  sm: 'rounded-item',
  'icon-sm': 'rounded-item',
  md: 'rounded-row',
  lg: 'rounded-row',
  icon: 'rounded-row',
} as const;

const iconSize = { xs: 14, sm: 16, md: 18, lg: 20, icon: 20, 'icon-sm': 18 } as const;
// Text variant per size (not an extra class: without tailwind-merge it does not reliably win).
const labelVariant = { xs: 'label', sm: 'body-sm', md: 'button', lg: 'button', icon: 'button', 'icon-sm': 'button' } as const;

const isTextLike = (node: React.ReactNode): node is string | number =>
  typeof node === 'string' || typeof node === 'number';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Outer layout of the button (margins, flex, width). No Pressable function form. `className` styles the button itself. */
  style?: StyleProp<ViewStyle>;
  variant?: keyof typeof variantClass;
  size?: keyof typeof sizeClass;
  /** pill (default): fully round ends. rounded: rounded corners (a square with size="icon"). */
  shape?: 'pill' | 'rounded';
  /** Takes the full available width. */
  block?: boolean;
  /** Spinner + disabled, without changing the width. The label fades out as the spinner grows in. */
  loading?: boolean;
  leftIcon?: IconComponent;
  rightIcon?: IconComponent;
  /** Button text; for icon-only buttons use `icon` + accessibilityLabel. */
  children?: React.ReactNode;
  icon?: IconComponent;
  /** Light haptic tap on press (on by default). */
  haptics?: boolean;
  className?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  block,
  loading,
  disabled,
  leftIcon: Left,
  rightIcon: Right,
  icon: IconOnly,
  children,
  haptics = true,
  className,
  style,
  onPressIn,
  onPressOut,
  ...props
}: ButtonProps) {
  const { colors, shadows } = useTheme();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  // The label fades out while the spinner grows in (and back), instead of a hard swap.
  const labelOpacity = useSharedValue(loading ? 0 : 1);
  React.useEffect(() => {
    labelOpacity.value = withTiming(loading ? 0 : 1, { duration: motion.durationFast });
  }, [loading, labelOpacity]);
  const labelStyle = useAnimatedStyle(() => ({ opacity: labelOpacity.value }));
  const isIcon = size === 'icon' || size === 'icon-sm';
  const pressTo = isIcon ? motion.pressScale.icon : motion.pressScale.pill;
  const tone = variantTone[variant];
  const toneColor = colors[toneToken[tone as keyof typeof toneToken]];
  const isDisabled = disabled || loading;

  // `Pay {total}` arrives as an array ['Pay ', 1500]: any loose text must go
  // inside <Text> or React Native throws "Text strings must be rendered within a <Text>".
  const items = React.Children.toArray(children);
  const label = (content: React.ReactNode, key?: React.Key) => (
    <Text key={key} variant={labelVariant[size]} weight="semibold" tone={tone} numberOfLines={1}>
      {content}
    </Text>
  );
  const content =
    items.length === 0
      ? null
      : items.every(isTextLike)
        ? label(children)
        : items.map((item, i) => (isTextLike(item) ? label(item, `t${i}`) : item));

  // The press scale lives on an outer Animated.View: NativeWind drops every class of
  // an element whose style array also holds a Reanimated animated style.
  return (
    <Animated.View style={[block ? styles.block : styles.inline, animated, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
        aria-busy={!!loading}
        disabled={isDisabled}
        onPressIn={(e) => {
          if (variant !== 'link') scale.value = withSpring(pressTo, motion.spring);
          if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          scale.value = withSpring(1, motion.spring);
          onPressOut?.(e);
        }}
        className={cx(
          'flex-row items-center justify-center',
          shape === 'rounded' ? roundedClass[size] : 'rounded-pill',
          variantClass[variant],
          variant === 'link' ? 'h-auto px-0' : sizeClass[size],
          isDisabled && !loading && 'opacity-45',
          className,
        )}
        style={variant === 'surface' ? { boxShadow: shadows.soft } : undefined}
        {...props}
      >
        <Animated.View style={[styles.label, labelStyle]}>
          {IconOnly && <IconOnly size={iconSize[size]} color={toneColor} />}
          {Left && <Left size={iconSize[size]} color={toneColor} />}
          {content}
          {Right && <Right size={iconSize[size]} color={toneColor} />}
        </Animated.View>
        {loading && (
          <Animated.View entering={popIn} exiting={fadeOut} style={styles.spinner}>
            <Spinner color={toneColor} label={null} />
          </Animated.View>
        )}
      </Pressable>
    </Animated.View>
  );
}

// Animated.View takes no className (NativeWind skips animated components), so plain styles here.
const styles = StyleSheet.create({
  block: { alignSelf: 'stretch' },
  inline: { alignSelf: 'center' },
  label: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  spinner: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
});

const FADE = motion.durationFade;
const SPRING = motion.spring;

/** Spinner entrance: grows from 60 % on the spring while it fades in. Instant with Reduce Motion. */
const growIn: EntryExitAnimationFunction = () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.6 }] },
    animations: { opacity: withTiming(1, { duration: FADE }), transform: [{ scale: withSpring(1, SPRING) }] },
  };
};
// Reanimated on the web only runs its preset layout animations.
const popIn = Platform.OS === 'web' ? FadeIn.duration(FADE) : growIn;
const fadeOut = FadeOut.duration(motion.durationFast);
