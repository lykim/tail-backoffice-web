import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { EmptyState } from '@/components/EmptyState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { usePlayersByOrganization } from '@/features/players/hooks/usePlayersByOrganization';
import { useChangePlayerStatus } from '@/features/players/hooks/useChangePlayerStatus';

import type { PlayerStatus } from '@/types/player.types';

export function PlayersListPage() {
  const { organizationId } = useParams({ strict: false }) as { organizationId: string };
  const { data: players, isLoading, isError, refetch } = usePlayersByOrganization(organizationId);
  const changeStatusMutation = useChangePlayerStatus();

  const handleChangeStatus = (playerId: string, newStatus: PlayerStatus) => {
    changeStatusMutation.mutate({ playerId, request: { status: newStatus } });
  };

  if (isLoading) return <PageSkeleton />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load players"
        description="Could not fetch the players list for this organization."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Players"
        description={`Players registered under organization ${organizationId.slice(0, 8)}...`}
        backLink={
          <Link
            to="/organizations/$organizationId"
            params={{ organizationId }}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Organization
          </Link>
        }
      />

      {!players || players.length === 0 ? (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title="No players"
          description="No players have been registered for this organization yet."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Username</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Code</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Display Name</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.playerId} className="border-b last:border-b-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{player.username}</td>
                  <td className="px-4 py-3 text-muted-foreground">{player.code}</td>
                  <td className="px-4 py-3">{player.displayName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={player.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <PermissionGate permission="player.activate">
                        {player.status !== 'ACTIVE' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleChangeStatus(player.playerId, 'ACTIVE')}
                            disabled={changeStatusMutation.isPending}
                          >
                            Activate
                          </Button>
                        )}
                      </PermissionGate>
                      <PermissionGate permission="player.deactivate">
                        {player.status === 'ACTIVE' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleChangeStatus(player.playerId, 'SUSPENDED')}
                            disabled={changeStatusMutation.isPending}
                          >
                            Suspend
                          </Button>
                        )}
                      </PermissionGate>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
