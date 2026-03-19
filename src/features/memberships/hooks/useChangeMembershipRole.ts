import { useMutation, useQueryClient } from '@tanstack/react-query';
import { membershipKeys, membershipsApi } from '@/api/memberships.api';

import type { ChangeMembershipRoleRequest } from '@/types/membership.types';

interface ChangeRoleParams {
  membershipId: string;
  request: ChangeMembershipRoleRequest;
}

export function useChangeMembershipRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ membershipId, request }: ChangeRoleParams) =>
      membershipsApi.changeRole(membershipId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: membershipKeys.all });
    },
  });
}
