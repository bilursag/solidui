'use client';
import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';
import { PopoverContent } from './popover.js';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  textOf,
  type CommandGroupProps,
  type CommandInputProps,
  type CommandProps,
  type CommandSeparatorProps,
} from './command.js';

type ComboboxCtx = {
  value: string | undefined;
  select: (value: string, label: React.ReactNode) => void;
  open: boolean;
  disabled?: boolean;
  /** Each item's text by value, so the trigger can show the chosen one while the list is closed. */
  labels: Map<string, React.ReactNode>;
  command: Pick<CommandProps, 'search' | 'onSearchChange' | 'shouldFilter' | 'filter' | 'loop'>;
};
const ComboboxContext = React.createContext<ComboboxCtx | null>(null);

function useCombobox(part: string) {
  const ctx = React.useContext(ComboboxContext);
  if (!ctx) throw new Error(`${part} must be inside a Combobox.`);
  return ctx;
}

/** Walks the element tree for ComboboxItem elements (inside ComboboxContent, ComboboxList and ComboboxGroup). */
function collectLabels(children: React.ReactNode, into: Map<string, React.ReactNode>) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(child)) return;
    if (child.type === ComboboxItem && typeof child.props.value === 'string') into.set(child.props.value, child.props.children);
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
  /** Whether the list is open (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /** For forms: a hidden input with the chosen value. */
  name?: string;
  /** The search text, controlled (it starts empty each time the list opens otherwise). */
  search?: string;
  onSearchChange?: (search: string) => void;
  /** Whether it hides the items that don't match (on by default). Turn it off when the items come filtered from a server. */
  shouldFilter?: boolean;
  /** Decides whether an item matches. By default every word of the search has to appear in its text or keywords, ignoring case and accents. */
  filter?: CommandProps['filter'];
  /** Whether ↓ on the last item goes back to the first. Off by default. */
  loop?: boolean;
  children: React.ReactNode;
}

/**
 * Pick one option from a long list by typing: Select's field, with a search box
 * on top of the list. Typing filters it (ignoring case and accents), ↑ ↓ move
 * through it and Enter picks; the chosen option is ticked and highlighted when it
 * opens again. Built on Popover and Command.
 *
 *   <Field label="Country">
 *     <Combobox value={country} onValueChange={setCountry}>
 *       <ComboboxTrigger><ComboboxValue placeholder="Choose a country" /></ComboboxTrigger>
 *       <ComboboxContent>
 *         <ComboboxInput placeholder="Search countries…" />
 *         <ComboboxList>
 *           <ComboboxEmpty>No country found</ComboboxEmpty>
 *           <ComboboxItem value="cl">Chile</ComboboxItem>
 *           <ComboboxItem value="ar" keywords={['AR']}>Argentina</ComboboxItem>
 *         </ComboboxList>
 *       </ComboboxContent>
 *     </Combobox>
 *   </Field>
 *
 * For a handful of options, Select is quicker.
 */
export function Combobox({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled,
  name,
  search,
  onSearchChange,
  shouldFilter,
  filter,
  loop,
  children,
}: ComboboxProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
  // The text of the last item picked, for items the tree walk can't see (inside your own components).
  const [picked, setPicked] = React.useState<{ value: string; label: React.ReactNode } | null>(null);
  const value = valueProp ?? inner;
  const open = openProp ?? innerOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInnerOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const labels = collectLabels(children, new Map());
  if (picked && !labels.has(picked.value)) labels.set(picked.value, picked.label);
  const ctx: ComboboxCtx = {
    value,
    open,
    disabled,
    labels,
    command: { search, onSearchChange, shouldFilter, filter, loop },
    select: (next, label) => {
      setPicked({ value: next, label });
      if (next !== value) {
        if (valueProp === undefined) setInner(next);
        onValueChange?.(next);
      }
      setOpen(false);
    },
  };
  return (
    <ComboboxContext.Provider value={ctx}>
      <PopoverPrimitive.Root open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
        {children}
      </PopoverPrimitive.Root>
      {name && <input type="hidden" name={name} value={value ?? ''} />}
    </ComboboxContext.Provider>
  );
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

const Chevrons = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    <path d="M7.5 9.5L12 5l4.5 4.5M7.5 14.5L12 19l4.5-4.5" />
  </svg>
);

export interface ComboboxTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 44, 52 (default) or 56 px tall, like Input and Select; 36, 40 or 44 on a desktop. */
  size?: keyof typeof heights;
  /** Red ring. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** An icon before the value. */
  leading?: React.ReactNode;
}

/** The field that shows the chosen option (put a ComboboxValue inside) and opens the list. Looks like SelectTrigger. */
export const ComboboxTrigger = React.forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  ({ className, size = 'md', invalid, leading, children, ...props }, ref) => {
    const ctx = useCombobox('ComboboxTrigger');
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    const empty = ctx.value === undefined || ctx.value === '';
    return (
      <PopoverPrimitive.Trigger
        ref={ref}
        type="button"
        role="combobox"
        data-slot="combobox-trigger"
        id={props.id ?? field?.id}
        disabled={ctx.disabled || props.disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={props['aria-describedby'] ?? field?.describedBy}
        data-placeholder={empty ? '' : undefined}
        className={cn(
          'group/combobox press-spring flex w-full cursor-pointer items-center gap-2.5 rounded-row bg-fill px-4 text-left',
          'font-rounded text-body font-medium text-ink outline-none',
          'hover:bg-fill-strong',
          'focus-visible:bg-surface focus-visible:shadow-raised focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-focus focus-visible:outline-offset-0',
          'data-[state=open]:bg-surface data-[state=open]:shadow-raised',
          'aria-invalid:outline-2 aria-invalid:outline-solid aria-invalid:outline-danger aria-invalid:outline-offset-0',
          'disabled:pointer-events-none disabled:opacity-45',
          'data-placeholder:text-ink-3',
          heights[size],
          className,
        )}
        {...props}
      >
        {leading && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{leading}</span>}
        {children}
        <Chevrons className="ml-auto size-4.5 shrink-0 text-ink-2" />
      </PopoverPrimitive.Trigger>
    );
  },
);
ComboboxTrigger.displayName = 'ComboboxTrigger';

export interface ComboboxValueProps {
  /** Shown while nothing is chosen. */
  placeholder?: React.ReactNode;
  /** Your own rendering of the chosen option; by default, the chosen item's text. */
  children?: React.ReactNode;
  className?: string;
}

/** The chosen option's text, or the placeholder. */
export function ComboboxValue({ placeholder, children, className }: ComboboxValueProps) {
  const ctx = useCombobox('ComboboxValue');
  const chosen = ctx.value ? (children ?? ctx.labels.get(ctx.value) ?? ctx.value) : undefined;
  return (
    <span data-slot="combobox-value" className={cn('min-w-0 flex-1 truncate', className)}>
      {chosen ?? placeholder}
    </span>
  );
}

export interface ComboboxContentProps extends Omit<React.ComponentPropsWithoutRef<typeof PopoverContent>, 'children'> {
  /** The list's name for screen readers ("Countries"). Also names the search box. Translate it here. */
  label?: string;
  children: React.ReactNode;
}

/**
 * The panel under the field: a ComboboxInput on top and a ComboboxList under it.
 * As wide as the field (at least 240 px); `align` and `className` change that.
 */
export const ComboboxContent = React.forwardRef<React.ComponentRef<typeof PopoverContent>, ComboboxContentProps>(
  ({ className, label = 'Options', align = 'start', children, ...props }, ref) => {
    const ctx = useCombobox('ComboboxContent');
    return (
      <PopoverContent
        ref={ref}
        align={align}
        aria-label={label}
        data-slot="combobox-content"
        className={cn('w-(--radix-popover-trigger-width) min-w-60 gap-0 overflow-hidden p-0', className)}
        {...props}
      >
        <Command label={label} className="rounded-none bg-transparent shadow-none" {...ctx.command}>
          {children}
        </Command>
      </PopoverContent>
    );
  },
);
ComboboxContent.displayName = 'ComboboxContent';

/** The search box on top of the list. It takes focus when the list opens. */
export const ComboboxInput = React.forwardRef<HTMLInputElement, CommandInputProps>(({ className, ...props }, ref) => (
  <CommandInput ref={ref} className={cn('h-12 gap-2.5 px-4', className)} {...props} />
));
ComboboxInput.displayName = 'ComboboxInput';

/** The scrolling list of items (288 px tall at most; change it with `max-h-*`). */
export const ComboboxList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <CommandList
      ref={ref}
      className={cn('max-h-[min(18rem,calc(var(--radix-popover-content-available-height)-3rem))] p-1.5', className)}
      {...props}
    />
  ),
);
ComboboxList.displayName = 'ComboboxList';

/** Shown when nothing matches the search. */
export const ComboboxEmpty = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <CommandEmpty ref={ref} className={cn('py-6 text-body-sm', className)} {...props} />,
);
ComboboxEmpty.displayName = 'ComboboxEmpty';

/** Items under a heading. It hides itself when none of them match. */
export const ComboboxGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>((props, ref) => (
  <CommandGroup ref={ref} {...props} />
));
ComboboxGroup.displayName = 'ComboboxGroup';

/** A thin line between groups (hidden while searching, unless alwaysRender). */
export const ComboboxSeparator = React.forwardRef<HTMLDivElement, CommandSeparatorProps>(({ className, ...props }, ref) => (
  <CommandSeparator ref={ref} className={cn('my-1.5', className)} {...props} />
));
ComboboxSeparator.displayName = 'ComboboxSeparator';

export interface ComboboxItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** What the Combobox's value becomes when it's picked. */
  value: string;
  /** More words that find it: a code, a synonym, the old name… Its text always does. */
  keywords?: readonly string[];
  disabled?: boolean;
  /** An icon before the text. */
  leading?: React.ReactNode;
  /** Runs when it's picked, alongside the Combobox's onValueChange. */
  onSelect?: (value: string) => void;
}

/** One option. Its text (the children) is what the search matches and what the field shows once it's chosen. */
export const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(
  ({ value, keywords, onSelect, className, children, ...props }, ref) => {
    const ctx = useCombobox('ComboboxItem');
    const checked = ctx.value === value;
    return (
      <CommandItem
        ref={ref}
        value={textOf(children)}
        keywords={keywords}
        data-checked={checked || undefined}
        aria-checked={checked}
        // No data-slot of its own: Command finds its items by data-slot="command-item".
        onSelect={() => {
          ctx.select(value, children);
          onSelect?.(value);
        }}
        className={cn('pr-9 data-checked:font-semibold', className)}
        {...props}
      >
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {checked && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="absolute right-3 size-4 text-brand-ink"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        )}
      </CommandItem>
    );
  },
);
ComboboxItem.displayName = 'ComboboxItem';
