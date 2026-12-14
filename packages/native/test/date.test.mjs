import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { weekStartFromTag, weekStartOf } from '../src/date.ts';

// The CLDR version the table in date.ts was generated from.
const TABLE_CLDR = '48.0';
const intlFirstDay = (tag) => {
  const locale = new Intl.Locale(tag);
  return (locale.getWeekInfo?.() ?? locale.weekInfo).firstDay % 7;
};

test('weekStartFromTag reads the region, then the language, then -u-fw-', () => {
  const cases = {
    en: 0, 'en-US': 0, 'en-GB': 1, 'en_CA': 0, es: 1, 'es-CL': 1, 'es-MX': 0, 'es-419': 1, pt: 0, 'pt-BR': 0,
    ar: 6, 'ar-MA': 1, 'fa-IR': 6, dv: 5, zh: 1, 'zh-Hant-TW': 0, he: 0, iw: 0, fr: 1, de: 1,
    'de-DE-u-fw-sun': 0, 'en-US-u-fw-mon': 1, 'en-u-ca-buddhist': 0, 'th-TH-u-nu-thai': 0, xx: 1,
  };
  for (const [tag, day] of Object.entries(cases)) assert.equal(weekStartFromTag(tag), day, tag);
});

test('weekStartOf falls back to the table without Intl.Locale (Hermes)', () => {
  const saved = Intl.Locale;
  try {
    Intl.Locale = undefined;
    assert.equal(weekStartOf('en-US'), 0);
    assert.equal(weekStartOf('es-CL'), 1);
    assert.equal(weekStartOf('ar-EG'), 6);
  } finally {
    Intl.Locale = saved;
  }
});

test('the table matches Intl for every region and language', { skip: process.versions.cldr !== TABLE_CLDR && `CLDR ${process.versions.cldr}, table from ${TABLE_CLDR}` }, () => {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (const a of A) {
    for (const b of A) {
      const tag = `und-${a}${b}`;
      if (new Intl.Locale(tag).region !== a + b) continue;
      assert.equal(weekStartFromTag(tag), intlFirstDay(tag), tag);
    }
  }
  const languages = [...A.toLowerCase()].flatMap((a) => [...A.toLowerCase()].map((b) => a + b)).concat(['fil', 'haw', 'yue', 'ckb']);
  for (const tag of languages) {
    let maximized;
    try {
      maximized = new Intl.Locale(tag).maximize();
    } catch {
      continue;
    }
    if (!maximized.region || maximized.language !== tag) continue;
    assert.equal(weekStartFromTag(tag), intlFirstDay(tag), tag);
  }
});

test('@bilursag/solidui-react has the same date.ts', () => {
  const read = (path) =>
    readFileSync(new URL(path, import.meta.url), 'utf8')
      .split('\n')
      .filter((line) => !line.includes('The same file lives in'))
      .join('\n');
  assert.equal(read('../../react/src/lib/date.ts'), read('../src/date.ts'));
});
