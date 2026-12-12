import * as React from 'react';
import { Pressable, View, type ViewProps } from 'react-native';
import type { Palette } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

type Variant = 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'destructive';

// The tint, and the mark's colors: a filled circle in the ink color with the glyph cut out in the tint.
const looks: Record<Variant, { bg: string; mark: keyof Palette; glyph: keyof Palette; kind: 'info' | 'tick' | 'bang' }> = {
  default: { bg: 'bg-fill', mark: 'ink-2', glyph: 'fill', kind: 'info' },
  brand: { bg: 'bg-brand-tint', mark: 'brand-ink', glyph: 'brand-tint', kind: 'info' },
  success: { bg: 'bg-success-tint', mark: 'success-ink', glyph: 'success-tint', kind: 'tick' },
  warning: { bg: 'bg-warning-tint', mark: 'warning-ink', glyph: 'warning-tint', kind: 'bang' },
  danger: { bg: 'bg-danger-tint', mark: 'danger-ink', glyph: 'danger-tint', kind: 'bang' },
  destructive: { bg: 'bg-danger-tint', mark: 'danger-ink', glyph: 'danger-tint', kind: 'bang' },
};

/** The variant's mark, 20 px: a circle with an i, a tick or a !, drawn with Views. */
function Mark({ variant }: { variant: Variant }) {
  const { colors } = useTheme();
  const look = looks[variant];
  const glyph = colors[look.glyph];
  const bar = (h: number) => <View style={{ width: 2.25, height: h, borderRadius: 2, backgroundColor: glyph }} />;
  return (
    <View
      style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: colors[look.mark], alignItems: 'center', justifyContent: 'center' }}
    >
      {look.kind === 'tick' ? (
        <View
          style={{
            width: 5,
            height: 9,
            borderRightWidth: 2.25,
            borderBottomWidth: 2.25,
            borderColor: glyph,
            transform: [{ translateY: -1 }, { rotate: '45deg' }],
          }}
        />
      ) : look.kind === 'bang' ? (
        <View style={{ alignItems: 'center', gap: 2 }}>
          {bar(6.5)}
          {bar(2.25)}
        </View>
      ) : (
        <View style={{ alignItems: 'center', gap: 2 }}>
          {bar(2.25)}
          {bar(6.5)}
        </View>
      )}
    </View>
  );
}

export interface AlertProps extends ViewProps {
  /** The tint and the mark. Default `default`. */
  variant?: Variant;
  /** Your own icon instead of the variant's mark, or null for none. */
  icon?: IconComponent | null;
  /** Shows a close button in the corner that calls this. */
  onDismiss?: () => void;
  /** The close button's name for screen readers; translate it here. Default "Dismiss". */
  dismissLabel?: string;
  className?: string;
}

/**
 * A message that stays on the screen, the same as on the web: tinted with its
 * variant's color and its mark in front. Danger alerts are read at once when
 * they appear (an assertive live region on Android); the rest politely.
 */
export function Alert({ variant = 'default', icon: Icon, onDismiss, dismissLabel = 'Dismiss', className, children, ...props }: AlertProps) {
  const { colors } = useTheme();
  const look = looks[variant];
  const danger = variant === 'danger' || variant === 'destructive';
  return (
    <View
      role={danger ? 'alert' : undefined}
      accessibilityLiveRegion={danger ? 'assertive' : 'polite'}
      className={cx('w-full flex-row gap-3 rounded-row p-4', look.bg, onDismiss && 'pr-12', className)}
      {...props}
    >
      {Icon !== null && (
        // 24 px tall: the first line of the title, so the mark sits centered on it.
        <View className="h-6 justify-center" aria-hidden>
          {Icon ? <Icon size={20} color={colors['ink-2']} /> : <Mark variant={variant} />}
        </View>
      )}
      <View className="min-w-0 flex-1 gap-1">{children}</View>
      {onDismiss && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={dismissLabel}
          hitSlop={6}
          onPress={onDismiss}
          className="absolute right-2.5 top-2.5 h-8 w-8 items-center justify-center rounded-pill active:bg-fill-press"
        >
          <View style={{ position: 'absolute', width: 14, height: 2.25, borderRadius: 2, backgroundColor: colors['ink-2'], transform: [{ rotate: '45deg' }] }} />
          <View style={{ position: 'absolute', width: 14, height: 2.25, borderRadius: 2, backgroundColor: colors['ink-2'], transform: [{ rotate: '-45deg' }] }} />
        </Pressable>
      )}
    </View>
  );
}

export interface AlertTextProps {
  children: React.ReactNode;
  className?: string;
}

/** The alert's title, in semibold. */
export function AlertTitle({ children, className }: AlertTextProps) {
  return (
    <Text variant="body" weight="semibold" className={className}>
      {children}
    </Text>
  );
}

export function AlertDescription({ children, className }: AlertTextProps) {
  return (
    <Text variant="body-sm" weight="medium" tone="ink-2" className={className}>
      {children}
    </Text>
  );
}

/** A row of buttons under the description (xs or sm Buttons fit best). */
export function AlertActions({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('mt-2 flex-row flex-wrap gap-2', className)} {...props} />;
}
