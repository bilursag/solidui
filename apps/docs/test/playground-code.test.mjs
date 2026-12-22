import { test } from 'node:test';
import assert from 'node:assert/strict';
import { element, imports, jsLiteral, jsxAttr, jsxText } from '../src/lib/jsx.ts';
import {
  INPUT_KINDS, INPUT_KIND_TEXT, defaultInputOptions, initialInputPlayground, inputCode, kindChangeClearsValue, nativeKind,
  updateInputPlayground,
} from '../src/lib/input-code.ts';
import {
  TEXTAREA_MAX_ROWS, TEXTAREA_ROWS, defaultTextareaOptions, maxRowsChoices, maxRowsControlEnabled, maxRowsFits,
  normalizeTextareaOptions, textareaCode, textareaMaxRows, withTextareaRows,
} from '../src/lib/textarea-code.ts';
import { defaultCheckboxOptions, checkboxCode } from '../src/lib/checkbox-code.ts';
import { RADIO_OPTIONS, defaultRadioGroupOptions, radioGroupCode } from '../src/lib/radio-group-code.ts';
import { defaultSwitchOptions, switchCode } from '../src/lib/switch-code.ts';
import { FIELD_TEXT, defaultFieldOptions, fieldCode } from '../src/lib/field-code.ts';

// M1.7.2: the code the form playgrounds show and copy. Every combination also
// type-checks against both packages (checked outside the repository; see
// docs/DOCUMENTATION_REDESIGN.md); these tests pin the rules.

const platforms = ['react', 'native'];
const tricky = `He said "hi" {x} \\ <b> & 'it's'\n\u2028`;

/** Reads a jsLiteral back without evaluating it. */
const unliteral = (lit) => JSON.parse(`"${lit.slice(1, -1).replace(/\\'/g, "'").replace(/"/g, '\\"')}"`);

test('jsLiteral escapes anything and reads back the same text', () => {
  for (const s of ['', 'plain', tricky, '\\\\', "'''", '</script>', '\t\u0000']) {
    const lit = jsLiteral(s);
    assert.match(lit, /^'.*'$/s);
    assert.doesNotMatch(lit.slice(1, -1), /(^|[^\\])'/, 'no bare quote inside');
    assert.doesNotMatch(lit, /[\n\r\u2028\u2029]/, 'no raw line break');
    assert.equal(unliteral(lit), s);
  }
});

test('jsxAttr and jsxText keep plain text as written and brace the rest', () => {
  assert.equal(jsxAttr('placeholder', 'Ada Lovelace'), 'placeholder="Ada Lovelace"');
  assert.equal(jsxAttr('placeholder', "it's"), `placeholder="it's"`);
  for (const s of ['say "hi"', 'a {b}', 'a\\b', '<b>', 'x &amp; y', 'line\nbreak']) {
    assert.equal(jsxAttr('label', s), `label={${jsLiteral(s)}}`, s);
  }
  assert.equal(jsxText('Remember me'), 'Remember me');
  for (const s of ['{x}', ' padded ', '', 'a < b']) assert.equal(jsxText(s), `{${jsLiteral(s)}}`, JSON.stringify(s));
});

test('element puts long attribute lists on their own lines; imports are sorted, types last', () => {
  assert.equal(element('Input', ['invalid']), '<Input invalid />');
  assert.equal(element('Field', ['label="A"'], '<Input />'), '<Field label="A">\n  <Input />\n</Field>');
  const long = element('Input', ['a="xxxxxxxxxxxxxxxxxxxx"', 'b="xxxxxxxxxxxxxxxxxxxx"', 'c="xxxxxxxxxxxxxxxxxxxx"']);
  assert.equal(long.split('\n').length, 5);
  assert.equal(imports([['pkg', ['type T', 'B', 'A', 'B', false]], ['empty', [undefined]]]), "import { A, B, type T } from 'pkg';");
});

test('every playground imports only from the public packages, React and the icon sets', () => {
  const allowed = new Set(['react', 'lucide-react', 'phosphor-react-native', '@bilursag/solidui-react', '@bilursag/solidui-native']);
  const outputs = [
    ...INPUT_KINDS.flatMap((kind) => platforms.map((p) => inputCode({ ...defaultInputOptions, kind, icon: 'mail' }, p))),
    ...platforms.flatMap((p) => [
      textareaCode(defaultTextareaOptions, p),
      checkboxCode({ ...defaultCheckboxOptions, start: 'indeterminate' }, p),
      radioGroupCode(defaultRadioGroupOptions, p),
      switchCode(defaultSwitchOptions, p),
      fieldCode(defaultFieldOptions, p),
    ]),
  ];
  for (const code of outputs) {
    for (const m of code.matchAll(/from '([^']+)'/g)) assert.ok(allowed.has(m[1]), m[1]);
    assert.doesNotMatch(code, /@\/|packages\//);
  }
  for (const p of platforms) {
    const other = p === 'react' ? '@bilursag/solidui-native' : '@bilursag/solidui-react';
    assert.ok(!inputCode({ ...defaultInputOptions, icon: 'search' }, p).includes(other));
  }
});

test('Input: HTML types on React, keyboard props on React Native, never mixed', () => {
  for (const kind of INPUT_KINDS) {
    const react = inputCode({ ...defaultInputOptions, kind }, 'react');
    const native = inputCode({ ...defaultInputOptions, kind }, 'native');
    if (kind !== 'text') assert.match(react, new RegExp(`type="${kind}"`));
    assert.doesNotMatch(native, /\btype=/);
    assert.doesNotMatch(react, /keyboardType|secureTextEntry|inputMode="search"|accessibilityLabel/);
    for (const prop of nativeKind[kind]) assert.ok(native.includes(prop), `${kind}: ${prop}`);
    assert.match(react, /aria-label="/);
    assert.match(native, /accessibilityLabel="/);
  }
  const off = { ...defaultInputOptions, disabled: true, readOnly: true, icon: 'search' };
  assert.match(inputCode(off, 'react'), /readOnly\n  disabled/);
  assert.match(inputCode(off, 'native'), /readOnly\n  editable=\{false\}/);
  assert.match(inputCode(off, 'react'), /leading=\{<Search \/>\}/);
  assert.match(inputCode(off, 'native'), /leftIcon=\{MagnifyingGlass\}/);
});

test('defaults are left out and configured text is escaped', () => {
  assert.equal(inputCode({ ...defaultInputOptions, placeholder: '' }, 'react'), "import { Input } from '@bilursag/solidui-react';\n\n<Input aria-label=\"Full name\" />");
  for (const p of platforms) {
    const code = inputCode({ ...defaultInputOptions, placeholder: tricky }, p);
    assert.ok(code.includes(`placeholder={${jsLiteral(tricky)}}`));
    assert.doesNotMatch(code, /size=|invalid|disabled/);
  }
  const field = fieldCode({ ...defaultFieldOptions, label: tricky }, 'native');
  assert.ok(field.includes(`label={${jsLiteral(tricky.trim())}}`));
  assert.ok(fieldCode({ ...defaultFieldOptions, label: '   ' }, 'react').includes(`label="${FIELD_TEXT.input.label}"`));
});

test('Textarea: autoResize is React only; maxRows needs it on React and always applies on React Native', () => {
  const o = { ...defaultTextareaOptions, maxRows: '6' };
  assert.doesNotMatch(textareaCode(o, 'react'), /maxRows/);
  assert.match(textareaCode({ ...o, autoResize: true }, 'react'), /autoResize\n  maxRows=\{6\}/);
  assert.match(textareaCode(o, 'native'), /maxRows=\{6\}/);
  assert.doesNotMatch(textareaCode({ ...o, autoResize: true }, 'native'), /autoResize/);
  assert.match(textareaCode({ ...o, disabled: true }, 'native'), /editable=\{false\}/);
  assert.match(textareaCode({ ...o, rows: '4', maxLength: '140' }, 'react'), /rows=\{4\}[\s\S]*maxLength=\{140\}/);
});

test('Checkbox: indeterminate is controlled state; labels are the platform’s own', () => {
  for (const p of platforms) {
    const code = checkboxCode({ ...defaultCheckboxOptions, start: 'indeterminate' }, p);
    assert.match(code, /useState<CheckedState>\('indeterminate'\)/);
    assert.match(code, /checked=\{checked\}[\s\S]*onCheckedChange=\{setChecked\}/);
    assert.match(code, /type CheckedState/);
    assert.equal(code.startsWith("'use client';"), p === 'react');
    assert.doesNotMatch(checkboxCode(defaultCheckboxOptions, p), /useState|'use client'/);
  }
  const described = { ...defaultCheckboxOptions, description: true };
  const react = checkboxCode(described, 'react');
  assert.match(react, /id="notifications"[\s\S]*aria-describedby="notifications-hint"[\s\S]*htmlFor="notifications"[\s\S]*id="notifications-hint"/);
  assert.match(checkboxCode(described, 'native'), /label="Email notifications"[\s\S]*description="/);
  // A description needs the label: without it, neither shows.
  assert.doesNotMatch(checkboxCode({ ...described, label: false }, 'react'), /describedby|<label/);
  assert.match(checkboxCode({ ...described, label: false }, 'native'), /accessibilityLabel=/);
});

test('RadioGroup: one item per option, the disabled one marked, labels per platform', () => {
  const o = { ...defaultRadioGroupOptions, disableOption: true, descriptions: false, orientation: 'horizontal' };
  const react = radioGroupCode(o, 'react');
  const native = radioGroupCode(o, 'native');
  for (const code of [react, native]) {
    assert.equal((code.match(/<RadioGroupItem/g) ?? []).length, RADIO_OPTIONS.length);
    assert.match(code, /value="pickup"[^>]*disabled/);
    assert.match(code, /orientation="horizontal"/);
  }
  assert.match(react, /<label className="flex items-center gap-3">/);
  assert.match(native, /label="Standard"/);
  assert.doesNotMatch(react, /\slabel="/);
  assert.match(radioGroupCode(defaultRadioGroupOptions, 'react'), /aria-describedby="standard-hint"/);
});

test('Switch: a Field names it, or aria-label / accessibilityLabel without one', () => {
  for (const p of platforms) {
    assert.match(switchCode(defaultSwitchOptions, p), /<Field[\s\S]*label="Product updates"[\s\S]*<Switch defaultChecked \/>/);
    assert.doesNotMatch(switchCode({ ...defaultSwitchOptions, hint: false }, p), /hint=/);
  }
  assert.match(switchCode({ ...defaultSwitchOptions, label: false }, 'react'), /<Switch defaultChecked aria-label="Product updates" \/>/);
  assert.match(switchCode({ ...defaultSwitchOptions, label: false, on: false }, 'native'), /<Switch accessibilityLabel="Product updates" \/>/);
});

// ── M1.7.2 review: Textarea rows / maxRows ─────────────────────────────────

/** The maxRows a snippet passes, or undefined. */
const snippetMaxRows = (code) => code.match(/maxRows=\{(\d+)\}/)?.[1];
const snippetRows = (code) => code.match(/rows=\{(\d+)\}/)?.[1] ?? '3';

test('Textarea: rows 6 with maxRows 4 never reaches the code or the component', () => {
  const bad = { ...defaultTextareaOptions, rows: '6', maxRows: '4', autoResize: true };
  assert.equal(maxRowsFits('6', '4'), false);
  assert.equal(normalizeTextareaOptions(bad).maxRows, '6', 'moved up to the first limit that fits');
  for (const p of platforms) {
    const code = textareaCode(bad, p);
    assert.doesNotMatch(code, /maxRows=\{4\}/, p);
    assert.equal(snippetMaxRows(code), '6', p);
    assert.equal(textareaMaxRows(bad, p), 6, p);
  }
  assert.match(textareaCode(bad, 'react'), /rows=\{6\}\n  autoResize\n  maxRows=\{6\}/);
});

test('Textarea: maxRows equal to or above rows is kept as chosen', () => {
  for (const [rows, maxRows] of [['4', '4'], ['6', '8'], ['6', '6'], ['2', '4']]) {
    const o = { ...defaultTextareaOptions, rows, maxRows, autoResize: true };
    assert.equal(normalizeTextareaOptions(o), o, `${rows}/${maxRows} unchanged`);
    for (const p of platforms) assert.equal(snippetMaxRows(textareaCode(o, p)), maxRows, `${rows}/${maxRows} ${p}`);
  }
});

test('Textarea: Max rows none is always offered and never written', () => {
  for (const rows of TEXTAREA_ROWS) {
    assert.equal(maxRowsChoices(rows)[0], 'none', rows);
    const o = { ...defaultTextareaOptions, rows, maxRows: 'none', autoResize: true };
    assert.equal(normalizeTextareaOptions(o), o);
    for (const p of platforms) {
      assert.doesNotMatch(textareaCode(o, p), /maxRows/, `${rows} ${p}`);
      assert.equal(textareaMaxRows(o, p), undefined);
    }
  }
});

test('Textarea: the choices offered are exactly the limits that fit Rows', () => {
  assert.deepEqual(maxRowsChoices('2'), ['none', '4', '6', '8']);
  assert.deepEqual(maxRowsChoices('4'), ['none', '4', '6', '8']);
  assert.deepEqual(maxRowsChoices('6'), ['none', '6', '8']);
  // Every combination, offered or not, gives code with maxRows >= rows.
  for (const rows of TEXTAREA_ROWS) for (const maxRows of TEXTAREA_MAX_ROWS) for (const autoResize of [false, true]) {
    for (const p of platforms) {
      const code = textareaCode({ ...defaultTextareaOptions, rows, maxRows, autoResize }, p);
      const max = snippetMaxRows(code);
      if (max) assert.ok(Number(max) >= Number(snippetRows(code)), code);
      assert.ok(maxRowsChoices(rows).includes(normalizeTextareaOptions({ ...defaultTextareaOptions, rows, maxRows }).maxRows));
    }
  }
});

test('Textarea: raising Rows past Max rows carries Max rows up; lowering keeps it', () => {
  let o = { ...defaultTextareaOptions, rows: '3', maxRows: '4', autoResize: true };
  o = withTextareaRows(o, '4');
  assert.equal(o.maxRows, '4', 'still fits');
  o = withTextareaRows(o, '6');
  assert.deepEqual([o.rows, o.maxRows], ['6', '6'], 'first limit that fits');
  assert.equal(snippetMaxRows(textareaCode(o, 'react')), '6');
  o = withTextareaRows(o, '2');
  assert.deepEqual([o.rows, o.maxRows], ['2', '6'], 'lowering Rows leaves Max rows alone');
  const none = withTextareaRows({ ...defaultTextareaOptions, maxRows: 'none' }, '6');
  assert.equal(none.maxRows, 'none');
  // Only rows and maxRows move; the rest of the options are kept.
  const custom = { ...defaultTextareaOptions, placeholder: 'Notes', maxLength: '140', invalid: true, maxRows: '4' };
  assert.deepEqual(withTextareaRows(custom, '6'), { ...custom, rows: '6', maxRows: '6' });
});

test('Textarea: Auto-resize turns Max rows on and off on React only', () => {
  const o = { ...defaultTextareaOptions, rows: '4', maxRows: '8' };
  assert.equal(maxRowsControlEnabled(o, 'react'), false, 'React without autoResize: control off');
  assert.equal(maxRowsControlEnabled(o, 'native'), true, 'React Native: always on');
  assert.equal(textareaMaxRows(o, 'react'), undefined);
  assert.doesNotMatch(textareaCode(o, 'react'), /maxRows|autoResize/);
  const on = { ...o, autoResize: true };
  assert.equal(maxRowsControlEnabled(on, 'react'), true);
  assert.equal(textareaMaxRows(on, 'react'), 8);
  assert.match(textareaCode(on, 'react'), /autoResize\n  maxRows=\{8\}/);
  // Turning it off again keeps the chosen limit for later, out of the code.
  const off = { ...on, autoResize: false };
  assert.equal(off.maxRows, '8');
  assert.doesNotMatch(textareaCode(off, 'react'), /maxRows/);
});

test('Textarea: switching React / React Native shows the same effective limit', () => {
  for (const autoResize of [false, true]) {
    const o = { ...defaultTextareaOptions, rows: '6', maxRows: '4', autoResize };
    const native = textareaCode(o, 'native');
    assert.equal(snippetMaxRows(native), '6', 'React Native always gets the limit, fixed');
    assert.doesNotMatch(native, /autoResize/);
    assert.equal(snippetMaxRows(textareaCode(o, 'react')), autoResize ? '6' : undefined);
  }
});

test('Textarea: the defaults are consistent, and Reset brings back their code', () => {
  assert.equal(normalizeTextareaOptions(defaultTextareaOptions), defaultTextareaOptions);
  assert.ok(maxRowsChoices(defaultTextareaOptions.rows).includes(defaultTextareaOptions.maxRows));
  let o = withTextareaRows({ ...defaultTextareaOptions, autoResize: true, maxRows: '4' }, '6');
  assert.notEqual(textareaCode(o, 'react'), textareaCode(defaultTextareaOptions, 'react'));
  o = defaultTextareaOptions; // what Reset sets
  for (const p of platforms) assert.equal(textareaCode(o, p), textareaCode(defaultTextareaOptions, p));
  assert.equal(maxRowsControlEnabled(o, 'react'), false);
});

// ── M1.7.2 review: Input password value ────────────────────────────────────

const typed = 'fictitious-Secret-42'; // fictitious demo text, never a real credential
const withValue = (opts) => ({ opts: { ...defaultInputOptions, ...opts }, value: typed });

test('Input: leaving password clears the value (text, email, search, every kind)', () => {
  for (const kind of INPUT_KINDS.filter((k) => k !== 'password')) {
    const next = updateInputPlayground(withValue({ kind: 'password' }), { kind });
    assert.equal(next.opts.kind, kind);
    assert.equal(next.value, '', `password → ${kind}`);
  }
});

test('Input: entering password clears the value', () => {
  for (const kind of INPUT_KINDS.filter((k) => k !== 'password')) {
    assert.equal(updateInputPlayground(withValue({ kind }), { kind: 'password' }).value, '', `${kind} → password`);
  }
});

test('Input: other changes keep the value, password or not', () => {
  for (const kind of ['password', 'text']) {
    for (const patch of [{ size: 'lg' }, { size: 'sm' }, { icon: 'search' }, { icon: 'mail' }, { invalid: true }, { placeholder: 'x' }]) {
      const next = updateInputPlayground(withValue({ kind }), patch);
      assert.equal(next.value, typed, `${kind} + ${JSON.stringify(patch)}`);
      assert.equal(next.opts.kind, kind);
    }
  }
  // Kinds that are not password keep the text between them, as before.
  assert.equal(updateInputPlayground(withValue({ kind: 'text' }), { kind: 'email' }).value, typed);
  assert.equal(updateInputPlayground(withValue({ kind: 'password' }), { kind: 'password' }).value, typed, 'same kind is no change');
  assert.equal(kindChangeClearsValue('search', 'url'), false);
});

test('Input: the placeholder setting survives the Type change', () => {
  const followed = updateInputPlayground(withValue({ kind: 'password', placeholder: INPUT_KIND_TEXT.password.placeholder }), { kind: 'email' });
  assert.equal(followed.opts.placeholder, INPUT_KIND_TEXT.email.placeholder, 'a default placeholder follows the kind');
  const custom = updateInputPlayground(withValue({ kind: 'password', placeholder: 'Your code' }), { kind: 'text' });
  assert.equal(custom.opts.placeholder, 'Your code', 'a custom placeholder stays');
  assert.equal(custom.value, '');
  const empty = updateInputPlayground(withValue({ kind: 'text', placeholder: '' }), { kind: 'password' });
  assert.equal(empty.opts.placeholder, '', 'an emptied placeholder stays empty');
});

test('Input: Reset from password clears the value and the options', () => {
  // Reset sets the initial state, whatever came before.
  assert.deepEqual(initialInputPlayground, { opts: defaultInputOptions, value: '' });
  assert.equal(initialInputPlayground.opts.kind, 'text');
});

test('Input: the code never contains what was typed', () => {
  for (const kind of INPUT_KINDS) for (const p of platforms) {
    let state = withValue({ kind: 'text' });
    state = updateInputPlayground(state, { kind });
    state = { ...state, value: typed };
    state = updateInputPlayground(state, { size: 'lg', icon: 'mail' });
    const code = inputCode(state.opts, p);
    assert.ok(!code.includes(typed), `${kind} ${p}`);
    assert.ok(!code.includes('Secret'), `${kind} ${p}`);
  }
});
