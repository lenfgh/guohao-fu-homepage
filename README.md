# Guohao Fu · Academic Light

Bilingual academic homepage for Guohao Fu (傅国浩), an undergraduate researcher at Beijing Institute of Technology.

The homepage groups contact links with the portrait and pairs the publication citations with figures. The layout takes inspiration from [Jiayue Yang's homepage](https://jryyangjy.github.io/) and [Minimal Light](https://github.com/yaoyao-liu/minimal-light).

## Live site

[https://lenfgh.github.io/guohao-fu-homepage/](https://lenfgh.github.io/guohao-fu-homepage/)

## Local development

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

The deployment path in `vite.config.ts` is `/guohao-fu-homepage/`. Use `npm run preview` to serve the production build. To regenerate a standalone file after building, run `node scripts/offline.mjs Guohao-Fu-Academic-Light.html`.

## Content and figures

Edit the bilingual interface in `src/App.tsx` and publication records in `src/data.tsx`. The publication list is sorted by acceptance first and by date within each group. For each paper, keep the preview image under `public/papers/` with matching source and alt text.

| Record | Figure source |
|---|---|
| FedM3G | [Framework diagram from coauthor Xunkai Li's page](https://xkli-allen.github.io/images/papers/fedm3g.png) |
| MM-OpenFGL | [Figure 1, p. 5](https://arxiv.org/pdf/2601.22416) |
| Simple-WAM | [First three task sequences from Figure 6, p. 9](https://arxiv.org/pdf/2609.34981) |
| FedGAMMA | [Figure 2, p. 5](https://arxiv.org/pdf/2607.15687) |
| TXpredict | [Graphical abstract, p. 1 of version 4](https://www.biorxiv.org/content/10.1101/2024.12.30.630741v4) |

The affiliation mark is the Beijing Institute of Technology seal. The GitHub and WeChat icons come from Simple Icons. Crimson Pro and Ubuntu Mono are bundled locally through Fontsource. Their licenses are included in `public/fonts/`.

The production build prerenders the complete homepage into `dist/index.html`, so profile and publication content are readable without JavaScript. React hydrates this snapshot and restores the saved language preference after the initial render.

Search metadata and the canonical address are defined in `index.html`. Keep `public/sitemap.xml` in sync with the canonical address and update its `lastmod` when homepage content changes.
