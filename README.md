# Healthcare Micro-Frontend Platform

A production-style **patient management and analytics platform** built with **React 19**, **TypeScript**, **Vite 8**, and **Module Federation**. The app is split into five independently deployable micro-frontends — a shell host and four remotes — wired together at runtime via `@originjs/vite-plugin-federation`.

**Live Demo:** [https://b2bhealthcare.netlify.app](https://b2bhealthcare.netlify.app)

---

## Table of Contents

1. [Features](#features)
2. [High-Level Design (HLD)](#high-level-design-hld)
3. [Architecture & Approach](#architecture--approach)
4. [Project Structure](#project-structure)
5. [Tech Stack](#tech-stack)
6. [State Management](#state-management)
7. [Performance Optimizations](#performance-optimizations)
8. [Routing & Auth Guards](#routing--auth-guards)
9. [Theme & Notifications](#theme--notifications)
10. [Environment Variables](#environment-variables)
11. [Local Setup](#local-setup)
12. [Deployment](#deployment)

---

## Features

| Feature | Details |
|---|---|
| Authentication | Firebase email/password sign-in and sign-up with protected routes |
| Dashboard | KPI stat cards, recent patients table, outcome pie chart, top conditions bar chart |
| Patient Management | List/grid view toggle, search, condition & outcome filters, infinite scroll, patient detail modal, add-patient side drawer |
| Analytics | 6 charts — patient distribution, outcome breakdown, avg cost by procedure, readmission by condition, satisfaction scores |
| Dark / Light Theme | Theme toggle persisted to `localStorage`, applied via Tailwind's dark-class strategy |
| Notifications | In-app notification bell with unread badge + optional browser/service-worker push when a patient is added |
| Micro-Frontend Split | Shell + 4 independently deployable remotes loaded at runtime |

---

## High-Level Design (HLD)

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Browser (Client)                            │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                     Shell (Port 3000)                        │   │
│  │  ┌─────────────┐  ┌──────────────┐  ┌────────────────────┐  │   │
│  │  │  AppRoutes  │  │    Layout    │  │  AuthProvider      │  │   │
│  │  │  (lazy MFE) │  │  (SideBar + │  │  (Firebase Auth +  │  │   │
│  │  │             │  │   Outlet)   │  │   Zustand sync)    │  │   │
│  │  └──────┬──────┘  └──────────────┘  └────────────────────┘  │   │
│  │         │                                                     │   │
│  │   Route │ Lazy Load                                          │   │
│  │  ┌──────▼──────────────────────────────────────────────┐    │   │
│  │  │            Remote Modules (Runtime)                  │    │   │
│  │  │  ┌───────────┐ ┌──────────┐ ┌──────────────────┐   │    │   │
│  │  │  │   Auth    │ │   Home   │ │    Patients      │   │    │   │
│  │  │  │ (Port 3001│ │(Port 3002│ │  (Port 3004)     │   │    │   │
│  │  │  └───────────┘ └──────────┘ └──────────────────┘   │    │   │
│  │  │                          ┌────────────────────────┐  │    │   │
│  │  │                          │  Analytics (Port 3003) │  │    │   │
│  │  │                          └────────────────────────┘  │    │   │
│  │  └──────────────────────────────────────────────────────┘    │   │
│  │                                                               │   │
│  │  ┌─────────────────────────────────────────────────────┐     │   │
│  │  │         Shared Singleton Layer (Shell Exposes)       │     │   │
│  │  │  Zustand Store | Firebase | ThemeToggle | Notify     │     │   │
│  │  └─────────────────────────────────────────────────────┘     │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────┬───────────────────────────┘
                                          │
                              ┌───────────▼───────────┐
                              │   Firebase (External)  │
                              │   Auth (email/pass)    │
                              └───────────────────────┘
```

### System Boundaries

| Layer | Technology | Responsibility |
|---|---|---|
| Shell (Host) | React + Vite + Federation | Routing, layout, auth state, global store, shared utilities |
| Auth Remote | React + Firebase SDK | Login / register forms |
| Home Remote | React + Zustand | Dashboard KPIs and charts |
| Patients Remote | React + Zustand | Patient CRUD UI, filters, infinite scroll |
| Analytics Remote | React + Zustand | Aggregated analytics and visualizations |
| External Auth | Firebase Auth | Session management, token issuance |
| Static Data | JSON (bundled) | ~1000 patient records (patients.json) |

---

## Architecture & Approach

### Micro-Frontend Pattern (Module Federation)

The project uses **Webpack/Vite Module Federation** via `@originjs/vite-plugin-federation`. Each app is:

- Built independently into its own `dist/` with a `remoteEntry.js` manifest
- Deployed to its own Netlify site
- Consumed by the shell at runtime — not compile time

The shell declares all remotes:

```typescript
// shell/vite.config.ts
federation({
  name: 'shell',
  remotes: {
    auth:      `${env.VITE_AUTH_URL}/assets/remoteEntry.js`,
    home:      `${env.VITE_HOME_URL}/assets/remoteEntry.js`,
    analytics: `${env.VITE_ANALYTICS_URL}/assets/remoteEntry.js`,
    patients:  `${env.VITE_PATIENTS_URL}/assets/remoteEntry.js`,
  },
  exposes: {
    './patientTypes':    './src/types/patient',
    './store':           './src/store/useStore',
    './firebase':        './src/service/firebase',
    './toggleTheme':     './src/components/ThemeToggle',
    './healthCareLogo':  './src/components/HealthcareLogo',
    './notifications':   './src/service/notifications',
  },
  shared: ['react', 'react-dom', 'zustand', 'firebase/app', 'firebase/auth'],
})
```

**Shared singletons** (`react`, `react-dom`, `zustand`, `firebase`) are declared so that every remote uses exactly one instance — preventing hook rule violations and duplicate state.

### Route-Level Code Splitting

Every remote is loaded lazily at the route boundary:

```typescript
// shell/src/components/AppRoutes.tsx
const Auth      = lazy(() => import('auth/App'))
const Home      = lazy(() => import('home/App'))
const Patients  = lazy(() => import('patients/App'))
const Analytics = lazy(() => import('analytics/App'))
```

The browser only fetches a remote's bundle the first time that route is visited, keeping the initial shell bundle small.

---

## Project Structure

```
healthcare/
├── shell/                   # Host application
│   ├── src/
│   │   ├── components/      # Layout, SideBar, AppRoutes, NotificationBell, ThemeToggle
│   │   ├── providers/       # AuthProvider, ThemeProvider
│   │   ├── store/           # useStore.ts — single Zustand store
│   │   ├── service/         # firebase.ts, notifications.ts, routeGuards
│   │   ├── types/           # patient.ts (shared domain type)
│   │   └── data/            # patients.json (~1000 records, 306KB)
│   └── vite.config.ts       # Module Federation host config
│
├── auth/                    # Remote — Login / Register
│   └── src/
│       ├── pages/           # AuthPage.tsx
│       └── services/        # AuthForm.tsx, validation
│
├── home/                    # Remote — Dashboard
│   └── src/
│       ├── pages/           # DashBoard.tsx
│       └── components/      # StatCard, RecentPatients, OutcomeBreakdown, TopConditions, Header
│
├── patients/                # Remote — Patient Management
│   └── src/
│       ├── pages/           # PatientPage.tsx
│       ├── components/      # PatientCard, PatientRow, PatientGrid, PatientList,
│       │                    # PatientDetail, PatientFilters, AddPatientPanel,
│       │                    # InfiniteScrollSentinel
│       └── hooks/           # useInfinitePatients.ts
│
├── analytics/               # Remote — Analytics
│   └── src/
│       ├── pages/           # AnalyticsPage.tsx
│       └── components/      # Bar, PatientsByCondition, OutcomeDistribution,
│                            # AvgCostByProcedure, ReadmissionByCondition,
│                            # PatientSatisfaction, StatCard
│
├── script/                  # Node utility — CSV → patients.json
│   └── convert-csv.js
│
└── dev-mf.mjs               # Dev orchestrator — builds all, starts all on correct ports
```

---

## Tech Stack

| Category | Library / Tool | Version |
|---|---|---|
| UI Framework | React | 19.2.4 |
| Language | TypeScript | 5.9.3 |
| Build Tool | Vite | 8.0.1 |
| Styling | Tailwind CSS v4 + `@tailwindcss/vite` | 4.2.2 |
| Routing | React Router | 7.13.2 |
| State Management | Zustand | 5.0.12 |
| Auth + Backend | Firebase (Auth) | 12.11.0 |
| Module Federation | `@originjs/vite-plugin-federation` | 1.4.1 |
| Dev Orchestration | `dev-mf.mjs` (custom Node script) | — |
| Linting | ESLint 9 + React + TS plugins | 9.39.4 |
| Concurrency | Concurrently | 9.2.1 |

---

## State Management

A **single Zustand store** lives in the shell and is consumed by all remotes via federation:

```typescript
// shell/src/store/useStore.ts
interface AppState {
  // Auth
  user: User | null
  loading: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void

  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void                // persisted to localStorage

  // Patient data
  allPatients: Patient[]
  addPatient: (patient: Patient) => void

  // Notifications
  notifications: NotificationItem[]
  addNotification: (n: NotificationItem) => void
  markAllRead: () => void
  hydrateNotifications: () => void       // load from localStorage on init

  // UI — Patient filters
  viewMode: 'grid' | 'list'
  searchQuery: string
  filterCondition: string
  filterOutcome: string
  currentPage: number
  // ...setters for all above
}
```

**Persistence strategy:**

| State Slice | Storage |
|---|---|
| `user` | Firebase Auth (token persisted by Firebase SDK) |
| `theme` | `localStorage['theme']` |
| `notifications` | `localStorage['app_notifications']` with 24h TTL |
| `allPatients` | In-memory only (loaded from `patients.json` at startup) |
| UI filters | In-memory only (reset on page reload) |

---

## Performance Optimizations

| Optimization | Where | Details |
|---|---|---|
| **Route-level code splitting** | Shell | Each remote is `React.lazy()` — only loaded on first route visit |
| **Shared singleton dependencies** | All | `react`, `react-dom`, `zustand` declared shared — no duplicate bundles |
| **Memoized aggregations** | Dashboard, Analytics | All KPI calculations wrapped in `useMemo` — only recompute when `allPatients` changes |
| **Zustand selectors** | All remotes | `useStore((s) => s.slice)` — components only re-render when their slice changes |
| **Infinite scroll** | Patients | `IntersectionObserver` sentinel renders records in pages — avoids mounting all ~1000 rows |
| **CSS not code-split** | All Vite configs | `cssCodeSplit: false` — prevents CORS errors with cross-origin federated CSS |
| **Debounced rebuilds** | `dev-mf.mjs` | File watcher debounces rebuilds on src changes, respects dependency order (auth → shell → remotes) |
| **Build target: esnext** | All Vite configs | Modern output — no transpilation overhead, smaller bundles |
| **Lazy-loaded Suspense fallback** | Shell | `PageLoader` spinner shown while remote chunk fetches — non-blocking |

---

## Routing & Auth Guards

Routing lives entirely in the shell. Remotes render only their page content.

| Route | Component | Guard |
|---|---|---|
| `/login` | `Auth` remote | `PublicRoute` — redirects to `/dashboard` if logged in |
| `/dashboard` | `Home` remote | `ProtectedRoute` — redirects to `/login` if no user |
| `/patients` | `Patients` remote | `ProtectedRoute` |
| `/analytics` | `Analytics` remote | `ProtectedRoute` |
| `/` | — | Redirect to `/dashboard` |
| `*` | — | Redirect to `/dashboard` |

**`ProtectedRoute`** renders a spinner while `loading: true` (Firebase session resolving), then redirects to `/login` if `user` is null. **`PublicRoute`** mirrors the logic for the login page.

---

## Theme & Notifications

### Theme

- `ThemeProvider` reads `localStorage['theme']` on mount and applies/removes the `dark` class on `<html>`
- `ThemeToggle` component is exported from the shell and reused across remotes
- Tailwind's dark-class strategy handles all dark/light styling

### Notifications

- `notifyPatientAdded(patient)` in `shell/src/service/notifications.ts` is the single notification entry point
- Requests `Notification` permission if not already granted
- Sends a browser notification via the Service Worker if registered, with fallback to `new Notification()`
- Also writes to Zustand `notifications` array and `localStorage['app_notifications']` (24h TTL)
- Shell's `NotificationBell` subscribes to the notifications slice — shows unread count badge and dropdown list

---

## Environment Variables

### Shell (`shell/.env`)

```env
# Firebase
VITE_APP_FIREBASE_API_KEY=
VITE_APP_FIREBASE_AUTH_DOMAIN=
VITE_APP_FIREBASE_PROJECT_ID=
VITE_APP_FIREBASE_STORAGE_BUCKET=
VITE_APP_FIREBASE_MESSAGING_SENDER_ID=
VITE_APP_FIREBASE_APP_ID=
VITE_APP_FIREBASE_MEASUREMENT_ID=

# Ports & remote origins
VITE_SHELL_PORT=3000
VITE_AUTH_URL=http://localhost:3001
VITE_HOME_URL=http://localhost:3002
VITE_ANALYTICS_URL=http://localhost:3003
VITE_PATIENTS_URL=http://localhost:3004
```

### Auth Remote (`auth/.env`)

```env
VITE_PORT=3001
VITE_SHELL_REMOTE=http://localhost:3000
```

### Home Remote (`home/.env`)

```env
VITE_PORT=3002
VITE_SHELL_REMOTE=http://localhost:3000
```

### Analytics Remote (`analytics/.env`)

```env
VITE_PORT=3003
VITE_SHELL_REMOTE=http://localhost:3000
VITE_HOME_REMOTE=http://localhost:3002
```

### Patients Remote (`patients/.env`)

```env
VITE_PORT=3004
VITE_SHELL_REMOTE=http://localhost:3000
VITE_HOME_REMOTE=http://localhost:3002
VITE_APP_PAGE_NUMBER=20
```

> Never commit `.env` files. All `.env` and `.env.local` files are gitignored.

---

## Local Setup

### Prerequisites

- **Node.js** LTS (v18+ recommended)
- **npm** v9+
- A **Firebase project** with **Email/Password auth enabled** (free Spark plan is sufficient)

### Step 1 — Clone the repository

```bash
git clone https://github.com/17prateek12/healthcare-mf
cd healthcare-mf
```

### Step 2 — Install dependencies

Install in each module:

```bash
cd shell && npm install && cd ..
cd auth && npm install && cd ..
cd home && npm install && cd ..
cd analytics && npm install && cd ..
cd patients && npm install && cd ..
```

### Step 3 — Create Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project
2. Enable **Authentication → Sign-in method → Email/Password**
3. Register a Web App and copy the config object

### Step 4 — Create environment files

**`shell/.env`** — paste your Firebase config values:

```env
VITE_APP_FIREBASE_API_KEY=your_api_key
VITE_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_APP_FIREBASE_PROJECT_ID=your_project_id
VITE_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_APP_FIREBASE_APP_ID=your_app_id
VITE_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id

VITE_SHELL_PORT=3000
VITE_AUTH_URL=http://localhost:3001
VITE_HOME_URL=http://localhost:3002
VITE_ANALYTICS_URL=http://localhost:3003
VITE_PATIENTS_URL=http://localhost:3004
```

Create `.env` files for each remote using the values in the [Environment Variables](#environment-variables) section above.

### Step 5 — Start the development server

**Option A: Orchestrated (recommended) — starts all 5 modules**

```bash
# From the repo root
node dev-mf.mjs
```

This script:
1. Builds all modules in dependency order: `auth` → `shell` → `home` → `analytics` → `patients`
2. Starts `vite preview` for each on its configured port
3. Watches `src/` directories and rebuilds on change (debounced, dependency-aware)

Open **[http://localhost:3000](http://localhost:3000)**

**Option B: Individual modules**

```bash
# In separate terminals
cd shell     && npm run dev   # http://localhost:3000
cd auth      && npm run dev   # http://localhost:3001
cd home      && npm run dev   # http://localhost:3002
cd analytics && npm run dev   # http://localhost:3003
cd patients  && npm run dev   # http://localhost:3004
```

### Step 6 — Register a test account

Visit **[http://localhost:3000/login](http://localhost:3000/login)**, switch to **Sign Up**, create an account, then log in.

### Regenerating patient data (optional)

If you want to regenerate `shell/src/data/patients.json` from a CSV:

```bash
cd script && npm install
# Place hospitaldataanalysis.csv in script/
node convert-csv.js
# Copy output patients.json to shell/src/data/
```

---

## Deployment

Each module is deployed as a **static site** on Netlify. The shell's remote URLs point to the live Netlify sites via environment variables set in the Netlify dashboard.

### Deploy a single module

```bash
cd shell   # or auth, home, analytics, patients
npm run build
# dist/ is the folder to deploy
```

### Netlify configuration

For each Netlify site, set the environment variables in **Site Settings → Environment Variables** (same keys as the `.env` files). For the shell, set `VITE_AUTH_URL`, `VITE_HOME_URL`, etc. to the live Netlify URLs of each remote.

Add a `_redirects` file (or `netlify.toml`) for SPA routing in the shell:

```
/* /index.html 200
```

### Live deployment

| Module | Live URL |
|---|---|
| Shell (full app) | [https://b2bhealthcare.netlify.app](https://b2bhealthcare.netlify.app) |

---

---

## License

MIT
