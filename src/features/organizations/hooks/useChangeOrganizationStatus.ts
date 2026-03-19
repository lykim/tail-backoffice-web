import { useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationKeys, organizationsApi } from '@/api/organizations.api';

import type { ChangeOrganizationStatusRequest } from '@/types/organization.types';

interface ChangeStatusParams {
  organizationId: string;
  request: ChangeOrganizationStatusRequest;
}

export function useChangeOrganizationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ organizationId, request }: ChangeStatusParams) =>
      organizationsApi.changeStatus(organizationId, request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: organizationKeys.detail(variables.organizationId) });
      queryClient.invalidateQueries({ queryKey: organizationKeys.lists() });
    },
  });
}
