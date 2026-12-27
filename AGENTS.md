## Mandatory after every code edit

Run `pnpm check:fix` after every code edit, no exceptions, including edits made through shell commands. Fix whatever it reports as not auto-fixable before moving on. Never finish a task with it failing.

In Claude Code, a hook in `.claude/settings.json` runs it after each `Edit` or `Write`. Edits made any other way, or by other agents, must run it manually.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Commands

```sh
pnpm check:fix                      # Biome lint, format and imports, with safe fixes
pnpm test                           # all tests
pnpm test theme                     # one test file, filtered by path
pnpm test -t "theme toggle"         # tests filtered by name
pnpm build                          # astro check (types) + astro build to dist/
pnpm lighthouse                     # measures dist/, requires pnpm build first
```

CI runs `pnpm check`, `test`, `build` and `lighthouse`, in that order.

## Architecture

Fully static Astro site in Brazilian Portuguese: no backend and no client UI framework. Pushing to `main` deploys `dist/` to Cloudflare Workers. Folder responsibilities and details are in [docs/architecture.md](docs/architecture.md); keep it updated when the structure changes.

- **Two page shapes, one layout.** The home page composes the sections in `src/components/home/`. Service and project pages use `MarketingPage.astro`. Both go through `SiteLayout.astro`, which owns `<head>`, SEO, Open Graph and the shared JSON-LD. Pages pass extra JSON-LD through the `schema` prop.
- **Content lives in `src/data/`.** Contacts come from `SITE` in `site.ts` and WhatsApp links from `whatsappUrl()`. Home page texts are in `home.ts`, except the hero title and the projects, which are in their components. The phone is duplicated in `public/llms.txt` and must be updated by hand.
- **Theme.** Colors are defined only in `src/styles/tokens.css` (`:root` is light, `:root.t-dark` is dark); other stylesheets use `var(--token)`. `ThemeInit.astro` sets the class inline in `<head>` before first paint, and `src/scripts/theme.ts` handles the toggle. Both share `THEME_STORAGE_KEY` from `site.ts`.

## Gotchas

- Tests run in Node without a DOM and several assert on source text (hero title, `SiteLayout` contents, no hardcoded colors in `marketing-pages.css` and `styleguide.css`), so copy or markup changes can break them.
- New public pages must be added to `.lighthouserc.json`. The sitemap is automatic.
- Lighthouse budgets are strict: performance at least 95, all other categories 100, up to 30 KB of scripts and 300 KB per page.
- Dependency overrides in `pnpm-workspace.yaml` have their reason and removal condition in [docs/dependency-overrides.md](docs/dependency-overrides.md).

## Pull requests

Follow [CONTRIBUTING.md](CONTRIBUTING.md). Merges are squash only, so the PR title becomes the commit on `main`: it must follow Conventional Commits in English, and CI validates it.
