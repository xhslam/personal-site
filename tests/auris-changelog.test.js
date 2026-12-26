import test from 'node:test';
import assert from 'node:assert/strict';
import { releases, filterReleases } from '../src/data/auris-releases.ts';
import { categories, displayDate } from '../src/data/changelog.ts';
import { projects } from '../src/data/projects.ts';

test('Auris keeps a complete, dated history with stable version anchors', () => {
  const history = filterReleases('全部更新', '', true);
  assert.deepEqual(history.toReversed(), releases);
  const ids = history.map(entry => entry.version);
  assert.equal(new Set(ids).size, history.length);
  assert.deepEqual(ids.slice(0, 62), Array.from({ length: 62 }, (_, i) => `v1.0.${i}`));
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
  const dates = history.map(entry => date.format(new Date(entry.published)));
  assert.deepEqual(dates, dates.toSorted());
  assert.equal(displayDate(history[59].published), '2026年12月14日');
  for (const { title, changes, commit } of history) {
    assert.ok(title && changes.length);
    for (const [kind, text] of changes) {
      assert.ok(categories.slice(1).includes(kind) && text);
    }
    if (commit) assert.match(commit, /^[a-f0-9]{40}$/);
  }
});

test('development records stay separate from GitHub releases, including skipped tags', () => {
  const published = filterReleases('全部更新', '', true, true);
  const expected = Array.from({ length: 33 }, (_, i) => i + 29)
    .filter(n => ![30, 31, 33, 37].includes(n)).map(n => `v1.0.${n}`);
  assert.deepEqual(published.slice(0, 29).map(item => item.version), expected);
  assert.ok(published.every(item => !item.commit && item.published.endsWith('Z')));
  assert.equal(filterReleases('新增', '1.0.37', false, true).length, 0);
  assert.equal(filterReleases('新增', '拖入', false, true)[0].version, 'v1.0.38');
});

test('exact version lookup, category and search can be combined', () => {
  assert.deepEqual(filterReleases('全部更新', ' V1.0.1 ', false).map(r => r.version), ['v1.0.1']);
  assert.equal(filterReleases('修复', '1.0.61', false)[0].changes.length, 1);
  assert.equal(filterReleases('修复', '快览', false).length, 0);
  assert.equal(filterReleases('新增', '快览', false)[0].version, 'v1.0.61');
  assert.equal(filterReleases('全部更新', '没有这个版本', false).length, 0);
});

test('the project catalogue exposes both changelogs without replacing download actions', () => {
  for (const id of ['auris', 'carpus']) {
    const project = projects.find(p => p.id === id);
    assert.equal(project.changelog, `/${id}/changelog`);
    assert.equal(project.href, `/downloads#${id}`);
  }
});
