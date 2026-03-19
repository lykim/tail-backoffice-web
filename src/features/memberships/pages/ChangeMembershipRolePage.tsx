import { Link, useNavigate, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { FormField } from '@/components/FormField';
import { useChangeMembershipRole } from '@/features/memberships/hooks/useChangeMembershipRole';

const MEMBERSHIP_ROLES = ['ADMIN', 'OPERATOR'] as const;

const changeRoleSchema = z.object({
  role: z.enum(MEMBERSHIP_ROLES, { message: 'Role is required' }),
});

type ChangeRoleFormData = z.infer<typeof changeRoleSchema>;

const REDIRECT_DELAY_MS = 1200;

export function ChangeMembershipRolePage() {
  const navigate = useNavigate();
  const { membershipId } = useParams({ strict: false }) as { membershipId: string };
  const changeRoleMutation = useChangeMembershipRole();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangeRoleFormData>({
    resolver: zodResolver(changeRoleSchema),
    defaultValues: { role: 'OPERATOR' },
  });

  const handleChangeRole = (data: ChangeRoleFormData) => {
    changeRoleMutation.mutate(
      { membershipId, request: { role: data.role } },
      {
        onSuccess: () => {
          setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Change Membership Role"
        description={`Update role for membership ${membershipId.slice(0, 8)}...`}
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
            <CardTitle>New Role</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(handleChangeRole)} className="space-y-4">
              <FormField label="Membership ID" htmlFor="membershipIdDisplay">
                <p className="mt-1 text-sm font-mono text-muted-foreground">{membershipId}</p>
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

              {changeRoleMutation.isError && (
                <p className="text-sm text-destructive">
                  Failed to change role. Please try again.
                </p>
              )}
              {changeRoleMutation.isSuccess && (
                <p className="text-sm text-green-600 dark:text-green-400">
                  Role changed successfully! Redirecting...
                </p>
              )}

              <div className="flex justify-end gap-3">
                <Button type="submit" disabled={changeRoleMutation.isPending}>
                  {changeRoleMutation.isPending ? 'Updating...' : 'Change Role'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
