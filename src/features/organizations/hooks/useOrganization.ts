import { useQuery } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';

export function useOrganization(id: string) {
  return useQuery({
    queryKey: organizationKeys.detail(id),
    queryFn: () => organizationsApi.getById(id),
    enabled: !!id,
  });
}
