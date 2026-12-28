# Academic Project Page · v2

Run `npm ci` with Node 22, then `npm run dev`. Open the printed URL. All examples now live on one page. The old theme and legacy query strings are ignored.

Edit [src/project.js](src/project.js) for metadata, links, comments and the order of figures. Edit the abstract in src/components/mds/abstract.mdx. Each figure uses one or more components from src/components/sections. The chart and table share results.js. Use only verified paper data. See [AGENTS.md](AGENTS.md) for AI editing guidance.

Run `npm run build` and `npm run preview` to check the production version. Public assets are copied even for unused components.

---

# academic-project-page-template-vue

![img](https://github.com/user-attachments/assets/0b6084a8-ad9c-4a1b-81b2-1f9591c7eabb)

> This project is in development, and welcome any suggestions.

This Vue-based repository is developed for an academic paper page template. It enables researchers to promote papers conveniently and intuitively. 

Now it support:
  - Icons of paper logo, author and affiliation
  - Markdown (using `.MDX` file)
  - Carousel
  - Video (local, bilibili iframe, youtube iframe)
  - ECharts
  - Math LaTex Formula
  - 3D and 3DGS model
  - Other components used to visualize model results
  - One-click copying of BibTeX
  - Comment area
  - ...

**Usage Example**

- https://junyaohu.github.io/academic-project-page-template-vue/
- https://longxuanx.github.io/CDFormer/
- https://ydove0324.github.io/Imaginarium/
- https://shailab-ipec.github.io/openfly/
- https://lstriving.github.io/SG-Mamba/
- https://cblxg.github.io/
- https://dajiebi.github.io/3D-Planner.github.io/
- https://freaky1122.github.io/weightless/
- https://jimm0011.github.io/PTTA-proj/
- https://shoutaosun.github.io/SAFE_display/
- https://ivyyy77.github.io/test2/
- https://shizw695.github.io/L2RSI/
- https://lakoj.github.io/denoising/
- https://sepermetric.github.io/
- https://auraluxmuse.github.io/
- https://yyyyyxie.github.io/textflux-site/
- https://bolixinyu.github.io/CCA-Attention-Page/
- https://wanghaowen19.github.io/AeroBrain/
- https://eavianwoo.github.io/singsPage/
- https://bolixinyu.github.io/FDVS/
- https://jimm0011.github.io/MEKD-proj/
- https://emotion-director.github.io/
- https://koorye.github.io/proj/Inspire/
- https://koorye.github.io/proj/PCD/
- More ...

**Deployment Tutotial Video**: https://www.bilibili.com/video/BV1oUrfYzEqZ

## Installation

**1. Github: Create a new repository**

Click `Create a new repository` to create a new copied repository based on this template for your site

![image](https://github.com/user-attachments/assets/e828d5bf-1269-4602-b2ca-c7d20b9c7fe1)

- if your repo name is `yourname.github.io`, your site will be on `yourname.github.io`
- if your repo name is `xxx`, your site will be on `yourname.github.io/xxx`

![image](https://github.com/user-attachments/assets/38e7f97f-2fc9-446e-bdf2-53f1691b9f71)

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site#creating-a-repository-for-your-site

**2. GitHub Pages path**

The included workflow detects both project sites and user sites from GitHub's repository name. Local development uses /. For a custom domain served at the root, set VITE_BASE to / in the build step's env. For other hosts, use e.g. npm run build -- --base=/research/.

**3. Github: Publish**

Choose `gh-pages` branch to show your website on github, then you will see your website on `xxx.github.io` or `yourname.github.io/xxx`

![image](https://github.com/user-attachments/assets/c0d7198f-6254-48e7-bc23-924ce065eb53)

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch

**4. Local PC: Prepare Vue environment**
 - install nodejs: (https://nodejs.org/zh-cn)
 - Use Node.js 22. This repository already includes Vue.
  
**5. Local PC: `Git clone` your new repo xxx**

**6. Local PC: install dependencies**

`npm ci` to install necessary Vue dependencies

**7. Local PC: Edit and preview your website**

`npm run dev` to preview your website on your local pc, edit by yourself until you feel nice

**8. Local PC: `git push`**

`git push` to your copied repo, then .github/workflows will do the Github action to generate `gh-pages` branch automatically, you can wait a minute, `xxx.github.io` or `yourname.github.io/xxx` will be updated automatically.

**9. After the first deployment**

If you want to update your website again, you can edit your website locally and git push to your repo, `gh-pages` branch and the website will be both updated automatically soon.

## Customize with an AI coding assistant

Open the cloned repository and give your assistant the paper and approved assets. Try this prompt:

> Read src/App.vue and src/project.js and the section components. Use my paper to update the title, authors, affiliations, abstract, links and BibTeX. Preserve author order. List any missing information instead of inventing it. Remove unused demos and matching navigation links. Check the banner, footer and index.html for template metadata. Run npm run build and preview at mobile and desktop widths. Show me the diff before publishing.

### 3D Gaussian splats

Click **Explore in 3D** to download the scene. To change it, put a file in public/3dgs/ and change the default src in src/components/sections/GaussianSplats3D.vue. Adjust the camera and scale in GaussianSplats3D.vue for your capture.

If loading fails, open the model link in the error panel. A 404 or HTML page usually means a wrong base path, filename case or missing deployed file. The bundled cotton-mirror.splat is 8,695,296 bytes. If the file is correct, check the browser console for WebGL or worker errors.

## Comments

Set commentEnv in src/project.js to your own Twikoo environment ID or service URL. Leave it blank to disable comments.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=JunyaoHu/academic-project-page-template-vue&type=Date)](https://star-history.com/#JunyaoHu/academic-project-page-template-vue&Date)

## Acknowledgments
Parts of this project page were adopted from the [Nerfies](https://nerfies.github.io/) page.

## Website License
<a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/"><img alt="Creative Commons License" style="border-width:0" src="https://i.creativecommons.org/l/by-sa/4.0/88x31.png" /></a><br />This work is licensed under a <a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International License</a>.

### Interactive figures

Use Node 22 and run npm run build followed by npm run preview for local testing. The video host must support HTTP byte ranges. Set clips to matched files with the same frame rate, duration and dimensions. Set fps to the source rate. The sync player is intended for visual inspection, not frame-accurate measurement.

In src/project.js, set teaser.type to compare, image or video and supply src, caption and an optional before image. For samples, give each method its own src with registered images of equal dimensions. Remove demonstration filters and update the demo captions when using real results. For ablations, optionally provide ablationImages as eight paths in binary order (Contrast = 1, Color = 2, Exposure = 4). Rename these example stages in Ablation.vue to match the paper.

Use Copy link to share a selected tab. The URL also stores sample, magnification, sequence frame and ablation switches. Playback time and pointer position remain local. The theme follows the OS until manually overridden.
