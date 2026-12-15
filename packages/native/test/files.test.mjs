import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { acceptList, addFiles, formatBytes, isImage, matchesAccept, sameFile } from '../src/files.ts';

test('files.ts is the same file in both packages', () => {
  const strip = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^.*The same file lives in.*$/m, '');
  assert.equal(strip('../src/files.ts'), strip('../../react/src/lib/files.ts'));
});

const png = { name: 'Photo.PNG', size: 2_000, type: 'image/png' };
const pdf = { name: 'cv.pdf', size: 90_000, mimeType: 'application/pdf' };
const odd = { name: 'notes', size: 10 };

test('acceptList', () => {
  assert.deepEqual(acceptList(' .PDF, image/* ,'), ['.pdf', 'image/*']);
  assert.deepEqual(acceptList(['.png', ' ']), ['.png']);
  assert.deepEqual(acceptList(undefined), []);
});

test('matchesAccept by extension, MIME family and MIME type', () => {
  assert.equal(matchesAccept(png, '.png'), true, 'extensions ignore case');
  assert.equal(matchesAccept(png, 'image/*'), true);
  assert.equal(matchesAccept(pdf, 'image/*'), false);
  assert.equal(matchesAccept(pdf, 'image/*, application/pdf'), true, 'mimeType from a native picker counts');
  assert.equal(matchesAccept(odd, '.pdf'), false);
  assert.equal(matchesAccept(odd, ''), true, 'no rule takes anything');
  assert.equal(isImage(png), true);
  assert.equal(isImage(pdf), false);
});

test('sameFile compares name and size', () => {
  assert.equal(sameFile(png, { ...png }), true);
  assert.equal(sameFile(png, { ...png, size: 3 }), false);
});

test('addFiles checks type, size, repeats, then room', () => {
  const big = { name: 'big.png', size: 9_000_000, type: 'image/png' };
  const r = addFiles([png], [pdf, big, { ...png }, { name: 'b.png', size: 1, type: 'image/png' }, { name: 'c.png', size: 1, type: 'image/png' }], {
    accept: 'image/*',
    maxSize: 5_000_000,
    maxFiles: 2,
  });
  assert.deepEqual(r.next.map((f) => f.name), ['Photo.PNG', 'b.png']);
  assert.deepEqual(r.added.map((f) => f.name), ['b.png']);
  assert.deepEqual(
    r.rejected.map((x) => [x.file.name, x.reason]),
    [
      ['cv.pdf', 'type'],
      ['big.png', 'size'],
      ['Photo.PNG', 'duplicate'],
      ['c.png', 'max'],
    ],
  );
});

test('addFiles with multiple off: the first good file takes the place of the old one', () => {
  const r = addFiles([png], [pdf, odd, { name: 'x.pdf', size: 1, type: 'application/pdf' }], { accept: '.pdf', multiple: false });
  assert.deepEqual(r.next, [pdf]);
  assert.deepEqual(r.rejected.map((x) => x.reason), ['type', 'max']);
  const same = addFiles([pdf], [{ ...pdf }], { multiple: false });
  assert.equal(same.next.length, 1, 'picking the same file again is not a repeat');
  assert.equal(addFiles([png], [], { multiple: false }).next[0], png, 'nothing picked keeps the file');
});

test('formatBytes in powers of 1000', () => {
  assert.equal(formatBytes(0, 'en'), '0 B');
  assert.equal(formatBytes(999, 'en'), '999 B');
  assert.equal(formatBytes(1_000, 'en'), '1 kB');
  assert.equal(formatBytes(820_400, 'en'), '820 kB');
  assert.equal(formatBytes(4_230_000, 'en'), '4.2 MB');
  assert.equal(formatBytes(4_230_000, 'es'), '4,2 MB');
  assert.equal(formatBytes(999_600, 'en'), '1 MB', 'no "1000 kB"');
  assert.equal(formatBytes(12_500_000_000, 'en'), '13 GB');
});
