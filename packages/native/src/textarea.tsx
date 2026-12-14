import * as React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { typeScale } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { useField, useFieldInvalid, type InputRef } from './input.js';
import { useTheme } from './theme.js';
import { useHint } from './hint.js';

// Vertical padding (py-3) and the always-there 2 px border, added to the lines' height.
const CHROME = 12 * 2 + 2 * 2;
const LINE = typeScale.body.lineHeight;

export interface TextareaProps extends Omit<TextInputProps, 'multiline'> {
  /** Red border. Inside <Field error> it turns on by itself. */
  invalid?: boolean;
  /** Starting height in lines (3 by default). It grows with the text from there. */
  rows?: number;
  /** The most lines it grows to; then it scrolls. Unlimited when left out. */
  maxRows?: number;
  className?: string;
}

/**
 * Multi-line text field with the same look as Input: a gray fill that turns into
 * a surface with the raised shadow and a focus border; a red border when invalid.
 * It grows with its text from `rows` up to `maxRows` lines.
 */
export const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<InputRef>> = React.forwardRef<
  InputRef,
  TextareaProps
>(function Textarea(
  { invalid, rows = 3, maxRows, editable = true, className, style, onFocus, onBlur, ...props },
  ref,
) {
  const field = useField();
  const { colors, shadows } = useTheme();
  const [focused, setFocused] = React.useState(false);
  const isInvalid = useFieldInvalid(invalid);
  const { hintProps, hintNode } = useHint(props.accessibilityHint ?? field?.hint);
  return (
    <>
      <TextInput
        ref={ref}
        multiline
        editable={editable}
        textAlignVertical="top"
        accessibilityLabel={props.accessibilityLabel ?? field?.label}
        {...hintProps}
        aria-invalid={isInvalid || undefined}
        placeholderTextColor={colors['ink-3']}
        selectionColor={colors.brand}
        className={cx(
          'rounded-row border-2 px-4 py-3 font-rounded-medium text-ink',
          focused ? 'bg-surface' : 'bg-fill',
          isInvalid ? 'border-danger' : focused ? 'border-focus' : 'border-transparent',
          !editable && 'opacity-45',
          className,
        )}
        style={[
          {
            fontSize: typeScale.body.size,
            minHeight: rows * LINE + CHROME,
            maxHeight: maxRows ? maxRows * LINE + CHROME : undefined,
          },
          focused && { boxShadow: shadows.raised },
          style,
        ]}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        {...props}
      />
      {hintNode}
    </>
  );
});
