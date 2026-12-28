# Paperform

**One paper. One prompt. Your own research website.**

**English** · [简体中文](README.zh-CN.md)

Paperform turns a manuscript and its figures into a Vue research page with the help of your coding assistant. Start with a local preview, inspect the evidence, and keep the source.

[**What’s new in v2**](#changelog) · [Start with AI](#start-with-ai) · [Build by hand](#build-by-hand) · [Component guide](skills/academic-project-page/references/components.md)

[Official Examples](#official-examples) · [Built with Paperform](#built-with-paperform) · [Evolved from Paperform](#evolved-from-paperform)

## Official Examples

[![Two paper designs. An editorial outfit viewer and a cinematic emotion explorer.](docs/gallery.png)](examples/)

| [Garments2Look ↗](examples/garments2look/) | [Emotion-Director ↗](examples/emotion-director/) |
| --- | --- |
| **CVPR 2026 · Outfit-level virtual try-on** | **IEEE TAFFC 2026 · Affective image generation** |
| Start with five reference outfits. Follow the same look through three methods and ground truth. Move the magnifier to inspect where a coat opens or a bag strap disappears. | Keep the subject fixed and change the intended emotion. Compare eight manuscript examples, read their rewritten prompts and examine three pairs of artistic treatments. |
| [View the full layout](docs/garments2look.jpg) · [Source paper](https://arxiv.org/abs/2603.14153) | [View the full layout](docs/emotion-director.jpg) · [Journal record](https://doi.org/10.1109/TAFFC.2026.3734474) |

The case links open source folders on GitHub and interactive pages in the local README. Both studies use supplied figures. They are independent template demonstrations. No images are generated in the browser.

## Built with Paperform

These projects retain the template structure. SePer uses an earlier version.

<table>
<tr>
<td width="40%"><a href="https://sepermetric.github.io/"><img src="docs/community/seper.jpg" alt="SePer · Legacy template · Information retrieval"></a></td>
<td><strong><a href="https://sepermetric.github.io/">SePer ↗</a></strong><br><sub>Legacy template · Information retrieval</sub><p>Did the retrieved document help? SePer introduces the metric with a color-coded example, then walks through the calculation.</p><a href="https://github.com/sepermetric/sepermetric.github.io/blob/main/src/App.vue">Explore the original components</a></td>
</tr>
</table>

> **Built a page with v2?** [Submit your site](EXAMPLES.md) and tell us which interaction readers should try first.

## Evolved from Paperform

These teams started with an earlier template and redesigned their sites. Open a screenshot to visit the live page or follow the source links to trace the changes.

<table>
<tr>
<td width="40%"><a href="https://auraluxmuse.github.io/"><img src="docs/community/auraluxmuse.jpg" alt="AuraLuxMuse · Stage lighting · Static site"></a></td>
<td><strong><a href="https://auraluxmuse.github.io/">AuraLuxMuse ↗</a></strong><br><sub>Stage lighting · Static site</sub><p>A dark canvas puts the lights center stage. Side-by-side diagrams show how designers work from music and which steps the model takes on.</p><a href="https://github.com/AuraLuxMuse/auraluxmuse.github.io/blob/legacy-main/README.md">Read the archived Vue project notes</a></td>
</tr>
<tr>
<td width="40%"><a href="https://koorye.github.io/PCD/"><img src="docs/community/pcd.jpg" alt="PCD · Robot control · Masked observations"></a></td>
<td><strong><a href="https://koorye.github.io/PCD/">PCD ↗</a></strong><br><sub>Robot control · Masked observations</sub><p>What changes when the target object disappears? Four panels pair original and masked views before the reader compares the resulting actions.</p><a href="https://github.com/Koorye/PCD/commit/6c624c30">See the redesign commit</a></td>
</tr>
<tr>
<td width="40%"><a href="https://koorye.github.io/Inspire/"><img src="docs/community/inspire.jpg" alt="InSpire · Robot control · Spatial reasoning"></a></td>
<td><strong><a href="https://koorye.github.io/Inspire/">InSpire ↗</a></strong><br><sub>Robot control · Spatial reasoning</sub><p>InSpire uses the same layout as PCD but opens with a robot task. Follow a spatial instruction through the examples to see how the robot responds.</p><a href="https://github.com/Koorye/Inspire/commit/53c5c760">See the rebuild commit</a></td>
</tr>
</table>

## Run the official examples

Use Node 22.12+ and npm. From the repository root run

~~~sh
npm ci
npm run showcase
npm run preview:showcase
~~~

Open [the gallery](http://127.0.0.1:5191/#examples), [Garments2Look](http://127.0.0.1:5191/examples/garments2look/), [Emotion-Director](http://127.0.0.1:5191/examples/emotion-director/) or [this README](http://127.0.0.1:5191/readme/). The showcase is a separate local build. It leaves your own paper and the normal Pages build alone.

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

The workflow checks pull requests and pushes. A successful push build on main publishes dist to gh-pages. GitHub project paths are detected automatically. Set VITE_BASE to / for a custom root domain or /repo/ for a subpath. Provide a canonical URL ending in a slash for social image resolution. See [showcase notes](examples/README.md) before preparing a separate multi-page deployment.

## Changelog

### 2026-12-29 · Paperform v2 major update (local preview, unreleased)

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
