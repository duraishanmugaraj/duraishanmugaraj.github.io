# Durai Shanmugaraj portfolio

Live site: https://duraishanmugaraj.github.io/

- Root: built static site served by GitHub Pages from `main`.
- `portfolio/`: full Vite React TypeScript source from the uploaded zip. Binary assets are stored as `.b64` text and decoded by the deploy workflow.
- `portfolio/deploy-workflow.yml`: GitHub Actions deploy workflow. Move it to `.github/workflows/deploy.yml` once the GitHub App/user grants workflow permission, then Pages can build from source automatically.

Build locally: decode the two `.b64` files in `portfolio/public/`, then `npm ci && npm run build` inside `portfolio/`.
