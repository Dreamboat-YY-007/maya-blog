# Implementation Plan: ACG Portfolio Blog

**Branch**: `001-acg-portfolio-blog` | **Date**: 2026-02-24 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-acg-portfolio-blog/spec.md`

## Summary
构建一个具备“双角色切换”功能的 VitePress 个人博客，融合专业作品集与 ACG 个人空间。核心采用 `LayoutWrapper` 模式切换视觉风格，集成 Live2D 交互小部件，并以本地 Markdown 为内容驱动。

## Technical Context

**Language/Version**: TypeScript (Strict Mode) / VitePress (Latest)
**Primary Dependencies**: Vue 3, oh-my-live2d, pnpm, Sass (SCSS)
**Storage**: Local Markdown Files (SSG)
**Testing**: NEEDS CLARIFICATION (Research Vitest + Playwright for VitePress)
**Target Platform**: Web (Modern Browsers, Safari/Chrome Mobile)
**Project Type**: Web Application (VitePress)
**Performance Goals**: Lighthouse Performance > 90, Toggle latency < 200ms
**Constraints**: No `any`, `<script setup>`, SCSS BEM/Scoped, Async Live2D
**Scale/Scope**: Portfolio, Tech Blog, Project Case Studies

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **技术栈合规性**: 是否完全符合 VitePress + TypeScript (严格模式) + pnpm? (是)
- [x] **样式架构**: 是否计划使用 SCSS + 变量映射 + BEM/Scoped? (是)
- [x] **组件开发**: 是否确保仅使用 Vue 3 Composition API (`<script setup>`)? (是)
- [x] **部署路径**: 是否包含 GitHub Actions (`deploy.yml`) 部署逻辑? (是)
- [x] **类型安全**: 是否承诺不使用 `any` 类型? (是)

## Project Structure

### Documentation (this feature)

```text
specs/001-acg-portfolio-blog/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (Markdown Frontmatter Schemas)
└── tasks.md             # Phase 2 output
```

### Source Code (VitePress Structure)

```text
docs/
├── .vitepress/
│   ├── theme/
│   │   ├── components/
│   │   │   ├── demo/           # HiLegal interactive components
│   │   │   ├── LayoutWrapper.vue
│   │   │   └── Live2DWidget.vue
│   │   ├── styles/
│   │   │   ├── _variables.scss
│   │   │   └── index.scss
│   │   └── index.ts            # Theme entry
│   └── config.ts               # VitePress config
├── posts/                      # Tech blog articles
├── projects/                   # Project showcases
│   └── hilegal.md
├── about.md                    # Resume
└── index.md                    # Home page
```

**Structure Decision**: 遵循 VitePress 标准主题定制结构，通过 `docs/.vitepress/theme/components` 扩展自定义功能。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

*(No violations detected)*
