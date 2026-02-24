# Data Model: ACG Portfolio Blog

## Entities

### 1. UIState (Global Store)
管理博客的显示模式。
- **Fields**:
    - `mode: 'focus' | 'personal'` (Default: `focus`)
- **Persistence**: LocalStorage key `maya-blog-ui-mode`.
- **Transitions**: 
    - `toggleMode()`: 在两个模式间切换。

### 2. Post (Markdown Article)
技术类文章的数据结构。
- **Fields (Frontmatter)**:
    - `title: string` (必填)
    - `date: string` (YYYY-MM-DD, 必填)
    - `tags: string[]` (可选)
    - `description: string` (用于首页展示)
- **Content**: Markdown text.

### 3. ProjectCase (Project Showcase)
项目案例的数据结构，专门用于 `/projects/` 页面。
- **Fields (Frontmatter)**:
    - `title: string` (必填)
    - `techStack: string[]` (必填)
    - `demoComponent: string` (关联 `components/demo/` 下的组件名)
    - `githubUrl: string` (可选)
    - `coverImage: string` (可选)
- **Validation**:
    - `demoComponent` 必须存在于 `docs/.vitepress/theme/components/demo/` 目录中。

## State Flow
1. 用户访问页面 -> 检查 LocalStorage -> 初始化 `UIState`。
2. `LayoutWrapper` 监听 `UIState` -> 动态应用 CSS 类名或挂载/卸载动漫元素。
3. 进入 `hilegal.md` -> 读取 Frontmatter -> 动态加载 `demoComponent` 并传入 Mock 数据。
