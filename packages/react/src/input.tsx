'use client';
import * as React from 'react';
import { cn } from './lib/cn.js';

/**
 * Text field on a gray fill, no border. On focus it turns into a white surface
 * with the raised shadow and the focus ring; when invalid, a red ring.
 * `leading`/`trailing` take an icon or a small button (show password, for instance).
 *
 * `className` goes to the wrapper (which is what looks like "the field"), and the
 * <input> inherits its typography: `font-mono`, `uppercase`, `text-2xl`,
 * `text-center`… all work through className.
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
  invalid?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

const heights = { sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg' } as const;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size = 'md', invalid, leading, trailing, disabled, ...props }, ref) => {
    const field = React.useContext(FieldContext);
    const isInvalid = useFieldInvalid(invalid);
    return (
      <div
        data-slot="input"
        data-invalid={isInvalid || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          'group/input press-spring flex w-full items-center gap-2.5 rounded-row bg-fill px-4',
          'font-rounded text-body font-medium text-ink',
          'hover:bg-fill-strong',
          'has-[input:focus-visible]:bg-surface has-[input:focus-visible]:shadow-raised',
          'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-focus has-[input:focus-visible]:outline-offset-0',
          'data-invalid:outline-2 data-invalid:outline-danger data-invalid:outline-offset-0',
          // Disabled by its prop, or by a disabled <Fieldset> around it.
          'data-disabled:opacity-45 data-disabled:pointer-events-none has-[input:disabled]:opacity-45 has-[input:disabled]:pointer-events-none',
          heights[size],
          className,
        )}
      >
        {leading && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{leading}</span>}
        <input
          ref={ref}
          id={props.id ?? field?.id}
          aria-invalid={isInvalid || undefined}
          aria-describedby={props['aria-describedby'] ?? field?.describedBy}
          disabled={disabled}
          className="h-full min-w-0 flex-1 bg-transparent [font:inherit] [letter-spacing:inherit] [text-align:inherit] [text-transform:inherit] text-inherit outline-none placeholder:text-ink-3"
          {...props}
        />
        {trailing && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{trailing}</span>}
      </div>
    );
  },
);
Input.displayName = 'Input';

// ── Field: label + control + hint/error, with ids and aria wired up ───────────
type FieldCtx = {
  id: string;
  labelId: string;
  describedBy?: string;
  invalid: boolean;
  /** A group control (RadioGroup, SegmentedControl…) says it's there: it takes the label by aria-labelledby, not by id. */
  setGroup: (group: boolean) => void;
};
const FieldContext = React.createContext<FieldCtx | null>(null);
/** Set by <Fieldset error>: every control inside shows the red ring. */
const FieldsetContext = React.createContext<{ invalid: boolean } | null>(null);

const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

/** The surrounding <Field>'s id, description and error state, for other controls (Switch…). Internal. */
export function useField() {
  return React.useContext(FieldContext);
}

/**
 * useField for a control that is a group of inputs (RadioGroup, SegmentedControl,
 * QuantityStepper): it names itself with aria-labelledby, so the Field's label
 * doesn't point at it with htmlFor. Internal.
 */
export function useFieldGroup() {
  const field = React.useContext(FieldContext);
  const setGroup = field?.setGroup;
  useIsoLayoutEffect(() => {
    if (!setGroup) return;
    setGroup(true);
    return () => setGroup(false);
  }, [setGroup]);
  return field;
}

/** Whether a control shows as invalid: its own prop, else its Field's or its Fieldset's error. Internal. */
export function useFieldInvalid(invalid?: boolean) {
  const field = React.useContext(FieldContext);
  const fieldset = React.useContext(FieldsetContext);
  return invalid ?? (!!field?.invalid || !!fieldset?.invalid);
}

export interface FieldProps {
  label: React.ReactNode;
  /** Help text under the field. */
  hint?: React.ReactNode;
  /** Error message; also marks the control as invalid. */
  error?: React.ReactNode;
  /** Marks the field as optional. `true` shows "(optional)"; pass text to translate it. */
  optional?: boolean | React.ReactNode;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Field({ label, hint, error, optional, id, className, children }: FieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? `field-${autoId}`;
  const messageId = `${fieldId}-msg`;
  const labelId = `${fieldId}-label`;
  const message = error ?? hint;
  const [group, setGroup] = React.useState(false);
  return (
    <FieldContext.Provider value={{ id: fieldId, labelId, describedBy: message ? messageId : undefined, invalid: !!error, setGroup }}>
      <div data-slot="field" className={cn('flex flex-col gap-2 font-rounded', className)}>
        <label id={labelId} htmlFor={group ? undefined : fieldId} className="px-1 text-label font-semibold text-ink">
          {label}
          {optional && <span className="ml-1 font-medium text-ink-2">{optional === true ? '(optional)' : optional}</span>}
        </label>
        {children}
        {message && (
          <p
            id={messageId}
            role={error ? 'alert' : undefined}
            className={cn('px-1 text-caption font-medium', error ? 'text-danger-ink' : 'text-ink-2')}
          >
            {message}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}

// ── Fieldset: a titled group of controls that each have their own label ──────
export interface FieldsetProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'children'> {
  /** The group's title, shown on top and read before each control inside. */
  legend: React.ReactNode;
  /** Help text under the group. */
  hint?: React.ReactNode;
  /** Error message; also marks every control inside as invalid. */
  error?: React.ReactNode;
  /** Marks the group as optional. `true` shows "(optional)"; pass text to translate it. */
  optional?: boolean | React.ReactNode;
  /** Disables every control inside (the browser does it, forms skip their values). */
  disabled?: boolean;
  /** How the controls inside are laid out: a column (default) or a row that wraps. */
  orientation?: 'vertical' | 'horizontal';
  children: React.ReactNode;
}

/**
 * A <fieldset> and its <legend>, for options that each carry their own label:
 * a few Checkboxes or Switches, or several Fields that belong together (an address).
 * For one question answered with a RadioGroup or a SegmentedControl, a Field is enough.
 */
export const Fieldset = React.forwardRef<HTMLFieldSetElement, FieldsetProps>(
  ({ legend, hint, error, optional, orientation = 'vertical', className, children, id, ...props }, ref) => {
    const autoId = React.useId();
    const messageId = `${id ?? `fieldset-${autoId}`}-msg`;
    const message = error ?? hint;
    return (
      <FieldsetContext.Provider value={{ invalid: !!error }}>
        <fieldset
          ref={ref}
          id={id}
          data-slot="fieldset"
          data-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn('m-0 min-w-0 border-0 p-0 font-rounded', className)}
          {...props}
        >
          <legend data-slot="fieldset-legend" className="mb-3 px-1 text-label font-semibold text-ink">
            {legend}
            {optional && <span className="ml-1 font-medium text-ink-2">{optional === true ? '(optional)' : optional}</span>}
          </legend>
          <div
            data-slot="fieldset-content"
            className={cn('flex', orientation === 'vertical' ? 'flex-col gap-3' : 'flex-row flex-wrap gap-x-6 gap-y-3')}
          >
            {children}
          </div>
          {message && (
            <p
              id={messageId}
              role={error ? 'alert' : undefined}
              className={cn('mt-2 px-1 text-caption font-medium', error ? 'text-danger-ink' : 'text-ink-2')}
            >
              {message}
            </p>
          )}
        </fieldset>
      </FieldsetContext.Provider>
    );
  },
);
Fieldset.displayName = 'Fieldset';
