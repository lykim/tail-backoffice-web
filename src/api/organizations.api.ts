import { apiClient } from './client';

import type { Organization, CreateMerchantRequest, CreateMerchantResponse } from '@/types/organization.types';

export const organizationKeys = {
  all: ['organizations'] as const,
  lists: () => [...organizationKeys.all, 'list'] as const,
  details: () => [...organizationKeys.all, 'detail'] as const,
  detail: (id: string) => [...organizationKeys.details(), id] as const,
};

export const organizationsApi = {
  getById: async (id: string): Promise<Organization> => {
    const { data } = await apiClient.get<Organization>(`/organizations/${id}`);
    return data;
  },

  createMerchant: async (request: CreateMerchantRequest): Promise<CreateMerchantResponse> => {
    const { data } = await apiClient.post<CreateMerchantResponse>('/organizations/merchants', request);
    return data;
  },
};
