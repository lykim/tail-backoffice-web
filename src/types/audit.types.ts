import type { PageMetadata, SortDirection } from '@/types/organization.types';

export type AuditAction = 'CREATED' | 'UPDATED' | 'DELETED' | 'REPLACED';
export type AuditTargetType = 'ORGANIZATION' | 'USER' | 'MEMBERSHIP' | 'PLAYER' | 'USER_MEMBERSHIPS';
export type AuditSortField = 'TIMESTAMP' | 'ACTION' | 'TARGET_TYPE';

export interface AuditActor {
  userId: string;
  username: string;
  organizationType: string;
  organizationId: string;
  role: string;
}

export interface AuditEvent {
  timestamp: string;
  action: AuditAction;
  targetType: AuditTargetType;
  targetId: string;
  actor: AuditActor;
  before: unknown;
  after: unknown;
}

export interface ViewAuditTrailParams {
  page?: number;
  size?: number;
  action?: AuditAction;
  targetType?: AuditTargetType;
  targetId?: string;
  actorUsername?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: AuditSortField;
  sortDir?: SortDirection;
}

export interface ViewAuditTrailResponse {
  items: AuditEvent[];
  page: PageMetadata;
}
