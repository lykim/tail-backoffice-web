# Code Standards

## Hard Limits

| Metric | Limit | Action if Exceeded |
|--------|-------|--------------------|
| Function parameters | **≤ 3** | Use an options object for 4+ params |
| Function body | **≤ 20 lines** | Extract helper functions |
| Component body (return excluded) | **≤ 30 lines** | Extract hooks or helpers |
| JSX return depth | **≤ 4 levels** of nesting | Extract sub-components |
| File length | **≤ 250 lines** | Split into modules |
| Nesting depth (if/for/callback) | **≤ 3 levels** | Use early returns or extract |
| Props count per component | **≤ 7** | Use composition or context |
| Inline callback in JSX | **0** | Extract to named handler |

```typescript
// BAD — 5 params
function createPlayer(name: string, code: string, orgId: string, parentId: string, status: string) {}

// GOOD — options object
interface CreatePlayerParams {
  name: string;
  code: string;
  orgId: string;
  parentId?: string;
  status: string;
}
function createPlayer(params: CreatePlayerParams) {}
```

## TypeScript Strictness

- **Never use `any`** — use `unknown` if type is truly unknown
- **Always type function return values** for exported/public functions
- **Prefer `interface`** for object shapes, **`type`** for unions/intersections
- **Use `as const`** for literal constants
- **Use `type` keyword** in import when importing types only

```typescript
import type { Organization } from '@/types/organization.types';
```

## Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Boolean variable | `is`, `has`, `can`, `should` prefix | `isLoading`, `hasPermission` |
| Event handler (internal) | `handle` prefix | `handleSubmit`, `handleClick` |
| Event handler (prop) | `on` prefix | `onSubmit`, `onClick` |
| Constant | UPPER_SNAKE_CASE | `MAX_PAGE_SIZE`, `API_BASE_URL` |
| Type/Interface | PascalCase | `Organization`, `CreatePlayerRequest` |
| Enum-like values | PascalCase or UPPER_SNAKE_CASE | `'ACTIVE'`, `'INACTIVE'` |

## Functions

- **Single responsibility** — if the name contains "and", split it
- **Early returns** — handle edge cases first, reduce nesting
- **Pure when possible** — same input → same output, no side effects
- **Verb-first names** — `fetchUser`, `validateForm`, `formatDate`

```typescript
// GOOD — early returns
function getStatusLabel(status: string): string {
  if (!status) return 'Unknown';
  if (status === 'ACTIVE') return 'Active';
  if (status === 'INACTIVE') return 'Inactive';
  return status;
}
```

## No Magic Values

- Extract magic numbers and strings into named constants
- Place shared constants in `src/lib/constants.ts`
- Place feature constants near their usage

```typescript
// BAD
if (items.length > 10) { }
if (role === 'ADMIN') { }

// GOOD
const MAX_VISIBLE_ITEMS = 10;
if (items.length > MAX_VISIBLE_ITEMS) { }

const ROLES = { ADMIN: 'ADMIN', OPERATOR: 'OPERATOR' } as const;
if (role === ROLES.ADMIN) { }
```

## DRY — Don't Repeat Yourself

- **Rule of Three** — tolerate 2 occurrences, extract at the 3rd
- **Extract functions** for repeated logic
- **Extract hooks** for repeated data-fetching or state patterns
- **Extract components** for repeated UI structures
- **Centralize types** in `src/types/`, constants in `src/lib/constants.ts`
- **Beware accidental duplication** — code that looks similar but serves different business purposes should NOT be merged

## Comments

- **Explain WHY, never WHAT** — code should be self-documenting
- **No commented-out code** — delete it, version control has history
- **TODO format** — `// TODO(TICKET-ID): description`

## Error Handling

- Never swallow errors silently (`catch (e) {}`)
- Provide user-friendly messages for expected errors
- Log unexpected errors with `console.error` and context
- Use typed error handling where possible

## Immutability

- Prefer `const` over `let`; never use `var`
- Never mutate props, state, or function arguments
- Use spread/destructuring for creating modified copies

```typescript
// BAD
user.name = 'New Name';

// GOOD
const updatedUser = { ...user, name: 'New Name' };
```

## Import Order

Maintain consistent ordering (separated by blank lines):
1. React / external libraries
2. Absolute internal (`@/`)
3. Relative (`./`, `../`)
4. Type imports (with `type` keyword)

## Exports

- **Named exports only** — never use `export default`
- One primary export per file, additional helpers allowed if tightly coupled
