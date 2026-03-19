import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { PageSkeleton } from '@/components/PageSkeleton';
import { CreateAgentForm } from '@/features/organizations/components/CreateAgentForm';
import { useCreateAgent } from '@/features/organizations/hooks/useCreateAgent';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

import type { CreateAgentFormData } from '@/features/organizations/components/CreateAgentForm';

const REDIRECT_DELAY_MS = 1200;

export function CreateAgentPage() {
  const navigate = useNavigate();
  const createMutation = useCreateAgent();
  const { data: orgsData, isLoading: orgsLoading } = useOrganizations();

  const handleSubmit = (data: CreateAgentFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setTimeout(() => navigate({ to: '/organizations' as string }), REDIRECT_DELAY_MS);
      },
    });
  };

  const errorMessage = createMutation.isError
    ? 'Failed to create agent. The code may already exist.'
    : null;

  if (orgsLoading) return <PageSkeleton />;

  const parentOrganizations = (orgsData?.organizations ?? [])
    .filter((org) => org.type === 'MERCHANT' || org.type === 'PLATFORM')
    .map((org) => ({ id: org.id, name: `${org.name} (${org.type})` }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Agent"
        description="Create a new agent organization under a merchant"
        backLink={
          <Link to="/organizations" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Organizations
          </Link>
        }
      />

      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Agent Details</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateAgentForm
              onSubmit={handleSubmit}
              isSubmitting={createMutation.isPending}
              error={errorMessage}
              parentOrganizations={parentOrganizations}
            />
            {createMutation.isSuccess && (
              <p className="mt-4 text-sm text-green-600 dark:text-green-400">
                Agent created successfully! Redirecting...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
