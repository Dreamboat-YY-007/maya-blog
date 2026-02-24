<!--
  Sync Impact Report:
  - Version change: N/A → 1.0.0
  - List of modified principles:
    - I. 核心技术栈 (Core Technology Stack): 初始建立，确立 VitePress + TS + pnpm 体系。
    - II. 现代 Vue 3 开发规范 (Modern Vue 3 Development): 初始建立，强制 Composition API。
    - III. 强约束 SCSS 样式架构 (Strict SCSS Architecture): 初始建立，确立 SCSS + 变量映射体系。
    - IV. 样式隔离与命名规范 (Style Isolation & Naming): 初始建立，要求 BEM/Scoped。
    - V. 自动化部署与质量保证 (CI/CD & Quality): 初始建立，强制 GitHub Actions。
  - Added sections: Core Principles, 技术限制与法则, 目录结构规范, Governance
  - Removed sections: N/A
  - Templates requiring updates: ✅ plan-template.md, ✅ spec-template.md, ✅ tasks-template.md
  - Follow-up TODOs: 无
-->

# maya-blog Constitution

## Core Principles

### I. 核心技术栈 (Core Technology Stack)
本项目必须使用最新版本的 VitePress。强制使用 TypeScript 且必须启用严格模式。除非有极度特殊且经过文档记录的原因，否则严禁使用 `any` 类型。所有包管理操作必须使用 pnpm。

### II. 现代 Vue 3 开发规范 (Modern Vue 3 Development)
所有 Vue 组件必须使用组合 API (`<script setup lang="ts">`)。严禁使用选项 API (Options API)。复杂的业务逻辑或通用功能必须提取到可组合函数 (Composables) 中，以保证代码的高复用性和清晰的关注点分离。

### III. 强约束 SCSS 样式架构 (Strict SCSS Architecture)
项目必须使用 SCSS 处理所有自定义样式。`sass` 必须列入 `devDependencies` 中。必须建立全局样式体系 (`docs/.vitepress/theme/styles/index.scss`)，用于处理样式重置和基础排版。必须使用 SCSS 变量并将其映射到 CSS 自定义属性，以实现对暗黑/明亮模式的动态支持。

### IV. 样式隔离与命名规范 (Style Isolation & Naming)
为防止样式泄露，组件样式必须使用 BEM 命名规范或特定命名空间的 SCSS。所有组件内部样式必须配合 `<style lang="scss" scoped>` 使用。

### V. 自动化部署与质量保证 (CI/CD & Quality)
项目必须配置基于 GitHub Actions 的自动化部署工作流，工作流文件名为 `deploy.yml`。必须遵循标准的 VitePress 目录结构，并确保样式文件存放在指定的 `docs/.vitepress/theme/styles` 路径下。

## 技术限制与法则 (Technical Constraints & Laws)

1. **框架**: VitePress (最新版本)
2. **语言**: TypeScript (Strict Mode)
3. **样式引擎**: SCSS (Sass)
4. **包管理器**: pnpm
5. **组件标准**: Vue 3 Composition API (`<script setup>`)

## 目录结构规范 (Directory Structure Standards)

1. **样式目录**: 必须存在 `docs/.vitepress/theme/styles` 用于集中管理 SCSS 文件。
2. **逻辑提取**: 复杂逻辑必须存放在 `composables/` 目录。
3. **部署配置**: `.github/workflows/deploy.yml` 是唯一的部署入口。

## Governance

1. **宪章效力**: 本宪章是项目的最高技术指导文档。任何代码实现或架构变更若与本宪章冲突，均视为无效，除非宪章本身经过修订。
2. **修订程序**: 对核心技术栈或开发原则的重大修改需通过版本升级记录。修订需附带明确的架构动机说明。
3. **版本控制**: 使用语义化版本 (SemVer) 管理宪章版本。MAJOR 变更代表技术栈或原则的根本性重定义。
4. **合规审查**: 所有提交 (PR) 必须经过对照本宪章的合规性检查，特别是 TypeScript 严格程度和样式架构的审查。

**Version**: 1.0.0 | **Ratified**: 2026-02-12 | **Last Amended**: 2026-02-12