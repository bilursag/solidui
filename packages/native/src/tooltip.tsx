import * as React from 'react';
import { Modal, Pressable, Text as RNText, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { motion } from '@bilursag/solidui-tokens';
import { ThemeProvider, useTheme } from './theme.js';
import { useHint } from './hint.js';

type Rect = { x: number; y: number; width: number; height: number };
type TooltipCtx = {
  open: boolean;
  setOpen: (open: boolean) => void;
  anchor: Rect | null;
  setAnchor: (rect: Rect) => void;
  /** The content as text, for the trigger's accessibilityHint (its description on the web). */
  label?: string;
  setLabel: (label: string | undefined) => void;
  haptics: boolean;
};
const TooltipContext = React.createContext<TooltipCtx | null>(null);

function useTooltip(part: string) {
  const ctx = React.useContext(TooltipContext);
  if (!ctx) throw new Error(`${part} must be inside a Tooltip.`);
  return ctx;
}

export interface TooltipProps {
  /** Controlled state. Pair it with onOpenChange. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** A light haptic tap when it opens (on by default). */
  haptics?: boolean;
  children: React.ReactNode;
}

/**
 * A short label for an element, shown when it's long-pressed: above it (or below
 * when there's no room), for a moment, or until the next tap. Screen readers get a
 * text tooltip as the element's accessibilityHint. Same parts as @bilursag/solidui-react.
 *
 *   <Tooltip>
 *     <TooltipTrigger>
 *       <Button variant="ghost" size="icon-sm" icon={CopyIcon} accessibilityLabel="Copy link" onPress={copy} />
 *     </TooltipTrigger>
 *     <TooltipContent>Copy link</TooltipContent>
 *   </Tooltip>
 */
export function Tooltip({ open: openProp, defaultOpen = false, onOpenChange, haptics = true, children }: TooltipProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const [anchor, setAnchor] = React.useState<Rect | null>(null);
  const [label, setLabel] = React.useState<string | undefined>(undefined);
  const ctx = React.useMemo(
    () => ({ open, setOpen, anchor, setAnchor, label, setLabel, haptics }),
    [open, setOpen, anchor, label, haptics],
  );
  return <TooltipContext.Provider value={ctx}>{children}</TooltipContext.Provider>;
}

type LongPressable = React.ReactElement<{
  onLongPress?: (...args: unknown[]) => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}>;

export interface TooltipTriggerProps {
  /** One pressable element (a Button, a NavItem…): a long press on it shows the tooltip. Its onPress keeps working. */
  children: LongPressable;
  /** Accepted for parity with the web; the child is always the trigger. */
  asChild?: boolean;
}

/** Shows the tooltip when its child is long-pressed. */
export function TooltipTrigger({ children }: TooltipTriggerProps) {
  const { setOpen, setAnchor, label, haptics } = useTooltip('TooltipTrigger');
  const ref = React.useRef<React.ComponentRef<typeof View>>(null);
  // A tooltip that repeats the button's name (an icon button's label) adds nothing to read out.
  const { hintProps, hintNode } = useHint(
    children.props.accessibilityHint ?? (label === children.props.accessibilityLabel ? undefined : label),
  );
  const child = React.cloneElement(children, {
    onLongPress: (...args: unknown[]) => {
      children.props.onLongPress?.(...args);
      ref.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
        setAnchor({ x, y, width, height });
        setOpen(true);
        if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      });
    },
    ...hintProps,
  });
  // A plain View to measure: the child may be a component without a ref.
  return (
    <View ref={ref} collapsable={false}>
      {child}
      {hintNode}
    </View>
  );
}

export interface TooltipContentProps {
  /** The label. Text becomes the trigger's accessibilityHint. */
  children: React.ReactNode;
  /** Above the trigger (default) or below it. It flips when there's no room. */
  side?: 'top' | 'bottom';
  /** How long it stays, in ms (1500 by default). A tap anywhere closes it sooner. */
  duration?: number;
}

const GAP = 6;
const MARGIN = 8;
const EASE = Easing.bezier(0.2, 0, 0, 1);

/** The label: a small inverted bubble next to the trigger, in a transparent Modal over the screen. */
export function TooltipContent({ children, side = 'top', duration = 1500 }: TooltipContentProps) {
  const { open, setOpen, anchor, setLabel } = useTooltip('TooltipContent');
  const { scheme, theme, colors, shadows } = useTheme();
  const insets = React.useContext(SafeAreaInsetsContext);
  const { width: screenW, height: screenH } = useWindowDimensions();
  const [mounted, setMounted] = React.useState(open);
  const [size, setSize] = React.useState<{ width: number; height: number } | null>(null);
  const shown = useSharedValue(0);

  const text = typeof children === 'string' || typeof children === 'number' ? String(children) : undefined;
  React.useEffect(() => {
    setLabel(text);
    return () => setLabel(undefined);
  }, [text, setLabel]);

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  // In once it's measured; out, then unmounted.
  React.useEffect(() => {
    if (!mounted) return;
    if (open) {
      if (size) shown.value = withSpring(1, motion.spring);
      const t = setTimeout(() => setOpen(false), duration);
      return () => clearTimeout(t);
    }
    shown.value = withTiming(0, { duration: motion.durationFast, easing: EASE });
    const t = setTimeout(() => {
      setMounted(false);
      setSize(null);
    }, motion.durationFast);
    return () => clearTimeout(t);
  }, [open, mounted, size, duration, setOpen, shown]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, shown.value * 1.5),
    transform: [{ scale: 0.94 + 0.06 * shown.value }],
  }));

  let position: { left: number; top: number } | null = null;
  if (anchor && size) {
    const above = anchor.y - size.height - GAP;
    const below = anchor.y + anchor.height + GAP;
    const top =
      side === 'top'
        ? above >= (insets?.top ?? 0) + MARGIN ? above : below
        : below + size.height <= screenH - (insets?.bottom ?? 0) - MARGIN ? below : above;
    const left = Math.min(Math.max(anchor.x + anchor.width / 2 - size.width / 2, MARGIN), screenW - size.width - MARGIN);
    position = { left, top };
  }

  return (
    <Modal visible={mounted} transparent animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={() => setOpen(false)}>
      <ThemeProvider scheme={scheme} theme={theme}>
        <Pressable
          aria-hidden
          tabIndex={-1}
          style={StyleSheet.absoluteFill}
          onPress={() => setOpen(false)}
        />
        <Animated.View
          pointerEvents="none"
          aria-live="polite"
          onLayout={(e) => {
            const { width, height } = e.nativeEvent.layout;
            if (!size || size.width !== width || size.height !== height) setSize({ width, height });
          }}
          style={[
            styles.bubble,
            { backgroundColor: colors.ink, boxShadow: shadows.raised },
            position ?? styles.measuring,
            style,
          ]}
        >
          {text !== undefined ? (
            <RNText className="font-rounded-semibold text-caption" style={{ color: colors.canvas }}>
              {text}
            </RNText>
          ) : (
            children
          )}
        </Animated.View>
      </ThemeProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bubble: { position: 'absolute', maxWidth: 256, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  // Off screen until its size is known, so it never shows in the wrong place.
  measuring: { left: -1000, top: -1000 },
});
