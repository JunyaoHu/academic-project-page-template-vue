# Source and license inventory

**2026-12-29 · Local v2.0 review · Do not redistribute this candidate yet.**

The previous website declaration is preserved in the [baseline README](https://github.com/JunyaoHu/academic-project-page-template-vue/blob/5028d04/README.md). The default footer links to CC BY-SA 4.0 for the adapted design. This does not grant rights over unrelated media or establish a separate software license.

| Scope | Observed | Before public distribution |
| --- | --- | --- |
| Source checkout | Includes a modified Twikoo script even with comments disabled | Recover its missing companion notice and confirm modification rights, or omit the bundle from a public source release. |
| Default gallery | Includes the MP4, images, OBJ textures, Lucy mesh and splat | Obtain provenance and permission per asset group or replace the fixtures. The model attribution now ships at model3d/obj/readme.txt. |
| Case studies | 52 Garments2Look images and 15 Emotion-Director images in the example source directories | Document permission covering crops, depictions and reuse outside the papers. Check the four screenshot files under docs as well. |
| JavaScript and styles | Vite emits THIRD-PARTY.md for each build. Chart builds also include ECHARTS-NOTICE.txt. | The 20 KaTeX 0.19.4 TTFs identify SIL OFL 1.1 in their name records. Builds containing these fonts include KATEX-FONTS.txt with the embedded credits and [OFL text](https://spdx.org/licenses/OFL-1.1.html). Refresh this file on font changes. Obtain the missing vue-3d-loader 2.2.4 MIT notice. The generated entry has no body. Check the [upstream revision](https://github.com/king2088/vue-3d-loader/tree/beaac6313a7eba9c79b4f312cbb5713e97fff384). |

This is a local review record. The source tree, rendered pages, screenshots and downloadable archives need separate review before release.

## Website and code

The original repository credits [Nerfies](https://nerfies.github.io/) and declares [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) for the website. Preserve attribution, the notice and a description of changes. This revision changes layout, navigation, interactive displays and authoring tools. There is no separate software license in the tree. The maintainer must confirm the intended software terms and contributor rights before advertising a software license. See the [Creative Commons software FAQ](https://creativecommons.org/faq/#can-i-apply-a-creative-commons-license-to-software).

## Paper examples

| Local content | Evidence and release action |
| --- | --- |
| Garments2Look | Figures 2, S1 and S10–S14 from [Hu et al., CVPR 2026](https://arxiv.org/abs/2603.14153). Crops and extracted panels retain the paper's ordering. Verify rights to redistribute individual model, fashion and product images, including thumbnail derivatives. |
| Emotion-Director | Figures 1, 3 and 12 from the matching submitted journal manuscript. Bibliography follows [Jia et al., IEEE TAFFC](https://doi.org/10.1109/TAFFC.2026.3734474). The [earlier preprint](https://arxiv.org/abs/2512.19479) differs. Check journal and figure reuse terms before public distribution. The manuscript PDF is excluded. |
| README images | Screenshots of the above studies and the original gallery inherit their media review requirements. |

## Gallery assets

- public/model3d/obj/readme.txt attributes the model to Reallusion iClone via Google 3D Warehouse. Preserve it. Confirm the exact redistribution terms for the mesh, materials and textures.
- Confirm provenance of Lucy100k.ply against the [Stanford repository](https://graphics.stanford.edu/data/3Dscanrep/). The file name alone does not demonstrate permission. Stanford allows free redistribution under its stated conditions and restricts commercial use. Do not assume a general commercial grant for a derivative.
- No per-file grants identified for cotton-mirror.splat, the local MP4, carousel, image selectors, wipe, object or sequence fixtures. Replace with owned fixtures or record authorization before publishing.
- The optional modified Twikoo bundle references a companion notice absent from this checkout. Keep comments disabled until that notice and source terms are recovered. The script is excluded from the default site build.
- Inactive models, font, icons and old Vue layouts were retired in this revision. Version history still contains earlier files.

## Dependencies

Direct runtime package manifests identify Apache ECharts as Apache-2.0 and the other direct runtime packages as MIT. These declarations cover packages, not the sample media. The [generated package inventory](docs/PACKAGES.md) lists installed licenses and missing declarations for follow-up. Retain upstream licenses and notices, including embedded fonts and transitive dependencies, when distributing. A package inventory alone is not a grant of rights.

## Community previews

The four local review screenshots in docs/community show [SePer](https://sepermetric.github.io/), [AuraLuxMuse](https://auraluxmuse.github.io/), [PCD](https://koorye.github.io/PCD/) and [InSpire](https://koorye.github.io/Inspire/). Confirm screenshot reuse before distribution.
