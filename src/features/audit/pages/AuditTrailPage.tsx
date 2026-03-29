import { useState } from 'react';
import { ClipboardList, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { EmptyState } from '@/components/EmptyState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { useAuditTrail } from '../hooks/useAuditTrail';
import { AuditTrailFilters } from '../components/AuditTrailFilters';
import { AuditTrailTable } from '../components/AuditTrailTable';
import { AuditEventDetailPanel } from '../components/AuditEventDetailPanel';

import type { AuditEvent, AuditSortField, ViewAuditTrailParams } from '@/types/audit.types';

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export function AuditTrailPage() {
  const [params, setParams] = useState<ViewAuditTrailParams>({
    page: 1,
    size: 20,
    sortBy: 'TIMESTAMP',
    sortDir: 'desc',
  });
  const [selectedEvent, setSelectedEvent] = useState<AuditEvent | null>(null);

  const { data, isLoading, isError, refetch } = useAuditTrail(params);

  const handleSearch = () => {
    refetch();
  };

  const handleSort = (field: AuditSortField) => {
    setParams(prev => ({
      ...prev,
      sortBy: field,
      sortDir: prev.sortBy === field && prev.sortDir === 'desc' ? 'asc' : 'desc',
    }));
  };

  const handlePageChange = (newPage: number) => {
    setParams(prev => ({ ...prev, page: newPage }));
  };

  const handlePageSizeChange = (newSize: number) => {
    setParams(prev => ({ ...prev, size: newSize, page: 1 }));
  };

  const handleRowClick = (event: AuditEvent) => {
    setSelectedEvent(event);
  };

  const handleCloseDetail = () => {
    setSelectedEvent(null);
  };

  if (isLoading) return <PageSkeleton />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load audit trail"
        description="Could not fetch the audit trail data."
        onRetry={() => refetch()}
      />
    );
  }

  const events = data?.items ?? [];
  const pageInfo = data?.page;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Trail"
        description="View activity logs for monitoring and compliance"
      />

      <AuditTrailFilters params={params} onParamsChange={setParams} onSearch={handleSearch} />

      {events.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-12 w-12" />}
          title="No audit events"
          description="No audit events match your filters."
        />
      ) : (
        <>
          <AuditTrailTable
            events={events}
            params={params}
            onSort={handleSort}
            onRowClick={handleRowClick}
          />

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
                <span>of {pageInfo.totalItems} events</span>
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

      {selectedEvent && (
        <AuditEventDetailPanel event={selectedEvent} onClose={handleCloseDetail} />
      )}
    </div>
  );
}
