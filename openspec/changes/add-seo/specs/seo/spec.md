## ADDED Requirements

### Requirement: SEO Meta 标签

系统 SHALL 在 `index.html` 的 `<head>` 中包含 SEO 必需的 meta 标签。

#### Scenario: 搜索引擎抓取时有 title 和 description

- **GIVEN** 搜索引擎爬虫访问首页
- **WHEN** 爬虫解析 `<head>` 内容
- **THEN** `<title>` 包含"个人品牌站"和姓名
- **AND** `<meta name="description">` 包含网站描述文字
- **AND** `<meta name="robots" content="index, follow">` 允许索引

#### Scenario: 社交平台分享时显示卡片预览

- **GIVEN** 用户在微信/Twitter/Facebook 分享网站链接
- **WHEN** 社交平台抓取 Open Graph 标签
- **THEN** `og:title` 显示网站标题
- **AND** `og:description` 显示网站描述
- **AND** `og:image` 显示预览图路径

### Requirement: 结构化数据

系统 SHALL 在 `index.html` 中包含 Schema.org Person 结构化数据。

#### Scenario: 搜索引擎解析结构化数据

- **GIVEN** 搜索引擎爬虫访问首页
- **WHEN** 爬虫解析 `<script type="application/ld+json">`
- **THEN** 结构化数据包含 `@type: Person`
- **AND** 包含 `name`、`jobTitle`、`url` 字段

### Requirement: robots.txt 爬虫策略

系统 SHALL 在网站根目录提供 `robots.txt` 文件，允许搜索引擎爬虫索引。

#### Scenario: Googlebot 读取 robots.txt

- **GIVEN** Googlebot 访问 `/robots.txt`
- **WHEN** 爬虫读取文件内容
- **THEN** 文件包含 `User-agent: *`
- **AND** 文件包含 `Allow: /`
- **AND** 响应状态码为 200

#### Scenario: robots.txt 不存在时的降级

- **GIVEN** 部署时 `robots.txt` 文件缺失
- **WHEN** 爬虫访问 `/robots.txt`
- **THEN** 返回 404（浏览器默认行为）
- **AND** 爬虫仍可正常索引页面（爬虫默认允许索引）

### Requirement: 语义化 HTML

系统 SHALL 使用语义化 HTML 标签构建页面结构。

#### Scenario: 页面结构语义正确

- **GIVEN** 首页完整渲染
- **WHEN** 无障碍工具或搜索引擎解析页面结构
- **THEN** 导航栏使用 `<nav>` 标签
- **AND** 所有 section 使用 `<section>` 标签
- **AND** 项目卡片使用 `<article>` 标签
- **AND** 所有 `<img>` 有有意义的 `alt` 属性（装饰性图片使用 `aria-hidden="true"`）
