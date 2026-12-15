import * as React from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { cx, toggleProps } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

type Variant = 'ghost' | 'secondary';
type Size = 'sm' | 'md' | 'lg';
type Shape = 'pill' | 'rounded';
type Look = { variant?: Variant; size?: Size; shape?: Shape };

// Height and min width (square with an icon alone), padding, icon size and text style per size.
const sizes = {
  sm: { box: 'h-control-xs min-w-control-xs px-2.5 gap-1.5', icon: 16, text: 'label' },
  md: { box: 'h-control-sm min-w-control-sm px-3 gap-2', icon: 18, text: 'body-sm' },
  lg: { box: 'h-control-md min-w-control-md px-4 gap-2', icon: 20, text: 'button' },
} as const;
const rounded = { sm: 'rounded-item', md: 'rounded-item', lg: 'rounded-row' } as const;
// ghost: quiet while off, the brand tint while on. secondary: the gray fill while off, the brand color while on
// (a tint would barely differ from the fill).
const looks = {
  ghost: {
    off: 'bg-transparent active:bg-fill-press',
    on: 'bg-brand-tint active:bg-brand-tint-press',
    offTone: 'ink-2',
    onTone: 'brand',
    offColor: 'ink-2',
    onColor: 'brand-ink',
  },
  secondary: {
    off: 'bg-fill active:bg-fill-press',
    on: 'bg-brand active:bg-brand-press',
    offTone: 'ink',
    onTone: 'on-brand',
    offColor: 'ink',
    onColor: 'on-brand',
  },
} as const;

interface ToggleBaseProps extends Omit<PressableProps, 'children' | 'style' | 'onPress'> {
  /** Text next to the icon. Leave it out for an icon alone (then pass accessibilityLabel). */
  children?: React.ReactNode;
  icon?: IconComponent;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** Outer layout (margins, flex). `className` styles the toggle itself. */
  style?: StyleProp<ViewStyle>;
  className?: string;
}

/** The button both Toggle and ToggleGroupItem draw. Internal. */
function ToggleButton({
  on,
  onToggle,
  variant = 'ghost',
  size = 'md',
  shape = 'pill',
  children,
  icon: Icon,
  haptics = true,
  disabled,
  style,
  className,
  onPressIn,
  onPressOut,
  inGroup,
  ...props
}: ToggleBaseProps & Look & { on: boolean; onToggle: () => void; inGroup?: boolean }) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const d = sizes[size];
  const look = looks[variant];
  const tone = on ? look.onTone : look.offTone;
  const color = colors[on ? look.onColor : look.offColor];
  // The press scale lives on an outer Animated.View: NativeWind drops the classes of an element with an animated style.
  return (
    <Animated.View style={[inGroup ? styles.item : styles.alone, animated, style]}>
      <Pressable
        {...toggleProps(on)}
        aria-disabled={!!disabled}
        disabled={disabled}
        onPress={() => {
          if (haptics) Haptics.selectionAsync().catch(() => {});
          onToggle();
        }}
        onPressIn={(e) => {
          scale.value = withSpring(motion.pressScale.icon, motion.spring);
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          scale.value = withSpring(1, motion.spring);
          onPressOut?.(e);
        }}
        className={cx(
          'flex-row items-center justify-center',
          d.box,
          shape === 'rounded' ? rounded[size] : 'rounded-pill',
          on ? look.on : look.off,
          disabled && 'opacity-45',
          className,
        )}
        {...props}
      >
        {Icon && <Icon size={d.icon} color={color} />}
        {children != null &&
          (typeof children === 'string' || typeof children === 'number' ? (
            <Text variant={d.text} weight="semibold" tone={tone} numberOfLines={1}>
              {children}
            </Text>
          ) : (
            children
          ))}
      </Pressable>
    </Animated.View>
  );
}

export interface ToggleProps extends ToggleBaseProps, Look {
  /** Whether it's on (controlled). Pair it with `onPressedChange`. */
  pressed?: boolean;
  /** Starting state when uncontrolled. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

/**
 * A button that stays pressed until it's pressed again, the same as on the web:
 * ghost is quiet while off and takes the brand tint while on; secondary sits on
 * the gray fill while off and takes the brand color while on.
 * Screen readers hear a toggle button, on or off.
 */
export function Toggle({ pressed: pressedProp, defaultPressed = false, onPressedChange, ...props }: ToggleProps) {
  const [inner, setInner] = React.useState(defaultPressed);
  const pressed = pressedProp ?? inner;
  return (
    <ToggleButton
      {...props}
      on={pressed}
      onToggle={() => {
        if (pressedProp === undefined) setInner(!pressed);
        onPressedChange?.(!pressed);
      }}
    />
  );
}

type GroupCtx = Look & {
  isOn: (value: string) => boolean;
  toggle: (value: string) => void;
  disabled?: boolean;
  haptics?: boolean;
};
const GroupContext = React.createContext<GroupCtx | null>(null);

interface ToggleGroupBaseProps extends Look {
  disabled?: boolean;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** A row (default) or a column. */
  orientation?: 'horizontal' | 'vertical';
  /** Names the group for screen readers ("Text style"). */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  className?: string;
  children: React.ReactNode;
}

export interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
  /** At most one on; pressing it again turns it off. */
  type: 'single';
  value?: string;
  defaultValue?: string;
  /** Called with the value that's on, or '' when none is. */
  onValueChange?: (value: string) => void;
}

export interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
  /** Any number on. */
  type: 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}

export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

/**
 * A row of Toggles that work as one, the same as on the web: type="single" keeps
 * at most one on, type="multiple" any number. Every item takes the group's
 * variant, size and shape.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  const { variant, size, shape, disabled, haptics, orientation = 'horizontal', accessibilityLabel, style, className, children } = props;
  const [inner, setInner] = React.useState<string | string[]>(props.defaultValue ?? (props.type === 'multiple' ? [] : ''));
  const value = props.value ?? inner;
  const list = Array.isArray(value) ? value : value ? [value] : [];
  const ctx: GroupCtx = {
    variant,
    size,
    shape,
    disabled,
    haptics,
    isOn: (v) => list.includes(v),
    toggle: (v) => {
      if (props.type === 'multiple') {
        const next = list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
        if (props.value === undefined) setInner(next);
        props.onValueChange?.(next);
      } else {
        const next = list.includes(v) ? '' : v;
        if (props.value === undefined) setInner(next);
        props.onValueChange?.(next);
      }
    },
  };
  return (
    <GroupContext.Provider value={ctx}>
      <View
        role="group"
        accessibilityLabel={accessibilityLabel}
        aria-disabled={!!disabled}
        className={cx('gap-1', orientation === 'vertical' ? 'items-stretch' : 'flex-row items-center self-start', className)}
        style={style}
      >
        {children}
      </View>
    </GroupContext.Provider>
  );
}

export interface ToggleGroupItemProps extends ToggleBaseProps, Look {
  value: string;
}

/** One toggle in the group. With an icon alone, give it an accessibilityLabel. */
export function ToggleGroupItem({ value, variant, size, shape, disabled, haptics, ...props }: ToggleGroupItemProps) {
  const group = React.useContext(GroupContext);
  if (!group) throw new Error('ToggleGroupItem must be inside a ToggleGroup.');
  return (
    <ToggleButton
      {...props}
      variant={variant ?? group.variant}
      size={size ?? group.size}
      shape={shape ?? group.shape}
      haptics={haptics ?? group.haptics}
      disabled={disabled || group.disabled}
      on={group.isOn(value)}
      inGroup
      onToggle={() => group.toggle(value)}
    />
  );
}

// Alone it keeps its own width; in a group the group lays it out (a column stretches its items).
const styles = StyleSheet.create({ alone: { alignSelf: 'flex-start' }, item: { alignSelf: 'auto' } });
