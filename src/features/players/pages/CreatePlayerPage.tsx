import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { PageSkeleton } from '@/components/PageSkeleton';
import { CreatePlayerForm } from '@/features/players/components/CreatePlayerForm';
import { useCreatePlayer } from '@/features/players/hooks/useCreatePlayer';
import { useOrganizations } from '@/features/organizations/hooks/useOrganizations';

import type { CreatePlayerFormData } from '@/features/players/components/CreatePlayerForm';

const REDIRECT_DELAY_MS = 1200;

export function CreatePlayerPage() {
  const navigate = useNavigate();
  const createMutation = useCreatePlayer();
  const { data: orgsData, isLoading: orgsLoading } = useOrganizations();

  const handleSubmit = (data: CreatePlayerFormData) => {
    createMutation.mutate(
      {
        username: data.username,
        code: data.code,
        displayName: data.displayName,
        registeredOrganizationId: data.registeredOrganizationId,
        parentAgentOrganizationId: data.parentAgentOrganizationId || null,
      },
      {
        onSuccess: () => {
          setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
        },
      },
    );
  };

  const errorMessage = createMutation.isError
    ? 'Failed to create player. Please check the data and try again.'
    : null;

  if (orgsLoading) return <PageSkeleton />;

  const allOrgs = orgsData?.organizations ?? [];
  const organizations = allOrgs
    .filter((org) => org.type === 'MERCHANT')
    .map((org) => ({ id: org.id, name: org.name }));
  const agents = allOrgs
    .filter((org) => org.type === 'AGENT')
    .map((org) => ({ id: org.id, name: org.name }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Player"
        description="Register a new player in the system"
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
            <CardTitle>Player Details</CardTitle>
          </CardHeader>
          <CardContent>
            <CreatePlayerForm
              onSubmit={handleSubmit}
              isSubmitting={createMutation.isPending}
              error={errorMessage}
              organizations={organizations}
              agents={agents}
            />
            {createMutation.isSuccess && (
              <p className="mt-4 text-sm text-green-600 dark:text-green-400">
                Player created successfully! Redirecting...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
