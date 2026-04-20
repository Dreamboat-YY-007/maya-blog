import { defineConfig } from 'vitepress';
import { codeInspectorPlugin } from 'code-inspector-plugin';

export default defineConfig({
  vite: {
    plugins: [codeInspectorPlugin({ bundler: 'vite' })],
  },
  lang: 'zh-CN',
  base: '/maya-blog/', // 👈 新增这一行！注意前后都必须有斜杠 '/'
  title: 'Maya 的博客',
  description: '前端工程师作品集与技术博客',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/my-project' },
      { text: '博客', link: '/posts/first-post' },
      { text: '关于', link: '/about' },
    ],
    sidebar: {
      '/projects/': [
        {
          text: '项目展示',
          items: [{ text: '示例项目', link: '/projects/my-project' }],
        },
      ],
      '/posts/': [
        {
          text: '技术博客',
          items: [{ text: '我的第一篇文章', link: '/posts/first-post' }],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/' }],
  },
});
