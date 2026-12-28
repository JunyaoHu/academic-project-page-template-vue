# Designing a page around a paper

Use this workflow in the paper copy. Keep the template repository reusable. Preserve custom work and user constraints. Decide autonomously when the source supports a decision.

## Read for design material

Record a short working brief outside the site. Identify the reader, the one question they should be able to answer, and the figure, table, theorem, equation or proof passage that answers it, with its source location. Inventory candidate assets by page, panel, role, native dimensions and limitations. Inspect the actual images. Check whether the PDF embeds a collage, independent panels, clipped images or vector overlays. Match captions and column headers visually after extraction. Re-render a bounding box when a raw asset loses labels, masks or important context.

Sketch two different ways to order the evidence. Judge them on how quickly the reader can see the contribution, whether the controls clarify a real distinction, and mobile legibility. Build the stronger one. Keep the rationale short. Do not make users select a theme.

## Choose a visual argument

- For a dataset, show the unit of data. Let a reader move from one input set to its paired output and carry that example into the results. Put scale and provenance next to the example. Treat synthetic and observed examples distinctly.
- For a method, start with the failure it addresses. Show matched input and output, then explain the mechanism with an annotated detail. For video, use a shared clock only when times correspond.
- For an empirical claim, lead with a readable comparison, including units, uncertainty, denominator and relevant baseline. Provide the exact table or source. For theory, lead with the question and conditions, then a worked example or diagram. A sparse paper may call for pure typography.
- These are reasoning examples, not layouts. Derive spacing, type, palette and geometry from the material. Preserve the colors of scientific evidence. Use an interaction only when it reveals something a static crop obscures. Avoid presenting normalized coordinates as pixel registration.

## Implement in the paper copy

Keep authoritative text, author order, links and citations in paper.json. Edit src/App.vue, src/Reader.vue and local CSS as needed. Use semantic sections and captions. Place the protocol beside the result, qualifications near claims and a descriptive action beside the primary evidence. Remove generic demo labels, repeated card wrappers and decorative fields when they compete with content. Vary the density of sections around the evidence. Changing only a color, font or logo is insufficient.

Preserve the full title in metadata and the visible heading. When the paper has an explicit short name, use it as the display line and give the rest its own readable measure. Do not invent acronyms. Check narrow screens, superscripts, long affiliations and navigation. Use a compact nav with meaningful nouns. Keep reader features such as citation copy, shareable selection, keyboard navigation, image zoom, contrast, dark appearance and reduced motion.

For new data structures, extend the local manifest validator and asset collection. Never overload unrelated fields. Keep the dependency graph small. Give shared state one owner across a hero and its comparison. Check both directions, direct links, reload and boundary cases. Use local styles scoped to the paper and preserve the reader's existing tests.

## Render, challenge, revise

Run npm run verify and the checks in verification.md. Run node skills/academic-project-page/scripts/design-review.mjs URL OUTPUT_DIR against the local preview. Use PW_CHANNEL=msedge when appropriate. Save review captures outside the site. Inspect the images, including at actual mobile size. The script diagnoses layout risks. It cannot decide whether a design is good.

1. Cover the title. Can you tell what this research does from the first screen? Replace generic scenery with inspectable evidence or a precise statement if the evidence is textual.
2. Swap in an unrelated paper mentally. Which design decisions would break? If none, rethink structure or interaction around the paper's specific question.
3. Check for orphaned title fragments, too many navigation links, clipped controls, tiny PDF text, late-loading figures, and generic stock labels. Reflow rather than shrinking critical text. Test keyboard, pointer and touch.
4. Verify each displayed number against the exact source. Do not silently reconcile contradictory counts. Recheck example identities, captions, references and caveats after every redesign.
5. Fix observed problems, capture again and compare against the previous page if available. Report the selected direction, what was changed beyond the manifest, the test coverage and unresolved limitations.
