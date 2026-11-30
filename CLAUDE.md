1. Project: 

this project helps running group to manage thier participants and trainning

2. Stack: 
this project is fullstack projcct with separeted folders for back and front.

the stack will be React + Vite + TS, Node, PostgreSQL and more packages will be added on going in case needed like zod and more


3. Commands:
All run from the repo root (npm workspaces: `shared/`, `server/`, `client/`).
- `npm install` – install everything (one lockfile for all packages)
- `npm run dev` – start API (http://localhost:3000) + React app (http://localhost:5173) together
- `npm start` – run the API (Node runs TypeScript directly, no build step)
- `npm run build` – production build of the client
- `npm run typecheck` / `npm test` / `npm run lint` / `npm run format`
- `npm run db:up` / `npm run db:down` – start/stop local Postgres (Docker)
- `npm run db:generate` – create SQL migration from `server/src/db/schema.ts`
- `npm run db:migrate` – apply migrations; `npm run db:studio` – browse the DB
- Env: copy `.env.example` to `server/.env`

4. Rules for Claude: 
this project will be used by mt running grpup but mainly it is an educational project for me to became an AI developer so I need to do and understand every thing.

5. Definition of Done: 