import * as React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
  type ScrollViewProps,
  type StyleProp,
  type TextInputProps,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import { typeScale } from '@bilursag/solidui-tokens';
import { cx, pickedProps } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { Dialog, DialogContent } from './dialog.js';

/** Lowercase and without accents, so "telefono" finds "Teléfono". */
const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Every word of the search appears somewhere in the item's text or keywords. */
export function defaultCommandFilter(value: string, search: string, keywords: readonly string[] = []) {
  const haystack = normalize([value, ...keywords].join(' '));
  return normalize(search)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

/** The plain text inside some children. Internal (Combobox uses it too). */
export function textOf(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(' ');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return '';
}

type Registry = { register: (id: string) => () => void; count: number };

type CommandCtx = Registry & {
  search: string;
  setSearch: (search: string) => void;
  matches: (value: string, keywords?: readonly string[]) => boolean;
  label?: string;
  ready: boolean;
  inDialog: boolean;
};

const CommandContext = React.createContext<CommandCtx | null>(null);
const GroupContext = React.createContext<Registry | null>(null);
/** Whether Command sits in a bottom sheet (CommandDialog, Combobox). Internal. */
export const InDialogContext = React.createContext(false);
/** Set by ComboboxItem: whether the item is the chosen one, so it's ticked and announced as selected. Internal. */
export const ItemCheckedContext = React.createContext<boolean | null>(null);

function useCommand(part: string) {
  const ctx = React.useContext(CommandContext);
  if (!ctx) throw new Error(`${part} must be inside a Command.`);
  return ctx;
}

function useRegistry(): Registry {
  const ids = React.useRef(new Set<string>());
  const [count, setCount] = React.useState(0);
  const register = React.useCallback((id: string) => {
    ids.current.add(id);
    setCount(ids.current.size);
    return () => {
      ids.current.delete(id);
      setCount(ids.current.size);
    };
  }, []);
  return { register, count };
}

export interface CommandProps extends ViewProps {
  /** The search text, controlled. Pair it with `onSearchChange`. */
  search?: string;
  /** Called on every keystroke in CommandInput. */
  onSearchChange?: (search: string) => void;
  /** Whether Command hides the items that don't match (on by default). Turn it off to filter yourself. */
  shouldFilter?: boolean;
  /** Decides whether an item matches. By default every word of the search has to appear, ignoring case and accents. */
  filter?: (value: string, search: string, keywords: readonly string[]) => boolean;
  /** Accepted for parity with the web, where it wraps the arrow keys. */
  loop?: boolean;
  /** Accessible name of the search field ("Search the docs"). Translate it here. */
  label?: string;
  className?: string;
}

/**
 * A search field over a list of actions or places: typing filters the list and a
 * tap runs an item. Use it inline, or in CommandDialog for a sheet. Same parts as
 * @bilursag/solidui-react.
 */
export function Command({
  search: searchProp,
  onSearchChange,
  shouldFilter = true,
  filter = defaultCommandFilter,
  loop: _loop,
  label,
  className,
  style,
  ...props
}: CommandProps) {
  const inDialog = React.useContext(InDialogContext);
  const { shadows } = useTheme();
  const [inner, setInner] = React.useState('');
  const search = searchProp ?? inner;
  const setSearch = React.useCallback(
    (next: string) => {
      if (searchProp === undefined) setInner(next);
      onSearchChange?.(next);
    },
    [searchProp, onSearchChange],
  );
  const registry = useRegistry();
  const [ready, setReady] = React.useState(false);
  React.useLayoutEffect(() => setReady(true), []);
  const matches = React.useCallback(
    (value: string, keywords: readonly string[] = []) => !shouldFilter || !search.trim() || filter(value, search, keywords),
    [shouldFilter, search, filter],
  );
  return (
    <CommandContext.Provider value={{ ...registry, search, setSearch, matches, label, ready, inDialog }}>
      <View
        className={cx(!inDialog && 'overflow-hidden rounded-card bg-surface', className)}
        style={[!inDialog && { boxShadow: shadows.raised }, style]}
        {...props}
      />
    </CommandContext.Provider>
  );
}

function SearchIcon({ color }: { color: string }) {
  return (
    <View style={styles.icon}>
      <View style={[styles.lens, { borderColor: color }]} />
      <View style={[styles.handle, { backgroundColor: color }]} />
    </View>
  );
}

export interface CommandInputProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  /** Replaces the magnifying glass at the start. Pass `null` to leave it out. */
  leading?: React.ReactNode;
  /** Something at the end, such as an ActivityIndicator while results load. */
  trailing?: React.ReactNode;
  /** The field's value. Prefer `search` on Command. */
  value?: string;
  /** Called with the new text, alongside Command's `onSearchChange`. */
  onValueChange?: (value: string) => void;
  className?: string;
}

/** The search field at the top, with a line under it. In CommandDialog it takes focus (and the keyboard) on open. */
export const CommandInput: React.ForwardRefExoticComponent<
  CommandInputProps & React.RefAttributes<React.ComponentRef<typeof TextInput>>
> = React.forwardRef<React.ComponentRef<typeof TextInput>, CommandInputProps>(function CommandInput(
  { leading, trailing, value, onValueChange, className, style, autoFocus, ...props },
  ref,
) {
  const ctx = useCommand('CommandInput');
  const { colors } = useTheme();
  return (
    <View
      className={cx('h-14 flex-row items-center gap-3', ctx.inDialog ? 'px-1' : 'px-5', className)}
      style={{ borderBottomWidth: StyleSheet.hairlineWidth * 2, borderBottomColor: colors.line }}
    >
      {leading !== null && (leading ?? <SearchIcon color={colors['ink-2']} />)}
      <TextInput
        ref={ref}
        accessibilityRole="search"
        accessibilityLabel={props.accessibilityLabel ?? ctx.label}
        autoCorrect={false}
        autoCapitalize="none"
        autoComplete="off"
        returnKeyType="search"
        clearButtonMode="while-editing"
        autoFocus={autoFocus ?? ctx.inDialog}
        placeholderTextColor={colors['ink-3']}
        selectionColor={colors.brand}
        value={value ?? ctx.search}
        onChangeText={(text) => {
          ctx.setSearch(text);
          onValueChange?.(text);
        }}
        style={[{ fontSize: typeScale.body.size }, style]}
        className="h-full flex-1 font-rounded-medium text-ink"
        {...props}
      />
      {trailing}
    </View>
  );
});

export interface CommandListProps extends ScrollViewProps {
  className?: string;
}

/** The scrolling list under the input. Taps go through while the keyboard is up; a drag lowers it. */
export function CommandList({ className, style, contentContainerStyle, ...props }: CommandListProps) {
  const ctx = useCommand('CommandList');
  const { height } = useWindowDimensions();
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      className={className}
      style={[{ maxHeight: ctx.inDialog ? height * 0.5 : 360 }, style]}
      contentContainerStyle={[{ padding: ctx.inDialog ? 0 : 8, paddingTop: 8 }, contentContainerStyle]}
      {...props}
    />
  );
}

export interface CommandEmptyProps {
  className?: string;
  children: React.ReactNode;
}

/** Shown when nothing matches the search (and while the list is empty). */
export function CommandEmpty({ className, children }: CommandEmptyProps) {
  const ctx = useCommand('CommandEmpty');
  if (!ctx.ready || ctx.count > 0) return null;
  return (
    <View className={cx('px-4 py-10', className)} aria-live="polite">
      {typeof children === 'string' ? (
        <Text variant="body" tone="ink-2" className="text-center">
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

export interface CommandGroupProps extends ViewProps {
  /** The small title above its items. */
  heading?: string;
  className?: string;
}

/** Items under a heading. It hides itself when none of them match. */
export function CommandGroup({ heading, className, style, children, ...props }: CommandGroupProps) {
  const ctx = useCommand('CommandGroup');
  const registry = useRegistry();
  const hidden = ctx.ready && registry.count === 0;
  return (
    <GroupContext.Provider value={registry}>
      <View className={cx('mb-2', className)} style={[hidden && styles.hidden, style]} {...props}>
        {heading && (
          <Text variant="caption" weight="semibold" tone="ink-2" accessibilityRole="header" className="px-3 pb-1 pt-2">
            {heading}
          </Text>
        )}
        {children}
      </View>
    </GroupContext.Provider>
  );
}

export interface CommandItemProps {
  /** The text the search is matched against. Defaults to the item's own text. */
  value?: string;
  /** More words that should find it: synonyms, the old name, a translation… */
  keywords?: readonly string[];
  /** Runs on tap, with the item's value. */
  onSelect?: (value: string) => void;
  disabled?: boolean;
  /** An icon before the text. */
  leading?: React.ReactNode;
  /** Accepted for parity with the web, where it shows a keyboard shortcut. */
  shortcut?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/** One result. */
export function CommandItem({ value, keywords, onSelect, disabled, leading, className, style, children }: CommandItemProps) {
  const ctx = useCommand('CommandItem');
  const group = React.useContext(GroupContext);
  const checked = React.useContext(ItemCheckedContext);
  const { colors } = useTheme();
  const id = React.useId();
  const text = value ?? textOf(children);
  const visible = ctx.matches(text, keywords);
  const { register } = ctx;
  const groupRegister = group?.register;

  React.useLayoutEffect(() => {
    if (!visible) return;
    const out = [register(id), groupRegister?.(id)];
    return () => out.forEach((off) => off?.());
  }, [visible, id, register, groupRegister]);

  if (!visible) return null;
  return (
    <Pressable
      accessibilityRole="button"
      aria-disabled={!!disabled}
      {...(checked === null ? null : pickedProps(checked))}
      disabled={disabled}
      onPress={() => onSelect?.(text)}
      className={cx(
        'min-h-12 flex-row items-center gap-3 rounded-item px-3 py-2',
        checked ? 'bg-fill' : 'active:bg-fill',
        disabled && 'opacity-45',
        className,
      )}
      style={style}
    >
      {leading}
      {typeof children === 'string' ? (
        <Text variant="body" weight={checked ? 'semibold' : undefined} tone="ink" numberOfLines={1} className="flex-1">
          {children}
        </Text>
      ) : (
        <View className="flex-1 flex-row items-center gap-2">{children}</View>
      )}
      {checked && <View style={[styles.tick, { borderColor: colors['brand-ink'] }]} />}
    </Pressable>
  );
}

export interface CommandSeparatorProps {
  /** Keep it while searching too (by default it hides, since groups come and go). */
  alwaysRender?: boolean;
  className?: string;
}

/** A thin line between groups. */
export function CommandSeparator({ alwaysRender, className }: CommandSeparatorProps) {
  const ctx = useCommand('CommandSeparator');
  if (ctx.search.trim() && !alwaysRender) return null;
  return <View className={cx('mx-3 my-2 h-px bg-line', className)} />;
}

export interface CommandDialogProps extends CommandProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Accepted for parity with the web, where it binds keys such as "mod+k". */
  shortcut?: string | string[];
  /** Its name for screen readers: "Search the docs". Also labels the input. */
  title?: string;
  /** Accepted for parity with the web. */
  size?: 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Command in a bottom sheet: the field takes focus and the keyboard comes up with
 * it. Dragging down, a tap outside or the back button close it, and the search
 * starts empty each time. Close it yourself in the items' onSelect.
 */
export function CommandDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  shortcut: _shortcut,
  title = 'Search',
  size: _size,
  label,
  className,
  children,
  ...props
}: CommandDialogProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  // A new Command each time it opens, so the search starts empty. (It stays
  // mounted while the sheet slides out, so the sheet keeps its height.)
  const opens = React.useRef(0);
  const wasOpen = React.useRef(open);
  if (open && !wasOpen.current) opens.current += 1;
  wasOpen.current = open;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent placement="bottom" showClose={false} className="gap-0">
        <InDialogContext.Provider value>
          <Command key={opens.current} label={label ?? title} className={className} {...props}>
            {children}
          </Command>
        </InDialogContext.Provider>
      </DialogContent>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  hidden: { display: 'none' },
  // A tick: the bottom and right edges of a narrow box, turned 45°.
  tick: {
    width: 7,
    height: 13,
    marginRight: 4,
    borderRightWidth: 2.5,
    borderBottomWidth: 2.5,
    borderBottomRightRadius: 1,
    transform: [{ translateY: -2 }, { rotate: '45deg' }],
  },
  icon: { width: 20, height: 20 },
  lens: { position: 'absolute', left: 2, top: 2, width: 13, height: 13, borderRadius: 7, borderWidth: 2.25 },
  handle: {
    position: 'absolute',
    left: 13,
    top: 15,
    width: 6.5,
    height: 2.25,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
  },
});
