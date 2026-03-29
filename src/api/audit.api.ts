import { apiClient } from './client';

import type { ViewAuditTrailParams, ViewAuditTrailResponse } from '@/types/audit.types';

export const auditKeys = {
  all: ['audit'] as const,
  lists: () => [...auditKeys.all, 'list'] as const,
  list: (params: ViewAuditTrailParams) => [...auditKeys.lists(), params] as const,
};

export const auditApi = {
  list: async (params?: ViewAuditTrailParams): Promise<ViewAuditTrailResponse> => {
    const { data } = await apiClient.get<ViewAuditTrailResponse>('/audit-trail', { params });
    return data;
  },
};
