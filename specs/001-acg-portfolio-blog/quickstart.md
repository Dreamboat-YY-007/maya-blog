# Quickstart: ACG Portfolio Blog

## 环境准备
1. 确保安装了 **pnpm**。
2. 克隆项目后运行：
   ```bash
   pnpm install
   ```

## 开发模式
启动本地 VitePress 预览：
```bash
pnpm run docs:dev
```

## 测试
- **运行单元测试 (Vitest)**:
  ```bash
  pnpm run test:unit
  ```
- **运行 E2E 测试 (Playwright)**:
  ```bash
  pnpm run test:e2e
  ```

## 目录指南
- `docs/.vitepress/theme/components`: 存放核心 UI 组件。
- `docs/.vitepress/theme/components/demo`: 存放 HiLegal 等项目演示组件。
- `docs/posts`: 放置 Markdown 技术文章。
- `docs/projects`: 放置 Markdown 项目案例。

## 切换模式演示
在页面右上角（预定位置）找到模式切换开关。点击后观察背景及 Live2D 的状态变化。
