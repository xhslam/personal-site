import { createFilter, type Release } from './changelog.ts'

export const repository = 'https://github.com/xhslam/Orbis'

// 0.1.20 是 Orbis 仓库的起始版本。0.1.21–25 只有标签，0.1.26 和 0.1.27 提供公开下载。
export const releases: Release[] = [
  {
    version: 'v0.1.27', published: '2026-11-20T19:10:31Z',
    title: '下载后可以核对安装包',
    changes: [
      ['新增', 'GitHub 发布页附上了 SHA256SUMS.txt。下载 DMG 或 ZIP 后，可以对照其中的校验值确认文件是否完整。'],
      ['修复', '移除了「关于」页中指向旧项目网站的链接，保留 Orbis 的代码仓库入口。'],
      ['优化', '发布前检查两种 Mac 安装包和配套更新文件。这个版本仍是未签名、未经 Apple 公证的开发构建。'],
    ],
  },
  {
    version: 'v0.1.26', published: '2026-11-20T18:36:42Z',
    title: 'Orbis 首次开放 Mac 版下载',
    changes: [
      ['新增', '为 Apple 芯片和 Intel Mac 分别提供 DMG 与 ZIP。首批安装包未使用 Apple 开发者身份签名，也未经公证。'],
      ['新增', '导入英文文章，标出关键词，再隐藏原文开口复述。讲评页把原文、你的回答和反馈放在一起，方便再练一轮。'],
      ['优化', '发布检查直接核对阅读页关闭动画的规则，减少测试时对窗口加载时机的依赖。'],
    ],
  },
  {
    version: 'v0.1.25', published: '2026-11-20T18:26:10Z', commit: '8f740abfc4bfd15b7f56a686fa5df05f8b6f0bdd',
    title: '检查阅读页的加载图标会不会停下来',
    changes: [
      ['优化', '在内嵌阅读页模拟系统的「减少动态效果」设置，检查加载图标是否停止旋转。'],
    ],
  },
  {
    version: 'v0.1.24', published: '2026-11-20T18:18:24Z', commit: 'e8165e01c56a97d427b4e4f9d3ef3c43fb937590',
    title: '让动效检查识别已关闭的动画',
    changes: [
      ['修复', '调整自动化检查，避免把样式中已强制关闭的动画误判为仍在播放。'],
    ],
  },
  {
    version: 'v0.1.23', published: '2026-11-20T18:08:02Z', commit: 'bdead662f19aa467424d8ef19d9ebce399770400',
    title: '把颜色淡入与界面移动分开检查',
    changes: [
      ['优化', '检查减少动态效果时，排除提示色的淡入过渡，避免它干扰对其他动画的判断。'],
    ],
  },
  {
    version: 'v0.1.22', published: '2026-11-20T18:02:14Z', commit: '1b7a35ebf6dcb3e80f92416349d65d79eebf6168',
    title: '阅读页跟随 Mac 的动效设置',
    changes: [
      ['修复', '在系统里打开「减少动态效果」后，阅读区和弹窗会停用动画。'],
    ],
  },
  {
    version: 'v0.1.21', published: '2026-11-20T17:51:33Z', commit: '5db23b51e406587f3818788d5be957edeade0fd6',
    title: '在「关于」里检查更新',
    changes: [
      ['新增', '可以手动查找新版本，也可以开启自动检查和下载。下载完成后，何时重启由你决定。'],
      ['优化', '把应用内的代码仓库入口和更新来源切换到 Orbis 自己的 GitHub 仓库。'],
    ],
  },
  {
    version: 'v0.1.20', published: '2026-09-16', commit: 'b59281e39277a5132a0a9ad79163e488653eee32',
    title: '读完一篇文章，只看关键词复述',
    changes: [
      ['新增', '从 Markdown、纯文本、HTML 或带文字层的 PDF 导入文章。精读时划出关键词，复述时隐藏全文，文章、标记和练习记录保存在本机。'],
      ['修复', '9 月 17 日修复语音连接和重复请求讲评的问题，反馈失败时也会给出提示。'],
      ['优化', '10 月 25 日把阅读和复述放进同一个主窗口，共用排版设置。从阅读页选取的文字和卡片也能用来练习复述。'],
    ],
  },
]

export const filterReleases = createFilter(releases)
