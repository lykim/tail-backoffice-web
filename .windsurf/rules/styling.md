# Styling & Responsive Design (Tailwind CSS v4)

## Utility-First
- Use Tailwind utilities directly in JSX — avoid custom CSS
- Use `@apply` only inside `components/ui/` if a utility combination is repeated 5+ times

## Conditional Classes
Always use the `cn()` helper from `@/lib/utils`:

```typescript
import { cn } from '@/lib/utils';

<div className={cn(
  'rounded-lg border p-4',
  isActive && 'border-blue-500 bg-blue-50',
  isDisabled && 'opacity-50 cursor-not-allowed',
  className // always spread external className last
)} />
```

---

## Responsive Web Design

### Context: Backoffice Application
This is a **desktop-first backoffice** application. Primary users work on laptop/desktop screens (≥1024px). Tablet support is secondary. Mobile is minimal (view-only for critical data, no complex forms).

### Breakpoint Strategy

| Breakpoint | Width | Target | Backoffice Usage |
|------------|-------|--------|------------------|
| *(base)* | < 640px | Mobile | Sidebar hidden, single column, simplified views |
| `sm:` | ≥ 640px | Large phone | Stacked layout, collapsible sidebar |
| `md:` | ≥ 768px | Tablet | Two-column where appropriate, sidebar overlay |
| `lg:` | ≥ 1024px | Laptop | **Primary target** — full sidebar + content |
| `xl:` | ≥ 1280px | Desktop | Wider content area, more columns in grids |
| `2xl:` | ≥ 1536px | Large monitor | Max content width with centered layout |

### Mobile-First CSS, Desktop-First Design
Write base styles for mobile, then progressively add complexity:

```tsx
// Grid: 1 col mobile → 2 col tablet → 3 col desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// Sidebar: hidden on mobile, fixed on desktop
<aside className="hidden lg:block lg:w-64 lg:fixed lg:inset-y-0">

// Content: full width on mobile, offset on desktop
<main className="lg:pl-64">
```

### Sidebar Responsive Behavior

| Screen | Sidebar | Trigger |
|--------|---------|---------|
| < `lg` (1024px) | Hidden (overlay on toggle) | Hamburger menu button |
| ≥ `lg` | Fixed, always visible | Always shown |

### Data Tables

Tables are the hardest to make responsive. Apply this strategy:

| Screen | Approach |
|--------|----------|
| ≥ `lg` | Full table with all columns |
| `md` – `lg` | Hide low-priority columns with `hidden md:table-cell` |
| < `md` | Switch to card/list layout or horizontal scroll |

```tsx
// Column visibility by priority
<th className="hidden xl:table-cell">Created At</th>    {/* low priority */}
<th className="hidden lg:table-cell">Status</th>        {/* medium priority */}
<th>Name</th>                                            {/* always visible */}

// Or horizontal scroll wrapper for complex tables
<div className="overflow-x-auto">
  <table className="min-w-[800px] w-full">...</table>
</div>
```

### Forms

| Screen | Layout |
|--------|--------|
| < `md` | Single column, full-width inputs |
| ≥ `md` | Two-column grid for related fields |
| ≥ `lg` | Form max-width `max-w-2xl` to prevent overly wide inputs |

```tsx
<form className="mx-auto max-w-2xl space-y-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <FormField label="First Name">...</FormField>
    <FormField label="Last Name">...</FormField>
  </div>
  <FormField label="Email">...</FormField> {/* full width */}
</form>
```

### Modals/Dialogs

| Screen | Behavior |
|--------|----------|
| < `md` | Full-screen (or near full-screen) sheet |
| ≥ `md` | Centered modal with max-width |

```tsx
<div className={cn(
  'fixed inset-0 z-50 flex items-end md:items-center justify-center',
)}>
  <div className="w-full md:max-w-lg md:rounded-lg bg-white p-6">
    ...
  </div>
</div>
```

### Touch & Interaction Targets
- Minimum tap target: `min-h-[44px] min-w-[44px]` on mobile (Apple HIG guideline)
- Increase padding on interactive elements for touch: `p-3` minimum on < `md`
- Hover states only activate on devices with hover capability: `@media (hover: hover)`

### Content Width
- Max content width on large screens: `max-w-7xl mx-auto`
- Prevent content from stretching to full width on ultra-wide monitors
- Card grids use `max-w-screen-2xl` as outer boundary

---

## Spacing Consistency

| Context | Pattern |
|---------|---------|
| Card padding | `p-4` or `p-6` |
| Section gap | `space-y-6` |
| Form field gap | `space-y-4` |
| Grid gap | `gap-4` or `gap-6` |
| Page padding | `p-4 md:p-6 lg:px-8 lg:py-6` |
| Between page sections | `space-y-8` |

## Color Semantics
- Use semantic names from theme, not raw colors
- Status colors: `text-green-600` (active/success), `text-red-600` (inactive/error/danger), `text-yellow-600` (pending/warning), `text-blue-600` (info)
- Interactive: `hover:`, `focus-visible:`, `active:` states on **all** clickable elements
- Focus ring: `focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`

## Class Name Order
Follow this grouping order (separated by spaces, not newlines):
1. Layout (`flex`, `grid`, `block`, `relative`)
2. Sizing (`w-`, `h-`, `min-`, `max-`)
3. Spacing (`p-`, `m-`, `gap-`, `space-`)
4. Typography (`text-`, `font-`, `leading-`)
5. Visual (`bg-`, `border-`, `rounded-`, `shadow-`)
6. State (`hover:`, `focus:`, `disabled:`)
7. Responsive (`sm:`, `md:`, `lg:`, `xl:`)

## Do NOT
- Inline `style={{}}` — use Tailwind classes
- Create `.css` / `.module.css` files — everything in Tailwind
- Use arbitrary values (`w-[137px]`) unless truly necessary
- Nest ternaries for class names — use `cn()` with boolean conditions
- Use `px` for font sizes — use Tailwind's `text-` scale
- Hardcode colors — use semantic theme tokens
- Ignore focus states — every interactive element needs visible focus indicator
