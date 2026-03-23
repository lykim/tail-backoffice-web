import { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/context/AuthContext';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

import type { Membership } from '@/types/auth.types';

interface ParentMerchantSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

interface MerchantOption {
  id: string;
  name: string;
  code: string;
}

type SelectionMode = 'auto' | 'simple' | 'searchable';

function getSelectionMode(memberships: Membership[]): SelectionMode {
  const hasPlatform = memberships.some((m) => m.organizationType === 'PLATFORM');
  const merchantMemberships = memberships.filter((m) => m.organizationType === 'MERCHANT');

  if (hasPlatform) {
    return 'searchable';
  }

  if (merchantMemberships.length === 1) {
    return 'auto';
  }

  return 'simple';
}

function getMerchantMemberships(memberships: Membership[]): Membership[] {
  return memberships.filter((m) => m.organizationType === 'MERCHANT');
}

export function ParentMerchantSelector({ value, onChange, error }: ParentMerchantSelectorProps) {
  const { memberships } = useAuth();
  const mode = useMemo(() => getSelectionMode(memberships), [memberships]);
  const merchantMemberships = useMemo(() => getMerchantMemberships(memberships), [memberships]);

  // For searchable mode
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // Fetch organizations for searchable mode (platform users)
  const { data: orgsData, isLoading } = useOrganizations(
    mode === 'searchable'
      ? { type: 'MERCHANT', search: search || undefined, page, size: pageSize }
      : { type: 'MERCHANT', size: 1000 } // For simple mode, get all to match with memberships
  );

  // Auto-select for single merchant membership
  useEffect(() => {
    if (mode === 'auto' && merchantMemberships.length === 1 && !value) {
      onChange(merchantMemberships[0].organizationId);
    }
  }, [mode, merchantMemberships, value, onChange]);

  // For simple mode, filter organizations by user's merchant memberships
  const simpleOptions = useMemo<MerchantOption[]>(() => {
    if (mode !== 'simple' || !orgsData?.items) return [];

    const membershipOrgIds = new Set(merchantMemberships.map((m) => m.organizationId));
    return orgsData.items
      .filter((org) => membershipOrgIds.has(org.id))
      .map((org) => ({ id: org.id, name: org.name, code: org.code }));
  }, [mode, orgsData, merchantMemberships]);

  // For searchable mode
  const searchableOptions = useMemo<MerchantOption[]>(() => {
    if (mode !== 'searchable' || !orgsData?.items) return [];
    return orgsData.items.map((org) => ({ id: org.id, name: org.name, code: org.code }));
  }, [mode, orgsData]);

  // Auto mode: show selected merchant info
  if (mode === 'auto') {
    const selectedOrg = orgsData?.items?.find((o) => o.id === value);
    return (
      <div className="space-y-2">
        <div className="flex h-10 w-full items-center rounded-md border border-input bg-muted px-3 py-2 text-sm">
          {selectedOrg ? (
            <span>{selectedOrg.name} ({selectedOrg.code})</span>
          ) : (
            <span className="text-muted-foreground">Loading...</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          Auto-selected based on your merchant membership
        </p>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  }

  // Simple mode: dropdown select
  if (mode === 'simple') {
    return (
      <div className="space-y-2">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">Select merchant</option>
          {simpleOptions.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name} ({org.code})
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Select from your merchant memberships
        </p>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  }

  // Searchable mode: search input + paginated list
  const totalPages = orgsData?.page?.totalPages ?? 1;

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search merchants..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="pl-9"
        />
      </div>

      {isLoading ? (
        <div className="rounded-md border p-4 text-center text-sm text-muted-foreground">
          Loading merchants...
        </div>
      ) : searchableOptions.length === 0 ? (
        <div className="rounded-md border p-4 text-center text-sm text-muted-foreground">
          No merchants found
        </div>
      ) : (
        <div className="space-y-2">
          <div className="max-h-48 space-y-1 overflow-y-auto rounded-md border p-2">
            {searchableOptions.map((org) => (
              <button
                key={org.id}
                type="button"
                onClick={() => onChange(org.id)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  value === org.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                }`}
              >
                <span className="font-medium">{org.name}</span>
                <span className="ml-2 text-xs opacity-70">({org.code})</span>
              </button>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {value && (
        <div className="rounded-md bg-muted px-3 py-2 text-sm">
          <span className="text-muted-foreground">Selected: </span>
          <span className="font-medium">
            {searchableOptions.find((o) => o.id === value)?.name ?? 
             simpleOptions.find((o) => o.id === value)?.name ?? 
             value}
          </span>
        </div>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
