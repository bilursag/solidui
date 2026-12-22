import { element, imports, indent, type CodePlatform } from './jsx.ts';

/**
 * The RadioGroup playground's options and code (packages/react/src/radio-group.tsx,
 * packages/native/src/radio-group.tsx). React: real radio inputs, each labelled
 * by a <label> you write; a description is linked with aria-describedby.
 * React Native: each item takes `label` and `description`. Tested in
 * test/playground-code.test.mjs.
 */

export const RADIO_ORIENTATIONS = ['vertical', 'horizontal'] as const;
export const RADIO_SIZES = ['sm', 'md'] as const;

export type RadioGroupOptions = {
  orientation: (typeof RADIO_ORIENTATIONS)[number];
  size: (typeof RADIO_SIZES)[number];
  descriptions: boolean;
  disableOption: boolean;
  disabled: boolean;
  invalid: boolean;
};

export const defaultRadioGroupOptions: RadioGroupOptions = {
  orientation: 'vertical',
  size: 'md',
  descriptions: true,
  disableOption: false,
  disabled: false,
  invalid: false,
};

export const RADIO_GROUP_LABEL = 'Delivery';
export const RADIO_START = 'standard';

export const RADIO_OPTIONS = [
  { value: 'standard', label: 'Standard', description: '3 to 5 business days, free.' },
  { value: 'express', label: 'Express', description: 'Next business day, $9.' },
  { value: 'pickup', label: 'Pickup', description: 'Ready in two hours, free.' },
] as const;

/** The option "Disable an option" turns off. */
export const RADIO_DISABLED_OPTION = 'pickup';

export function radioGroupCode(o: RadioGroupOptions, platform: CodePlatform): string {
  const group = [`defaultValue="${RADIO_START}"`];
  if (o.orientation !== 'vertical') group.push(`orientation="${o.orientation}"`);
  if (o.size !== 'md') group.push(`size="${o.size}"`);
  if (o.disabled) group.push('disabled');
  if (o.invalid) group.push('invalid');
  group.push(platform === 'react' ? `aria-label="${RADIO_GROUP_LABEL}"` : `accessibilityLabel="${RADIO_GROUP_LABEL}"`);

  const items = RADIO_OPTIONS.map((opt) => {
    const off = o.disableOption && opt.value === RADIO_DISABLED_OPTION;
    if (platform === 'native') {
      const attrs = [`value="${opt.value}"`, `label="${opt.label}"`];
      if (o.descriptions) attrs.push(`description="${opt.description}"`);
      if (off) attrs.push('disabled');
      return element('RadioGroupItem', attrs);
    }
    if (!o.descriptions) {
      const item = element('RadioGroupItem', [`value="${opt.value}"`, ...(off ? ['disabled'] : [])]);
      return `<label className="flex items-center gap-3">\n${indent(item)}\n  ${opt.label}\n</label>`;
    }
    const item = element('RadioGroupItem', [`id="${opt.value}"`, `value="${opt.value}"`, `aria-describedby="${opt.value}-hint"`, ...(off ? ['disabled'] : [])]);
    return [
      '<div className="flex items-start gap-3">',
      indent(item),
      '  <div className="flex flex-col gap-0.5">',
      `    <label htmlFor="${opt.value}" className="font-medium">${opt.label}</label>`,
      `    <p id="${opt.value}-hint" className="text-caption text-ink-2">${opt.description}</p>`,
      '  </div>',
      '</div>',
    ].join('\n');
  });

  const pkg = platform === 'react' ? '@bilursag/solidui-react' : '@bilursag/solidui-native';
  return `${imports([[pkg, ['RadioGroup', 'RadioGroupItem']]])}\n\n${element('RadioGroup', group, items.join('\n'))}`;
}
