import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

const VariantContext = React.createContext<'plain' | 'fill'>('plain');

export interface EmptyProps extends ViewProps {
  /** plain (default): on whatever is behind it. fill: on the gray fill with large corners, to mark out an area. */
  variant?: 'plain' | 'fill';
  className?: string;
}

/**
 * What a list or a screen shows while it has nothing in it, the same as on the
 * web: an icon, a title that says what's missing, a line on what to do about it,
 * and the action that fixes it. Centered, with room around it.
 */
export function Empty({ variant = 'plain', className, ...props }: EmptyProps) {
  return (
    <VariantContext.Provider value={variant}>
      <View
        className={cx('w-full items-center justify-center gap-2 px-6 py-10', variant === 'fill' && 'rounded-card bg-fill', className)}
        {...props}
      />
    </VariantContext.Provider>
  );
}

export interface EmptyMediaProps extends ViewProps {
  /** An icon, drawn 28 px in a soft circle. */
  icon?: IconComponent;
  /** icon (default): the icon in a soft circle. default: your children as they are (an illustration, an avatar). */
  variant?: 'icon' | 'default';
  className?: string;
}

/** The icon or picture on top. */
export function EmptyMedia({ icon: Icon, variant = 'icon', className, children, ...props }: EmptyMediaProps) {
  const { colors } = useTheme();
  const on = React.useContext(VariantContext);
  if (variant === 'default') {
    return (
      <View className={cx('mb-2 items-center justify-center', className)} {...props}>
        {children}
      </View>
    );
  }
  return (
    <View
      aria-hidden
      className={cx('mb-2 h-14 w-14 items-center justify-center rounded-pill', on === 'fill' ? 'bg-surface' : 'bg-fill', className)}
      {...props}
    >
      {Icon ? <Icon size={28} color={colors['ink-2']} /> : children}
    </View>
  );
}

export interface EmptyTextProps {
  children: React.ReactNode;
  className?: string;
}

/** What's missing ("No orders yet"), in semibold. Screen readers reach it as a heading. */
export function EmptyTitle({ children, className }: EmptyTextProps) {
  return (
    <Text variant="heading" weight="semibold" accessibilityRole="header" className={cx('text-center', className)}>
      {children}
    </Text>
  );
}

/** A line or two on why it's empty or what to do. */
export function EmptyDescription({ children, className }: EmptyTextProps) {
  return (
    <Text variant="body-sm" weight="medium" tone="ink-2" className={cx('max-w-sm text-center', className)}>
      {children}
    </Text>
  );
}

/** The buttons that fix it, centered under the text (sm Buttons fit best). */
export function EmptyActions({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('mt-4 flex-row flex-wrap justify-center gap-2', className)} {...props} />;
}
