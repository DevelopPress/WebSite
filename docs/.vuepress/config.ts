/**
 * VuePress 基础配置
 * - @see https://theme-plume.vuejs.press/config/intro/ 配置说明
 * - @see https://theme-plume.vuejs.press/config/theme/ 主题配置项
 *
 * 修改此文件会重启 vuepress 服务。支持热更新的配置（navbar / profile 等）
 * 建议放在同级的 plume.config.ts 中，避免两地重复配置。
 */

import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'
import { plumeTheme } from 'vuepress-theme-plume'

// GitHub Pages 项目站点路径为 /WebSite/，必须设置 base，否则线上资源 404
const BASE = '/WebSite/'

export default defineUserConfig({
  base: BASE,
  lang: 'zh-CN',
  title: '开发社区',
  description: '开发社区 —— 汇聚开发者的力量，分享技术，交流经验，共同成长。',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}favicon.png` }],
    ['meta', { name: 'theme-color', content: '#7c5cff' }],
  ],

  bundler: viteBundler(),
  shouldPrefetch: false,

  theme: plumeTheme({
    // 部署域名，用于生成 sitemap 与 SEO 内容（结合 base 生成完整 URL）
    hostname: 'https://developpress.github.io',
    // 生成「编辑此页」链接
    docsRepo: 'DevelopPress/WebSite',
    docsBranch: 'main',
    docsDir: 'docs',
    editLink: true,
    lastUpdated: true,
    contributors: true,
  }),
})
