import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/FormField';

const createPlayerSchema = z.object({
  username: z.string().min(1, 'Username is required').max(50, 'Username is too long'),
  code: z.string().min(1, 'Code is required').max(30, 'Code is too long'),
  displayName: z.string().min(1, 'Display name is required').max(100, 'Display name is too long'),
  registeredOrganizationId: z.string().min(1, 'Organization is required'),
  parentAgentOrganizationId: z.string().optional(),
});

export type CreatePlayerFormData = z.infer<typeof createPlayerSchema>;

interface CreatePlayerFormProps {
  onSubmit: (data: CreatePlayerFormData) => void;
  isSubmitting: boolean;
  error?: string | null;
  organizations: Array<{ id: string; name: string }>;
  agents: Array<{ id: string; name: string }>;
}

export function CreatePlayerForm({ onSubmit, isSubmitting, error, organizations, agents }: CreatePlayerFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePlayerFormData>({
    resolver: zodResolver(createPlayerSchema),
    defaultValues: { username: '', code: '', displayName: '', registeredOrganizationId: '', parentAgentOrganizationId: '' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField label="Username" htmlFor="username" error={errors.username?.message} required>
        <Input id="username" type="text" placeholder="e.g., player001" {...register('username')} />
      </FormField>
      <FormField label="Code" htmlFor="code" error={errors.code?.message} required>
        <Input id="code" type="text" placeholder="e.g., PLR-001" {...register('code')} />
      </FormField>
      <FormField label="Display Name" htmlFor="displayName" error={errors.displayName?.message} required>
        <Input id="displayName" type="text" placeholder="e.g., Player One" {...register('displayName')} />
      </FormField>
      <FormField label="Registered Organization" htmlFor="registeredOrganizationId" error={errors.registeredOrganizationId?.message} required>
        <select
          id="registeredOrganizationId"
          {...register('registeredOrganizationId')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">Select organization</option>
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>{org.name}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Parent Agent (Optional)" htmlFor="parentAgentOrganizationId" error={errors.parentAgentOrganizationId?.message}>
        <select
          id="parentAgentOrganizationId"
          {...register('parentAgentOrganizationId')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">None</option>
          {agents.map((org) => (
            <option key={org.id} value={org.id}>{org.name}</option>
          ))}
        </select>
      </FormField>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Player'}
        </Button>
      </div>
    </form>
  );
}
