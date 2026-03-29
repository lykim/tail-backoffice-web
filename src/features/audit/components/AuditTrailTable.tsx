import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';

import type { AuditEvent, AuditSortField, ViewAuditTrailParams } from '@/types/audit.types';

interface AuditTrailTableProps {
  events: AuditEvent[];
  params: ViewAuditTrailParams;
  onSort: (field: AuditSortField) => void;
  onRowClick: (event: AuditEvent) => void;
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function SortIcon({ field, params }: { field: AuditSortField; params: ViewAuditTrailParams }) {
  if (params.sortBy !== field) return <ArrowUpDown className="h-4 w-4 ml-1 opacity-50" />;
  return params.sortDir === 'asc'
    ? <ArrowUp className="h-4 w-4 ml-1" />
    : <ArrowDown className="h-4 w-4 ml-1" />;
}

const TH_CLASS = 'px-4 py-3 text-left font-medium text-muted-foreground cursor-pointer hover:text-foreground hover:bg-muted/50 transition-colors select-none';

export function AuditTrailTable({ events, params, onSort, onRowClick }: AuditTrailTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-muted/50">
            <th className={TH_CLASS} onClick={() => onSort('TIMESTAMP')}>
              <span className="flex items-center">Timestamp <SortIcon field="TIMESTAMP" params={params} /></span>
            </th>
            <th className={TH_CLASS} onClick={() => onSort('ACTION')}>
              <span className="flex items-center">Action <SortIcon field="ACTION" params={params} /></span>
            </th>
            <th className={TH_CLASS} onClick={() => onSort('TARGET_TYPE')}>
              <span className="flex items-center">Target Type <SortIcon field="TARGET_TYPE" params={params} /></span>
            </th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Target ID</th>
            <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actor</th>
            <th className="hidden xl:table-cell px-4 py-3 text-left font-medium text-muted-foreground">Org Type</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => {
            const handleClick = () => onRowClick(event);
            return (
              <tr
                key={`${event.timestamp}-${index}`}
                className="border-b last:border-b-0 hover:bg-muted/30 transition-colors cursor-pointer"
                onClick={handleClick}
              >
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                  {formatTimestamp(event.timestamp)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={event.action} variant="info" />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={event.targetType} variant="neutral" />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground max-w-40 truncate">
                  {event.targetId}
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium">{event.actor.username}</span>
                  <span className="text-muted-foreground ml-1 text-xs">({event.actor.role})</span>
                </td>
                <td className="hidden xl:table-cell px-4 py-3 text-muted-foreground">
                  {event.actor.organizationType}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
