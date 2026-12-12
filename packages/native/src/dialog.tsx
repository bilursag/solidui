import * as React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { motion } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text, type TextProps } from './text.js';
import { ThemeProvider, useTheme } from './theme.js';

type DialogCtx = { open: boolean; setOpen: (open: boolean) => void };
const DialogContext = React.createContext<DialogCtx | null>(null);

function useDialog(part: string) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) throw new Error(`${part} must be inside a Dialog.`);
  return ctx;
}

export interface DialogProps {
  /** Controlled state. Pair it with `onOpenChange`. */
  open?: boolean;
  /** Starting state when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when it opens or closes (trigger, back button, scrim, drag, DialogClose). */
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

/**
 * A window over a scrim: a bottom sheet by default (drag it down to close),
 * centered with placement="center", or a drawer from the side with
 * placement="left" or "right" (drag it back to close). The Android back button, a tap on the scrim
 * and DialogClose close it. Same parts as @bilursag/solidui-react.
 */
export function Dialog({ open: openProp, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  return <DialogContext.Provider value={{ open, setOpen }}>{children}</DialogContext.Provider>;
}

type Pressish = React.ReactElement<{ onPress?: (...args: unknown[]) => void }>;

export interface DialogTriggerProps {
  /** One pressable element (a Button, for instance): it gets an onPress that opens the dialog. */
  children: Pressish;
  /** Accepted for parity with the web; the child is always the trigger. */
  asChild?: boolean;
}

/** Opens the dialog when its child is pressed. */
export function DialogTrigger({ children }: DialogTriggerProps) {
  const { setOpen } = useDialog('DialogTrigger');
  return React.cloneElement(children, {
    onPress: (...args: unknown[]) => {
      children.props.onPress?.(...args);
      setOpen(true);
    },
  });
}

/** Closes the dialog when its child is pressed (after the child's own onPress). */
export function DialogClose({ children }: DialogTriggerProps) {
  const { setOpen } = useDialog('DialogClose');
  return React.cloneElement(children, {
    onPress: (...args: unknown[]) => {
      children.props.onPress?.(...args);
      setOpen(false);
    },
  });
}

const widths = { sm: 384, md: 448, lg: 576 } as const;
const sideWidths = { sm: 320, md: 384, lg: 448 } as const;
/** On narrow screens a drawer leaves this much scrim to tap. */
const SIDE_GAP = 48;
const SHEET_RADIUS = 32;
const EASE = Easing.bezier(0.2, 0, 0, 1);
const EASE_IN = Easing.bezier(0.4, 0, 1, 1);
const SHEET_IN = motion.durationSpring * 0.75;
/** A drag past this share of the sheet's height (or the drawer's width), or a quick flick, closes it. */
const DISMISS_SHARE = 0.25;

type Placement = 'bottom' | 'center' | 'left' | 'right';
const PlacementContext = React.createContext<Placement>('bottom');

export interface DialogContentProps {
  /**
   * bottom (default): a sheet from the bottom edge. center: a centered window.
   * left / right: a full-height drawer from that edge (drag it back to close).
   */
  placement?: Placement;
  /**
   * Centered: most width, 384 (sm), 448 (md) or 576 px (lg). A drawer: its width,
   * 320 (sm), 384 (md) or 448 px (lg), leaving 48 px of scrim on narrow screens.
   */
  size?: keyof typeof widths;
  /** The round close button in the corner (on by default). */
  showClose?: boolean;
  /** Its accessible name; translate it here. */
  closeLabel?: string;
  /** Whether a tap on the scrim and dragging the sheet or drawer away close it (on by default). */
  dismissible?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * The window itself, in a transparent Modal with its scrim. Give it a DialogTitle.
 * It stays mounted while it animates out. Under Reduce Motion it appears and
 * goes at once (Reanimated follows the system setting).
 */
export function DialogContent({
  placement = 'bottom',
  size = 'md',
  showClose = true,
  closeLabel = 'Close',
  dismissible = true,
  className,
  style,
  children,
}: DialogContentProps) {
  const { open, setOpen } = useDialog('DialogContent');
  const { scheme, theme, colors, shadows } = useTheme();
  const insets = React.useContext(SafeAreaInsetsContext);
  const { height: screenH, width: screenW } = useWindowDimensions();
  const isSheet = placement === 'bottom';
  const isSide = placement === 'left' || placement === 'right';
  // The drawer's width, and the way it leaves: -1 to the left, 1 to the right.
  const sideW = Math.min(sideWidths[size], screenW - SIDE_GAP);
  const dir = placement === 'left' ? -1 : 1;

  // Mounted from the moment it opens until its exit animation ends.
  const [mounted, setMounted] = React.useState(open);
  const [sheetH, setSheetH] = React.useState(0);
  const scrim = useSharedValue(0);
  const shown = useSharedValue(0); // center: 0 → 1 grows it in
  const drag = useSharedValue(screenH); // sheet: its offset from the resting position
  const slide = useSharedValue(dir * sideW); // drawer: its sideways offset from the resting position

  React.useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  // While closed, keep the drawer just off its edge (the width follows rotation and size).
  React.useEffect(() => {
    if (!mounted) slide.value = dir * sideW;
  }, [mounted, dir, sideW, slide]);

  React.useEffect(() => {
    if (!mounted) return;
    if (open) {
      scrim.value = withTiming(1, { duration: motion.durationFade, easing: EASE });
      if (isSheet) {
        // Waits for the measured height so it slides up from just below the screen.
        if (sheetH) drag.value = withTiming(0, { duration: SHEET_IN, easing: EASE });
      } else if (isSide) {
        slide.value = withTiming(0, { duration: SHEET_IN, easing: EASE });
      } else {
        shown.value = withSpring(1, motion.spring);
      }
      return;
    }
    scrim.value = withTiming(0, { duration: motion.durationFade, easing: EASE });
    if (isSheet) drag.value = withTiming(sheetH || screenH, { duration: motion.durationFade, easing: EASE_IN });
    else if (isSide) slide.value = withTiming(dir * sideW, { duration: motion.durationFade, easing: EASE_IN });
    else shown.value = withTiming(0, { duration: motion.durationFast, easing: EASE });
    const t = setTimeout(() => {
      setMounted(false);
      setSheetH(0);
      drag.value = screenH;
      slide.value = dir * sideW;
    }, motion.durationFade);
    return () => clearTimeout(t);
  }, [open, mounted, isSheet, isSide, sheetH, screenH, dir, sideW, scrim, shown, drag, slide]);

  // Drag the sheet down by its top area; let go past a quarter (or flick) to close.
  const pan = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => dismissible && g.dy > 4 && Math.abs(g.dy) > Math.abs(g.dx),
        onPanResponderMove: (_, g) => {
          drag.value = Math.max(0, g.dy);
        },
        onPanResponderRelease: (_, g) => {
          if (g.dy > sheetH * DISMISS_SHARE || g.vy > 1) setOpen(false);
          else drag.value = withSpring(0, motion.spring);
        },
        onPanResponderTerminate: () => {
          drag.value = withSpring(0, motion.spring);
        },
      }),
    [dismissible, sheetH, setOpen, drag],
  );

  // Drag the drawer back toward its edge; let go past a quarter of its width (or flick) to close.
  // Only drags toward the edge take the gesture, so vertical scrolling inside keeps working.
  const sidePan = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => dismissible && dir * g.dx > 4 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) => {
          slide.value = dir * Math.max(0, dir * g.dx);
        },
        onPanResponderRelease: (_, g) => {
          if (dir * g.dx > sideW * DISMISS_SHARE || dir * g.vx > 1) setOpen(false);
          else slide.value = withSpring(0, motion.spring);
        },
        onPanResponderTerminate: () => {
          slide.value = withSpring(0, motion.spring);
        },
      }),
    [dismissible, dir, sideW, setOpen, slide],
  );

  const scrimStyle = useAnimatedStyle(() => ({ opacity: scrim.value }));
  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: drag.value }] }));
  const sideStyle = useAnimatedStyle(() => ({ transform: [{ translateX: slide.value }] }));
  const centerStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, shown.value * 1.5),
    transform: [{ scale: 0.94 + 0.06 * shown.value }],
  }));

  const body = (
    <View className={cx('gap-5', className)} style={isSide ? styles.fill : undefined}>
      {children}
    </View>
  );
  const close = showClose && (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={closeLabel}
      hitSlop={4}
      onPress={() => setOpen(false)}
      className="absolute right-4 top-4 h-9 w-9 items-center justify-center rounded-pill bg-fill active:bg-fill-press"
      style={isSide ? { top: (insets?.top ?? 0) + 16, right: 16 + (placement === 'right' ? insets?.right ?? 0 : 0) } : undefined}
    >
      <View style={[styles.closeBar, { backgroundColor: colors.ink, transform: [{ rotate: '45deg' }] }]} />
      <View style={[styles.closeBar, { backgroundColor: colors.ink, transform: [{ rotate: '-45deg' }] }]} />
    </Pressable>
  );

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={() => setOpen(false)}
    >
      {/* The Modal is a new native root: the theme variables are set again inside it. */}
      <ThemeProvider scheme={scheme} theme={theme}>
        <PlacementContext.Provider value={placement}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.fill}>
          <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: colors.scrim }, scrimStyle]}>
            <Pressable
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={styles.fill}
              onPress={dismissible ? () => setOpen(false) : undefined}
            />
          </Animated.View>
          {isSide ? (
            <View pointerEvents="box-none" style={[styles.fill, placement === 'left' ? styles.left : styles.right]}>
              <Animated.View
                accessibilityViewIsModal
                {...sidePan.panHandlers}
                style={[
                  styles.drawer,
                  placement === 'left' ? styles.drawerLeft : styles.drawerRight,
                  {
                    width: sideW,
                    backgroundColor: colors.surface,
                    boxShadow: shadows.overlay,
                    paddingTop: (insets?.top ?? 0) + 24,
                    paddingBottom: Math.max(24, (insets?.bottom ?? 0) + 8),
                    paddingLeft: 24 + (placement === 'left' ? insets?.left ?? 0 : 0),
                    paddingRight: 24 + (placement === 'right' ? insets?.right ?? 0 : 0),
                  },
                  sideStyle,
                  style,
                ]}
              >
                {body}
                {close}
              </Animated.View>
            </View>
          ) : isSheet ? (
            <View pointerEvents="box-none" style={[styles.fill, styles.bottom]}>
              <Animated.View
                accessibilityViewIsModal
                onLayout={(e) => {
                  const h = e.nativeEvent.layout.height;
                  if (!sheetH) drag.value = h;
                  setSheetH(h);
                }}
                style={[
                  styles.sheet,
                  {
                    backgroundColor: colors.surface,
                    boxShadow: shadows.overlay,
                    maxHeight: screenH - (insets?.top ?? 0) - 16,
                    paddingBottom: Math.max(24, (insets?.bottom ?? 0) + 8),
                  },
                  sheetStyle,
                  style,
                ]}
              >
                <View {...pan.panHandlers} style={styles.handleArea}>
                  <View style={[styles.handle, { backgroundColor: colors['fill-strong'] }]} />
                </View>
                {body}
                {close}
              </Animated.View>
            </View>
          ) : (
            <View pointerEvents="box-none" style={[styles.fill, styles.center]}>
              <Animated.View
                accessibilityViewIsModal
                style={[
                  styles.window,
                  { maxWidth: widths[size], backgroundColor: colors.surface, boxShadow: shadows.overlay },
                  centerStyle,
                  style,
                ]}
              >
                {body}
                {close}
              </Animated.View>
            </View>
          )}
        </KeyboardAvoidingView>
        </PlacementContext.Provider>
      </ThemeProvider>
    </Modal>
  );
}

/** Title and description, with room on the right for the close button. */
export function DialogHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cx('gap-1.5 pr-10', className)} {...props} />;
}

/** The actions, stacked full-width; the last child (the main action) goes on top. In a drawer they sit at the bottom. */
export function DialogFooter({ className, ...props }: ViewProps & { className?: string }) {
  const placement = React.useContext(PlacementContext);
  const isSide = placement === 'left' || placement === 'right';
  return <View className={cx('flex-col-reverse gap-2', isSide && 'mt-auto', className)} {...props} />;
}

export function DialogTitle(props: Omit<TextProps, 'variant'>) {
  return <Text variant="heading" weight="semibold" tone="ink" accessibilityRole="header" {...props} />;
}

export function DialogDescription(props: Omit<TextProps, 'variant'>) {
  return <Text variant="body" tone="ink-2" {...props} />;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  bottom: { justifyContent: 'flex-end' },
  center: { justifyContent: 'center', alignItems: 'center', padding: 16 },
  sheet: {
    borderTopLeftRadius: SHEET_RADIUS,
    borderTopRightRadius: SHEET_RADIUS,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  // The top strip of the sheet: a grabber and the area that takes the drag.
  handleArea: { position: 'absolute', top: 0, left: 0, right: 0, height: 32, alignItems: 'center', paddingTop: 10 },
  handle: { width: 40, height: 6, borderRadius: 3 },
  window: { width: '100%', borderRadius: SHEET_RADIUS, padding: 24 },
  left: { flexDirection: 'row', justifyContent: 'flex-start' },
  right: { flexDirection: 'row', justifyContent: 'flex-end' },
  drawer: { height: '100%' },
  drawerLeft: { borderTopRightRadius: SHEET_RADIUS, borderBottomRightRadius: SHEET_RADIUS },
  drawerRight: { borderTopLeftRadius: SHEET_RADIUS, borderBottomLeftRadius: SHEET_RADIUS },
  closeBar: { position: 'absolute', width: 14, height: 2.5, borderRadius: 2 },
});
