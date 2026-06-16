## 1. 数据准备

- [x] 1.1 扩展 `src/data/profile.ts`，新增 `photo`（照片路径）、`about`（3 段简介数组）、`brandTag`（"赋范空间"）字段
- [x] 1.2 修改 `src/data/navigation.ts`，将"联系我"链接 href 从 `#contact` 改为 `#about`
- [x] 1.3 创建 `public/about-photo.svg` 占位照片（SVG 用户头像图标，后续替换真实照片）

## 2. 组件实现

- [x] 2.1 创建 `src/components/AboutSection.tsx`，实现 `id="about"` 容器 + 标题"关于我"
- [x] 2.2 实现桌面端双栏布局：左侧 `w-80` 固定宽照片 + 右侧 `flex-1` 3 段简介
- [x] 2.3 实现移动端单栏布局：照片和文字上下堆叠，`max-w-xs mx-auto` 限制照片宽度
- [x] 2.4 实现照片渲染：`<img loading="lazy">` + `rounded-2xl shadow-lg aspect-square object-cover` + `onError` fallback（用户图标 SVG）
- [x] 2.5 实现品牌标签：渐变背景 badge（`from-blue-500 to-purple-500`）位于照片和简介下方居中
- [x] 2.6 添加亮色/暗色主题适配（标题、简介文字色）

## 3. 整合

- [x] 3.1 修改 `src/App.tsx`，在 ProjectSection 后引入 AboutSection
- [x] 3.2 运行 `npm run build`，确认 TypeScript 零错误，产物正常

## 4. 验证收尾

- [x] 4.1 运行 `npm run dev`，验证：双栏布局 + 照片占位 + 品牌标签 + 亮暗切换
- [x] 4.2 使用 Chrome DevTools 移动端模拟器验证单栏堆叠布局
- [x] 4.3 验证导航栏"联系我"链接点击后跳转到 `#about` 区域
