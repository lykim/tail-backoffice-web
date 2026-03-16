import { Link } from '@tanstack/react-router';
import { Building2, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { useAuth } from '@/features/auth/context/AuthContext';

export function DashboardPage() {
  const { memberships } = useAuth();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              My Organizations
            </CardTitle>
            <CardDescription>Organizations you have access to</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {memberships.map((m) => (
                <li key={m.organizationId} className="flex items-center justify-between">
                  <Link
                    to="/organizations/$organizationId"
                    params={{ organizationId: m.organizationId }}
                    className="text-blue-600 hover:underline"
                  >
                    {m.organizationType} ({m.role})
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <PermissionGate permission="organization.create">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>Common tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/organizations/create-merchant">
                <Button variant="outline" className="w-full">
                  Create Merchant
                </Button>
              </Link>
            </CardContent>
          </Card>
        </PermissionGate>
      </div>
    </div>
  );
}
