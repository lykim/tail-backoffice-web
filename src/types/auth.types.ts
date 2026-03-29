import type { OrganizationType } from '@/types/organization.types';

export type Permission =
  | 'organization.view'
  | 'organization.create'
  | 'organization.update'
  | 'organization.activate'
  | 'organization.deactivate'
  | 'membership.view'
  | 'membership.create'
  | 'membership.update'
  | 'membership.remove'
  | 'membership.assign_admin'
  | 'membership.assign_operator'
  | 'user.view'
  | 'user.create'
  | 'user.update'
  | 'player.view'
  | 'player.create'
  | 'player.update'
  | 'player.activate'
  | 'player.deactivate'
  | 'audit.view';

export type MembershipRole = 'OWNER' | 'ADMIN' | 'OPERATOR';

export interface Membership {
  organizationId: string;
  organizationType: OrganizationType;
  role: MembershipRole;
  permissions: Permission[];
}

export interface AuthenticatedUser {
  userId: string;
  username: string;
  memberships: Membership[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  memberships: Membership[];
}
