# State Management & Data Fetching

## State Decision Tree

| Type of State | Solution | Example |
|---------------|----------|---------|
| Server data (API) | TanStack Query | Organizations list, player detail |
| Global UI state | React Context | Auth, theme, sidebar collapse |
| Local UI state | `useState` | Modal open, form input, toggle |
| URL-derived state | TanStack Router search params | Filters, pagination, active tab |
| Derived/computed | Plain variable or `useMemo` | Filtered list, formatted date |

**Never duplicate server state into local state.** Let TanStack Query be the single source of truth.

## API Layer

### File Structure
One file per aggregate in `src/api/`:

```typescript
// src/api/organizations.api.ts
export const organizationsApi = {
  getAll: async (): Promise<Organization[]> => {
    const { data } = await apiClient.get<Organization[]>('/organizations');
    return data;
  },
  getById: async (id: string): Promise<Organization> => {
    const { data } = await apiClient.get<Organization>(`/organizations/${id}`);
    return data;
  },
  create: async (req: CreateOrgRequest): Promise<Organization> => {
    const { data } = await apiClient.post<Organization>('/organizations/merchants', req);
    return data;
  },
};
```

### Rules
- Return `response.data`, not the full Axios response
- Always type request and response
- API functions are pure data-fetching — no UI side effects (no toast, no redirect)
- Side effects belong in hooks (`onSuccess`, `onError`)

## TanStack Query

### Query Key Factory
Define one per aggregate in the API file or a dedicated keys file:

```typescript
export const organizationKeys = {
  all: ['organizations'] as const,
  list: (filters?: OrgFilters) => [...organizationKeys.all, 'list', filters] as const,
  detail: (id: string) => [...organizationKeys.all, 'detail', id] as const,
};
```

### Custom Query Hooks
Wrap every query in a custom hook inside `features/{feature}/hooks/`:

```typescript
export function useOrganizations(filters?: OrgFilters) {
  return useQuery({
    queryKey: organizationKeys.list(filters),
    queryFn: () => organizationsApi.getAll(),
  });
}

export function useOrganization(id: string) {
  return useQuery({
    queryKey: organizationKeys.detail(id),
    queryFn: () => organizationsApi.getById(id),
    enabled: !!id,
  });
}
```

### Custom Mutation Hooks
- Invalidate related queries on success
- Show toast/feedback in `onSuccess` / `onError`
- Navigate after mutation if needed

```typescript
export function useCreateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: organizationsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
}
```

### Loading / Error / Empty States
Every query consumer must handle all three states:

```typescript
const { data, isLoading, isError } = useOrganizations();

if (isLoading) return <TableSkeleton />;
if (isError) return <ErrorState message="Failed to load organizations" />;
if (!data?.length) return <EmptyState message="No organizations found" />;
return <OrganizationTable data={data} />;
```

### Cache Defaults
- `staleTime`: 30s for lists, 60s for detail views (adjust per feature)
- `refetchOnWindowFocus`: true for lists, false for forms
- Let garbage collection use defaults unless there's a specific reason

## Type Definitions

### Location
- `src/types/{aggregate}.types.ts` — one file per aggregate
- `src/types/common.types.ts` — shared types

### Patterns
```typescript
// Response types match backend contract
export interface Organization {
  id: string;
  name: string;
  code: string;
  type: 'PLATFORM' | 'MERCHANT' | 'AGENT';
  status: 'ACTIVE' | 'INACTIVE';
  parentId: string | null;
}

// Request types are separate (subset of entity, no id)
export interface CreateMerchantRequest {
  name: string;
  code: string;
}

// Shared patterns
export interface ApiError {
  message: string;
  code?: string;
}
```

## Axios Client

### Single Instance
Use one Axios instance (`src/api/client.ts`) with:
- Base URL from env/proxy config
- Request interceptor: attach Bearer token
- Response interceptor: handle 401 → redirect to login

### Error Handling Chain
```
API function → TanStack mutation onError → toast / error state
```
Never handle errors inside API functions. Let them propagate.
