import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addTags, endsTag, splitTags } from '../src/tags.ts';

test('tags.ts is the same file in both packages', () => {
  const strip = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^.*The same file lives in.*$/m, '');
  assert.equal(strip('../src/tags.ts'), strip('../../react/src/lib/tags.ts'));
});

test('splitTags cuts on delimiters and line breaks, trimmed', () => {
  assert.deepEqual(splitTags('a, b ,c', [',']), ['a', 'b', 'c']);
  assert.deepEqual(splitTags('one\ntwo\r\nthree', [',']), ['one', 'two', 'three']);
  assert.deepEqual(splitTags(' , ,', [',']), []);
  assert.deepEqual(splitTags('a;b|c', [';', '|']), ['a', 'b', 'c'], 'regex characters are escaped');
  assert.deepEqual(splitTags('a, b', []), ['a, b'], 'no delimiters: only line breaks split');
});

test('endsTag', () => {
  assert.equal(endsTag('design,', [',']), true);
  assert.equal(endsTag('design', [',']), false);
  assert.equal(endsTag('a\nb', []), true);
});

test('addTags turns down repeats ignoring case, also within one paste', () => {
  const r = addTags(['Design'], ['design', 'Code', 'code'], {});
  assert.deepEqual(r.next, ['Design', 'Code']);
  assert.deepEqual(r.added, ['Code']);
  assert.deepEqual(r.rejected, [
    { tag: 'design', reason: 'duplicate' },
    { tag: 'code', reason: 'duplicate' },
  ]);
  assert.deepEqual(addTags(['a'], ['A'], { allowDuplicates: true }).next, ['a', 'A']);
});

test('addTags stops at max and asks validate', () => {
  const email = (t) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t);
  const r = addTags(['ada@example.com'], ['bob@example.com', 'nope', 'cy@example.com'], { max: 2, validate: email });
  assert.deepEqual(r.next, ['ada@example.com', 'bob@example.com']);
  assert.deepEqual(r.rejected, [
    { tag: 'nope', reason: 'max' },
    { tag: 'cy@example.com', reason: 'max' },
  ], 'max is checked first');
  assert.deepEqual(addTags([], ['nope'], { validate: email }).rejected, [{ tag: 'nope', reason: 'invalid' }]);
  assert.deepEqual(addTags(['x'], ['y'], { validate: (_t, tags) => tags.length < 1 }).rejected, [{ tag: 'y', reason: 'invalid' }], 'validate sees the tags so far');
});
