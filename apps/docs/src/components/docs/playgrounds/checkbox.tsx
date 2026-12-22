'use client';

import * as React from 'react';
import { Checkbox, type CheckedState } from '@bilursag/solidui-react';
import {
  CHECKBOX_DESCRIPTION, CHECKBOX_LABEL, CHECKBOX_SIZES, CHECKBOX_STARTS, checkboxCode, defaultCheckboxOptions, showsDescription,
  type CheckboxOptions,
} from '@/lib/checkbox-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect } from '../component-preview';
import { useOptions } from './use-options';

const stateOf = (start: CheckboxOptions['start']): CheckedState => (start === 'indeterminate' ? 'indeterminate' : start === 'checked');

/**
 * The Checkbox playground. "Start" sets the state the code starts from; ticking
 * the box in the preview is the visitor's and survives the other options.
 */
export function CheckboxPlayground() {
  const { opts, set, pristine, reset } = useOptions(defaultCheckboxOptions);
  const [checked, setChecked] = React.useState<CheckedState>(stateOf(defaultCheckboxOptions.start));
  const id = React.useId();
  const description = showsDescription(opts);

  const box = (
    <Checkbox
      id={id}
      aria-describedby={description ? `${id}-hint` : undefined}
      aria-label={opts.label ? undefined : CHECKBOX_LABEL}
      checked={checked}
      onCheckedChange={setChecked}
      size={opts.size}
      disabled={opts.disabled}
      invalid={opts.invalid}
    />
  );

  return (
    <Playground
      name="Checkbox"
      code={{ react: checkboxCode(opts, 'react'), native: checkboxCode(opts, 'native') }}
      pristine={pristine && checked === stateOf(defaultCheckboxOptions.start)}
      onReset={() => { reset(); setChecked(stateOf(defaultCheckboxOptions.start)); }}
      // The same markup as the code: the box alone, wrapped in its <label>, or beside a label and a linked description.
      preview={
        !opts.label ? box : !description ? (
          <label className="flex items-center gap-3 text-body font-medium text-ink">
            {box}
            {CHECKBOX_LABEL}
          </label>
        ) : (
          <div className="flex items-start gap-3">
            {box}
            <div className="flex flex-col gap-0.5">
              <label htmlFor={id} className="text-body font-medium text-ink">{CHECKBOX_LABEL}</label>
              <p id={`${id}-hint`} className="text-caption font-medium text-ink-2">{CHECKBOX_DESCRIPTION}</p>
            </div>
          </div>
        )
      }
      options={
        <>
          <PlaygroundSelect
            label="Start"
            value={opts.start}
            options={CHECKBOX_STARTS}
            onChange={(v) => { set('start', v); setChecked(stateOf(v)); }}
          />
          <PlaygroundSelect label="Size" value={opts.size} options={CHECKBOX_SIZES} onChange={(v) => set('size', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Label" checked={opts.label} onChange={(v) => set('label', v)} />
            <PlaygroundCheck label="Description" checked={opts.description} disabled={!opts.label} onChange={(v) => set('description', v)} />
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
            <PlaygroundCheck label="Invalid" checked={opts.invalid} onChange={(v) => set('invalid', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
