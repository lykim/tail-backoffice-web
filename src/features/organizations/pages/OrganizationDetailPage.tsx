import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { useOrganization } from '@/features/organizations/hooks/useOrganization';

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
      />

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DetailItem label="ID">{organization.id}</DetailItem>
            <DetailItem label="Code">{organization.code}</DetailItem>
            <DetailItem label="Type">{organization.type}</DetailItem>
            <DetailItem label="Status">
              <StatusBadge status={organization.status} />
            </DetailItem>
            {organization.parentId && (
              <DetailItem label="Parent ID">{organization.parentId}</DetailItem>
            )}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
