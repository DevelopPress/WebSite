# 开发社区（DevelopPress）

基于 [VuePress](https://v2.vuepress.vuejs.org/zh/) + [Plume 主题](https://theme-plume.vuejs.press/) 构建的开发者社区静态网站，部署于 GitHub Pages。

👉 在线访问：https://developpress.github.io/WebSite/

## 本地开发

```sh
npm install
npm run docs:dev      # 启动开发服务器（http://localhost:8080/WebSite/）
npm run docs:build    # 构建生产产物
```

## 目录结构

```text
docs/
├── .vuepress/   # 站点配置与静态资源
├── blog/        # 博客文章
└── guide/       # 知识库文档
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages（见 `.github/workflows/deploy.yml`）。

## 参与贡献

欢迎提交 Issue 与 PR！详见 [社区指南](https://developpress.github.io/WebSite/guide/README.md)。
