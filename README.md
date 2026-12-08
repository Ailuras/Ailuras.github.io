# Rui Han — Academic Homepage (`Ailuras.github.io`)

Minimal, zero-bloat academic personal homepage built with **Astro** (single dependency) and deployed automatically to **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production static build -> dist/
```

## Updating Content (Data-Driven)

- **Profile, Bio, News, Research Topics, Projects, Education**: edit `src/data/profile.ts`
- **Publications & BibTeX**: append a new entry in `src/data/publications.ts`
- **Avatar**: replace `public/images/avatar-github.png` (or update `profile.avatar` in `src/data/profile.ts`)

Push to `main` and `.github/workflows/deploy.yml` automatically builds and deploys `https://ailuras.github.io`.
