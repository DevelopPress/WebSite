---
title: 参与贡献
createTime: 2026/12/05 20:53:50
permalink: /guide/pm9vkaaf/
---

# 参与贡献

感谢你愿意为开发社区出一份力！无论贡献大小，都非常欢迎。

## 贡献的形式

- 撰写或修订技术文章（`docs/blog/`）
- 完善知识库文档（`docs/guide/`）
- 修复错别字、优化排版
- 报告 Bug、提出功能建议
- 参与 Issue 与 PR 的讨论

## 贡献流程

1. **Fork 仓库**：将 [DevelopPress/WebSite](https://github.com/DevelopPress/WebSite) Fork 到你的账号下。
2. **新建分支**：从 `main` 分支创建一个描述性的分支，例如 `feat/add-vue-tips`。
3. **修改内容**：在对应目录下编辑 Markdown 文件。
4. **本地预览**：运行 `npm run docs:dev`，确认内容渲染正常。
5. **提交 PR**：推送到你的 Fork，然后向主仓库发起 Pull Request。
6. **等待审查**：维护者会尽快 review，可能会提出一些修改建议。
7. **合并发布**：PR 合并后，GitHub Actions 会自动构建并部署到线上。

## 写作规范

- 标题清晰，正文分段合理，避免大段密集文字。
- 代码块请标注语言，便于语法高亮。
- 图片等静态资源放入 `docs/.vuepress/public/` 目录。
- 文章顶部填写 `title`、`tags` 等 Frontmatter。

## 提交信息

请使用清晰、描述性的提交信息，例如：

```text
feat(blog): 添加 Vue 3 组合式 API 入门文章
docs(guide): 完善参与贡献流程
fix: 修正首页链接指向
```

期待你的第一个 PR 🚀
