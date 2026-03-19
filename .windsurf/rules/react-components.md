# React Components & Patterns

## Component Architecture

### Page → Section → Primitive

```
Page (route target, composes sections, handles data)
  └─ Section (feature-specific, composes primitives)
       └─ UI Primitive (generic, no business logic)
```

- **Pages** (`features/{feature}/pages/`) — route targets, fetch data via hooks, pass to sections
- **Section components** (`features/{feature}/components/`) — feature-specific UI blocks, receive data via props
- **UI primitives** (`components/ui/`) — generic, stateless, zero business logic

### Separation of Concerns

```typescript
// Page: data + orchestration
export function OrganizationListPage() {
  const { data, isLoading, isError } = useOrganizations();
  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState />;
  return <OrganizationTable organizations={data} />;
}

// Section component: presentation + feature logic
export function OrganizationTable({ organizations }: Props) {
  return (
    <DataTable
      columns={columns}
      data={organizations}
      onRowClick={(org) => navigate({ to: '/organizations/$id', params: { id: org.id } })}
    />
  );
}
```

## Component Rules

### Functional Only
- Never use class components
- Use named function declarations, not arrow functions for components

```typescript
// GOOD
export function UserCard({ user }: UserCardProps) { }

// BAD
export const UserCard = ({ user }: UserCardProps) => { };
// BAD
export default function UserCard() { }
```

### Internal Structure Order
1. Hooks (useState, useQuery, custom hooks)
2. Derived/computed values
3. Event handlers
4. Early returns (loading, error, empty)
5. Main JSX return

### No Inline Callbacks or Objects in JSX
Prevents unnecessary re-renders.

```typescript
// BAD — creates new function/object every render
<Button onClick={() => handleDelete(id)} />
<Card style={{ padding: 16 }} />

// GOOD — stable reference
const handleDeleteClick = () => handleDelete(id);
<Button onClick={handleDeleteClick} />
```

Exception: simple one-liner callbacks in non-performance-critical areas are acceptable.

## Composition Patterns

### Prefer Children Over Config Props
```typescript
// BAD — rigid, hard to extend
<Card title="User" subtitle="Admin" footer={<Button>Edit</Button>} />

// GOOD — flexible composition
<Card>
  <CardHeader>
    <CardTitle>User</CardTitle>
    <CardDescription>Admin</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button>Edit</Button>
  </CardFooter>
</Card>
```

### Render Props / Slots for Flexibility
```typescript
interface DataTableProps<T> {
  data: T[];
  renderRow: (item: T) => React.ReactNode;
  emptyState?: React.ReactNode;
}
```

## Performance

### Memoization Rules
- **`useMemo`** — for expensive computations (filtering large lists, complex transformations)
- **`useCallback`** — for callbacks passed to memoized children
- **`React.memo`** — for components that re-render often with same props (lists, tables)
- **Do NOT memoize everything** — only when profiling shows a need

```typescript
// Memoize when: large list + expensive filter
const filteredPlayers = useMemo(
  () => players.filter(p => p.status === statusFilter),
  [players, statusFilter]
);

// Memoize when: callback passed to memo'd child
const handleSelect = useCallback((id: string) => {
  setSelectedId(id);
}, []);
```

### Key Prop
- Always use stable, unique keys (prefer `id` from data)
- **Never use array index as key** when list can reorder, insert, or delete

### Code Splitting
- Use `React.lazy` for route-level components when app grows
- Keep initial bundle lean

## Props Design

### Required vs Optional
- Props essential for the component to function → **required**
- Visual variants, overrides, callbacks for optional behavior → **optional with defaults**

### Extend Native HTML Attributes
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}
```

### Use Discriminated Unions for Variant Props
```typescript
type AlertProps =
  | { variant: 'success'; onDismiss: () => void }
  | { variant: 'error'; onRetry: () => void };
```

## Reusability Checklist

Before creating a new component:
1. Does a similar component already exist in `components/ui/` or the feature?
2. Can an existing component be extended via props or composition?
3. Is this used in 2+ places (or will it be)?
4. Is it generic enough for `components/ui/` or feature-specific?

### Placement Rules
| Scope | Location |
|-------|----------|
| App-wide generic | `src/components/ui/` |
| App-wide composite | `src/components/` |
| Auth/permission guards | `src/components/guards/` |
| Feature-specific | `src/features/{feature}/components/` |

## Accessibility Basics

- All interactive elements must be keyboard accessible
- Images need `alt` text
- Form inputs need associated labels
- Use semantic HTML (`<button>` not `<div onClick>`)
- Use `aria-label` when visible text is insufficient
