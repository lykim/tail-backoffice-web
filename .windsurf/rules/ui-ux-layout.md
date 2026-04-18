# UI/UX & Layout Patterns

## Design Philosophy

This is a **data-heavy backoffice** application. Prioritize:
1. **Clarity** — users must find information fast, no guesswork
2. **Density** — show relevant data without overwhelming; whitespace is intentional, not decorative
3. **Consistency** — every page follows the same patterns, reducing cognitive load
4. **Efficiency** — minimize clicks to complete a task; common actions are always visible

---

## Page Layout System

### Shell: Sidebar + Content

```
┌──────────────────────────────────────────────┐
│ Sidebar (fixed, 256px)  │  Content Area      │
│                         │                    │
│  Logo / Brand           │  Page Header       │
│  ─────────────          │  ──────────────    │
│  Nav Group 1            │  Toolbar / Actions │
│    • Item               │  ──────────────    │
│    • Item               │                    │
│  Nav Group 2            │  Main Content      │
│    • Item               │  (table, form,     │
│    • Item               │   cards, detail)   │
│                         │                    │
│  ─────────────          │                    │
│  User / Logout          │  Pagination        │
└──────────────────────────────────────────────┘
```

### Content Area Anatomy

Every page inside the content area follows this vertical structure:

```
┌─────────────────────────────────────┐
│ Page Header                         │  ← Title + Breadcrumb
│   h1 title + optional description   │
├─────────────────────────────────────┤
│ Toolbar                             │  ← Filters + Primary Action
│   [Search] [Filter] [Filter]  [+]  │
├─────────────────────────────────────┤
│ Main Content                        │  ← Table, Cards, Form, Detail
│                                     │
│                                     │
├─────────────────────────────────────┤
│ Footer / Pagination                 │  ← Page controls
└─────────────────────────────────────┘
```

---

## Page Type Templates

### 1. List Page (CRUD index)

Used for: Organizations, Players, Memberships, Users

```tsx
export function OrganizationListPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Organizations"
        description="Manage all organizations in the system"
        action={
          <PermissionGate permission="organization.create">
            <Button onClick={handleCreate}>
              <Plus className="mr-2 h-4 w-4" />
              Create Organization
            </Button>
          </PermissionGate>
        }
      />

      {/* Toolbar: filters + search */}
      <Toolbar>
        <SearchInput placeholder="Search organizations..." />
        <StatusFilter />
        <TypeFilter />
      </Toolbar>

      {/* Data Table */}
      <DataTable columns={columns} data={data} />

      {/* Pagination */}
      <Pagination currentPage={page} totalPages={totalPages} />
    </div>
  );
}
```

### 2. Detail Page

Used for: Organization Detail, Player Detail

```
┌─────────────────────────────────────┐
│ ← Back link       Title    [Actions]│
├──────────┬──────────────────────────┤
│ Info     │  Detail section          │
│ Card     │  or related data table   │
│ (left    │                          │
│  sidebar)│                          │
└──────────┴──────────────────────────┘
```

- Use two-column layout on `lg:` — info summary left, detail right
- Single column stack on smaller screens
- Actions (Edit, Delete, Change Status) in top-right or dropdown

### 3. Create/Edit Form Page

```
┌─────────────────────────────────────┐
│ ← Back         Create Organization  │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │  Form Card (max-w-2xl center)   │ │
│ │                                 │ │
│ │  Field                          │ │
│ │  Field        Field             │ │
│ │  Field                          │ │
│ │                                 │ │
│ │         [Cancel]  [Submit]      │ │
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

- Center form with `max-w-2xl mx-auto`
- Wrap in Card for visual grouping
- Submit + Cancel buttons right-aligned at bottom
- Related fields side-by-side on `md:` (e.g., first name + last name)

---

## Visual Hierarchy

### Typography Scale

| Element | Class | Usage |
|---------|-------|-------|
| Page title | `text-2xl font-bold` | One per page, top |
| Section title | `text-lg font-semibold` | Card headers, form sections |
| Subsection | `text-base font-medium` | Within sections |
| Body text | `text-sm text-gray-700` | General content |
| Caption / Meta | `text-xs text-gray-500` | Timestamps, secondary info |
| Table header | `text-xs font-medium text-gray-500 uppercase tracking-wider` | Column headers |

### Information Priority

Arrange information by scan priority — users read in an **F-pattern**:
1. **Top-left** — most important identifier (name, title)
2. **Top-right** — status badge, primary action
3. **Left column** — labels, navigation
4. **Body** — details, data

### Status Indicators

Use consistent badge styling across the app:

| Status | Color | Example |
|--------|-------|---------|
| Active / Success | Green (`bg-green-100 text-green-800`) | Active organization |
| Inactive / Disabled | Red (`bg-red-100 text-red-800`) | Disabled user |
| Pending / Warning | Yellow (`bg-yellow-100 text-yellow-800`) | Pending approval |
| Info / Default | Blue (`bg-blue-100 text-blue-800`) | New item |
| Neutral | Gray (`bg-gray-100 text-gray-800`) | Draft, archived |

Create a shared `<StatusBadge status={status} />` component — never inline badge styles.

---

## Spacing & Alignment

### Vertical Rhythm
- Page sections: `space-y-6` or `space-y-8`
- Within a card: `space-y-4`
- Form fields: `space-y-4`
- Between label and input: `space-y-1`

### Horizontal Alignment
- Labels left-aligned
- Actions right-aligned
- Data in tables left-aligned (text) or right-aligned (numbers)
- Buttons in forms: right-aligned (`flex justify-end gap-3`)

### Content Width Zones

| Zone | Max Width | Usage |
|------|-----------|-------|
| Full | `w-full` | Tables, lists |
| Narrow | `max-w-2xl` | Forms, create/edit pages |
| Medium | `max-w-4xl` | Detail pages |
| Wide | `max-w-7xl` | Dashboard, complex layouts |

---

## Common UI Patterns

### Empty State
Every list/table must handle zero data:

```tsx
<EmptyState
  icon={<InboxIcon />}
  title="No organizations found"
  description="Get started by creating your first organization."
  action={<Button>Create Organization</Button>}
/>
```

### Loading State
- Use **skeleton loaders** that match the shape of the content
- Tables: skeleton rows
- Cards: skeleton cards
- Detail: skeleton blocks
- Never use a generic full-page spinner for content that has a known shape

### Error State
```tsx
<ErrorState
  title="Failed to load data"
  description="Something went wrong. Please try again."
  action={<Button onClick={refetch}>Retry</Button>}
/>
```

### Confirmation Dialogs
Use for destructive or irreversible actions:
- Deactivate organization, delete player, remove membership
- Dialog must clearly state the consequence
- Destructive confirm button uses `variant="danger"`

### Toast / Notifications
- **Success**: brief auto-dismiss (3s) — "Organization created successfully"
- **Error**: persist until dismissed — "Failed to save. Please try again."
- Position: top-right
- Stack multiple toasts vertically

---

## Action Placement Rules

| Context | Primary Action Location |
|---------|------------------------|
| List page | Top-right of page header |
| Table row | Rightmost column (icon buttons or dropdown) |
| Detail page | Top-right header area |
| Form | Bottom-right of form card |
| Modal | Bottom-right of modal footer |

### Action Priority
- **Primary action** (Create, Save) — filled button
- **Secondary action** (Cancel, Back) — ghost/outline button
- **Destructive action** (Delete, Deactivate) — danger variant or inside "More" dropdown

```tsx
<div className="flex justify-end gap-3">
  <Button variant="ghost" onClick={handleCancel}>Cancel</Button>
  <Button onClick={handleSubmit}>Save</Button>
</div>
```

---

## Navigation & Wayfinding

### Breadcrumbs
Use on detail and create/edit pages to show location hierarchy:

```
Dashboard > Organizations > MCH-ALPHA > Detail
```

### Active Sidebar Item
Current page must be visually highlighted in sidebar.

### Back Navigation
- Detail/Create pages show a back link or breadcrumb to parent list
- Use `← Back to Organizations` link pattern

---

## Reusable Layout Components

Build these shared components to enforce consistency:

| Component | Purpose |
|-----------|---------|
| `PageHeader` | Title + description + action button |
| `StatusBadge` | Colored badge for entity status |
| `DataTable` | Sortable, responsive table with column config |
| `EmptyState` | Icon + title + description + CTA |
| `ErrorState` | Error display with retry |
| `FormField` | Label + input + error message |
| `ConfirmDialog` | Destructive action confirmation |
| `Toolbar` | Search + filters row |
| `Pagination` | Page navigation controls |
| `PageSkeleton` / `TableSkeleton` | Loading placeholders |

These components live in `src/components/` (app-wide) or `src/components/ui/` (primitives).

---

## Global Settings Pattern

### Design Rationale
Global user preferences (timezone, theme, language) should be:
- **Accessible** — always reachable from any page
- **Non-intrusive** — not cluttering the main navigation
- **Discoverable** — visible but not distracting

### Implementation: Floating Action Button + Drawer

```
┌─────────────────────────────────────────────────┐
│                                                 │
│                 Main Content                    │
│                                                 │
│                                                 │
│                                         ┌─────┐ │
│                                         │ ⚙️  │ │  ← FAB (bottom-right)
│                                         └─────┘ │
└─────────────────────────────────────────────────┘

When clicked:
┌─────────────────────────────────────┬───────────┐
│                                     │ Settings  │
│           Main Content              │           │
│           (dimmed overlay)          │ Timezone  │
│                                     │ [Select]  │
│                                     │           │
│                                     │ Theme     │
│                                     │ [L][D][S] │
└─────────────────────────────────────┴───────────┘
```

### Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `SettingsFab` | `src/components/SettingsFab.tsx` | Floating gear button, fixed bottom-right |
| `SettingsDrawer` | `src/components/SettingsDrawer.tsx` | Slide-in panel from right |

### FAB Styling
- Position: `fixed bottom-6 right-6`
- Size: `h-12 w-12` (48px)
- Shape: `rounded-full`
- Color: Primary brand color
- Shadow: `shadow-lg` with hover `shadow-xl`
- Z-index: Below modals (`z-30`)

### Drawer Behavior
- Slides in from right edge
- Overlay dims background (`bg-black/50`)
- Click outside or X button to close
- Settings auto-save (no submit button needed)
- Show "Settings are saved automatically" hint at bottom

### What Goes in Settings Drawer
✅ **Include:**
- Timezone preference
- Theme (light/dark/system)
- Language (if i18n supported)
- Display density (compact/comfortable)

❌ **Do NOT include:**
- Navigation items
- User profile/account settings (separate page)
- Logout (stays in sidebar)
- Feature-specific settings (belong in that feature's page)
