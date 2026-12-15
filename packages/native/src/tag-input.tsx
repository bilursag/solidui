import * as React from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion, typeScale } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useField, useFieldInvalid } from './input.js';
import { useHint } from './hint.js';
import { addTags, endsTag, splitTags, type TagRejectReason } from './tags.js';

export type { TagRejectReason } from './tags.js';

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
  extends Omit<TextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'editable' | 'children'> {
  /** The tags (controlled). Pair it with `onValueChange`. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  /** Characters that end a tag as you type or paste, besides the return key. Default [","]. */
  delimiters?: string[];
  /** The most tags it takes. */
  max?: number;
  /** Return false to turn a tag down. It stays in the box to fix. */
  validate?: (tag: string, tags: string[]) => boolean;
  /** Lets the same tag in twice. Off by default: "Design" and "design" count as one. */
  allowDuplicates?: boolean;
  /** Adds what's typed when the box loses focus (on by default). */
  addOnBlur?: boolean;
  /** Called when a tag is turned down, with why: show an error with it. */
  onReject?: (tag: string, reason: TagRejectReason) => void;
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  disabled?: boolean;
  /** Light haptic when a tag is added or removed (on by default). */
  haptics?: boolean;
  /** What screen readers hear. Translate them here. */
  labels?: Partial<TagInputLabels>;
  className?: string;
}

/** A key that stays with a tag when others are removed: its text, and which repeat of it (with allowDuplicates). */
function tagKey(tags: string[], index: number) {
  const tag = tags[index];
  return `${tag}\u0000${tags.slice(0, index).filter((t) => t === tag).length}`;
}

const heights = { sm: 'min-h-control-sm', md: 'min-h-control-md', lg: 'min-h-control-lg' } as const;
// Chips a step shorter than the field (12 pt), so it keeps its height with one row of them.
const chipHeight = { sm: 32, md: 40, lg: 44 } as const;

const web = Platform.OS === 'web';
const popIn = web ? FadeIn.duration(motion.durationFade) : ZoomIn.springify().damping(18).stiffness(320);

/** An ✕ drawn with two bars. */
function XGlyph({ color }: { color: string }) {
  return (
    <View style={styles.x}>
      <View style={[styles.bar, { backgroundColor: color, transform: [{ rotate: '45deg' }] }]} />
      <View style={[styles.bar, { backgroundColor: color, transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

/**
 * A text box that turns what you type into tags, the same API as on the web:
 * the return key or a comma adds one, and pasting "a, b, c" adds three. Each tag is
 * a chip with an ✕; Backspace in the empty box removes the last one. Repeats
 * (ignoring case), tags `validate` refuses and tags past `max` are turned down:
 * `onReject` says why, and the text stays to fix. Screen readers hear each tag
 * added or removed. Inside a <Field>, the label names the box.
 */
export const TagInput: React.ForwardRefExoticComponent<TagInputProps & React.RefAttributes<React.ComponentRef<typeof TextInput>>> =
  React.forwardRef<React.ComponentRef<typeof TextInput>, TagInputProps>(function TagInput(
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
      disabled = false,
      haptics = true,
      labels: labelsProp,
      className,
      placeholder,
      style,
      onFocus,
      onBlur,
      onKeyPress,
      onSubmitEditing,
      ...props
    },
    ref,
  ) {
    const labels = { ...defaultLabels, ...labelsProp };
    const field = useField();
    const isInvalid = useFieldInvalid(invalid);
    const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);
    const { colors, shadows } = useTheme();
    const [inner, setInner] = React.useState<string[]>(defaultValue ?? []);
    const tags = valueProp ?? inner;
    const [text, setText] = React.useState('');
    const [focused, setFocused] = React.useState(false);
    const [rejected, setRejected] = React.useState(false);
    const [announcement, setAnnouncement] = React.useState('');
    const inputRef = React.useRef<React.ComponentRef<typeof TextInput>>(null);
    React.useImperativeHandle(ref, () => inputRef.current!, []);

    const announce = (message: string) => {
      if (web) setAnnouncement(message);
      else AccessibilityInfo.announceForAccessibility(message);
    };

    const setTags = (next: string[]) => {
      if (haptics) Haptics.selectionAsync().catch(() => {});
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
    };

    const commit = (raw: string) => {
      const pieces = splitTags(raw, delimiters);
      if (!pieces.length) {
        setText('');
        return;
      }
      const { next, added, rejected: turnedDown } = addTags(tags, pieces, { max, allowDuplicates, validate });
      if (added.length) {
        setTags(next);
        announce(added.map(labels.added).join(', '));
      }
      // After the change, so an error set here outlives one cleared in onValueChange.
      for (const r of turnedDown) onReject?.(r.tag, r.reason);
      setRejected(turnedDown.length > 0);
      setText(turnedDown.map((r) => r.tag).join(delimiters[0] ? `${delimiters[0]} ` : ' '));
    };

    const remove = (index: number) => {
      const tag = tags[index];
      setTags(tags.filter((_, i) => i !== index));
      announce(labels.removed(tag));
    };

    const showInvalid = isInvalid || rejected;
    const textSize = size === 'sm' ? 'body-sm' : 'body';

    return (
      <View
        className={cx(
          'flex-row flex-wrap items-center gap-1.5 rounded-row border-2 py-1 pr-3',
          tags.length ? 'pl-1' : 'pl-3.5',
          heights[size],
          focused ? 'bg-surface' : 'bg-fill',
          showInvalid ? 'border-danger' : focused ? 'border-focus' : 'border-transparent',
          disabled && 'opacity-45',
          className,
        )}
        style={focused ? { boxShadow: shadows.raised } : undefined}
      >
        {tags.map((tag, i) => (
          // Animated.View takes no className (NativeWind skips animated components): it only animates the chip in.
          <Animated.View key={tagKey(tags, i)} entering={popIn} style={styles.chipSlot}>
            <View
              className="flex-row items-center gap-0.5 rounded-pill bg-surface pl-3 pr-1"
              style={{ height: chipHeight[size], boxShadow: shadows.soft }}
            >
              <Text variant={textSize} weight="semibold" tone="ink" numberOfLines={1} className="shrink">
                {tag}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={labels.remove(tag)}
                disabled={disabled}
                hitSlop={8}
                onPress={() => remove(i)}
                className="h-7 w-7 items-center justify-center rounded-pill active:bg-fill-strong"
              >
                <XGlyph color={colors['ink-2']} />
              </Pressable>
            </View>
          </Animated.View>
        ))}
        <TextInput
          ref={inputRef}
          editable={!disabled}
          value={text}
          placeholder={tags.length ? undefined : placeholder}
          placeholderTextColor={colors['ink-3']}
          selectionColor={colors.brand}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="done"
          submitBehavior="submit"
          // React Native Web reads the older prop: without it, the return key blurs the box.
          {...(web ? ({ blurOnSubmit: false } as object) : null)}
          accessibilityLabel={props.accessibilityLabel ?? field?.label}
          {...hintProps}
          aria-invalid={showInvalid || undefined}
          onChangeText={(next) => {
            setRejected(false);
            // A delimiter typed (or pasted) ends the tag before it.
            if (endsTag(next, delimiters)) commit(next);
            else setText(next);
          }}
          onSubmitEditing={(e) => {
            commit(text);
            onSubmitEditing?.(e);
          }}
          onKeyPress={(e) => {
            onKeyPress?.(e);
            if (e.nativeEvent.key === 'Backspace' && text === '' && tags.length) remove(tags.length - 1);
          }}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            if (addOnBlur && text.trim()) commit(text);
            onBlur?.(e);
          }}
          // fontSize only: a lineHeight on TextInput misaligns the text on iOS.
          style={[
            { fontSize: typeScale[textSize].size, height: chipHeight[size], minWidth: 64 },
            styles.input,
            // Nothing to type while disabled: no room kept beside the tags.
            disabled && tags.length > 0 && styles.collapsed,
            style,
          ]}
          className="flex-1 px-1 font-rounded-medium text-ink"
          {...props}
        />
        {hintNode}
        {web && (
          <Text aria-live="polite" style={styles.visuallyHidden}>
            {announcement}
          </Text>
        )}
      </View>
    );
  });

const styles = StyleSheet.create({
  input: { padding: 0, ...(web ? ({ outlineStyle: 'none' } as object) : null) },
  chipSlot: { maxWidth: '100%' },
  x: { width: 14, height: 14, alignItems: 'center', justifyContent: 'center' },
  bar: { position: 'absolute', width: 13, height: 2, borderRadius: 1 },
  collapsed: { minWidth: 0, width: 0, flexGrow: 0, paddingHorizontal: 0 },
  visuallyHidden: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 },
});
