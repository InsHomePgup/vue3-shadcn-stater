# vue3-shadcn-stater

Vue 3 starter with shadcn-vue, UnoCSS, dark mode, configurable i18n, and a separate mobile route tree.

## Stack

- **Runtime**: Node.js 24 LTS, pnpm
- **Framework**: Vue 3 (`<script setup>`) + Vite 8 + TypeScript
- **Routing**: vue-router 5 (file-based, pages in `src/pages`)
- **State**: Pinia
- **UI**: shadcn-vue (New York / Reka UI) + UnoCSS (Tailwind-compatible `presetWind4`)
- **i18n**: vue-i18n 11 (`zh-CN` / `en`, can be pinned to a single locale)
- **API**: Orval generating a typed client (`@tanstack/vue-query` + axios) from an OpenAPI spec
- **DX**: `@antfu/eslint-config` (flat config), `unplugin-auto-import`, `unplugin-vue-components`, Vitest
- **Git hooks**: `simple-git-hooks` + `lint-staged`
- **Release**: `release-it` + `@release-it/conventional-changelog`

## Getting started

```bash
pnpm install
pnpm dev
```

Requires Node.js 24+.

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

## Theme

`useTheme()` wraps VueUse `useColorMode` (`storageKey: 'app-color-scheme'`). Light / dark / system; the `.dark` class on `<html>` drives the CSS variables in `src/styles/main.css`. Header control: `ThemeToggle`.

## i18n

All locale behavior is gated by `src/config/i18n.config.ts`:

```ts
export const i18nConfig = {
  enabled: true, // false → pin the app to `locale` and hide the switcher
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  storageKey: 'app-locale',
  locales: [
    { value: 'zh-CN', label: '简体中文' },
    { value: 'en', label: 'English' },
  ],
}
```

Catalogs live in `src/i18n/locales/{zh-CN,en}.json`. The chosen locale is persisted in `localStorage`. Header control: `LocaleSwitcher`.

## Mobile routes

Desktop pages and mobile pages are **separate route trees**, not the same page with responsive CSS.

| Desktop       | Mobile        |
| ------------- | ------------- |
| `/`           | `/m`          |
| `/components` | —             |
| `/counter`    | `/m/feed`     |
| `/settings`   | `/m/settings` |

- Desktop files: `src/pages/*.vue` → `DefaultLayout`
- Mobile files: `src/pages/m/*.vue` → `MobileLayout` (bottom tab bar)

`App.vue` picks the layout from the path. On the **first** navigation only, `src/router/guards.ts` redirects phones onto `/m` and desktops off it. An explicit preference (`localStorage` key `app-view-preference`, set by the “view mobile/desktop” links) always wins, so in-app switches do not loop.

Helpers: `src/lib/device.ts`, `useDevice()`.

## Demo pages

| Route         | What it shows                          |
| ------------- | -------------------------------------- |
| `/`           | Feature index                          |
| `/components` | Installed shadcn-vue primitives        |
| `/counter`    | Pinia store (state, getter, actions)   |
| `/settings`   | Theme + locale                         |
| `/m`          | Mobile home                            |
| `/m/feed`     | Mobile counter                         |
| `/m/settings` | Mobile theme + locale + “view desktop” |

## Adding shadcn-vue components

`components.json` is preconfigured (style `new-york`, CSS variables in `src/styles/main.css`, UnoCSS instead of the Tailwind CLI). Add components with:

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
  api/               # orval mutator + generated client
  components/
    ui/              # shadcn-vue primitives
    LocaleSwitcher.vue
    ThemeToggle.vue
  composables/       # useTheme, useDevice (auto-imported)
  config/            # i18n.config.ts
  i18n/              # vue-i18n instance + catalogs
  layouts/           # DefaultLayout, MobileLayout
  lib/               # cn(), device helpers
  pages/             # file-based routes (`m/` = mobile tree)
  router/            # first-load device redirect
  stores/            # pinia (auto-imported)
  styles/            # global CSS + shadcn tokens
```
