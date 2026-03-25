export type UserStatus = 'ACTIVE' | 'DISABLED';

export type MembershipRoleType = 'OWNER' | 'ADMIN' | 'OPERATOR';

export interface MembershipAssignmentRequest {
  organizationId: string;
  role: MembershipRoleType;
}

export interface CreateBackofficeUserRequest {
  username: string;
  password: string;
  status: UserStatus;
  memberships: MembershipAssignmentRequest[];
}

export interface CreatedMembershipResponse {
  membershipId: string;
  organizationId: string;
  role: string;
}

export interface CreateBackofficeUserResponse {
  userId: string;
  username: string;
  status: UserStatus;
  memberships: CreatedMembershipResponse[];
}

export interface AssignableOrganization {
  id: string;
  name: string;
  code: string;
  type: 'MERCHANT' | 'AGENT';
  parentName: string | null;
}

export interface AssignableOrganizationsResponse {
  items: AssignableOrganization[];
  page: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
  allowedTypes: string[];
}

export interface AssignableOrganizationsParams {
  page?: number;
  size?: number;
  search?: string;
  type?: string;
  sortBy?: string;
  sortDir?: string;
}

export interface SearchUsersParams {
  q: string;
  limit?: number;
}

export interface UserSearchItem {
  id: string;
  username: string;
}

export interface SearchUsersResponse {
  items: UserSearchItem[];
}
