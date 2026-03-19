import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/PageHeader';
import { CreateMerchantForm } from '@/features/organizations/components/CreateMerchantForm';
import { useCreateMerchant } from '@/features/organizations/hooks/useCreateMerchant';

import type { CreateMerchantFormData } from '@/features/organizations/components/CreateMerchantForm';

const REDIRECT_DELAY_MS = 1200;

export function CreateMerchantPage() {
  const navigate = useNavigate();
  const createMutation = useCreateMerchant();

  const handleSubmit = (data: CreateMerchantFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setTimeout(() => navigate({ to: '/' }), REDIRECT_DELAY_MS);
      },
    });
  };

  const errorMessage = createMutation.isError
    ? 'Failed to create merchant. The code may already exist.'
    : null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Merchant"
        description="Create a new merchant organization"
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
            <CardTitle>Merchant Details</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateMerchantForm
              onSubmit={handleSubmit}
              isSubmitting={createMutation.isPending}
              error={errorMessage}
            />
            {createMutation.isSuccess && (
              <p className="mt-4 text-sm text-green-600 dark:text-green-400">
                Merchant created successfully! Redirecting...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
