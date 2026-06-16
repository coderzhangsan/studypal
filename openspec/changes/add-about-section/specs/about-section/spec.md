## ADDED Requirements

### Requirement: 关于我区域布局

系统 SHALL 在项目展示区下方渲染"关于我"区域，`id="about"`，左右双栏布局。

#### Scenario: 桌面端双栏布局

- **GIVEN** 用户使用桌面端（≥ 768px 宽）访问首页
- **WHEN** 页面向下滚动到关于我区域
- **THEN** 左侧显示个人照片（320px 宽）
- **AND** 右侧显示 3 段个人简介文字
- **AND** 底部显示品牌标签"赋范空间"

#### Scenario: 移动端单栏布局

- **GIVEN** 用户使用手机（< 768px 宽）访问首页
- **WHEN** 页面向下滚动到关于我区域
- **THEN** 照片和文字上下堆叠排列（单栏）
- **AND** 照片宽度不超过 320px（`max-w-xs mx-auto`）
- **AND** 文字和照片居中显示

### Requirement: 个人照片展示

系统 SHALL 在关于我区域的左侧展示个人照片。

#### Scenario: 照片正常加载

- **GIVEN** `profile.ts` 中 `photo` 字段指向有效图片
- **WHEN** AboutSection 渲染
- **THEN** 照片渲染为 `<img>` 元素，使用 `loading="lazy"` 懒加载
- **AND** 照片为圆角方形（`rounded-2xl`）+ 阴影（`shadow-lg`）
- **AND** 1:1 宽高比（`aspect-square`）

#### Scenario: 照片加载失败时的降级

- **GIVEN** 照片文件不存在或加载失败
- **WHEN** `<img>` 触发 `onError` 事件
- **THEN** 显示占位区域（灰色背景 + 用户图标 SVG）
- **AND** 不显示破损图片图标

### Requirement: 个人简介展示

系统 SHALL 在关于我区域的右侧展示 3 段个人简介文字。

#### Scenario: 3 段文字正常渲染

- **GIVEN** `profile.ts` 中 `about` 字段为包含 3 段文字的数组
- **WHEN** AboutSection 渲染
- **THEN** 每段文字渲染为独立的 `<p>` 元素
- **AND** 段落之间有间距（`space-y-4`）
- **AND** 文字颜色在亮色模式为 `text-gray-700`，暗色模式为 `dark:text-gray-300`

#### Scenario: 简介文字为空数组时的降级

- **GIVEN** `profile.ts` 中 `about` 字段为空数组 `[]`
- **WHEN** AboutSection 渲染
- **THEN** 简介区域不渲染任何 `<p>` 元素
- **AND** 布局不崩溃，照片区域正常显示

### Requirement: 品牌标签展示

系统 SHALL 在关于我区域底部展示品牌标签。

#### Scenario: 品牌标签正常渲染

- **GIVEN** `profile.ts` 中 `brandTag` 字段为 "赋范空间"
- **WHEN** AboutSection 渲染
- **THEN** 品牌标签渲染为彩色渐变背景的 badge（蓝色→紫色渐变）
- **AND** 文字颜色为白色
- **AND** 标签位于照片和简介下方，居中显示
