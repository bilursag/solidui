import * as React from 'react';
import { Pressable, Text as RNText, View, type PressableProps } from 'react-native';
import { currentPageProps, cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

const sizeClass = { sm: 'h-control-xs px-3', md: 'min-h-11 px-3 py-2' } as const;
const iconSize = { sm: 16, md: 20 } as const;
const labelVariant = { sm: 'label', md: 'body' } as const;

/**
 * Set by the Navbar: the size NavItems take when they don't set one (sm in the
 * bar, md in the menu drawer), and what to do after a press (close the drawer).
 * Internal; not exported from the package.
 */
export const NavItemContext = React.createContext<{ size?: 'sm' | 'md'; onNavigate?: () => void }>({});

export interface NavItemProps extends Omit<PressableProps, 'children'> {
  /** The label. */
  children: string;
  /** The current screen: gray fill, semibold, and selected for screen readers. */
  active?: boolean;
  /** An icon before the label. */
  icon?: IconComponent;
  /** A count or short text on the right (unread messages, "New"). A number or string becomes a small pill; an element is shown as is. */
  badge?: React.ReactNode;
  /** 36 px tall for a row of tabs-like links (sm), or 44 px for a menu or a drawer (md, default). */
  size?: keyof typeof sizeClass;
  /** rounded: corners of 10 px (default). pill: fully round ends. */
  shape?: 'rounded' | 'pill';
  className?: string;
}

/**
 * A link in a navigation: an icon, the label and an optional count. The current
 * screen sits on the gray fill in semibold. With Expo Router, wrap it in
 * <Link href="/inbox" asChild>: it forwards the press. Same look as @bilursag/solidui-react.
 */
export type NavItemRef = React.ComponentRef<typeof Pressable>;

export const NavItem: React.ForwardRefExoticComponent<NavItemProps & React.RefAttributes<NavItemRef>> = React.forwardRef<
  NavItemRef,
  NavItemProps
>(
  ({ children, active, icon: Icon, badge, size: sizeProp, shape = 'rounded', disabled, className, onPress, ...props }, ref) => {
    const { colors } = useTheme();
    const ctx = React.useContext(NavItemContext);
    const size = sizeProp ?? ctx.size ?? 'md';
    const showBadge = badge !== undefined && badge !== null && badge !== false;
    return (
      <Pressable
        ref={ref}
        accessibilityRole="link"
        aria-disabled={!!disabled}
        {...currentPageProps(!!active)}
        disabled={disabled}
        onPress={(e) => {
          onPress?.(e);
          ctx.onNavigate?.();
        }}
        className={cx(
          'flex-row items-center gap-2.5',
          sizeClass[size],
          shape === 'pill' ? 'rounded-pill' : 'rounded-item',
          active ? 'bg-fill active:bg-fill-press' : 'active:bg-fill',
          disabled && 'opacity-45',
          className,
        )}
        {...props}
      >
        {Icon && <Icon size={iconSize[size]} color={active ? colors.ink : colors['ink-3']} />}
        <Text
          variant={labelVariant[size]}
          weight={active ? 'semibold' : 'medium'}
          tone={active ? 'ink' : 'ink-2'}
          numberOfLines={1}
          className="flex-shrink"
        >
          {children}
        </Text>
        {showBadge &&
          (typeof badge === 'string' || typeof badge === 'number' ? (
            <View className="ml-auto h-5 min-w-5 items-center justify-center rounded-pill bg-brand-tint px-1.5">
              <RNText className="font-rounded-semibold text-micro text-brand-ink">{badge}</RNText>
            </View>
          ) : (
            <View className="ml-auto">{badge}</View>
          ))}
      </Pressable>
    );
  },
);
NavItem.displayName = 'NavItem';
