import {
  createRootRoute,
  createRoute,
} from '@tanstack/react-router';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardLayout } from '@/features/shared/layout/DashboardLayout';
import { DashboardPage } from '@/features/shared/pages/DashboardPage';
import { OrganizationsListPage } from '@/features/organizations/pages/OrganizationsListPage';
import { OrganizationDetailPage } from '@/features/organizations/pages/OrganizationDetailPage';
import { CreateMerchantPage } from '@/features/organizations/pages/CreateMerchantPage';
import { CreateAgentPage } from '@/features/organizations/pages/CreateAgentPage';
import { PlayersListPage } from '@/features/players/pages/PlayersListPage';
import { CreatePlayerPage } from '@/features/players/pages/CreatePlayerPage';
import { CreateUserPage } from '@/features/users/pages/CreateUserPage';
import { AssignMembershipPage } from '@/features/memberships/pages/AssignMembershipPage';
import { ChangeMembershipRolePage } from '@/features/memberships/pages/ChangeMembershipRolePage';

const rootRoute = createRootRoute();

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const authenticatedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'authenticated',
  component: DashboardLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/',
  component: DashboardPage,
});

const organizationsListRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations',
  component: OrganizationsListPage,
});

const organizationDetailRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations/$organizationId',
  component: OrganizationDetailPage,
});

const createMerchantRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations/create-merchant',
  component: CreateMerchantPage,
});

const createAgentRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations/create-agent',
  component: CreateAgentPage,
});

const playersListRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/organizations/$organizationId/players',
  component: PlayersListPage,
});

const createPlayerRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/players/create',
  component: CreatePlayerPage,
});

const createUserRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/users/create',
  component: CreateUserPage,
});

const assignMembershipRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/memberships/assign',
  component: AssignMembershipPage,
});

const changeMembershipRoleRoute = createRoute({
  getParentRoute: () => authenticatedRoute,
  path: '/memberships/$membershipId/change-role',
  component: ChangeMembershipRolePage,
});

export const routeTree = rootRoute.addChildren([
  loginRoute,
  authenticatedRoute.addChildren([
    dashboardRoute,
    organizationsListRoute,
    organizationDetailRoute,
    createMerchantRoute,
    createAgentRoute,
    playersListRoute,
    createPlayerRoute,
    createUserRoute,
    assignMembershipRoute,
    changeMembershipRoleRoute,
  ]),
]);
