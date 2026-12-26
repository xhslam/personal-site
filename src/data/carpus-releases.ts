export const categories = ['全部更新', '新增', '优化', '修复'] as const
export type Category = typeof categories[number]

export interface Release {
  version: `v${number}.${number}.${number}`
  published: string
  title: string
  changes: [Exclude<Category, '全部更新'>, string][]
}

export const repository = 'https://github.com/xhslam/Carpus'

// 仅收录正式发布。时间取自 GitHub published_at，同日发布也按实际时间排序。
const entries: Release[] = [
  {
    version: 'v0.19.347', published: '2026-12-14T08:27:00Z',
    title: '接入 GPT-6.3 Astra',
    changes: [
      ['新增', 'ChatGPT（Codex）渠道支持新模型，可按账号权限选择低、中、高、极高、最大五档推理强度。'],
      ['优化', '刷新模型列表时，保留已有模型、自定义名称和禁用设置。'],
    ],
  },
  {
    version: 'v0.19.346', published: '2026-12-13T19:44:02Z',
    title: '修复会话记录，减少重复读取',
    changes: [
      ['修复', '历史文件末尾缺少换行时，新消息会另起一行，避免两条记录连在一起。'],
      ['修复', '保存失败或历史文件被替换后，不再显示过期的缓存内容。'],
      ['优化', '没有待发送的消息时，Carpus 不再反复读取整段会话历史。'],
    ],
  },
  {
    version: 'v0.19.345', published: '2026-12-11T16:53:30Z',
    title: '由你决定何时安装更新',
    changes: [
      ['优化', '发现新版本后，可以自行选择何时下载、重启并安装，避免打断手头的工作。'],
      ['修复', 'Windows 会先确认安装程序已就绪，再退出 Carpus，避免应用关闭后更新中断。'],
      ['新增', 'Windows 启用独立更新通道。从 v0.19.344 或更早版本升级时，请先退出应用和托盘，再运行新版安装包，无需卸载或删除数据。'],
    ],
  },
  {
    version: 'v0.19.344', published: '2026-12-11T03:59:43Z',
    title: '在对话末尾查看本轮验收记录',
    changes: [
      ['新增', '「本轮验收」汇总文件修改、命令结果、计划和委派任务，方便逐项核对。'],
      ['优化', '命令执行状态切换时加入轻微动效，对话内容保持原位。'],
    ],
  },
  {
    version: 'v0.19.343', published: '2026-12-10T09:24:43Z',
    title: '长会话读取与搜索更轻快',
    changes: [
      ['优化', '改进长对话的缓存和搜索，减少隐藏窗口占用的系统资源。'],
      ['优化', '推理强度滑块按模型显示可用档位，切换模型时自动适配。'],
      ['优化', '将 Agent 使用的 Pi SDK 和运行环境升级至 1.9.0。'],
    ],
  },
  {
    version: 'v0.19.330', published: '2026-12-05T04:10:44Z',
    title: '等 Agent 空闲后再安装更新',
    changes: [
      ['新增', '此版本下载完正式更新后，会等 Agent 结束工作再自动安装。后续版本改为由用户确认安装时间。'],
      ['优化', 'Windows 更新时先校验完整安装包，替换程序目录时保留旧版程序。'],
    ],
  },
  {
    version: 'v0.19.329', published: '2026-12-04T08:30:29Z',
    title: '从文件预览回到上次审阅的位置',
    changes: [
      ['修复', '从「改动」列表打开文件后，收起预览即可回到原列表和滚动位置。'],
      ['修复', '侧栏的「新建项目」菜单不再被其他面板遮挡。'],
      ['优化', 'Windows 安装和应用内更新切换到 Velopack，修复更新时无法替换应用的问题。'],
    ],
  },
  {
    version: 'v0.19.325', published: '2026-12-04T00:43:25Z',
    title: '预览文件时直接定位到改动处',
    changes: [
      ['优化', '本轮文件列表默认收起。展开后点击文件，即可跳到第一处改动，查看新增和删除的内容。'],
      ['修复', '窄窗口下，从「更多」打开附件菜单也能正常点选文件。'],
      ['优化', '移除重复打包的依赖文件，精简桌面安装包。'],
    ],
  },
  {
    version: 'v0.19.318', published: '2026-11-28T06:59:49Z',
    title: 'Agent 在对话里实时汇报进度',
    changes: [
      ['新增', '执行多步任务时，Agent 会在关键节点说明进展。折叠工具日志后仍能看到这些说明。'],
      ['优化', '等待回复时，可以看到当前执行状态和已用时间。'],
    ],
  },
  {
    version: 'v0.19.316', published: '2026-11-27T10:30:29Z',
    title: '任务独立窗口与 HTML 交互预览',
    changes: [
      ['新增', '把 Agent 任务放进独立窗口，切换到其他项目时也能随时查看进展。'],
      ['新增', '在文件预览里直接打开 HTML 页面，试用页面中的交互。'],
    ],
  },
  {
    version: 'v0.19.314', published: '2026-11-27T09:15:25Z',
    title: '首次启动使用独立的数据目录',
    changes: [
      ['优化', '首次打开 Carpus 时直接使用自己的数据目录，取消从旧应用自动迁移数据的步骤。'],
    ],
  },
  {
    version: 'v0.19.313', published: '2026-11-25T06:41:23Z',
    title: 'Carpus 首个公开版本',
    changes: [
      ['新增', '在桌面上接入自己的模型，让 Agent 在本地项目中处理代码和文档。'],
      ['新增', '任务结束后，对话里会列出本轮改动的文件，方便打开预览、检查差异。'],
      ['优化', '桌面应用和命令行统一使用 Carpus 名称，启用新的应用图标。'],
    ],
  },
]

export const releases = entries.toSorted((a, b) => b.published.localeCompare(a.published))

export function displayDate(published: string): string {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(published))
}

export function filterReleases(category: Category, query: string, oldest: boolean): Release[] {
  const term = query.trim().toLowerCase()
  const result = releases.flatMap(release => {
    const changes = release.changes.filter(([kind]) => category === '全部更新' || kind === category)
    const text = [release.version, release.title, displayDate(release.published), ...changes.flat()].join(' ')
    return changes.length && text.toLowerCase().includes(term) ? [{ ...release, changes }] : []
  })
  return oldest ? result.reverse() : result
}
