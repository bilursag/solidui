import * as React from 'react';
import { Pressable, View, type PressableProps, type ViewProps } from 'react-native';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

/**
 * Where the current screen sits: Home › Orders › #1042. The same parts as
 * @bilursag/solidui-react; links take onPress (with Expo Router, wrap one in
 * <Link href="/" asChild>: it forwards the press). The last item is the current
 * screen, announced as selected.
 */
export function Breadcrumb({ accessibilityLabel = 'Breadcrumb', ...props }: ViewProps) {
  return <View role="navigation" accessibilityLabel={accessibilityLabel} {...props} />;
}

/** The row of items and separators. It wraps onto more lines when it has to. */
export function BreadcrumbList({ className, ...props }: ViewProps & { className?: string }) {
  return <View role="list" className={cx('-mx-1.5 flex-row flex-wrap items-center gap-0.5', className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: ViewProps & { className?: string }) {
  return <View role="listitem" className={cx('min-w-0 flex-shrink flex-row items-center', className)} {...props} />;
}

export interface BreadcrumbLinkProps extends Omit<PressableProps, 'children'> {
  /** The level's name. */
  children: string;
  /** An icon before the label. */
  icon?: IconComponent;
  className?: string;
}

export type BreadcrumbLinkRef = React.ComponentRef<typeof Pressable>;

/** A level above the current screen. Long labels end in an ellipsis. */
export const BreadcrumbLink: React.ForwardRefExoticComponent<BreadcrumbLinkProps & React.RefAttributes<BreadcrumbLinkRef>> =
  React.forwardRef<BreadcrumbLinkRef, BreadcrumbLinkProps>(({ children, icon: Icon, className, ...props }, ref) => {
    const { colors } = useTheme();
    return (
      <Pressable
        ref={ref}
        accessibilityRole="link"
        className={cx('max-w-64 flex-row items-center gap-1.5 rounded-pill px-1.5 py-1 active:bg-fill', className)}
        {...props}
      >
        {Icon && <Icon size={16} color={colors['ink-2']} />}
        <Text variant="body-sm" weight="medium" tone="ink-2" numberOfLines={1} className="flex-shrink">
          {children}
        </Text>
      </Pressable>
    );
  });
BreadcrumbLink.displayName = 'BreadcrumbLink';

/** The current screen: the last item, in ink and semibold, not a link. */
export function BreadcrumbPage({ children, className }: { children: string; className?: string }) {
  return (
    <View
      accessible
      accessibilityState={{ selected: true }}
      aria-selected
      className={cx('max-w-64 flex-shrink rounded-pill px-1.5 py-1', className)}
    >
      <Text variant="body-sm" weight="semibold" numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}

/** Between two items: a chevron by default, or your own text ("/", "·"). Hidden from screen readers. */
export function BreadcrumbSeparator({ children }: { children?: string }) {
  const { colors } = useTheme();
  return (
    <View aria-hidden className="h-4 min-w-3.5 items-center justify-center">
      {children ? (
        <Text variant="body-sm" tone="ink-3">
          {children}
        </Text>
      ) : (
        <View
          style={{
            width: 6,
            height: 6,
            borderRightWidth: 1.75,
            borderTopWidth: 1.75,
            borderColor: colors['ink-3'],
            transform: [{ translateX: -1 }, { rotate: '45deg' }],
          }}
        />
      )}
    </View>
  );
}

export interface BreadcrumbEllipsisProps extends Omit<PressableProps, 'children'> {
  /** Its name for screen readers; translate it here. Default "More pages". */
  accessibilityLabel?: string;
}

/** Stands in for the levels left out of a long trail. Open a DropdownMenu or a sheet from its onPress. */
export function BreadcrumbEllipsis({ accessibilityLabel = 'More pages', className, ...props }: BreadcrumbEllipsisProps & { className?: string }) {
  const { colors } = useTheme();
  const dot = <View style={{ width: 3.5, height: 3.5, borderRadius: 2, backgroundColor: colors['ink-2'] }} />;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      className={cx('h-7 w-7 flex-row items-center justify-center gap-[3px] rounded-pill active:bg-fill', className)}
      {...props}
    >
      {dot}
      {dot}
      {dot}
    </Pressable>
  );
}
