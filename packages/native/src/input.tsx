import * as React from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { typeScale } from '@bilursag/solidui-tokens';
import { cx } from './lib.js';
import { Text } from './text.js';
import { useTheme } from './theme.js';
import type { IconComponent } from './button.js';

type FieldCtx = { label?: string; hint?: string; invalid: boolean };
const FieldContext = React.createContext<FieldCtx | null>(null);

/** The surrounding <Field>'s label, hint and error state, for other controls (Switch…). Internal. */
export function useField() {
  return React.useContext(FieldContext);
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

export interface InputProps extends TextInputProps {
  size?: keyof typeof heights;
  invalid?: boolean;
  leftIcon?: IconComponent;
  /** Element at the end (a show/hide password button, for instance). */
  trailing?: React.ReactNode;
  className?: string;
}

export type InputRef = React.ComponentRef<typeof TextInput>;

/**
 * Field on a gray fill, no visible border. On focus it turns into a surface
 * with the raised shadow and a focus border; when invalid, a red border. The
 * 2 px border is always there (transparent) so focusing does not shift the layout.
 */
export const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<InputRef>> = React.forwardRef<
  InputRef,
  InputProps
>(function Input(
  { size = 'md', invalid, leftIcon: Left, trailing, editable = true, className, style, onFocus, onBlur, ...props },
  ref,
) {
  const field = React.useContext(FieldContext);
  const { colors, shadows } = useTheme();
  const [focused, setFocused] = React.useState(false);
  const isInvalid = invalid ?? field?.invalid ?? false;
  return (
    <View
      className={cx(
        'flex-row items-center gap-2.5 rounded-row border-2 px-4',
        heights[size],
        focused ? 'bg-surface' : 'bg-fill',
        isInvalid ? 'border-danger' : focused ? 'border-focus' : 'border-transparent',
        !editable && 'opacity-45',
        className,
      )}
      style={focused ? { boxShadow: shadows.raised } : undefined}
    >
      {Left && <Left size={20} color={colors['ink-2']} />}
      <TextInput
        ref={ref}
        editable={editable}
        accessibilityLabel={props.accessibilityLabel ?? field?.label}
        accessibilityHint={props.accessibilityHint ?? field?.hint}
        aria-invalid={isInvalid || undefined}
        placeholderTextColor={colors['ink-3']}
        selectionColor={colors.brand}
        // fontSize only: a lineHeight on TextInput misaligns the text on iOS.
        style={[{ fontSize: typeScale.body.size }, style]}
        className="h-full flex-1 font-rounded-medium text-ink"
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        {...props}
      />
      {trailing}
    </View>
  );
});

export interface FieldProps {
  label: string;
  hint?: string;
  /** Error message; also marks the control as invalid. */
  error?: string;
  /** Marks the field as optional. `true` shows "(optional)"; pass text to translate it. */
  optional?: boolean | string;
  className?: string;
  children: React.ReactNode;
}

/** Label + control + hint/error. Passes the label and hint to screen readers. */
export function Field({ label, hint, error, optional, className, children }: FieldProps) {
  const message = error ?? hint;
  return (
    <FieldContext.Provider value={{ label, hint: error ?? hint, invalid: !!error }}>
      <View className={cx('gap-2', className)}>
        <Text variant="label" tone="ink" className="px-1">
          {label}
          {optional && (
            <Text variant="label" weight="medium" tone="ink-2">
              {' '}{optional === true ? '(optional)' : optional}
            </Text>
          )}
        </Text>
        {children}
        {message && (
          <Text
            variant="caption"
            tone={error ? 'danger' : 'ink-2'}
            className="px-1"
            accessibilityRole={error ? 'alert' : undefined}
          >
            {message}
          </Text>
        )}
      </View>
    </FieldContext.Provider>
  );
}
