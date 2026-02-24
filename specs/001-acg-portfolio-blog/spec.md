# Feature Specification: ACG Portfolio Blog

**Feature Branch**: `001-acg-portfolio-blog`  
**Created**: 2026-02-12  
**Status**: Draft  
**Input**: User description: "扮演产品经理和用户界面设计师的角色。根据章程创建项目的“spec.md”（规格说明）文档。项目背景：我是前端工程师。这个博客有两个用途：1. 专业作品集：用于向面试官展示我的技能以及“HiLegal”项目。2. 个人空间：表达我对 ACG（动漫/漫画/游戏）文化的兴趣。功能需求（“做什么”）：1、“双角色布局策略：”基础主题：简洁、极简且专业（以技术为主题）。“动漫层”：实现一个“布局包装器”组件。该组件应能够嵌入动漫元素（例如背景图片或角落小部件），同时又不会使主内容区域变得杂乱。切换功能：使用反应式状态的管理逻辑（状态管理器）来切换“焦点模式”（隐藏动漫元素以实现纯粹的阅读）与“个人模式”（显示动漫元素）。2、首页结构：主要展示区：采用自定义的 Vue 组件。需要具备高品质的玻璃质感效果。内容部分：包括简介、链接至个人简历以及“精选项目”网格展示。3、主要内容板块：/posts：技术类文章。/projects/hilegal：专门用于展示我的“HiLegal”项目案例的页面。/about：我的个人简历。4、组件展示（“HiLegal”演示）：需要一个单独的目录“components/demo/”来存放交互式组件。在规范中，明确规划在“hilegal.md”页面中嵌入一个“搜索框”组件的演示内容。5、交互式小部件：需要规划一个 Live2DWidget.vue 组件。限制条件：该组件必须采用异步加载（延迟加载）的方式，以避免影响页面的初始加载速度。生成名为“spec.md”的文件，详细列出这些要求，重点阐述组件层次结构和数据流。"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 访客在专业与个人风格间切换 (Priority: P1)

作为一名访客（如面试官），我希望能够一键隐藏所有动漫元素，以便专注于查看博主的技术能力和项目案例。

**Why this priority**: 这是博客“双重身份”核心定位的直接体现，也是满足面试官和个人兴趣平衡的关键。

**Independent Test**: 通过点击页面上的切换开关，页面背景、侧边挂件等“动漫层”元素应立即消失或出现，且主内容区域（文字、代码）布局保持稳定。

**Acceptance Scenarios**:

1. **Given** 初始进入页面为“个人模式”，**When** 点击切换至“焦点模式”，**Then** 动漫背景图消失，Live2D 小部件隐藏，页面整体呈现极简专业风格。
2. **Given** 处于“焦点模式”，**When** 刷新页面，**Then** 系统应通过 LocalStorage 记住选择，继续保持“焦点模式”。

## Clarifications

### Session 2026-02-24
- Q: 模式选择的持久化逻辑 → A: 使用 LocalStorage 持久化
- Q: 内容数据的来源与管理方式 → A: 本地 Markdown 文件 (SSG)
- Q: Live2D 小部件的具体集成技术 → A: 使用 `oh-my-live2d` 库
- Q: “动漫层”元素的具体范围 → A: 全屏背景 + 固定角落小部件 + 浮动粒子
- Q: HiLegal 演示组件的数据驱动方式 → A: Props 驱动的 Mock 数据

---

### User Story 2 - 面试官查看 HiLegal 项目演示 (Priority: P2)

作为一名面试官，我希望在查看 HiLegal 项目介绍时，能直接操作一个交互式的“搜索框”组件演示，以直观感受博主的前端开发水平。

**Why this priority**: 交互式演示比静态图片更能展示前端工程师的专业素养，是作品集的核心竞争力。

**Independent Test**: 进入 `/projects/hilegal` 页面，能看到并操作嵌入的“搜索框”Demo。

**Acceptance Scenarios**:

1. **Given** 访客进入 HiLegal 详情页，**When** 滚动到组件演示区域，**Then** 交互式搜索框应能正常响应输入并展示预设结果。

---

### User Story 3 - 访客与 Live2D 小部件互动 (Priority: P3)

作为一名 ACG 爱好者，我希望在浏览博主的个人空间时看到生动的 Live2D 形象，增加趣味性。

**Why this priority**: 增加博客的个性和趣味性，符合个人空间的需求。

**Independent Test**: 在“个人模式”下，页面右下角显示 Live2D 小部件，且不会阻塞页面的初次渲染。

**Acceptance Scenarios**:

1. **Given** 页面加载，**When** 核心内容渲染完成后，**Then** Live2D 组件应异步加载并呈现在预定位置。

## Edge Cases

- **性能瓶颈**: 如果 Live2D 模型文件过大，如何确保在慢速网络下不报错？（需提供占位图或加载中状态）。
- **状态同步**: 如果在 HiLegal 演示页面切换模式，交互组件的状态是否需要保持？（原则：内容层状态保持，布局层切换）。

## Technical Compliance *(mandatory)*

- **TS-001**: 所有代码必须通过 TypeScript 严格模式检查，严禁使用 `any`。
- **VU-001**: 必须使用 `<script setup lang="ts">` 语法。
- **ST-001**: 样式必须使用 SCSS，并遵循 BEM 或 Scoped 隔离规范。

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 系统必须提供一个 `LayoutWrapper` 组件，控制“动漫层”（包含全屏背景、固定位置的 Live2D 小部件及浮动粒子效果）的可见性。
- **FR-002**: 首页核心区域必须实现具有 `backdrop-filter: blur()` 特效的玻璃质感组件。
- **FR-003**: 必须支持 `/posts`（技术博客）、`/projects/hilegal`（项目展示）和 `/about`（个人简历）三个主要路由。内容需通过本地 Markdown 文件存储。
- **FR-004**: HiLegal 演示页面必须通过 `components/demo/` 目录下的独立组件进行嵌入。这些组件需支持通过 Props 注入 Mock 数据以展示不同交互状态。
- **FR-005**: `Live2DWidget.vue` 必须使用 `oh-my-live2d` 库，并通过 `defineAsyncComponent` 进行延迟加载，以确保不影响首屏 LCP 指标。
- **FR-006**: 系统应具备 Markdown 解析能力，自动将指定目录下的 `.md` 文件转换为页面内容。

### Key Entities

- **UIState**: 管理当前的主题模式（`focus` | `personal`）。
- **Post**: 技术文章实体，包含 Frontmatter（标题、日期、标签）和 Markdown 内容。
- **ProjectCase**: 定义项目案例的数据结构，包含名称、描述、技术栈、封面图及 Demo 组件名称。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 页面首次进入（不含 Live2D）在 LHR（Lighthouse）性能得分应不低于 90。
- **SC-002**: “焦点模式”与“个人模式”切换响应时间应低于 200ms。
- **SC-003**: 异步加载的 Live2D 小部件应在页面主内容可交互后 2 秒内加载完成（在 3G 弱网环境下应有占位提示）。
- **SC-004**: 玻璃质感组件在主流移动端浏览器（Safari, Chrome for Android）应无掉帧现象。
