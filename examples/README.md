# Local showcase

The two folders are source overlays. Run npm run showcase at the repository root, then npm run preview:showcase. Each overlay supplies only paper-specific files, styles and media. The build uses the shared Vue components in a temporary workspace. The ordinary npm run build does not publish these routes.

| Case | Reading task | Local route |
| --- | --- | --- |
| [Garments2Look](garments2look/) | Compare the same outfit across methods | /examples/garments2look/?sample=1 |
| [Emotion-Director](emotion-director/) | Change the intended emotion | /examples/emotion-director/?take=3 |

To rehearse a subpath, set VITE_BASE to /repo/ in the environment for build and preview. Open the printed URL with that prefix. Test direct loads, refreshes and the return links. With the server running, install Playwright browsers using npx playwright install chromium firefox webkit and run node scripts/check-showcase.mjs http://127.0.0.1:5191/ with the correct prefix. PW_CHANNEL=msedge selects installed Edge for the Chromium pass.

The dedicated site contains the README and both demonstrations. The [v2 preview](https://junyaohu.github.io/academic-project-page-template-vue/v2/) is a separate snapshot under the Pages project path. Review [NOTICES](../NOTICES.md) before redistribution. Do not replace either paper’s official website. The sites use the historical paper snapshots, not the newest dataset release.
