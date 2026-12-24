# Mu X. 学术主页

Vue 3 + TypeScript + Vite SSG，无 Ruby 或 ImageMagick。

## 本地运行

Node.js 22.12+，运行 `npm ci`、`npm run dev`。
`npm run build` 执行类型检查并生成静态站；`npm run preview` 预览。
`npm test` 验证路由开关、项目引用和报告链接。

## 内容维护

- `src/data/site.ts`：姓名、简介、动态及导航。enabled=false 同时隐藏导航、排除 SSG 输出，并阻止客户端进入该模块及子路由。
- `publications.ts`：按 conference、submitted、report 区分会议论文、已投稿论文和技术报告。selected 控制首页精选，me 精确匹配作者高亮。
- `projects.ts`：pinned 控制首页展示，featured 控制项目页主列表。BeamNG 保持为次要独立项目，录制好演示后在 beamng-ltv-mpc 条目设置 demoUrl 即可显示演示链接。
- `projectVisuals.ts` 管理项目视图和演示素材，`researchFigures.ts` 管理方法与结果图注。数据出处与取样范围见 [FIGURE_SOURCES.md](FIGURE_SOURCES.md)。Story 的两幅图直接放在对应段落之后。
- `cv.ts`：教育、工作、技能；将真实 PDF 放入 `public/assets/CV.pdf` 后设置 pdf 为 `/assets/CV.pdf`。未配置时不生成失效下载入口。
- `talks.ts`：报告与教学记录，默认关闭。
- `src/pages/blog/*.md`：Markdown 文章，文件名为 slug。文件开头使用下面的元数据格式：

```markdown
---
title: 文章标题
date: 2026-11-30
language: zh
---
正文
```

未提供的个人成果保持空数组，页面有空状态；请填入真实内容后发布。
仓库卡片采用手选静态配置方案，不依赖在线统计图片或 API。

## GitHub Pages

仓库 Settings → Pages → Source 选择 GitHub Actions。
随附工作流在 main 分支推送时构建并发布；若默认分支不同，请修改工作流。
站点按域名根路径部署（mux2001.github.io）。构建输出含根级 404.html。
