import * as React from 'react';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { ControlRow, controlDims, useSpringFlag, type ControlProps } from './control.js';
import { useTheme } from './theme.js';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps extends ControlProps {
  /** Controlled state; `'indeterminate'` shows a dash (some items of a group are on). Pair it with `onCheckedChange`. */
  checked?: CheckedState;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const STROKE = 2.25;

/**
 * On/off for one item. On, the box fills with the brand and the tick springs in;
 * while pressed the box gives on the spring. With `label`, the whole row is pressable.
 * Pressing an indeterminate box turns it on.
 */
export function Checkbox({ checked: checkedProp, defaultChecked = false, onCheckedChange, size = 'md', ...props }: CheckboxProps) {
  const { colors } = useTheme();
  const [inner, setInner] = React.useState(defaultChecked);
  const state: CheckedState = checkedProp ?? inner;
  const d = controlDims[size];

  const tick = useSpringFlag(state === true);
  const dash = useSpringFlag(state === 'indeterminate');
  const tickStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, tick.value * 2),
    transform: [{ translateY: -d.mark * 0.08 }, { rotate: '45deg' }, { scale: tick.value }],
  }));
  const dashStyle = useAnimatedStyle(() => ({ opacity: Math.min(1, dash.value * 2), transform: [{ scaleX: dash.value }] }));

  const next = state !== true;
  return (
    <ControlRow
      kind="checkbox"
      checked={state === 'indeterminate' ? 'mixed' : state}
      filled={state !== false}
      shape="check"
      size={size}
      onActivate={() => {
        if (checkedProp === undefined) setInner(next);
        onCheckedChange?.(next);
      }}
      mark={
        <>
          {/* The tick: the bottom and right edges of a tall box, turned 45°. */}
          <Animated.View
            style={[
              {
                position: 'absolute',
                width: d.mark * 0.38,
                height: d.mark * 0.7,
                borderRightWidth: STROKE,
                borderBottomWidth: STROKE,
                borderColor: colors['on-brand'],
                borderBottomRightRadius: 1,
              },
              tickStyle,
            ]}
          />
          <Animated.View
            style={[
              { position: 'absolute', width: d.mark * 0.6, height: STROKE, borderRadius: STROKE / 2, backgroundColor: colors['on-brand'] },
              dashStyle,
            ]}
          />
        </>
      }
      {...props}
    />
  );
}
