# vue3-shadcn-stater

A Vue 3 scaffold — dependencies and tooling only, no demo pages/components.

## Stack

- **Runtime**: Node.js 24 LTS, pnpm
- **Framework**: Vue 3 (`<script setup>`) + Vite 8 + TypeScript
- **Routing**: vue-router 5 (built-in file-based routing, pages in `src/pages`)
- **State**: Pinia
- **UI**: shadcn-vue (components added on demand via CLI) + UnoCSS (Tailwind-compatible `presetWind4`)
- **API**: Orval generating a typed client (`@tanstack/vue-query` + axios) from an OpenAPI spec
- **DX**: `@antfu/eslint-config` (flat config), `unplugin-auto-import`, `unplugin-vue-components`, Vitest
- **Git hooks**: `simple-git-hooks` + `lint-staged`
- **Release**: `release-it` + `@release-it/conventional-changelog`

## Getting started

```bash
pnpm install
pnpm dev
```

## Scripts

| Script                   | Description                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `pnpm dev`               | Start the dev server                                                                       |
| `pnpm build`             | Type-check and build for production                                                        |
| `pnpm preview`           | Preview the production build                                                               |
| `pnpm typecheck`         | Type-check only                                                                            |
| `pnpm lint` / `lint:fix` | Lint (and fix) the project                                                                 |
| `pnpm test`              | Run Vitest                                                                                 |
| `pnpm api:gen`           | Generate the API client from `openapi/api.yaml`                                            |
| `pnpm release`           | Cut a release with `release-it` (bumps version, generates changelog, tags, GitHub release) |

## Adding shadcn-vue components

`components.json` is preconfigured (style `new-york`, CSS variables in `src/styles/main.css`, UnoCSS in place of the Tailwind CLI). Add components with:

```bash
pnpm dlx shadcn-vue@latest add button
```

## Generating the API client

Replace `openapi/api.yaml` with your real spec (or point `orval.config.ts`'s `input.target` at a URL), then:

```bash
pnpm api:gen
```

Generated code lands in `src/api/generated`. The axios mutator lives in `src/api/mutator/custom-instance.ts` — set `VITE_API_BASE_URL` in `.env` to point it at your backend (see `.env.example`).

## Project structure

```
src/
  api/            # orval mutator + generated client
  components/
    ui/           # shadcn-vue components land here
  composables/
  layouts/
  lib/            # cn() helper, shared utils
  pages/          # file-based routes
  stores/         # pinia stores
  styles/         # global CSS + shadcn theme variables
```
