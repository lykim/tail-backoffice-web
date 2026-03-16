import { useParams } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useOrganization } from '@/features/organizations/hooks/useOrganization';

export function OrganizationDetailPage() {
  const { organizationId } = useParams({ strict: false }) as { organizationId: string };
  const { data: organization, isLoading, isError } = useOrganization(organizationId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (isError || !organization) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500">Failed to load organization</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Organization Detail</h1>

      <Card>
        <CardHeader>
          <CardTitle>{organization.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm font-medium text-muted-foreground">ID</dt>
              <dd className="text-sm">{organization.id}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Code</dt>
              <dd className="text-sm">{organization.code}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Type</dt>
              <dd className="text-sm">{organization.type}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Status</dt>
              <dd className="text-sm">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    organization.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {organization.status}
                </span>
              </dd>
            </div>
            {organization.parentId && (
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Parent ID</dt>
                <dd className="text-sm">{organization.parentId}</dd>
              </div>
            )}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
