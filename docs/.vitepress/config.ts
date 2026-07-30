import { defineConfig } from 'vitepress';
import { codeInspectorPlugin } from 'code-inspector-plugin';

export default defineConfig({
  vite: {
    plugins: [codeInspectorPlugin({ bundler: 'vite' })],
  },
  lang: 'zh-CN',
  base: '/maya-blog/', // 👈 新增这一行！注意前后都必须有斜杠 '/'
  ignoreDeadLinks: true,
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
              text: 'Nuxt框架',
              link: '/01-foundation/Nuxt框架/',
              collapsed: false,
              items: [
                { text: 'Nuxt + BFF + AI 接口分层方案', link: '/01-foundation/Nuxt框架/Nuxt + BFF + AI 接口分层方案' },
                { text: '完整 Nuxt 3 项目启动模板', link: '/01-foundation/Nuxt框架/完整 Nuxt 3 项目启动模板' },
              ],
            },
            {
              text: '基础概念',
              link: '/01-foundation/基础概念/',
              collapsed: false,
              items: [
                { text: 'Jenkins', link: '/01-foundation/基础概念/Jenkins' },
                { text: 'Nextjs', link: '/01-foundation/基础概念/Nextjs' },
                { text: 'Nodejs和Nginx', link: '/01-foundation/基础概念/Nodejs和Nginx' },
                { text: 'nvm（node版本管理工具）', link: '/01-foundation/基础概念/nvm（node版本管理工具）' },
                { text: 'pnpm', link: '/01-foundation/基础概念/pnpm' },
                { text: '容器化部署 Docker', link: '/01-foundation/基础概念/容器化部署 Docker：基于nginx的dist' },
              ],
            },
            {
              text: '底层原理',
              link: '/01-foundation/底层原理/',
              collapsed: false,
              items: [
                { text: 'JS 中的 Document对象', link: '/01-foundation/底层原理/JS 中的 Document对象' },
                { text: 'JavaScript Promise 执行器', link: '/01-foundation/底层原理/JavaScript Promise 执行器函数详解' },
                { text: 'Vue2+composition-api与Vue3', link: '/01-foundation/底层原理/Vue2+composition-api与Vue3' },
                { text: 'Vue2中的组合式API', link: '/01-foundation/底层原理/Vue2中的组合式API' },
                { text: 'Vue中响应式数据的存储', link: '/01-foundation/底层原理/vue中const定义的响应式数据存放在栈中还是堆中？' },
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
              text: 'Antigravity',
              link: '/05-advanced/Antigravity/',
              collapsed: false,
              items: [
                { text: 'Antigravity CLI', link: '/05-advanced/Antigravity/Antigravity CLI' },
              ],
            },
            {
              text: 'SDD（规范驱动开发）',
              link: '/05-advanced/SDD（规范驱动开发）/',
              collapsed: false,
              items: [
                { text: '前端+AI协作开发SOP', link: '/05-advanced/SDD（规范驱动开发）/前端+AI协作开发SOP' },
                { text: '前端AI Coding探索与心得', link: '/05-advanced/SDD（规范驱动开发）/前端AI Coding探索与心得' },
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
              text: '复杂组件实现',
              link: '/02-pitfalls/复杂组件实现/',
              collapsed: false,
              items: [
                { text: '分页勾选表格数据弹窗回显逻辑', link: '/02-pitfalls/复杂组件实现/分页勾选表格数据弹窗回显逻辑' },
              ],
            },
            {
              text: '组件封装实例',
              link: '/02-pitfalls/组件封装实例/',
              collapsed: false,
              items: [
                { text: 'PageLayout：管理后台CURD页面样式组件', link: '/02-pitfalls/组件封装实例/PageLayout：管理后台CURD页面样式组件' },
                { text: 'ResizeBar可调整大小面板', link: '/02-pitfalls/组件封装实例/ResizeBar可调整大小的面板或分隔功能' },
              ],
            },
            {
              text: '项目中遇到的问题',
              link: '/02-pitfalls/项目中遇到的问题/',
              collapsed: false,
              items: [
                { text: 'Safari 浏览器兼容问题', link: '/02-pitfalls/项目中遇到的问题/Safari浏览器兼容问题' },
                { text: '组件挂载、销毁逻辑与路由跳转', link: '/02-pitfalls/项目中遇到的问题/组件挂载逻辑、销毁逻辑&路由跳转' },
              ],
            },
          ],
        },
      ],

      // ─── 🗃️ 拓展沙盒 ─────────────────────────────────────────
      '/04-sandbox/': [
        {
          text: '🗃️ 拓展沙盒',
          items: [
            { text: '总览', link: '/04-sandbox/' },
            { text: 'HiLegal官网', link: '/04-sandbox/HiLegal官网/' },
            { text: 'HiLegal管理后台', link: '/04-sandbox/HiLegal管理后台/' },
            { text: '个人博客', link: '/04-sandbox/个人博客/' },
            { text: '睿契官网', link: '/04-sandbox/睿契官网/' },
          ],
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
