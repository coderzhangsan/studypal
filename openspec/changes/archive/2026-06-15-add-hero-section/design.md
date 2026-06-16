## Context

项目当前是 Vite + React 脚手架模板（`App.tsx` 中有计数器、文档链接等示例代码），尚未有任何业务组件。需要从零搭建 Hero Section 作为首页入口，同时建立主题切换的基础设施。技术栈为 React 19 + Vite 7 + TypeScript + Tailwind CSS v4，部署在 GitHub Pages（base path: `/my-website/`）。

## Goals / Non-Goals

**Goals:**
- 实现全屏 Hero Section，居中展示个人信息和 CTA 按钮
- 建立主题系统（亮色/暗色），跟随系统偏好 + localStorage 记忆
- CSS 渐变背景 + Canvas 静态粒子叠加，营造科技感
- 防止页面加载时的主题闪烁（FOUC）
- 所有样式使用 Tailwind CSS，不引入额外 CSS 文件

**Non-Goals:**
- 不做粒子动画（粒子为一次性静态渲染）
- 不做 CSS 渐变动画（渐变背景为静态）
- 不做导航栏、不做 Projects 区块
- 不做后端 API
- 不做响应式断点的像素级调优（Tailwind 默认断点即可覆盖主流设备）

## Decisions

### 1. 文件结构

```
src/
├── components/
│   ├── Hero.tsx              ← Hero 主组件（布局 + 内容）
│   └── ParticleCanvas.tsx    ← Canvas 粒子背景（独立组件，便于复用）
├── hooks/
│   └── useTheme.ts           ← 主题状态 Hook（后续可被其他组件复用）
├── data/
│   └── profile.ts            ← 个人信息配置（姓名、职业、介绍）
├── App.tsx                   ← 重写，引入 Hero
├── main.tsx                  ← 不变
└── index.css                 ← 全局样式（scroll-behavior、基础过渡）
```

**理由**：组件、Hook、数据分离，每个文件职责单一。`profile.ts` 作为内容配置独立文件，方便后续修改内容而不触碰组件逻辑。

### 2. 主题系统方案

**选择：`<html class="dark">` + localStorage + `prefers-color-scheme`**

```
优先级：localStorage["theme"] > prefers-color-scheme > 默认 light

┌──────────────────────────────────────────────────────┐
│  index.html <head>                                    │
│  ┌──────────────────────────────────────────────────┐ │
│  │  <script>                                         │ │
│  │    // 阻塞式执行，React 渲染前设置 dark class       │ │
│  │    const t = localStorage.getItem('theme');        │ │
│  │    if (t === 'dark' || (!t && matchMedia(...)))    │ │
│  │      document.documentElement.classList.add('dark')│ │
│  │  </script>                                        │ │
│  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘

useTheme Hook:
  - 读取当前 <html> 上的 dark class 状态
  - toggleTheme() → 切换 class + 写 localStorage
  - 后续可扩展到 React Context（当多个组件需要主题状态时）
```

**备选方案与舍弃理由**：
- ❌ React Context 直接管理主题初始状态 → 有 FOUC 风险，因为在 React hydrate 之前 `<html>` 上没有 class
- ❌ 仅跟随系统不提供切换 → 用户无法主动选择，体验差
- ✅ 阻塞式 script + Hook 组合 → 消除 FOUC，同时保持 React 内可切换

### 3. Canvas 粒子方案

**选择：离屏 Canvas + 单次渲染，无动画循环**

```
ParticleCanvas 组件：
  - 组件挂载时：
    1. 创建离屏 Canvas
    2. 随机生成 N 个粒子（位置、半径、透明度）
    3. 一次性绘制到主 Canvas
  - 组件卸载时：清理 Canvas 引用
  - 亮/暗切换时：重新渲染（destroy + re-render）
  - 窗口 resize 时：debounce 后重新渲染
  - 不做 requestAnimationFrame 动画循环（遵循 out-of-scope）
```

**备选方案与舍弃理由**：
- ❌ `requestAnimationFrame` 持续渲染 → 违反 out-of-scope，且增加功耗
- ❌ 纯 CSS `radial-gradient` 模拟粒子 → 效果不如 Canvas 灵活，难以控制粒子密度
- ✅ 单次 Canvas 渲染 → 性能最优，满足"静态粒子"约束，resize 时重新生成

### 4. 渐变背景方案

**选择：Tailwind CSS 渐变工具类 + `dark:` 变体**

亮色模式：
```
bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500
```

暗色模式：
```
dark:bg-gradient-to-br dark:from-blue-950 dark:via-purple-950 dark:to-cyan-950
```

层级关系：
```
┌────────────────────────────┐
│  渐变背景层 (z-0)           │  ← CSS background
│  ┌────────────────────────┐│
│  │ Canvas 粒子层 (z-10)   ││  ← 绝对定位叠加
│  └────────────────────────┘│
│  ┌────────────────────────┐│
│  │ 内容层 (z-20)          ││  ← 文字 + CTA 按钮
│  └────────────────────────┘│
└────────────────────────────┘
```

### 5. 个人信息数据

`src/data/profile.ts`:
```typescript
export const profile = {
  name: '张三',
  title: '全栈开发工程师',
  intro: '热爱构建优雅的数字体验',
  cta: {
    text: '查看我的项目',
    href: '#projects',
  },
}
```

组件通过 `import { profile }` 引用，不做 props 传递（内容数据不是组件状态）。

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| Canvas 粒子在亮/暗模式切换时需重建，可能有短暂空白 | 用户体验 | destroy + re-render 在同一帧内完成，用户无感 |
| Tailwind v4 的 `dark:` 变体行为与 v3 一致，但 v4 API 仍在演进 | 未来升级可能 breaking | 锁定 `tailwindcss` v4.3.1 版本 |
| `index.html` 中的 FOUC 防护脚本是阻塞的 | 首屏渲染延迟 ~1ms | 脚本体积极小（< 200 bytes），影响可忽略 |
| 个人信息硬编码在 `profile.ts` 中 | 后续如需 CMS 需重构 | 数据结构简单，重构成本极低（替换 import 源） |
| `100vh` 在 iOS Safari 上有视口问题 | 移动端内容被底部工具栏遮挡 | 使用 `min-h-dvh`（动态视口高度），Tailwind v4 支持 |

## Open Questions

- 粒子数量、颜色、密度：需要实际渲染后根据视觉效果微调。建议初始值：150 个粒子，半径 1-3px，透明度 0.1-0.4
- 主题切换按钮的位置：本次不做切换按钮（仅跟随系统），按钮在后续"导航栏"变更中实现
