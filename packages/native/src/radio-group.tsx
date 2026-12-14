import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { ControlRow, controlDims, useSpringFlag, type ControlProps, type ControlSize } from './control.js';
import { useField, useFieldInvalid } from './input.js';
import { cx } from './lib.js';
import { useTheme } from './theme.js';
import { useHint } from './hint.js';

type RadioCtx = {
  value: string | undefined;
  select: (value: string) => void;
  size: ControlSize;
  disabled?: boolean;
  invalid?: boolean;
  haptics?: boolean;
};
const RadioContext = React.createContext<RadioCtx | null>(null);

export interface RadioGroupProps extends ViewProps {
  /** Controlled value (the chosen item's value). Pair it with `onValueChange`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Box of 20 (sm) or 24 px (md), for every item. */
  size?: ControlSize;
  disabled?: boolean;
  /** Red borders. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** Selection haptic on each change (on by default). */
  haptics?: boolean;
  /** Stacked (default) or in a row that wraps. */
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

/** One choice out of a few, all visible. Name it with accessibilityLabel, or put it in a <Field>. */
export function RadioGroup({
  value: valueProp,
  defaultValue,
  onValueChange,
  size = 'md',
  disabled,
  invalid,
  haptics,
  orientation = 'vertical',
  className,
  ...props
}: RadioGroupProps) {
  const field = useField();
  const isInvalid = useFieldInvalid(invalid);
  const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);
  const [inner, setInner] = React.useState(defaultValue);
  const value = valueProp ?? inner;
  const ctx: RadioCtx = {
    value,
    select: (v) => {
      if (valueProp === undefined) setInner(v);
      onValueChange?.(v);
    },
    size,
    disabled,
    invalid: isInvalid,
    haptics,
  };
  return (
    <RadioContext.Provider value={ctx}>
      {hintNode}
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={props.accessibilityLabel ?? field?.label}
        {...hintProps}
        className={cx(orientation === 'vertical' ? 'gap-3' : 'flex-row flex-wrap gap-x-6 gap-y-3', className)}
        {...props}
      />
    </RadioContext.Provider>
  );
}

export interface RadioGroupItemProps extends Omit<ControlProps, 'size'> {
  value: string;
}

/** One option. Chosen, it fills with the brand and the dot springs in. */
export function RadioGroupItem({ value, disabled, invalid, haptics, ...props }: RadioGroupItemProps) {
  const ctx = React.useContext(RadioContext);
  if (!ctx) throw new Error('RadioGroupItem must be inside a RadioGroup.');
  const { colors } = useTheme();
  const on = ctx.value === value;
  const d = controlDims[ctx.size];
  const dot = useSpringFlag(on);
  const dotStyle = useAnimatedStyle(() => ({ transform: [{ scale: dot.value }] }));
  return (
    <ControlRow
      kind="radio"
      checked={on}
      filled={on}
      shape="circle"
      size={ctx.size}
      disabled={disabled ?? ctx.disabled}
      invalid={invalid ?? ctx.invalid}
      haptics={haptics ?? ctx.haptics}
      onActivate={() => {
        if (!on) ctx.select(value);
      }}
      mark={
        <Animated.View
          style={[{ width: d.dot, height: d.dot, borderRadius: d.dot / 2, backgroundColor: colors['on-brand'] }, dotStyle]}
        />
      }
      {...props}
    />
  );
}
