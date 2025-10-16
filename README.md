# Mode — Minimal Issue Tracker

Mode is a minimal, modern issue tracker built with Next.js App Router, React, and PostgreSQL (Neon) using Drizzle ORM. It demonstrates a clean authentication flow, protected routes with middleware, and fully typed CRUD for issues.

Examples in this repo are intentionally straightforward, so you can learn real-world Next.js 15 + React 19 patterns without the noise.

## Quick start

Prerequisites:

- Node.js 18.18+ (or 20+ recommended)
- A PostgreSQL database (Neon is recommended) and a connection string

1. Copy environment variables

Create a new `.env` file in the project root based on `.env.example`:

```
copy .env.example .env
```

Then set the values:

- DATABASE_URL: your Postgres connection string (Neon works great)
- JWT_SECRET: a random secret string at least 32 characters

2. Install dependencies

```
npm install
```

3. Initialize the database schema (Drizzle)

Option A — push schema directly (simplest):

```
npx drizzle-kit push
```

Option B — generate SQL migrations then apply:

```
npx drizzle-kit generate
npx drizzle-kit migrate
```

4. Run the app

Development:

```
npm run dev
```

Production build:

```
npm run build
npm start
```

Open http://localhost:3000

## Scripts

- npm run dev — start the Next.js dev server
- npm run build — build for production
- npm start — run the production server
- npm run lint — run ESLint

## Environment variables

Required:

- DATABASE_URL — Postgres connection string used by Drizzle ORM (e.g., a Neon URL). For Neon, ensure it includes SSL (often `?sslmode=require`).
- JWT_SECRET — secret used to sign JWTs for auth cookies. Use a strong random string of 32+ characters.

How it’s used:

- `db/index.ts` reads DATABASE_URL to create a Neon HTTP client for Drizzle.
- `lib/auth.ts` reads JWT_SECRET to sign/verify tokens stored in an HttpOnly cookie (`auth_token`).

## Features

Authentication

- Email/password sign up and sign in using bcryptjs for password hashing
- JWT-based sessions stored in secure HttpOnly cookies
- Middleware-protected routes redirect unauthenticated users to /signin
- Signed-in users visiting marketing pages are redirected to /dashboard

Issues (CRUD)

- Create, list, view, edit, and delete issues
- Issue model includes status (backlog, todo, in_progress, done) and priority (low, medium, high)
- Ownership checks: users can only see and mutate their own issues
- Clean, accessible UI with Tailwind; badges for status/priority; relative timestamps

Caching and performance

- Uses React’s `cache` and Next’s caching primitives (`unstable_cacheTag`, `revalidateTag`) to tag and revalidate issue reads after mutations
- Adds a small `mockDelay` to simulate network latency for learning/demo purposes

DX & Type safety

- Drizzle ORM with typed schema/models
- Zod validation for server actions (auth and issue forms)
- TypeScript across the codebase

## What you’ll learn (Next.js & React features)

Next.js (App Router):

- App directory routing with nested layouts and route groups: `(auth)`, `(marketing)`, dynamic routes like `issues/[id]` and nested `issues/[id]/edit`
- Server Components by default; selective Client Components where interactivity is needed
- Server Actions (`'use server'`) for secure form handling and mutations
- Middleware for auth and conditional redirects using `NextRequest`/`NextResponse`
- Data cache primitives: `unstable_cacheTag`, `revalidateTag`, and `experimental.useCache`
- Built-in helpers: `cookies()` from `next/headers`, `redirect`/`notFound` from `next/navigation`
- Suspense boundaries for async UI (`<Suspense fallback=...>`) in `issues/new`

React 19:

- `useActionState` for progressive enhancement of server action forms
- `Suspense` for data fetching boundaries
- `cache` to memoize server-side functions in a safe way
- Mixing Server and Client Components for performance and UX

## Tech stack

- Framework: Next.js 15 (App Router), React 19, TypeScript
- Styling: Tailwind CSS v4, tailwind-merge, clsx
- Database: PostgreSQL (Neon), Drizzle ORM, drizzle-kit
- Auth: jose (JWT), bcryptjs
- Validation: Zod
- UI/UX: lucide-react, react-hot-toast, date-fns

## Project structure

Key folders and files:

- `app/(auth)/signin`, `app/(auth)/signup` — auth pages using server actions
- `app/(marketing)` — public marketing pages and layout
- `app/dashboard` — protected dashboard that lists issues
- `app/issues/[id]`, `app/issues/[id]/edit`, `app/issues/new` — issue detail/edit/create
- `app/actions` — server actions for auth and issues
- `app/components` — UI components (form, button, badges, etc.) and page widgets
- `db/schema.ts` — Drizzle schema (users, issues, enums)
- `db/index.ts` — Drizzle client bound to Neon
- `lib/auth.ts` — password hashing, JWT create/verify, cookie-backed sessions
- `lib/dal.ts` — data access layer with caching and ownership checks
- `middleware.ts` — route protection and redirects
- `drizzle.config.ts` — Drizzle Kit configuration
- `next.config.ts` — Next config (experimental caching flag)

## Database notes (Neon + Drizzle)

- For Neon, ensure your connection string supports SSL (usually `?sslmode=require`).
- You can generate SQL migrations into the `drizzle/` folder and apply them, or use `drizzle-kit push` to sync schema directly.
- If you change the schema, remember to re-run the migration/push step.

## Troubleshooting

- Drizzle errors connecting to DB: verify `DATABASE_URL` is correct and the DB is reachable from your machine. For Neon, confirm the project is active and use SSL mode.
- JWT verification errors: ensure `JWT_SECRET` is set and remains consistent between runs; use 32+ characters.
- Cookies during prerender: some functions guard against `cookies()` during static build; this is expected and handled gracefully.

## License

MIT
