import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCreateMerchant } from '@/features/organizations/hooks/useCreateMerchant';

const createMerchantSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  code: z
    .string()
    .min(1, 'Code is required')
    .max(20, 'Code is too long')
    .regex(/^[A-Z0-9-]+$/, 'Code must be uppercase letters, numbers, and hyphens only'),
});

type CreateMerchantFormData = z.infer<typeof createMerchantSchema>;

interface CreateMerchantFormProps {
  onSuccess?: () => void;
}

export function CreateMerchantForm({ onSuccess }: CreateMerchantFormProps) {
  const createMutation = useCreateMerchant();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateMerchantFormData>({
    resolver: zodResolver(createMerchantSchema),
  });

  const onSubmit = (data: CreateMerchantFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Merchant Organization</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Organization Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="e.g., Merchant Alpha"
              {...register('name')}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="code">Organization Code</Label>
            <Input
              id="code"
              type="text"
              placeholder="e.g., MCH-ALPHA"
              {...register('code')}
            />
            {errors.code && <p className="text-sm text-red-500">{errors.code.message}</p>}
          </div>
          {createMutation.isError && (
            <p className="text-sm text-red-500">
              Failed to create merchant. The code may already exist.
            </p>
          )}
          {createMutation.isSuccess && (
            <p className="text-sm text-green-600">Merchant created successfully!</p>
          )}
          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? 'Creating...' : 'Create Merchant'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
