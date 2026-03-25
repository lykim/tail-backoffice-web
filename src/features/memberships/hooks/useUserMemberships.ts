import { useQuery } from '@tanstack/react-query';
import { membershipKeys, membershipsApi } from '@/api/memberships.api';

export function useUserMemberships(userId: string | null) {
  return useQuery({
    queryKey: membershipKeys.userMemberships(userId ?? ''),
    queryFn: () => membershipsApi.getUserMemberships(userId!),
    enabled: !!userId,
  });
}
