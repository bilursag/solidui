'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';
import { useField, useFieldInvalid } from './input.js';
import { addTags, endsTag, splitTags, type TagRejectReason } from './lib/tags.js';

export type { TagRejectReason } from './lib/tags.js';

export interface TagInputLabels {
  /** The ✕ button's name. Default "Remove {tag}". */
  remove: (tag: string) => string;
  /** Announced to screen readers. Default "{tag} added" and "{tag} removed". */
  added: (tag: string) => string;
  removed: (tag: string) => string;
}

const defaultLabels: TagInputLabels = {
  remove: (tag) => `Remove ${tag}`,
  added: (tag) => `${tag} added`,
  removed: (tag) => `${tag} removed`,
};

export interface TagInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'max'> {
  /** The tags (controlled). Pair it with `onValueChange`. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  /** Characters that end a tag as you type or paste, besides Enter. Default [","]. */
  delimiters?: string[];
  /** The most tags it takes. */
  max?: number;
  /** Return false to turn a tag down (an email that isn't one, say). It stays in the box to fix. */
  validate?: (tag: string, tags: string[]) => boolean;
  /** Lets the same tag in twice. Off by default: "Design" and "design" count as one. */
  allowDuplicates?: boolean;
  /** Adds what's typed when the box loses focus (on by default). */
  addOnBlur?: boolean;
  /** Called when a tag is turned down, with why: show an error with it. */
  onReject?: (tag: string, reason: TagRejectReason) => void;
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  /** What screen readers hear. Translate them here. */
  labels?: Partial<TagInputLabels>;
}

/** A key that stays with a tag when others are removed: its text, and which repeat of it (with allowDuplicates). */
function tagKey(tags: string[], index: number) {
  const tag = tags[index];
  return `${tag}\u0000${tags.slice(0, index).filter((t) => t === tag).length}`;
}

const heights = { sm: 'min-h-control-sm', md: 'min-h-control-md', lg: 'min-h-control-lg' } as const;
// Chips (and the text box beside them) a step shorter than the field, so it keeps its height with one row.
const chipHeights = {
  sm: 'h-[calc(var(--spacing-control-sm)-0.75rem)]',
  md: 'h-[calc(var(--spacing-control-md)-0.75rem)]',
  lg: 'h-[calc(var(--spacing-control-lg)-0.75rem)]',
} as const;

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden className="size-3.5">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}

/**
 * A text box that turns what you type into tags: Enter or a comma adds one, and
 * pasting "a, b, c" adds three. Each tag is a chip with a ✕. Backspace in the empty
 * box removes the last tag; ← moves to the chips, where Backspace or Delete removes
 * the focused one. Repeats are turned down (ignoring case), and so are tags that
 * `validate` refuses or past `max`: `onReject` says why, and the text stays to fix.
 *
 * Looks like Input; inside a <Field>, the label names the box and the hint and error
 * describe it. `name` sends one form value per tag. `className` goes to the box;
 * other props (placeholder, autoFocus…) to the <input>.
 */
export const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      delimiters = [','],
      max,
      validate,
      allowDuplicates = false,
      addOnBlur = true,
      onReject,
      size = 'md',
      invalid,
      disabled,
      name,
      labels: labelsProp,
      className,
      id,
      placeholder,
      onKeyDown,
      onBlur,
      onPaste,
      ...props
    },
    ref,
  ) => {
    const labels = { ...defaultLabels, ...labelsProp };
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    const [inner, setInner] = React.useState<string[]>(defaultValue ?? []);
    const tags = valueProp ?? inner;
    const [text, setText] = React.useState('');
    const [rejected, setRejected] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState('');
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const chipsRef = React.useRef<HTMLDivElement>(null);
    const full = max !== undefined && tags.length >= max;

    const setTags = (next: string[]) => {
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    };

    /** Adds the pieces it can; returns what's left (the turned-down ones) to keep in the box. */
    const add = (pieces: string[]) => {
      const { next, added, rejected } = addTags(tags, pieces, { max, allowDuplicates, validate });
      if (added.length) {
        setTags(next);
        setAnnouncement(added.map(labels.added).join(', '));
      }
      // After the change, so an error set here outlives one cleared in onValueChange.
      for (const r of rejected) onReject?.(r.tag, r.reason);
      setRejected(rejected.length > 0);
      return rejected.map((r) => r.tag).join(delimiters[0] ? `${delimiters[0]} ` : ' ');
    };

    const commit = (raw: string) => {
      const pieces = splitTags(raw, delimiters);
      setText(pieces.length ? add(pieces) : '');
    };

    const remove = (index: number) => {
      const tag = tags[index];
      setTags(tags.filter((_, i) => i !== index));
      setAnnouncement(labels.removed(tag));
    };

    // After a tag is removed from the keyboard: focus the one that takes its place, the one before it, or the box.
    const focusAfterRemove = React.useRef<number | null>(null);
    React.useLayoutEffect(() => {
      const index = focusAfterRemove.current;
      if (index === null) return;
      focusAfterRemove.current = null;
      const buttons = chipButtons();
      (buttons[Math.min(index, buttons.length - 1)] ?? inputRef.current)?.focus();
    }, [tags]);

    const chipButtons = () => [...(chipsRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="tag-remove"]') ?? [])];

    const onChipKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const buttons = chipButtons();
      if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        focusAfterRemove.current = index;
        remove(index);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        buttons[index - 1]?.focus();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        (buttons[index + 1] ?? inputRef.current)?.focus();
      }
    };

    return (
      <div
        data-slot="tag-input"
        data-invalid={isInvalid || rejected || undefined}
        data-disabled={disabled || undefined}
        onClick={(e) => {
          if (e.target === e.currentTarget) inputRef.current?.focus();
        }}
        className={cn(
          'group/tags press-spring flex w-full cursor-text flex-wrap items-center gap-1.5 rounded-row bg-fill py-1.5 pl-1.5 pr-4',
          'font-rounded text-body font-medium text-ink',
          'hover:bg-fill-strong',
          'has-[input:focus-visible]:bg-surface has-[input:focus-visible]:shadow-raised',
          'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-offset-0',
          'data-invalid:outline-2 data-invalid:outline-danger data-invalid:outline-offset-0',
          'data-disabled:pointer-events-none data-disabled:opacity-45 has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-45',
          tags.length === 0 && 'pl-4',
          heights[size],
          className,
        )}
      >
        {tags.length > 0 && (
          <div ref={chipsRef} className="contents">
            {tags.map((tag, i) => (
              <span
                key={tagKey(tags, i)}
                data-slot="tag"
                className={cn(
                  'inline-flex min-w-0 max-w-full items-center gap-1 rounded-pill bg-surface pl-3 pr-1 shadow-soft',
                  'text-body-sm font-semibold text-ink animate-sui-pop-in',
                  chipHeights[size],
                )}
              >
                <span className="truncate">{tag}</span>
                <button
                  type="button"
                  data-slot="tag-remove"
                  tabIndex={-1}
                  disabled={disabled}
                  aria-label={labels.remove(tag)}
                  onClick={() => {
                    remove(i);
                    inputRef.current?.focus();
                  }}
                  onKeyDown={(e) => onChipKeyDown(e, i)}
                  className={cn(
                    'press-spring flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-pill text-ink-2 outline-none',
                    'hover:bg-fill-strong hover:text-ink active:scale-[var(--sui-press-icon)] focus-visible:focus-ring',
                  )}
                >
                  <XIcon />
                </button>
              </span>
            ))}
          </div>
        )}
        <input
          ref={(el) => {
            inputRef.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) ref.current = el;
          }}
          id={id ?? field?.id}
          aria-invalid={isInvalid || rejected || undefined}
          aria-describedby={props['aria-describedby'] ?? field?.describedBy}
          disabled={disabled}
          enterKeyHint="enter"
          autoComplete="off"
          value={text}
          placeholder={tags.length ? undefined : placeholder}
          onChange={(e) => {
            const next = e.target.value;
            setRejected(false);
            // A delimiter typed (or pasted, or an autofill) ends the tag before it.
            if (endsTag(next, delimiters)) commit(next);
            else setText(next);
          }}
          onPaste={(e) => {
            onPaste?.(e);
            const pasted = e.clipboardData.getData('text');
            if (e.defaultPrevented || !/[\n\r]/.test(pasted)) return;
            // Line breaks don't survive a one-line input: split them here.
            e.preventDefault();
            commit(text + pasted);
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e);
            if (e.defaultPrevented) return;
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              if (text.trim()) e.preventDefault();
              commit(text);
            } else if (e.key === 'Backspace' && text === '' && tags.length) {
              e.preventDefault();
              remove(tags.length - 1);
            } else if (e.key === 'ArrowLeft' && e.currentTarget.selectionStart === 0 && e.currentTarget.selectionEnd === 0) {
              const buttons = chipButtons();
              if (buttons.length) {
                e.preventDefault();
                buttons[buttons.length - 1].focus();
              }
            }
          }}
          onBlur={(e) => {
            onBlur?.(e);
            if (addOnBlur && text.trim()) commit(text);
          }}
          className={cn(
            'min-w-16 flex-1 bg-transparent px-1 outline-none placeholder:text-ink-3',
            '[font:inherit] text-inherit',
            chipHeights[size],
            full && 'min-w-8',
            // Nothing to type while disabled: no room kept beside the tags.
            disabled && tags.length > 0 && 'w-0 min-w-0 flex-none px-0',
          )}
          {...props}
        />
        {name && tags.map((tag, i) => <input key={i} type="hidden" name={name} value={tag} />)}
        <span aria-live="polite" className="sr-only">
          {announcement}
        </span>
      </div>
    );
  },
);
TagInput.displayName = 'TagInput';
