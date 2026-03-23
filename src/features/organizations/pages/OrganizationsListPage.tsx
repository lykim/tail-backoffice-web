import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Building2, Search, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { EmptyState } from '@/components/EmptyState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';
import type { OrganizationType, OrganizationStatus, OrganizationSortField, ViewOrganizationsParams } from '@/types/organization.types';

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export function OrganizationsListPage() {
  const [params, setParams] = useState<ViewOrganizationsParams>({
    page: 1,
    size: 20,
    sortBy: 'name',
    sortDir: 'asc',
  });
  const [searchInput, setSearchInput] = useState('');

  const navigate = useNavigate();
  const { data, isLoading, isError, refetch } = useOrganizations(params);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParams(prev => ({ ...prev, search: searchInput || undefined, page: 1 }));
  };

  const handleFilterType = (type: OrganizationType | '') => {
    setParams(prev => ({ ...prev, type: type || undefined, page: 1 }));
  };

  const handleFilterStatus = (status: OrganizationStatus | '') => {
    setParams(prev => ({ ...prev, status: status || undefined, page: 1 }));
  };

  const handleSort = (field: OrganizationSortField) => {
    setParams(prev => ({
      ...prev,
      sortBy: field,
      sortDir: prev.sortBy === field && prev.sortDir === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handlePageChange = (newPage: number) => {
    setParams(prev => ({ ...prev, page: newPage }));
  };

  const handlePageSizeChange = (newSize: number) => {
    setParams(prev => ({ ...prev, size: newSize, page: 1 }));
  };

  const SortIcon = ({ field }: { field: OrganizationSortField }) => {
    if (params.sortBy !== field) return <ArrowUpDown className="h-4 w-4 ml-1 opacity-50" />;
    return params.sortDir === 'asc' 
      ? <ArrowUp className="h-4 w-4 ml-1" /> 
      : <ArrowDown className="h-4 w-4 ml-1" />;
  };

  if (isLoading) return <PageSkeleton />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load organizations"
        description="Could not fetch the organizations list."
        onRetry={() => refetch()}
      />
    );
  }

  const organizations = data?.items ?? [];
  const pageInfo = data?.page;
  const allowedTypes = data?.allowedTypes ?? [];

  const typeLabels: Record<OrganizationType, string> = {
    PLATFORM: 'Platform',
    MERCHANT: 'Merchant',
    AGENT: 'Agent',
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organizations"
        description="View all organizations in the system"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search name or code..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pl-9 pr-4 py-2 border rounded-md bg-background text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 cursor-pointer transition-colors"
          >
            Search
          </button>
        </form>

        <select
          value={params.type ?? ''}
          onChange={(e) => handleFilterType(e.target.value as OrganizationType | '')}
          className="px-3 py-2 border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="">All Types</option>
          {allowedTypes.map((type) => (
            <option key={type} value={type}>{typeLabels[type]}</option>
          ))}
        </select>

        <select
          value={params.status ?? ''}
          onChange={(e) => handleFilterStatus(e.target.value as OrganizationStatus | '')}
          className="px-3 py-2 border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          <option value="">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
      </div>

      {organizations.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-12 w-12" />}
          title="No organizations"
          description="No organizations match your filters."
        />
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th 
                    className="px-4 py-3 text-left font-medium text-muted-foreground cursor-pointer hover:text-foreground hover:bg-muted/50 transition-colors select-none"
                    onClick={() => handleSort('name')}
                  >
                    <span className="flex items-center">Name <SortIcon field="name" /></span>
                  </th>
                  <th 
                    className="px-4 py-3 text-left font-medium text-muted-foreground cursor-pointer hover:text-foreground hover:bg-muted/50 transition-colors select-none"
                    onClick={() => handleSort('code')}
                  >
                    <span className="flex items-center">Code <SortIcon field="code" /></span>
                  </th>
                  <th 
                    className="px-4 py-3 text-left font-medium text-muted-foreground cursor-pointer hover:text-foreground hover:bg-muted/50 transition-colors select-none"
                    onClick={() => handleSort('type')}
                  >
                    <span className="flex items-center">Type <SortIcon field="type" /></span>
                  </th>
                  <th 
                    className="px-4 py-3 text-left font-medium text-muted-foreground cursor-pointer hover:text-foreground hover:bg-muted/50 transition-colors select-none"
                    onClick={() => handleSort('status')}
                  >
                    <span className="flex items-center">Status <SortIcon field="status" /></span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {organizations.map((org) => (
                  <tr 
                    key={org.id} 
                    className="border-b last:border-b-0 hover:bg-muted/30 transition-colors cursor-pointer"
                    onClick={() => navigate({ to: '/organizations/$organizationId', params: { organizationId: org.id } })}
                  >
                    <td className="px-4 py-3">
                      <span className="font-medium text-primary">
                        {org.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{org.code}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={org.type} variant="info" />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={org.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pageInfo && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Showing</span>
                <select
                  value={params.size}
                  onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                  className="px-2 py-1 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  {PAGE_SIZE_OPTIONS.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <span>of {pageInfo.totalItems} organizations</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(pageInfo.page - 1)}
                  disabled={!pageInfo.hasPrevious}
                  className="p-2 border rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm">
                  Page {pageInfo.page} of {pageInfo.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(pageInfo.page + 1)}
                  disabled={!pageInfo.hasNext}
                  className="p-2 border rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
