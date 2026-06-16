## 1. 基础设施

- [x] 1.1 创建 `src/data/navigation.ts`，导出 `navLinks` 数组（首页 `#hero`、项目 `#projects`、联系我 `#contact`）
- [x] 1.2 在 `src/index.css` 中为所有 `[id]` 元素添加 `scroll-margin-top: 4rem`（64px = fixed navbar 高度）

## 2. Navbar 组件

- [x] 2.1 创建 `src/components/Navbar.tsx`，实现 fixed 定位布局（左侧姓名从 profile 读取，右侧渲染 navLinks）
- [x] 2.2 实现滚动背景模糊：监听 `scroll` 事件（passive + rAF 节流），`scrollY > 50` 时切换 bg-transparent → bg-white/80 dark:bg-gray-900/80 + backdrop-blur-md
- [x] 2.3 为 Navbar 适配亮色/暗色模式配色（文字 `text-gray-900 dark:text-gray-100`，hover 下划线效果）

## 3. 整合锚点

- [x] 3.1 在 `src/components/Hero.tsx` 的 `<section>` 上添加 `id="hero"`
- [x] 3.2 修改 `src/App.tsx`，在 Hero 上方引入 Navbar 组件
- [x] 3.3 运行 `npm run build`，确认 TypeScript 零错误，产物正常

## 4. 验证收尾

- [x] 4.1 运行 `npm run dev`，验证：导航栏固定 + 点击链接平滑跳转 + 滚动后背景模糊 + 亮暗切换（dev server 已启动: http://localhost:5176/）
- [ ] 4.2 使用 Chrome DevTools 移动端模拟器验证导航栏在小屏上的显示效果（待用户手动验证）
