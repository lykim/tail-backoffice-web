import { Link } from '@tanstack/react-router';
import { Building2 } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/ErrorState';
import { EmptyState } from '@/components/EmptyState';
import { PageSkeleton } from '@/components/PageSkeleton';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

export function OrganizationsListPage() {
  const { data, isLoading, isError, refetch } = useOrganizations();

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

  const organizations = data?.organizations ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organizations"
        description="View all organizations in the system"
      />

      {organizations.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-12 w-12" />}
          title="No organizations"
          description="No organizations have been created yet."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Code</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {organizations.map((org) => (
                <tr key={org.id} className="border-b last:border-b-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <Link
                      to="/organizations/$organizationId"
                      params={{ organizationId: org.id }}
                      className="font-medium text-primary hover:underline"
                    >
                      {org.name}
                    </Link>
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
      )}
    </div>
  );
}
