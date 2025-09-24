# Repository Guidelines

## Project Structure & Module Organization
`assets/` retains all deployable media for the NA experience. Place optimized PNG/JPEG exports directly under `assets/` and move working design explorations into `assets/diseño/` so collaborators can differentiate final deliverables from drafts. Keep directory names short and descriptive (e.g. `assets/hero/`, `assets/logos/`) when grouping new files, and document large additions in the PR description.

## Build, Test, and Development Commands
This repository does not ship its own build pipeline; it is consumed by the web front-end. Before committing, sync with the site repo and run `npm run optimize:images` there to regenerate minified assets. If you introduce scripts locally, expose them through `package.json` (e.g. `npm run compress`) and include a short README update. Run `npx svgo assets/*.svg` to ensure vector exports stay lightweight.

## Coding Style & Naming Conventions
Use lowercase kebab-case for filenames (`hero-section.png`, `unlock-commerce-negro.svg`). Export 2x resolution PNGs for retina displays, and include the color variant in the filename (`-blanco`, `-negro`). Preserve transparent backgrounds unless a solid fill is intentional. Avoid spaces or accented characters in paths to keep build tooling stable.

## Testing Guidelines
Perform a quick visual regression by overlaying new assets against their predecessors in Figma or the front-end preview. For raster files, compare file size to the prior revision and re-run compression if it grows by >15%. When adding SVGs, validate with `npx svgo --pretty --config=svgo.config.cjs assets/new-icon.svg` to catch syntax errors. Record any manual QA steps in the PR.

## Commit & Pull Request Guidelines
There is no local git history in this folder, so align with the organization's Conventional Commits style (`feat: add hero artwork`, `chore: replace partner logos`). Group related assets in a single commit, referencing the Jira/Linear ticket in the body. Pull requests should include: overview of affected pages, before/after thumbnails (link to Figma or screenshots), notes on optimization commands executed, and any follow-up tasks for developers.
