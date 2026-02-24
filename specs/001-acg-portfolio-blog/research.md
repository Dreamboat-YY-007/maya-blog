# Research: ACG Portfolio Blog

## Decision 1: Testing Framework
- **Decision**: 使用 **Vitest** 进行组件/逻辑单元测试，使用 **Playwright** 进行关键 User Story 的 E2E 测试。
- **Rationale**: 
    - Vitest 与 Vite/VitePress 无缝集成，速度快，适合测试 Composables 和 UI 状态逻辑。
    - Playwright 能够模拟真实用户在“焦点模式”与“个人模式”间的切换，验证视觉隐藏逻辑。
- **Alternatives considered**: Jest (配置复杂且与 Vite 不如 Vitest 契合), Cypress (Playwright 在现代 CI/CD 中更轻量且跨浏览器支持更好)。

## Decision 2: oh-my-live2d 集成策略
- **Decision**: 封装为 `Live2DWidget.vue`，利用 `onMounted` 结合 `defineAsyncComponent` 动态初始化。
- **Rationale**: 
    - `oh-my-live2d` 体积较大，必须在页面主内容加载后触发。
    - 通过 VitePress 的 `EnhanceAppContext` 注册为全局组件，但在 Layout 中按需渲染。
- **Alternatives considered**: 静态脚本注入 (难以通过 Vue 状态控制开关)。

## Decision 3: 布局切换模式 (Layout Wrapper)
- **Decision**: 扩展 VitePress 默认主题的 `Layout` 插槽。
- **Rationale**: 
    - VitePress 提供 `layout-top`, `layout-bottom` 等插槽。
    - “动漫层”作为插槽内容嵌入，通过 `v-if` 监听全局 `UIState`。
    - 玻璃质感效果通过 CSS `backdrop-filter` 在 `LayoutWrapper` 的顶层容器实现。
- **Alternatives considered**: 完全重写主题 (成本过高，且会失去 VitePress 优秀的默认文档样式)。

## Decision 4: Markdown 解析与 Frontmatter
- **Decision**: 使用 VitePress 内置的 Markdown 扩展，并为 `ProjectCase` 定义严格的 Frontmatter 规范。
- **Rationale**: 
    - VitePress 对 Markdown 已经有很好的支持。
    - 通过 TypeScript 定义 `ProjectCase` 接口，并在加载组件时进行校验。
