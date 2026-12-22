'use client';

import { Plus } from 'lucide-react';
import { Button } from '@bilursag/solidui-react';
import {
  BUTTON_SHAPES, BUTTON_SIZES, BUTTON_VARIANTS, PLAYGROUND_ICON_LABEL, PLAYGROUND_LABEL, buttonCode, defaultButtonOptions, isIconSize,
} from '@/lib/button-code';
import { Playground, PlaygroundCheck, PlaygroundChecks, PlaygroundSelect } from '../component-preview';
import { useOptions } from './use-options';

/**
 * The Button playground: the real Button with the options picked below, and
 * the code for them on the platform selected (copied as shown). React Native
 * has no browser preview: its panel says so and the code follows the options.
 */
export function ButtonPlayground() {
  const { opts, set, pristine, reset } = useOptions(defaultButtonOptions);
  const icon = isIconSize(opts.size);
  return (
    <Playground
      name="Button"
      code={{ react: buttonCode(opts, 'react'), native: buttonCode(opts, 'native') }}
      pristine={pristine}
      onReset={reset}
      preview={
        <Button
          variant={opts.variant}
          size={opts.size}
          shape={opts.shape}
          loading={opts.loading}
          disabled={opts.disabled}
          aria-label={icon ? PLAYGROUND_ICON_LABEL : undefined}
        >
          {icon ? <Plus /> : PLAYGROUND_LABEL}
        </Button>
      }
      options={
        <>
          <PlaygroundSelect label="Variant" value={opts.variant} options={BUTTON_VARIANTS} onChange={(v) => set('variant', v)} />
          <PlaygroundSelect label="Size" value={opts.size} options={BUTTON_SIZES} onChange={(v) => set('size', v)} />
          <PlaygroundSelect label="Shape" value={opts.shape} options={BUTTON_SHAPES} onChange={(v) => set('shape', v)} />
          <PlaygroundChecks>
            <PlaygroundCheck label="Loading" checked={opts.loading} onChange={(v) => set('loading', v)} />
            <PlaygroundCheck label="Disabled" checked={opts.disabled} onChange={(v) => set('disabled', v)} />
          </PlaygroundChecks>
        </>
      }
    />
  );
}
