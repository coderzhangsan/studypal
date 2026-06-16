# Hero Section

## Purpose

首页全屏 Hero 区域，展示个人信息、CTA 按钮，使用 CSS 渐变 + Canvas 粒子背景。

## Requirements

### Requirement: Hero Section 全屏展示

系统 SHALL 渲染一个占据视口全高的 Hero Section，内容垂直水平居中。

#### Scenario: 桌面端正常渲染

- **GIVEN** 用户访问首页
- **WHEN** 页面加载完成
- **THEN** Hero Section 占据视口 100% 高度（`min-h-dvh`）
- **AND** 姓名、职业、一句话介绍垂直排列居中显示
- **AND** CTA 按钮"查看我的项目"在介绍文字下方显示

#### Scenario: 移动端视口高度适配

- **GIVEN** 用户在 iOS Safari 移动端访问首页
- **WHEN** 页面加载完成，浏览器底部工具栏可见
- **THEN** Hero Section 使用动态视口高度（`dvh`），内容不被工具栏遮挡
- **AND** 内容在移动端视口中完整可见，无需滚动

### Requirement: Hero Section 内容展示

系统 SHALL 从 `src/data/profile.ts` 读取个人信息并在 Hero Section 中展示。

#### Scenario: 内容正确渲染

- **GIVEN** `profile.ts` 中定义了 name、title、intro 字段
- **WHEN** Hero 组件挂载
- **THEN** 姓名渲染为 `<h1>` 元素
- **AND** 职业渲染为 `<h2>` 元素
- **AND** 一句话介绍渲染为 `<p>` 元素
- **AND** 所有文本内容与 `profile.ts` 中的值一致

#### Scenario: 内容字段超长时的折行

- **GIVEN** `profile.ts` 中 name 字段为 50 个中文字符的超长文本
- **WHEN** Hero 组件在 375px 宽度的移动端视口渲染
- **THEN** 姓名文本自动折行，不溢出视口
- **AND** 文本使用 `text-balance` 确保折行位置合理

### Requirement: CTA 按钮锚点跳转

系统 SHALL 渲染 CTA 按钮，点击后平滑滚动到 `#projects` 区域。

#### Scenario: 点击 CTA 按钮跳转

- **GIVEN** 页面上存在 `id="projects"` 的区块
- **WHEN** 用户点击"查看我的项目"按钮
- **THEN** 页面平滑滚动到 `#projects` 区块位置
- **AND** 浏览器 URL 更新为 `/#projects`（或 `base-path/#projects`）

#### Scenario: 目标锚点不存在时的降级行为

- **GIVEN** 页面上不存在 `id="projects"` 的区块
- **WHEN** 用户点击"查看我的项目"按钮
- **THEN** 页面不报错，保持在当前位置
- **AND** 浏览器 URL 仍更新为 `/#projects`（标准锚点行为）

### Requirement: CSS 渐变背景

系统 SHALL 使用 CSS 渐变作为 Hero Section 的背景层，亮色与暗色模式下使用不同配色。

#### Scenario: 亮色模式渐变

- **GIVEN** 当前主题为亮色模式
- **WHEN** Hero Section 渲染
- **THEN** 背景显示蓝→紫→青方向渐变（from-blue-500 via-purple-500 to-cyan-500）

#### Scenario: 暗色模式渐变

- **GIVEN** 当前主题为暗色模式
- **WHEN** Hero Section 渲染
- **THEN** 背景显示深色调蓝→紫→青渐变（from-blue-950 via-purple-950 to-cyan-950）

### Requirement: Canvas 粒子背景

系统 SHALL 在渐变背景之上叠加一层 Canvas 静态粒子，增加科技感。

#### Scenario: 粒子初始渲染

- **GIVEN** Hero Section 挂载
- **WHEN** ParticleCanvas 组件完成首次渲染
- **THEN** Canvas 上显示随机分布的粒子点（默认 150 个）
- **AND** 粒子颜色与当前主题协调（暗色模式亮色粒子，亮色模式暗色粒子）
- **AND** 粒子无移动动画（静态渲染）

#### Scenario: 主题切换时粒子重建

- **GIVEN** 用户切换亮色/暗色模式
- **WHEN** ParticleCanvas 检测到主题变化
- **THEN** Canvas 销毁旧粒子，使用新主题配色重新渲染
- **AND** 重建过程在同一帧内完成，用户无感知

#### Scenario: 窗口尺寸变化时粒子重建

- **GIVEN** 用户在桌面端调整浏览器窗口大小
- **WHEN** 窗口 resize 事件触发（debounce 200ms 后）
- **THEN** Canvas 尺寸更新为新的容器尺寸
- **AND** 粒子重新随机分布，适配新画布

#### Scenario: Canvas 组件卸载时资源释放

- **GIVEN** ParticleCanvas 组件已挂载
- **WHEN** 组件因路由切换或其他原因卸载
- **THEN** Canvas 引用被清空，无内存泄漏

### Requirement: Hero Section 锚点标识

系统 SHALL 在 Hero Section 上设置 `id="hero"`，作为导航栏"首页"链接的锚点目标。

#### Scenario: 导航栏点击"首页"跳转到 Hero

- **GIVEN** 用户已滚动到页面中部
- **WHEN** 用户点击导航栏中的"首页"链接
- **THEN** 页面平滑滚动到 Hero Section 顶部
- **AND** Hero Section 顶部不被固定导航栏遮挡

### Requirement: Section 锚点防遮挡

系统 SHALL 为所有 section 目标添加 `scroll-margin-top`，确保锚点跳转后内容不被固定导航栏遮挡。

#### Scenario: CTA 按钮跳转不被导航栏遮挡

- **GIVEN** 页面上存在 `id="projects"` 的区块
- **WHEN** 用户点击 Hero 中的 CTA 按钮"查看我的项目"
- **THEN** 页面平滑滚动到 `#projects` 区块
- **AND** 该区块顶部距视口顶部保留 64px 间距（导航栏高度），内容不被遮挡

#### Scenario: 无固定导航栏时的兼容性

- **GIVEN** 页面不存在固定导航栏（scroll-margin-top 值仍生效）
- **WHEN** 用户点击任意锚点链接
- **THEN** 跳转行为正常，额外的 margin 不影响视觉效果
