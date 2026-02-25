import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: "Maya 的博客",
  description: "ACG 作品集与技术博客",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/hilegal' },
      { text: '博客', link: '/posts/' },
      { text: '关于', link: '/about' }
    ],
    sidebar: {
      '/projects/': [
        {
          text: '项目展示',
          items: [
            { text: 'HiLegal 项目', link: '/projects/hilegal' }
          ]
        }
      ],
      '/posts/': [
        {
          text: '技术博客',
          items: [
            { text: '我的第一篇文章', link: '/posts/first-post' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ]
  }
})
