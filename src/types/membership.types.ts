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
