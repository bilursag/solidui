import * as React from 'react';
import { Pressable, View, type ViewProps } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useSpringFlag } from './control.js';
import type { IconComponent } from './button.js';

type AccordionVariant = 'filled' | 'plain';

type AccordionCtx = {
  variant: AccordionVariant;
  disabled?: boolean;
  isOpen: (value: string) => boolean;
  toggle: (value: string) => void;
};
const AccordionContext = React.createContext<AccordionCtx | null>(null);

type ItemCtx = { value: string; open: boolean; disabled: boolean };
const ItemContext = React.createContext<ItemCtx | null>(null);

function useItem(part: string) {
  const accordion = React.useContext(AccordionContext);
  const item = React.useContext(ItemContext);
  if (!accordion || !item) throw new Error(`${part} must be inside an AccordionItem.`);
  return { accordion, item };
}

type CommonProps = Omit<ViewProps, 'children'> & {
  /**
   * filled (default): each item is a gray tile, with a gap between them.
   * plain: no fill, a hairline between items (inside a Card or a panel).
   */
  variant?: AccordionVariant;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
};

export type AccordionSingleProps = CommonProps & {
  type: 'single';
  /** Controlled value (the open item's value, or '' for none). Pair it with `onValueChange`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Lets the open item close again, leaving none open. */
  collapsible?: boolean;
};

export type AccordionMultipleProps = CommonProps & {
  type: 'multiple';
  /** Controlled values (the open items). Pair it with `onValueChange`. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps;

/**
 * Sections that open and close under their headings. The panel's height grows and
 * shrinks and the chevron turns over on the spring; screen readers hear a button
 * that is expanded or collapsed. Same parts and props as @bilursag/solidui-react.
 *
 *   <Accordion type="single" collapsible defaultValue="shipping">
 *     <AccordionItem value="shipping">
 *       <AccordionTrigger>When will my order arrive?</AccordionTrigger>
 *       <AccordionContent><Text variant="body-sm">In two to four working days.</Text></AccordionContent>
 *     </AccordionItem>
 *   </Accordion>
 */
export function Accordion(props: AccordionProps) {
  // One shape for both types: a single value is kept as a list of zero or one.
  const {
    type, value, defaultValue, onValueChange, collapsible, variant = 'filled', disabled, className, children, ...viewProps
  } = props as CommonProps & {
    type: 'single' | 'multiple';
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string & string[]) => void;
    collapsible?: boolean;
  };
  const multiple = type === 'multiple';
  const toList = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);
  const [inner, setInner] = React.useState(() => toList(defaultValue));
  const open = value === undefined ? inner : toList(value);

  const ctx: AccordionCtx = {
    variant,
    disabled,
    isOpen: (v) => open.includes(v),
    toggle: (v) => {
      const wasOpen = open.includes(v);
      if (wasOpen && !multiple && !collapsible) return;
      const next = multiple ? (wasOpen ? open.filter((o) => o !== v) : [...open, v]) : wasOpen ? [] : [v];
      if (value === undefined) setInner(next);
      (onValueChange as ((value: string | string[]) => void) | undefined)?.(multiple ? next : (next[0] ?? ''));
    },
  };

  return (
    <AccordionContext.Provider value={ctx}>
      <View className={cx(variant === 'filled' && 'gap-2', className)} {...viewProps}>
        {variant === 'plain'
          ? // A hairline between items (not before the first one).
            React.Children.toArray(children).map((child, i) => (
              <React.Fragment key={React.isValidElement(child) && child.key != null ? child.key : i}>
                {i > 0 && <View className="h-px bg-line" />}
                {child}
              </React.Fragment>
            ))
          : children}
      </View>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps extends ViewProps {
  /** Unique within the Accordion. */
  value: string;
  disabled?: boolean;
  className?: string;
}

/** One section: an AccordionTrigger and its AccordionContent. */
export function AccordionItem({ value, disabled, className, ...props }: AccordionItemProps) {
  const accordion = React.useContext(AccordionContext);
  if (!accordion) throw new Error('AccordionItem must be inside an Accordion.');
  const item = { value, open: accordion.isOpen(value), disabled: !!(disabled || accordion.disabled) };
  return (
    <ItemContext.Provider value={item}>
      <View className={cx(accordion.variant === 'filled' && 'overflow-hidden rounded-row bg-fill', className)} {...props} />
    </ItemContext.Provider>
  );
}

/** A chevron: the bottom and right edges of a small box, turned 45°. It turns over when the item opens. */
function Chevron({ open, color }: { open: boolean; color: string }) {
  const turn = useSpringFlag(open);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value * 180}deg` }] }));
  return (
    <Animated.View style={[{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }, style]}>
      <View
        style={{
          width: 8,
          height: 8,
          borderRightWidth: 2,
          borderBottomWidth: 2,
          borderColor: color,
          borderBottomRightRadius: 1,
          transform: [{ translateY: -2 }, { rotate: '45deg' }],
        }}
      />
    </Animated.View>
  );
}

export interface AccordionTriggerProps {
  /** The heading's text. */
  children: string;
  /** An icon before the label. */
  icon?: IconComponent;
  className?: string;
}

/** The heading's button: the label, an optional icon before it, and the chevron. */
export function AccordionTrigger({ children, icon: Icon, className }: AccordionTriggerProps) {
  const { accordion, item } = useItem('AccordionTrigger');
  const { colors } = useTheme();
  const filled = accordion.variant === 'filled';
  return (
    <Pressable
      accessibilityRole="button"
      // aria-* rather than accessibilityState: React Native Web only maps these to the DOM.
      aria-expanded={item.open}
      aria-disabled={item.disabled}
      disabled={item.disabled}
      onPress={() => accordion.toggle(item.value)}
      className={cx(
        'min-h-control-md flex-row items-center gap-3',
        filled ? 'px-4 py-3 active:bg-fill-strong' : 'px-1 py-3.5',
        item.disabled && 'opacity-45',
        className,
      )}
    >
      {Icon && <Icon size={20} color={colors['ink-2']} />}
      <Text weight="semibold" className="flex-1">
        {children}
      </Text>
      <Chevron open={item.open} color={colors['ink-3']} />
    </Pressable>
  );
}

export interface AccordionContentProps extends ViewProps {
  className?: string;
}

const EASE = Easing.bezier(0.2, 0, 0, 1);

/**
 * The section's panel. Its height grows in and shrinks away (instantly with
 * Reduce Motion on); it's unmounted once closed, so nothing in it can be reached.
 */
export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const { accordion, item } = useItem('AccordionContent');
  const [mounted, setMounted] = React.useState(item.open);
  const height = useSharedValue(0);
  const progress = useSharedValue(item.open ? 1 : 0);

  React.useEffect(() => {
    if (item.open) {
      setMounted(true);
      progress.value = withTiming(1, { duration: motion.durationSpring * 0.6, easing: EASE });
      return;
    }
    progress.value = withTiming(0, { duration: motion.durationFade, easing: EASE });
    const t = setTimeout(() => setMounted(false), motion.durationFade + 50);
    return () => clearTimeout(t);
  }, [item.open, progress]);

  const style = useAnimatedStyle(() => ({ height: height.value * progress.value, opacity: progress.value }));
  if (!mounted) return null;
  return (
    <Animated.View style={[{ overflow: 'hidden' }, style]} aria-hidden={!item.open}>
      {/* Laid out on its own (absolute), so it reports its natural height to animate to. */}
      <View
        style={{ position: 'absolute', top: 0, left: 0, right: 0 }}
        onLayout={(e) => {
          height.value = e.nativeEvent.layout.height;
        }}
      >
        <View className={cx(accordion.variant === 'filled' ? 'px-4 pb-4' : 'px-1 pb-4', className)} {...props}>
          {children}
        </View>
      </View>
    </Animated.View>
  );
}
