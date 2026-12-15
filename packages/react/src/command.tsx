'use client';
import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from './lib/cn.js';
import { Dialog, DialogContent } from './dialog.js';
import { Kbd, useShortcut } from './kbd.js';

const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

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

/** The plain text inside some children, to filter an item that has no `value`. Internal (Combobox uses it too). */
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
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  listId: string;
  label?: string;
  ready: boolean;
};

const CommandContext = React.createContext<CommandCtx | null>(null);
const GroupContext = React.createContext<Registry | null>(null);

function useCommand(part: string) {
  const ctx = React.useContext(CommandContext);
  if (!ctx) throw new Error(`${part} must be inside a Command.`);
  return ctx;
}

/** A set of ids with its size in state, so whoever owns it re-renders when it changes. */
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

const ITEM = '[data-slot="command-item"]:not([aria-disabled="true"])';

export interface CommandProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** The search text, controlled. Pair it with `onSearchChange`. */
  search?: string;
  /** Called on every keystroke in CommandInput. */
  onSearchChange?: (search: string) => void;
  /**
   * Whether Command hides the items that don't match (on by default). Turn it off
   * when you filter yourself, for instance with results that come from a server.
   */
  shouldFilter?: boolean;
  /**
   * Decides whether an item matches. By default every word of the search has to
   * appear in the item's text or `keywords`, ignoring case and accents.
   */
  filter?: (value: string, search: string, keywords: readonly string[]) => boolean;
  /** Whether ↓ on the last item goes back to the first (and ↑ on the first to the last). Off by default. */
  loop?: boolean;
  /** Accessible name of the input and the list ("Search the docs"). Translate it here. */
  label?: string;
}

/**
 * A search field over a list of actions or places: typing filters the list, ↑ ↓
 * move through it and Enter runs the highlighted item, while focus stays in the
 * field. Use it inline, or in CommandDialog for a palette that opens with ⌘K.
 *
 *   <Command label="Search the docs">
 *     <CommandInput placeholder="Search…" />
 *     <CommandList>
 *       <CommandEmpty>No results</CommandEmpty>
 *       <CommandGroup heading="Components">
 *         <CommandItem onSelect={() => go('/docs/button')}>Button</CommandItem>
 *         <CommandItem keywords={['modal', 'sheet']} onSelect={() => go('/docs/dialog')}>Dialog</CommandItem>
 *       </CommandGroup>
 *     </CommandList>
 *   </Command>
 */
export const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  (
    { search: searchProp, onSearchChange, shouldFilter = true, filter = defaultCommandFilter, loop = false, label, className, onKeyDown, ...props },
    ref,
  ) => {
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
    const [activeId, setActiveId] = React.useState<string | null>(null);
    const [ready, setReady] = React.useState(false);
    const listId = `${React.useId()}-list`;
    const rootRef = React.useRef<HTMLDivElement>(null);

    const items = () => Array.from(rootRef.current?.querySelectorAll<HTMLElement>(ITEM) ?? []);

    const matches = React.useCallback(
      (value: string, keywords: readonly string[] = []) => !shouldFilter || !search.trim() || filter(value, search, keywords),
      [shouldFilter, search, filter],
    );

    useIsoLayoutEffect(() => setReady(true), []);

    // A new search highlights the first result; so does losing the highlighted item.
    const lastSearch = React.useRef(search);
    useIsoLayoutEffect(() => {
      const all = items();
      const searchChanged = lastSearch.current !== search;
      lastSearch.current = search;
      if (searchChanged || !all.some((el) => el.id === activeId)) {
        // On the first highlight, a chosen item (a Combobox's value, marked data-checked) wins over the first one.
        const checked = !searchChanged && activeId === null ? all.find((el) => el.hasAttribute('data-checked')) : undefined;
        setActiveId((checked ?? all[0])?.id ?? null);
        const list = rootRef.current?.querySelector<HTMLElement>('[role="listbox"]');
        if (searchChanged) list?.scrollTo({ top: 0 });
        else if (checked && list) {
          // Centered in the list, without scrolling the page (scrollIntoView would, before a popover is placed).
          const offset = checked.getBoundingClientRect().top - list.getBoundingClientRect().top;
          list.scrollTop += offset - (list.clientHeight - checked.offsetHeight) / 2;
        }
      }
    }, [search, registry.count, activeId]);

    const move = (by: 1 | -1 | 'first' | 'last') => {
      const all = items();
      if (!all.length) return;
      const at = all.findIndex((el) => el.id === activeId);
      let next: number;
      if (by === 'first') next = 0;
      else if (by === 'last') next = all.length - 1;
      else if (at === -1) next = by === 1 ? 0 : all.length - 1;
      else if (loop) next = (at + by + all.length) % all.length;
      else next = Math.min(all.length - 1, Math.max(0, at + by));
      const el = all[next];
      setActiveId(el.id);
      // The first item brings its group's heading into view too.
      if (next === 0) el.closest('[role="listbox"]')?.scrollTo({ top: 0 });
      else el.scrollIntoView({ block: 'nearest' });
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.nativeEvent.isComposing) return;
      const jump = event.metaKey || event.ctrlKey;
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          move(jump ? 'last' : 1);
          break;
        case 'ArrowUp':
          event.preventDefault();
          move(jump ? 'first' : -1);
          break;
        case 'PageDown':
          event.preventDefault();
          move('last');
          break;
        case 'PageUp':
          event.preventDefault();
          move('first');
          break;
        case 'Enter': {
          const el = activeId ? document.getElementById(activeId) : null;
          if (el) {
            event.preventDefault();
            el.click();
          }
          break;
        }
      }
    };

    return (
      <CommandContext.Provider
        value={{ ...registry, search, setSearch, matches, activeId, setActiveId, listId, label, ready }}
      >
        <div
          ref={(node) => {
            rootRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          data-slot="command"
          className={cn(
            'group/command flex w-full flex-col overflow-hidden rounded-card bg-surface font-rounded text-ink shadow-raised',
            className,
          )}
          onKeyDown={handleKeyDown}
          {...props}
        />
      </CommandContext.Provider>
    );
  },
);
Command.displayName = 'Command';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden className="size-5">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);

export interface CommandInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'type'> {
  /** Replaces the magnifying glass at the start. Pass `null` to leave it out. */
  leading?: React.ReactNode;
  /** Something at the end, such as `<Kbd keys="esc" />` or a loading spinner. */
  trailing?: React.ReactNode;
  /** The input's value. Prefer `search` on Command; this is there for a field you drive yourself. */
  value?: string;
  /** Called with the new text, alongside Command's `onSearchChange`. */
  onValueChange?: (value: string) => void;
}

/** The search field at the top, with a line under it. Focus stays here while ↑ ↓ move through the list. */
export const CommandInput = React.forwardRef<HTMLInputElement, CommandInputProps>(
  ({ className, leading, trailing, value, onValueChange, ...props }, ref) => {
    const ctx = useCommand('CommandInput');
    return (
      <div
        data-slot="command-input"
        className={cn('flex h-14 shrink-0 items-center gap-3 border-b border-line px-5', className)}
      >
        {leading !== null && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{leading ?? <SearchIcon />}</span>}
        <input
          ref={ref}
          type="text"
          role="combobox"
          aria-expanded
          aria-controls={ctx.listId}
          aria-activedescendant={ctx.activeId ?? undefined}
          aria-autocomplete="list"
          aria-label={props['aria-label'] ?? (props['aria-labelledby'] ? undefined : ctx.label)}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="go"
          value={value ?? ctx.search}
          onChange={(e) => {
            ctx.setSearch(e.target.value);
            onValueChange?.(e.target.value);
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-body font-medium text-ink outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
          {...props}
        />
        {trailing && <span className="flex shrink-0 items-center text-ink-2">{trailing}</span>}
      </div>
    );
  },
);
CommandInput.displayName = 'CommandInput';

/** The scrolling list under the input (about 360 px tall at most; change it with `max-h-*`). */
export const CommandList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const ctx = useCommand('CommandList');
    return (
      <div
        ref={ref}
        id={ctx.listId}
        role="listbox"
        aria-label={props['aria-label'] ?? ctx.label}
        data-slot="command-list"
        className={cn('max-h-[min(22.5rem,calc(100dvh-14rem))] overflow-y-auto overscroll-contain scroll-py-2 p-2', className)}
        {...props}
      />
    );
  },
);
CommandList.displayName = 'CommandList';

/** Shown when nothing matches the search (and while the list is empty). */
export const CommandEmpty = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const ctx = useCommand('CommandEmpty');
    if (!ctx.ready || ctx.count > 0) return null;
    return (
      <div
        ref={ref}
        role="status"
        data-slot="command-empty"
        className={cn('px-4 py-10 text-center text-body font-medium text-ink-2', className)}
        {...props}
      />
    );
  },
);
CommandEmpty.displayName = 'CommandEmpty';

export interface CommandGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The small title above its items. */
  heading?: React.ReactNode;
}

/** Items under a heading. It hides itself when none of them match. */
export const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ className, heading, children, ...props }, ref) => {
    const ctx = useCommand('CommandGroup');
    const registry = useRegistry();
    const headingId = `${React.useId()}-heading`;
    return (
      <GroupContext.Provider value={registry}>
        <div
          ref={ref}
          role="group"
          aria-labelledby={heading ? headingId : undefined}
          data-slot="command-group"
          hidden={ctx.ready && registry.count === 0}
          className={cn('not-first:mt-2', className)}
          {...props}
        >
          {heading && (
            <div id={headingId} aria-hidden className="px-3 pb-1 pt-2 text-caption font-semibold text-ink-2">
              {heading}
            </div>
          )}
          {children}
        </div>
      </GroupContext.Provider>
    );
  },
);
CommandGroup.displayName = 'CommandGroup';

export interface CommandItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** The text the search is matched against. Defaults to the item's own text. */
  value?: string;
  /** More words that should find it: synonyms, the old name, a translation… */
  keywords?: readonly string[];
  /** Runs on click, tap or Enter, with the item's value. */
  onSelect?: (value: string) => void;
  disabled?: boolean;
  /** An icon before the text. */
  leading?: React.ReactNode;
  /**
   * A shortcut on the right, as a hint ("mod+shift+p", drawn with Kbd). It doesn't
   * bind the keys. Not shown on React Native.
   */
  shortcut?: string;
}

/** One result. The highlighted one (arrow keys or the pointer) runs on Enter. */
export const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(
  ({ className, value, keywords, onSelect, disabled, leading, shortcut, children, onPointerMove, onClick, ...props }, ref) => {
    const ctx = useCommand('CommandItem');
    const group = React.useContext(GroupContext);
    const id = `${React.useId()}-item`;
    const text = value ?? textOf(children);
    const visible = ctx.matches(text, keywords);
    const { register } = ctx;
    const groupRegister = group?.register;

    useIsoLayoutEffect(() => {
      if (!visible) return;
      const out = [register(id), groupRegister?.(id)];
      return () => out.forEach((off) => off?.());
    }, [visible, id, register, groupRegister]);

    if (!visible) return null;
    const active = ctx.activeId === id;
    return (
      <div
        ref={ref}
        id={id}
        role="option"
        aria-selected={active}
        aria-disabled={disabled || undefined}
        data-slot="command-item"
        data-value={text}
        className={cn(
          'relative flex min-h-11 cursor-pointer select-none items-center gap-3 rounded-item px-3 py-2',
          'text-body font-medium text-ink',
          // The highlight shows while the command is in use (focused or under the pointer).
          'group-focus-within/command:aria-selected:bg-fill group-hover/command:aria-selected:bg-fill',
          'aria-disabled:pointer-events-none aria-disabled:opacity-45',
          '[&_svg:not([class*=size-])]:size-5 [&_svg]:shrink-0',
          className,
        )}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (!disabled && !active) ctx.setActiveId(id);
        }}
        onClick={(e) => {
          onClick?.(e);
          if (!disabled && !e.defaultPrevented) onSelect?.(text);
        }}
        {...props}
      >
        {leading && <span className="flex text-ink-2">{leading}</span>}
        {children}
        {shortcut && <Kbd keys={shortcut} className="ml-auto pl-3" />}
      </div>
    );
  },
);
CommandItem.displayName = 'CommandItem';

export interface CommandSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Keep it while searching too (by default it hides, since groups come and go). */
  alwaysRender?: boolean;
}

/** A thin line between groups. */
export const CommandSeparator = React.forwardRef<HTMLDivElement, CommandSeparatorProps>(
  ({ className, alwaysRender, ...props }, ref) => {
    const ctx = useCommand('CommandSeparator');
    if (ctx.search.trim() && !alwaysRender) return null;
    return (
      <div
        ref={ref}
        role="separator"
        data-slot="command-separator"
        className={cn('mx-3 my-2 h-px bg-line', className)}
        {...props}
      />
    );
  },
);
CommandSeparator.displayName = 'CommandSeparator';

export interface CommandDialogProps extends Omit<CommandProps, 'title'> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Keys that open and close it from anywhere on the page, such as "mod+k"
   * (⌘K on a Mac, Ctrl+K elsewhere). Pass several in an array: ["mod+k", "/"].
   */
  shortcut?: string | string[];
  /** Its name for screen readers (not shown): "Search the docs". Also labels the input and list. */
  title?: string;
  /** Where it's mounted (document.body by default), as on DialogContent. */
  container?: HTMLElement | null;
  /** Width: 448 (md) or 576 px (lg, the default). */
  size?: 'md' | 'lg';
}

/**
 * Command in a dialog near the top of the screen: the palette that opens with
 * ⌘K. Escape or a click outside closes it, and the search starts empty each time.
 * Close it yourself in the items' onSelect.
 *
 *   const [open, setOpen] = useState(false);
 *   <CommandDialog open={open} onOpenChange={setOpen} shortcut="mod+k" title="Search the docs">
 *     <CommandInput placeholder="Search…" />
 *     <CommandList>…</CommandList>
 *   </CommandDialog>
 */
export function CommandDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  shortcut,
  title = 'Search',
  container,
  size = 'lg',
  className,
  label,
  children,
  ...props
}: CommandDialogProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const openRef = React.useRef(open);
  openRef.current = open;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  useShortcut(shortcut ?? [], () => setOpen(!openRef.current), { enabled: !!shortcut });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        placement="center"
        size={size}
        showClose={false}
        container={container}
        aria-describedby={undefined}
        className="top-[max(1rem,12dvh)] mt-0 max-h-[calc(100dvh-2rem)] gap-0 overflow-hidden p-0"
      >
        <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
        <Command label={label ?? title} className={cn('rounded-none bg-transparent shadow-none', className)} {...props}>
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}
