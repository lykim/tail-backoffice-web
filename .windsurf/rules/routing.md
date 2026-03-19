# Routing (TanStack Router)

## Route Definitions
- All routes defined in `src/routes/index.tsx`
- Group under `authenticatedRoute` for protected pages
- Use `$param` syntax for dynamic segments

```typescript
const playerDetailRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/players/$playerId',
  component: PlayerDetailPage,
});
```

## Navigation

- **Declarative** — use `<Link>` component with type-safe params
- **Programmatic** — use `useNavigate()` hook in event handlers

```typescript
// Declarative
<Link to="/organizations/$organizationId" params={{ organizationId: org.id }}>
  {org.name}
</Link>

// Programmatic (after mutation success, etc.)
const navigate = useNavigate();
navigate({ to: '/organizations' });
```

## Search Params for Filters & Pagination

Use Zod to validate search params. URL is the single source of truth for list filters.

```typescript
const organizationsRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations',
  validateSearch: z.object({
    page: z.number().optional().default(1),
    status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
  }),
});

// In component
const { page, status } = Route.useSearch();
```

## Protected Routes

- `authenticatedRoute` wraps `DashboardLayout` with auth check
- Unauthenticated users redirect to `/login`
- Permission-based visibility uses `<PermissionGate>` inside pages, NOT at route level

## Adding a New Route

1. Create page component in `features/{feature}/pages/`
2. Define route in `src/routes/index.tsx`
3. Add to `routeTree` under `authenticatedRoute.addChildren([...])`
4. Add sidebar link in `Sidebar.tsx` with appropriate permission guard
