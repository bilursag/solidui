import { element, imports, jsxAttr, type CodePlatform } from './jsx.ts';

/**
 * The Field playground's options and code (packages/react/src/input.tsx and
 * packages/native/src/input.tsx, where Field lives). The same props on both
 * platforms; on React Native label, hint and error are strings. The label is
 * typed by the visitor, so it goes through jsxAttr. Tested in
 * test/playground-code.test.mjs.
 */

export const FIELD_CONTROLS = ['input', 'textarea'] as const;
export type FieldControl = (typeof FIELD_CONTROLS)[number];

export type FieldOptions = {
  control: FieldControl;
  label: string;
  hint: boolean;
  error: boolean;
  optional: boolean;
};

/** Each control's default label and its messages. */
export const FIELD_TEXT: Record<FieldControl, { label: string; hint: string; error: string }> = {
  input: { label: 'Display name', hint: 'Shown on your profile and next to your comments.', error: 'Choose a display name.' },
  textarea: { label: 'Bio', hint: 'A sentence or two about you.', error: 'Keep it under 160 characters.' },
};

export const defaultFieldOptions: FieldOptions = {
  control: 'input',
  label: FIELD_TEXT.input.label,
  hint: true,
  error: false,
  optional: false,
};

/** A Field always has a label: an empty one falls back to the control's default. */
export const fieldLabel = (o: FieldOptions) => o.label.trim() || FIELD_TEXT[o.control].label;

export function fieldCode(o: FieldOptions, platform: CodePlatform): string {
  const text = FIELD_TEXT[o.control];
  const attrs = [jsxAttr('label', fieldLabel(o))];
  if (o.hint) attrs.push(jsxAttr('hint', text.hint));
  if (o.error) attrs.push(jsxAttr('error', text.error));
  if (o.optional) attrs.push('optional');
  const control = o.control === 'input' ? 'Input' : 'Textarea';
  const pkg = platform === 'react' ? '@bilursag/solidui-react' : '@bilursag/solidui-native';
  return `${imports([[pkg, ['Field', control]]])}\n\n${element('Field', attrs, element(control, []))}`;
}
