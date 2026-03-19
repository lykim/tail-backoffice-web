import { useQuery } from '@tanstack/react-query';
import { playerKeys, playersApi } from '@/api/players.api';

export function usePlayersByOrganization(organizationId: string) {
  return useQuery({
    queryKey: playerKeys.byOrganization(organizationId),
    queryFn: () => playersApi.listByOrganization(organizationId),
    enabled: !!organizationId,
  });
}
