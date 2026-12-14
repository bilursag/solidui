import * as React from 'react';
import { Pressable, ScrollView, View, useWindowDimensions, type ViewProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cx, pickedProps } from './lib.js';
import { Text } from './text.js';
import { useField, useFieldInvalid } from './input.js';
import { useTheme } from './theme.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog.js';
import type { IconComponent } from './button.js';
import { useHint } from './hint.js';

type SelectCtx = {
  value: string | undefined;
  select: (value: string) => void;
  setOpen: (open: boolean) => void;
  open: boolean;
  disabled?: boolean;
  /** Each item's text by value, read from the element tree so the trigger can show it while the list is closed. */
  labels: Map<string, React.ReactNode>;
};
const SelectContext = React.createContext<SelectCtx | null>(null);

function useSelect(part: string) {
  const ctx = React.useContext(SelectContext);
  if (!ctx) throw new Error(`${part} must be inside a Select.`);
  return ctx;
}

/** Walks the element tree for SelectItem elements (inside SelectContent and SelectGroup). */
function collectLabels(children: React.ReactNode, into: Map<string, React.ReactNode>) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) return;
    if (child.type === SelectItem && typeof child.props.value === 'string') into.set(child.props.value, child.props.children);
    else if (child.props.children) collectLabels(child.props.children, into);
  });
  return into;
}

export interface SelectProps {
  /** Controlled value (the chosen item's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Controlled open state of the list. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /** Selection haptic when an option is chosen (on by default). */
  haptics?: boolean;
  children: React.ReactNode;
}

/**
 * Pick one option from a list: the trigger looks like Input and the list opens
 * in a bottom sheet (drag it down or tap outside to close), with the chosen
 * option ticked. Same parts as @bilursag/solidui-react. Items must be written in
 * the tree under Select (directly, or in SelectContent/SelectGroup, from .map() too),
 * so the trigger can show the chosen one's text.
 */
export function Select({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  onOpenChange,
  disabled,
  haptics = true,
  children,
}: SelectProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const [innerOpen, setInnerOpen] = React.useState(false);
  const value = valueProp ?? inner;
  const open = openProp ?? innerOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const ctx: SelectCtx = {
    value,
    open,
    setOpen,
    disabled,
    labels: collectLabels(children, new Map()),
    select: (v) => {
      if (v !== value) {
        if (haptics) Haptics.selectionAsync().catch(() => {});
        if (valueProp === undefined) setInner(v);
        onValueChange?.(v);
      }
      setOpen(false);
    },
  };
  return (
    <SelectContext.Provider value={ctx}>
      <Dialog open={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    </SelectContext.Provider>
  );
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

/** A chevron: the bottom and right edges of a small box, turned 45°. */
function Chevron({ color, up }: { color: string; up?: boolean }) {
  return (
    <View
      style={{
        width: 8,
        height: 8,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: color,
        borderBottomRightRadius: 1,
        transform: [{ translateY: up ? 2 : -2 }, { rotate: up ? '-135deg' : '45deg' }],
      }}
    />
  );
}

export interface SelectTriggerProps {
  /** 44, 52 (default) or 56 px tall, like Input. */
  size?: keyof typeof heights;
  /** Red border. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  leftIcon?: IconComponent;
  /** Name for screen readers (inside <Field> the field's label is used). */
  accessibilityLabel?: string;
  className?: string;
  /** A SelectValue. */
  children: React.ReactNode;
}

/** The field that shows the chosen option and opens the list. */
export function SelectTrigger({ size = 'md', invalid, leftIcon: Left, accessibilityLabel, className, children }: SelectTriggerProps) {
  const ctx = useSelect('SelectTrigger');
  const field = useField();
  const { colors, shadows } = useTheme();
  const isInvalid = useFieldInvalid(invalid);
  const chosen = ctx.value === undefined ? undefined : ctx.labels.get(ctx.value);
  const { hintProps, hintNode } = useHint(field?.hint);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? field?.label}
      {...hintProps}
      aria-valuetext={typeof chosen === 'string' ? chosen : undefined}
      aria-expanded={ctx.open}
      aria-disabled={!!ctx.disabled}
      aria-invalid={isInvalid || undefined}
      disabled={ctx.disabled}
      onPress={() => ctx.setOpen(true)}
      className={cx(
        'flex-row items-center gap-2.5 rounded-row border-2 px-4',
        heights[size],
        ctx.open ? 'bg-surface' : 'bg-fill active:bg-fill-strong',
        isInvalid ? 'border-danger' : ctx.open ? 'border-focus' : 'border-transparent',
        ctx.disabled && 'opacity-45',
        className,
      )}
      style={ctx.open ? { boxShadow: shadows.raised } : undefined}
    >
      {Left && <Left size={20} color={colors['ink-2']} />}
      <View className="flex-1">{children}</View>
      <Chevron color={colors['ink-2']} up={ctx.open} />
      {hintNode}
    </Pressable>
  );
}

export interface SelectValueProps {
  /** Shown while nothing is chosen. */
  placeholder?: string;
}

/** The chosen option's text, or the placeholder. */
export function SelectValue({ placeholder }: SelectValueProps) {
  const ctx = useSelect('SelectValue');
  const chosen = ctx.value === undefined ? undefined : ctx.labels.get(ctx.value) ?? ctx.value;
  return (
    <Text variant="body" weight="medium" tone={chosen === undefined ? 'ink-3' : 'ink'} numberOfLines={1}>
      {chosen ?? placeholder}
    </Text>
  );
}

export interface SelectContentProps {
  /** A heading at the top of the sheet. */
  title?: string;
  className?: string;
  children: React.ReactNode;
}

/** The list of options, in a bottom sheet that scrolls when it's long. */
export function SelectContent({ title, className, children }: SelectContentProps) {
  useSelect('SelectContent');
  const { height } = useWindowDimensions();
  return (
    <DialogContent placement="bottom" showClose={false} className={cx('gap-3', className)}>
      {title && (
        <DialogHeader className="px-1 pr-1">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
      )}
      <ScrollView
        style={{ maxHeight: height * 0.6, marginHorizontal: -12 }}
        contentContainerStyle={{ paddingHorizontal: 0 }}
        accessibilityRole="list"
      >
        {children}
      </ScrollView>
    </DialogContent>
  );
}

export interface SelectItemProps {
  value: string;
  /** Its text: shown in the list and, once chosen, in the trigger. */
  children: string;
  icon?: IconComponent;
  disabled?: boolean;
}

/** One option. The chosen one sits on the gray fill with a tick. */
export function SelectItem({ value, children, icon: Icon, disabled }: SelectItemProps) {
  const ctx = useSelect('SelectItem');
  const { colors } = useTheme();
  const checked = ctx.value === value;
  return (
    <Pressable
      accessibilityRole="button"
      aria-disabled={!!disabled}
      {...pickedProps(checked)}
      disabled={disabled}
      onPress={() => ctx.select(value)}
      className={cx(
        'min-h-control-md flex-row items-center gap-3 rounded-row px-4 py-3',
        checked ? 'bg-fill' : 'active:bg-fill',
        disabled && 'opacity-45',
      )}
    >
      {Icon && <Icon size={20} color={colors['ink-2']} />}
      <Text variant="body" weight={checked ? 'semibold' : 'medium'} tone="ink" className="flex-1">
        {children}
      </Text>
      {checked && (
        <View
          style={{
            width: 7,
            height: 13,
            marginRight: 4,
            borderRightWidth: 2.5,
            borderBottomWidth: 2.5,
            borderColor: colors['brand-ink'],
            borderBottomRightRadius: 1,
            transform: [{ translateY: -2 }, { rotate: '45deg' }],
          }}
        />
      )}
    </Pressable>
  );
}

/** Options under a SelectLabel. */
export function SelectGroup({ className, ...props }: ViewProps & { className?: string }) {
  return <View accessibilityRole="none" className={className} {...props} />;
}

/** A heading over a SelectGroup's options. */
export function SelectLabel({ children }: { children: string }) {
  return (
    <Text variant="caption" weight="semibold" tone="ink-2" accessibilityRole="header" className="px-4 pb-1 pt-3">
      {children}
    </Text>
  );
}

/** A thin line between groups. */
export function SelectSeparator() {
  return <View className="mx-4 my-1.5 h-px bg-line" />;
}
