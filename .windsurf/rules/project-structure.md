# Project Structure

## Tech Stack
- React 19, TypeScript, Vite 5
- TanStack Query (server state), TanStack Router (routing)
- Tailwind CSS v4, Lucide React (icons)
- React Hook Form + Zod (forms)
- Axios (HTTP)

## Directory Layout

```
src/
├── api/                      # API layer — one file per aggregate
│   ├── client.ts             # Axios instance + interceptors
│   ├── auth.api.ts
│   ├── organizations.api.ts
│   ├── memberships.api.ts
│   ├── players.api.ts
│   └── users.api.ts
│
├── features/                 # Feature modules
│   ├── auth/
│   │   ├── context/          # AuthContext (global auth state)
│   │   ├── hooks/            # useLogin
│   │   └── pages/            # LoginPage
│   ├── organizations/
│   │   ├── components/       # OrganizationTable, CreateForm, StatusBadge
│   │   ├── hooks/            # useOrganizations, useCreateMerchant
│   │   └── pages/            # OrganizationListPage, OrganizationDetailPage
│   ├── memberships/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── pages/
│   ├── players/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── pages/
│   ├── users/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── pages/
│   └── shared/
│       ├── layout/           # DashboardLayout, Sidebar, Header
│       ├── components/       # Shared feature components (StatusBadge, etc.)
│       └── pages/            # DashboardPage, NotFoundPage
│
├── components/
│   ├── ui/                   # UI primitives (Button, Input, Card, Label, DataTable)
│   └── guards/               # RequireAuth, PermissionGate
│
├── hooks/                    # Shared hooks (useDebounce, useLocalStorage)
│
├── types/                    # TypeScript types — one file per aggregate
│   ├── common.types.ts
│   ├── auth.types.ts
│   ├── organization.types.ts
│   ├── membership.types.ts
│   └── player.types.ts
│
├── lib/                      # Utilities
│   ├── utils.ts              # cn(), formatDate(), formatStatus()
│   └── constants.ts          # App-wide constants
│
├── routes/
│   └── index.tsx             # All route definitions
│
└── main.tsx                  # Entry point
```

## Feature Module Convention

Each feature follows the same internal structure:

```
features/{feature}/
├── components/     # Feature-specific presentational components
├── hooks/          # Custom hooks (query + mutation wrappers)
└── pages/          # Page components (route targets)
```

## File Naming

| Type | Convention | Example |
|------|-----------|---------|
| Component | PascalCase `.tsx` | `PlayerTable.tsx` |
| Page | PascalCase + `Page` suffix | `PlayerListPage.tsx` |
| Hook | camelCase + `use` prefix `.ts` | `usePlayers.ts` |
| API | camelCase + `.api.ts` | `players.api.ts` |
| Types | camelCase + `.types.ts` | `player.types.ts` |
| Utility | camelCase `.ts` | `formatters.ts` |

## Import Rules

- **Absolute `@/`** for cross-feature and shared imports
- **Relative `./` `../`** only within the same feature module
- **Never import across features directly** — go through `@/` shared locations

```typescript
// GOOD — cross-feature via absolute
import { useAuth } from '@/features/auth/context/AuthContext';
import { Button } from '@/components/ui/button';

// GOOD — same feature via relative
import { PlayerTable } from '../components/PlayerTable';

// BAD — cross-feature via relative
import { useLogin } from '../../auth/hooks/useLogin';
```

## Adding a New Feature (Checklist)

1. `src/types/{feature}.types.ts` — request/response types
2. `src/api/{feature}.api.ts` — API functions + query key factory
3. `src/features/{feature}/hooks/` — query and mutation hooks
4. `src/features/{feature}/components/` — UI components
5. `src/features/{feature}/pages/` — page components
6. `src/routes/index.tsx` — add routes
7. `Sidebar.tsx` — add navigation item with `PermissionGate`
