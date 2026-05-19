# AGENTS.md

This project is on Caddi (caddi.build). When you (the AI agent) need to
deploy, manage env vars, create form endpoints, attach domains, or work
with feedback requests, use the `caddi` CLI rather than calling
Vercel/GitHub/Cloudflare APIs directly.

## Conventions

- Branches: `caddi/<feature>` for routine work; `caddi/req-<id>-<slug>`
  when implementing a Caddi request.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`,
  `refactor:`). Reference Caddi request ids in the commit body when
  applicable.
- **Do NOT add `Co-Authored-By:` trailers to commits.** The commit is
  from the user's git identity, period.
- **Do NOT add "I am an AI" disclaimers** in commits, PR descriptions,
  or code comments.
- After making changes: `git push`, open a PR, then stop. The user
  reviews and merges.

## Project conventions

- Auth is Supabase via `@supabase/ssr`. Three clients:
  - `lib/supabase/server.ts` — Server Components, Route Handlers,
    Server Actions.
  - `lib/supabase/client.ts` — Client Components only.
  - `lib/supabase/middleware.ts` — Edge middleware that refreshes the
    session on every request.
- Protected routes go under `app/dashboard/`. Use the server client and
  `redirect('/auth/sign-in')` when there's no user.
- After sign-in or sign-up, hard-navigate with `router.push` +
  `router.refresh()` so Server Components see the new session.
- Use Supabase test keys in `dev` + `staging`. Live keys only in `prod`.

## Environments

- `prod` — live production. Branch: `main`.
- `staging` — review. Branch: `staging`.
- `dev` — sandbox. Branch: `dev`.

Promote with `caddi promote <from> <to>`, not by merging branches manually.

## Common commands

- `caddi deploy [--env staging]` — push and deploy
- `caddi env list/set/unset [--env <name>]` — env vars
- `caddi domains add example.com [--env production]` — attach a domain
- `caddi logs [--env staging] [--tail]` — see deploy logs
- `caddi requests list/show/implement/reply/close` — feedback requests
- `caddi --help` — full reference

## Form endpoints

Forms post to `https://caddi.build/api/f/<slug>`. To create a new endpoint:
`caddi form create <slug>`. Use the `@caddi/forms-sdk` package's
`formUrl(slug)` helper; never hardcode the URL.

## Pinpoints (feedback widget)

This project's pinpoints settings are in `caddi.json > pinpoints`. Read
recent feedback with `caddi requests list` before changing pages users
have commented on.
