> 需求目标：创建个人博客
>
> 不足：未涉及后端接口
>
> `spec-kit`<font style="color:#DF2A3F;"> 的核心逻辑是：</font>**<font style="color:#DF2A3F;">Constitution (宪法/原则) -> Spec (需求) -> Plan (计划) -> Tasks (任务)</font>**<font style="color:#DF2A3F;">。  </font>

# 基础环境搭建
## 安装 uv 包管理器
> `uv` 是 **Astral 出的 Python 包 / 虚拟环境 / 依赖管理器**
>

###  Windows 安装 
```powershell
irm https://astral.sh/uv/install.ps1 | iex

#安装完成后，重启终端，验证：
uv --version 
```

###  macOS / Linux 安装
```powershell
curl -LsSf https://astral.sh/uv/install.sh | sh

uv --version
```

```powershell
brew install uv
```

## 安装 Spec-Kit
> ❌ **spec-kit（specify-cli）不是一个 Node 工具**  
❌ **不能用 npm / pnpm 正常安装**  
✅ **只能用 Python 工具链安装（uv / pipx / pip）**

<details class="lake-collapse"><summary id="ua6dbba2e"><strong><span class="ne-text">知识点</span></strong></summary><ul class="ne-ul"><li id="ua87b75d2" data-lake-index-type="0"><code class="ne-code"><span class="ne-text">specify-cli</span></code><span class="ne-text"> 是 </span><strong><span class="ne-text">Python CLI</span></strong></li><li id="u41234b94" data-lake-index-type="0"><span class="ne-text">它是以 </span><strong><span class="ne-text">git repo</span></strong><span class="ne-text"> 的形式发布</span></li><li id="u12bc405a" data-lake-index-type="0"><span class="ne-text">不是 npm registry 包</span></li></ul><h3 id="e619b0e0"><span class="ne-text">npm / pnpm 只能装什么？</span></h3><ul class="ne-ul"><li id="u4962b94e" data-lake-index-type="0"><code class="ne-code"><span class="ne-text">package.json</span></code></li><li id="uc776933c" data-lake-index-type="0"><span class="ne-text">Node / JS / TS CLI</span></li><li id="u9cf6b85c" data-lake-index-type="0"><span class="ne-text">bin 指向 JS 文件</span></li></ul><h3 id="604ac649"><span class="ne-text">spec-kit 仓库是什么？</span></h3><p id="ua42cb037" class="ne-p"><code class="ne-code"><span class="ne-text">github/spec-kit</span></code><span class="ne-text"> 是：</span></p><ul class="ne-ul"><li id="u82856dc9" data-lake-index-type="0"><span class="ne-text">Python 项目</span></li><li id="uea4cc296" data-lake-index-type="0"><span class="ne-text">使用 </span><code class="ne-code"><span class="ne-text">pyproject.toml</span></code></li><li id="u5b1ae5c7" data-lake-index-type="0"><span class="ne-text">CLI 入口是 Python </span><code class="ne-code"><span class="ne-text">console_scripts</span></code></li></ul><p id="ue03e1ef4" class="ne-p"><span class="ne-text">👉</span><span class="ne-text"> </span><strong><span class="ne-text">npm 完全不认识这种结构</span></strong></p></details>
### uv 安装

持久安装：

```powershell
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
```

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1770883485334-a95fac7f-fdee-4a82-a618-e1a23a3801da.png)

一次性安装：

```powershell
uvx --from git+https://github.com/github/spec-kit.git specify init <PROJECT_NAME>
```

###  pipx 安装
```csharp
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
```

## 初始化
1、创建一个新项目并初始化

```powershell
# 创建一个叫my-blog的项目并初始化
specify init my-blog
cd my-blog
```

初始化时，会选择一个 AI 助手，我使用的是 【Gemini+脚本类型 ps】

> ps：Windows 系统；sh：Mac & Linux

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1770885537663-71936ee2-3076-489f-b1a5-d49f0a945424.png)


![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1770885940239-8d835ec9-0e36-49bf-83a5-c04492583c4c.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1770885952026-252abf09-4b04-48a3-bfee-fe6a5a3fa2bd.png)

## 实现过程
> 序列：
>
> `/speckit.constitution`：创建项目管理原则和开发指南
>
> `/speckit.specify`：描述你想构建的内容，重点描述需求，关注“什么”和“为什么”，而不是技术栈
>
> `/speckit.clarify`：澄清未明确指定区域（<font style="color:rgb(31, 35, 40);">建议在 </font>`/speckit.plan`<font style="color:rgb(31, 35, 40);"> 之前</font>）
>
> `/speckit.plan`：制定技术实施计划，提供技术栈和架构选择
>
> `/speckit.tasks`：拆解任务，<font style="color:rgb(31, 35, 40);">根据你的实施计划创建一个可执行的任务列表</font>
>
> `/speckit.implement`：<font style="color:rgb(31, 35, 40);">实现</font>

### `/speckit.constitution`**：明确项目（宪法/原则）**
```powershell
/speckit.constitution 担任高级前端架构师。为一个新的个人工程博客创建一个名为“constitution.md”的文件。
目标是建立一个展示高水平 Vue.js 技能的网站，以向潜在雇主展示自己的能力。
严格的技术限制（即“法则”）：
1、核心技术栈：
  框架：VitePress（最新版本）
  语言：TypeScript（启用严格模式）。除非有明确说明，否则不允许使用 `any` 类型。
  样式引擎：SCSS（Sass）是必须使用的
  组件样式：仅使用 Vue 3 组合 API（`<script setup lang="ts">">`）。禁止使用选项 API。
  包管理器：pnpm
2、样式与主题规则（至关重要）
  预处理器：该项目必须使用 SCSS 来处理所有自定义样式。
  依赖项：`sass` 包必须列入 `devDependencies` 中（Vite 需要它）
  架构：创建一个全局的 `styles/index.scss` 文件用于样式重置和字体排版。
        使用 SCSS 变量（如 `$primary-color`）并将其映射到 CSS 自定义属性（`--primary-color`）以实现动态主题设置（支持暗/亮模式）。
        对于组件使用 BEM 或命名空间 SCSS（`<style lang="scss" scoped>`）以防止样式泄漏。
3、架构与质量
  模块化：将复杂的逻辑提取到可组合组件中。
  目录结构：遵循标准的 VitePress 结构。确保存在一个名为 `docs/.vitepress/theme/styles` 的目录，用于存放 SCSS 文件。
4、部署
  必须使用 GitHub Actions 工作流（文件名为 `deploy.yml`）。
根据这些限制条件生成“constitution.md”文件，要求输出文档为中文文档。
```

输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1770893149355-86c16c04-0277-459e-a22e-f5958ff826d6.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774593230827-4e5e5143-e73f-4d81-a345-5f78a8555d39.png)

### `/speckit.specify`：提需求
```powershell
/speckit.specify 扮演产品经理和用户界面设计师的角色。根据章程创建项目的“spec.md”（规格说明）文档。 项目背景： 我是前端工程师。这个博客有两个用途：
  1. 专业作品集： 用于向别人展示我的技能以及项目。
  2. 个人空间： 表达我对 ACG（动漫/漫画/游戏）文化的兴趣。 功能需求（“做什么”）：

1、“双角色布局策略：”
  基础主题： 简洁、极简且专业（以技术为主题）。
  “动漫层”： 实现一个“布局包装器”组件。该组件应能够嵌入动漫元素（例如背景图片或角落小部件），同时又不会使主内容区域变得杂乱。
  切换功能： 使用反应式状态的管理逻辑（状态管理器）来切换“焦点模式”（隐藏动漫元素以实现纯粹的阅读）与“个人模式”（显示动漫元素）。
2、首页结构：
  主要展示区： 采用自定义的 Vue 组件。需要具备高品质的玻璃质感效果。
  内容部分： 包括简介、链接至个人简历以及“精选项目”网格展示。
3、主要内容板块：
  /posts： 技术类文章。
  /projects： 专门用于展示我的项目案例的页面。
4、组件展示（“项目”演示）：
  需要一个单独的目录“components/demo/”来存放交互式组件。
  在规范中，明确规划在“demo.md”页面中嵌入一个“搜索框”组件的演示内容。
5、交互式小部件：
  需要规划一个 Live2DWidget.vue 组件。
  限制条件：该组件必须采用异步加载（延迟加载）的方式，以避免影响页面的初始加载速度。 生成名为“spec.md”的文件，详细列出这些要求，重点阐述组件层次结构和数据流。
```

输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590443899-b0416a27-d908-4248-9309-5424c3ed864f.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590500804-e5519b3b-8792-4979-9476-e75b770c0712.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590524117-da3e38c2-5089-4b12-a5e1-eb60c7983aa7.png)

### `/speckit.clarify`：需求澄清，消除模糊点
```powershell
/speckit.clarify
```

输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590618157-dabf5963-0030-403e-b54f-d4e5456f2ad2.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590640270-01d13542-abb1-4097-8ff9-ce7c5ab4afdd.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590695891-dd2a54e1-448f-4f27-9a6e-1ef9ca470183.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590717849-4892a751-f20d-4072-b56b-2ed81d498ceb.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590734033-7d904b56-4828-45a7-8b96-e748648ae238.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590759927-230f2b7e-1607-49c0-a541-c38a22c940dd.png)

### `/speckit.plan`：实施方案
```powershell
/speckit.plan
```

**成果汇报**

+ 分支: 001-acg-portfolio-blog
+ 实施计划路径: specs/001-acg-portfolio-blog/plan.md

**生成的设计产物**

1. `research.md`: 确立了使用 Vitest + Playwright 的测试方案，以及基于 oh-my-live2d 的异步集成策略。【为啥这么选型，做了哪些调研】
2. `data-model.md`: 定义了 UIState 全局状态流及 Markdown Frontmatter 的实体结构。【数据结构定义（比如`Todo`长啥样）。】
3. `contracts/`: 建立了 post-schema.yaml 和 project-schema.yaml，规范了内容数据格式。【 API接口或组件接口定义。】
4. `quickstart.md`: 提供了开发环境启动、测试运行及目录结构的快速指南。
5. `GEMINI.md`: 更新了 Agent 上下文，包含 VitePress, TypeScript (Strict), SCSS 等新技术栈。
6. `plan.md`: 技术栈决策（比如用React 18, Zustand做状态管理, Framer Motion做动画）。

**宪章合规性检查 (Phase 1 评估)**

+ ✅ 技术栈: VitePress + TS + pnpm 已就绪。
+ ✅ 样式: SCSS + BEM 架构方案已在 Project Structure 中体现。
+ ✅ 组件: 明确要求使用 
+ ✅ 无 `any`: 已作为强约束写入技术上下文。

输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590856963-bad932ce-3554-4027-89ac-9a28375bc1b0.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591477849-d76b5954-3f0e-4f34-ae3a-e78d57873e10.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591487992-3e91db1d-4ce4-4f07-a40b-65228fe8c8d2.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590915467-c042ec29-0322-4a3d-8f19-139a22e0af6b.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774590895248-b6b62b3c-bb32-4cca-a458-d480aa157472.png)

### `/speckit.tasks`：拆分可执行具体任务列表
输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591590604-ed7dbbe9-badc-41c0-b436-14d300c82ce3.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591626349-ea364a65-6064-4838-9910-5283cca12768.png)

### `/speckit.analyze`：确保项目一致性
```powershell
/speckit.analyze
```

输出示例：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591856209-87a056f8-68c6-4b4c-b721-a0097c03eca0.png)

### `/speckit.implement`：执行编码
```powershell
/speckit.implement
```

整体步骤过长，只做部分展示：

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1774591911982-9726f29f-29ee-4da5-8b17-f5f15c274c26.png)

![](https://cdn.nlark.com/yuque/0/2026/png/35220910/1771987860952-c08627ee-1bbf-4af3-88ed-e8a0b46a549f.png)

