# Component catalog

Files reside in src/components/sections unless noted. The automatic manifest mode enables only components supported by supplied fields.

| Evidence | Component | Check before use |
| --- | --- | --- |
| Single representative result | src/Teaser.vue | A caption must explain the task. Show both sides at identical scale. |
| Registered still images | Compare.vue | Equal crop, dimensions and sample identity. Never compare unrelated scenes under a shared magnifier. |
| Time-aligned methods | Sync.vue | Same start, duration and fps. Verify stepping and loop bounds. This is a visual player, not a timing instrument. |
| Gaussian point scene | GaussianSplats3D.vue | File path, browser support, camera pose and explicit download. |
| Text, figure with caption | src/App.vue sections | State units and attribution. Check mobile wrapping. |
| Citation | BibTeX.vue | Verify DOI, year, venue and exact copy result. |

## Custom extensions in the demo

- ImageSliderInner handles a single wipe. ImageSlider pairs frame sequences. ImageSelector switches independent examples. SeletionForComparison is the existing filename for object selection.
- Carousel handles galleries. Video supports local playback and opt-in external embeds. Model3D uses mesh files and textures.
- Ablation uses a three-bit mask. Only present eight configurations when every combination was measured. For partial experiments show a table of observed rows instead.
- Echart and Table share results.js. Replace both column definitions, units, values and captions together. Collapse contains discussion. Latex and Markdown use trusted authored math and MDX. Comment needs a deliberately configured service.

For an extension, register the source fields in scripts/check.mjs, validate and collect every new file with asset(), add the group and item, and consume the fields in its Vue component. Never import private documents through a glob. Check activation, deactivation and reactivation. The group ID and component filename become part of shared URLs.
