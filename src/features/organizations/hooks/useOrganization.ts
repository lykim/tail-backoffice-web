import { useQuery } from '@tanstack/react-query';
import { organizationsApi } from '@/api/organizations.api';

export function useOrganization(id: string) {
  return useQuery({
    queryKey: ['organization', id],
    queryFn: () => organizationsApi.getById(id),
    enabled: !!id,
  });
}
