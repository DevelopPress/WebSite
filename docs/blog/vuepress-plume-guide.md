---
title: 用 VuePress + Plume 搭建社区站点
createTime: 2026/12/05 14:00:00
tags:
  - VuePress
  - 教程
  - 前端
permalink: /blog/w5ar4t2q/
---

# 用 VuePress + Plume 搭建社区站点

本社区本身就是一个很好的例子：它基于 [VuePress](https://v2.vuepress.vuejs.org/zh/) 静态站点生成器，以及 [Plume](https://theme-plume.vuejs.press/) 主题搭建，并部署在 GitHub Pages 上。下面简要记录搭建思路。

## 为什么选择 VuePress + Plume

- **内容优先**：全部内容用 Markdown 编写，专注写作，无需操心页面模板。
- **开箱即用**：Plume 主题内置了博客、文档、搜索、标签、归档等社区常用功能。
- **静态部署**：构建产物是纯静态文件，可以托管在 GitHub Pages、Vercel、Netlify 等任意平台。
- **SEO 友好**：服务端渲染生成静态 HTML，搜索引擎友好，也便于生成 sitemap 与 RSS。

## 项目结构

```text
docs/
├── .vuepress/
│   ├── config.ts        # VuePress 基础配置（base、语言、构建工具）
│   ├── plume.config.ts  # Plume 主题配置（Logo、导航、资料等，支持热更新）
│   ├── navbar.ts        # 导航栏配置
│   ├── collections.ts   # 内容集合配置（博客 / 知识库）
│   └── public/          # 静态资源（Logo、favicon）
├── blog/                # 博客文章集合
└── guide/               # 知识库文档集合
```

## 关键配置：GitHub Pages 的 base

部署在 GitHub Pages 的项目站点时，访问路径形如 `https://<user>.github.io/<repo>/`，因此必须在 `config.ts` 中配置 `base`：

```ts
export default defineUserConfig({
  base: '/WebSite/', // 仓库名 WebSite
  // ...
})
```

否则构建后的静态资源与页面链接会指向根路径，导致线上 404、页面空白。这也是部署类静态站点最常见的坑之一。

## 部署到 GitHub Pages

通过 GitHub Actions 自动构建并部署：

1. 推送到 `main` 分支触发工作流。
2. 工作流执行 `npm ci` 与 `npm run docs:build`。
3. 上传构建产物为 Pages Artifact。
4. 部署到 GitHub Pages。

完整配置见仓库 `.github/workflows/deploy.yml`。

## 本地开发

```sh
npm install
npm run docs:dev      # 启动开发服务器
npm run docs:build    # 构建生产产物
```

希望这篇文章能帮助你快速上手。如果你也在搭建类似的社区站点，欢迎交流。
