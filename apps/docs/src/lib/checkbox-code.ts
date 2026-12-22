import { USE_CLIENT, element, imports, indent, type CodePlatform } from './jsx.ts';

/**
 * The Checkbox playground's options and code (packages/react/src/checkbox.tsx,
 * packages/native/src/checkbox.tsx). React's Checkbox is an <input>: the text
 * is a <label> you write, and a description is linked with aria-describedby.
 * React Native's takes `label` and `description` and makes the whole row
 * pressable. 'indeterminate' only exists as a controlled value, so that start
 * writes a component with state. Tested in test/playground-code.test.mjs.
 */

export const CHECKBOX_SIZES = ['sm', 'md'] as const;
export const CHECKBOX_STARTS = ['unchecked', 'checked', 'indeterminate'] as const;

export type CheckboxOptions = {
  size: (typeof CHECKBOX_SIZES)[number];
  start: (typeof CHECKBOX_STARTS)[number];
  label: boolean;
  description: boolean;
  disabled: boolean;
  invalid: boolean;
};

export const defaultCheckboxOptions: CheckboxOptions = {
  size: 'md',
  start: 'checked',
  label: true,
  description: false,
  disabled: false,
  invalid: false,
};

export const CHECKBOX_LABEL = 'Email notifications';
export const CHECKBOX_DESCRIPTION = 'Orders, deliveries and offers.';
const ID = 'notifications';

/** A description needs the visible label to sit under. */
export const showsDescription = (o: CheckboxOptions) => o.label && o.description;

export function checkboxCode(o: CheckboxOptions, platform: CodePlatform): string {
  const controlled = o.start === 'indeterminate';
  const pkg = platform === 'react' ? '@bilursag/solidui-react' : '@bilursag/solidui-native';
  const attrs: string[] = [];
  const description = showsDescription(o);

  if (platform === 'react' && description) attrs.push(`id="${ID}"`, `aria-describedby="${ID}-hint"`);
  if (platform === 'native' && o.label) attrs.push(`label="${CHECKBOX_LABEL}"`);
  if (platform === 'native' && description) attrs.push(`description="${CHECKBOX_DESCRIPTION}"`);
  if (controlled) attrs.push('checked={checked}', 'onCheckedChange={setChecked}');
  else if (o.start === 'checked') attrs.push('defaultChecked');
  if (o.size !== 'md') attrs.push(`size="${o.size}"`);
  if (o.disabled) attrs.push('disabled');
  if (o.invalid) attrs.push('invalid');
  if (!o.label) attrs.push(platform === 'react' ? `aria-label="${CHECKBOX_LABEL}"` : `accessibilityLabel="${CHECKBOX_LABEL}"`);

  const box = element('Checkbox', attrs);
  let jsx = box;
  if (platform === 'react' && o.label && !description) {
    jsx = `<label className="flex items-center gap-3">\n${indent(box)}\n  ${CHECKBOX_LABEL}\n</label>`;
  } else if (platform === 'react' && description) {
    jsx = [
      '<div className="flex items-start gap-3">',
      indent(box),
      '  <div className="flex flex-col gap-0.5">',
      `    <label htmlFor="${ID}" className="font-medium">${CHECKBOX_LABEL}</label>`,
      `    <p id="${ID}-hint" className="text-caption text-ink-2">${CHECKBOX_DESCRIPTION}</p>`,
      '  </div>',
      '</div>',
    ].join('\n');
  }

  if (!controlled) return `${imports([[pkg, ['Checkbox']]])}\n\n${jsx}`;
  const head = [
    platform === 'react' ? USE_CLIENT : '',
    imports([
      ['react', ['useState']],
      [pkg, ['Checkbox', 'type CheckedState']],
    ]),
  ].join('');
  return `${head}\n\nexport function Notifications() {\n  const [checked, setChecked] = useState<CheckedState>('indeterminate');\n  return (\n${indent(jsx, 2)}\n  );\n}`;
}
