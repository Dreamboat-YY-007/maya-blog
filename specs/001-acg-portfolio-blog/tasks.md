# 任务清单：ACG 作品集博客

**输入**：来自 `/specs/001-acg-portfolio-blog/` 的设计文档
**前置条件**：plan.md, spec.md, research.md, data-model.md

## 第 1 阶段：环境设置 (共享基础设施)

**目标**：项目初始化与基础结构搭建

- [X] T001 在根目录下初始化使用 TypeScript (严格模式) 和 pnpm 的 VitePress 项目
- [X] T002 [P] 配置 `docs/.vitepress/config.ts`，包含基础元数据和主题设置
- [X] T003 [P] 搭建 SCSS 架构：创建 `docs/.vitepress/theme/styles/index.scss` 和 `_variables.scss`
- [X] T004 安装主要依赖：`sass`, `oh-my-live2d`, `vitest`, `@vitest/ui`, `playwright`
- [X] T005 [P] 在 `.github/workflows/deploy.yml` 中设置 GitHub Actions 部署工作流

---

## 第 2 阶段：基础开发 (阻塞性前置任务)

**目标**：核心基础设施，必须在任何用户故事开始前完成

- [X] T006 在 `docs/.vitepress/theme/composables/useUIState.ts` 中实现 `UIState` 组合式函数
- [X] T007 [P] 在 `docs/.vitepress/theme/types/index.ts` 中为 `Post` 和 `ProjectCase` 定义 TypeScript 接口
- [X] T008 [P] 在 `docs/.vitepress/theme/components/LayoutWrapper.vue` 中实现基础 `LayoutWrapper.vue`
- [X] T009 [P] 在 `vitest.config.ts` 中为 VitePress 配置 Vitest
- [X] T010 在 `playwright.config.ts` 中为 E2E 测试配置 Playwright

**检查点**：基础设施就绪 - 模式切换逻辑和组件开发可以开始

---

## 第 3 阶段：用户故事 1 - 访客在专业与个人风格间切换 (优先级: P1) 🎯 MVP

**目标**：实现“焦点模式”与“个人模式”的无缝切换及 LocalStorage 持久化

**独立测试**：点击切换按钮，动漫元素消失，刷新页面后模式保持不变

### 用户故事 1 的测试任务

- [X] T011 [P] [US1] 在 `docs/.vitepress/theme/composables/__tests__/useUIState.spec.ts` 中为 `useUIState` 持久化逻辑编写单元测试
- [X] T012 [US1] 在 `tests/e2e/toggle-mode.spec.ts` 中为样式切换和持久化编写 Playwright E2E 测试

### 用户故事 1 的实现任务

- [X] T013 [US1] 在 `useUIState.ts` 中实现 LocalStorage 同步 (依赖 T006)
- [X] T014 [US1] 在 `docs/.vitepress/theme/styles/index.scss` 中添加 SCSS 主题变量和条件 body 类名
- [X] T015 [US1] 在 `docs/.vitepress/theme/components/LayoutWrapper.vue` 中为“动漫层”实现可见性逻辑
- [X] T016 [US1] 在 `docs/.vitepress/theme/components/ModeToggle.vue` 中创建 `ModeToggle` 组件
- [X] T017 [US1] 在 `docs/.vitepress/theme/index.ts` 中通过 `layout-top` 插槽将 `ModeToggle` 集成到 VitePress 默认主题中

**检查点**：用户故事 1 完成 - 博客具备了核心的“双角色”身份切换能力

---

## 第 4 阶段：用户故事 2 - 面试官查看 HiLegal 项目演示 (优先级: P2)

**目标**：在 `/projects/hilegal` 页面展示具有 Props 驱动 Mock 数据的交互式搜索框 Demo

**独立测试**：访问 `/projects/hilegal` 页面，能看到并操作搜索框演示组件

### 用户故事 2 的实现任务

- [X] T018 [P] [US2] 在 `docs/.vitepress/theme/components/demo/HiLegalSearch.vue` 中创建 HiLegal 演示搜索框组件
- [X] T019 [US2] 为 `HiLegalSearch.vue` 实现基于 Props 的 Mock 数据接口
- [X] T020 [US2] 创建带有适当 Frontmatter 的内容文件 `docs/projects/hilegal.md`
- [X] T021 [US2] 配置 `docs/.vitepress/config.ts` 以暴露 `components/demo` 用于 Markdown 自动导入 (如果需要) 或手动导入
- [X] T022 [US2] 集成测试：验证 `HiLegalSearch` 在 `hilegal.md` 中正确渲染

**检查点**：用户故事 2 完成 - 专业作品集的交互演示功能就绪

---

## 第 5 阶段：用户故事 3 - 访客与 Live2D 小部件互动 (优先级: P3)

**目标**：集成异步加载的 Live2D 小部件，仅在“个人模式”下显示

**独立测试**：个人模式下右下角显示 Live2D，切换到焦点模式后 Live2D 消失

### 用户故事 3 的实现任务

- [X] T023 [US3] 在 `docs/.vitepress/theme/components/Live2DWidget.vue` 中使用 `oh-my-live2d` 实现 `Live2DWidget.vue`
- [X] T024 [US3] 使用 `defineAsyncComponent` 包裹 `Live2DWidget` 以实现延迟加载
- [X] T025 [US3] 在 `LayoutWrapper.vue` 中根据 `UIState` 为 `Live2DWidget` 添加 `v-if` 条件
- [X] T026 [US3] 优化 Live2D 加载：在模型加载过程中添加占位提示

---

## 第 6 阶段：润色与横向关注点

**目标**：细节完善、内容填充与部署

- [X] T027 [P] 创建带有 Frontmatter 验证的 `docs/posts/` 示例文章
- [X] T028 在 `docs/.vitepress/theme/styles/index.scss` 中为首页组件实现“玻璃质感”样式
- [X] T029 [P] 用简历内容更新 `docs/about.md`
- [X] T030 使用 Lighthouse 进行最终性能审计，确保满足 SC-001 (得分 > 90)
- [X] T031 根据最新的仓库状态验证 `quickstart.md` 的步骤

---

## 依赖关系与执行顺序

### 阶段依赖

- **环境设置 (第 1 阶段)**：立即开始。
- **基础开发 (第 2 阶段)**：依赖环境设置，阻断所有用户故事。
- **用户故事 (第 3 阶段及以后)**：依赖基础开发完成。可按 P1 -> P2 -> P3 顺序执行。

### 并行开发机会

- T002, T003, T005 可并行执行。
- T007, T008, T009 可并行执行。
- T011, T012 可并行执行 (测试先行)。
- 用户故事 2 (T018-T020) 和用户故事 3 (T023-T024) 在基础模型完成后可并行开发。

---

## 实施策略

### MVP 优先 (仅用户故事 1)
1. 完成环境初始化与基础 SCSS/状态管理。
2. 重点实现 `LayoutWrapper` 和 `ModeToggle`。
3. 验证 LocalStorage 同步。

### 增量交付
1. 模式切换 MVP。
2. HiLegal 交互演示增量。
3. Live2D 趣味组件增量。
4. 内容填充与 SEO 优化。
