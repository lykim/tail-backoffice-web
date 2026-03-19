import { apiClient } from './client';

import type {
  CreateBackofficeUserRequest,
  CreateBackofficeUserResponse,
} from '@/types/user.types';

export const userKeys = {
  all: ['users'] as const,
};

export const usersApi = {
  create: async (request: CreateBackofficeUserRequest): Promise<CreateBackofficeUserResponse> => {
    const { data } = await apiClient.post<CreateBackofficeUserResponse>('/users', request);
    return data;
  },
};
