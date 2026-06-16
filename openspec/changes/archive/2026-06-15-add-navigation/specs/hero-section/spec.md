## ADDED Requirements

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
