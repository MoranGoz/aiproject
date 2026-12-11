# Running Group App

## Project
A mobile-first web app for amateur running groups. It replaces the WhatsApp group:
a group admin publishes a workout with pace groups, members sign up as runners or
as pacers, and the admin sees who is coming and which pace groups still need a pacer.
Product spec: `docs/MVP.md`. User stories are numbered `US-01`, `US-02`, ...

This is also a learning project: the owner reviews and must understand every change.

## Stack
- npm workspaces monorepo: `client/` (React + Vite + TS), `server/` (Node + Express + TS),
  `shared/` (zod schemas and types used by both sides)
- PostgreSQL (Docker Compose) + Drizzle ORM
- Tests: Vitest (+ Testing Library on the client, supertest on the server)
- Lint/format: ESLint (flat config) + Prettier

## Commands
All run from the repo root.
- `npm install` – install everything (one lockfile for all packages)
- `npm run dev` – start API (http://localhost:3000) + React app (http://localhost:5173)
- `npm start` – run the API (Node runs TypeScript directly, no build step)
- `npm run build` – production build of the client
- `npm run typecheck` / `npm test` / `npm run lint` / `npm run format`
- `npm run db:up` / `npm run db:down` – start/stop local Postgres (Docker)
- `npm run db:generate` – create SQL migration from `server/src/db/schema.ts`
- `npm run db:migrate` – apply migrations; `npm run db:studio` – browse the DB
- Env: copy `.env.example` to `server/.env`

## Architecture
- Server: one folder per feature in `server/src/modules/<feature>/`
  (routes, service with business logic, data access). Routes stay thin.
- API request/response shapes are zod schemas in `shared/`; the server validates
  input with them and the client parses responses with them.
- Client: pages in `client/src/pages/`, data fetching through TanStack Query hooks
  in `client/src/hooks/`, all HTTP calls through `client/src/api/client.ts`.
- Store times in UTC; display in Asia/Jerusalem.

## Rules for Claude
1. Stay inside the task. If you see something outside it worth doing, list it at
   the end as a suggestion. Do not implement it.
2. Do not add, remove or upgrade a dependency without asking first. Say why it is
   needed and what the alternative is.
3. Start non-trivial tasks with a short plan: files you will touch and why.
4. Every new behavior gets a test. Fix the code, never weaken or skip a test to make it pass.
5. Never commit secrets. Config goes through `server/src/config/env.ts` and `.env.example`.
6. Do not swallow errors: an empty `catch` must at least log the error.
7. Do not run git commit, push or merge. The owner does that after review.
8. Finish every task with a short summary: what changed, how you verified it, and
   anything the owner should review closely.

## Definition of Done
A task is done only when all of these are true:
- `npm run typecheck`, `npm run lint` and `npm test` pass
- New or changed behavior is covered by tests
- The acceptance criteria of the user story are met, one by one
- No unrelated changes in the diff
- New commands, env variables or architecture changes are reflected in this file
