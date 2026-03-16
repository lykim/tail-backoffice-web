import {
  createRootRoute,
  createRoute,
} from '@tanstack/react-router';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardLayout } from '@/features/shared/layout/DashboardLayout';
import { DashboardPage } from '@/features/shared/pages/DashboardPage';
import { OrganizationDetailPage } from '@/features/organizations/pages/OrganizationDetailPage';
import { CreateMerchantPage } from '@/features/organizations/pages/CreateMerchantPage';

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

export const routeTree = rootRoute.addChildren([
  loginRoute,
  authenticatedRoute.addChildren([
    dashboardRoute,
    organizationDetailRoute,
    createMerchantRoute,
  ]),
]);
