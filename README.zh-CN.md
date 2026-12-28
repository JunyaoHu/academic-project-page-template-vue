# Paperform

**一篇论文，一句提示，做出自己的研究项目主页。**

[English](README.md) · **简体中文**

把论文和配图交给 AI 编程助手，让它围绕研究问题设计一个 Vue 网站。你可以先在本地预览，逐项核对页面内容与论文原文，再决定是否发布。网站源码保留在你的项目里。

[**v2 重大更新**](#更新日志) · [用 AI 建站](#用-ai-建站) · [手动搭建](#手动搭建) · [组件指南](skills/academic-project-page/references/components.md)

[官方案例](#官方案例) · [社区作品](#社区作品) · [深度重构](#深度重构)

## 官方案例

[![两种论文展示方式。左侧是可逐件查看的穿搭对比，右侧是电影风格的情绪探索。](docs/gallery.png)](examples/)

| [Garments2Look ↗](examples/garments2look/) | [Emotion-Director ↗](examples/emotion-director/) |
| --- | --- |
| **CVPR 2026 · 整套穿搭虚拟试衣** | **IEEE TAFFC 2026 · 情绪图像生成** |
| 从五套参考穿搭中选一套，对照三种方法的结果与真实照片。移动放大镜，看看外套的开合是否一致，包带有没有消失。 | 保持画面主体不变，切换想表达的情绪。浏览论文中的八个示例，阅读改写后的提示词，再对比三组不同艺术风格的处理效果。 |
| [查看完整页面截图](docs/garments2look.jpg) · [论文原文](https://arxiv.org/abs/2603.14153) | [查看完整页面截图](docs/emotion-director.jpg) · [期刊记录](https://doi.org/10.1109/TAFFC.2026.3734474) |

点击案例标题，在 GitHub 上会进入源码目录，在本地 README 预览中会打开交互页面。两个案例都是独立的模板演示，使用已有论文配图，浏览器不会实时生成图像。

## 社区作品

**Built with Paperform** · 这里收录保留模板结构的项目。SePer 使用早期版本。

<table>
<tr>
<td width="40%"><a href="https://sepermetric.github.io/"><img src="docs/community/seper.jpg" alt="SePer · 旧版模板 · 信息检索"></a></td>
<td><strong><a href="https://sepermetric.github.io/">SePer ↗</a></strong><br><sub>旧版模板 · 信息检索</sub><p>检索到的文档究竟有没有帮助？SePer 用一张彩色说明卡引出问题，再把指标的计算过程拆成可读的步骤。</p><a href="https://github.com/sepermetric/sepermetric.github.io/blob/main/src/App.vue">查看旧版组件结构</a></td>
</tr>
</table>

> **用 v2 做了论文主页？** [推荐你的作品](EXAMPLES.md)，告诉我们读者最值得尝试的一处交互。

## 深度重构

**Evolved from Paperform** · 这些项目从早期模板起步，后来由各自团队重新设计。点击截图访问现站，点击源码链接回看变化。

<table>
<tr>
<td width="40%"><a href="https://auraluxmuse.github.io/"><img src="docs/community/auraluxmuse.jpg" alt="AuraLuxMuse · 舞台灯光 · 独立静态站"></a></td>
<td><strong><a href="https://auraluxmuse.github.io/">AuraLuxMuse ↗</a></strong><br><sub>舞台灯光 · 独立静态站</sub><p>深色画布让灯光成为主角。并排的流程图展示了设计师如何从音乐出发，以及模型接手了哪些步骤。</p><a href="https://github.com/AuraLuxMuse/auraluxmuse.github.io/blob/legacy-main/README.md">查看旧版 Vue 项目说明</a></td>
</tr>
<tr>
<td width="40%"><a href="https://koorye.github.io/PCD/"><img src="docs/community/pcd.jpg" alt="PCD · 机器人控制 · 遮挡对比"></a></td>
<td><strong><a href="https://koorye.github.io/PCD/">PCD ↗</a></strong><br><sub>机器人控制 · 遮挡对比</sub><p>同一个机器人场景，遮住目标物体会怎样？四格画面先展示输入差异，读者再往下看动作结果。</p><a href="https://github.com/Koorye/PCD/commit/6c624c30">查看页面重构提交</a></td>
</tr>
<tr>
<td width="40%"><a href="https://koorye.github.io/Inspire/"><img src="docs/community/inspire.jpg" alt="InSpire · 机器人控制 · 空间推理"></a></td>
<td><strong><a href="https://koorye.github.io/Inspire/">InSpire ↗</a></strong><br><sub>机器人控制 · 空间推理</sub><p>与 PCD 共用一套版式，InSpire 却从一段机器人操作场景讲起。读者可以沿着空间指令，逐项对照模型的动作。</p><a href="https://github.com/Koorye/Inspire/commit/53c5c760">查看页面重构提交</a></td>
</tr>
</table>

## 在本地体验官方案例

准备好 Node.js 22.12 或更高版本和 npm，在仓库根目录运行以下命令。

~~~sh
npm ci
npm run showcase
npm run preview:showcase
~~~

打开[案例展示区](http://127.0.0.1:5191/#examples)、[Garments2Look](http://127.0.0.1:5191/examples/garments2look/)、[Emotion-Director](http://127.0.0.1:5191/examples/emotion-director/) 或[中文版 README](http://127.0.0.1:5191/readme/zh.html)。展示站单独构建，不会覆盖你的论文页面，也不影响常规的 GitHub Pages 构建。

## 用 AI 建站

在 AI 编程助手中打开仓库，让助手能读取论文和允许分享的配图。复制下面这段提示词即可开始。

> 请按照 skills/academic-project-page/SKILL.md 为我的论文制作本地项目主页。先核对发表版本和作者顺序，再找出论文要回答的核心问题，围绕最能回答它的图来设计页面。保留研究局限和署名信息。完成后给我看桌面和手机预览，列出不同来源之间的出入和代码改动。不要发布。

1. **核对论文版本。** 对照目标稿件与正式发表记录，检查标题、作者顺序、作者注释和图号。
2. **选择交互方式。** 可以让读者对比同一样本在不同方法下的结果，同步播放对齐的视频，或为定理和推导留出充足的阅读空间。
3. **检查成品。** 核对链接、研究结论与图注，查看浅色和深色模式截图，测试键盘操作与窄屏布局。

[建站 Skill](skills/academic-project-page/SKILL.md) 由你自己的编程助手执行。模板不内置模型 API 密钥，也不提供文件上传服务。处理保密稿件前，请先了解助手如何使用你的数据，并把私有材料存放在仓库之外。

## 手动搭建

在仓库根目录新建 UTF-8 编码的 `paper.json`。以下内容为虚构示例。

~~~json
{
  "title": "视觉对比研究",
  "authors": [{"name": "示例作者"}],
  "abstract": "本示例仅用于预览本地布局，不包含实验结论。"
}
~~~

运行 `npm run dev`，打开终端显示的网址。修改配置后请重启开发服务器。如果没有 `paper.json`，网站会显示默认组件示例。

| 想展示的内容 | 在 paper.json 中填写 |
| --- | --- |
| 核心结果 | `teaser`，可选 `image`、`compare` 或 `video` |
| 同一样本的多种图像结果 | `samples`，按展示顺序填写 `methods` |
| 时间对齐的视频 | `clips` 和 `fps` |
| 三维高斯场景 | `scene` |
| 正文、插图或引用 | `sections` 和 `bibtex` |
| 作者、实验室或机构主页 | `authors`、`homeLinks` 和 `institutions` |

把已获授权的文件放在 `public/paper` 下，引用时使用 `paper/figure.jpg` 这样的路径。没有数据的字段可以省略。详见[配置说明](skills/academic-project-page/references/content.md)、[链接核验指南](skills/academic-project-page/references/links.md)和[论文版本检查清单](skills/academic-project-page/references/versions.md)。

<details>
<summary><strong>展开查看默认组件示例</strong></summary>

![Paperform 默认模板，拖动分隔线即可对比处理前后的图像](docs/template.jpg)

默认页面使用演示数据和滤镜，包含 Markdown、公式、图表、表格、同步播放、三维网格和高斯泼溅查看器。同步播放时请使用已对齐且帧率一致的视频，并确保服务器支持 HTTP 范围请求。视频控件用于目视对比。

</details>

## 验证与部署

~~~sh
npx playwright install chromium
npm run verify
npm run preview
~~~

如需使用已安装的 Edge，将环境变量 `PW_CHANNEL` 设为 `msedge`。验证流程会检查配置、构建当前网站，并在 390 和 1440 像素宽度下测试布局。研究内容的准确性、素材授权和外部链接仍需另行核对。

| 命令 | 用途 |
| --- | --- |
| `npm run check` | 检查配置，并测试无效配置能否被正确拒绝 |
| `npm run build` | 将当前网站构建到 `dist` |
| `npm run demo` | 将默认模板构建到 `dist-demo` |
| `npm run showcase` | 将双语 README、展示区和两个案例构建到 `dist-showcase` |
| `npm test` | 在浏览器中测试当前的 `dist` 构建产物 |

工作流会检查拉取请求和推送。推送到 `main` 且构建成功后，工作流会将 `dist` 发布到 `gh-pages`。系统会自动识别 GitHub 项目路径。自定义域名根目录可将 `VITE_BASE` 设为 `/`，部署在子目录时可设为 `/repo/`。请提供以斜杠结尾的规范网址，确保社交分享图片路径能正确解析。若要单独部署多页面展示站，请先阅读[展示站说明](examples/README.md)。

## 更新日志

### 2026-12-29 · Paperform v2 重大更新（本地预览，尚未发布）

[阅读 v2.0 更新说明](RELEASE-NOTES.zh-CN.md)

现在可以从论文 PDF 和配图开始，让 AI 编程助手根据论文的核心问题设计主页。也可以只写一个 `paper.json`，手动配置页面。

- **从论文到网页**　新增建站 Skill，指导助手核对论文版本、作者顺序、图号和主页链接，再决定用哪张图、哪种交互来讲清研究结果。
- **两篇论文，两种设计**　[Garments2Look](examples/garments2look/) 用放大镜对比穿搭细节，[Emotion-Director](examples/emotion-director/) 让读者切换情绪、对照提示词与图像。两个案例都能在本地运行。
- **交互与排版**　支持同步对比视频、分享当前图例状态和切换明暗模式。优化拖动手感，修复视频偏移、公式区域出现多余滚动条的问题，统一 Markdown 代码和 BibTeX 字体。
- **构建与检查**　按需加载组件和素材，增加配置校验与桌面、移动布局测试。案例展示站单独构建。

**旧版迁移提醒**　v2 调整了组件目录和页面入口。若你曾直接修改 `src/components/sections/Title.vue` 等文件，请保留旧站副本，在新目录中按[配置说明](skills/academic-project-page/references/content.md)迁移内容和素材。自定义组件需逐项适配，预览确认后再替换旧站。

## 参与贡献与署名

[推荐你的作品](EXAMPLES.md) · [贡献指南](CONTRIBUTING.md) · [素材来源与许可清单](NOTICES.md) · [发布前检查](docs/RELEASE.md)

设计灵感来自 [Nerfies](https://nerfies.github.io/)。原网站标注了 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。当前仓库未单独声明软件许可证。第三方图片、音视频、字体和模型各自适用原有许可条款，再分发前请核实使用权限。
