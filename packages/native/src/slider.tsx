import * as React from 'react';
import { PanResponder, Text as RNText, View, type AccessibilityActionEvent } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { cx } from './lib.js';
import { useField } from './input.js';
import { useTheme } from './theme.js';
import { useSpringFlag } from './control.js';
import { useHint } from './hint.js';

const sizes = {
  sm: { root: 'h-9', track: 'h-1', thumb: 18 },
  md: { root: 'h-11', track: 'h-2', thumb: 24 },
} as const;

type Value = number | number[];

export interface SliderProps {
  /**
   * Controlled value: a number for one thumb, or [from, to] for a range.
   * Callbacks give back the same shape.
   */
  value?: Value;
  /** Starting value when uncontrolled. Default min. */
  defaultValue?: Value;
  /** While the thumb moves. */
  onValueChange?: (value: Value) => void;
  /** Once, when the thumb is let go (or a screen reader changes it): save or fetch here. */
  onValueCommit?: (value: Value) => void;
  min?: number;
  max?: number;
  step?: number;
  /** How many steps apart the thumbs of a range stay. */
  minStepsBetweenThumbs?: number;
  /** Track of 4 px with an 18 px thumb (sm), or 8 px with a 24 px thumb (md, default). */
  size?: keyof typeof sizes;
  /** The value as text, read by screen readers and shown in the bubble: "$40", "3 km". */
  formatValue?: (value: number) => string;
  /** A bubble with the value above the thumb while it's dragged. */
  showValue?: boolean;
  /** One name per thumb for a range: ["Minimum price", "Maximum price"]. */
  thumbLabels?: string[];
  /** Name for screen readers with one thumb (inside <Field> the field's label is used). */
  accessibilityLabel?: string;
  disabled?: boolean;
  /** A selection tick on each step (when there are 20 or fewer) and at the ends. On by default. */
  haptics?: boolean;
  className?: string;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/**
 * Pick a number, or a range, by dragging along a track, the same as on the web.
 * Touch anywhere on the track: the nearest thumb jumps there and follows the
 * finger. Each thumb is adjustable for screen readers (swipe up or down to step).
 */
export function Slider({
  value: valueProp,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  minStepsBetweenThumbs = 0,
  size = 'md',
  formatValue = String,
  showValue,
  thumbLabels,
  accessibilityLabel,
  disabled,
  haptics = true,
  className,
}: SliderProps) {
  const field = useField();
  const single = !Array.isArray(valueProp ?? defaultValue ?? 0);
  const toList = (v: Value | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);
  const [inner, setInner] = React.useState(() => toList(defaultValue) ?? [min]);
  const values = toList(valueProp) ?? inner;
  const [active, setActive] = React.useState<number | null>(null);
  const [width, setWidth] = React.useState(0);
  const s = sizes[size];

  // The pan handlers are made once; they read the latest props and state from here.
  const now = {
    values,
    width,
    disabled,
    min,
    max,
    step,
    minStepsBetweenThumbs,
    single,
    haptics,
    onValueChange,
    onValueCommit,
    valueProp,
  };
  const latest = React.useRef(now);
  latest.current = now;

  const out = (v: number[]): Value => (latest.current.single ? v[0]! : v);

  /** Snaps v to a step, keeps it between its neighbors, and sets it. Returns the new list. */
  const setAt = React.useCallback((i: number, raw: number) => {
    const l = latest.current;
    const gap = l.minStepsBetweenThumbs * l.step;
    const lo = i > 0 ? l.values[i - 1]! + gap : l.min;
    const hi = i < l.values.length - 1 ? l.values[i + 1]! - gap : l.max;
    // Rounded to the step's decimals, so 0.1 steps don't give 0.30000000000000004.
    const decimals = (String(l.step).split('.')[1] ?? '').length;
    const snapped = Number((Math.round((raw - l.min) / l.step) * l.step + l.min).toFixed(decimals));
    const v = clamp(snapped, lo, hi);
    if (v === l.values[i]) return l.values;
    const next = l.values.map((x, j) => (j === i ? v : x));
    if (l.haptics && ((l.max - l.min) / l.step <= 20 || v === l.min || v === l.max))
      Haptics.selectionAsync().catch(() => {});
    if (l.valueProp === undefined) setInner(next);
    l.onValueChange?.(out(next));
    latest.current = { ...l, values: next };
    return next;
  }, []);

  const drag = React.useRef({ thumb: 0, startX: 0 });
  const toValue = (x: number) => {
    const l = latest.current;
    return l.min + (clamp(x, 0, l.width) / (l.width || 1)) * (l.max - l.min);
  };

  const pan = React.useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !latest.current.disabled,
        onMoveShouldSetPanResponder: () => !latest.current.disabled,
        // Don't let a ScrollView take the gesture once it has started.
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (e) => {
          const l = latest.current;
          const x = e.nativeEvent.locationX - s.thumb / 2;
          const v = toValue(x);
          // The nearest thumb; on a tie (stacked thumbs) the one that can move that way.
          let thumb = 0;
          l.values.forEach((tv, i) => {
            const d = Math.abs(tv - v);
            const best = Math.abs(l.values[thumb]! - v);
            if (d < best || (d === best && v > tv)) thumb = i;
          });
          drag.current = { thumb, startX: x };
          setActive(thumb);
          setAt(thumb, v);
        },
        onPanResponderMove: (_e, g) => {
          setAt(drag.current.thumb, toValue(drag.current.startX + g.dx));
        },
        onPanResponderRelease: () => {
          setActive(null);
          latest.current.onValueCommit?.(out(latest.current.values));
        },
        onPanResponderTerminate: () => {
          setActive(null);
          latest.current.onValueCommit?.(out(latest.current.values));
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [s.thumb, setAt],
  );

  const pct = (v: number) => ((clamp(v, min, max) - min) / (max - min || 1)) * 100;
  const from = values.length > 1 ? pct(values[0]!) : 0;
  const to = pct(values[values.length - 1]!);

  return (
    <View
      className={cx('w-full justify-center', s.root, disabled && 'opacity-45', className)}
      // The whole height takes touches; the thumbs and the track inside don't, so locationX is always from here.
      pointerEvents="box-only"
      {...pan.panHandlers}
    >
      {/* The track runs edge to edge; the thumbs' centers run half a thumb in from each end, so they stay inside. */}
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width - s.thumb)}>
        <View className={cx('w-full overflow-hidden rounded-pill bg-fill-strong', s.track)}>
          <View
            className="absolute inset-y-0 rounded-pill bg-brand"
            style={{
              left: values.length > 1 ? s.thumb / 2 + (from / 100) * width : 0,
              width: values.length > 1 ? ((to - from) / 100) * width : s.thumb / 2 + (to / 100) * width,
            }}
          />
        </View>
        <View
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: s.thumb / 2,
            right: s.thumb / 2,
          }}
        >
          {values.map((v, i) => (
            <Thumb
              key={i}
              size={s.thumb}
              left={pct(v)}
              pressed={active === i}
              text={formatValue(v)}
              showValue={!!showValue}
              label={thumbLabels?.[i] ?? accessibilityLabel ?? field?.label}
              hint={field?.hint}
              min={min}
              max={max}
              value={v}
              disabled={!!disabled}
              onAction={(e) => {
                const dir =
                  e.nativeEvent.actionName === 'increment' ? 1 : e.nativeEvent.actionName === 'decrement' ? -1 : 0;
                if (!dir) return;
                const next = setAt(i, values[i]! + dir * step);
                onValueCommit?.(out(next));
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

function Thumb({
  size,
  left,
  pressed,
  text,
  showValue,
  label,
  hint,
  min,
  max,
  value,
  disabled,
  onAction,
}: {
  size: number;
  left: number;
  pressed: boolean;
  text: string;
  showValue: boolean;
  label?: string;
  hint?: string;
  min: number;
  max: number;
  value: number;
  disabled: boolean;
  onAction: (e: AccessibilityActionEvent) => void;
}) {
  const { shadows } = useTheme();
  const { hintProps, hintNode } = useHint(hint);
  const grow = useSpringFlag(pressed);
  const knob = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + grow.value * 0.25 }],
  }));
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      {...hintProps}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={text}
      aria-disabled={disabled}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={onAction}
      style={{
        position: 'absolute',
        top: '50%',
        left: `${left}%`,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
    >
      <Animated.View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: '#ffffff',
            boxShadow: shadows.raised,
          },
          knob,
        ]}
      />
      {showValue && pressed && (
        <View
          aria-hidden
          className="absolute items-center"
          style={{ bottom: size + 8, left: size / 2 - 60, width: 120 }}
        >
          <View className="rounded-pill bg-ink px-2 py-0.5" style={{ boxShadow: shadows.overlay }}>
            {/* Plain RN Text: the color is canvas, which Text's tones don't have. */}
            <RNText className="font-rounded-semibold text-label text-canvas" style={{ fontVariant: ['tabular-nums'] }}>
              {text}
            </RNText>
          </View>
        </View>
      )}
      {hintNode}
    </View>
  );
}
