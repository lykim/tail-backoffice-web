export type MembershipStatus = 'ACTIVE' | 'INACTIVE';

export interface AssignMembershipRequest {
  userId: string;
  organizationId: string;
  role: string;
  status: MembershipStatus;
}

export interface AssignMembershipResponse {
  membershipId: string;
  userId: string;
  organizationId: string;
  role: string;
  status: string;
}

export interface ChangeMembershipRoleRequest {
  role: string;
}

export interface ChangeMembershipRoleResponse {
  membershipId: string;
  userId: string;
  organizationId: string;
  role: string;
}

export interface UserMembershipItem {
  organizationId: string;
  organizationName: string;
  organizationCode: string;
  organizationType: string;
  role: string;
  status: string;
}

export interface ViewUserMembershipsResponse {
  items: UserMembershipItem[];
}

export interface ReplaceUserMembershipsRequest {
  memberships: ReplaceUserMembershipEntry[];
}

export interface ReplaceUserMembershipEntry {
  organizationId: string;
  role: string;
  status: string;
}

export interface ReplaceUserMembershipsResponse {
  totalAssigned: number;
  assignedOrganizationIds: string[];
}
