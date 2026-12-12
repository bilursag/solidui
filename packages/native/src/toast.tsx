import * as React from 'react';
import { AccessibilityInfo, PanResponder, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  FadeOut,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { motion } from '@bilursag/solidui-tokens';
import { Text } from './text.js';
import { Button } from './button.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

// ── The queue: a small store that toast() writes and <Toaster> reads ──────────

export type ToastVariant = 'default' | 'success' | 'danger';

export interface ToastOptions {
  title: string;
  description?: string;
  /** default: no icon. success: a green tick and a success haptic. danger: a red mark and an error haptic. */
  variant?: ToastVariant;
  /** Your own icon instead of the variant's. */
  icon?: IconComponent;
  /** One button (Undo, View…). The toast closes when it's pressed. */
  action?: { label: string; onPress: () => void };
  /** Milliseconds on screen; the Toaster's duration by default. Infinity keeps it until closed. */
  duration?: number;
  /** Pass an id to replace a toast still on screen. */
  id?: string;
}

type ToastEntry = ToastOptions & { id: string; key: number };

let entries: ToastEntry[] = [];
const listeners = new Set<() => void>();
let counter = 0;
/** Most toasts on screen at once; the oldest goes when a new one comes. */
const LIMIT = 3;

function emit(next: ToastEntry[]) {
  entries = next;
  listeners.forEach((l) => l());
}

function show(options: ToastOptions) {
  const key = ++counter;
  const id = options.id ?? `toast-${key}`;
  const entry: ToastEntry = { ...options, id, key };
  emit(
    entries.some((e) => e.id === id)
      ? entries.map((e) => (e.id === id ? entry : e))
      : [...entries, entry].slice(-LIMIT),
  );
  return id;
}

function dismiss(id?: string) {
  emit(id === undefined ? [] : entries.filter((e) => e.id !== id));
}

type Shorthand = (title: string, options?: Omit<ToastOptions, 'title' | 'variant'>) => string;

/**
 * Shows a toast through the <Toaster> and returns its id.
 *
 *   toast({ title: 'Saved' })
 *   toast.success('Order placed', { description: 'Arriving Thursday.' })
 *   toast.error('Could not send', { action: { label: 'Retry', onPress: retry } })
 *   toast.dismiss(id) // or toast.dismiss() for all
 */
export const toast: ((options: ToastOptions) => string) & {
  success: Shorthand;
  error: Shorthand;
  dismiss: (id?: string) => void;
} = Object.assign(show, {
  success: ((title, options) => show({ ...options, title, variant: 'success' })) as Shorthand,
  error: ((title, options) => show({ ...options, title, variant: 'danger' })) as Shorthand,
  dismiss,
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
const getEntries = () => entries;

// ── The Toaster ───────────────────────────────────────────────────────────────

const EASE = Easing.bezier(0.2, 0, 0, 1);
/** A swipe past this share of the toast's width (or a quick flick) dismisses it. */
const DISMISS_SHARE = 0.3;

export interface ToasterProps {
  /** bottom (default) or top of the screen, inside the safe area. */
  position?: 'bottom' | 'top';
  /** Default milliseconds on screen (5000). Touching a toast pauses it. */
  duration?: number;
  /** Success and error haptics (on by default). */
  haptics?: boolean;
  /** The close buttons' accessible name; translate it here. */
  closeLabel?: string;
}

/**
 * Place once, as the last child of your root ThemeProvider, to show the toasts
 * that toast() sends. They spring in from the edge, are announced to screen
 * readers, and can be swiped sideways to dismiss. They sit over the screen but
 * under a Modal (a Dialog), which is its own native window.
 */
export function Toaster({ position = 'bottom', duration = 5000, haptics = true, closeLabel = 'Close' }: ToasterProps) {
  const list = React.useSyncExternalStore(subscribe, getEntries, getEntries);
  const insets = React.useContext(SafeAreaInsetsContext);
  const edge = position === 'bottom' ? (insets?.bottom ?? 0) : (insets?.top ?? 0);
  // Newest nearest the edge.
  const ordered = position === 'bottom' ? list : [...list].reverse();
  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.layer,
        position === 'bottom' ? { bottom: 0, paddingBottom: edge + 12 } : { top: 0, paddingTop: edge + 12 },
      ]}
    >
      {ordered.map((entry) => (
        <ToastView
          key={entry.key}
          entry={entry}
          position={position}
          duration={entry.duration ?? duration}
          haptics={haptics}
          closeLabel={closeLabel}
        />
      ))}
    </View>
  );
}

function ToastView({
  entry,
  position,
  duration,
  haptics,
  closeLabel,
}: {
  entry: ToastEntry;
  position: 'bottom' | 'top';
  duration: number;
  haptics: boolean;
  closeLabel: string;
}) {
  const { colors, shadows } = useTheme();
  const { width: screenW } = useWindowDimensions();
  const { id, title, description, variant = 'default', icon: Icon, action } = entry;
  const close = React.useCallback(() => dismiss(id), [id]);

  // Feedback once, when it appears.
  React.useEffect(() => {
    if (haptics && variant !== 'default') {
      Haptics.notificationAsync(
        variant === 'success' ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
      ).catch(() => {});
    }
    AccessibilityInfo.announceForAccessibility(description ? `${title}. ${description}` : title);
  }, [entry.key]); // eslint-disable-line react-hooks/exhaustive-deps

  // Closes itself after `duration`; touching it pauses the timer.
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const start = React.useCallback(() => {
    clearTimeout(timer.current);
    if (Number.isFinite(duration)) timer.current = setTimeout(close, duration);
  }, [close, duration]);
  React.useEffect(() => {
    start();
    return () => clearTimeout(timer.current);
  }, [start, entry.key]);

  // Swipe sideways to dismiss.
  const x = useSharedValue(0);
  const pan = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderGrant: () => clearTimeout(timer.current),
        onPanResponderMove: (_, g) => {
          x.value = g.dx;
        },
        onPanResponderRelease: (_, g) => {
          if (Math.abs(g.dx) > screenW * DISMISS_SHARE || Math.abs(g.vx) > 0.8) {
            const to = Math.sign(g.dx || g.vx) * screenW;
            x.value = withTiming(to, { duration: motion.durationFast, easing: EASE });
            setTimeout(close, motion.durationFast);
          } else {
            x.value = withSpring(0, motion.spring);
            start();
          }
        },
        onPanResponderTerminate: () => {
          x.value = withSpring(0, motion.spring);
          start();
        },
      }),
    [screenW, close, start, x],
  );
  const swipeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
    opacity: 1 - Math.min(0.6, Math.abs(x.value) / screenW),
  }));

  const mark =
    variant === 'success'
      ? { bg: colors['success-tint'], fg: colors['success-ink'] }
      : variant === 'danger'
        ? { bg: colors['danger-tint'], fg: colors['danger-ink'] }
        : null;
  const entering = (position === 'bottom' ? FadeInDown : FadeInUp).springify().damping(motion.spring.damping).stiffness(motion.spring.stiffness);

  return (
    // Plain styles on the animated views: NativeWind drops the classes of an element that also holds an animated style.
    <Animated.View
      entering={entering}
      exiting={FadeOut.duration(motion.durationFade)}
      layout={LinearTransition.springify().damping(motion.spring.damping).stiffness(motion.spring.stiffness)}
      style={styles.slot}
    >
      <Animated.View
        {...pan.panHandlers}
        accessibilityLiveRegion={variant === 'danger' ? 'assertive' : 'polite'}
        onTouchStart={() => clearTimeout(timer.current)}
        onTouchEnd={start}
        style={[styles.toast, { backgroundColor: colors.surface, boxShadow: shadows.overlay }, swipeStyle]}
      >
        {(Icon || mark) && (
          <View style={[styles.icon, { backgroundColor: mark ? mark.bg : colors.fill }]}>
            {Icon ? (
              <Icon size={18} color={mark ? mark.fg : colors['ink-2']} />
            ) : variant === 'success' ? (
              <View
                style={{
                  width: 6,
                  height: 11,
                  borderRightWidth: 2.5,
                  borderBottomWidth: 2.5,
                  borderColor: mark!.fg,
                  transform: [{ translateY: -1 }, { rotate: '45deg' }],
                }}
              />
            ) : (
              <View style={{ alignItems: 'center', gap: 2.5 }}>
                <View style={{ width: 2.75, height: 8, borderRadius: 2, backgroundColor: mark!.fg }} />
                <View style={{ width: 2.75, height: 2.75, borderRadius: 2, backgroundColor: mark!.fg }} />
              </View>
            )}
          </View>
        )}
        <View style={styles.text}>
          <Text variant="body" weight="semibold" tone="ink">
            {title}
          </Text>
          {description ? (
            <Text variant="body-sm" tone="ink-2">
              {description}
            </Text>
          ) : null}
          {action && (
            <Button
              variant="tinted"
              size="xs"
              style={styles.action}
              onPress={() => {
                action.onPress();
                close();
              }}
            >
              {action.label}
            </Button>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={closeLabel}
          hitSlop={6}
          onPress={close}
          className="absolute right-2.5 top-2.5 h-8 w-8 items-center justify-center rounded-pill active:bg-fill-press"
        >
          <View style={[styles.closeBar, { backgroundColor: colors['ink-2'], transform: [{ rotate: '45deg' }] }]} />
          <View style={[styles.closeBar, { backgroundColor: colors['ink-2'], transform: [{ rotate: '-45deg' }] }]} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', left: 0, right: 0, paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  slot: { width: '100%', maxWidth: 448 },
  toast: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderRadius: 24, padding: 16, paddingRight: 48 },
  icon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2, paddingVertical: 4 },
  action: { marginTop: 8, alignSelf: 'flex-start' },
  closeBar: { position: 'absolute', width: 12, height: 2, borderRadius: 2 },
});
