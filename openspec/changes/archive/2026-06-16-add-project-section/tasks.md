## 1. 数据准备

- [x] 1.1 创建 `src/data/projects.ts`，定义 `Project` 接口，导出至少 4 个示例项目数据（id、name、description、image、githubUrl）
- [x] 1.2 在 `public/projects/` 目录下放置 4 张项目截图占位图片（可用纯色 PNG 或 SVG 占位，后续替换真实截图）

## 2. 组件实现

- [x] 2.1 创建 `src/components/ProjectCard.tsx`，渲染单张卡片：`<img loading="lazy">` + `<h3>` 名称 + `<p>` 简介 + `<a>` GitHub 链接（target="_blank"）
- [x] 2.2 在 ProjectCard 中实现 `onError` 图片 fallback（加载失败时显示纯色背景 + 名称首字母）
- [x] 2.3 在 ProjectCard 中添加 hover 微特效：`transition-transform duration-300 hover:scale-105 hover:shadow-xl`
- [x] 2.4 创建 `src/components/ProjectSection.tsx`，外层 `<section id="projects">`，标题"我的项目"，grid 布局渲染 ProjectCard 列表
- [x] 2.5 为卡片和 Section 添加亮色/暗色主题适配（卡片 bg、文字、边框的 dark: 变体）

## 3. 整合

- [x] 3.1 修改 `src/App.tsx`，在 Hero 后引入 ProjectSection
- [x] 3.2 运行 `npm run build`，确认 TypeScript 零错误，产物正常

## 4. 验证收尾

- [x] 4.1 运行 `npm run dev`，验证：项目展示区正常渲染 + 卡片 hover 缩放 + 截图 lazy loading + 亮暗切换
- [ ] 4.2 使用 Chrome DevTools 移动端模拟器验证响应式网格（单列→双列→三列）（待用户手动验证）
- [ ] 4.3 验证 Hero CTA 按钮和导航栏"项目"链接点击后平滑跳转到项目展示区（待用户手动验证）
