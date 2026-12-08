<div align="center">

# Rui Han (韩瑞) — Academic Homepage

**Automated Reasoning · SMT Solving · Constraint Programming · Neuro-Symbolic Systems**

<p>
  <a href="https://ailuras.github.io">
    <img src="https://img.shields.io/badge/Live_Site-ailuras.github.io-1d4ed8?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://github.com/Ailuras/Ailuras.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Ailuras/Ailuras.github.io/deploy.yml?branch=main&style=for-the-badge&label=Deploy" alt="Deploy Status" />
  </a>
  <a href="https://scholar.google.com/citations?user=TxY66swAAAAJ">
    <img src="https://img.shields.io/badge/Google_Scholar-Profile-4285F4?style=for-the-badge&logo=googlescholar&logoColor=white" alt="Google Scholar" />
  </a>
  <a href="https://astro.build/">
    <img src="https://img.shields.io/badge/Built_with-Astro_5-BC52EE?style=for-the-badge&logo=astro&logoColor=white" alt="Built with Astro" />
  </a>
</p>

**[Visit Live Homepage → https://ailuras.github.io](https://ailuras.github.io)**

</div>

---

## Highlights

- **Single-Dependency Astro Core** — Pure static HTML + CSS output (~38 KB HTML, ~17 KB CSS) with zero runtime frameworks or external JS CDNs.
- **Data-Driven Maintenance** — All profile fields, news, open-source solvers, education, and publications live in typed TypeScript data modules (`src/data/`).
- **Interactive Publications View** — CCF-A / B / C rating badges, category & `CCF-A` / `First Author` filters, top-right `DOI` / `arXiv` / `Code` links, and expandable one-click copy BibTeX drawers.
- **Responsive Light & Dark Themes** — Sticky sidebar with scroll-spy navigation, automatic system theme detection, and zero-flash persistence.
- **Automated Deployment** — Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.

---

## Project Structure

```text
Ailuras.github.io/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── public/
│   ├── favicon.svg                # RH monogram favicon
│   └── images/avatar-github.png   # Profile avatar
├── src/
│   ├── data/
│   │   ├── profile.ts             # Bio, Hero, News, Research Topics, Projects, Education
│   │   └── publications.ts        # Publications list, CCF ratings, links & BibTeX
│   ├── layouts/BaseLayout.astro   # HTML shell, fonts & zero-flash theme init
│   ├── pages/index.astro          # Main page layout & lightweight interactions
│   └── styles/global.css          # Design tokens, light/dark themes & responsive CSS
└── astro.config.mjs
```

---

## Local Development

```bash
npm install
npm run dev       # Local dev server at http://localhost:4321
npm run build     # Production static build -> dist/
npm run preview   # Preview production build locally
```

## Updating Content

| What to update | File |
| :--- | :--- |
| Add a paper, DOI/arXiv/Code link, CCF rating, or BibTeX | [`src/data/publications.ts`](./src/data/publications.ts) |
| Edit Bio, Hero vision, News, Research Topics, Projects, or Education | [`src/data/profile.ts`](./src/data/profile.ts) |
| Replace profile avatar | [`public/images/avatar-github.png`](./public/images/avatar-github.png) |
| Tweak colors, typography, or spacing | [`src/styles/global.css`](./src/styles/global.css) |
