## Why

个人品牌站目前只有 Vite 脚手架模板页面，缺少品牌展示入口。用户访问网站时，第一眼看到的应该是"我是谁、我做什么"的核心信息。Hero Section 作为首屏门面，承载着建立第一印象和引导用户探索更多内容的关键作用。

## What Changes

- 新增 Hero Section 组件，占据全屏高度，居中展示姓名、职业、一句话介绍
- 新增 CTA 按钮"查看我的项目"，锚点跳转到 `#projects` 区域
- 新增 CSS 渐变色背景（蓝紫青科技风渐变），支持亮色/暗色模式双套配色
- 新增 Canvas 粒子背景层（静态粒子，不做动画效果），叠加在渐变之上增加科技感
- 新增主题系统基础框架：亮色/暗色模式切换，跟随系统偏好 + localStorage 记忆
- 替换 `App.tsx` 中的脚手架模板内容，引入 Hero 组件

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 组件，居中展示姓名、职业、介绍、CTA 按钮，背景为 CSS 渐变 + Canvas 粒子
- `theme`: 主题管理（亮色/暗色模式），支持系统偏好检测与 localStorage 记忆

### Modified Capabilities

（无 —— 当前无已有 spec）

## Impact

- **删除** `src/App.css`，迁移到 Tailwind CSS 类名
- **重写** `src/App.tsx`，移除模板代码，改为引入 Hero 组件
- **新增** `src/components/Hero.tsx` — Hero 组件
- **新增** `src/components/ParticleCanvas.tsx` — Canvas 粒子背景组件
- **新增** `src/hooks/useTheme.ts` — 主题状态 Hook
- **新增** `src/data/profile.ts` — 个人信息配置文件
- **修改** `index.html` — 在 `<head>` 中添加 FOUC 防护脚本
- **修改** `src/index.css` — 添加 `scroll-behavior: smooth`、全局过渡等基础样式

## Out of Scope（严禁开发）

- 不做粒子动画效果（粒子为静态渲染）
- 不做渐变色 CSS 动画（渐变背景为静态）
- 不做导航栏
- 不做后端 API
- 不做 Projects 区块（CTA 锚点跳转目标后续实现，本次仅预留 `#projects` 锚点）
