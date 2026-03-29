import { Link, useLocation } from '@tanstack/react-router';
import { Home, Building2, Plus, UserPlus, Shield, ClipboardList, LogOut, X } from 'lucide-react';
import { useAuth } from '@/features/auth/context/AuthContext';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { ThemeToggle } from '@/components/ThemeToggle';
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

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { logout, memberships } = useAuth();

  const activeMembership = memberships[0];

  const userOrgTypes = memberships.map((m) => m.organizationType);

  const hasRequiredOrgType = (requiredTypes?: OrganizationType[]): boolean => {
    if (!requiredTypes || requiredTypes.length === 0) return true;
    return requiredTypes.some((t) => userOrgTypes.includes(t));
  };

  const handleNavClick = () => {
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div>
            <h1 className="text-xl font-bold">Backoffice</h1>
            {activeMembership && (
              <p className="text-xs text-sidebar-muted mt-1">
                {activeMembership.organizationType} · {activeMembership.role}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-sidebar-muted hover:text-sidebar-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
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
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-foreground'
                      : 'text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground',
                  )}
                >
                  {item.icon}
                  {item.label}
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

        <div className="p-4 space-y-3 border-t border-sidebar-border">
          <ThemeToggle variant="full" />
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
