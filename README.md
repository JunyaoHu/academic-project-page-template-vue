# Paperform · Academic Project Page

A single-page Vue template for research papers. Let readers inspect aligned images, replay synchronized clips, explore a 3D scene and copy a citation. The included gallery demonstrates controls with illustrative data.

[Authoring skill](skills/academic-project-page/SKILL.md) · [Component catalog](skills/academic-project-page/references/components.md) · [Community examples](EXAMPLES.md) · [Contributing](CONTRIBUTING.md)

![Local template preview](docs/preview.png)

## Try the gallery locally

Use Node 22.12+ and npm. Run these commands from the repository root.

~~~sh
npm ci
npm run dev
~~~

Open the printed URL. Try the comparison divider, move across a sample to inspect the same region in every column, or select a synchronized clip pair. Use Copy link to keep the selected view. The color filters and chart values are examples.

## Build a page with an assistant

Open the repository in your coding assistant. Give it access to your manuscript and approved figures outside the public folder. Paste this request.

> Follow skills/academic-project-page/SKILL.md. Build a local page from the supplied paper and approved figures. Preserve author order and the scope of the claims. Flag conflicting or missing information. Choose only interactions supported by the material. Run checks and show me the local preview and diff. Do not publish.

The assistant reads the paper. This repository builds the page locally from a reviewed manifest. No API key, model backend or global skill installation is required. Check your assistant's own data handling before sharing a confidential draft.

## Build manually

Create paper.json at the repository root. This minimal example is synthetic.

~~~json
{
  "title": "A study of visual comparisons",
  "authors": [{"name": "Example Author"}],
  "abstract": "A local layout example without experimental claims."
}
~~~

Restart the dev server. Add only approved assets to public/paper and refer to them as paper/figure.jpg. Follow the [manifest contract](skills/academic-project-page/references/content.md) for a teaser, richer sections, method comparisons, video, splats, citation and social preview metadata. Leave out unavailable fields. Without a manifest the gallery is shown. Set PAPER_FILE for an alternate manifest.

## Author and lab navigation

The wordmark returns to the top. Add an optional homeLinks array to paper.json for a Home dropdown. Each entry has label and url plus optional role and logo. Add url to individual authors and use institutions for linked affiliations. Omit unknown URLs. Follow the [link protocol](skills/academic-project-page/references/links.md) before adding identifying information.

## Verify and preview

~~~sh
npx playwright install chromium
npm run verify
npm run preview
~~~

Use PW_CHANNEL=msedge with an installed Edge browser instead of installing Chromium. The checks validate inputs, build the site, exercise controls, and inspect 390px and 1440px layouts. Review source accuracy and media rights yourself. External links and the correctness of research claims are not verified automatically.

| Command | Result |
| --- | --- |
| npm run check | Validate the selected manifest and run negative tests |
| npm run build | Produce dist with selected assets |
| npm test | Test the current dist on a temporary local server |
| npm run demo | Produce the gallery in dist-demo even when paper.json exists |
| npm run preview -- --outDir dist-demo | Serve that gallery locally |

For synchronized playback, host videos with HTTP range support. Use aligned clips with matching frame rates. The viewer is intended for visual inspection. For custom research widgets see [the component guide](skills/academic-project-page/references/components.md).

## Deployment

The workflow checks pull requests and pushes. Only a successful push build on main deploys dist to gh-pages. Configure GitHub Pages to serve that branch. GitHub repository subpaths are detected automatically. Set VITE_BASE to / for a root custom domain or /name/ for another subpath. The optional canonical URL should include the trailing slash.

## Credits and terms

Inspired by [Nerfies](https://nerfies.github.io/). Website content retains the original [CC BY-SA 4.0 notice](https://creativecommons.org/licenses/by-sa/4.0/). Third-party images, videos, models, fonts and dependencies may have separate terms. Replace demonstration content before publication. No additional software license is granted here.
