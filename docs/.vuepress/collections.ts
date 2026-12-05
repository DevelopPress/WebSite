/**
 * 内容集合配置
 * @see https://theme-plume.vuejs.press/guide/collection/
 *
 * post 集合：碎片化文章（博客 / 专栏），生成列表页、标签页、归档页。
 * doc  集合：结构化文档（知识库 / 手册），生成侧边栏导航。
 */
import { defineCollection, defineCollections } from 'vuepress-theme-plume'

const blog = defineCollection({
  type: 'post',
  dir: 'blog',
  title: '文章',
  link: '/blog/',
})

const guide = defineCollection({
  type: 'doc',
  dir: 'guide',
  linkPrefix: '/guide',
  title: '知识库',
  // 根据文件结构自动生成侧边栏
  sidebar: 'auto',
})

export default defineCollections([blog, guide])
