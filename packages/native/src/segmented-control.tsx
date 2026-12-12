import * as React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useField } from './input.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

// Track height, padding and corner radius (px). With shape="rounded" the thumb's
// radius is the track's minus the padding, so the corners stay concentric.
const dims = {
  sm: { h: 36, rounded: 10, icon: 16, text: 'label' },
  md: { h: 44, rounded: 16, icon: 18, text: 'body-sm' },
} as const;
const PAD = 4;

type SegmentedCtx = {
  /** radio for SegmentedControl, tab for TabsList: the roles screen readers hear. */
  kind: 'radio' | 'tab';
  value: string | undefined;
  select: (value: string) => void;
  size: keyof typeof dims;
  disabled?: boolean;
  /** Not block: every segment takes the widest one's natural width. */
  block?: boolean;
  segmentWidth: number;
  report: (width: number) => void;
};
const SegmentedContext = React.createContext<SegmentedCtx | null>(null);

export interface SegmentedControlProps {
  /** Controlled value (the chosen item's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Track of 36 (sm) or 44 px (md). */
  size?: keyof typeof dims;
  /** pill (default): fully round ends. rounded: rounded corners, like Button's shape="rounded". */
  shape?: 'pill' | 'rounded';
  /** Takes the full available width. */
  block?: boolean;
  disabled?: boolean;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** Names the group for screen readers (inside <Field> the field's label is used). */
  accessibilityLabel?: string;
  /** Outer layout (margins, alignment). */
  style?: StyleProp<ViewStyle>;
  className?: string;
  children: React.ReactNode;
}

/**
 * A few options side by side, one chosen: a surface thumb slides on the spring
 * to the chosen segment, with a selection tick. Segments share the width
 * equally. Items must be direct children (an array from .map() is fine).
 */
export function SegmentedControl(props: SegmentedControlProps) {
  return <SegmentedTrack {...props} kind="radio" />;
}

/** The track behind SegmentedControl and TabsList. Internal. */
export function SegmentedTrack({
  kind,
  value: valueProp,
  defaultValue,
  onValueChange,
  size = 'md',
  shape = 'pill',
  block,
  disabled,
  haptics = true,
  accessibilityLabel,
  style,
  className,
  children,
}: SegmentedControlProps & { kind: SegmentedCtx['kind'] }) {
  const field = useField();
  const { colors, shadows } = useTheme();
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const d = dims[size];

  const values = React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ value?: unknown }>(child) && typeof child.props.value === 'string' ? [child.props.value] : [],
  );
  const count = Math.max(values.length, 1);
  const index = value === undefined ? -1 : values.indexOf(value);

  // The thumb's width and position come from the track's measured width.
  const [width, setWidth] = React.useState(0);
  // Without block the track hugs its segments, which share the widest one's width.
  const [segmentWidth, setSegmentWidth] = React.useState(0);
  const report = React.useCallback((w: number) => setSegmentWidth((m) => (w > m ? w : m)), []);
  const segment = width > 0 ? (width - PAD * 2) / count : 0;
  const x = useSharedValue(0);
  const placed = React.useRef(false);
  React.useEffect(() => {
    if (!segment || index < 0) return;
    // The first placement jumps; every change after it rides the spring.
    x.value = placed.current ? withSpring(index * segment, motion.spring) : index * segment;
    placed.current = true;
  }, [index, segment, x]);
  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  const ctx: SegmentedCtx = {
    kind,
    value,
    select: (v) => {
      if (v === value) return;
      if (haptics) Haptics.selectionAsync().catch(() => {});
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
    },
    size,
    disabled,
    block,
    segmentWidth,
    report,
  };

  const outer = shape === 'pill' ? d.h / 2 : d.rounded;
  return (
    <SegmentedContext.Provider value={ctx}>
      <View
        accessibilityRole={kind === 'tab' ? 'tablist' : 'radiogroup'}
        accessibilityLabel={accessibilityLabel ?? field?.label}
        accessibilityHint={field?.hint}
        accessibilityState={{ disabled: !!disabled }}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        className={cx('flex-row bg-fill', block ? 'self-stretch' : 'self-start', disabled && 'opacity-45', className)}
        style={[{ height: d.h, padding: PAD, borderRadius: outer }, style]}
      >
        {/* Plain styles: NativeWind drops the classes of an element that also holds an animated style. */}
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              top: PAD,
              bottom: PAD,
              left: PAD,
              width: segment,
              borderRadius: outer - PAD,
              backgroundColor: colors.surface,
              boxShadow: shadows.raised,
              opacity: segment && index >= 0 ? 1 : 0,
            },
            thumbStyle,
          ]}
        />
        {children}
      </View>
    </SegmentedContext.Provider>
  );
}

export interface SegmentedControlItemProps {
  value: string;
  /** The segment's text. Leave it out for an icon-only segment (then pass accessibilityLabel). */
  children?: React.ReactNode;
  icon?: IconComponent;
  disabled?: boolean;
  accessibilityLabel?: string;
}

/** One segment: text, an icon, or both. */
export function SegmentedControlItem({ value, children, icon: Icon, disabled, accessibilityLabel }: SegmentedControlItemProps) {
  const ctx = React.useContext(SegmentedContext);
  if (!ctx) throw new Error('SegmentedControlItem must be inside a SegmentedControl.');
  const { colors } = useTheme();
  const checked = ctx.value === value;
  const isDisabled = disabled || ctx.disabled;
  const d = dims[ctx.size];
  return (
    <Pressable
      accessibilityRole={ctx.kind}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={ctx.kind === 'tab' ? { selected: checked, disabled: !!isDisabled } : { checked, disabled: !!isDisabled }}
      aria-checked={ctx.kind === 'radio' ? checked : undefined}
      aria-selected={ctx.kind === 'tab' ? checked : undefined}
      aria-disabled={!!isDisabled}
      disabled={isDisabled}
      onPress={() => ctx.select(value)}
      onLayout={ctx.block ? undefined : (e) => ctx.report(Math.ceil(e.nativeEvent.layout.width))}
      style={ctx.block ? styles.fill : { minWidth: ctx.segmentWidth }}
      className={cx('flex-row items-center justify-center gap-1.5 px-3', disabled && !ctx.disabled && 'opacity-45')}
    >
      {Icon && <Icon size={d.icon} color={checked ? colors.ink : colors['ink-2']} />}
      {children != null && (
        <Text variant={d.text} weight="semibold" tone={checked ? 'ink' : 'ink-2'} numberOfLines={1}>
          {children}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
