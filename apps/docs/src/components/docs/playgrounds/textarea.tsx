'use client';

import * as React from 'react';
import { Textarea } from '@bilursag/solidui-react';
import {
  TEXTAREA_LABEL, TEXTAREA_MAX_LENGTH, TEXTAREA_ROWS, defaultTextareaOptions, maxRowsChoices, maxRowsControlEnabled,
  textareaCode, textareaMaxRows, withTextareaRows,
} from '@/lib/textarea-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect, PlaygroundText } from '../component-preview';
import { usePlatform } from '../platform';
import { useOptions } from './use-options';

/**
 * The Textarea playground. The text typed into the preview is the visitor's and
 * stays out of the code. Max rows only offers limits from Rows up, and follows
 * Rows up when it is raised past it; on React it is off without Auto-resize.
 */
export function TextareaPlayground() {
  const { opts, set, setOpts, pristine, reset } = useOptions(defaultTextareaOptions);
  const [value, setValue] = React.useState('');
  const platform = usePlatform();

  return (
    <Playground
      name="Textarea"
      code={{ react: textareaCode(opts, 'react'), native: textareaCode(opts, 'native') }}
      pristine={pristine && value === ''}
      onReset={() => { reset(); setValue(''); }}
      preview={
        <div className="w-full max-w-md">
          <Textarea
            rows={Number(opts.rows)}
            autoResize={opts.autoResize}
            maxRows={textareaMaxRows(opts, 'react')}
            maxLength={opts.maxLength === 'none' ? undefined : Number(opts.maxLength)}
            placeholder={opts.placeholder || undefined}
            readOnly={opts.readOnly}
            disabled={opts.disabled}
            invalid={opts.invalid}
            aria-label={TEXTAREA_LABEL}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      }
      options={
        <>
          <PlaygroundSelect label="Rows" value={opts.rows} options={TEXTAREA_ROWS} onChange={(v) => setOpts((o) => withTextareaRows(o, v))} />
          <PlaygroundSelect
            label="Max rows"
            value={opts.maxRows}
            options={maxRowsChoices(opts.rows)}
            disabled={!maxRowsControlEnabled(opts, platform)}
            onChange={(v) => set('maxRows', v)}
          />
          <PlaygroundSelect label="Max length" value={opts.maxLength} options={TEXTAREA_MAX_LENGTH} onChange={(v) => set('maxLength', v)} />
          <PlaygroundText label="Placeholder" value={opts.placeholder} onChange={(v) => set('placeholder', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Auto-resize" checked={opts.autoResize} onChange={(v) => set('autoResize', v)} />
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
            <PlaygroundCheck label="Read only" checked={opts.readOnly} onChange={(v) => set('readOnly', v)} />
            <PlaygroundCheck label="Invalid" checked={opts.invalid} onChange={(v) => set('invalid', v)} />
          </PlaygroundChecks>
          <p className="basis-full text-doc-caption text-ink-2">
            <span data-platform-only="react">Max rows applies with Auto-resize and is never below Rows; without it the textarea keeps its rows and a resize handle.</span>
            <span data-platform-only="native">On React Native the textarea always grows with its text, from Rows up to Max rows; Auto-resize is a React prop.</span>
          </p>
        </>
      }
    />
  );
}
