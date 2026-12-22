'use client';

import * as React from 'react';
import { RadioGroup, RadioGroupItem } from '@bilursag/solidui-react';
import {
  RADIO_DISABLED_OPTION, RADIO_GROUP_LABEL, RADIO_OPTIONS, RADIO_ORIENTATIONS, RADIO_SIZES, RADIO_START, defaultRadioGroupOptions, radioGroupCode,
} from '@/lib/radio-group-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect } from '../component-preview';
import { useOptions } from './use-options';

/** The RadioGroup playground. The option the visitor picks survives the other options; Reset puts back the first. */
export function RadioGroupPlayground() {
  const { opts, set, pristine, reset } = useOptions(defaultRadioGroupOptions);
  const [value, setValue] = React.useState<string>(RADIO_START);
  const id = React.useId();

  return (
    <Playground
      name="RadioGroup"
      code={{ react: radioGroupCode(opts, 'react'), native: radioGroupCode(opts, 'native') }}
      pristine={pristine && value === RADIO_START}
      onReset={() => { reset(); setValue(RADIO_START); }}
      preview={
        <RadioGroup
          value={value}
          onValueChange={setValue}
          orientation={opts.orientation}
          size={opts.size}
          disabled={opts.disabled}
          invalid={opts.invalid}
          aria-label={RADIO_GROUP_LABEL}
        >
          {/* The same markup as the code: each item wrapped in its <label>, or beside a label and a linked description. */}
          {RADIO_OPTIONS.map((o) => {
            const off = opts.disableOption && o.value === RADIO_DISABLED_OPTION;
            const itemId = `${id}-${o.value}`;
            return opts.descriptions ? (
              <div key={o.value} className="flex items-start gap-3">
                <RadioGroupItem id={itemId} value={o.value} aria-describedby={`${itemId}-hint`} disabled={off} />
                <div className="flex flex-col gap-0.5">
                  <label htmlFor={itemId} className="text-body font-medium text-ink">{o.label}</label>
                  <p id={`${itemId}-hint`} className="text-caption font-medium text-ink-2">{o.description}</p>
                </div>
              </div>
            ) : (
              <label key={o.value} className="flex items-center gap-3 text-body font-medium text-ink">
                <RadioGroupItem value={o.value} disabled={off} />
                {o.label}
              </label>
            );
          })}
        </RadioGroup>
      }
      options={
        <>
          <PlaygroundSelect label="Orientation" value={opts.orientation} options={RADIO_ORIENTATIONS} onChange={(v) => set('orientation', v)} />
          <PlaygroundSelect label="Size" value={opts.size} options={RADIO_SIZES} onChange={(v) => set('size', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Descriptions" checked={opts.descriptions} onChange={(v) => set('descriptions', v)} />
            <PlaygroundCheck label="Disable Pickup" checked={opts.disableOption} onChange={(v) => set('disableOption', v)} />
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
            <PlaygroundCheck label="Invalid" checked={opts.invalid} onChange={(v) => set('invalid', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
