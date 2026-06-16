# Project Section

## Purpose

项目展示区，位于 Hero 下方，卡片式网格布局展示个人作品，支持锚点跳转和亮暗主题适配。

## Requirements

### Requirement: 项目展示区布局

系统 SHALL 在 Hero Section 下方渲染项目展示区，`id="projects"`，作为 CTA 按钮和导航栏"项目"链接的锚点目标。

#### Scenario: 桌面端网格布局

- **GIVEN** 用户访问首页
- **WHEN** 页面向下滚动到项目展示区
- **THEN** 项目卡片以 3 列网格布局排列（`lg:grid-cols-3`）
- **AND** 卡片之间间距均匀（`gap-6` 或 `gap-8`）

#### Scenario: 移动端单列布局

- **GIVEN** 用户使用手机（< 768px 宽）访问首页
- **WHEN** 页面向下滚动到项目展示区
- **THEN** 项目卡片以单列布局排列（`grid-cols-1`）

#### Scenario: 至少 4 个项目

- **GIVEN** `projects.ts` 中配置了至少 4 个项目
- **WHEN** 项目展示区渲染
- **THEN** 显示至少 4 张项目卡片
- **AND** 每张卡片的名称、简介、GitHub 链接与数据一致

### Requirement: 项目卡片内容

系统 SHALL 在每张项目卡片中展示项目截图、名称、一句话简介、GitHub 链接。

#### Scenario: 完整卡片渲染

- **GIVEN** 项目数据包含 name、description、image、githubUrl 字段
- **WHEN** 卡片组件渲染
- **THEN** 项目截图为 `<img>` 元素，使用 `loading="lazy"` 懒加载
- **AND** 项目名称渲染为 `<h3>` 元素
- **AND** 项目简介渲染为 `<p>` 元素
- **AND** GitHub 链接渲染为 `<a>` 元素，`target="_blank"` 新标签页打开

#### Scenario: 项目截图加载失败时的降级

- **GIVEN** 项目截图的图片文件不存在或加载失败
- **WHEN** `<img>` 触发 `onError` 事件
- **THEN** 显示占位区域（纯色背景 + 项目名称首字母），而非破损图片图标
- **AND** 其他卡片不受影响，正常显示

#### Scenario: GitHub 链接不可访问时

- **GIVEN** 项目的 GitHub 链接指向不存在或无法访问的 URL
- **WHEN** 用户点击 GitHub 链接
- **THEN** 链接正常打开新标签页（浏览器处理 404），卡片本身不报错

### Requirement: 卡片悬浮微特效

系统 SHALL 在鼠标悬浮时对项目卡片应用缩放和阴影变化效果。

#### Scenario: 鼠标悬浮卡片

- **GIVEN** 用户使用桌面端鼠标
- **WHEN** 鼠标指针移到项目卡片上
- **THEN** 卡片放大至 1.05 倍（`hover:scale-105`）
- **AND** 卡片阴影加深（`hover:shadow-xl`）
- **AND** 过渡动画持续 300ms（`transition-transform duration-300`）

#### Scenario: 触摸设备上无 hover 效果

- **GIVEN** 用户使用触摸屏设备（无 hover 能力）
- **WHEN** 手指点击卡片
- **THEN** 不触发 `hover:scale-105` 缩放效果
- **AND** 卡片正常显示静态样式

### Requirement: 主题适配

系统 SHALL 在亮色和暗色模式下为项目卡片和展示区渲染不同配色。

#### Scenario: 亮色模式卡片

- **GIVEN** 当前为亮色模式
- **WHEN** 项目展示区渲染
- **THEN** 卡片背景为白色（`bg-white`）
- **AND** 文字为深色（名称 `text-gray-900`，简介 `text-gray-600`）

#### Scenario: 暗色模式卡片

- **GIVEN** 当前为暗色模式
- **WHEN** 项目展示区渲染
- **THEN** 卡片背景为深灰（`dark:bg-gray-800`）
- **AND** 文字为浅色（名称 `dark:text-gray-100`，简介 `dark:text-gray-400`）
