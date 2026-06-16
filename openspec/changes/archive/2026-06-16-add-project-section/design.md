## Context

当前网站有 Hero + Navbar，CTA 按钮和导航栏"项目"链接均指向 `#projects`，但目标区块不存在。`scroll-margin-top: 4rem` 已全局生效，`[id]` 选择器自动覆盖新增的 section。现在需要实现项目展示区，让 `#projects` 锚点落地的同时展示个人作品。

## Goals / Non-Goals

**Goals:**
- 在 Hero 下方新增项目展示 Section，`id="projects"`
- 卡片式网格布局：桌面 3 列 → 平板 2 列 → 手机 1 列
- 每个卡片包含截图、名称、简介、GitHub 链接
- 至少 4 个项目（数据从 `projects.ts` 配置）
- 鼠标悬浮微特效：`hover:scale-105` + 阴影提升
- 所有截图使用 `<img loading="lazy">` 懒加载
- 适配亮色/暗色模式

**Non-Goals:**
- 不做项目详情页、搜索/筛选、分页
- 不做卡片入场动画

## Decisions

### 1. 组件拆分

```
ProjectSection.tsx    ← 外层容器（id="projects" + 标题 + 网格布局）
  └── ProjectCard.tsx  ← 单个卡片（截图 + 信息 + GitHub 链接）
```

理由：卡片逻辑独立（图片加载状态、hover 效果），拆分为独立组件便于维护和测试。

### 2. 数据模型

`src/data/projects.ts`:
```typescript
export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;       // 截图路径，放在 src/assets/ 或 public/
  githubUrl: string;
}

export const projects: Project[] = [
  { id: 'proj-1', name: '...', description: '...', image: '...', githubUrl: 'https://github.com/...' },
  // 至少 4 个
];
```

### 3. 卡片布局

```
┌────────────────────────────────────────────────────────┐
│  <section id="projects" class="py-20 px-4">             │
│                                                        │
│  <h2> 我的项目 </h2>                                    │
│                                                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ 截图      │  │ 截图      │  │ 截图      │             │
│  │ 名称      │  │ 名称      │  │ 名称      │             │
│  │ 简介      │  │ 简介      │  │ 简介      │             │
│  │ GitHub →  │  │ GitHub →  │  │ GitHub →  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                        │
│  响应式：grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3│
└────────────────────────────────────────────────────────┘
```

### 4. Hover 微特效

```css
/* 使用 Tailwind 工具类 */
class="transition-transform duration-300 hover:scale-105 hover:shadow-xl"
```

不做复杂动画（无入场动画、无粒子效果），满足"微特效"即可。

### 5. 图片懒加载

所有截图使用原生 `loading="lazy"` 属性，符合 config.yaml 性能要求。

### 6. 主题适配

| 元素 | 亮色 | 暗色 |
|------|------|------|
| 卡片背景 | `bg-white` | `dark:bg-gray-800` |
| 卡片边框 | `border-gray-200` | `dark:border-gray-700` |
| 标题文字 | `text-gray-900` | `dark:text-gray-100` |
| 简介文字 | `text-gray-600` | `dark:text-gray-400` |
| GitHub 链接 | `text-blue-600` | `dark:text-cyan-400` |

## Risks / Trade-offs

| 风险 | 缓解 |
|------|------|
| 截图文件过大影响首屏 | 使用 `loading="lazy"`，首屏仅加载 Hero，卡片图片在滚动到视口附近时才加载 |
| 4 个项目不足以填满 3 列时视觉不均衡 | 最后一排 1-2 个卡片居中或靠左，使用 CSS Grid 的 `auto-fill` 或接受不完美末尾排 |
| 项目图片缺失时卡片破损 | `<img>` 使用 `onError` fallback 显示占位图（纯色 div + 项目名称首字母） |
| GitHub 链接无法访问 | 正常渲染链接，用户点击后由浏览器处理 404 |

## Open Questions

- 截图文件统一放在 `public/projects/` 还是 `src/assets/projects/`？建议 `public/projects/`，路径简洁且支持运行时访问。
