import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { PageSkeleton } from '@/components/PageSkeleton';
import { FormField } from '@/components/FormField';
import { useAssignMembership } from '@/features/memberships/hooks/useAssignMembership';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

const MEMBERSHIP_ROLES = ['ADMIN', 'OPERATOR'] as const;
const MEMBERSHIP_STATUSES = ['ACTIVE', 'INACTIVE'] as const;

const assignMembershipSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  organizationId: z.string().min(1, 'Organization is required'),
  role: z.enum(MEMBERSHIP_ROLES, { message: 'Role is required' }),
  status: z.enum(MEMBERSHIP_STATUSES, { message: 'Status is required' }),
});

type AssignMembershipFormData = z.infer<typeof assignMembershipSchema>;

const REDIRECT_DELAY_MS = 1200;

export function AssignMembershipPage() {
  const navigate = useNavigate();
  const assignMutation = useAssignMembership();
  const { data: orgsData, isLoading: orgsLoading } = useOrganizations();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssignMembershipFormData>({
    resolver: zodResolver(assignMembershipSchema),
    defaultValues: { userId: '', organizationId: '', role: 'OPERATOR', status: 'ACTIVE' },
  });

  const handleAssign = (data: AssignMembershipFormData) => {
    assignMutation.mutate(data, {
      onSuccess: () => {
        setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
      },
    });
  };

  if (orgsLoading) return <PageSkeleton />;

  const organizations = (orgsData?.organizations ?? []).map((org) => ({
    id: org.id,
    name: `${org.name} (${org.type})`,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assign Membership"
        description="Assign a user to an organization with a specific role"
        backLink={
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        }
      />

      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Membership Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(handleAssign)} className="space-y-4">
              <FormField label="User ID" htmlFor="userId" error={errors.userId?.message} required>
                <Input id="userId" type="text" placeholder="Enter user ID (UUID)" {...register('userId')} />
              </FormField>

              <FormField label="Organization" htmlFor="organizationId" error={errors.organizationId?.message} required>
                <select
                  id="organizationId"
                  {...register('organizationId')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select organization</option>
                  {organizations.map((org) => (
                    <option key={org.id} value={org.id}>{org.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Role" htmlFor="role" error={errors.role?.message} required>
                <select
                  id="role"
                  {...register('role')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {MEMBERSHIP_ROLES.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Status" htmlFor="status" error={errors.status?.message} required>
                <select
                  id="status"
                  {...register('status')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {MEMBERSHIP_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </FormField>

              {assignMutation.isError && (
                <p className="text-sm text-destructive">
                  Failed to assign membership. Please check the data and try again.
                </p>
              )}
              {assignMutation.isSuccess && (
                <p className="text-sm text-green-600 dark:text-green-400">
                  Membership assigned successfully! Redirecting...
                </p>
              )}

              <div className="flex justify-end gap-3">
                <Button type="submit" disabled={assignMutation.isPending}>
                  {assignMutation.isPending ? 'Assigning...' : 'Assign Membership'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
