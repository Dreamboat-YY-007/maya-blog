# 数据模型：ACG 作品集博客

## 实体

### 1. UIState (全局状态)
管理博客的显示模式。
- **字段**:
    - `mode: 'focus' | 'personal'` (默认值: `focus`)
- **持久化**: LocalStorage 键名 `maya-blog-ui-mode`。
- **转换**: 
    - `toggleMode()`: 在两个模式间切换。

### 2. Post (Markdown 文章)
技术类文章的数据结构。
- **字段 (Frontmatter)**:
    - `title: string` (必填)
    - `date: string` (YYYY-MM-DD, 必填)
    - `tags: string[]` (可选)
    - `description: string` (用于首页展示)
- **内容**: Markdown 文本。

### 3. ProjectCase (项目案例)
项目案例的数据结构，专门用于 `/projects/` 页面。
- **字段 (Frontmatter)**:
    - `title: string` (必填)
    - `techStack: string[]` (必填)
    - `demoComponent: string` (关联 `components/demo/` 下的组件名)
    - `githubUrl: string` (可选)
    - `coverImage: string` (可选)
- **验证**:
    - `demoComponent` 必须存在于 `docs/.vitepress/theme/components/demo/` 目录中。

## 状态流转
1. 用户访问页面 -> 检查 LocalStorage -> 初始化 `UIState`。
2. `LayoutWrapper` 监听 `UIState` -> 动态应用 CSS 类名或挂载/卸载动漫元素。
3. 进入 `hilegal.md` -> 读取 Frontmatter -> 动态加载 `demoComponent` 并传入 Mock 数据。
