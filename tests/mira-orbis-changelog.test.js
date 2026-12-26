import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as mira from '../src/data/mira-releases.ts';
import * as orbis from '../src/data/orbis-releases.ts';
import { categories, displayDate, displayVersion } from '../src/data/changelog.ts';
import { projects } from '../src/data/projects.ts';

test('every portfolio project has a changelog page alongside its download link', () => {
  for (const { id, href, changelog } of projects) {
    assert.equal(href, `/downloads#${id}`);
    assert.equal(changelog, `/${id}/changelog`);
    assert.ok(existsSync(new URL(`../src/pages${changelog}.astro`, import.meta.url)), id);
  }
});

for (const { releases, filterReleases, repository } of [mira, orbis]) {
  test(`${repository} entries are unique, dated, searchable and ordered`, () => {
    assert.equal(new Set(releases.map(r => r.version)).size, releases.length);
    const dates = releases.map(r => Date.parse(r.published));
    assert.deepEqual(dates, dates.toSorted((a, b) => b - a));
    assert.deepEqual(filterReleases('全部更新', '', true), releases.toReversed());
    for (const entry of releases) {
      assert.ok(entry.title && entry.changes.length && Number.isFinite(Date.parse(entry.published)));
      assert.deepEqual(filterReleases('全部更新', entry.version, false), [entry]);
      if (entry.commit) assert.match(entry.commit, /^[a-f0-9]{40}$/);
      if (entry.version.startsWith('dev-')) {
        assert.ok(entry.commit);
        assert.equal(entry.version, 'dev-' + entry.published);
      }
      for (const [kind, text] of entry.changes) assert.ok(categories.slice(1).includes(kind) && text);
    }
  });
}

test('Mira accepts Android labels, build numbers and GitHub tags', () => {
  const builds = mira.filterReleases('全部更新', '', true, true);
  assert.deepEqual(builds.slice(0, 6).map(r => r.version), [4,5,6,7,8,9].map(n => 'android-10000' + n));
  assert.equal(displayVersion(builds[5].version), 'Android 100009');
  for (const term of ['Android 100009', 'android-100009', '100009']) {
    const entries = mira.filterReleases('新增', term, false, true);
    assert.equal(entries.length, 1);
    assert.equal(entries[0].version, 'android-100009');
    assert.ok(entries[0].changes.every(([kind]) => kind === '新增'));
  }
  assert.equal(mira.filterReleases('全部更新', '开发记录', false, true).length, 0);
});

test('Orbis only lists public downloads for 0.1.26 and 0.1.27 among the first eight versions', () => {
  const history = orbis.filterReleases('全部更新', '', true).slice(0, 8);
  assert.deepEqual(history.map(r => r.version), Array.from({ length: 8 }, (_, i) => 'v0.1.' + (20 + i)));
  const published = orbis.filterReleases('全部更新', '', true, true);
  assert.deepEqual(published.slice(0, 2).map(r => r.version), ['v0.1.26', 'v0.1.27']);
  assert.equal(displayDate(published[0].published), '2026年11月21日');
  assert.equal(orbis.filterReleases('优化', '0.1.25', false, true).length, 0);
  assert.equal(orbis.filterReleases('优化', '0.1.25', false).length, 1);
});
