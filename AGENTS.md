# AGENTS.md

Educational kids' blog about the underwater world («Тайны глубины»), with a Russian-language UI.

## Architecture

- **Frontend:** Vite + React 19 + React Router with hash routes. Built to `dist/`.
- **Hosting:** static GitHub Pages. There is no backend, database, feedback form, or Netlify dependency.
- **Images:** PNG illustrations live in `public/img/`; use `cdn()` from `src/img.ts` for paths that also work in a GitHub Pages repository subfolder.

## Key directories

- `src/content.ts` — all editorial content (fish, comic, video slides, author, search index, nav).
- `src/settings.ts` — small site settings, including the Google test link.
- `src/pages/` — one component per route.
- `src/components/` — reusable UI pieces.
- `src/styles.css` — the single stylesheet.

## Conventions

- Test link: set `TEST_URL` in `src/settings.ts`; the blog does not store answers.
- The video is a YouTube embed when `VIDEO_URL` is set in `src/settings.ts`.
- Typography is intentionally large; user-facing Russian text addresses a child informally («ты»).
- Requires Node 20+.
