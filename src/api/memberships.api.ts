import { apiClient } from './client';

import type {
  AssignMembershipRequest,
  AssignMembershipResponse,
  ChangeMembershipRoleRequest,
  ChangeMembershipRoleResponse,
} from '@/types/membership.types';

export const membershipKeys = {
  all: ['memberships'] as const,
};

export const membershipsApi = {
  assign: async (request: AssignMembershipRequest): Promise<AssignMembershipResponse> => {
    const { data } = await apiClient.post<AssignMembershipResponse>('/memberships', request);
    return data;
  },

  changeRole: async (membershipId: string, request: ChangeMembershipRoleRequest): Promise<ChangeMembershipRoleResponse> => {
    const { data } = await apiClient.patch<ChangeMembershipRoleResponse>(`/memberships/${membershipId}/role`, request);
    return data;
  },
};
