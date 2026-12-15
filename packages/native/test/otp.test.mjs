import { test } from 'node:test';
import assert from 'node:assert/strict';
import { otpCharTest, otpSanitize, otpSeparatorsAfter } from '../src/otp.ts';

test('digits drop everything else and stop at the length', () => {
  const digits = otpCharTest('digits');
  assert.equal(otpSanitize('123-456', 6, digits), '123456');
  assert.equal(otpSanitize(' 12 34 56 78', 6, digits), '123456');
  assert.equal(otpSanitize('abc', 6, digits), '');
  assert.equal(otpSanitize('١٢٣', 6, digits), '', 'only ASCII digits');
});

test('alphanumeric keeps letters and digits as typed', () => {
  assert.equal(otpSanitize('ab-12 CD_34', 8, otpCharTest('alphanumeric')), 'ab12CD34');
});

test('a RegExp tests one character, even with the g flag', () => {
  const hex = otpCharTest(/[0-9a-f]/gi);
  assert.equal(otpSanitize('0xFF-zz-1a', 6, hex), '0FF1a');
});

test('groups become separators between slots', () => {
  assert.deepEqual([...otpSeparatorsAfter([3, 3], 6)], [2]);
  assert.deepEqual([...otpSeparatorsAfter([2, 2, 2], 6)], [1, 3]);
  assert.deepEqual([...otpSeparatorsAfter([6], 6)], []);
  assert.deepEqual([...otpSeparatorsAfter(undefined, 6)], []);
  assert.deepEqual([...otpSeparatorsAfter([4, 4], 6)], [3], 'groups past the length are ignored');
});
