import { Link } from '@tanstack/react-router';
import { Building2, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState } from '@/components/EmptyState';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { useAuth } from '@/features/auth/context/AuthContext';

export function DashboardPage() {
  const { memberships } = useAuth();

  const userOrgTypes = memberships.map((m) => m.organizationType);
  const hasPlatformMembership = userOrgTypes.includes('PLATFORM');
  const hasMerchantMembership = userOrgTypes.includes('MERCHANT');

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your organizations and quick actions"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Building2 className="h-5 w-5" />
              My Organizations
            </CardTitle>
            <CardDescription>Organizations you have access to</CardDescription>
          </CardHeader>
          <CardContent>
            {memberships.length === 0 ? (
              <EmptyState
                icon={<Building2 className="h-8 w-8" />}
                title="No organizations"
                description="You don't have access to any organizations yet."
              />
            ) : (
              <ul className="space-y-2">
                {memberships.map((m) => (
                  <li key={m.organizationId}>
                    <Link
                      to="/organizations/$organizationId"
                      params={{ organizationId: m.organizationId }}
                      className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-primary hover:bg-accent transition-colors"
                    >
                      <span>{m.organizationType}</span>
                      <span className="text-xs text-muted-foreground">{m.role}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <PermissionGate permission="organization.create">
          {(hasPlatformMembership || hasMerchantMembership) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Plus className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Common tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {hasPlatformMembership && (
                  <Link to="/organizations/create-merchant">
                    <Button variant="outline" className="w-full">
                      Create Merchant
                    </Button>
                  </Link>
                )}
                <Link to="/organizations/create-agent">
                  <Button variant="outline" className="w-full">
                    Create Agent
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </PermissionGate>
      </div>
    </div>
  );
}
