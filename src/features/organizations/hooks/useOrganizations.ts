import { useQuery } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';
import type { ViewOrganizationsParams } from '@/types/organization.types';

export function useOrganizations(params: ViewOrganizationsParams = {}) {
  return useQuery({
    queryKey: organizationKeys.list(params),
    queryFn: () => organizationsApi.list(params),
  });
}
