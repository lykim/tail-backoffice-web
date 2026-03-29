import { X } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';

import type { AuditEvent } from '@/types/audit.types';

interface AuditEventDetailPanelProps {
  event: AuditEvent;
  onClose: () => void;
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function SnapshotBlock({ label, data }: { label: string; data: unknown }) {
  if (data == null) {
    return (
      <div>
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{label}</h4>
        <p className="text-sm text-muted-foreground italic">None</p>
      </div>
    );
  }

  return (
    <div>
      <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{label}</h4>
      <pre className="text-xs bg-muted rounded-md p-3 overflow-x-auto max-h-64">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export function AuditEventDetailPanel({ event, onClose }: AuditEventDetailPanelProps) {
  const handleOverlayClick = () => {
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-background border-l shadow-xl overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Audit Event Detail</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Action</span>
              <div className="mt-1"><StatusBadge status={event.action} variant="info" /></div>
            </div>
            <div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Target Type</span>
              <div className="mt-1"><StatusBadge status={event.targetType} variant="neutral" /></div>
            </div>
          </div>

          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Target ID</span>
            <p className="mt-1 text-sm font-mono">{event.targetId}</p>
          </div>

          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Timestamp</span>
            <p className="mt-1 text-sm">{formatTimestamp(event.timestamp)}</p>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold mb-3">Actor</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs text-muted-foreground">Username</span>
                <p className="font-medium">{event.actor.username}</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Role</span>
                <p>{event.actor.role}</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Org Type</span>
                <p>{event.actor.organizationType}</p>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Org ID</span>
                <p className="font-mono text-xs break-all">{event.actor.organizationId}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4 space-y-4">
            <h3 className="text-sm font-semibold">Snapshots</h3>
            <SnapshotBlock label="Before" data={event.before} />
            <SnapshotBlock label="After" data={event.after} />
          </div>
        </div>
      </div>
    </>
  );
}
