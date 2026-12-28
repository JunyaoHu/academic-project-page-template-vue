# Paperform

**One paper. One prompt. Your own research website.**

**English** · [简体中文](README.zh-CN.md)

Paperform turns a manuscript and its figures into a Vue research page with the help of your coding assistant. Start with a local preview, inspect the evidence, and keep the source.

[**Live demo ↗**](https://junyaohu.github.io/academic-project-page-template-vue/) · [Start with AI](#start-with-ai) · [Build by hand](#build-by-hand) · [Community](#built-with-paperform) · [Changelog](#changelog)

## Official Examples

[![Two paper designs. An editorial outfit viewer and a cinematic emotion explorer.](docs/gallery.png)](https://junyaohu.github.io/academic-project-page-template-vue/#examples)

**[Garments2Look ↗](https://junyaohu.github.io/academic-project-page-template-vue/examples/garments2look/)** · CVPR 2026 · Outfit-level virtual try-on

Pick an outfit and move the magnifier to compare coat openings and bag straps across three methods and a reference photograph. [Paper](https://arxiv.org/abs/2603.14153) · [Full layout](docs/garments2look.jpg)

**[Emotion-Director ↗](https://junyaohu.github.io/academic-project-page-template-vue/examples/emotion-director/)** · IEEE TAFFC 2026 · Affective image generation

Keep the subject fixed and switch emotions. Explore eight examples alongside their rewritten prompts, then compare three pairs of artistic treatments. [Journal record](https://doi.org/10.1109/TAFFC.2026.3734474) · [Full layout](docs/emotion-director.jpg)

Both demos use existing paper figures. No images are generated in the browser. [Example source](examples/README.md) · [Component guide](skills/academic-project-page/references/components.md)

## Built with Paperform

SePer retains the component structure of an earlier version.

<table>
<tr>
<td width="40%"><a href="https://sepermetric.github.io/"><img src="docs/community/seper.jpg" alt="SePer · Legacy template · Information retrieval"></a></td>
<td><strong><a href="https://sepermetric.github.io/">SePer ↗</a></strong><br><sub>Legacy template · Information retrieval</sub><p>Did the retrieved document help? SePer introduces the metric with a color-coded example, then walks through the calculation.</p><a href="https://github.com/sepermetric/sepermetric.github.io/blob/main/src/App.vue">Explore the original components</a></td>
</tr>
</table>

> **Built a page with v2?** [Submit your site](EXAMPLES.md) and tell us which interaction readers should try first.

## Run the examples locally

Use Node 22.12+ and npm. From the repository root run

~~~sh
npm ci
npm run showcase
npm run preview:showcase
~~~

Open [the gallery](http://127.0.0.1:5191/#examples), [Garments2Look](http://127.0.0.1:5191/examples/garments2look/), [Emotion-Director](http://127.0.0.1:5191/examples/emotion-director/) or [this README](http://127.0.0.1:5191/readme/). The local showcase uses its own build directory. It leaves your own paper and the normal Pages build alone.

## Start with AI

Open the repository in your coding assistant. Give it access to the manuscript and the figures you can share. Paste the following request.

> Use skills/academic-project-page/SKILL.md to build a local website for my paper. Check the publication version and author order first. Find the central question and design the page around the figure that answers it. Preserve limitations and credits. Show me the desktop and mobile previews, source discrepancies and diff. Do not publish.

1. **Match the publication.** Check title, byline, author notes and figure numbers against the intended manuscript and official record.
2. **Choose the interaction.** Follow one sample across methods, synchronize matched videos, or give a theorem enough space to read.
3. **Review the result.** Inspect links, claims, captions, light and dark screenshots, keyboard controls and narrow layouts.

The [authoring skill](skills/academic-project-page/SKILL.md) runs through your own assistant. The template has no model API key or upload service. Check your assistant’s data handling before using a confidential manuscript. Keep private sources outside the repository.

## Build by hand

Create a UTF-8 file named paper.json at the repository root. This small example uses fictional content.

~~~json
{
  "title": "A study of visual comparisons",
  "authors": [{"name": "Example Author"}],
  "abstract": "A local layout example without experimental claims."
}
~~~

Run npm run dev and open the printed URL. Restart the server after changing the manifest. Without paper.json the site opens the component gallery.

| You have | Add to paper.json |
| --- | --- |
| A key result | teaser with image, compare or video |
| Matched image outputs | samples with ordered methods |
| Time-aligned video | clips and fps |
| A Gaussian scene | scene |
| Text, figures or a citation | sections and bibtex |
| Author, lab or institution pages | authors, homeLinks and institutions |

Put approved files under public/paper and use paths like paper/figure.jpg. Leave out missing data. Read the [manifest contract](skills/academic-project-page/references/content.md), [link protocol](skills/academic-project-page/references/links.md) and [version checklist](skills/academic-project-page/references/versions.md).

<details>
<summary><strong>See the default component gallery</strong></summary>

![Paperform default template with a draggable before-and-after figure](docs/template.jpg)

The default example uses illustrative data and filters. It also includes Markdown, equations, charts, tables, synchronized playback, a mesh viewer and a Gaussian splat viewer. Use aligned clips with matching frame rates on a server with HTTP range support. The video controls are for visual inspection.

</details>

## Verify and deploy

~~~sh
npx playwright install chromium
npm run verify
npm run preview
~~~

Set PW_CHANNEL to msedge to use installed Edge. Verification checks the manifest, builds the selected site and exercises 390px and 1440px layouts. Inspect scientific accuracy, rights and external links separately.

| Command | Output |
| --- | --- |
| npm run check | Manifest validation and negative tests |
| npm run build | Selected site in dist |
| npm run demo | Default template in dist-demo |
| npm run showcase | Bilingual README, gallery and both studies in dist-showcase |
| npm test | Browser checks for the selected dist |

This repository publishes the full showcase to GitHub Pages after checks pass on `v2`. In your own repository, the `main` workflow publishes `dist` to `gh-pages`. GitHub project paths are detected automatically. Set VITE_BASE to / for a custom root domain or /repo/ for a subpath. Provide a canonical URL ending in a slash for social image resolution. See [showcase notes](examples/README.md) before preparing a separate multi-page deployment.

## Changelog

### 2026-12-29 · Paperform v2 major update (public preview)

[Read the v2.0 release notes](RELEASE-NOTES.md)

Start with a paper PDF and figures. Your coding assistant can design the page around the paper’s central question, or you can configure the site yourself in `paper.json`.

- **From paper to page.** The new authoring skill guides your assistant through publication versions, author order, figure numbers and homepage links before it selects a figure and an interaction to explain the result.
- **Two working examples.** Inspect outfit details with the magnifier in [Garments2Look](examples/garments2look/) or switch emotions and compare prompts with images in [Emotion-Director](examples/emotion-director/). Both run locally.
- **Interaction and typography.** Compare synchronized videos, share the current figure state and switch between light and dark modes. The divider moves more smoothly, videos stay centered, equations have room to render and Markdown code shares a typeface with BibTeX.
- **Build and verification.** Load components and assets as needed, validate the manifest and test desktop and mobile layouts. The showcase builds separately.

**Migrating an existing site?** The component layout and page entry points have changed. If you edited files such as `src/components/sections/Title.vue` directly, keep a copy of your site. Move content and assets into a fresh checkout using the [manifest guide](skills/academic-project-page/references/content.md). Adapt custom components individually and preview before replacing your site.

## Contribute and credit

[Submit your site](EXAMPLES.md) · [Contribution guide](CONTRIBUTING.md) · [Source and license inventory](NOTICES.md) · [Release checks](docs/RELEASE.md)

Inspired by [Nerfies](https://nerfies.github.io/). The original website carries a [CC BY-SA 4.0 notice](https://creativecommons.org/licenses/by-sa/4.0/). No separate software license is declared. Third-party figures, media, fonts and models retain their respective terms. Check reuse rights before redistribution.
