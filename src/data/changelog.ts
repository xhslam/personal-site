export const categories = ['全部更新', '新增', '优化', '修复'] as const
export type Category = typeof categories[number]

export interface Release {
  version: `v${number}.${number}.${number}` | `android-${number}` | `dev-${number}-${number}-${number}`
  published: string
  commit?: string
  title: string
  changes: [Exclude<Category, '全部更新'>, string][]
}

const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: 'long', day: 'numeric',
})

export function displayDate(published: string): string {
  return dateFormat.format(new Date(published))
}

export function displayVersion(version: Release['version']): string {
  if (version.startsWith('dev-')) return '开发记录'
  return version.replace(/^android-/, 'Android ')
}

export function createFilter(releases: Release[]) {
  return (category: Category, query: string, oldest: boolean, stableOnly = false): Release[] => {
    const term = query.trim().toLowerCase().replace(/^android\s+(?=\d)/, 'android-')
    const version = /^v?\d+\.\d+\.\d+$/.test(term) ? term.replace(/^v?/, 'v') : null
    const result = releases.flatMap(release => {
      if (stableOnly && release.commit) return []
      const changes = release.changes.filter(([kind]) => category === '全部更新' || kind === category)
      if (!changes.length) return []
      const matches = version
        ? release.version === version
        : [release.version, displayVersion(release.version), release.title, displayDate(release.published), ...changes.flat()]
            .join(' ').toLowerCase().includes(term)
      return matches ? [{ ...release, changes }] : []
    })
    return oldest ? result.reverse() : result
  }
}
