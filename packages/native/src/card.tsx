import * as React from 'react';
import { View, type PressableProps, type ViewProps } from 'react-native';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { motion } from '@bilursag/solidui-tokens';
import { AnimatedPressable, cx } from './lib.js';
import { Text, type TextProps } from './text.js';
import { useTheme } from './theme.js';

const CardVariantContext = React.createContext<'default' | 'muted' | 'brand'>('default');

const variantClass = { default: 'bg-surface', muted: 'bg-fill', brand: 'bg-brand' } as const;
const paddingClass = { none: '', sm: 'gap-3 p-4', md: 'gap-4 p-6', lg: 'gap-5 p-8' } as const;

export interface CardProps extends ViewProps {
  variant?: keyof typeof variantClass;
  padding?: keyof typeof paddingClass;
  /** When set, the card is pressable and gives on a spring. */
  onPress?: PressableProps['onPress'];
  accessibilityLabel?: string;
  className?: string;
}

/** Surface with a large radius and a soft shadow (no border). */
export function Card({ variant = 'default', padding = 'md', onPress, className, style, children, ...props }: CardProps) {
  const { shadows } = useTheme();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const classes = cx('overflow-hidden rounded-card', variantClass[variant], paddingClass[padding], className);
  const shadow = variant === 'default' ? { boxShadow: shadows.soft } : undefined;
  const body = <CardVariantContext.Provider value={variant}>{children}</CardVariantContext.Provider>;

  if (!onPress) {
    return (
      <View className={classes} style={[shadow, style]} {...props}>
        {body}
      </View>
    );
  }
  return (
    <AnimatedPressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.985, motion.spring); }}
      onPressOut={() => { scale.value = withSpring(1, motion.spring); }}
      className={classes}
      style={[animated, shadow, style as object]}
      {...props}
    >
      {body}
    </AnimatedPressable>
  );
}

export function CardHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('gap-1.5', className)} {...props} />;
}

export function CardTitle(props: Omit<TextProps, 'variant'>) {
  const variant = React.useContext(CardVariantContext);
  return <Text variant="heading" tone={variant === 'brand' ? 'on-brand' : 'ink'} accessibilityRole="header" {...props} />;
}

export function CardDescription({ className, ...props }: Omit<TextProps, 'variant'>) {
  const variant = React.useContext(CardVariantContext);
  return (
    <Text
      variant="body-sm"
      tone={variant === 'brand' ? 'on-brand' : 'ink-2'}
      className={cx(variant === 'brand' && 'opacity-80', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('gap-3', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('flex-row items-center gap-3 pt-2', className)} {...props} />;
}

/** Brand gradient (brand → brand-2) for headers and highlights. */
export function BrandGradient({ className, style, children, ...props }: ViewProps & { className?: string }) {
  const { gradients } = useTheme();
  return (
    <LinearGradient
      colors={gradients.brand}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}
