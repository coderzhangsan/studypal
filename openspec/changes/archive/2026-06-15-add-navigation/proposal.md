## Why

用户目前只有 Hero Section 一个全屏页面，缺乏站内导航能力。当页面变长（多个 section）时，用户无法在不同区块之间快速跳转。导航栏是网站的基础骨架，提供定位感和操作入口，必须在更多 section 加入之前建立。

## What Changes

- 新增固定顶部导航栏（`position: fixed`），左侧显示 Logo/姓名，右侧显示"首页"、"项目"、"联系我"三个链接
- 导航栏链接点击后平滑滚动到对应 section（`#hero`、`#projects`、`#contact`）
- 导航栏滚动时添加背景模糊效果（`backdrop-filter: blur`），科技感 + 提高可读性
- 使用 `useTheme` Hook 适配亮色/暗色模式
- Hero Section 添加 `id="hero"` 作为首页锚点目标
- Hero Section 的 CTA 按钮和导航链接的锚点目标添加 `scroll-margin-top`，避免被固定导航栏遮挡
- `App.tsx` 引入 Navbar 组件，放在 Hero 上方

## Capabilities

### New Capabilities

- `navigation`: 固定顶部导航栏，左侧 Logo/姓名，右侧锚点链接，滚动时背景模糊，支持亮/暗主题

### Modified Capabilities

- `hero-section`: 新增 `id="hero"` 锚点 + CTA 目标区块添加 `scroll-margin-top`（防止被 fixed 导航栏遮挡）

## Impact

- **修改** `src/App.tsx` — 引入 Navbar 组件，包裹 Hero
- **新增** `src/components/Navbar.tsx` — 导航栏组件
- **修改** `src/components/Hero.tsx` — 添加 `id="hero"`，CTA 按钮的 `#projects` 配合 `scroll-margin-top`
- **新增** `src/data/navigation.ts` — 导航链接配置（文案 + href）
- **修改** `src/index.css` — 为所有 section 锚点目标添加 `scroll-margin-top`（统一防止 fixed 导航遮挡）

## Out of Scope（严禁开发）

- 不做搜索
- 不做多级下拉菜单
- 不做用户登录和注册
- 不做移动端汉堡菜单（本次仅做桌面端水平导航，移动端后续变更实现）
- 不做 Projects 和 Contact 区块本身（仅预留锚点）
