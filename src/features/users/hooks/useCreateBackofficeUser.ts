import { useMutation, useQueryClient } from '@tanstack/react-query';
import { userKeys, usersApi } from '@/api/users.api';

import type { CreateBackofficeUserRequest } from '@/types/user.types';

export function useCreateBackofficeUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBackofficeUserRequest) => usersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
