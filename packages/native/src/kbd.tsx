import * as React from 'react';
import { Platform, View, type ViewProps } from 'react-native';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';

const apple = Platform.OS === 'ios' || Platform.OS === 'macos';

// What each key name shows, and what a screen reader says for it.
const appleKeys: Record<string, [string, string]> = {
  mod: ['⌘', 'Command'], cmd: ['⌘', 'Command'], meta: ['⌘', 'Command'], command: ['⌘', 'Command'],
  ctrl: ['⌃', 'Control'], control: ['⌃', 'Control'],
  alt: ['⌥', 'Option'], option: ['⌥', 'Option'],
  shift: ['⇧', 'Shift'],
};
const otherKeys: Record<string, [string, string]> = {
  mod: ['Ctrl', 'Control'], ctrl: ['Ctrl', 'Control'], control: ['Ctrl', 'Control'],
  cmd: ['Meta', 'Meta'], meta: ['Meta', 'Meta'], command: ['Meta', 'Meta'],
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

function splitKeys(keys: string) {
  const parts = keys.split('+');
  const out: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === '' && i === parts.length - 1 && out.length) out.push('+');
    else if (parts[i] !== '') out.push(parts[i] === 'plus' ? '+' : parts[i]);
  }
  return out;
}

function keyLabel(key: string): [string, string] {
  const k = key.toLowerCase();
  const found = (apple ? appleKeys : otherKeys)[k] ?? commonKeys[k];
  if (found) return found;
  const shown = key.length === 1 ? key.toUpperCase() : key;
  return [shown, shown];
}

function Key({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View
      className="h-5 min-w-5 items-center justify-center rounded-[6px] bg-fill px-1"
      style={{ borderBottomWidth: 1, borderBottomColor: colors.line }}
    >
      <Text variant="micro" weight="semibold" tone="ink-2">
        {children}
      </Text>
    </View>
  );
}

export interface KbdProps extends ViewProps {
  /**
   * A shortcut to spell out, keys joined by "+": "mod+k", "shift+enter", "esc".
   * `mod` is ⌘ on iOS and Ctrl on Android. Without `keys`, the children are shown as they are.
   */
  keys?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * A keyboard key, or a combination of them, for hints next to actions on iPad
 * and other devices with a keyboard. Same API as @bilursag/solidui-react.
 */
export function Kbd({ keys, className, children, ...props }: KbdProps) {
  if (keys === undefined) {
    return (
      <View className={cx('flex-row', className)} {...props}>
        <Key>{children}</Key>
      </View>
    );
  }
  const labels = splitKeys(keys).map(keyLabel);
  return (
    <View
      accessible
      accessibilityLabel={props.accessibilityLabel ?? labels.map(([, spoken]) => spoken).join(' ')}
      className={cx('flex-row items-center gap-1', className)}
      {...props}
    >
      {labels.map(([shown], i) => (
        <Key key={i}>{shown}</Key>
      ))}
    </View>
  );
}

export interface UseShortcutOptions {
  enabled?: boolean;
  whileTyping?: boolean;
}

/**
 * Parity with @bilursag/solidui-react, where it listens for the keys on the page.
 * React Native has no global keyboard events, so here it does nothing.
 */
export function useShortcut(
  _keys: string | string[],
  _handler: (event: unknown) => void,
  _options: UseShortcutOptions = {},
) {}
