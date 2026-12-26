import test from 'node:test';
import assert from 'node:assert/strict';
import { displayDate, filterReleases, releases } from '../src/data/carpus-releases.ts';

test('Carpus version anchors are unique and the timeline uses release time in both directions', () => {
  const ids = releases.map(({ version }) => version);
  assert.equal(new Set(ids).size, releases.length);
  assert.ok(ids.includes('v0.19.313') && ids.includes('v0.19.347'));
  for (const entry of releases) {
    assert.match(entry.version, /^v\d+\.\d+\.\d+$/);
    assert.ok(entry.title && entry.changes.length && Number.isFinite(Date.parse(entry.published)));
  }
  const ascending = filterReleases('全部更新', '', true);
  const dates = ascending.map(entry => Date.parse(entry.published));
  assert.deepEqual(dates, dates.toSorted((a, b) => a - b));
  assert.deepEqual(ascending.toReversed(), releases);
  const sameDay = ascending.filter(item => displayDate(item.published) === '2026年12月14日');
  assert.deepEqual(sameDay.map(item => item.version), ['v0.19.346', 'v0.19.347']);
});

test('Carpus search respects the selected category and clears without losing any release', () => {
  const [result] = filterReleases('修复', '  V0.19.346 ', false);
  assert.deepEqual(result.changes.map(([kind]) => kind), ['修复', '修复']);
  assert.equal(filterReleases('新增', 'v0.19.346', false).length, 0);
  assert.equal(filterReleases('优化', '修复会话记录', false).length, 1);
  assert.equal(filterReleases('新增', 'aStRa', false)[0].version, 'v0.19.347');
  assert.deepEqual(filterReleases('全部更新', '  ', false), releases);
});
