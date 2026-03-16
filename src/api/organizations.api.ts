import apiClient from './client';
import type { Organization, CreateMerchantRequest, CreateMerchantResponse } from '@/types/organization.types';

export const organizationsApi = {
  getById: async (id: string): Promise<Organization> => {
    const response = await apiClient.get<Organization>(`/organizations/${id}`);
    return response.data;
  },

  createMerchant: async (data: CreateMerchantRequest): Promise<CreateMerchantResponse> => {
    const response = await apiClient.post<CreateMerchantResponse>('/organizations/merchants', data);
    return response.data;
  },
};
