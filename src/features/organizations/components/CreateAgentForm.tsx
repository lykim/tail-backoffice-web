import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/FormField';
import { ParentMerchantSelector } from './ParentMerchantSelector';

const createAgentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  code: z
    .string()
    .min(1, 'Code is required')
    .max(20, 'Code is too long')
    .regex(/^[A-Z0-9-]+$/, 'Code must be uppercase letters, numbers, and hyphens only'),
  parentOrganizationId: z.string().min(1, 'Parent organization is required'),
});

export type CreateAgentFormData = z.infer<typeof createAgentSchema>;

interface CreateAgentFormProps {
  onSubmit: (data: CreateAgentFormData) => void;
  isSubmitting: boolean;
  error?: string | null;
}

export function CreateAgentForm({ onSubmit, isSubmitting, error }: CreateAgentFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateAgentFormData>({
    resolver: zodResolver(createAgentSchema),
    defaultValues: { name: '', code: '', parentOrganizationId: '' },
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
          placeholder="e.g., Agent One"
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
          placeholder="e.g., AGT-ONE"
          {...register('code')}
        />
      </FormField>
      <FormField
        label="Parent Merchant"
        htmlFor="parentOrganizationId"
        required
      >
        <Controller
          name="parentOrganizationId"
          control={control}
          render={({ field }) => (
            <ParentMerchantSelector
              value={field.value}
              onChange={field.onChange}
              error={errors.parentOrganizationId?.message}
            />
          )}
        />
      </FormField>
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Agent'}
        </Button>
      </div>
    </form>
  );
}
