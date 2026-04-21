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
      { text: '🧱 基础', link: '/01-foundation/' },
      { text: '💣 踩坑', link: '/02-pitfalls/' },
      { text: '🌌 探索', link: '/03-exploration/' },
      { text: '🗃️ 沙盒', link: '/04-sandbox/' },
      { text: '关于', link: '/about' },
    ],
    sidebar: {
      '/01-foundation/': [
        {
          text: '🧱 基础知识与框架',
          items: [
            { text: '总览', link: '/01-foundation/' },
            { text: 'JS / TS 原理', link: '/01-foundation/js-ts/' },
            { text: 'Vue 生态', link: '/01-foundation/vue-ecosystem/' },
            { text: 'CSS Tricks', link: '/01-foundation/css-tricks/' },
          ],
        },
      ],
      '/02-pitfalls/': [
        {
          text: '💣 实战与踩坑',
          items: [
            { text: '总览', link: '/02-pitfalls/' },
            { text: '复杂需求实现', link: '/02-pitfalls/complex-features/' },
            { text: 'Bug 排查录', link: '/02-pitfalls/bug-hunter/' },
            { text: '工具与环境', link: '/02-pitfalls/tools-setup/' },
          ],
        },
      ],
      '/03-exploration/': [
        {
          text: '🌌 跨域探索',
          items: [
            { text: '总览', link: '/03-exploration/' },
            { text: 'Python', link: '/03-exploration/python/' },
            { text: '后端基础', link: '/03-exploration/backend-basics/' },
            { text: '计算机科学', link: '/03-exploration/computer-science/' },
          ],
        },
      ],
      '/04-sandbox/': [
        {
          text: '🗃️ 拓展沙盒',
          items: [{ text: '总览', link: '/04-sandbox/' }],
        },
      ],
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
