import * as React from 'react';
import { Pressable, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useField, useFieldInvalid } from './input.js';
import { useTheme } from './theme.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog.js';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  InDialogContext,
  ItemCheckedContext,
  type CommandEmptyProps,
  type CommandGroupProps,
  type CommandInputProps,
  type CommandListProps,
  type CommandProps,
  type CommandSeparatorProps,
} from './command.js';
import type { IconComponent } from './button.js';
import { useHint } from './hint.js';

type ComboboxCtx = {
  value: string | undefined;
  select: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled?: boolean;
  labels: Map<string, string>;
  command: Pick<CommandProps, 'search' | 'onSearchChange' | 'shouldFilter' | 'filter'>;
  /** Goes up each time the sheet opens, so the search starts empty. */
  opens: number;
};
const ComboboxContext = React.createContext<ComboboxCtx | null>(null);

function useCombobox(part: string) {
  const ctx = React.useContext(ComboboxContext);
  if (!ctx) throw new Error(`${part} must be inside a Combobox.`);
  return ctx;
}

/** Walks the element tree for ComboboxItem elements, so the trigger can show the chosen one's text. */
function collectLabels(children: React.ReactNode, into: Map<string, string>) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) return;
    if (child.type === ComboboxItem && typeof child.props.value === 'string' && typeof child.props.children === 'string')
      into.set(child.props.value, child.props.children);
    else if (child.props.children) collectLabels(child.props.children, into);
  });
  return into;
}

export interface ComboboxProps {
  /** The chosen item's value (controlled). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Whether the sheet is open (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /** Accepted for parity with the web, where it adds a hidden form input. */
  name?: string;
  /** The search text, controlled (it starts empty each time the sheet opens otherwise). */
  search?: string;
  onSearchChange?: (search: string) => void;
  /** Whether it hides the items that don't match (on by default). Turn it off when the items come filtered from a server. */
  shouldFilter?: boolean;
  /** Decides whether an item matches. By default every word of the search has to appear, ignoring case and accents. */
  filter?: CommandProps['filter'];
  /** Accepted for parity with the web, where it wraps the arrow keys. */
  loop?: boolean;
  /** Selection haptic when an option is chosen (on by default). */
  haptics?: boolean;
  children: React.ReactNode;
}

/**
 * Pick one option from a long list by typing, the same parts as on the web: the
 * field looks like Select's, and the list opens in a bottom sheet with a search
 * box on top that takes the keyboard. The chosen option is ticked. Items must be
 * written in the tree under Combobox (from .map() too), so the field can show
 * the chosen one's text.
 */
export function Combobox({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled,
  name: _name,
  search,
  onSearchChange,
  shouldFilter,
  filter,
  loop: _loop,
  haptics = true,
  children,
}: ComboboxProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
  const value = valueProp ?? inner;
  const open = openProp ?? innerOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  // A new Command each time it opens, so the search starts empty. (It stays mounted while the sheet slides out.)
  const opens = React.useRef(0);
  const wasOpen = React.useRef(open);
  if (open && !wasOpen.current) opens.current += 1;
  wasOpen.current = open;
  const ctx: ComboboxCtx = {
    value,
    open,
    setOpen,
    disabled,
    labels: collectLabels(children, new Map()),
    command: { search, onSearchChange, shouldFilter, filter },
    opens: opens.current,
    select: (next) => {
      if (next !== value) {
        if (haptics) Haptics.selectionAsync().catch(() => {});
        if (valueProp === undefined) setInner(next);
        onValueChange?.(next);
      }
      setOpen(false);
    },
  };
  return (
    <ComboboxContext.Provider value={ctx}>
      <Dialog open={open} onOpenChange={setOpen}>
        {children}
      </Dialog>
    </ComboboxContext.Provider>
  );
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

/** Two small chevrons, up and down: the list opens to search, not just below. */
function Chevrons({ color }: { color: string }) {
  const half = (up: boolean) => (
    <View
      style={{
        width: 7,
        height: 7,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: color,
        borderBottomRightRadius: 1,
        transform: [{ rotate: up ? '-135deg' : '45deg' }],
      }}
    />
  );
  return (
    <View style={{ alignItems: 'center', gap: 3 }}>
      {half(true)}
      {half(false)}
    </View>
  );
}

export interface ComboboxTriggerProps {
  /** 44, 52 (default) or 56 px tall, like Input and Select. */
  size?: keyof typeof heights;
  /** Red border. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  leftIcon?: IconComponent;
  /** Name for screen readers (inside <Field> the field's label is used). */
  accessibilityLabel?: string;
  className?: string;
  /** A ComboboxValue. */
  children: React.ReactNode;
}

/** The field that shows the chosen option and opens the sheet. Looks like SelectTrigger. */
export function ComboboxTrigger({ size = 'md', invalid, leftIcon: Left, accessibilityLabel, className, children }: ComboboxTriggerProps) {
  const ctx = useCombobox('ComboboxTrigger');
  const field = useField();
  const { colors, shadows } = useTheme();
  const isInvalid = useFieldInvalid(invalid);
  const chosen = ctx.value === undefined ? undefined : ctx.labels.get(ctx.value) ?? ctx.value;
  const { hintProps, hintNode } = useHint(field?.hint);
  return (
    <Pressable
      accessibilityRole="combobox"
      accessibilityLabel={accessibilityLabel ?? field?.label}
      {...hintProps}
      aria-valuetext={chosen || undefined}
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
      <Chevrons color={colors['ink-2']} />
      {hintNode}
    </Pressable>
  );
}

export interface ComboboxValueProps {
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** Your own text for the chosen option; by default, the chosen item's text. */
  children?: string;
}

/** The chosen option's text, or the placeholder. */
export function ComboboxValue({ placeholder, children }: ComboboxValueProps) {
  const ctx = useCombobox('ComboboxValue');
  const chosen = ctx.value ? (children ?? ctx.labels.get(ctx.value) ?? ctx.value) : undefined;
  return (
    <Text variant="body" weight="medium" tone={chosen === undefined ? 'ink-3' : 'ink'} numberOfLines={1}>
      {chosen ?? placeholder}
    </Text>
  );
}

export interface ComboboxContentProps {
  /** A heading at the top of the sheet. */
  title?: string;
  /** The search box's name for screen readers ("Search countries"). Translate it here. */
  label?: string;
  className?: string;
  children: React.ReactNode;
}

/** The bottom sheet: a ComboboxInput on top and a ComboboxList under it. */
export function ComboboxContent({ title, label = 'Options', className, children }: ComboboxContentProps) {
  const ctx = useCombobox('ComboboxContent');
  return (
    <DialogContent placement="bottom" showClose={false} className={cx('gap-0', className)}>
      {title && (
        <DialogHeader className="px-1 pb-2 pr-1">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
      )}
      <InDialogContext.Provider value>
        <Command key={ctx.opens} label={label} {...ctx.command}>
          {children}
        </Command>
      </InDialogContext.Provider>
    </DialogContent>
  );
}

/** The search box on top of the list. It takes focus, and the keyboard, when the sheet opens (autoFocus={false} to wait for a tap). */
export const ComboboxInput: typeof CommandInput = CommandInput;
export type ComboboxInputProps = CommandInputProps;

/** The scrolling list of items. */
export function ComboboxList(props: CommandListProps) {
  return <CommandList {...props} />;
}

/** Shown when nothing matches the search. */
export function ComboboxEmpty(props: CommandEmptyProps) {
  return <CommandEmpty {...props} />;
}

/** Items under a heading. It hides itself when none of them match. */
export function ComboboxGroup(props: CommandGroupProps) {
  return <CommandGroup {...props} />;
}

/** A thin line between groups (hidden while searching, unless alwaysRender). */
export function ComboboxSeparator(props: CommandSeparatorProps) {
  return <CommandSeparator {...props} />;
}

export interface ComboboxItemProps {
  /** What the Combobox's value becomes when it's picked. */
  value: string;
  /** Its text: what the search matches and what the field shows once it's chosen. */
  children: string;
  /** More words that find it: a code, a synonym, the old name… */
  keywords?: readonly string[];
  disabled?: boolean;
  /** An icon before the text. */
  icon?: IconComponent;
  /** Runs when it's picked, alongside the Combobox's onValueChange. */
  onSelect?: (value: string) => void;
}

/** One option. The chosen one sits on the gray fill with a tick. */
export function ComboboxItem({ value, children, keywords, disabled, icon: Icon, onSelect }: ComboboxItemProps) {
  const ctx = useCombobox('ComboboxItem');
  const { colors } = useTheme();
  return (
    <ItemCheckedContext.Provider value={ctx.value === value}>
      <CommandItem
        value={children}
        keywords={keywords}
        disabled={disabled}
        leading={Icon ? <Icon size={20} color={colors['ink-2']} /> : undefined}
        onSelect={() => {
          ctx.select(value);
          onSelect?.(value);
        }}
      >
        {children}
      </CommandItem>
    </ItemCheckedContext.Provider>
  );
}
