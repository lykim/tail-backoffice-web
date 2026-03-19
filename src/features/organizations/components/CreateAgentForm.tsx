import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/FormField';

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
  parentOrganizations: Array<{ id: string; name: string }>;
}

export function CreateAgentForm({ onSubmit, isSubmitting, error, parentOrganizations }: CreateAgentFormProps) {
  const {
    register,
    handleSubmit,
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
        label="Parent Organization"
        htmlFor="parentOrganizationId"
        error={errors.parentOrganizationId?.message}
        required
      >
        <select
          id="parentOrganizationId"
          {...register('parentOrganizationId')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">Select parent organization</option>
          {parentOrganizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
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
