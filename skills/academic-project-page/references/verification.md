# Local verification

Use Node 22.12+ and npm ci. Run commands from the repository root.

1. Run npm run check. This checks shape and referenced local files. It cannot establish scientific correctness, remote availability or reuse rights.
2. Run npx playwright install chromium once or set PW_CHANNEL to msedge for installed Edge. Run npm run verify. Run npm run preview for a persistent local view. Inspect both 390px and wide screens, long names, typography, method labels, figures, dark mode, focus and reduced motion.
3. For a subpath deployment, build with VITE_BASE=/repo/ and preview at that path. Request an actual asset as well as HTML. Inspect dist for unexpected files. Keep the demo build separate.
4. Compare title, authors, affiliations, abstract, links, numbers, claims and citation against supplied sources. Check every external link permitted by the user. Mark unchecked items explicitly.
5. Test missing-media and anonymous cases. An absent required file must stop the build. Optional components with no data must disappear, including navigation links.

For experiments use PAPER_FILE to point to a separate manifest. Rebuild with the same environment for preview. A clean clone without a manifest defaults to the example gallery.
