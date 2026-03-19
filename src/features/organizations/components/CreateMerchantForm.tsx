import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/FormField';

const createMerchantSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  code: z
    .string()
    .min(1, 'Code is required')
    .max(20, 'Code is too long')
    .regex(/^[A-Z0-9-]+$/, 'Code must be uppercase letters, numbers, and hyphens only'),
});

export type CreateMerchantFormData = z.infer<typeof createMerchantSchema>;

interface CreateMerchantFormProps {
  onSubmit: (data: CreateMerchantFormData) => void;
  isSubmitting: boolean;
  error?: string | null;
}

export function CreateMerchantForm({ onSubmit, isSubmitting, error }: CreateMerchantFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateMerchantFormData>({
    resolver: zodResolver(createMerchantSchema),
    defaultValues: { name: '', code: '' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField
        label="Organization Name"
        htmlFor="name"
        error={errors.name?.message}
        required
      >
        <Input
          id="name"
          type="text"
          placeholder="e.g., Merchant Alpha"
          {...register('name')}
        />
      </FormField>
      <FormField
        label="Organization Code"
        htmlFor="code"
        error={errors.code?.message}
        required
      >
        <Input
          id="code"
          type="text"
          placeholder="e.g., MCH-ALPHA"
          {...register('code')}
        />
      </FormField>
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Merchant'}
        </Button>
      </div>
    </form>
  );
}
