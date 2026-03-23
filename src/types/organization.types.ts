export type OrganizationType = 'PLATFORM' | 'MERCHANT' | 'AGENT';
export type OrganizationStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
export type OrganizationSortField = 'name' | 'code' | 'type' | 'status';
export type SortDirection = 'asc' | 'desc';

export interface Organization {
  id: string;
  type: OrganizationType;
  parentId: string | null;
  name: string;
  code: string;
  status: OrganizationStatus;
}

export interface OrganizationNode extends Organization {
  children: OrganizationNode[];
}

export interface PageMetadata {
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ViewOrganizationsParams {
  page?: number;
  size?: number;
  search?: string;
  type?: OrganizationType;
  status?: OrganizationStatus;
  parentId?: string;
  sortBy?: OrganizationSortField;
  sortDir?: SortDirection;
}

export interface ViewOrganizationsResponse {
  items: Organization[];
  page: PageMetadata;
  allowedTypes: OrganizationType[];
}

export interface ViewOrganizationHierarchyResponse {
  nodes: OrganizationNode[];
}

export interface CreateMerchantRequest {
  name: string;
  code: string;
}

export interface CreateMerchantResponse {
  organizationId: string;
}

export interface CreateAgentRequest {
  name: string;
  code: string;
  parentOrganizationId: string;
}

export interface CreateAgentResponse {
  organizationId: string;
}

export interface ChangeOrganizationStatusRequest {
  status: OrganizationStatus;
}

export interface ChangeOrganizationStatusResponse {
  organizationId: string;
  status: OrganizationStatus;
}
