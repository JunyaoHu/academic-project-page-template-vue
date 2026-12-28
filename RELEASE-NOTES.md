# Paperform v2.0

**Start with a paper. Design for the result readers need to see.**

**English** · [简体中文](RELEASE-NOTES.zh-CN.md) · [Back to README](README.md)

2026-12-29 · Public preview · Release notes draft

Updating a project page used to mean editing several Vue components. In v2, give your coding assistant a PDF and figures you can share. It can identify the result that matters most and design the page around it. For direct control over content and order, edit `paper.json`.

## Two papers, two design decisions

[![Compare outfit details and explore emotion in images](docs/gallery.png)](examples/)

- **[Garments2Look](examples/garments2look/)** Does the bag strap survive? Is the coat open? Pick an outfit and move the magnifier across three methods and the reference photograph.
- **[Emotion-Director](examples/emotion-director/)** What changes when the subject stays the same but the emotion shifts? Switch emotions, inspect each image alongside its rewritten prompt, then compare artistic treatments.

These independent demonstrations use existing figures. Switching samples requires no image generation service.

## What changes for authors and readers

- **Source checks.** The [authoring skill](skills/academic-project-page/SKILL.md) guides your assistant through publication versions, author order, figure numbers and homepage links. It asks the assistant to flag discrepancies and preserve limitations and credits.
- **Interactive reading.** Drag a comparison divider, synchronize videos, share the current example or visit verified author, lab and institution pages.
- **Reading details.** Videos stay centered, equations have room to render and code and BibTeX share typography. Readers can switch color schemes and use reduced motion.
- **Build and verification.** Load components on demand and build the showcase separately from your paper. The project adds manifest checks, browser tests and bundled dependency license inventories.

## Migrating an existing site

1. Keep a copy of your current site. In a fresh checkout, use Node.js 22.12 or newer with npm and run `npm ci`.
2. The old component structure, including `Title.vue`, has changed. Follow the [manifest guide](skills/academic-project-page/references/content.md) to move titles, authors, sections and links into `paper.json`. Place approved assets in `public/paper/`. Adapt custom components individually.
3. Run `npx playwright install chromium`, then `npm run verify` and `npm run preview`. To try both examples separately, run `npm run showcase` followed by `npm run preview:showcase`.

## Before publication

Some 3D and chart modules remain large. Review the original design notice, software terms and paper figure permissions separately. Redistribution of examples, screenshots and default media still needs confirmation. See the [source and license inventory](NOTICES.md). The preview is deployed separately without a release tag.
