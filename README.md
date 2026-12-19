# Durai Shanmugaraj portfolio

React + Vite + TypeScript. No UI framework; styles live in `src/index.css`.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
npm run preview   # serve dist/ on http://localhost:4173
```

## Editing content

- All copy (roles, ledger metrics, stack, projects, certifications, awards, education) is in `src/data.ts`.
- Logos are in `src/logos.tsx`. Tool logos come from `devicon` and `simple-icons`; Walmart, Citi, LTIMindtree, Dataproc, ADK and Panimalar marks are drawn inline.
- The hero pipeline diagram is `src/PipelineHero.tsx`.
- `public/avatar.jpg` and `public/R_Durai_Shanmugaraj_Resume.pdf` are served as-is. Replace the PDF to update the download.

## Deploying

`vite.config.ts` uses `base: './'`, so `dist/` works from any path, including a GitHub Pages project page.
Copy `dist/` to the `duraishanmugaraj.github.io` repo (or a `gh-pages` branch) to publish.

## Deployment

Source lives on `main`. The built site is published to the `gh-pages` branch, which GitHub Pages serves at https://duraishanmugaraj.github.io/ A GitHub Actions workflow to automate this on push to `main` is prepared; once added under `.github/workflows/`, it builds and republishes automatically.

Binary assets (`public/avatar.jpg`, resume PDF) are stored as `.b64` text and decoded in CI before build.
