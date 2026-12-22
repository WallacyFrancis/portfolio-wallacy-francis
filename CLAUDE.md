# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio of Wallacy Francis: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Package manager is **yarn** (v1).

@AGENTS.md

Next.js 16 differs from older versions: read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code.

## Commands

```bash
yarn dev     # dev server at http://localhost:3000
yarn build   # production build; also the only type check (no separate tsc/lint script)
yarn start   # serve the build
```

There is no linter and no test suite. Verify changes with `yarn build` and by viewing the page.

## Architecture

**Content lives in `content/`, not in components.** Pages and components only render it:

- `content/site.ts`: `SITE`, `PROFILE` (bio, avatar, `terminal` commands shown in the banner, highlighted by `lib/terminal.ts`), `NAV_LINKS`, `SOCIAL_LINKS`, `EXPERIENCES`, `HOME_SECTIONS`.
- `content/projects.ts`: `PROJECTS`. `type: "core"` lists under "Built to last", `"side"` under "Side hustles" (that section and its search entry disappear when there are none).
- `content/tech-stack.ts`: tech list; icons are in `public/icons/tech/` (some have a `-dark` variant).
- `content/articles/*.md`: articles with frontmatter `title`, `description`, `pubDatetime`, `category`, `tags`, optional `series`, `image`, `draft`. The file name is the slug. The folder may be empty; `getArticles()` handles that.

Placeholder text is written in `[square brackets]`.

**Static generation.** `app/articles/[slug]` and `app/projects/[projectId]` use `generateStaticParams` with `dynamicParams = false`, so only existing articles/projects build; unknown ids 404.

**Markdown.** Two renderers:
- `lib/articles.ts` (`server-only`): reads/parses articles with gray-matter, computes read time, filters drafts, and `renderArticle()` renders with markdown-it + Shiki (dual light/dark themes, a fixed `LANGS` list, heading ids collected for the table of contents, code blocks with a copy button).
- `lib/markdown.ts`: `markdownToHtml()` for short inline markdown in `content/` strings (bio, project points with `**bold**`, etc.).

**Search.** `lib/search.ts` (`server-only`) builds the whole search index on the server from pages, home sections, articles (full text), projects, experience and social links, and passes it to the client `components/search.tsx`. New content types or sections need an entry here to be searchable.

**User preferences (theme, accent, corners, lines, icon motion).** Stored in `localStorage` under `site-prefs` and applied as `class="dark"` plus `data-accent`/`data-corners`/`data-lines`/`data-icon-motion` on `<html>`; `app/globals.css` styles those attributes. Logic is in `lib/prefs.ts`, UI in `components/customizer.tsx`. `components/prefs-script.tsx` is an inline script in `<head>` that applies them before first paint; it **duplicates the allowed values** from `lib/prefs.ts`, so adding an option means updating both files and the CSS.

**Styling.** Tailwind v4 is configured in CSS (`app/globals.css`: `@theme`, `@custom-variant dark`, typography plugin), not in a `tailwind.config`. `app/mdx.css` styles rendered article HTML. `cn()` is in `lib/utils.ts`. Path alias `@/*` maps to the repo root.

## Credit

The design is based on the [louai.tech](https://github.com/Louai-Zokerburg/louai) template. That repository has no license file.
