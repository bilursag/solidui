'use client';

import * as React from 'react';
import { Mail, Search } from 'lucide-react';
import { Input } from '@bilursag/solidui-react';
import {
  INPUT_ICONS, INPUT_KINDS, INPUT_KIND_TEXT, INPUT_SIZES, defaultInputOptions, initialInputPlayground, inputCode,
  updateInputPlayground, type InputOptions,
} from '@/lib/input-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect, PlaygroundText } from '../component-preview';
import { useOptions } from './use-options';

/**
 * The Input playground. The options are props; the text typed into the preview
 * is the visitor's and stays out of the code, and changing an option keeps it,
 * except that it is cleared when Type enters or leaves password. A placeholder
 * left at its kind's default follows the kind (lib/input-code.ts).
 */
export function InputPlayground() {
  const { opts, setOpts, pristine, reset } = useOptions(defaultInputOptions);
  const [value, setValue] = React.useState(initialInputPlayground.value);
  // Options and value change in the same event, so a password is never drawn as text.
  const set = <K extends keyof InputOptions>(key: K, v: InputOptions[K]) => {
    const next = updateInputPlayground({ opts, value }, { [key]: v });
    setOpts(next.opts);
    setValue(next.value);
  };
  const icon = opts.icon === 'search' ? <Search /> : opts.icon === 'mail' ? <Mail /> : undefined;

  return (
    <Playground
      name="Input"
      code={{ react: inputCode(opts, 'react'), native: inputCode(opts, 'native') }}
      pristine={pristine && value === ''}
      onReset={() => { reset(); setValue(initialInputPlayground.value); }}
      preview={
        <div className="w-full max-w-sm">
          <Input
            type={opts.kind}
            size={opts.size}
            leading={icon}
            placeholder={opts.placeholder || undefined}
            readOnly={opts.readOnly}
            disabled={opts.disabled}
            invalid={opts.invalid}
            aria-label={INPUT_KIND_TEXT[opts.kind].label}
            // A demo: nothing typed here is offered back by the browser later.
            autoComplete="off"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      }
      options={
        <>
          <PlaygroundSelect label="Type" value={opts.kind} options={INPUT_KINDS} onChange={(v) => set('kind', v)} />
          <PlaygroundSelect label="Size" value={opts.size} options={INPUT_SIZES} onChange={(v) => set('size', v)} />
          <PlaygroundSelect label="Icon" value={opts.icon} options={INPUT_ICONS} onChange={(v) => set('icon', v)} />
          <PlaygroundText label="Placeholder" value={opts.placeholder} onChange={(v) => set('placeholder', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
            <PlaygroundCheck label="Read only" checked={opts.readOnly} onChange={(v) => set('readOnly', v)} />
            <PlaygroundCheck label="Invalid" checked={opts.invalid} onChange={(v) => set('invalid', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
