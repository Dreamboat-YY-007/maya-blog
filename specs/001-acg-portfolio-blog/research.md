# 调研：ACG 作品集博客

## 决策 1: 测试框架
- **决策**：使用 **Vitest** 进行组件/逻辑单元测试，使用 **Playwright** 进行关键用户故事的 E2E 测试。
- **理由**：
    - Vitest 与 Vite/VitePress 无缝集成，速度快，非常适合测试 Composables 和 UI 状态逻辑。
    - Playwright 能够模拟真实用户在“焦点模式”与“个人模式”间的切换，验证视觉隐藏逻辑。
- **考虑过的备选方案**：Jest (配置复杂且与 Vite 的契合度不如 Vitest)，Cypress (Playwright 在现代 CI/CD 中更轻量，且跨浏览器支持更好)。

## 决策 2: oh-my-live2d 集成策略
- **决策**：封装为 `Live2DWidget.vue`，利用 `onMounted` 结合 `defineAsyncComponent` 进行动态初始化。
- **理由**：
    - `oh-my-live2d` 体积较大，必须在页面主内容加载后触发。
    - 通过 VitePress 的 `EnhanceAppContext` 注册为全局组件，但在 Layout 中根据需要进行渲染。
- **考虑过的备选方案**：静态脚本注入 (难以通过 Vue 状态控制开关)。

## 决策 3: 布局切换模式 (Layout Wrapper)
- **决策**：扩展 VitePress 默认主题的 `Layout` 插槽。
- **理由**：
    - VitePress 提供了 `layout-top`、`layout-bottom` 等插槽。
    - “动漫层”作为插槽内容嵌入，通过 `v-if` 监听全局 `UIState`。
    - 玻璃质感效果通过 CSS `backdrop-filter` 在 `LayoutWrapper` 的顶层容器上实现。
- **考虑过的备选方案**：完全重写主题 (开发成本过高，且会失去 VitePress 优秀的默认文档样式)。

## 决策 4: Markdown 解析与 Frontmatter
- **决策**：使用 VitePress 内置的 Markdown 扩展，并为 `ProjectCase` 定义严格的 Frontmatter 规范。
- **理由**：
    - VitePress 对 Markdown 已经提供了很好的原生支持。
    - 通过 TypeScript 定义 `ProjectCase` 接口，并在加载组件时进行校验。
