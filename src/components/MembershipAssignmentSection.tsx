import { useState, useCallback, useMemo } from 'react';
import { Search, X, Building2, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useAssignableOrganizations } from '@/features/users/hooks/useAssignableOrganizations';
import { useAuth } from '@/features/auth/context/AuthContext';

import type { AssignableOrganization, MembershipRoleType } from '@/types/user.types';

export interface SelectedMembership {
  organizationId: string;
  organizationName: string;
  organizationCode: string;
  organizationType: string;
  role: MembershipRoleType;
}

interface MembershipAssignmentSectionProps {
  selected: SelectedMembership[];
  onChange: (memberships: SelectedMembership[]) => void;
  error?: string;
  title?: string;
}

const ROLE_OPTIONS: { value: MembershipRoleType; label: string }[] = [
  { value: 'ADMIN', label: 'Admin' },
  { value: 'OPERATOR', label: 'Operator' },
];

const TYPE_BADGE_COLORS: Record<string, string> = {
  PLATFORM: 'bg-blue-100 text-blue-800',
  MERCHANT: 'bg-purple-100 text-purple-800',
  AGENT: 'bg-green-100 text-green-800',
};

export function MembershipAssignmentSection({
  selected,
  onChange,
  error,
  title = 'Membership Assignments',
}: MembershipAssignmentSectionProps) {
  const { memberships: actorMemberships } = useAuth();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);

  const highestMembershipType = useMemo(() => {
    const types = actorMemberships.map((m) => m.organizationType);
    if (types.includes('PLATFORM')) return 'PLATFORM';
    if (types.includes('MERCHANT')) return 'MERCHANT';
    return 'AGENT';
  }, [actorMemberships]);

  const isAgentOnly = highestMembershipType === 'AGENT';

  const { data, isLoading, isError } = useAssignableOrganizations({
    page,
    size: 10,
    search: search || undefined,
    type: typeFilter || undefined,
    sortBy: 'name',
    sortDir: 'ASC',
  });

  const selectedIds = useMemo(() => new Set(selected.map((s) => s.organizationId)), [selected]);

  const handleToggleOrg = useCallback(
    (org: AssignableOrganization) => {
      if (selectedIds.has(org.id)) {
        onChange(selected.filter((s) => s.organizationId !== org.id));
      } else {
        onChange([
          ...selected,
          {
            organizationId: org.id,
            organizationName: org.name,
            organizationCode: org.code,
            organizationType: org.type,
            role: 'OPERATOR',
          },
        ]);
      }
    },
    [selected, selectedIds, onChange],
  );

  const handleRoleChange = useCallback(
    (orgId: string, role: MembershipRoleType) => {
      onChange(selected.map((s) => (s.organizationId === orgId ? { ...s, role } : s)));
    },
    [selected, onChange],
  );

  const handleRemove = useCallback(
    (orgId: string) => {
      onChange(selected.filter((s) => s.organizationId !== orgId));
    },
    [selected, onChange],
  );

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      setPage(1);
    },
    [],
  );

  const handleTypeFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setTypeFilter(e.target.value);
      setPage(1);
    },
    [],
  );

  if (isAgentOnly) {
    return (
      <AgentOnlyView
        title={title}
        agentMemberships={actorMemberships.filter((m) => m.organizationType === 'AGENT')}
      />
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <SelectedList
          selected={selected}
          onRoleChange={handleRoleChange}
          onRemove={handleRemove}
        />

        <OrganizationBrowser
          data={data}
          isLoading={isLoading}
          isError={isError}
          search={search}
          typeFilter={typeFilter}
          selectedIds={selectedIds}
          page={page}
          onSearchChange={handleSearchChange}
          onTypeFilterChange={handleTypeFilterChange}
          onToggleOrg={handleToggleOrg}
          onPageChange={setPage}
        />

        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}

/* ── Sub-components ──────────────────────────────────────────────────────── */

interface AgentOnlyViewProps {
  title: string;
  agentMemberships: { organizationId: string }[];
}

function AgentOnlyView({ title, agentMemberships }: AgentOnlyViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          As an agent-level user, the new user will automatically be assigned to your agent organization(s).
        </p>
        <div className="space-y-2">
          {agentMemberships.map((m) => (
            <div
              key={m.organizationId}
              className="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{m.organizationId}</span>
                <span className={cn('rounded px-1.5 py-0.5 text-xs font-medium', TYPE_BADGE_COLORS.AGENT)}>
                  Agent
                </span>
              </div>
              <span className="text-xs text-muted-foreground">Auto-assigned</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface SelectedListProps {
  selected: SelectedMembership[];
  onRoleChange: (orgId: string, role: MembershipRoleType) => void;
  onRemove: (orgId: string) => void;
}

function SelectedList({ selected, onRoleChange, onRemove }: SelectedListProps) {
  if (selected.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">
        Selected ({selected.length})
      </p>
      <div className="space-y-2">
        {selected.map((s) => (
          <SelectedItem key={s.organizationId} membership={s} onRoleChange={onRoleChange} onRemove={onRemove} />
        ))}
      </div>
    </div>
  );
}

interface SelectedItemProps {
  membership: SelectedMembership;
  onRoleChange: (orgId: string, role: MembershipRoleType) => void;
  onRemove: (orgId: string) => void;
}

function SelectedItem({ membership: s, onRoleChange, onRemove }: SelectedItemProps) {
  const handleRoleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => onRoleChange(s.organizationId, e.target.value as MembershipRoleType),
    [s.organizationId, onRoleChange],
  );
  const handleRemove = useCallback(() => onRemove(s.organizationId), [s.organizationId, onRemove]);

  return (
    <div className="flex items-center justify-between rounded-md border bg-muted/30 px-3 py-2">
      <div className="flex items-center gap-2 min-w-0">
        <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="truncate text-sm font-medium">{s.organizationName}</span>
        <span className="shrink-0 text-xs text-muted-foreground">{s.organizationCode}</span>
        <span
          className={cn(
            'shrink-0 rounded px-1.5 py-0.5 text-xs font-medium',
            TYPE_BADGE_COLORS[s.organizationType] ?? 'bg-gray-100 text-gray-800',
          )}
        >
          {s.organizationType}
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <select
          value={s.role}
          onChange={handleRoleChange}
          className="h-8 rounded-md border border-input bg-background px-2 text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {ROLE_OPTIONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={handleRemove}
          className="rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Remove ${s.organizationName}`}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

interface OrganizationBrowserProps {
  data: ReturnType<typeof useAssignableOrganizations>['data'];
  isLoading: boolean;
  isError: boolean;
  search: string;
  typeFilter: string;
  selectedIds: Set<string>;
  page: number;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTypeFilterChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onToggleOrg: (org: AssignableOrganization) => void;
  onPageChange: (page: number) => void;
}

function OrganizationBrowser({
  data,
  isLoading,
  isError,
  search,
  typeFilter,
  selectedIds,
  page,
  onSearchChange,
  onTypeFilterChange,
  onToggleOrg,
  onPageChange,
}: OrganizationBrowserProps) {
  const handlePrevPage = useCallback(() => onPageChange(Math.max(1, page - 1)), [page, onPageChange]);
  const handleNextPage = useCallback(() => onPageChange(page + 1), [page, onPageChange]);

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-muted-foreground">Browse organizations</p>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or code..." value={search} onChange={onSearchChange} className="pl-9" />
        </div>
        {data?.allowedTypes && data.allowedTypes.length > 1 && (
          <select
            value={typeFilter}
            onChange={onTypeFilterChange}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">All types</option>
            {data.allowedTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        )}
      </div>

      <div className="rounded-md border">
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            <span className="ml-2 text-sm text-muted-foreground">Loading organizations...</span>
          </div>
        )}

        {isError && (
          <div className="py-8 text-center text-sm text-destructive">
            Failed to load organizations. Please try again.
          </div>
        )}

        {!isLoading && !isError && data?.items.length === 0 && (
          <div className="py-8 text-center text-sm text-muted-foreground">No organizations found.</div>
        )}

        {!isLoading && !isError && data && data.items.length > 0 && (
          <>
            <div className="divide-y">
              {data.items.map((org) => {
                const isSelected = selectedIds.has(org.id);
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => onToggleOrg(org)}
                    className={cn(
                      'flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors',
                      'hover:bg-accent/50 focus-visible:outline-none focus-visible:bg-accent/50',
                      isSelected && 'bg-primary/5',
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                        isSelected
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-muted-foreground/30',
                      )}
                    >
                      {isSelected && (
                        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">{org.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">{org.code}</span>
                      </div>
                      {org.parentName && (
                        <p className="truncate text-xs text-muted-foreground">Parent: {org.parentName}</p>
                      )}
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded px-1.5 py-0.5 text-xs font-medium',
                        TYPE_BADGE_COLORS[org.type] ?? 'bg-gray-100 text-gray-800',
                      )}
                    >
                      {org.type}
                    </span>
                  </button>
                );
              })}
            </div>

            {data.page.totalPages > 1 && (
              <div className="flex items-center justify-between border-t px-3 py-2">
                <span className="text-xs text-muted-foreground">
                  Page {data.page.page} of {data.page.totalPages} ({data.page.totalItems} total)
                </span>
                <div className="flex gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={!data.page.hasPrevious}
                    onClick={handlePrevPage}
                    className="h-7 w-7 p-0"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={!data.page.hasNext}
                    onClick={handleNextPage}
                    className="h-7 w-7 p-0"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
