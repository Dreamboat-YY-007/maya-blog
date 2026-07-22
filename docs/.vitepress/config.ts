import { defineConfig } from 'vitepress';
import { codeInspectorPlugin } from 'code-inspector-plugin';

export default defineConfig({
  vite: {
    plugins: [codeInspectorPlugin({ bundler: 'vite' })],
  },
  lang: 'zh-CN',
  base: '/maya-blog/', // 👈 新增这一行！注意前后都必须有斜杠 '/'
  title: 'Maya',
  description: '前端工程师作品集与技术博客',
  head: [
    ['meta', { name: 'referrer', content: 'no-referrer' }]
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '🧱 基础', link: '/01-foundation/' },
      { text: '🚀 进阶', link: '/05-advanced/' },
      { text: '💣 经验', link: '/02-pitfalls/' },
      // { text: '🌌 探索', link: '/03-exploration/' },
      { text: '🗃️ 沙盒', link: '/04-sandbox/' },
      { text: '🛠️ 自用工具', link: '/tools/' },
      { text: '关于', link: '/about' },
    ],
    sidebar: {
      // ─── 🧱 基础知识与框架 ────────────────────────────────────
      '/01-foundation/': [
        {
          text: '🧱 基础知识与框架',
          items: [
            { text: '总览', link: '/01-foundation/' },
            {
              text: 'JS / TS 原理',
              link: '/01-foundation/js-ts/',
              collapsed: false,
              items: [
                // TODO: 添加文章时在此追加，例如：
                { text: '闭包与作用域', link: '/01-foundation/js-ts/closure' },
                { text: '事件循环', link: '/01-foundation/js-ts/event-loop' },
                { text: 'TS 泛型进阶', link: '/01-foundation/js-ts/generics' },
              ],
            },
            {
              text: 'Vue 生态',
              link: '/01-foundation/vue-ecosystem/',
              collapsed: true,
              items: [
                {
                  text: 'Reactivity 原理',
                  link: '/01-foundation/vue-ecosystem/reactivity',
                },
                {
                  text: 'Nuxt 4 实战',
                  link: '/01-foundation/vue-ecosystem/nuxt4',
                },
              ],
            },
            {
              text: 'CSS Tricks',
              link: '/01-foundation/css-tricks/',
              collapsed: true,
              items: [
                {
                  text: '布局与 Flex',
                  link: '/01-foundation/css-tricks/layout',
                },
                {
                  text: '动画曲线',
                  link: '/01-foundation/css-tricks/animation',
                },
              ],
            },
          ],
        },
      ],

      // ─── 🚀 进阶知识与实践 ──────────────────────────────────
      '/05-advanced/': [
        {
          text: '🚀 进阶知识与实践',
          items: [
            { text: '总览', link: '/05-advanced/' },
            {
              text: 'SDD (规范驱动开发)',
              link: '/05-advanced/sdd/',
              collapsed: false,
              items: [
                {
                  text: 'AI 驱动开发：Spec-Kit Vue3 个人博客',
                  link: '/05-advanced/sdd/spec-kit-vue3-blog',
                },
                {
                  text: 'Nuxt 4 项目秒建纯净脚手架',
                  link: '/05-advanced/sdd/nuxt4-boilerplate',
                },
              ],
            },
          ],
        },
      ],

      // ─── 💣 实战与踩坑 ────────────────────────────────────────
      '/02-pitfalls/': [
        {
          text: '💣 实战与经验',
          items: [
            { text: '总览', link: '/02-pitfalls/' },
            {
              text: '复杂需求实现',
              link: '/02-pitfalls/complex-features/',
              collapsed: false,
              items: [
                {
                  text: '组件封装实战',
                  link: '/02-pitfalls/complex-features/component-design',
                },
                {
                  text: '状态抽离模式',
                  link: '/02-pitfalls/complex-features/state-management',
                },
              ],
            },
            {
              text: 'Bug 排查录',
              link: '/02-pitfalls/bug-hunter/',
              collapsed: true,
              items: [
                {
                  text: '诡异的缓存问题',
                  link: '/02-pitfalls/bug-hunter/cache-weirdness',
                },
                {
                  text: '那个崩溃的 iOS 浏览器',
                  link: '/02-pitfalls/bug-hunter/ios-crash',
                },
              ],
            },
            {
              text: '工具与环境',
              link: '/02-pitfalls/tools-setup/',
              collapsed: true,
              items: [
                {
                  text: 'Vite 配置踩坑',
                  link: '/02-pitfalls/tools-setup/vite-config',
                },
                {
                  text: 'Git 工作流',
                  link: '/02-pitfalls/tools-setup/git-workflow',
                },
              ],
            },
          ],
        },
      ],

      // ─── 🌌 跨域探索 ──────────────────────────────────────────
      '/03-exploration/': [
        {
          text: '🌌 跨域探索',
          items: [
            { text: '总览', link: '/03-exploration/' },
            {
              text: 'Python',
              link: '/03-exploration/python/',
              collapsed: false,
              items: [
                { text: '环境准备', link: '/03-exploration/python/setup' },
                { text: '语法速览', link: '/03-exploration/python/syntax' },
              ],
            },
            {
              text: '后端基础',
              link: '/03-exploration/backend-basics/',
              collapsed: true,
              items: [
                {
                  text: 'HTTP 协议',
                  link: '/03-exploration/backend-basics/http',
                },
                {
                  text: '数据库基础',
                  link: '/03-exploration/backend-basics/database',
                },
              ],
            },
            {
              text: '计算机科学',
              link: '/03-exploration/computer-science/',
              collapsed: true,
              items: [
                {
                  text: '算法刷题',
                  link: '/03-exploration/computer-science/algorithms',
                },
                {
                  text: '网络协议',
                  link: '/03-exploration/computer-science/network',
                },
              ],
            },
          ],
        },
      ],

      // ─── 🗃️ 拓展沙盒 ─────────────────────────────────────────
      '/04-sandbox/': [
        {
          text: '🗃️ 拓展沙盒',
          items: [{ text: '总览', link: '/04-sandbox/' }],
        },
      ],

      // ─── 🛠️ 自用工具 ──────────────────────────────────────────
      '/tools/': [
        {
          text: '🛠️ 自用工具',
          items: [
            { text: '总览', link: '/tools/' },
            { text: '⏳ 倒计时时刻', link: '/tools/countdown' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/' }],
  },
});
