## Why

网站目前缺少基础的 SEO 元数据和爬虫策略文件，搜索引擎无法正确索引和展示网站内容。同时部分 HTML 标签使用可以更语义化（如 `role` 属性、`alt` 文本等），影响可访问性和 SEO 评分。网站已经具备完整的内容结构，现在需要补齐 SEO 基础设施。

## What Changes

- 为 `index.html` 添加 SEO 元标签：`<meta name="description">`、Open Graph 标签（`og:title`/`og:description`/`og:image`）、结构化数据支持
- 添加 `public/robots.txt`，允许所有爬虫索引（`Allow: /`）
- 审查并修复现有组件的语义化问题：确保所有 `<img>` 有有意义的 `alt` 文本、section 层级正确、`aria` 属性到位
- 在 `index.html` 中添加 `<meta name="robots">` 标签作为双重保障

## Capabilities

### New Capabilities

- `seo`: 搜索引擎优化基础设施，包括 meta 标签、Open Graph、结构化数据、robots.txt、语义化 HTML 审查

### Modified Capabilities

（无 —— 现有 spec 行为不变，仅增强 HTML 语义属性）

## Impact

- **修改** `index.html` — 添加 `<meta name="description">`、OG 标签、结构化数据 `<script>`
- **新增** `public/robots.txt` — 爬虫策略文件
- **审查** 所有组件文件语义化（可能小幅修改 alt、aria 属性）
- **修改** `src/components/Hero.tsx` — 如有语义化问题则修复
- **修改** `src/components/Navbar.tsx` — 如有语义化问题则修复
- **修改** `src/components/ProjectCard.tsx` — 如有语义化问题则修复
- **修改** `src/components/ProjectSection.tsx` — 如有语义化问题则修复

## Out of Scope（严禁开发）

- 不做 Sitemap 生成
- 不做 Google Analytics 集成
- 不做 SEO 性能监控/PWA
- 不做多语言 SEO
