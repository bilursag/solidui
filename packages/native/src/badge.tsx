import * as React from 'react';
import { Text as RNText, View, type ViewProps } from 'react-native';
import { cx } from './lib.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

// Same variants as @bilursag/solidui-react's Badge. For states use success, warning,
// danger or brand (tint + ink), never raw colors, so light and dark both work.
const variantClass = {
  default: 'bg-brand border-transparent',
  secondary: 'bg-fill border-transparent',
  outline: 'bg-transparent border-line',
  brand: 'bg-brand-tint border-transparent',
  success: 'bg-success-tint border-transparent',
  warning: 'bg-warning-tint border-transparent',
  destructive: 'bg-danger-tint border-transparent',
  danger: 'bg-danger-tint border-transparent',
} as const;

const textClass = {
  default: 'text-on-brand',
  secondary: 'text-ink-2',
  outline: 'text-ink-2',
  brand: 'text-brand-ink',
  success: 'text-success-ink',
  warning: 'text-warning-ink',
  destructive: 'text-danger-ink',
  danger: 'text-danger-ink',
} as const;

const iconColor = {
  default: 'on-brand',
  secondary: 'ink-2',
  outline: 'ink-2',
  brand: 'brand-ink',
  success: 'success-ink',
  warning: 'warning-ink',
  destructive: 'danger-ink',
  danger: 'danger-ink',
} as const;

export interface BadgeProps extends ViewProps {
  variant?: keyof typeof variantClass;
  icon?: IconComponent;
  children: React.ReactNode;
  className?: string;
}

/** Pill label (12 px, semibold), same as on the web. */
export function Badge({ variant = 'default', icon: Icon, children, className, ...props }: BadgeProps) {
  const { colors } = useTheme();
  return (
    <View
      className={cx('flex-row items-center gap-1 self-start rounded-pill border px-2.5 py-0.5', variantClass[variant], className)}
      {...props}
    >
      {Icon && <Icon size={12} color={colors[iconColor[variant]]} />}
      {/* Plain RNText: a single size class (text-xs) + leading, without competing with <Text>'s variants. */}
      <RNText className={cx('font-rounded-semibold text-xs leading-5', textClass[variant])} numberOfLines={1}>
        {children}
      </RNText>
    </View>
  );
}
