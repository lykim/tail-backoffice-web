import { useMutation, useQueryClient } from '@tanstack/react-query';
import { membershipKeys, membershipsApi } from '@/api/memberships.api';

import type { AssignMembershipRequest } from '@/types/membership.types';

export function useAssignMembership() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignMembershipRequest) => membershipsApi.assign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: membershipKeys.all });
    },
  });
}
