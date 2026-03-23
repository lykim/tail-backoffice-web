import { apiClient } from './client';

import type {
  AssignableOrganizationsParams,
  AssignableOrganizationsResponse,
  CreateBackofficeUserRequest,
  CreateBackofficeUserResponse,
} from '@/types/user.types';

export const userKeys = {
  all: ['users'] as const,
  assignableOrganizations: (params: AssignableOrganizationsParams) =>
    ['users', 'assignable-organizations', params] as const,
};

export const usersApi = {
  create: async (request: CreateBackofficeUserRequest): Promise<CreateBackofficeUserResponse> => {
    const { data } = await apiClient.post<CreateBackofficeUserResponse>('/users', request);
    return data;
  },
  listAssignableOrganizations: async (
    params: AssignableOrganizationsParams,
  ): Promise<AssignableOrganizationsResponse> => {
    const { data } = await apiClient.get<AssignableOrganizationsResponse>(
      '/users/assignable-organizations',
      { params },
    );
    return data;
  },
};
