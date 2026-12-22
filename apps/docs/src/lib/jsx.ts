/**
 * Small helpers to write the JSX the playgrounds show and copy. Values the
 * visitor can configure (a placeholder, a label) go through jsxAttr and jsxText,
 * so whatever is typed comes out as valid, inert code: a plain "…" or text when
 * that is exact, otherwise a JS string literal in braces. Never evaluated.
 * Tested in test/playground-code.test.mjs.
 */

export type CodePlatform = 'react' | 'native';

/** The directive a React snippet with state starts with, for the Next.js App Router. */
export const USE_CLIENT = "'use client';\n\n";

/** A single-quoted JS string literal for any text (quotes, backslashes, line breaks, control characters escaped). */
export function jsLiteral(value: string): string {
  const body = JSON.stringify(value).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'");
  return `'${body.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')}'`;
}

// JSX attribute strings take no escapes and decode HTML entities; text children
// also treat { } < > as syntax and collapse whitespace at the edges.
const SAFE_ATTR = /^[^"\\&{}<>\u0000-\u001f\u007f\u2028\u2029]*$/;
const SAFE_TEXT = /^[^\\&{}<>\u0000-\u001f\u007f\u2028\u2029]*$/;

/** name="value", or name={'value'} when the value holds characters a JSX string can't carry as written. */
export function jsxAttr(name: string, value: string): string {
  return SAFE_ATTR.test(value) ? `${name}="${value}"` : `${name}={${jsLiteral(value)}}`;
}

/** Text as a JSX child: as written when that reads back the same, otherwise {'…'}. */
export function jsxText(value: string): string {
  return SAFE_TEXT.test(value) && value.trim() === value && value !== '' ? value : `{${jsLiteral(value)}}`;
}

/** Lines indented by `depth` steps of two spaces. */
export const indent = (text: string, depth = 1) =>
  text
    .split('\n')
    .map((l) => (l ? '  '.repeat(depth) + l : l))
    .join('\n');

/** The longest opening tag kept on one line; longer ones put each attribute on its own line. */
const MAX_LINE = 72;

/**
 * An element: `<Name a b />` or `<Name a b>children</Name>`. The attributes go
 * on one line while it stays short, else one per line. Children are lines of
 * JSX, indented under the tag (a single short text child stays inline when `inline`).
 */
export function element(name: string, attrs: string[], children?: string, { inline = false } = {}): string {
  const oneLine = `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  const long = oneLine.length > MAX_LINE;
  const open = long ? `<${name}\n${attrs.map((a) => `  ${a}`).join('\n')}\n` : oneLine;
  if (children === undefined) return long ? `${open}/>` : `${open} />`;
  if (inline && !long && !children.includes('\n')) return `${open}>${children}</${name}>`;
  return `${open}>\n${indent(children)}\n</${name}>`;
}

/** Import lines, one per module, in the order given; names sorted within a module and deduplicated. */
export function imports(list: [module: string, names: (string | false | undefined)[]][]): string {
  const out: string[] = [];
  for (const [module, names] of list) {
    const clean = [...new Set(names.filter((n): n is string => !!n))];
    if (!clean.length) continue;
    const types = clean.filter((n) => n.startsWith('type '));
    const values = clean.filter((n) => !n.startsWith('type ')).sort((a, b) => a.localeCompare(b));
    out.push(`import { ${[...values, ...types].join(', ')} } from '${module}';`);
  }
  return out.join('\n');
}
