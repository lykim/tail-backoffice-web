import { useQuery } from '@tanstack/react-query';
import { auditKeys, auditApi } from '@/api/audit.api';

import type { ViewAuditTrailParams } from '@/types/audit.types';

export function useAuditTrail(params: ViewAuditTrailParams = {}) {
  return useQuery({
    queryKey: auditKeys.list(params),
    queryFn: () => auditApi.list(params),
  });
}
