# Tasks: ACG Portfolio Blog

**Input**: Design documents from `/specs/001-acg-portfolio-blog/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 项目初始化与基础结构搭建

- [ ] T001 Initialize VitePress project with TypeScript (strict mode) and pnpm in root
- [ ] T002 [P] Configure `docs/.vitepress/config.ts` with basic metadata and theme settings
- [ ] T003 [P] Setup SCSS architecture: create `docs/.vitepress/theme/styles/index.scss` and `_variables.scss`
- [ ] T004 Install primary dependencies: `sass`, `oh-my-live2d`, `vitest`, `@vitest/ui`, `playwright`
- [ ] T005 [P] Setup GitHub Actions workflow in `.github/workflows/deploy.yml`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 核心基础设施，必须在任何用户故事开始前完成

- [ ] T006 Implement `UIState` composable in `docs/.vitepress/theme/composables/useUIState.ts`
- [ ] T007 [P] Define TypeScript interfaces for `Post` and `ProjectCase` in `docs/.vitepress/theme/types/index.ts`
- [ ] T008 [P] Implement base `LayoutWrapper.vue` in `docs/.vitepress/theme/components/LayoutWrapper.vue`
- [ ] T009 [P] Configure Vitest for VitePress in `vitest.config.ts`
- [ ] T010 Setup Playwright for E2E testing in `playwright.config.ts`

**Checkpoint**: 基础设施就绪 - 模式切换逻辑和组件开发可以开始

---

## Phase 3: User Story 1 - 访客在专业与个人风格间切换 (Priority: P1) 🎯 MVP

**Goal**: 实现“焦点模式”与“个人模式”的无缝切换及 LocalStorage 持久化

**Independent Test**: 点击切换按钮，动漫元素消失，刷新页面后模式保持不变

### Tests for User Story 1

- [ ] T011 [P] [US1] Unit test for `useUIState` persistence logic in `docs/.vitepress/theme/composables/__tests__/useUIState.spec.ts`
- [ ] T012 [US1] Playwright E2E test for style toggle and persistence in `tests/e2e/toggle-mode.spec.ts`

### Implementation for User Story 1

- [ ] T013 [US1] Implement LocalStorage sync in `useUIState.ts` (depends on T006)
- [ ] T014 [US1] Add SCSS theme variables and conditional body classes in `docs/.vitepress/theme/styles/index.scss`
- [ ] T015 [US1] Implement `LayoutWrapper` visibility logic for "Anime Layer" in `docs/.vitepress/theme/components/LayoutWrapper.vue`
- [ ] T016 [US1] Create `ModeToggle` component in `docs/.vitepress/theme/components/ModeToggle.vue`
- [ ] T017 [US1] Integrate `ModeToggle` into VitePress Default Theme via `layout-top` slot in `docs/.vitepress/theme/index.ts`

**Checkpoint**: 用户故事 1 完成 - 博客具备了核心的“双角色”身份切换能力

---

## Phase 4: User Story 2 - 面试官查看 HiLegal 项目演示 (Priority: P2)

**Goal**: 在 `/projects/hilegal` 页面展示具有 Props 驱动 Mock 数据的交互式搜索框 Demo

**Independent Test**: 访问 `/projects/hilegal` 页面，能看到并操作搜索框演示组件

### Implementation for User Story 2

- [ ] T018 [P] [US2] Create HiLegal Demo search box component in `docs/.vitepress/theme/components/demo/HiLegalSearch.vue`
- [ ] T019 [US2] Implement Props-based Mock data interface for `HiLegalSearch.vue`
- [ ] T020 [US2] Create content file `docs/projects/hilegal.md` with appropriate Frontmatter
- [ ] T021 [US2] Configure `docs/.vitepress/config.ts` to expose `components/demo` for Markdown auto-import (if needed) or manual import
- [ ] T022 [US2] Integration test: Verify `HiLegalSearch` renders correctly in `hilegal.md`

**Checkpoint**: 用户故事 2 完成 - 专业作品集的交互演示功能就绪

---

## Phase 5: User Story 3 - 访客与 Live2D 小部件互动 (Priority: P3)

**Goal**: 集成异步加载的 Live2D 小部件，仅在“个人模式”下显示

**Independent Test**: 个人模式下右下角显示 Live2D，切换到焦点模式后 Live2D 消失

### Implementation for User Story 3

- [ ] T023 [US3] Implement `Live2DWidget.vue` using `oh-my-live2d` in `docs/.vitepress/theme/components/Live2DWidget.vue`
- [ ] T024 [US3] Wrap `Live2DWidget` with `defineAsyncComponent` for lazy loading
- [ ] T025 [US3] Add `v-if` condition to `Live2DWidget` based on `UIState` in `LayoutWrapper.vue`
- [ ] T026 [US3] Optimize Live2D loading: Add placeholder while model is loading

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: 细节完善、内容填充与部署

- [ ] T027 [P] Create `docs/posts/` sample articles with Frontmatter validation
- [ ] T028 Implement "Glassmorphism" styles for home page components in `docs/.vitepress/theme/styles/index.scss`
- [ ] T029 [P] Update `docs/about.md` with resume content
- [ ] T030 Final performance audit using Lighthouse to ensure SC-001 (score > 90)
- [ ] T031 Validate `quickstart.md` steps against the fresh repository state

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: 立即开始。
- **Foundational (Phase 2)**: 依赖 Setup，阻断所有用户故事。
- **User Stories (Phase 3+)**: 依赖 Foundational 完成。可按 P1 -> P2 -> P3 顺序执行。

### Parallel Opportunities

- T002, T003, T005 可并行。
- T007, T008, T009 可并行。
- T011, T012 可并行（测试先行）。
- US2 (T018-T020) 和 US3 (T023-T024) 在基础模型完成后可并行开发。

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. 完成环境初始化与基础 SCSS/状态管理。
2. 重点实现 `LayoutWrapper` 和 `ModeToggle`。
3. 验证 LocalStorage 同步。

### Incremental Delivery
1. 模式切换 MVP。
2. HiLegal 交互演示增量。
3. Live2D 趣味组件增量。
4. 内容填充与 SEO 优化。
