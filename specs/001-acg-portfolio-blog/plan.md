# 实施计划：ACG 作品集博客

**分支**：`001-acg-portfolio-blog` | **日期**：2026-02-24 | **规格说明**：[spec.md](./spec.md)
**输入**：来自 `/specs/001-acg-portfolio-blog/spec.md` 的功能规格说明

## 摘要
构建一个具备“双角色切换”功能的 VitePress 个人博客，融合专业作品集与 ACG 个人空间。核心采用 `LayoutWrapper` 模式切换视觉风格，集成 Live2D 交互小部件，并以本地 Markdown 为内容驱动。

## 技术背景

**语言/版本**：TypeScript (严格模式) / VitePress (最新版)
**主要依赖**：Vue 3, oh-my-live2d, pnpm, Sass (SCSS)
**存储**：本地 Markdown 文件 (SSG)
**测试**：待澄清 (调研适用于 VitePress 的 Vitest + Playwright)
**目标平台**：Web (主流浏览器, Safari/Chrome 移动端)
**项目类型**：Web 应用程序 (VitePress)
**性能目标**：Lighthouse 性能评分 > 90, 切换延迟 < 200ms
**限制条件**：严禁使用 `any`, 必须使用 `<script setup>`, 样式遵循 SCSS BEM/Scoped, Live2D 异步加载
**规模/范围**：作品集, 技术博客, 项目案例研究

## 章程检查

*关口：必须在第 0 阶段调研前通过。在第 1 阶段设计后重新检查。*

- [x] **技术栈合规性**：是否完全符合 VitePress + TypeScript (严格模式) + pnpm? (是)
- [x] **样式架构**：是否计划使用 SCSS + 变量映射 + BEM/Scoped? (是)
- [x] **组件开发**：是否确保仅使用 Vue 3 Composition API (`<script setup>`)? (是)
- [x] **部署路径**：是否包含 GitHub Actions (`deploy.yml`) 部署逻辑? (是)
- [x] **类型安全**：是否承诺不使用 `any` 类型? (是)

## 项目结构

### 文档 (本功能)

```text
specs/001-acg-portfolio-blog/
├── plan.md              # 本文件
├── research.md          # 第 0 阶段产出
├── data-model.md        # 第 1 阶段产出
├── quickstart.md        # 第 1 阶段产出
├── contracts/           # 第 1 阶段产出 (Markdown Frontmatter 模式)
└── tasks.md             # 第 2 阶段产出
```

### 源代码 (VitePress 结构)

```text
docs/
├── .vitepress/
│   ├── theme/
│   │   ├── components/
│   │   │   ├── demo/           # HiLegal 交互式组件
│   │   │   ├── LayoutWrapper.vue
│   │   │   └── Live2DWidget.vue
│   │   ├── styles/
│   │   │   ├── _variables.scss
│   │   │   └── index.scss
│   │   └── index.ts            # 主题入口
│   └── config.ts               # VitePress 配置
├── posts/                      # 技术博客文章
├── projects/                   # 项目展示
│   └── hilegal.md
├── about.md                    # 简历
└── index.md                    # 首页
```

**结构决策**：遵循 VitePress 标准主题定制结构，通过 `docs/.vitepress/theme/components` 扩展自定义功能。

## 复杂度跟踪

> **仅当章程检查存在必须辩护的违规项时填写**

*(未检测到违规项)*
