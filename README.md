
<div align="center">

# 📅 SlotWise

### Smart Scheduling. Seamless Booking. Across Time Zones.

A modern, accessible, and time-zone-aware scheduling platform
inspired by Cal.com and Calendly.

**Built collaboratively by Team SlotWise at ArcByte Studios.**

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=for-the-badge&logo=vercel)

![Status](https://img.shields.io/badge/Status-In_Development-orange?style=flat-square)
![Team](https://img.shields.io/badge/Team-4_Developers-blue?style=flat-square)
![Duration](https://img.shields.io/badge/Duration-7_Days-purple?style=flat-square)
![Accessibility](https://img.shields.io/badge/Target-WCAG_2.2_AA-green?style=flat-square)

---

[Overview](#-project-overview) ·
[Features](#-core-features) ·
[Architecture](#-system-architecture) ·
[Setup](#-getting-started) ·
[Team](#-team--responsibilities) ·
[Roadmap](#-development-roadmap) ·
[Contributing](#-contribution-guidelines)

</div>

---

## 📌 Project Overview

SlotWise is a scheduling and appointment booking platform designed
to simplify the process of finding a mutually available meeting time.

Instead of exchanging multiple messages to coordinate a meeting,
hosts can publish their availability, configure event types, and
share a public booking link.

Guests can select a convenient time in their own time zone and
confirm a booking without creating an account.

### The Problem

Scheduling meetings manually introduces several challenges:

- Repeated communication to find available meeting times.
- Confusion caused by different time zones.
- Accidental overlapping or duplicate bookings.
- Difficulty managing availability and cancellations.
- Inconsistent scheduling experiences across devices.
- Limited accessibility for users relying on assistive technologies.

### Our Solution

SlotWise aims to provide a reliable and intuitive scheduling
experience with:

- Automated availability and slot calculation.
- Accurate time-zone and daylight saving conversions.
- Server-enforced protection against double bookings.
- Secure booking management without guest authentication.
- Responsive and accessible user interfaces.
- Real-time availability updates.

> Our priority is correctness before complexity.
> A reliable scheduling experience is more valuable than
> an application with many incomplete features.

---

## 🔗 Project Links

| Resource | Link / Status |
| :--- | :--- |
| Production Application | Coming soon |
| Storybook Documentation | Coming soon |
| GitHub Repository | Current repository |
| Project Issues | [GitHub Issues](../../issues) |
| Pull Requests | [GitHub Pull Requests](../../pulls) |
| CI/CD Pipeline | [GitHub Actions](../../actions) |
| Architecture Documentation | [docs/](./docs/) |

Production and Storybook links will be updated after deployment.

---

## 🎯 Project Information

| Detail | Information |
| :--- | :--- |
| Project Name | SlotWise |
| Organization | ArcByte Studios |
| Project Type | Internship Group Project |
| Team Size | 4 Developers |
| Team Leader | Shantanu Marathe |
| Development Start | 8 December 2026 |
| Submission Deadline | 14 December 2026, 6:00 PM IST |
| Development Duration | 7 Days |
| Development Approach | Collaborative, feature-based development |
| Current Phase | Initial project foundation |

---

## ✨ Core Features

### Host Experience

Hosts will be able to:

- Register, sign in, and manage their accounts.
- Create a public profile with a unique username.
- Create, edit, duplicate, enable, and disable event types.
- Configure meeting duration, location, and booking rules.
- Set weekly availability with multiple time ranges.
- Configure date-specific availability overrides.
- Add custom booking questions.
- View upcoming, past, and cancelled bookings.
- Cancel or reschedule appointments.
- Share public booking links.

### Guest Experience

Guests will be able to:

- Visit a host's public booking page without registration.
- Select an event type.
- Browse available dates using a month calendar.
- View available slots in their own time zone.
- Change their time zone using a searchable selector.
- Switch between 12-hour and 24-hour time formats.
- Complete a booking form.
- Receive a booking confirmation.
- Download an iCalendar (.ics) file.
- Cancel or reschedule using a secure management link.

### Scheduling Engine

The scheduling engine is the core business logic of SlotWise.

It will calculate valid booking slots while considering:

- Weekly availability.
- Date-specific overrides.
- Existing bookings.
- Meeting duration.
- Buffers before and after meetings.
- Minimum booking notice.
- Maximum booking window.
- Daily booking limits.
- Slot intervals.
- Guest and host time zones.
- Daylight saving time transitions.

### Security and Reliability

- Supabase authentication for hosts.
- Row-Level Security (RLS).
- Server-side booking validation.
- Database-enforced overlap prevention.
- Transactional rescheduling.
- Secure, unguessable booking management tokens.
- Protection of private guest information.
- Real-time slot availability updates.

### Accessibility and User Experience

- Responsive layouts down to 320px.
- Light, dark, and system themes.
- Keyboard-accessible calendar.
- Accessible forms and validation messages.
- Screen-reader support.
- Consistent token-based design system.
- Loading, empty, success, and error states.
- Reduced-motion support.

---

## 🔄 Application Workflow

```mermaid
flowchart TD
    A[Host Registration / Login] --> B[Create Public Profile]
    B --> C[Create Event Type]
    C --> D[Configure Availability and Rules]
    D --> E[Share Public Booking Link]

    E --> F[Guest Opens Booking Page]
    F --> G[Select Date and Time Zone]
    G --> H[Scheduling Engine Calculates Slots]
    H --> I[Guest Selects Available Slot]
    I --> J[Complete Booking Form]
    J --> K[Server-side Validation]

    K --> L{Slot Still Available?}

    L -->|Yes| M[Create Booking]
    L -->|No| N[Show Slot Taken Message]
    N --> H

    M --> O[Booking Confirmation]
    O --> P[Download ICS Calendar File]
    O --> Q[Secure Cancel / Reschedule Link]
    M --> R[Update Host Dashboard]
```

---

## 🏗 System Architecture

SlotWise follows a modular, feature-based architecture to enable
parallel development and clear ownership across the team.

```mermaid
flowchart TD
    A[Host] --> C[React Application]
    B[Guest] --> C

    C --> D[React Router]
    C --> E[Design System]
    C --> F[Feature Modules]

    F --> G[TanStack Query]
    F --> H[Zustand]
    F --> I[Scheduling Engine]

    I --> J[Luxon Time Zone Utilities]
    G --> K[Supabase API]

    K --> L[Authentication]
    K --> M[PostgreSQL Database]
    K --> N[Realtime]

    M --> O[Row Level Security]
    M --> P[Booking Transactions and Constraints]

    C --> Q[Vercel Deployment]
```

### Architecture Principles

1. **Separation of concerns**

   UI, business logic, database access, and validation should
   remain separate.

2. **Feature-based organization**

   Each feature should contain its own components, hooks,
   services, types, and tests where appropriate.

3. **Single source of truth**

   Server data should be managed through TanStack Query.
   Shared client-side state should use Zustand only when needed.

4. **Pure scheduling logic**

   The slot engine must be independently testable and must not
   depend directly on React components or database requests.

5. **Security by design**

   Authorization and booking integrity must be enforced on
   the server, not only through frontend controls.

6. **Accessibility by default**

   Accessibility must be considered during implementation,
   rather than added after development.

---

## 🛠 Technology Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| Frontend | React 18 | Component-based UI |
| Build Tool | Vite | Development and production builds |
| Language | TypeScript | Type safety and maintainability |
| Styling | Tailwind CSS v4 | Responsive styling |
| Design Tokens | CSS Variables | Consistent themes and components |
| Routing | React Router v6 | Application navigation |
| Server State | TanStack Query | Fetching, caching, and mutations |
| Client State | Zustand | Shared application state |
| Backend | Supabase | Backend services |
| Database | PostgreSQL | Persistent application data |
| Authentication | Supabase Auth | Host authentication |
| Realtime | Supabase Realtime | Live availability updates |
| Time Zones | Luxon | IANA time zones and DST |
| Forms | React Hook Form | Form management |
| Validation | Zod | Schema-based validation |
| UI Primitives | Radix UI | Accessible component primitives |
| Icons | Lucide React | Consistent iconography |
| Unit Testing | Vitest | Business logic testing |
| Component Testing | Testing Library | UI behavior testing |
| E2E Testing | Playwright | Complete workflow testing |
| Accessibility | axe | Accessibility auditing |
| Component Docs | Storybook 8 | Design system documentation |
| Code Quality | ESLint + Prettier | Coding standards |
| Git Hooks | Husky + lint-staged | Pre-commit checks |
| Commit Standards | Commitlint | Conventional Commits |
| CI/CD | GitHub Actions | Automated quality checks |
| Hosting | Vercel | Deployment and previews |

---

## 📁 Project Structure

```text
slotwise/
│
├── .github/
│   ├── workflows/              # CI/CD pipelines
│   ├── ISSUE_TEMPLATE/         # GitHub issue templates
│   └── pull_request_template.md
│
├── .storybook/                 # Storybook configuration
│
├── docs/
│   ├── adr/                    # Architecture decisions
│   ├── diagrams/               # ER and sequence diagrams
│   ├── reports/                # Daily and quality reports
│   └── contributions/          # Individual contributions
│
├── public/                     # Static assets
│
├── src/
│   ├── app/                    # App shell and providers
│   ├── assets/                 # Images and icons
│   │
│   ├── features/
│   │   ├── auth/               # Authentication
│   │   ├── profile/            # Host and public profiles
│   │   ├── event-types/        # Event management
│   │   ├── availability/       # Availability editor
│   │   ├── booking/            # Guest booking flow
│   │   └── bookings/           # Host booking management
│   │
│   ├── design-system/
│   │   ├── components/         # Reusable UI components
│   │   ├── tokens/             # Primitive and semantic tokens
│   │   └── hooks/              # Shared UI hooks
│   │
│   ├── lib/
│   │   ├── scheduling/         # Pure slot engine
│   │   ├── timezone/           # Time zone utilities
│   │   ├── calendar/           # ICS calendar generation
│   │   └── validation/         # Shared validation utilities
│   │
│   ├── data/
│   │   ├── supabase/           # Supabase configuration
│   │   ├── services/           # Data access services
│   │   └── types/              # Shared database types
│   │
│   ├── styles/                 # Global styles
│   ├── test/                   # Unit test configuration
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── supabase/
│   └── migrations/             # Database migrations
│
├── tests/
│   └── e2e/                    # Playwright test scenarios
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── vercel.json
└── README.md
```

> Team members should implement features within their assigned
> modules. Changes to shared configuration, routes, dependencies,
> or database contracts should be coordinated with the team.

---

## 🚀 Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js — compatible LTS version
- npm
- Git
- VS Code or another code editor
- A GitHub account with repository access

Check your installation:

```bash
node --version
npm --version
git --version
```

### Local Development

Clone the repository using its GitHub clone URL.

#### Windows (PowerShell)

```powershell
git clone YOUR_REPOSITORY_URL
cd slotwise
npm ci
Copy-Item .env.example .env.local
npm run dev
```

#### Linux / macOS / Git Bash

```bash
git clone YOUR_REPOSITORY_URL
cd slotwise
npm ci
cp .env.example .env.local
npm run dev
```

Open the application at:

**http://localhost:5173**

Use `npm ci` rather than `npm install` for normal setup to
ensure all teammates use the same locked dependency versions.

---

## 🔐 Environment Configuration

Create a `.env.local` file from `.env.example`.

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_public_anon_key
VITE_APP_URL=http://localhost:5173
```

| Variable | Description |
| :--- | :--- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key |
| `VITE_APP_URL` | Application base URL |

### Important Security Rules

- Never commit `.env.local` or private credentials.
- Only public client credentials belong in Vite environment variables.
- Never expose Supabase service-role keys in frontend code.
- Do not share sensitive credentials in GitHub issues or PRs.
- All database access must respect the configured RLS policies.

The initial scaffold can run without Supabase credentials.
Backend-dependent features will require valid configuration.

---

## ⚡ Available Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Check TypeScript errors |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source code |
| `npm run test` | Run unit and component tests |
| `npm run test:coverage` | Generate test coverage |
| `npm run test:e2e` | Run Playwright tests |
| `npm run storybook` | Launch Storybook |
| `npm run build-storybook` | Build static Storybook |

For the first Playwright setup:

```bash
npx playwright install chromium
```

---

## 🗄 Database Design

The planned database consists of six primary entities.

| Table | Purpose |
| :--- | :--- |
| `users` | Host profiles and home time zones |
| `event_types` | Meeting types and booking rules |
| `event_questions` | Custom booking questions |
| `availability_rules` | Recurring weekly availability |
| `date_overrides` | Date-specific availability |
| `bookings` | Appointment records and booking status |

### Entity Relationship Overview

```mermaid
erDiagram
    USERS ||--o{ EVENT_TYPES : creates
    USERS ||--o{ AVAILABILITY_RULES : configures
    USERS ||--o{ DATE_OVERRIDES : defines
    USERS ||--o{ BOOKINGS : hosts
    EVENT_TYPES ||--o{ EVENT_QUESTIONS : contains
    EVENT_TYPES ||--o{ BOOKINGS : receives
```

### Data Integrity Requirements

- Booking timestamps are stored in UTC.
- Recurring availability retains its local-time rules and IANA zone.
- Time-zone conversions use IANA identifiers.
- Overlapping active bookings are prevented at the database level.
- Rescheduling is performed atomically.
- Guests cannot access private details belonging to other guests.
- Hosts can manage only their own resources.

The detailed database schema, migrations, and security policies
will be maintained by the Data & Scheduling Lead.

---

## 👥 Team & Responsibilities

Team SlotWise consists of four developers working collaboratively,
with individual feature ownership and shared responsibility for
code quality.

### Team Leader — Shantanu Marathe

Responsible for:

- Project coordination and technical planning.
- Task distribution and progress tracking.
- Repository management.
- Cross-feature integration.
- Monitoring deadlines and blockers.
- Reviewing development progress.
- Conducting daily stand-ups.
- Preparing daily reports.
- Coordinating testing and deployment.
- Final project submission and presentation.

### Role A — Design System & Accessibility Lead

**Primary ownership:** Public booking page UI.

Responsibilities:

- Design tokens and visual consistency.
- Light, dark, and system themes.
- Reusable accessible UI components.
- Storybook documentation.
- Public profile and booking interface.
- Accessible month calendar.
- Keyboard and screen-reader support.
- Mobile responsiveness.
- Accessibility audits.

Primary directories:

```text
src/design-system/
src/features/profile/
src/features/booking/
src/styles/
```

### Role B — Host Experience Lead

**Primary ownership:** Availability editor.

Responsibilities:

- Host dashboard and application shell.
- Event type management.
- Weekly availability editor.
- Date overrides.
- Custom booking questions.
- Guest booking form.
- Bookings dashboard.
- Booking search and detail views.

Primary directories:

```text
src/features/event-types/
src/features/availability/
src/features/bookings/
src/features/booking/
```

### Role C — Data & Scheduling Lead

**Primary ownership:** Slot calculation engine.

Responsibilities:

- Supabase project configuration.
- Database schema and migrations.
- Authentication and permissions.
- Row-Level Security policies.
- Scheduling engine.
- Time-zone and DST correctness.
- Booking transactions.
- Double-booking prevention.
- Cancel and reschedule operations.
- Real-time availability updates.

Primary directories:

```text
src/data/
src/features/auth/
src/lib/scheduling/
supabase/
```

### Role D — Platform & Quality Lead

**Primary ownership:** Booking confirmation and ICS generation.

Responsibilities:

- Initial project foundation.
- Repository and development configuration.
- CI/CD pipelines.
- Preview and production deployments.
- Unit and E2E testing infrastructure.
- Searchable time-zone selector.
- Booking confirmation page.
- iCalendar file generation.
- Performance and Lighthouse audits.
- Technical documentation.

Primary directories:

```text
src/app/
src/lib/calendar/
src/lib/timezone/
src/test/
tests/
.github/
docs/
```

### Team Members

| Name | Position | Feature Role |
| :--- | :--- | :--- |
| Shantanu Marathe | Team Leader | Role D — Platform & Quality (proposed) |
| Abhijithu K R | Developer | Role A — Design & Accessibility (proposed) |
| Nakiwat Stevenson Shadap | Developer | Role B — Host Experience (proposed) |
| Prem Pandey | Developer | Role C — Data & Scheduling (proposed) |

Role assignments will be confirmed during team coordination.

Every team member is expected to own at least one feature
end-to-end, write meaningful tests, review teammates' code,
and explain their implementation during the final review.

---

## 📅 Development Roadmap

### Day 1 — 8 December | Planning & Foundation

- [ ] Finalize team roles and responsibilities.
- [ ] Initialize project foundation.
- [ ] Configure GitHub repository and branch protection.
- [ ] Configure CI/CD and preview deployments.
- [ ] Prepare mobile and desktop wireframes.
- [ ] Design database schema and ER diagram.
- [ ] Prepare project backlog and architecture decisions.

### Day 2 — 9 December | Core Infrastructure

- [ ] Implement authentication.
- [ ] Create database migrations and RLS policies.
- [ ] Configure design tokens and themes.
- [ ] Develop initial Storybook components.
- [ ] Write slot engine tests before implementation.
- [ ] Configure application routes and shell.
- [ ] Establish automated testing infrastructure.

### Day 3 — 10 December | Host Experience

- [ ] Implement event type CRUD.
- [ ] Implement weekly availability editor.
- [ ] Implement date overrides.
- [ ] Implement scheduling engine.
- [ ] Develop searchable time-zone selector.
- [ ] Complete profile and shared UI components.

### Day 4 — 11 December | Guest Booking Flow

- [ ] Implement public profile.
- [ ] Implement accessible booking calendar.
- [ ] Display calculated time slots.
- [ ] Implement guest booking form.
- [ ] Implement server-side booking validation.
- [ ] Generate secure management tokens.
- [ ] Implement confirmation page and ICS download.

### Day 5 — 12 December | Booking Management

- [ ] Implement cancellation and rescheduling.
- [ ] Implement real-time availability updates.
- [ ] Complete bookings dashboard.
- [ ] Implement custom booking questions.
- [ ] Test concurrent booking scenarios.
- [ ] Complete design-system components.

### Day 6 — 13 December | Testing & Hardening

- [ ] Feature freeze at 12:00 PM.
- [ ] Complete unit and E2E tests.
- [ ] Run accessibility audits.
- [ ] Run Lighthouse performance checks.
- [ ] Conduct mobile and cross-time-zone testing.
- [ ] Fix critical bugs.
- [ ] Complete quality reports.

### Day 7 — 14 December | Final Submission

- [ ] Resolve remaining high-priority issues.
- [ ] Finalize README and technical documentation.
- [ ] Complete individual contribution notes.
- [ ] Record demonstration video.
- [ ] Record screen-reader demonstration.
- [ ] Rehearse final presentation.
- [ ] Submit before 6:00 PM IST.

---

## 🤝 Contribution Guidelines

### Development Workflow

The `main` branch represents the stable integration branch.

After the initial repository setup, all development must
take place through feature branches and reviewed pull requests.

```mermaid
flowchart LR
    A[GitHub Issue] --> B[Feature Branch]
    B --> C[Implementation]
    C --> D[Local Tests]
    D --> E[Commit and Push]
    E --> F[Pull Request]
    F --> G[Code Review]
    G --> H[CI Checks]
    H --> I[Squash and Merge]
    I --> J[Verify Deployment]
```

### Step 1 — Update Local Main

Before starting a new task:

```bash
git switch main
git pull origin main
```

### Step 2 — Create a Feature Branch

```bash
git switch -c feat/12-availability-editor
```

Branch naming convention:

```text
<type>/<issue-number>-<short-description>
```

Examples:

```text
feat/01-design-tokens
feat/12-availability-editor
feat/18-slot-engine
fix/24-timezone-conversion
test/30-double-booking
docs/35-architecture-report
chore/40-ci-configuration
```

### Step 3 — Implement and Verify

Before committing:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

### Step 4 — Commit Changes

```bash
git add .
git commit -m "feat: implement availability editor"
```

### Step 5 — Push Your Branch

```bash
git push -u origin feat/12-availability-editor
```

### Step 6 — Open a Pull Request

Every pull request must include:

- A clear description of the change.
- The related GitHub issue.
- Acceptance criteria.
- Screenshots for UI changes in light and dark themes.
- Relevant test results.
- Known limitations, if any.

### Step 7 — Review and Merge

A pull request can be merged only after:

- At least one teammate approves the changes.
- Required CI checks pass.
- Blocking review comments are resolved.
- The feature is verified on its preview deployment.

Use squash merging to maintain a clean commit history.

---

## 📝 Commit Message Convention

This project follows Conventional Commits.

| Prefix | Purpose |
| :--- | :--- |
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation |
| `style:` | Formatting-only changes |
| `refactor:` | Code restructuring |
| `test:` | Test additions or updates |
| `chore:` | Maintenance and configuration |
| `ci:` | CI/CD changes |
| `perf:` | Performance improvements |

Examples:

```text
feat: implement weekly availability editor
feat: add public booking calendar
fix: prevent overlapping appointments
test: add DST transition test cases
docs: document scheduling architecture
ci: configure Playwright test workflow
```

---

## 📋 Definition of Done

A task is considered complete only when:

- [ ] Acceptance criteria are satisfied.
- [ ] Implementation is functional.
- [ ] TypeScript and ESLint checks pass.
- [ ] Relevant tests are written and passing.
- [ ] Mobile responsiveness is verified.
- [ ] Keyboard accessibility is checked.
- [ ] Loading and error states are handled.
- [ ] No sensitive information is exposed.
- [ ] Documentation is updated where necessary.
- [ ] Pull request receives a teammate's approval.
- [ ] CI pipeline passes.
- [ ] Changes are merged and verified.

Writing code alone does not mean a feature is complete.

---

## 🧪 Testing Strategy

### Unit Testing

The scheduling engine must be tested independently from the UI.

Required test scenarios include:

- Standard weekly availability.
- Multiple availability ranges.
- Date overrides.
- Buffer periods.
- Minimum booking notice.
- Booking windows.
- Daily booking limits.
- Existing booking conflicts.
- Different host and guest time zones.
- DST spring-forward and fall-back transitions.

Time-zone test coverage must include:

- `Asia/Kolkata`
- `America/New_York`
- `Europe/London`

### Component Testing

Reusable design-system components must be tested for:

- Rendering and interaction.
- Disabled and loading states.
- Validation and error states.
- Keyboard navigation.
- Accessible names and labels.

### End-to-End Testing

At least six complete workflows must be covered:

| Test | Scenario |
| :--- | :--- |
| E2E-01 | Host profile, event type, and availability setup |
| E2E-02 | Guest booking across different time zones |
| E2E-03 | Concurrent booking and double-booking prevention |
| E2E-04 | Cancel and reschedule through secure token links |
| E2E-05 | Complete keyboard-only booking |
| E2E-06 | Guest data privacy and unauthorized access prevention |

### Testing Commands

```bash
npm run test
npm run test:coverage
npm run test:e2e
```

---

## 📊 Quality & Performance Targets

These are project acceptance targets, not measured results.

| Metric | Required Target |
| :--- | :--- |
| TypeScript | Strict mode |
| Slot Engine Test Coverage | ≥ 90% |
| Playwright E2E Tests | ≥ 6 |
| Storybook Components | ≥ 12 |
| Lighthouse Performance | ≥ 85 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | ≥ 90 |
| axe Accessibility Violations | 0 |
| Largest Contentful Paint | < 2.5 seconds |
| Cumulative Layout Shift | < 0.1 |
| Initial JavaScript Bundle | ≤ 180 KB gzip |
| 30-Day Slot Calculation | < 50 milliseconds |
| Minimum Supported Width | 320px |
| Zoom Accessibility | 200% |
| Accessibility Standard | WCAG 2.2 AA |

Actual results will be recorded in the project quality reports.

---

## 🔁 Continuous Integration

The GitHub Actions pipeline is intended to validate every
pull request before integration into `main`.

```mermaid
flowchart TD
    A[Pull Request Created] --> B[Install Dependencies]
    B --> C[TypeScript Check]
    C --> D[ESLint and Formatting]
    D --> E[Unit Tests and Coverage]
    E --> F[Production Build]
    F --> G[Playwright Tests]
    G --> H[Storybook Build]
    H --> I{All Checks Passed?}
    I -->|Yes| J[Eligible for Reviewed Merge]
    I -->|No| K[Fix Issues and Push Again]
    K --> C
```

A successful CI run does not replace manual review.
Both automated validation and human approval are required.

---

## 📢 Team Communication

To maintain progress during the seven-day development period,
the team follows a structured communication routine.

| Time (IST) | Activity |
| :--- | :--- |
| 10:00 AM | Morning stand-up |
| 10:15 AM – 1:00 PM | Focused development |
| 1:00 PM – 2:00 PM | Lunch break |
| 2:00 PM – 5:30 PM | Development and integration |
| 5:30 PM | Evening stand-up |
| Before 7:00 PM | Daily progress report |

### Morning Stand-up

Each member briefly answers:

1. What did I complete?
2. What am I working on today?
3. What is blocking my progress?

### Evening Stand-up

Discuss:

- Completed and merged work.
- Pending tasks and pull requests.
- Integration issues.
- Risks and required scope adjustments.
- Priorities for the following day.

### Blocker and Review Policy

- Raise blockers within two hours of getting stuck.
- Review pull requests within two working hours.
- Communicate changes to shared contracts before implementation.
- Keep assigned GitHub issues and internship subtasks updated.
- Do not leave unresolved integration problems until submission day.

---

## 📚 Documentation

All technical decisions, quality reports, and contribution
records are maintained in the `docs/` directory.

| Documentation | Location |
| :--- | :--- |
| Architecture Decisions | `docs/adr/` |
| Database ER Diagram | `docs/diagrams/` |
| Booking Sequence Diagram | `docs/diagrams/` |
| Accessibility Report | `docs/reports/` |
| Performance Report | `docs/reports/` |
| Testing and Coverage Report | `docs/reports/` |
| Daily Progress Reports | `docs/reports/` |
| Individual Contributions | `docs/contributions/` |

### Architecture Decision Records

The following decisions must be documented:

- ADR-001 — Frontend framework.
- ADR-002 — State management.
- ADR-003 — Backend and database.
- ADR-004 — Time zones and daylight saving.
- ADR-005 — Styling and design system.

Each ADR should describe the context, options considered,
decision, reasoning, and consequences.

---

## ⚠️ Development Rules

The following rules are mandatory for all team members:

1. No direct pushes to `main` after initial setup.
2. No pull request merges without teammate approval.
3. No secrets or private credentials in the repository.
4. No unexplained `any` or `@ts-ignore`.
5. No hard-coded time-zone offsets.
6. No client-only double-booking prevention.
7. No unauthorized access to private booking information.
8. No pre-styled UI kits such as MUI, Ant Design, or Chakra UI.
9. No unnecessary dependencies without team discussion.
10. No major feature changes after the feature freeze.
11. Every developer must understand and explain their own code.
12. AI-generated code must be reviewed, understood, and tested.

---

## 🎯 Scope Management

Core scheduling functionality takes priority over optional
enhancements.

### Stretch Features

The following features may be considered only after the
core requirements are complete:

- Google Calendar busy-time synchronization.
- Email confirmations and reminders.
- Team and round-robin scheduling.
- Embeddable booking widgets.
- Test-mode paid bookings.
- Hindi localization.
- Recurring events.

### Features That Must Never Be Compromised

- Time-zone correctness.
- DST transition handling.
- Server-side double-booking protection.
- Keyboard-accessible calendar.
- Scheduling engine tests.
- Protection of private guest information.

---

## 📦 Final Deliverables

- [ ] Clean and reviewed GitHub repository.
- [ ] Production deployment URL.
- [ ] Preview deployments for pull requests.
- [ ] Storybook documentation URL.
- [ ] Minimum five Architecture Decision Records.
- [ ] Database ER diagram.
- [ ] Booking sequence diagram.
- [ ] Accessibility audit report.
- [ ] Performance and Lighthouse report.
- [ ] Testing and coverage report.
- [ ] Daily progress reports.
- [ ] Individual contribution notes.
- [ ] Complete 6–8 minute demonstration video.
- [ ] Approximately 3-minute screen-reader recording.
- [ ] Final 25-minute presentation.

---

## 🚧 Current Project Status

**Phase: Initial Project Foundation**

The repository currently contains the initial development
scaffold and project configuration.

The following modules are planned for implementation:

| Module | Status |
| :--- | :--- |
| Project Foundation | In Progress |
| Authentication | Planned |
| Design System | Planned |
| Host Dashboard | Planned |
| Event Management | Planned |
| Availability Editor | Planned |
| Scheduling Engine | Planned |
| Public Booking Flow | Planned |
| Booking Management | Planned |
| Real-time Updates | Planned |
| Quality Audits | Planned |
| Production Deployment | Planned |

This section will be updated as features are implemented,
reviewed, tested, and merged.

### Known Limitations

The initial scaffold is not a production-ready scheduling
application. Core booking functionality, database integration,
security policies, and quality audits are still under development.

---

## 📖 References

- [Cal.com](https://cal.com/)
- [Cal.com Open Source Repository](https://github.com/calcom/cal.com)
- [React Documentation](https://react.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [Luxon Documentation](https://moment.github.io/luxon/)
- [Playwright Documentation](https://playwright.dev/)
- [Storybook Documentation](https://storybook.js.org/)
- [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/)
- [ARIA Date Picker Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)
- [iCalendar Specification — RFC 5545](https://datatracker.ietf.org/doc/html/rfc5545)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

<div align="center">

### Built by Team SlotWise

**Shantanu Marathe · Abhijithu K R · Nakiwat Stevenson Shadap · Prem Pandey**

ArcByte Studios | Internship Group Project | December 2026

*One team. Clear ownership. Reliable software.*

</div>
