## Context

网站已部署 GitHub Pages，base path `/my-website/`。当前 `index.html` 只有基础 `<title>` 标签。搜索引擎爬虫（Googlebot）和社交平台（Twitter/Facebook）抓取时缺少元数据，分享链接时不会显示卡片预览。

## Goals / Non-Goals

**Goals:**
- 添加 `<meta name="description">` 和 Open Graph 标签
- 添加 `robots.txt` 允许爬虫索引
- 审查所有组件语义化 HTML
- 确保所有 `<img>` 有有意义的 `alt` 文本

**Non-Goals:**
- 不做 Sitemap、Google Analytics、PWA、多语言 SEO

## Decisions

### 1. Meta 标签方案

```html
<!-- SEO -->
<title>个人品牌站 - 张三 | 全栈开发工程师</title>
<meta name="description" content="...">
<meta name="robots" content="index, follow">

<!-- Open Graph (社交分享卡片) -->
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="/my-website/og-image.png">
<meta property="og:url" content="https://zhangmenghui.github.io/my-website/">
<meta property="og:type" content="website">

<!-- 结构化数据 (Schema.org Person) -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "张三",
  "jobTitle": "全栈开发工程师",
  "url": "https://zhangmenghui.github.io/my-website/"
}
</script>
```

### 2. robots.txt

```
User-agent: *
Allow: /
Sitemap: https://zhangmenghui.github.io/my-website/sitemap.xml
```

放在 `public/robots.txt`，Vite 构建时自动复制到 `dist/`。

### 3. 语义化审查清单

逐一检查每个组件：

| 组件 | 检查项 | 当前状态 |
|------|--------|---------|
| index.html | `<html lang>` | ✅ `zh-CN` |
| Navbar.tsx | `<nav>` 标签 | ✅ 已使用 `<nav>` |
| Hero.tsx | `<section>` 标签 | ✅ 已使用 `<section>` |
| Hero.tsx | ParticleCanvas alt | ✅ `aria-hidden="true"`（装饰性） |
| ProjectSection.tsx | `<section>` 标签 | ✅ 已使用 `<section>` |
| ProjectCard.tsx | `<article>` 标签 | ✅ 已使用 `<article>` |
| ProjectCard.tsx | img alt | ✅ `{project.name} 截图` |
| ProjectCard.tsx | GitHub 链接 rel | ✅ `rel="noopener noreferrer"` |

### 4. 现有问题修复

审查发现一个语义化问题需修复：
- `<h1>` 在 Hero.tsx（姓名）→ 保持，首页唯一 h1 合理
- 各 section 的 `<h2>` （"我的项目"等）→ 层级正确

## Risks / Trade-offs

| 风险 | 缓解 |
|------|------|
| GitHub Pages 无服务端，`meta` 标签对 SPA 无效 | 网站不是 SPA（无路由），所有内容在静态 HTML 中 |
| OG 图片路径需绝对 URL | 使用完整 `https://...` URL |

## Open Questions

- OG 图片：建议创建一张 1200x630 的预览图放在 `public/og-image.png`。
