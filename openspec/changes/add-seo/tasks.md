## 1. Meta 标签与结构化数据

- [x] 1.1 更新 `index.html` 的 `<title>`（含姓名和职业关键词）
- [x] 1.2 在 `index.html` 中添加 `<meta name="description">` 和 `<meta name="robots">`
- [x] 1.3 在 `index.html` 中添加 Open Graph 标签（og:title、og:description、og:image、og:url、og:type）
- [x] 1.4 在 `index.html` 中添加 Schema.org Person 结构化数据（`<script type="application/ld+json">`）

## 2. 爬虫策略文件

- [x] 2.1 创建 `public/robots.txt`，允许所有爬虫索引
- [x] 2.2 创建 `public/og-image.svg` OG 预览图占位（1200x630，后续可替换为真实截图）

## 3. 语义化审查与修复

- [x] 3.1 审查所有组件：确认 `<nav>`/`<section>`/`<article>` 语义标签 + `alt` 文本 + `rel` 属性 + `aria` 属性均正确
- [x] 3.2 修复发现的语义化问题（如有）

## 4. 验证

- [x] 4.1 运行 `npm run build`，确认构建正常，`dist/robots.txt` 正确输出
- [x] 4.2 使用浏览器 DevTools 检查 `<head>` 中 meta 标签完整性
