import { useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { Building2, Plus, Store, Users2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState } from '@/components/EmptyState';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { useAuth } from '@/features/auth/context/AuthContext';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

import type { Membership } from '@/types/auth.types';
import type { Organization, OrganizationType } from '@/types/organization.types';

interface MembershipWithOrg extends Membership {
  organizationName?: string;
}

function groupMembershipsByType(
  memberships: Membership[],
  organizations: Organization[]
): Record<OrganizationType, MembershipWithOrg[]> {
  const orgMap = new Map(organizations.map((o) => [o.id, o]));

  const grouped: Record<OrganizationType, MembershipWithOrg[]> = {
    PLATFORM: [],
    MERCHANT: [],
    AGENT: [],
  };

  for (const m of memberships) {
    const org = orgMap.get(m.organizationId);
    grouped[m.organizationType].push({
      ...m,
      organizationName: org?.name,
    });
  }

  return grouped;
}

const TYPE_CONFIG: Record<OrganizationType, { label: string; icon: React.ReactNode }> = {
  PLATFORM: { label: 'Platform', icon: <Building2 className="h-4 w-4" /> },
  MERCHANT: { label: 'Merchants', icon: <Store className="h-4 w-4" /> },
  AGENT: { label: 'Agents', icon: <Users2 className="h-4 w-4" /> },
};

export function DashboardPage() {
  const { memberships } = useAuth();
  const { data: orgsData } = useOrganizations({ size: 1000 });

  const userOrgTypes = memberships.map((m) => m.organizationType);
  const hasPlatformMembership = userOrgTypes.includes('PLATFORM');
  const hasMerchantMembership = userOrgTypes.includes('MERCHANT');

  const groupedMemberships = useMemo(
    () => groupMembershipsByType(memberships, orgsData?.items ?? []),
    [memberships, orgsData?.items]
  );

  const typesWithMemberships = (['PLATFORM', 'MERCHANT', 'AGENT'] as OrganizationType[]).filter(
    (type) => groupedMemberships[type].length > 0
  );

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
              <div className="space-y-4">
                {typesWithMemberships.map((type) => (
                  <div key={type}>
                    <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {TYPE_CONFIG[type].icon}
                      {TYPE_CONFIG[type].label}
                    </h4>
                    <ul className="space-y-1">
                      {groupedMemberships[type].map((m) => (
                        <li key={m.organizationId}>
                          <Link
                            to="/organizations/$organizationId"
                            params={{ organizationId: m.organizationId }}
                            className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors"
                          >
                            <span className="truncate max-w-[180px]" title={m.organizationName}>
                              {m.organizationName ?? 'Loading...'}
                            </span>
                            <span className="ml-2 shrink-0 text-xs text-muted-foreground">{m.role}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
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
