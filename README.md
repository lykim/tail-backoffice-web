# Backoffice Web UI

React-based frontend for the Backoffice system with RBAC (Role-Based Access Control) support.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 5** — Fast build tool
- **TanStack Query** — Server state management
- **TanStack Router** — Type-safe routing
- **Tailwind CSS v4** — Utility-first styling
- **React Hook Form** + **Zod** — Form handling and validation
- **Axios** — HTTP client
- **Lucide React** — Icons

## Project Structure

```
src/
├── api/                    # API layer
│   ├── client.ts           # Axios instance with interceptors
│   ├── auth.api.ts         # Login endpoint
│   └── organizations.api.ts
│
├── features/               # Feature-based modules
│   ├── auth/
│   │   ├── context/        # AuthContext with RBAC
│   │   ├── hooks/          # useLogin
│   │   └── pages/          # LoginPage
│   │
│   ├── organizations/
│   │   ├── components/     # CreateMerchantForm
│   │   ├── hooks/          # useOrganization, useCreateMerchant
│   │   └── pages/          # OrganizationDetailPage, CreateMerchantPage
│   │
│   └── shared/
│       ├── layout/         # DashboardLayout, Sidebar
│       └── pages/          # DashboardPage
│
├── components/
│   ├── ui/                 # Button, Input, Card, Label
│   └── guards/             # RequireAuth, PermissionGate
│
├── types/                  # TypeScript types
├── lib/                    # Utilities
└── routes/                 # Route definitions
```

## RBAC Features

### Permission-based UI Rendering

```tsx
// Hide element if user lacks permission
<PermissionGate permission="organization.create">
  <Button>Create Merchant</Button>
</PermissionGate>

// Check multiple permissions
<PermissionGate permissions={['user.view', 'user.create']} requireAll={false}>
  <UserManagement />
</PermissionGate>
```

### Auth Context

```tsx
const { isAuthenticated, hasPermission, memberships } = useAuth();

if (hasPermission('organization.view')) {
  // show organization data
}
```

### Sidebar Navigation Filtering

Navigation items are automatically filtered based on user permissions.

## Development

### Prerequisites

- Node.js 20+
- Backend running on `http://localhost:8080`

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Frontend runs on `http://localhost:3000` with API proxy to backend.

### Build for Production

```bash
npm run build
```

Output in `dist/` folder.

## Test Users

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| `admin` | `admin123` | PLATFORM ADMIN | All permissions |
| `alpha.operator` | `operator123` | MERCHANT OPERATOR | View organization |
| `beta.operator` | `operator123` | MERCHANT OPERATOR | View organization |

## Implemented Use Cases

1. **Login** — `/login`
2. **View Organization Detail** — `/organizations/:id`
3. **Create Merchant Organization** — `/organizations/create-merchant` (requires `organization.create` permission)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/organizations/:id` | Get organization by ID |
| POST | `/api/v1/organizations/merchants` | Create merchant |
