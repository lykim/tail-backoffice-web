import { useQuery } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';

export function useOrganizations() {
  return useQuery({
    queryKey: organizationKeys.lists(),
    queryFn: () => organizationsApi.list(),
  });
}
