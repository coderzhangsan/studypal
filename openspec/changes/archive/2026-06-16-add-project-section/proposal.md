## Why

Hero Section 的 CTA 按钮"查看我的项目"已指向 `#projects` 锚点，但目标区块尚不存在，跳转后无实际内容。导航栏的"项目"链接同样指向空锚点。项目展示区是个人品牌站的核心内容，让访客了解能力和作品。

## What Changes

- 新增项目展示区 Section，位于 Hero Section 正下方，设置 `id="projects"`
- 卡片式网格布局，每个卡片包含：项目截图、项目名称、一句话简介、GitHub 链接
- 至少展示 4 个项目（数据从 `src/data/projects.ts` 读取）
- 卡片支持鼠标悬浮微特效（`hover:scale-105` + 阴影提升），增加交互感
- Hero Section 的 CTA 按钮（`#projects`）和导航栏"项目"链接的锚点跳转现在能到达实际内容
- `App.tsx` 引入 ProjectSection 组件，放在 Hero 之后

## Capabilities

### New Capabilities

- `project-section`: 项目展示区，卡片式网格布局，至少 4 个项目，悬浮微特效，亮/暗主题适配

### Modified Capabilities

（无 —— Hero Section 的 CTA 按钮和 `scroll-margin-top` 已在上一个变更中覆盖了 `#projects` 的跳转和防遮挡行为，无需修改 spec）

## Impact

- **新增** `src/components/ProjectSection.tsx` — 项目展示区组件
- **新增** `src/components/ProjectCard.tsx` — 单个项目卡片组件
- **新增** `src/data/projects.ts` — 项目数据配置（名称、简介、截图路径、GitHub 链接）
- **修改** `src/App.tsx` — 在 Hero 后引入 ProjectSection

## Out of Scope（严禁开发）

- 不做项目详情页
- 不做项目搜索/筛选功能
- 不做分页/无限滚动
- 不做项目卡片点击动画以外的动效（入场动画等）
