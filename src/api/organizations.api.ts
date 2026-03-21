import { apiClient } from './client';

import type {
  Organization,
  ViewOrganizationsParams,
  ViewOrganizationsResponse,
  ViewOrganizationHierarchyResponse,
  CreateMerchantRequest,
  CreateMerchantResponse,
  CreateAgentRequest,
  CreateAgentResponse,
  ChangeOrganizationStatusRequest,
  ChangeOrganizationStatusResponse,
} from '@/types/organization.types';

export const organizationKeys = {
  all: ['organizations'] as const,
  lists: () => [...organizationKeys.all, 'list'] as const,
  list: (params: ViewOrganizationsParams) => [...organizationKeys.lists(), params] as const,
  details: () => [...organizationKeys.all, 'detail'] as const,
  detail: (id: string) => [...organizationKeys.details(), id] as const,
  hierarchy: (rootId?: string) => [...organizationKeys.all, 'hierarchy', rootId ?? 'root'] as const,
};

export const organizationsApi = {
  list: async (params?: ViewOrganizationsParams): Promise<ViewOrganizationsResponse> => {
    const { data } = await apiClient.get<ViewOrganizationsResponse>('/organizations', { params });
    return data;
  },

  getById: async (id: string): Promise<Organization> => {
    const { data } = await apiClient.get<Organization>(`/organizations/${id}`);
    return data;
  },

  getHierarchy: async (rootId?: string): Promise<ViewOrganizationHierarchyResponse> => {
    const params = rootId ? { rootId } : {};
    const { data } = await apiClient.get<ViewOrganizationHierarchyResponse>('/organizations/hierarchy', { params });
    return data;
  },

  createMerchant: async (request: CreateMerchantRequest): Promise<CreateMerchantResponse> => {
    const { data } = await apiClient.post<CreateMerchantResponse>('/organizations/merchants', request);
    return data;
  },

  createAgent: async (request: CreateAgentRequest): Promise<CreateAgentResponse> => {
    const { data } = await apiClient.post<CreateAgentResponse>('/organizations/agents', request);
    return data;
  },

  changeStatus: async (id: string, request: ChangeOrganizationStatusRequest): Promise<ChangeOrganizationStatusResponse> => {
    const { data } = await apiClient.patch<ChangeOrganizationStatusResponse>(`/organizations/${id}/status`, request);
    return data;
  },
};
