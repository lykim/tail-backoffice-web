import { useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';

import type { CreateMerchantRequest } from '@/types/organization.types';

export function useCreateMerchant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMerchantRequest) => organizationsApi.createMerchant(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
}
