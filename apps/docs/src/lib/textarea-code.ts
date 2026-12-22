import { element, imports, jsxAttr, type CodePlatform } from './jsx.ts';

/**
 * The Textarea playground's options and code (packages/react/src/textarea.tsx,
 * packages/native/src/textarea.tsx). React: a <textarea>, `rows` tall, resized by
 * hand unless `autoResize` (then up to `maxRows`). React Native: a multiline
 * TextInput that always grows from `rows` to `maxRows`, so it has no
 * `autoResize` prop. On both, maxRows is never below rows: the code is written
 * from the normalized options, whatever it is given. Tested in
 * test/playground-code.test.mjs.
 */

export const TEXTAREA_ROWS = ['2', '3', '4', '6'] as const;
export const TEXTAREA_MAX_ROWS = ['none', '4', '6', '8'] as const;
export const TEXTAREA_MAX_LENGTH = ['none', '140', '280'] as const;

export type TextareaOptions = {
  rows: (typeof TEXTAREA_ROWS)[number];
  autoResize: boolean;
  maxRows: (typeof TEXTAREA_MAX_ROWS)[number];
  maxLength: (typeof TEXTAREA_MAX_LENGTH)[number];
  placeholder: string;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
};

export const TEXTAREA_LABEL = 'Comment';

export const defaultTextareaOptions: TextareaOptions = {
  rows: '3',
  autoResize: false,
  maxRows: 'none',
  maxLength: 'none',
  placeholder: 'Write a comment…',
  disabled: false,
  readOnly: false,
  invalid: false,
};

/**
 * A growth limit can't be below the starting height: `rows={6} maxRows={4}`
 * would ask for a min-height above the max-height. So maxRows is either none
 * or at least rows (M1.7.2 review).
 */
export const maxRowsFits = (rows: string, maxRows: string) => maxRows === 'none' || Number(maxRows) >= Number(rows);

/** The Max rows values offered for these rows: none, then each limit that fits. */
export const maxRowsChoices = (rows: string) => TEXTAREA_MAX_ROWS.filter((m) => maxRowsFits(rows, m));

/**
 * The options made consistent: a maxRows below rows moves up to the first limit
 * that fits (none if no limit does). Consistent options come back unchanged.
 */
export function normalizeTextareaOptions(o: TextareaOptions): TextareaOptions {
  if (maxRowsFits(o.rows, o.maxRows)) return o;
  return { ...o, maxRows: maxRowsChoices(o.rows).find((m) => m !== 'none') ?? 'none' };
}

/** A change of Rows, carrying Max rows up with it when it no longer fits. */
export const withTextareaRows = (o: TextareaOptions, rows: TextareaOptions['rows']) => normalizeTextareaOptions({ ...o, rows });

/** On React, maxRows only means something with autoResize; on React Native it always applies. */
export const maxRowsControlEnabled = (o: TextareaOptions, platform: CodePlatform) => platform === 'native' || o.autoResize;

/** Whether the effective (normalized) options pass a maxRows on this platform. */
export const usesMaxRows = (o: TextareaOptions, platform: CodePlatform) =>
  normalizeTextareaOptions(o).maxRows !== 'none' && maxRowsControlEnabled(o, platform);

/** The maxRows the component gets on this platform, if any: the same value the code shows. */
export const textareaMaxRows = (o: TextareaOptions, platform: CodePlatform): number | undefined =>
  usesMaxRows(o, platform) ? Number(normalizeTextareaOptions(o).maxRows) : undefined;

export function textareaCode(options: TextareaOptions, platform: CodePlatform): string {
  const o = normalizeTextareaOptions(options);
  const attrs: string[] = [];
  if (o.rows !== '3') attrs.push(`rows={${o.rows}}`);
  if (platform === 'react' && o.autoResize) attrs.push('autoResize');
  if (usesMaxRows(o, platform)) attrs.push(`maxRows={${o.maxRows}}`);
  if (o.maxLength !== 'none') attrs.push(`maxLength={${o.maxLength}}`);
  if (o.placeholder) attrs.push(jsxAttr('placeholder', o.placeholder));
  if (o.readOnly) attrs.push('readOnly');
  if (o.disabled) attrs.push(platform === 'react' ? 'disabled' : 'editable={false}');
  if (o.invalid) attrs.push('invalid');
  attrs.push(jsxAttr(platform === 'react' ? 'aria-label' : 'accessibilityLabel', TEXTAREA_LABEL));
  const head = imports([[platform === 'react' ? '@bilursag/solidui-react' : '@bilursag/solidui-native', ['Textarea']]]);
  return `${head}\n\n${element('Textarea', attrs)}`;
}
