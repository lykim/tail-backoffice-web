import { useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';

import type { CreateAgentRequest } from '@/types/organization.types';

export function useCreateAgent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAgentRequest) => organizationsApi.createAgent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
}
