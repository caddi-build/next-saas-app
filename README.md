# next-saas-app

A Caddi starter — a Next.js 15 + Supabase auth SaaS starter. Email
sign-in / sign-up, protected dashboard, marketing landing, signup +
contact forms, Pinpoints feedback widget pre-wired.

## Get started

This template is meant to be scaffolded by Caddi:

```bash
caddi init --template=next-saas-app
```

That command:

- Clones this repo into a new GitHub repo on your connected org
- Creates `main`, `staging`, `dev` branches
- Wires up a Vercel project with the right env vars
- Triggers a first deploy
- Drops the Pinpoints widget on the staging URL so you can test it

## Local dev

```bash
pnpm install
cp .env.example .env.local
# fill in NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY
pnpm dev
# → http://localhost:3000
```

If Supabase env vars aren't set the marketing page still renders; the
dashboard tells you what's missing.

## What's in the box

- **Marketing landing** (`app/page.tsx`)
- **Auth**: email sign-in + sign-up at `/auth/sign-in` and `/auth/sign-up`,
  callback at `/auth/callback`, sign-out at `/auth/sign-out`
- **Protected dashboard** at `/dashboard` — server-rendered, redirects
  to sign-in when there's no user
- **Edge middleware** that refreshes the Supabase session every request
- **`@caddi/forms-sdk`** wired to `signup` + `contact` form endpoints
- **`@caddi/pinpoints-sdk`** loaded conditionally per environment, per
  the flags in `caddi.json > pinpoints`
- **AGENTS.md** at the repo root — your AI agent reads this and uses
  the `caddi` CLI to deploy / manage env vars / act on feedback

## Configure

| File                     | Purpose                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `caddi.json`             | Workspace, project, framework, env mapping, Pinpoints flags |
| `AGENTS.md`              | The contract your AI follows when shipping this site        |
| `.env.example`           | Supabase + Caddi env vars                                   |
| `app/dashboard/page.tsx` | Your real app starts here                                   |

## Deploy

```bash
caddi deploy
caddi env set NEXT_PUBLIC_SUPABASE_URL ...
caddi promote staging prod
caddi domains add app.acme.com
```

See `caddi --help` for the full list.
