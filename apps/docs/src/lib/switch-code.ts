import { element, imports, type CodePlatform } from './jsx.ts';

/**
 * The Switch playground's options and code (packages/react/src/switch.tsx,
 * packages/native/src/switch.tsx). Neither Switch has a label prop: the
 * playground names it with a Field (label and hint, wired to the switch on both
 * platforms) or, without one, with aria-label / accessibilityLabel.
 * Tested in test/playground-code.test.mjs.
 */

export const SWITCH_SIZES = ['sm', 'md'] as const;

export type SwitchOptions = {
  size: (typeof SWITCH_SIZES)[number];
  on: boolean;
  label: boolean;
  hint: boolean;
  disabled: boolean;
  invalid: boolean;
};

export const defaultSwitchOptions: SwitchOptions = {
  size: 'md',
  on: true,
  label: true,
  hint: true,
  disabled: false,
  invalid: false,
};

export const SWITCH_LABEL = 'Product updates';
export const SWITCH_HINT = 'New features and improvements, once a month.';

/** The hint lives in the Field, so it needs the label. */
export const showsHint = (o: SwitchOptions) => o.label && o.hint;

export function switchCode(o: SwitchOptions, platform: CodePlatform): string {
  const attrs: string[] = [];
  if (o.on) attrs.push('defaultChecked');
  if (o.size !== 'md') attrs.push(`size="${o.size}"`);
  if (o.disabled) attrs.push('disabled');
  if (o.invalid) attrs.push('invalid');
  if (!o.label) attrs.push(platform === 'react' ? `aria-label="${SWITCH_LABEL}"` : `accessibilityLabel="${SWITCH_LABEL}"`);
  const control = element('Switch', attrs);
  const pkg = platform === 'react' ? '@bilursag/solidui-react' : '@bilursag/solidui-native';
  if (!o.label) return `${imports([[pkg, ['Switch']]])}\n\n${control}`;
  const field = [`label="${SWITCH_LABEL}"`, ...(showsHint(o) ? [`hint="${SWITCH_HINT}"`] : [])];
  return `${imports([[pkg, ['Field', 'Switch']]])}\n\n${element('Field', field, control)}`;
}
