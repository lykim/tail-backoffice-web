import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { userKeys, usersApi } from '@/api/users.api';

import type { AssignableOrganizationsParams } from '@/types/user.types';

export function useAssignableOrganizations(params: AssignableOrganizationsParams) {
  return useQuery({
    queryKey: userKeys.assignableOrganizations(params),
    queryFn: () => usersApi.listAssignableOrganizations(params),
    placeholderData: keepPreviousData,
  });
}
