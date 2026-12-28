# Source and license inventory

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
- Confirm provenance of Lucy100k.ply against the [Stanford repository](https://graphics.stanford.edu/data/3Dscanrep/). The file name alone does not demonstrate permission.
- No per-file grants identified for cotton-mirror.splat, the local MP4, carousel, image selectors, wipe, object or sequence fixtures. Replace with owned fixtures or record authorization before publishing.
- The optional modified Twikoo bundle references a companion notice absent from this checkout. Keep comments disabled until that notice and source terms are recovered. The script is excluded from the default site build.
- Inactive models, font, icons and old Vue layouts were retired in this revision. Version history still contains earlier files.

## Dependencies

Direct runtime package manifests identify Apache ECharts as Apache-2.0 and the other direct runtime packages as MIT. These declarations cover packages, not the sample media. The [generated package inventory](docs/PACKAGES.md) lists installed licenses and missing declarations for follow-up. Retain upstream licenses and notices, including embedded fonts and transitive dependencies, when distributing. A package inventory alone is not a grant of rights.
