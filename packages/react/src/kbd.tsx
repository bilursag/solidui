'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';

/** Whether the page runs on a Mac, iPhone or iPad (⌘ instead of Ctrl). */
function detectApple() {
  if (typeof navigator === 'undefined') return true;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || nav.userAgent);
}

const noSubscribe = () => () => {};

/**
 * True on Apple platforms. The server and the first render assume Apple (⌘),
 * then it switches to Ctrl on other systems without a hydration error.
 */
export function useIsApple() {
  return React.useSyncExternalStore(noSubscribe, detectApple, () => true);
}

// What each key name shows, and what a screen reader says for it.
const appleKeys: Record<string, [string, string]> = {
  mod: ['⌘', 'Command'], cmd: ['⌘', 'Command'], meta: ['⌘', 'Command'], command: ['⌘', 'Command'],
  ctrl: ['⌃', 'Control'], control: ['⌃', 'Control'],
  alt: ['⌥', 'Option'], option: ['⌥', 'Option'],
  shift: ['⇧', 'Shift'],
};
const otherKeys: Record<string, [string, string]> = {
  mod: ['Ctrl', 'Control'], ctrl: ['Ctrl', 'Control'], control: ['Ctrl', 'Control'],
  cmd: ['Win', 'Windows'], meta: ['Win', 'Windows'], command: ['Win', 'Windows'],
  alt: ['Alt', 'Alt'], option: ['Alt', 'Alt'],
  shift: ['Shift', 'Shift'],
};
const commonKeys: Record<string, [string, string]> = {
  enter: ['↵', 'Enter'], return: ['↵', 'Enter'],
  esc: ['Esc', 'Escape'], escape: ['Esc', 'Escape'],
  tab: ['Tab', 'Tab'], space: ['Space', 'Space'],
  backspace: ['⌫', 'Backspace'], delete: ['⌦', 'Delete'],
  up: ['↑', 'Up'], down: ['↓', 'Down'], left: ['←', 'Left'], right: ['→', 'Right'],
  arrowup: ['↑', 'Up'], arrowdown: ['↓', 'Down'], arrowleft: ['←', 'Left'], arrowright: ['→', 'Right'],
};

/** Splits "mod+shift+k" into keys. A literal "+" is written "plus" (or as the last key: "mod++"). */
function splitKeys(keys: string) {
  const parts = keys.split('+');
  const out: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === '' && i === parts.length - 1 && out.length) out.push('+');
    else if (parts[i] !== '') out.push(parts[i] === 'plus' ? '+' : parts[i]);
  }
  return out;
}

function keyLabel(key: string, apple: boolean): [string, string] {
  const k = key.toLowerCase();
  const found = (apple ? appleKeys : otherKeys)[k] ?? commonKeys[k];
  if (found) return found;
  const shown = key.length === 1 ? key.toUpperCase() : key;
  return [shown, shown];
}

const kbdBase =
  'inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-[6px] bg-fill px-1 font-rounded text-micro font-semibold text-ink-2 shadow-[inset_0_-1px_0_var(--color-line)]';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * A shortcut to spell out, keys joined by "+": "mod+k", "shift+enter", "esc".
   * `mod` is ⌘ on Apple devices and Ctrl elsewhere; ⌥ ⇧ ↵ and the arrows are drawn
   * as symbols, with their names for screen readers. Without `keys`, the children are shown as they are.
   */
  keys?: string;
}

/**
 * A keyboard key, or a combination of them (`keys="mod+k"`). It is only a label:
 * to react to the keys, use `useShortcut` (or `shortcut` on CommandDialog).
 *
 *   <Kbd keys="mod+k" />   ⌘ K on a Mac, Ctrl K elsewhere
 *   <Kbd>Esc</Kbd>
 */
export const Kbd = React.forwardRef<HTMLElement, KbdProps>(({ keys, className, children, ...props }, ref) => {
  const apple = useIsApple();
  if (keys === undefined) {
    return (
      <kbd ref={ref} data-slot="kbd" className={cn(kbdBase, className)} {...props}>
        {children}
      </kbd>
    );
  }
  const labels = splitKeys(keys).map((k) => keyLabel(k, apple));
  return (
    <kbd
      ref={ref}
      data-slot="kbd"
      aria-label={props['aria-label'] ?? labels.map(([, spoken]) => spoken).join(' ')}
      className={cn('inline-flex shrink-0 items-center gap-1', className)}
      {...props}
    >
      {labels.map(([shown], i) => (
        <kbd key={i} aria-hidden className={kbdBase}>
          {shown}
        </kbd>
      ))}
    </kbd>
  );
});
Kbd.displayName = 'Kbd';

const keyAliases: Record<string, string> = {
  esc: 'escape', return: 'enter', space: ' ', plus: '+', del: 'delete',
  up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright',
};

/** Whether a keydown matches a shortcut such as "mod+k" (`mod` = ⌘ on Apple, Ctrl elsewhere). */
export function matchesShortcut(event: KeyboardEvent | React.KeyboardEvent, keys: string, apple = detectApple()) {
  const parts = splitKeys(keys.toLowerCase());
  const key = parts.pop();
  if (!key) return false;
  const mods = new Set(parts);
  const wantMeta = mods.has('meta') || mods.has('cmd') || mods.has('command') || (apple && mods.has('mod'));
  const wantCtrl = mods.has('ctrl') || mods.has('control') || (!apple && mods.has('mod'));
  const wantAlt = mods.has('alt') || mods.has('option');
  const wantShift = mods.has('shift');
  const pressed = event.key.toLowerCase();
  const target = keyAliases[key] ?? key;
  // A symbol typed with Shift ("?" or "/" on some layouts) matches whether Shift was held or not.
  const isSymbol = target.length === 1 && !/[a-z0-9]/.test(target);
  // With ⌥ held, a Mac types another character ("π" for P): fall back to the physical key.
  const code = event.code.toLowerCase();
  const sameKey = pressed === target || code === `key${target}` || code === `digit${target}`;
  return (
    sameKey &&
    event.metaKey === wantMeta &&
    event.ctrlKey === wantCtrl &&
    event.altKey === wantAlt &&
    (isSymbol || event.shiftKey === wantShift)
  );
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el || !el.tagName) return false;
  return el.isContentEditable || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT';
}

export interface UseShortcutOptions {
  /** Turns the listener off without unmounting (on by default). */
  enabled?: boolean;
  /**
   * Whether the shortcut also fires while typing in a field. By default only
   * shortcuts with ⌘, Ctrl or Alt do ("/" or "k" alone would get in the way of typing).
   */
  whileTyping?: boolean;
}

/**
 * Calls `handler` when the keys are pressed anywhere on the page, and stops the
 * browser's own action for them. Same syntax as `<Kbd keys>`.
 *
 *   useShortcut('mod+k', () => setOpen((o) => !o));
 *   useShortcut('/', () => searchRef.current?.focus());
 */
export function useShortcut(
  keys: string | string[],
  handler: (event: KeyboardEvent) => void,
  { enabled = true, whileTyping }: UseShortcutOptions = {},
) {
  const handlerRef = React.useRef(handler);
  React.useEffect(() => {
    handlerRef.current = handler;
  });
  const list = Array.isArray(keys) ? keys.join('\n') : keys;
  React.useEffect(() => {
    if (!enabled) return;
    const apple = detectApple();
    const combos = list.split('\n');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.isComposing) return;
      const hit = combos.find((c) => matchesShortcut(event, c, apple));
      if (!hit) return;
      const withModifier = /(^|\+)(mod|cmd|meta|command|ctrl|control|alt|option)\+/i.test(hit);
      if (isTyping(event.target) && !(whileTyping ?? withModifier)) return;
      event.preventDefault();
      handlerRef.current(event);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [list, enabled, whileTyping]);
}
