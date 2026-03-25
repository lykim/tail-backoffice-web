import { useQuery } from '@tanstack/react-query';
import { usersApi } from '@/api/users.api';

export function useSearchUsers(query: string, enabled = true) {
  return useQuery({
    queryKey: ['users', 'search', query],
    queryFn: () => usersApi.search({ q: query, limit: 20 }),
    enabled: enabled && query.length >= 3,
    staleTime: 30000,
  });
}
