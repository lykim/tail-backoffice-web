import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { FormField } from '@/components/FormField';
import { useCreateBackofficeUser } from '@/features/users/hooks/useCreateBackofficeUser';

const createUserSchema = z.object({
  username: z.string().min(1, 'Username is required').max(50, 'Username is too long'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100, 'Password is too long'),
  status: z.enum(['ACTIVE', 'DISABLED']),
});

type CreateUserFormData = z.infer<typeof createUserSchema>;

const REDIRECT_DELAY_MS = 1200;

export function CreateUserPage() {
  const navigate = useNavigate();
  const createMutation = useCreateBackofficeUser();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { username: '', password: '', status: 'ACTIVE' },
  });

  const handleCreate = (data: CreateUserFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create User"
        description="Create a new backoffice user account"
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
            <CardTitle>User Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <FormField label="Username" htmlFor="username" error={errors.username?.message} required>
                <Input id="username" type="text" placeholder="e.g., john.doe" {...register('username')} />
              </FormField>
              <FormField label="Password" htmlFor="password" error={errors.password?.message} required>
                <Input id="password" type="password" placeholder="Minimum 6 characters" {...register('password')} />
              </FormField>
              <FormField label="Status" htmlFor="status" error={errors.status?.message} required>
                <select
                  id="status"
                  {...register('status')}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="DISABLED">Disabled</option>
                </select>
              </FormField>
              {createMutation.isError && (
                <p className="text-sm text-destructive">Failed to create user. Username may already exist.</p>
              )}
              {createMutation.isSuccess && (
                <p className="text-sm text-green-600 dark:text-green-400">User created successfully! Redirecting...</p>
              )}
              <div className="flex justify-end gap-3">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Creating...' : 'Create User'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
