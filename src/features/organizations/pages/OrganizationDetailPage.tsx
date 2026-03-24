import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { useOrganization } from '@/features/organizations/hooks/useOrganization';
import { useChangeOrganizationStatus } from '@/features/organizations/hooks/useChangeOrganizationStatus';

import type { OrganizationStatus } from '@/types/organization.types';

function ParentOrganizationLink({ parentId }: { parentId: string }) {
  const { data: parent, isLoading } = useOrganization(parentId);

  if (isLoading) {
    return <span className="text-muted-foreground">Loading...</span>;
  }

  if (!parent) {
    return <span className="text-muted-foreground">Unknown</span>;
  }

  return (
    <Link
      to="/organizations/$organizationId"
      params={{ organizationId: parentId }}
      className="text-primary hover:underline"
    >
      {parent.name}
    </Link>
  );
}

interface DetailItemProps {
  label: string;
  children: React.ReactNode;
}

function DetailItem({ label, children }: DetailItemProps) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  );
}

export function OrganizationDetailPage() {
  const { organizationId } = useParams({ strict: false }) as { organizationId: string };
  const { data: organization, isLoading, isError, refetch } = useOrganization(organizationId);
  const changeStatusMutation = useChangeOrganizationStatus();

  const handleChangeStatus = (newStatus: OrganizationStatus) => {
    changeStatusMutation.mutate({
      organizationId,
      request: { status: newStatus },
    });
  };

  if (isLoading) {
    return <PageSkeleton />;
  }

  if (isError || !organization) {
    return (
      <ErrorState
        title="Failed to load organization"
        description="The organization could not be found or an error occurred."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={organization.name}
        description="Organization detail"
        backLink={
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        }
        action={
          <div className="flex gap-2">
            <PermissionGate permission="player.view">
              <Link
                to="/organizations/$organizationId/players"
                params={{ organizationId }}
              >
                <Button variant="outline" size="sm">
                  <Users className="mr-2 h-4 w-4" />
                  View Players
                </Button>
              </Link>
            </PermissionGate>
            <PermissionGate permission="organization.activate">
              {organization.status !== 'ACTIVE' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleChangeStatus('ACTIVE')}
                  disabled={changeStatusMutation.isPending}
                >
                  Activate
                </Button>
              )}
            </PermissionGate>
            <PermissionGate permission="organization.deactivate">
              {organization.status === 'ACTIVE' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleChangeStatus('SUSPENDED')}
                  disabled={changeStatusMutation.isPending}
                >
                  Suspend
                </Button>
              )}
            </PermissionGate>
          </div>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DetailItem label="Code">{organization.code}</DetailItem>
            <DetailItem label="Type">{organization.type}</DetailItem>
            <DetailItem label="Status">
              <StatusBadge status={organization.status} />
            </DetailItem>
            {organization.type === 'AGENT' && organization.parentId && (
              <DetailItem label="Parent">
                <ParentOrganizationLink parentId={organization.parentId} />
              </DetailItem>
            )}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
