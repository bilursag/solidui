import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  formatTime, from12, hourHasTime, minuteOptions, parseTime, periodLabels, startTime, timeInRange, timeText, to12, uses12Hours, withHours,
} from '../src/time.ts';

test('time.ts is the same file in both packages', () => {
  const strip = (path) => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^.*The same file lives in.*$/m, '');
  assert.equal(strip('../src/time.ts'), strip('../../react/src/lib/time.ts'));
});

test('parseTime takes HH:mm, H:mm and seconds, and rejects the rest', () => {
  assert.deepEqual(parseTime('09:05'), { hours: 9, minutes: 5 });
  assert.deepEqual(parseTime('9:05'), { hours: 9, minutes: 5 });
  assert.deepEqual(parseTime('23:59:30'), { hours: 23, minutes: 59 });
  for (const bad of ['24:00', '12:60', '1230', '', null, undefined, 'noon']) assert.equal(parseTime(bad), undefined, String(bad));
  assert.equal(formatTime({ hours: 7, minutes: 0 }), '07:00');
});

test('12-hour clocks by locale', () => {
  assert.equal(uses12Hours('en-US'), true);
  assert.equal(uses12Hours('es-CL'), true, 'CLDR writes 1:05 p. m. in Chile');
  assert.equal(uses12Hours('es-ES'), false);
  assert.equal(uses12Hours('en-GB'), false);
  assert.deepEqual(periodLabels('en-US'), ['AM', 'PM']);
  assert.match(timeText({ hours: 14, minutes: 30 }, 'en-US', true), /^2:30\sPM$/, 'the space is narrow in newer ICU');
  assert.equal(timeText({ hours: 14, minutes: 30 }, 'es-CL', false), '14:30', 'hourCycle 24 wins over the locale');
});

test('12-hour conversion', () => {
  assert.deepEqual(to12(0), { hour: 12, period: 0 });
  assert.deepEqual(to12(12), { hour: 12, period: 1 });
  assert.deepEqual(to12(15), { hour: 3, period: 1 });
  assert.equal(from12(12, 0), 0);
  assert.equal(from12(12, 1), 12);
  assert.equal(from12(3, 1), 15);
});

test('minute options follow the step and keep an off-step value', () => {
  assert.deepEqual(minuteOptions(15), [0, 15, 30, 45]);
  assert.deepEqual(minuteOptions(15, 32), [0, 15, 30, 32, 45]);
  assert.equal(minuteOptions(1).length, 60);
  assert.deepEqual(minuteOptions(0), minuteOptions(1), 'a step under 1 means every minute');
});

test('min and max', () => {
  const min = { hours: 9, minutes: 30 };
  const max = { hours: 18, minutes: 0 };
  assert.equal(timeInRange({ hours: 9, minutes: 30 }, min, max), true);
  assert.equal(timeInRange({ hours: 9, minutes: 15 }, min, max), false);
  assert.equal(timeInRange({ hours: 18, minutes: 5 }, min, max), false);
  const quarters = minuteOptions(15);
  assert.equal(hourHasTime(9, quarters, min, max), true, '9:30 and 9:45 are in');
  assert.equal(hourHasTime(8, quarters, min, max), false);
  assert.equal(hourHasTime(18, quarters, min, max), true, '18:00 is in');
  assert.equal(hourHasTime(19, quarters, min, max), false);
});

test('picking an hour keeps the minutes, or moves to the closest allowed', () => {
  const quarters = minuteOptions(15);
  const min = { hours: 9, minutes: 30 };
  assert.deepEqual(withHours({ hours: 14, minutes: 15 }, 10, quarters, min), { hours: 10, minutes: 15 });
  assert.deepEqual(withHours({ hours: 14, minutes: 15 }, 9, quarters, min), { hours: 9, minutes: 30 });
  assert.deepEqual(withHours({ hours: 14, minutes: 0 }, 9, quarters, min), { hours: 9, minutes: 30 });
});

test('the starting time is now rounded up to the step, inside min and max', () => {
  const at = (h, m) => new Date(2026, 11, 15, h, m);
  assert.deepEqual(startTime(15, undefined, undefined, at(10, 7)), { hours: 10, minutes: 15 });
  assert.deepEqual(startTime(15, undefined, undefined, at(10, 50)), { hours: 11, minutes: 0 });
  assert.deepEqual(startTime(15, undefined, undefined, at(23, 50)), { hours: 0, minutes: 0 });
  assert.deepEqual(startTime(5, { hours: 9, minutes: 0 }, undefined, at(6, 0)), { hours: 9, minutes: 0 });
  assert.deepEqual(startTime(5, undefined, { hours: 18, minutes: 0 }, at(20, 0)), { hours: 18, minutes: 0 });
});
