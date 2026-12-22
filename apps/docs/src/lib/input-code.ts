import { element, imports, jsxAttr, type CodePlatform } from './jsx.ts';

/**
 * The Input playground: its options and the code it shows for them. Only props
 * the two Inputs really take (packages/react/src/input.tsx,
 * packages/native/src/input.tsx); defaults are left out. What the visitor types
 * into the preview is never part of the code, and is cleared when Type enters
 * or leaves password (updateInputPlayground). Tested in test/playground-code.test.mjs.
 *
 * React takes HTML input attributes (type, autoComplete, readOnly, disabled);
 * React Native has no `type`: each kind maps to TextInput's own keyboard and
 * autofill props, written out, and `disabled` is `editable={false}`.
 */

export const INPUT_SIZES = ['sm', 'md', 'lg'] as const;
export const INPUT_KINDS = ['text', 'email', 'password', 'search', 'tel', 'url'] as const;
export const INPUT_ICONS = ['none', 'search', 'mail'] as const;

export type InputKind = (typeof INPUT_KINDS)[number];

export type InputOptions = {
  size: (typeof INPUT_SIZES)[number];
  kind: InputKind;
  placeholder: string;
  icon: (typeof INPUT_ICONS)[number];
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
};

/** Each kind's accessible name and a placeholder that fits it. */
export const INPUT_KIND_TEXT: Record<InputKind, { label: string; placeholder: string }> = {
  text: { label: 'Full name', placeholder: 'Ada Lovelace' },
  email: { label: 'Email', placeholder: 'ada@example.com' },
  password: { label: 'Password', placeholder: 'At least 8 characters' },
  search: { label: 'Search', placeholder: 'Search orders' },
  tel: { label: 'Phone', placeholder: '+1 555 0100' },
  url: { label: 'Website', placeholder: 'https://example.com' },
};

export const defaultInputOptions: InputOptions = {
  size: 'md',
  kind: 'text',
  placeholder: INPUT_KIND_TEXT.text.placeholder,
  icon: 'none',
  disabled: false,
  readOnly: false,
  invalid: false,
};

/**
 * The playground's state: its options and what the visitor typed in the preview
 * (kept only in memory, never in the code, the URL or storage).
 */
export type InputPlaygroundState = { opts: InputOptions; value: string };

export const initialInputPlayground: InputPlaygroundState = { opts: defaultInputOptions, value: '' };

/**
 * Whether changing Type clears what was typed: leaving password would show a
 * hidden value as plain text, and entering it would hide text typed in the
 * clear, so either way the value goes (M1.7.2 review). Other changes keep it.
 */
export const kindChangeClearsValue = (from: InputKind, to: InputKind) =>
  from !== to && (from === 'password' || to === 'password');

/**
 * An option change. The typed text stays, except across password (above); a
 * placeholder left at its kind's default follows the kind, a custom one stays.
 */
export function updateInputPlayground({ opts, value }: InputPlaygroundState, patch: Partial<InputOptions>): InputPlaygroundState {
  const next = { ...opts, ...patch };
  if (patch.placeholder === undefined && next.kind !== opts.kind && opts.placeholder === INPUT_KIND_TEXT[opts.kind].placeholder) {
    next.placeholder = INPUT_KIND_TEXT[next.kind].placeholder;
  }
  return { opts: next, value: kindChangeClearsValue(opts.kind, next.kind) ? '' : value };
}

/** HTML attributes per kind on React. */
const reactKind: Record<InputKind, string[]> = {
  text: [],
  email: ['type="email"', 'autoComplete="email"'],
  password: ['type="password"', 'autoComplete="current-password"'],
  search: ['type="search"'],
  tel: ['type="tel"', 'autoComplete="tel"'],
  url: ['type="url"', 'autoComplete="url"'],
};

/** TextInput props per kind on React Native: the keyboard, autofill and capitalization. */
export const nativeKind: Record<InputKind, string[]> = {
  text: [],
  email: ['keyboardType="email-address"', 'autoComplete="email"', 'autoCapitalize="none"'],
  password: ['secureTextEntry', 'autoComplete="current-password"'],
  search: ['inputMode="search"', 'enterKeyHint="search"'],
  tel: ['keyboardType="phone-pad"', 'autoComplete="tel"'],
  url: ['keyboardType="url"', 'autoComplete="url"', 'autoCapitalize="none"'],
};

const icons = {
  react: { search: 'Search', mail: 'Mail' },
  native: { search: 'MagnifyingGlass', mail: 'EnvelopeSimple' },
} as const;

export function inputCode(o: InputOptions, platform: CodePlatform): string {
  const label = INPUT_KIND_TEXT[o.kind].label;
  const icon = o.icon === 'none' ? undefined : icons[platform][o.icon];
  const attrs: string[] = [];
  if (platform === 'react') {
    attrs.push(...reactKind[o.kind]);
    if (o.size !== 'md') attrs.push(`size="${o.size}"`);
    if (icon) attrs.push(`leading={<${icon} />}`);
    if (o.placeholder) attrs.push(jsxAttr('placeholder', o.placeholder));
    if (o.readOnly) attrs.push('readOnly');
    if (o.disabled) attrs.push('disabled');
    if (o.invalid) attrs.push('invalid');
    attrs.push(jsxAttr('aria-label', label));
    const head = imports([
      ['lucide-react', [icon]],
      ['@bilursag/solidui-react', ['Input']],
    ]);
    return `${head}\n\n${element('Input', attrs)}`;
  }
  attrs.push(...nativeKind[o.kind]);
  if (o.size !== 'md') attrs.push(`size="${o.size}"`);
  if (icon) attrs.push(`leftIcon={${icon}}`);
  if (o.placeholder) attrs.push(jsxAttr('placeholder', o.placeholder));
  if (o.readOnly) attrs.push('readOnly');
  if (o.disabled) attrs.push('editable={false}');
  if (o.invalid) attrs.push('invalid');
  attrs.push(jsxAttr('accessibilityLabel', label));
  const head = imports([
    ['phosphor-react-native', [icon]],
    ['@bilursag/solidui-native', ['Input']],
  ]);
  return `${head}\n\n${element('Input', attrs)}`;
}
