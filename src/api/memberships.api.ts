import { apiClient } from './client';

import type {
  AssignMembershipRequest,
  AssignMembershipResponse,
  ChangeMembershipRoleRequest,
  ChangeMembershipRoleResponse,
  ReplaceUserMembershipsRequest,
  ReplaceUserMembershipsResponse,
  ViewUserMembershipsResponse,
} from '@/types/membership.types';

export const membershipKeys = {
  all: ['memberships'] as const,
  userMemberships: (userId: string) => [...membershipKeys.all, 'user', userId] as const,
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

  getUserMemberships: async (userId: string): Promise<ViewUserMembershipsResponse> => {
    const { data } = await apiClient.get<ViewUserMembershipsResponse>('/memberships', { params: { userId } });
    return data;
  },

  replaceUserMemberships: async (userId: string, request: ReplaceUserMembershipsRequest): Promise<ReplaceUserMembershipsResponse> => {
    const { data } = await apiClient.put<ReplaceUserMembershipsResponse>(`/memberships/user/${userId}`, request);
    return data;
  },
};
