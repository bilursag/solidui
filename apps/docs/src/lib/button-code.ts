/**
 * The code the Button playground shows (and copies) for its options, for each
 * platform. Only props both Button components really take; defaults are left
 * out, as you would write them. Tested in test/button-code.test.mjs.
 *
 * React (@bilursag/solidui-react): icons are children, an icon-only button is
 * named with aria-label. React Native (@bilursag/solidui-native): icons are
 * components passed to `icon` / `leftIcon` / `rightIcon`, the name is
 * accessibilityLabel.
 */

export const BUTTON_VARIANTS = ['primary', 'secondary', 'surface', 'tinted', 'ghost', 'destructive', 'link'] as const;
export const BUTTON_SIZES = ['xs', 'sm', 'md', 'lg', 'icon', 'icon-sm'] as const;
export const BUTTON_SHAPES = ['pill', 'rounded'] as const;

export type ButtonOptions = {
  variant: (typeof BUTTON_VARIANTS)[number];
  size: (typeof BUTTON_SIZES)[number];
  shape: (typeof BUTTON_SHAPES)[number];
  loading: boolean;
  disabled: boolean;
};

export const defaultButtonOptions: ButtonOptions = {
  variant: 'primary',
  size: 'md',
  shape: 'pill',
  loading: false,
  disabled: false,
};

/** The label of the text sizes, and the name of the icon-only ones. */
export const PLAYGROUND_LABEL = 'Continue';
export const PLAYGROUND_ICON_LABEL = 'Add';

export const isIconSize = (size: ButtonOptions['size']) => size === 'icon' || size === 'icon-sm';

/** The props that differ from the defaults, in the order the API lists them. */
function props(o: ButtonOptions): string[] {
  const out: string[] = [];
  if (o.variant !== 'primary') out.push(`variant="${o.variant}"`);
  if (o.size !== 'md') out.push(`size="${o.size}"`);
  if (o.shape !== 'pill') out.push(`shape="${o.shape}"`);
  if (o.loading) out.push('loading');
  if (o.disabled) out.push('disabled');
  return out;
}

export function buttonCode(o: ButtonOptions, platform: 'react' | 'native'): string {
  const icon = isIconSize(o.size);
  const attrs = props(o);
  if (platform === 'react') {
    const all = icon ? [...attrs, `aria-label="${PLAYGROUND_ICON_LABEL}"`] : attrs;
    const open = `<Button${all.length ? ' ' + all.join(' ') : ''}>`;
    const imports = icon
      ? "import { Plus } from 'lucide-react';\nimport { Button } from '@bilursag/solidui-react';"
      : "import { Button } from '@bilursag/solidui-react';";
    return `${imports}\n\n${open}\n  ${icon ? '<Plus />' : PLAYGROUND_LABEL}\n</Button>`;
  }
  const imports = icon
    ? "import { Plus } from 'phosphor-react-native';\nimport { Button } from '@bilursag/solidui-native';"
    : "import { Button } from '@bilursag/solidui-native';";
  if (icon) {
    const all = [...attrs, 'icon={Plus}', `accessibilityLabel="${PLAYGROUND_ICON_LABEL}"`];
    return `${imports}\n\n<Button ${all.join(' ')} />`;
  }
  const open = `<Button${attrs.length ? ' ' + attrs.join(' ') : ''}>`;
  return `${imports}\n\n${open}${PLAYGROUND_LABEL}</Button>`;
}
