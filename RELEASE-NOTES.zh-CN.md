# Paperform v2.0

**从一篇论文开始，做出适合这项研究的主页。**

[English](RELEASE-NOTES.md) · **简体中文** · [返回 README](README.zh-CN.md)

2026-12-29 · 在线预览 · 更新说明草稿

过去，换一篇论文往往要逐个修改 Vue 组件。现在可以把 PDF 和获准使用的配图交给编程助手，让它先找出最值得读者看的结果，再设计页面。想自己控制内容和顺序，也可以直接编辑 `paper.json`。

## 两篇论文，两个设计选择

[![穿搭细节对比与情绪图像探索](docs/gallery.png)](examples/)

- **[Garments2Look](examples/garments2look/)**　包带还在吗？外套的开合对吗？选一套穿搭，移动放大镜，在同一位置对照三种方法的结果和真实照片。
- **[Emotion-Director](examples/emotion-director/)**　主体不变，情绪如何改变画面？切换情绪，查看对应的图像和改写后的提示词，再对比艺术风格。

两页均为独立演示，使用已有配图。切换样本无需调用图像生成服务。

## 给作者和读者的变化

- **论文核对**　[建站 Skill](skills/academic-project-page/SKILL.md) 指导助手核对发表版本、作者顺序、图号和主页链接。来源冲突时列出差异，保留研究局限与署名。
- **交互阅读**　支持拖动图像分隔线、同步对比视频、分享当前示例状态，以及从页面访问作者、实验室和机构主页。
- **阅读细节**　修正视频偏移和公式区域多余的滚动条，统一代码与 BibTeX 排版，支持明暗模式和减少动效偏好。
- **构建与验证**　按需加载组件，将案例站与个人论文站分开构建。新增配置检查、浏览器测试和构建依赖许可清单。

## 从旧版迁移

1. 保留旧站副本，在新目录安装 Node.js 22.12 或更高版本及 npm。运行 `npm ci`。
2. 旧版的 `Title.vue` 等组件已调整。按[配置说明](skills/academic-project-page/references/content.md)把标题、作者、正文和链接迁入 `paper.json`，获准使用的文件放入 `public/paper/`。自定义组件需单独适配。
3. 运行 `npx playwright install chromium` 和 `npm run verify`，再用 `npm run preview` 核对页面。若只想查看两个案例，运行 `npm run showcase` 和 `npm run preview:showcase`。

## 发布前还需确认

部分三维和图表组件仍较大。旧站设计的许可声明、软件代码的授权范围和论文配图的使用权需要分别核对。案例、截图及默认素材仍待确认再分发权限。详见[来源与许可清单](NOTICES.md)。预览站独立部署，未发布版本标签。
