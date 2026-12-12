import * as React from 'react';
import { Pressable, ScrollView, View, useWindowDimensions, type ViewProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, type DialogTriggerProps } from './dialog.js';
import type { IconComponent } from './button.js';

type MenuCtx = { close: () => void; haptics: boolean };
const MenuContext = React.createContext<MenuCtx | null>(null);

function useMenu(part: string) {
  const ctx = React.useContext(MenuContext);
  if (!ctx) throw new Error(`${part} must be inside a DropdownMenu.`);
  return ctx;
}

export interface DropdownMenuProps {
  /** Controlled open state. Pair it with `onOpenChange`. */
  open?: boolean;
  /** Starting state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Selection haptic when a checkbox or radio item changes (on by default). */
  haptics?: boolean;
  children: React.ReactNode;
}

/**
 * A list of actions that opens from a button. On a phone it's a bottom sheet
 * (drag it down or tap outside to close), like an action sheet. Same parts as
 * @bilursag/solidui-react.
 */
export function DropdownMenu({ open: openProp, defaultOpen = false, onOpenChange, haptics = true, children }: DropdownMenuProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const ctx = React.useMemo<MenuCtx>(() => ({ close: () => setOpen(false), haptics }), [setOpen, haptics]);
  return (
    <MenuContext.Provider value={ctx}>
      <Dialog open={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    </MenuContext.Provider>
  );
}

/** Opens the menu when its child (a Button, for instance) is pressed. */
export function DropdownMenuTrigger(props: DialogTriggerProps) {
  return <DialogTrigger {...props} />;
}

export interface DropdownMenuContentProps {
  /** A heading at the top of the sheet. */
  title?: string;
  /** Accepted for parity with the web, where they place the menu; the sheet always comes from the bottom. */
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
  children: React.ReactNode;
}

/** The menu itself, in a bottom sheet that scrolls when it's long. */
export function DropdownMenuContent({ title, className, children }: DropdownMenuContentProps) {
  useMenu('DropdownMenuContent');
  const { height } = useWindowDimensions();
  return (
    <DialogContent placement="bottom" showClose={false} className={cx('gap-3', className)}>
      {title && (
        <DialogHeader className="px-1 pr-1">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
      )}
      <ScrollView style={{ maxHeight: height * 0.6, marginHorizontal: -12 }} accessibilityRole="menu">
        {children}
      </ScrollView>
    </DialogContent>
  );
}

function Tick({ color }: { color: string }) {
  return (
    <View
      style={{
        width: 7,
        height: 13,
        marginRight: 4,
        borderRightWidth: 2.5,
        borderBottomWidth: 2.5,
        borderColor: color,
        borderBottomRightRadius: 1,
        transform: [{ translateY: -2 }, { rotate: '45deg' }],
      }}
    />
  );
}

const rowClass = 'min-h-control-md flex-row items-center gap-3 rounded-row px-4 py-3';

export interface DropdownMenuItemProps {
  children: string;
  /** Runs once the sheet has closed, so it can open another dialog or navigate (as iOS action sheets do). */
  onSelect?: () => void;
  icon?: IconComponent;
  /** danger: red text, for deleting or leaving. `destructive` is an alias. */
  variant?: 'default' | 'danger' | 'destructive';
  /** Accepted for parity with the web, where it shows a keyboard shortcut; not shown here. */
  shortcut?: string;
  disabled?: boolean;
}

/** One action. Pressing it closes the menu, then runs `onSelect`. */
export function DropdownMenuItem({ children, onSelect, icon: Icon, variant = 'default', disabled }: DropdownMenuItemProps) {
  const menu = useMenu('DropdownMenuItem');
  const { colors } = useTheme();
  const danger = variant === 'danger' || variant === 'destructive';
  return (
    <Pressable
      accessibilityRole="menuitem"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={() => {
        menu.close();
        if (onSelect) setTimeout(onSelect, motion.durationFade);
      }}
      className={cx(rowClass, danger ? 'active:bg-danger-tint' : 'active:bg-fill', disabled && 'opacity-45')}
    >
      {Icon && <Icon size={20} color={danger ? colors['danger-ink'] : colors['ink-2']} />}
      <Text variant="body" weight="medium" tone={danger ? 'danger' : 'ink'} className="flex-1">
        {children}
      </Text>
    </Pressable>
  );
}

export interface DropdownMenuCheckboxItemProps {
  children: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  icon?: IconComponent;
  disabled?: boolean;
}

/** An on/off option, ticked on the right when on. Pressing it toggles it and closes the menu. */
export function DropdownMenuCheckboxItem({ children, checked = false, onCheckedChange, icon: Icon, disabled }: DropdownMenuCheckboxItemProps) {
  const menu = useMenu('DropdownMenuCheckboxItem');
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => {
        if (menu.haptics) Haptics.selectionAsync().catch(() => {});
        onCheckedChange?.(!checked);
        menu.close();
      }}
      className={cx(rowClass, 'active:bg-fill', disabled && 'opacity-45')}
    >
      {Icon && <Icon size={20} color={colors['ink-2']} />}
      <Text variant="body" weight="medium" tone="ink" className="flex-1">
        {children}
      </Text>
      {checked && <Tick color={colors['brand-ink']} />}
    </Pressable>
  );
}

type RadioCtx = { value?: string; onValueChange?: (value: string) => void };
const RadioContext = React.createContext<RadioCtx | null>(null);

export interface DropdownMenuRadioGroupProps extends ViewProps {
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** One choice out of its DropdownMenuRadioItems. */
export function DropdownMenuRadioGroup({ value, onValueChange, ...props }: DropdownMenuRadioGroupProps) {
  return (
    <RadioContext.Provider value={{ value, onValueChange }}>
      <View accessibilityRole="radiogroup" {...props} />
    </RadioContext.Provider>
  );
}

export interface DropdownMenuRadioItemProps {
  value: string;
  children: string;
  icon?: IconComponent;
  disabled?: boolean;
}

/** One choice in a DropdownMenuRadioGroup, on the gray fill with a tick when chosen. Pressing it chooses it and closes the menu. */
export function DropdownMenuRadioItem({ value, children, icon: Icon, disabled }: DropdownMenuRadioItemProps) {
  const menu = useMenu('DropdownMenuRadioItem');
  const group = React.useContext(RadioContext);
  if (!group) throw new Error('DropdownMenuRadioItem must be inside a DropdownMenuRadioGroup.');
  const { colors } = useTheme();
  const checked = group.value === value;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => {
        if (!checked) {
          if (menu.haptics) Haptics.selectionAsync().catch(() => {});
          group.onValueChange?.(value);
        }
        menu.close();
      }}
      className={cx(rowClass, checked ? 'bg-fill' : 'active:bg-fill', disabled && 'opacity-45')}
    >
      {Icon && <Icon size={20} color={colors['ink-2']} />}
      <Text variant="body" weight={checked ? 'semibold' : 'medium'} tone="ink" className="flex-1">
        {children}
      </Text>
      {checked && <Tick color={colors['brand-ink']} />}
    </Pressable>
  );
}

/** Items that belong together, usually under a DropdownMenuLabel. */
export function DropdownMenuGroup({ className, ...props }: ViewProps & { className?: string }) {
  return <View accessibilityRole="none" className={className} {...props} />;
}

/** A heading over a group of items. */
export function DropdownMenuLabel({ children }: { children: string }) {
  return (
    <Text variant="caption" weight="semibold" tone="ink-2" accessibilityRole="header" className="px-4 pb-1 pt-3">
      {children}
    </Text>
  );
}

/** A thin line between groups. */
export function DropdownMenuSeparator() {
  return <View className="mx-4 my-1.5 h-px bg-line" />;
}
