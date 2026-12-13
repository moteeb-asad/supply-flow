# 0008. Public project docs page at /docs

- Status: Accepted
- Date: 2026-12-13
- Area: Frontend
- Related: `app/docs/page.tsx`, `middleware.ts`, branch `docs/project-docs`

## Context

Reviewers (for example from a portfolio site) need one page that explains what SupplyFlow is and how it is built, without signing in. Every route except login and password reset requires a session (`middleware.ts`).

## Decision

- Add a static page at `/docs` in this app (`app/docs/page.tsx`), outside the `(main)` route group, so it has no sidebar and loads no user data.
- Exclude `docs` from the middleware `matcher`, the same way `login`, `forgot-password` and `reset-password` are excluded. The page is public; nothing else changes.
- The page only shows content that is already public in the repo (README, decision records, migrations). No keys, URLs of other environments, passwords or personal data. It links to the login page for the demo account but does not print its password.

## Why

- One deploy: the app is already on Vercel, so the docs ship and update with it.
- A static Server Component: no database calls, no client JavaScript beyond Next.js itself.
- Excluding the path in the matcher keeps the auth logic in `middleware.ts` unchanged.

## Alternatives considered

- **A separate Vercel project** for docs. Fully apart from the app's auth, but a second project to deploy and keep in sync.
- **A docs site generator** (Nextra, Docusaurus). More features than one page needs, and a new dependency.
- **README only.** Plain markdown on GitHub; harder to read for people who do not open the repo.

## Consequences

- The matcher exclusion also skips middleware for any path that starts with `/docs` (for example `/docs-foo`). There are no such routes; keep it that way, or match `docs(?:/|$)` if one is added.
- The page is written by hand: update it when a feature or decision changes.
