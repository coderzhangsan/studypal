## Context

当前网站仅有 Hero Section，`App.tsx` 直接渲染 `<Hero />`。主题系统（`useTheme`）和配置文件（`profile.ts`）已建立。现在需要添加固定顶部导航栏，作为后续更多 section（Projects、Contact）的导航骨架。

## Goals / Non-Goals

**Goals:**
- 实现固定顶部导航栏，滚动时始终可见
- 左侧显示姓名（从 `profile.ts` 读取），右侧显示"首页/项目/联系我"三个链接
- 点击链接平滑滚动到对应 section
- 滚动后导航栏背景模糊（`backdrop-filter: blur`），增强科技感
- 适配亮色/暗色主题
- 锚点目标不被 fixed navbar 遮挡（`scroll-margin-top`）

**Non-Goals:**
- 不做移动端汉堡菜单（后续变更实现）
- 不做搜索、多级下拉菜单、登录注册
- 不做滚动高亮当前 section 的 active 状态（后续变更实现）

## Decisions

### 1. 组件结构

```
App.tsx
├── Navbar.tsx      ← 固定顶部 (z-50)
├── Hero.tsx        ← 已有，新增 id="hero"
├── (Projects)      ← 后续，预留 id="projects"
└── (Contact)       ← 后续，预留 id="contact"
```

### 2. 导航栏布局方案

**选择：CSS `position: fixed` + `backdrop-filter: blur`**

```
┌──────────────────────────────────────────────────────────┐
│  Navbar (fixed top-0 z-50 w-full)                        │
│  ┌────────────────────┬───────────────────────────────┐  │
│  │ 姓名 (左侧)         │  首页 | 项目 | 联系我 (右侧)    │  │
│  └────────────────────┴───────────────────────────────┘  │
├──────────────────────────────────────────────────────────┤
│  初始状态: bg-transparent                                 │
│  滚动后: bg-white/80 dark:bg-gray-900/80 + backdrop-blur │
└──────────────────────────────────────────────────────────┘
```

**背景模糊切换**：通过 React state + `scroll` 事件监听。滚动超过 50px 时添加模糊类名。

**备选方案与舍弃理由**：
- ❌ `position: sticky` → 在 body 层级无法 sticky，需要一个滚动容器，改动大
- ❌ CSS `animation-timeline: scroll()` → 浏览器兼容性差（仅 Chrome/Edge 支持）
- ✅ `position: fixed` + JS scroll 事件 → 兼容性好，实现简单

### 3. 导航链接数据

抽取到 `src/data/navigation.ts`：

```typescript
export const navLinks = [
  { label: '首页', href: '#hero' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
];
```

Hero 中的 CTA 按钮也使用 `#projects`（已有），保持一致。

### 4. 锚点遮挡处理

固定导航栏约 64px 高。所有 section 目标需添加 `scroll-margin-top`：

```css
/* src/index.css */
[id] {
  scroll-margin-top: 4rem; /* 64px，等于 navbar 高度 */
}
```

使用 `[id]` 选择器统一处理，后续新增 section 无需逐个添加。

### 5. 滚动事件性能

`scroll` 事件使用 `passive` 监听 + `requestAnimationFrame` 节流，避免阻塞主线程。

```typescript
useEffect(() => {
  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 6. 主题适配

Navbar 复用已有的 `useTheme` Hook（不做主题切换按钮——切换按钮后续放在 Navbar 中单独实现）。背景模糊颜色使用 Tailwind dark: 变体：

- 亮色：`bg-white/80 backdrop-blur-md`
- 暗色：`dark:bg-gray-900/80 dark:backdrop-blur-md`

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|---------|
| `scroll-margin-top` 使用 `[id]` 选择器可能影响第三方嵌入的带 id 元素 | 极低 | 网站为纯自主开发，无第三方嵌入 |
| 移动端小屏上导航链接可能折行 | 显示不美观 | 使用 `sm:` 断点控制字号，<640px 缩小间距 |
| `backdrop-filter` 在旧浏览器不支持 | 降级为纯色背景 | Tailwind `bg-white/80` 提供 fallback，旧浏览器只是没有模糊效果 |
| 导航栏占 64px 高度，移动端 + iOS Safari 可能叠加 toolbar | Hero 首屏可见区域减少 | 使用 `min-h-dvh` 时，导航高度是视口内的一部分，首屏内容仍然完整可见 |

## Open Questions

- 主题切换按钮：本次不放在 Navbar 中。后续是否需要加在 Navbar 右侧？
- 移动端汉堡菜单：后续单独变更实现
