'use client';

import * as React from 'react';
import { Field, Input, Textarea } from '@bilursag/solidui-react';
import { FIELD_CONTROLS, FIELD_TEXT, defaultFieldOptions, fieldCode, fieldLabel, type FieldControl } from '@/lib/field-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect, PlaygroundText } from '../component-preview';
import { useOptions } from './use-options';

/**
 * The Field playground: the label, the hint, the error and "optional" around an
 * Input or a Textarea, wired by Field. The text typed into the control is the
 * visitor's and stays out of the code; a label left at its default follows the control.
 */
export function FieldPlayground() {
  const { opts, set, setOpts, pristine, reset } = useOptions(defaultFieldOptions);
  const [value, setValue] = React.useState('');
  const text = FIELD_TEXT[opts.control];
  const setControl = (control: FieldControl) =>
    setOpts((o) => ({ ...o, control, label: o.label === FIELD_TEXT[o.control].label ? FIELD_TEXT[control].label : o.label }));
  const control = {
    value,
    autoComplete: 'off',
    onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setValue(e.target.value),
  };

  return (
    <Playground
      name="Field"
      code={{ react: fieldCode(opts, 'react'), native: fieldCode(opts, 'native') }}
      pristine={pristine && value === ''}
      onReset={() => { reset(); setValue(''); }}
      preview={
        <Field
          className="w-full max-w-sm"
          label={fieldLabel(opts)}
          hint={opts.hint ? text.hint : undefined}
          error={opts.error ? text.error : undefined}
          optional={opts.optional}
        >
          {opts.control === 'input' ? <Input {...control} /> : <Textarea {...control} />}
        </Field>
      }
      options={
        <>
          <PlaygroundSelect label="Control" value={opts.control} options={FIELD_CONTROLS} onChange={setControl} />
          <PlaygroundText label="Label" value={opts.label} onChange={(v) => set('label', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Hint" checked={opts.hint} onChange={(v) => set('hint', v)} />
            <PlaygroundCheck label="Error" checked={opts.error} onChange={(v) => set('error', v)} />
            <PlaygroundCheck label="Optional" checked={opts.optional} onChange={(v) => set('optional', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
