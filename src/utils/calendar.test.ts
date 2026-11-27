import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMonthGrid,
  formatMonthYear,
  normalizeDonutPercents,
  stepMonth,
  validateContractInput,
  validateInviteEmail,
} from './calendar';

test('July 2022 starts on Friday and contains 31 in-month days', () => {
  const grid = buildMonthGrid(2022, 6); // 6 = July
  assert.equal(formatMonthYear(2022, 6), 'July 2022');
  // Sunday(0)..Thursday(4) are June 26..30
  assert.equal(grid[0].inCurrentMonth, false);
  assert.equal(grid[0].day, 26);
  assert.equal(grid[4].inCurrentMonth, false);
  assert.equal(grid[4].day, 30);
  // Friday(5) is July 1
  assert.equal(grid[5].inCurrentMonth, true);
  assert.equal(grid[5].day, 1);

  const inMonthCount = grid.filter((c) => c.inCurrentMonth).length;
  assert.equal(inMonthCount, 31);
});

test('stepMonth wraps across year boundaries correctly', () => {
  assert.deepEqual(stepMonth(2022, 0, -1), { year: 2021, month: 11 });
  assert.deepEqual(stepMonth(2022, 11, 1), { year: 2023, month: 0 });
  assert.deepEqual(stepMonth(2022, 6, 1), { year: 2022, month: 7 });
});

test('validation helpers reject empty or malformed input', () => {
  assert.equal(validateContractInput('', 'Designer'), 'Please enter a full name.');
  assert.equal(validateContractInput('Alex Rivera', ''), 'Please enter a role or title.');
  assert.equal(validateContractInput('Alex Rivera', 'Product Designer'), null);

  assert.equal(validateInviteEmail(''), 'Please enter an email address.');
  assert.equal(validateInviteEmail('not-an-email'), 'Please enter a valid email address.');
  assert.equal(validateInviteEmail('team@studio.co'), null);
});

test('normalizeDonutPercents normalizes arbitrary positive values to 100', () => {
  assert.deepEqual(normalizeDonutPercents([50, 30, 20]), [50, 30, 20]);
  assert.deepEqual(normalizeDonutPercents([100, 60, 40]), [50, 30, 20]);
});
