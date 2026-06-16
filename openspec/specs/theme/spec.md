# Theme

## Purpose

管理亮色/暗色主题切换，支持系统偏好检测、localStorage 记忆、FOUC 防护。

## Requirements

### Requirement: 系统偏好检测

系统 SHALL 在首次访问时根据用户操作系统偏好自动设置亮色/暗色模式。

#### Scenario: 首次访问，系统偏好为暗色

- **GIVEN** 用户浏览器 localStorage 中没有 `theme` 键
- **AND** 用户操作系统偏好为暗色模式（`prefers-color-scheme: dark`）
- **WHEN** 用户访问首页
- **THEN** `<html>` 元素包含 `dark` class
- **AND** 页面以暗色模式渲染

#### Scenario: 首次访问，系统偏好为亮色

- **GIVEN** 用户浏览器 localStorage 中没有 `theme` 键
- **AND** 用户操作系统偏好为亮色模式（`prefers-color-scheme: light`）
- **WHEN** 用户访问首页
- **THEN** `<html>` 元素不包含 `dark` class
- **AND** 页面以亮色模式渲染

### Requirement: localStorage 记忆用户选择

系统 SHALL 在用户切换主题后将选择持久化到 localStorage，后续访问优先使用该值。

#### Scenario: 用户选择暗色后再次访问

- **GIVEN** 用户之前选择了暗色模式（localStorage 中 `theme = "dark"`）
- **AND** 用户操作系统偏好为亮色模式
- **WHEN** 用户再次访问首页
- **THEN** 页面以暗色模式渲染（localStorage 优先级高于系统偏好）

#### Scenario: 用户选择亮色后再次访问

- **GIVEN** 用户之前选择了亮色模式（localStorage 中 `theme = "light"`）
- **AND** 用户操作系统偏好为暗色模式
- **WHEN** 用户再次访问首页
- **THEN** 页面以亮色模式渲染

### Requirement: 防闪烁（FOUC 防护）

系统 SHALL 在 React 渲染前通过 `<head>` 中的阻塞式脚本设置主题 class，防止页面闪烁。

#### Scenario: 暗色模式用户访问时无闪烁

- **GIVEN** localStorage 中 `theme = "dark"`
- **WHEN** 页面开始加载
- **THEN** 在首帧渲染前，`<html>` 上已设置 `dark` class
- **AND** 用户不会看到亮色→暗色的闪烁切换

#### Scenario: JS 被禁用时的降级行为

- **GIVEN** 用户浏览器禁用了 JavaScript
- **WHEN** 用户访问首页
- **THEN** 页面以亮色模式默认渲染（`<html>` 无 `dark` class）
- **AND** 页面内容仍然可见，不会白屏

### Requirement: 主题切换

系统 SHALL 提供主题切换能力（通过 `useTheme` Hook），切换后立即生效并持久化。

#### Scenario: 从亮色切换到暗色

- **GIVEN** 当前为亮色模式（`<html>` 无 `dark` class）
- **WHEN** 调用 `toggleTheme()`
- **THEN** `<html>` 添加 `dark` class
- **AND** localStorage 中 `theme` 更新为 `"dark"`
- **AND** 所有使用 `dark:` 变体的 Tailwind 样式立即切换

#### Scenario: 从暗色切换到亮色

- **GIVEN** 当前为暗色模式（`<html>` 有 `dark` class）
- **WHEN** 调用 `toggleTheme()`
- **THEN** `<html>` 移除 `dark` class
- **AND** localStorage 中 `theme` 更新为 `"light"`
- **AND** 所有使用 `dark:` 变体的 Tailwind 样式立即切换
