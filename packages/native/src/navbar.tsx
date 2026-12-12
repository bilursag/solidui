import * as React from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions, type PressableProps, type ViewProps } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog.js';
import { NavItemContext } from './nav-item.js';

type Collapse = 'sm' | 'md' | 'lg';
/** Below this width the links fold into the menu. */
const collapseWidth: Record<Collapse, number> = { sm: 640, md: 768, lg: 1024 };

type NavbarCtx = {
  /** The links fit in the bar (the navbar is at least the collapse width). */
  wide: boolean;
  /** NavbarActions is there: it pushes itself and the menu button to the right. */
  hasActions: boolean;
  setHasActions: (has: boolean) => void;
};
const NavbarContext = React.createContext<NavbarCtx>({ wide: false, hasActions: false, setHasActions: () => {} });
/** Set inside the menu drawer: NavbarLinks turn into a column there. */
const MenuContext = React.createContext(false);

export interface NavbarProps extends ViewProps {
  /**
   * Below which width of the navbar the links fold into the menu:
   * 640 (sm), 768 (md, default) or 1024 px (lg). Phones always get the menu.
   */
  collapse?: Collapse;
  /** Leaves room for the status bar and the notch (on by default). Needs a SafeAreaProvider. */
  safeArea?: boolean;
  className?: string;
}

/**
 * The bar at the top of a screen: the brand, the links, the actions and, when
 * it's narrow, a menu button that opens a drawer with the links. It folds by its
 * own measured width. Same parts as @bilursag/solidui-react.
 *
 *   <Navbar>
 *     <NavbarBrand>Acme</NavbarBrand>
 *     <NavbarActions><Avatar size="sm" name="Ana Pérez" /></NavbarActions>
 *     <NavbarMenu>
 *       <NavbarLinks>
 *         <Link href="/orders" asChild><NavItem icon={ReceiptIcon}>Orders</NavItem></Link>
 *       </NavbarLinks>
 *     </NavbarMenu>
 *   </Navbar>
 */
export function Navbar({ collapse = 'md', safeArea = true, className, style, onLayout, children, ...props }: NavbarProps) {
  const insets = React.useContext(SafeAreaInsetsContext);
  const window = useWindowDimensions();
  const [width, setWidth] = React.useState<number | null>(null);
  const [hasActions, setHasActions] = React.useState(false);
  const wide = (width ?? window.width) >= collapseWidth[collapse];
  const ctx = React.useMemo(() => ({ wide, hasActions, setHasActions }), [wide, hasActions]);
  return (
    <NavbarContext.Provider value={ctx}>
      <View
        accessibilityRole="header"
        onLayout={(e) => {
          setWidth(e.nativeEvent.layout.width);
          onLayout?.(e);
        }}
        className={cx('bg-canvas', className)}
        style={[
          safeArea && {
            paddingTop: insets?.top ?? 0,
            paddingLeft: insets?.left ?? 0,
            paddingRight: insets?.right ?? 0,
          },
          style,
        ]}
        {...props}
      >
        <View className="h-14 flex-row items-center gap-2 px-4">{children}</View>
      </View>
    </NavbarContext.Provider>
  );
}

export interface NavbarBrandProps extends Omit<PressableProps, 'children'> {
  /** The name (a string is set in the title font) and, before it, a logo. */
  children: React.ReactNode;
  /** A logo or an icon before the name. */
  logo?: React.ReactNode;
  className?: string;
}

export type NavbarBrandRef = React.ComponentRef<typeof Pressable>;

/** The logo and the name. With Expo Router, wrap it in <Link href="/" asChild> to go home. */
export const NavbarBrand: React.ForwardRefExoticComponent<NavbarBrandProps & React.RefAttributes<NavbarBrandRef>> = React.forwardRef<
  NavbarBrandRef,
  NavbarBrandProps
>(
  ({ children, logo, className, ...props }, ref) => (
    <Pressable
      ref={ref}
      accessibilityRole={props.onPress ? 'link' : undefined}
      className={cx('flex-shrink flex-row items-center gap-2', className)}
      {...props}
    >
      {logo}
      {typeof children === 'string' ? (
        <Text variant="heading" family="heading" weight="bold" numberOfLines={1}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  ),
);
NavbarBrand.displayName = 'NavbarBrand';

export interface NavbarLinksProps extends ViewProps {
  className?: string;
}

/**
 * NavItems. In the bar: a row of size sm, shown only when the navbar is at least
 * the collapse width. Inside NavbarMenu: a column of size md.
 */
export function NavbarLinks({ className, ...props }: NavbarLinksProps) {
  const inMenu = React.useContext(MenuContext);
  const { wide } = React.useContext(NavbarContext);
  const outer = React.useContext(NavItemContext);
  if (!inMenu && !wide) return null;
  return (
    <NavItemContext.Provider value={{ ...outer, size: inMenu ? 'md' : 'sm' }}>
      <View
        className={cx(inMenu ? '-mx-3 gap-1' : 'ml-2 flex-row items-center gap-1', className)}
        {...props}
      />
    </NavItemContext.Provider>
  );
}

/** The buttons on the right: search, an avatar, sign in. */
export function NavbarActions({ className, ...props }: ViewProps & { className?: string }) {
  const { setHasActions } = React.useContext(NavbarContext);
  React.useEffect(() => {
    setHasActions(true);
    return () => setHasActions(false);
  }, [setHasActions]);
  return <View className={cx('ml-auto flex-row items-center gap-2', className)} {...props} />;
}

export interface NavbarMenuProps {
  /** What the drawer holds: a NavbarLinks (it becomes a column), and anything else. A DialogFooter sits at the bottom. */
  children: React.ReactNode;
  /** The edge it slides in from (right by default). */
  side?: 'left' | 'right';
  /** The drawer's width: 320 (sm, default), 384 (md) or 448 px (lg). */
  size?: 'sm' | 'md' | 'lg';
  /** The drawer's heading. Default "Menu". */
  title?: React.ReactNode;
  /** A line under the title. */
  description?: React.ReactNode;
  /** The menu button's accessible name; translate it here. Default "Open menu". */
  label?: string;
  /** The close button's accessible name. Default "Close". */
  closeLabel?: string;
  /** Controlled state. Pair it with onOpenChange. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Classes for the drawer. */
  className?: string;
}

/**
 * The menu button, shown while the navbar is narrower than the collapse width,
 * and the drawer it opens (drag it back to close). Pressing a NavItem in it
 * closes it; so does widening past the collapse width (a rotated tablet).
 */
export function NavbarMenu({
  children,
  side = 'right',
  size = 'sm',
  title = 'Menu',
  description,
  label = 'Open menu',
  closeLabel,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
}: NavbarMenuProps) {
  const { wide, hasActions } = React.useContext(NavbarContext);
  const { colors } = useTheme();
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const close = React.useCallback(() => setOpen(false), [setOpen]);

  React.useEffect(() => {
    if (wide && open) setOpen(false);
  }, [wide, open, setOpen]);

  const outer = React.useContext(NavItemContext);
  const itemCtx = React.useMemo(() => ({ ...outer, onNavigate: close }), [outer, close]);

  return (
    <Dialog open={open && !wide} onOpenChange={setOpen}>
      {!wide && (
        <DialogTrigger>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ expanded: open }}
            hitSlop={4}
            // At the far right, unless NavbarActions already pushed everything there.
            className={cx('h-control-sm w-control-sm items-center justify-center rounded-pill active:bg-fill', !hasActions && 'ml-auto')}
          >
            {[-5, 0, 5].map((y) => (
              <View key={y} style={[styles.bar, { backgroundColor: colors.ink, transform: [{ translateY: y }] }]} />
            ))}
          </Pressable>
        </DialogTrigger>
      )}
      <DialogContent placement={side} size={size} closeLabel={closeLabel} className={className}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        <MenuContext.Provider value={true}>
          <NavItemContext.Provider value={itemCtx}>
            <View className="flex-1 gap-5">{children}</View>
          </NavItemContext.Provider>
        </MenuContext.Provider>
      </DialogContent>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', width: 18, height: 2.25, borderRadius: 2 },
});
