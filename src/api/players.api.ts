import { apiClient } from './client';

import type {
  Player,
  CreatePlayerRequest,
  CreatePlayerResponse,
  ChangePlayerStatusRequest,
  ChangePlayerStatusResponse,
  UpdatePlayerOperationalDataRequest,
  UpdatePlayerOperationalDataResponse,
} from '@/types/player.types';

export const playerKeys = {
  all: ['players'] as const,
  byOrganization: (organizationId: string) => [...playerKeys.all, 'organization', organizationId] as const,
};

export const playersApi = {
  listByOrganization: async (organizationId: string): Promise<Player[]> => {
    const { data } = await apiClient.get<Player[]>(`/organizations/${organizationId}/players`);
    return data;
  },

  create: async (request: CreatePlayerRequest): Promise<CreatePlayerResponse> => {
    const { data } = await apiClient.post<CreatePlayerResponse>('/players', request);
    return data;
  },

  changeStatus: async (playerId: string, request: ChangePlayerStatusRequest): Promise<ChangePlayerStatusResponse> => {
    const { data } = await apiClient.patch<ChangePlayerStatusResponse>(`/players/${playerId}/status`, request);
    return data;
  },

  updateOperationalData: async (playerId: string, request: UpdatePlayerOperationalDataRequest): Promise<UpdatePlayerOperationalDataResponse> => {
    const { data } = await apiClient.patch<UpdatePlayerOperationalDataResponse>(`/players/${playerId}`, request);
    return data;
  },
};
