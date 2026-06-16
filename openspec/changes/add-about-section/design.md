## Context

当前网站有 Hero + ProjectSection + 固定导航栏。导航栏"联系我"链接指向 `#contact`（空锚点）。现在需要新增"关于我" Section，将导航栏链接指向 `#about`，同时展示个人照片、简介和品牌标签。

## Goals / Non-Goals

**Goals:**
- 在项目展示区下方新增"关于我" Section，`id="about"`
- 左右双栏布局：左侧个人照片 + 右侧 3 段简介
- 底部品牌标签"赋范空间"
- 导航栏"联系我"链接更新为 `#about`
- 适配亮色/暗色模式

**Non-Goals:**
- 不做联系我表单、照片轮播、社交媒体列表、简历下载

## Decisions

### 1. 数据扩展

扩展现有 `profile.ts`，新增 `about` 和 `photo` 和 `brandTag` 字段：

```typescript
export const profile = {
  name: '张三',
  title: '全栈开发工程师',
  intro: '热爱构建优雅的数字体验',
  photo: '/about-photo.jpg',        // 新增：个人照片路径
  about: [                          // 新增：3段简介
    '第一段：背景介绍...',
    '第二段：技术栈与兴趣...',
    '第三段：个人理念...',
  ],
  brandTag: '赋范空间',              // 新增：品牌标签
  cta: { text: '查看我的项目', href: '#projects' },
} as const;
```

### 2. 布局方案

```
┌─────────────────────────────────────────────────────┐
│  <section id="about" class="py-20">                  │
│                                                     │
│  <h2> 关于我 </h2>                                   │
│                                                     │
│  ┌──────────────────┬─────────────────────────────┐ │
│  │                  │                             │ │
│  │   [个人照片]      │  段落1：背景介绍              │ │
│  │   圆角+阴影       │  段落2：技术栈                │ │
│  │                  │  段落3：个人理念               │ │
│  │                  │                             │ │
│  └──────────────────┴─────────────────────────────┘ │
│                                                     │
│  ┌─────────────────────────────────────────────────┐│
│  │  [# 赋范空间 #]  品牌标签（badge 样式）           ││
│  └─────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘

响应式：
  桌面端：grid-cols-[320px_1fr] → 左侧固定宽 + 右侧自适应
  移动端：flex flex-col → 照片在上 + 文字在下（居中）
```

### 3. 照片样式

- 使用 `rounded-2xl shadow-lg` 圆角阴影
- 宽高比 `aspect-square`（1:1 正方形）
- `object-cover` 裁剪
- `loading="lazy"` 懒加载
- `onError` fallback：显示用户图标 SVG

### 4. 品牌标签

"赋范空间"使用 `<span>` 包裹，Tailwind badge 样式：
- `inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium`
- 标签有微弱的 `shadow` 效果

### 5. 主题适配

| 元素 | 亮色 | 暗色 |
|------|------|------|
| 标题 | `text-gray-900` | `dark:text-gray-100` |
| 简介文字 | `text-gray-700` | `dark:text-gray-300` |
| 标签 | 渐变（不变） | 渐变（不变，彩色标签在两模式下都好看） |

## Risks / Trade-offs

| 风险 | 缓解 |
|------|------|
| 照片文件较大 | `loading="lazy"` 懒加载，不影响首屏 |
| 照片加载失败 | `onError` fallback → SVG 用户图标 |
| 移动端照片过大 | 使用 `max-w-xs mx-auto` 限制移动端照片宽度 |
| 导航链接 `#contact`→`#about` 后旧收藏夹/链接失效 | `#contact` 从未对应实际内容，不影响 |

## Open Questions

- 照片文件路径：建议放在 `public/about-photo.jpg`，运行时访问路径简洁。
