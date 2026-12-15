import * as React from 'react';
import { Platform, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Animated, {
  cancelAnimation,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import { motion, size as controlSize, typeScale } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import { useField, useFieldInvalid } from './input.js';
import { useHint } from './hint.js';
import { otpCharTest, otpSanitize, otpSeparatorsAfter, type InputOTPPattern } from './otp.js';

export type { InputOTPPattern } from './otp.js';

export interface InputOTPProps
  extends Omit<
    TextInputProps,
    'value' | 'defaultValue' | 'onChangeText' | 'maxLength' | 'editable' | 'selection' | 'children'
  > {
  /** How many characters the code has (6 by default). */
  length?: number;
  /** Controlled value. Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called once the last slot is filled, with the whole code: submit it here. */
  onComplete?: (value: string) => void;
  /** Which characters it takes; others are dropped as you type or paste. */
  pattern?: InputOTPPattern;
  /** Splits the slots into groups with a dash between them: `[3, 3]` shows 123–456. */
  groups?: number[];
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

export type InputOTPRef = React.ComponentRef<typeof TextInput>;

const slots = {
  sm: { height: controlSize['control-sm'], width: Math.round(controlSize['control-sm'] * 0.85), radius: 'rounded-item', text: 'heading' },
  md: { height: controlSize['control-md'], width: Math.round(controlSize['control-md'] * 0.85), radius: 'rounded-row', text: 'title' },
  lg: { height: controlSize['control-lg'], width: Math.round(controlSize['control-lg'] * 0.9), radius: 'rounded-row', text: 'title' },
} as const;

const web = Platform.OS === 'web';
const FADE = motion.durationFade;

/** A character arriving: grows from 60 % on the spring while it fades in. Instant with Reduce Motion. */
const growIn: EntryExitAnimationFunction = () => {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.6 }] },
    animations: { opacity: withTiming(1, { duration: FADE }), transform: [{ scale: withSpring(1, motion.spring) }] },
  };
};
// Reanimated on the web only runs its preset layout animations.
const popIn = web ? FadeIn.duration(FADE) : growIn;

/** The caret in the empty slot: on, then off. It stays on with Reduce Motion. */
function Caret({ height, color }: { height: number; color: string }) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);
  React.useEffect(() => {
    opacity.value = 1;
    if (!reduceMotion) {
      opacity.value = withRepeat(
        withSequence(withTiming(1, { duration: 450 }), withTiming(0, { duration: 150 }), withTiming(0, { duration: 350 }), withTiming(1, { duration: 150 })),
        -1,
      );
    }
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[{ width: 2, height, borderRadius: 1, backgroundColor: color }, style]} />;
}

/**
 * A one-time code: a row of slots, one character each, the same API as on the web.
 * It is a single invisible TextInput over the slots, so the code the keyboard offers
 * from a text message (textContentType="oneTimeCode" on iOS, autoComplete="sms-otp"
 * on Android), paste and screen readers work as with any input. Typing fills the next
 * slot and Backspace clears the last one; only the characters the `pattern` takes get in.
 *
 * Inside a <Field>, the label names it and the hint and error describe it.
 * In a narrow container the slots shrink alike to fit.
 */
export const InputOTP: React.ForwardRefExoticComponent<InputOTPProps & React.RefAttributes<InputOTPRef>> =
  React.forwardRef<InputOTPRef, InputOTPProps>(function InputOTP(
    {
      length = 6,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      onComplete,
      pattern = 'digits',
      groups,
      size = 'md',
      invalid,
      disabled = false,
      className,
      style,
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) {
    const field = useField();
    const { colors, shadows } = useTheme();
    const isInvalid = useFieldInvalid(invalid);
    const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);
    const test = React.useMemo(() => otpCharTest(pattern), [pattern]);
    const [inner, setInner] = React.useState(() => otpSanitize(defaultValue, length, test));
    const value = valueProp === undefined ? inner : otpSanitize(valueProp, length, test);
    const [focused, setFocused] = React.useState(false);
    const after = otpSeparatorsAfter(groups, length);
    const slot = slots[size];
    const caretHeight = Math.round(typeScale[slot.text].size * 1.1);

    const setValue = (next: string) => {
      if (next === value) return;
      if (valueProp === undefined) setInner(next);
      onValueChange?.(next);
      if (next.length === length) onComplete?.(next);
    };

    const active = focused ? Math.min(value.length, length - 1) : -1;

    return (
      <View className={cx('max-w-full flex-row items-center gap-2 self-start', disabled && 'opacity-45', className)}>
        {Array.from({ length }, (_, i) => {
          const char = value[i];
          const isActive = i === active;
          return (
            <React.Fragment key={i}>
              <View
                aria-hidden
                className={cx(
                  'min-w-0 shrink items-center justify-center border-2',
                  slot.radius,
                  isActive ? 'bg-surface' : 'bg-fill',
                  isInvalid ? 'border-danger' : isActive ? 'border-focus' : 'border-transparent',
                )}
                style={[{ width: slot.width, height: slot.height }, isActive && { boxShadow: shadows.raised }]}
              >
                {char ? (
                  <Animated.View key={char} entering={popIn}>
                    <Text variant={slot.text} weight="semibold" tone="ink" style={{ fontVariant: ['tabular-nums'] }}>
                      {char}
                    </Text>
                  </Animated.View>
                ) : (
                  isActive && <Caret height={caretHeight} color={colors.ink} />
                )}
              </View>
              {after.has(i) && <View aria-hidden className="h-0.5 w-2.5 rounded-full bg-ink-3" />}
            </React.Fragment>
          );
        })}
        <TextInput
          ref={ref}
          editable={!disabled}
          value={value}
          onChangeText={(text) => setValue(otpSanitize(text, length, test))}
          // The caret stays after the last character, so typing fills the next slot.
          selection={{ start: value.length, end: value.length }}
          keyboardType={pattern === 'digits' ? 'number-pad' : 'default'}
          textContentType="oneTimeCode"
          autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
          autoCorrect={false}
          autoCapitalize="none"
          spellCheck={false}
          caretHidden
          selectionColor="transparent"
          underlineColorAndroid="transparent"
          accessibilityLabel={props.accessibilityLabel ?? field?.label}
          {...hintProps}
          aria-invalid={isInvalid || undefined}
          aria-disabled={disabled || undefined}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          // Invisible over the slots; 16 px text so iOS Safari doesn't zoom in on the web.
          style={[StyleSheet.absoluteFill, styles.input, style]}
          {...props}
        />
        {hintNode}
      </View>
    );
  });

const styles = StyleSheet.create({
  input: {
    color: 'transparent',
    fontSize: 16,
    padding: 0,
    ...(web ? ({ outlineStyle: 'none' } as object) : null),
  },
});
