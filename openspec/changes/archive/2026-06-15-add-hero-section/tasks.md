## 1. 基础设施搭建

- [x] 1.1 删除 `src/App.css` 文件
- [x] 1.2 在 `index.html` 的 `<head>` 中添加 FOUC 防护脚本（< 200 bytes 阻塞式 script，读取 localStorage 和系统偏好，提前设置 dark class）
- [x] 1.3 更新 `index.html` 的 `<html lang="en">` 为 `<html lang="zh-CN">`，`<title>` 改为"个人品牌站"
- [x] 1.4 在 `src/index.css` 中添加 `html { scroll-behavior: smooth; }` 全局样式
- [x] 1.5 创建 `src/data/profile.ts`，导出 profile 对象（name、title、intro、cta.text、cta.href）

## 2. 主题系统

- [x] 2.1 创建 `src/hooks/useTheme.ts`，实现主题状态读取和 `toggleTheme` 方法
- [x] 2.2 在 `useTheme` 中实现：读取 `<html>` 上 dark class 判断当前主题，`toggleTheme` 切换 class 并写入 localStorage
- [ ] 2.3 验证 FOUC 防护：手动清除 localStorage，切换系统偏好，刷新页面确认无闪烁（待 Hero 组件集成后验证）

## 3. Hero 组件

- [x] 3.1 创建 `src/components/ParticleCanvas.tsx`，实现 Canvas 静态粒子（150 个粒子，随机位置/半径/透明度，主题切换时重建，resize 时重建）
- [x] 3.2 创建 `src/components/Hero.tsx`，实现全屏布局（`min-h-dvh`，flex 居中，渐变背景 + ParticleCanvas + 内容层三段式层叠）
- [x] 3.3 在 Hero 中引入 `profile.ts` 数据，渲染姓名（`<h1>`）、职业（`<h2>`）、介绍（`<p>`）、CTA 按钮（`<a href="#projects">`）
- [x] 3.4 为亮色/暗色模式分别设置渐变背景（亮色: blue-500→purple-500→cyan-500，暗色: blue-950→purple-950→cyan-950）

## 4. 整合与验证

- [x] 4.1 重写 `src/App.tsx`，移除模板代码，引入 Hero 组件
- [ ] 4.2 运行 `npm run dev`，验证 Hero 在桌面端亮色/暗色模式下正常渲染（待用户手动验证）
- [ ] 4.3 使用 Chrome DevTools 移动端模拟器（iPhone SE、iPhone 14 Pro Max），验证移动端视口适配（待用户手动验证）
- [x] 4.4 运行 `npm run build`，确认构建无 TypeScript 错误，产物正常

## 5. 收尾

- [x] 5.1 删除 `src/assets/` 中不再使用的脚手架资源（react.svg、vite.svg、hero.png 等）
- [ ] 5.2 检查无 console 报错，首屏无主题闪烁（待用户手动验证）
