'use client';

import * as React from 'react';
import { Field, Switch } from '@bilursag/solidui-react';
import { SWITCH_HINT, SWITCH_LABEL, SWITCH_SIZES, defaultSwitchOptions, showsHint, switchCode } from '@/lib/switch-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect } from '../component-preview';
import { useOptions } from './use-options';

/**
 * The Switch playground. "Start on" sets the state the code starts from;
 * flipping the switch in the preview is the visitor's and survives the other options.
 */
export function SwitchPlayground() {
  const { opts, set, pristine, reset } = useOptions(defaultSwitchOptions);
  const [checked, setChecked] = React.useState(defaultSwitchOptions.on);

  const control = (
    <Switch
      checked={checked}
      onCheckedChange={setChecked}
      size={opts.size}
      disabled={opts.disabled}
      invalid={opts.invalid}
      aria-label={opts.label ? undefined : SWITCH_LABEL}
    />
  );

  return (
    <Playground
      name="Switch"
      code={{ react: switchCode(opts, 'react'), native: switchCode(opts, 'native') }}
      pristine={pristine && checked === defaultSwitchOptions.on}
      onReset={() => { reset(); setChecked(defaultSwitchOptions.on); }}
      preview={
        opts.label ? (
          <Field label={SWITCH_LABEL} hint={showsHint(opts) ? SWITCH_HINT : undefined} className="w-full max-w-xs">
            {control}
          </Field>
        ) : control
      }
      options={
        <>
          <PlaygroundSelect label="Size" value={opts.size} options={SWITCH_SIZES} onChange={(v) => set('size', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Start on" checked={opts.on} onChange={(v) => { set('on', v); setChecked(v); }} />
            <PlaygroundCheck label="Label" checked={opts.label} onChange={(v) => set('label', v)} />
            <PlaygroundCheck label="Hint" checked={opts.hint} disabled={!opts.label} onChange={(v) => set('hint', v)} />
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
            <PlaygroundCheck label="Invalid" checked={opts.invalid} onChange={(v) => set('invalid', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
