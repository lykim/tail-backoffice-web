# Forms (React Hook Form + Zod)

## Schema-First Approach

Define Zod schema first, derive TypeScript type from it:

```typescript
export const createPlayerSchema = z.object({
  username: z.string().min(1, 'Username is required').max(50),
  displayName: z.string().min(1, 'Display name is required').max(100),
  organizationId: z.string().uuid('Invalid organization'),
});

export type CreatePlayerFormData = z.infer<typeof createPlayerSchema>;
```

### Schema Location
- Feature-specific schemas → `features/{feature}/components/` alongside the form
- Shared validation patterns → `src/lib/validation.ts`

## Form Component Pattern

```typescript
interface CreatePlayerFormProps {
  onSubmit: (data: CreatePlayerFormData) => void;
  isSubmitting: boolean;
}

export function CreatePlayerForm({ onSubmit, isSubmitting }: CreatePlayerFormProps) {
  const form = useForm<CreatePlayerFormData>({
    resolver: zodResolver(createPlayerSchema),
    defaultValues: { username: '', displayName: '', organizationId: '' },
  });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FormField label="Username" error={form.formState.errors.username?.message} required>
        <Input {...form.register('username')} />
      </FormField>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Create Player'}
      </Button>
    </form>
  );
}
```

### Rules
- Form component receives `onSubmit` and `isSubmitting` as props — mutation logic stays in the page
- Use `<FormField>` composite component for label + input + error consistency
- Always set `defaultValues`
- Disable submit button while submitting
- Reset form on success when appropriate: `form.reset()`

## Page ↔ Form Separation

```typescript
// Page handles mutation
export function CreatePlayerPage() {
  const mutation = useCreatePlayer();
  const navigate = useNavigate();

  const handleSubmit = (data: CreatePlayerFormData) => {
    mutation.mutate(data, {
      onSuccess: () => navigate({ to: '/players' }),
    });
  };

  return <CreatePlayerForm onSubmit={handleSubmit} isSubmitting={mutation.isPending} />;
}
```

## Edit Forms

- Pre-fill `defaultValues` from query data
- Use `form.reset(data)` when query data arrives
- Compare before submit to avoid unnecessary API calls
