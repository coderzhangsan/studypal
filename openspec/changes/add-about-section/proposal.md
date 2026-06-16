## Why

个人品牌站目前有 Hero（首屏印象）和 ProjectSection（作品展示），但缺少"关于我"——让访客了解我的背景、技能和个性。导航栏"联系我"链接仍指向空锚点，需要新增 section 承载个人介绍内容和品牌标签。

## What Changes

- 新增"关于我" Section，位于项目展示区下方，设置 `id="about"`，同时更新导航栏"联系我"链接指向 `#about`
- 左右双栏布局：左侧展示个人照片（`<img loading="lazy">`），右侧展示 3 段个人简介文字
- 底部展示品牌标签"赋范空间"，以视觉标签形式呈现
- 个人简介数据从 `src/data/profile.ts` 扩展读取（新增 `about` 字段）
- `App.tsx` 引入 AboutSection 组件
- 导航栏"联系我"链接从 `#contact` 改为 `#about`

## Capabilities

### New Capabilities

- `about-section`: 关于我区域，左右双栏（照片 + 3 段简介），品牌标签，亮/暗主题适配

### Modified Capabilities

- `navigation`: 导航栏"联系我"链接目标从 `#contact` 改为 `#about`（更新 `navigation.ts`）

## Impact

- **新增** `src/components/AboutSection.tsx` — 关于我组件
- **修改** `src/data/profile.ts` — 新增 `about` 字段（3 段文字）+ `photo` 字段 + `brandTag` 字段
- **修改** `src/data/navigation.ts` — "联系我" href 从 `#contact` 改为 `#about`
- **修改** `src/App.tsx` — 引入 AboutSection
- **新增** `public/about-photo.jpg`（或 `.png`）— 个人照片占位图

## Out of Scope（严禁开发）

- 不做联系我的表单
- 不做照片轮播或多图切换
- 不做社交媒体链接列表
- 不做简历下载功能
