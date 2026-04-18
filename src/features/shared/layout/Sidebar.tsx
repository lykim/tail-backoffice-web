import { Link, useLocation } from '@tanstack/react-router';
import { Home, Building2, Plus, UserPlus, Shield, ClipboardList, LogOut, X, PanelLeftClose, PanelLeft } from 'lucide-react';
import { useAuth } from '@/features/auth/context/AuthContext';
import { useSidebar } from '@/context/SidebarContext';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { cn } from '@/lib/utils';

import type { Permission } from '@/types/auth.types';
import type { OrganizationType } from '@/types/organization.types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  permission?: Permission;
  requiredOrgTypes?: OrganizationType[];
  separator?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: <Home className="h-5 w-5" /> },
  { label: 'Organizations', path: '/organizations', icon: <Building2 className="h-5 w-5" />, permission: 'organization.view' },
  {
    label: 'Create Merchant',
    path: '/organizations/create-merchant',
    icon: <Plus className="h-5 w-5" />,
    permission: 'organization.create',
    requiredOrgTypes: ['PLATFORM'],
  },
  {
    label: 'Create Agent',
    path: '/organizations/create-agent',
    icon: <Plus className="h-5 w-5" />,
    permission: 'organization.create',
    requiredOrgTypes: ['PLATFORM', 'MERCHANT'],
    separator: true,
  },
  {
    label: 'Create User',
    path: '/users/create',
    icon: <UserPlus className="h-5 w-5" />,
    permission: 'user.create',
  },
  {
    label: 'Assign Membership',
    path: '/memberships/assign',
    icon: <Shield className="h-5 w-5" />,
    permission: 'membership.create',
    requiredOrgTypes: ['PLATFORM'],
    separator: true,
  },
  {
    label: 'Audit Trail',
    path: '/audit-trail',
    icon: <ClipboardList className="h-5 w-5" />,
    permission: 'audit.view',
  },
];

export function Sidebar() {
  const location = useLocation();
  const { logout, memberships } = useAuth();
  const { isCollapsed, isMobileOpen, toggleCollapsed, setMobileOpen } = useSidebar();

  const activeMembership = memberships[0];

  const userOrgTypes = memberships.map((m) => m.organizationType);

  const hasRequiredOrgType = (requiredTypes?: OrganizationType[]): boolean => {
    if (!requiredTypes || requiredTypes.length === 0) return true;
    return requiredTypes.some((t) => userOrgTypes.includes(t));
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleCloseMobile = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={handleCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-200 lg:static lg:z-auto',
          isCollapsed ? 'lg:w-16' : 'lg:w-64',
          'w-64',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold truncate">Backoffice</h1>
              {activeMembership && (
                <p className="text-xs text-sidebar-muted mt-1 truncate">
                  {activeMembership.organizationType} · {activeMembership.role}
                </p>
              )}
            </div>
          )}
          <button
            onClick={handleCloseMobile}
            className="rounded-md p-1.5 text-sidebar-muted hover:text-sidebar-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            onClick={toggleCollapsed}
            className="hidden lg:flex rounded-md p-1.5 text-sidebar-muted hover:text-sidebar-foreground"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeft className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            if (!hasRequiredOrgType(item.requiredOrgTypes)) {
              return null;
            }

            const isActive = location.pathname === item.path;
            const link = (
              <>
                {item.separator && <div className="my-2 border-t border-sidebar-border" />}
                <Link
                  to={item.path}
                  onClick={handleNavClick}
                  className={cn(
                    'flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isCollapsed ? 'justify-center' : 'gap-3',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-foreground'
                      : 'text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground',
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  {item.icon}
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              </>
            );

            if (item.permission) {
              return (
                <PermissionGate key={item.path} permission={item.permission}>
                  {link}
                </PermissionGate>
              );
            }

            return <div key={item.path}>{link}</div>;
          })}
        </nav>

        <div className="p-2 border-t border-sidebar-border">
          <button
            onClick={logout}
            className={cn(
              'flex w-full items-center rounded-md px-3 py-2 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground',
              isCollapsed ? 'justify-center' : 'gap-3',
            )}
            title={isCollapsed ? 'Logout' : undefined}
          >
            <LogOut className="h-5 w-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
