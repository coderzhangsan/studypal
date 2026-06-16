# Navigation

## Purpose

固定顶部导航栏，提供站内区块跳转，滚动时背景模糊增强科技感。

## Requirements

### Requirement: 导航栏固定定位

系统 SHALL 在页面顶部渲染一个固定导航栏，滚动时始终可见。

#### Scenario: 页面加载时导航栏显示

- **GIVEN** 用户访问首页
- **WHEN** 页面加载完成
- **THEN** 导航栏固定在视口顶部（`position: fixed; top: 0`）
- **AND** 导航栏左侧显示姓名（从 `profile.ts` 读取）
- **AND** 导航栏右侧显示"首页"、"项目"、"联系我"三个链接
- **AND** 导航栏高度为 64px（`h-16`）

#### Scenario: 页面滚动时导航栏保持固定

- **GIVEN** 用户向下滚动页面超过 200px
- **WHEN** 页面滚动
- **THEN** 导航栏始终固定在视口顶部，不随页面滚动消失

### Requirement: 导航栏背景模糊

系统 SHALL 在页面滚动超过阈值后为导航栏添加背景模糊效果。

#### Scenario: 滚动超过阈值时显示模糊背景

- **GIVEN** 页面处于顶部（`scrollY = 0`）
- **WHEN** 用户向下滚动超过 50px
- **THEN** 导航栏背景从透明切换为半透明（`bg-white/80`）+ 模糊效果（`backdrop-blur-md`）
- **AND** 暗色模式下背景为 `dark:bg-gray-900/80`

#### Scenario: 回到顶部时模糊背景消失

- **GIVEN** 页面已向下滚动（`scrollY > 50px`），导航栏有模糊背景
- **WHEN** 用户滚动回顶部（`scrollY = 0`）
- **THEN** 导航栏背景恢复透明（`bg-transparent`）
- **AND** 模糊效果移除

#### Scenario: 降级浏览器不支持 backdrop-filter

- **GIVEN** 用户浏览器不支持 `backdrop-filter` CSS 属性
- **WHEN** 页面滚动超过 50px
- **THEN** 导航栏仍显示纯色半透明背景（`bg-white/80` 或 `dark:bg-gray-900/80`）
- **AND** 导航栏内容清晰可读

### Requirement: 导航链接锚点跳转

系统 SHALL 支持点击导航链接平滑滚动到对应 section。

#### Scenario: 点击导航链接跳转

- **GIVEN** 页面上存在对应 `id` 的 section（如 `id="hero"`、`id="projects"`）
- **WHEN** 用户点击导航栏中的链接
- **THEN** 页面平滑滚动到目标 section（`scroll-behavior: smooth`）
- **AND** 目标 section 顶部不被固定导航栏遮挡（`scroll-margin-top`）

#### Scenario: 目标 section 不存在时的降级

- **GIVEN** 页面上不存在 `id="contact"` 的 section
- **WHEN** 用户点击"联系我"链接
- **THEN** 页面不报错，保持在当前位置
- **AND** 浏览器 URL 更新为 `/#contact`

### Requirement: 导航栏亮暗主题适配

系统 SHALL 在亮色和暗色模式下渲染不同的导航栏配色。

#### Scenario: 亮色模式下的导航栏

- **GIVEN** 当前为亮色模式
- **WHEN** 导航栏渲染（滚动 > 50px）
- **THEN** 背景为白色半透明（`bg-white/80`）
- **AND** 文字颜色为深色（`text-gray-900`）

#### Scenario: 暗色模式下的导航栏

- **GIVEN** 当前为暗色模式
- **WHEN** 导航栏渲染（滚动 > 50px）
- **THEN** 背景为深灰半透明（`dark:bg-gray-900/80`）
- **AND** 文字颜色为浅色（`dark:text-gray-100`）

### Requirement: 导航栏 Logo/姓名展示

系统 SHALL 在导航栏左侧展示个人姓名，作为可点击的站点 Logo 回首页。

#### Scenario: 点击姓名返回顶部

- **GIVEN** 用户已滚动到页面中部
- **WHEN** 用户点击导航栏左侧的姓名
- **THEN** 页面平滑滚动到顶部（`#hero` 或页面顶部）
- **AND** 导航栏背景模糊消失（回到顶部状态）
