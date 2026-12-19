# AGENTS.md

Coaching portfolio website based on Payload CMS 3 + Next.js 15 App Router site. The root `README.md` is the unmodified Payload template and is partly wrong; trust `package.json`, `next.config.mjs`, and `src/payload.config.ts`.

## Setup

- Use pnpm (9 or 10) and the committed `pnpm-lock.yaml`. `.npmrc` / `.yarnrc` are leftover config; don't switch package managers.
- `cp .env.example .env`, then set `DATABASE_URI` (MongoDB) and `PAYLOAD_SECRET`. The README's `MONGODB_URI` name is wrong.
- No local MongoDB by default: the local `.env` points at an Atlas cluster, so `pnpm dev` and `pnpm build` need network access. `docker-compose up` runs an app + mongo dev stack; inside it `DATABASE_URI` must use host `mongo`, not `127.0.0.1`.
- Single package, not a monorepo: `pnpm-workspace.yaml` only hoists ESLint plugins for Next.

## Commands

- `pnpm dev` — Next + Payload on http://localhost:3000; admin `/admin`, REST `/api/*`, GraphQL `/api/graphql`.
- `pnpm devsafe` — deletes `.next` first; use when the admin bundle/import map looks stale.
- `pnpm lint` — Next ESLint.
- `pnpm storybook` — Storybook (`@storybook/nextjs-vite`) on http://localhost:6006; config in `.storybook/`, stories are `src/**/*.stories.tsx`. The preview wraps stories in `ChakraProvider` with `system` from `theme/`.
- `pnpm typegen` — Chakra typegen from `theme/index.ts`; rerun after `pnpm install` or theme changes, otherwise custom button variants (`primary`/`secondary`/`tertiary`) fail type checking.
- Chakra UI MCP server (`pnpm dlx @chakra-ui/react-mcp`) is configured in root `.mcp.json`, the file name Claude Code reads. `.cursor/mcp.json` was removed.
- Type check: `pnpm exec tsc --noEmit` (no script). It currently fails with 9 pre-existing errors (plus 2 from the empty about page). See "Known failures" below.

## Architecture

- `src/app/(frontend)/` — public pages: `/`, `about`, `articles`, `articles/[id]`, `certs`, `contact`, `reviews`, `services`. Client UI is in `src/app/components/**` (Chakra UI v3, not v2 APIs) with sibling CSS Modules; global CSS is `src/app/(frontend)/styles.css`.
- Payload config: collections Users, Media, Posts, Testimonials, Quizzes, Certificates (`src/collections/`); globals Header, Footer, Socials (`src/globals/`). Admin i18n is `en` + `ru`, fallback `ru`.
- `src/helpers/` — shared helpers (`date.tsx`, `resolveSocialIconName`). Check here before writing a new helper.
- `src/app/(payload)/` — generated admin/API routes, including `admin/importMap.js`. Do not hand-edit; regenerate.
- Data flow: `src/blocks/*/Server.tsx` call `getPayload({ config })` with `depth: 2` and pass docs as props to client components. `src/blocks` also holds Payload block schemas for quizzes (`quizzes/questions/*/schema.ts`), so not every file there is a server wrapper.
- Modals: zustand store `src/store/modal.ts` + registry `src/app/components/modals/registry.ts`; add new modals to `modalMap` and open with `openModal(id, data)`.
- SVG imports become React components via `@svgr/webpack`; append `?url` for a URL import. Icons load dynamically from `src/assets/icons` in `src/app/components/ui/icon.tsx`.
- SSR fetches use `depth: 2`, but generated upload relations are still typed `string | Media`; narrow before accessing `.url`.
- Leftovers: `src/app/my-route/route.ts` is the template's example route (unused); `src/components/ui/` is empty. Put UI in `src/app/components/**`.
- Next 15: route `params` is a Promise; `await params` (see `articles/[id]/page.tsx`).

## Regeneration / gotchas

- After changing collections, globals, or blocks: `pnpm generate:types` (rewrites `src/payload-types.ts`).
- After adding custom admin components: `pnpm generate:importmap` (rewrites `src/app/(payload)/admin/importMap.js`).
- `src/collections/Pages.ts` exists but is not registered in `payload.config.ts` — edits there have no effect.
- `Dockerfile` expects `output: 'standalone'` in `next.config.mjs`, which is not set; the compose setup is dev-only.

## Code style

- Follow `.claude/rules/code-readability.md` for everything in `src/**`: minimal comments, no abbreviations in names, function declarations instead of `const` arrows, no single-use helpers.

## Known failures

`pnpm exec tsc --noEmit` currently reports:

- 8× `Property 'url' does not exist on type 'string | Media'` in `src/app/components/Certificates/index.tsx`, `articles/article-details`, `testimonials/testimonial-avatar` and `ui/article-card`. Narrow the upload relation before reading `.url`.
- 1× implicit `any` for `props` in `src/app/components/ui/section-heading/index.tsx`.
- 2× `not a module` for `src/app/(frontend)/about/page.tsx`, because the file is empty (work in progress). These go away once it exports a page.
