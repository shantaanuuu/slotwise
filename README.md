# SlotWise

> Time-zone smart scheduling and booking platform — built in 7 days by Team SlotWise.

Hosts publish their availability and share a booking link (`slotwise.app/<username>`); guests pick a time in their own time zone and book without creating an account.

## Live Links

- **Production:** _TBD (Vercel)_
- **Storybook:** _TBD_

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript (strict), Tailwind CSS v4, React Router v6
- **State & Data:** TanStack Query, Zustand, Supabase (Postgres, Auth, Realtime, RLS)
- **Scheduling & Forms:** Luxon (IANA time zones & DST), React Hook Form, Zod
- **UI & Icons:** Radix UI primitives, Lucide React
- **Quality & Testing:** ESLint (`jsx-a11y`), Prettier, Husky, Commitlint, Vitest, Testing Library, Playwright + axe, Storybook 8
- **CI/CD:** GitHub Actions, Vercel

## Quick Start (≤ 5 commands)

```bash
git clone <repo-url> && cd slotwise
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

| Variable                 | Description                                    |
| ------------------------ | ---------------------------------------------- |
| `VITE_SUPABASE_URL`      | Your Supabase project URL                      |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase public anon key                  |
| `VITE_APP_URL`           | App base URL (default `http://localhost:5173`) |

## Scripts

| Command                 | Purpose                             |
| ----------------------- | ----------------------------------- |
| `npm run dev`           | Start Vite dev server               |
| `npm run build`         | Type-check and build for production |
| `npm run typecheck`     | Run TypeScript compiler check       |
| `npm run lint`          | Run ESLint with `jsx-a11y`          |
| `npm run format`        | Format codebase with Prettier       |
| `npm run test`          | Run Vitest unit/component tests     |
| `npm run test:coverage` | Run Vitest with coverage report     |
| `npm run test:e2e`      | Run Playwright + axe E2E tests      |

## Team & Roles

- **Shantanu Marathe** — Team Leader
- **Role A** — Design System & Accessibility Lead (tokens, light/dark themes, 12+ Storybook components, public booking UI)
- **Role B** — Host Experience Lead (dashboard, event types, availability editor, bookings list)
- **Role C** — Data & Scheduling Lead (Supabase schema, RLS, auth, slot engine, double-booking protection, realtime)
- **Role D** — Platform & Quality Lead (repo, CI/CD, testing, Lighthouse, `.ics` generation, time-zone picker)

## Known Limitations

- Initial starter scaffold — core features are being implemented across Days 1–6.
