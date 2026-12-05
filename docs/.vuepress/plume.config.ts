/**
 * Plume 主题配置（支持热更新，修改后无需重启服务）
 * - @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * - @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 */

import { defineThemeConfig } from 'vuepress-theme-plume'
import collections from './collections'
import navbar from './navbar'

export default defineThemeConfig({
  // 禁用深色模式切换按钮，默认亮色
  appearance: false,

  // 自定义页脚，去掉默认的 "Powered by VuePress & Plume"
  footer: {
    message: '开发社区 © 2026 · 汇聚开发者的力量',
  },

  // 导航栏 Logo
  logo: '/logo.png',
  logoDark: '/logo.png',

  // 社交链接
  social: [
    { icon: 'github', link: 'https://github.com/DevelopPress/WebSite' },
  ],
  navbarSocialInclude: ['github'],

  /**
   * 社区资料卡片
   * @see https://theme-plume.vuejs.press/config/theme/#profile
   */
  profile: {
    avatar: '/logo.png',
    name: '开发社区',
    description: '分享、交流、共同成长的开发者家园',
    circle: false,
    location: '全球',
    organization: 'DevelopPress',
    layout: 'right',
  },

  navbar,
  collections,
})
