## MODIFIED Requirements

### Requirement: 导航链接锚点跳转

系统 SHALL 支持点击导航链接平滑滚动到对应 section。

#### Scenario: 点击导航链接跳转

- **GIVEN** 页面上存在对应 `id` 的 section（如 `id="hero"`、`id="projects"`、`id="about"`）
- **WHEN** 用户点击导航栏中的链接
- **THEN** 页面平滑滚动到目标 section（`scroll-behavior: smooth`）
- **AND** 目标 section 顶部不被固定导航栏遮挡（`scroll-margin-top`）

#### Scenario: 目标 section 不存在时的降级

- **GIVEN** 页面上不存在目标 `id` 的 section
- **WHEN** 用户点击导航栏中的链接
- **THEN** 页面不报错，保持在当前位置
- **AND** 浏览器 URL 更新为对应的 hash
