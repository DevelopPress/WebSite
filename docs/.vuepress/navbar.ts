/**
 * 导航栏配置
 * @see https://theme-plume.vuejs.press/config/navigation/
 */

import { defineNavbarConfig } from 'vuepress-theme-plume'

export default defineNavbarConfig([
  { text: '首页', link: '/' },
  { text: '文章', link: '/blog/' },
  { text: '标签', link: '/blog/tags/' },
  { text: '归档', link: '/blog/archives/' },
  {
    text: '知识库',
    items: [
      { text: '社区指南', link: '/guide/README.md' },
      { text: '关于社区', link: '/guide/about.md' },
      { text: '参与贡献', link: '/guide/contributing.md' },
      { text: '行为准则', link: '/guide/conduct.md' },
    ],
  },
  { text: '关于', link: '/guide/about.md' },
])
