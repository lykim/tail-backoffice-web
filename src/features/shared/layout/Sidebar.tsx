import { Link, useLocation } from '@tanstack/react-router';
import { Home, Plus, LogOut } from 'lucide-react';
import { useAuth } from '@/features/auth/context/AuthContext';
import { PermissionGate } from '@/components/guards/PermissionGate';
import { cn } from '@/lib/utils';
import type { Permission } from '@/types/auth.types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  permission?: Permission;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: <Home className="h-5 w-5" /> },
  {
    label: 'Create Merchant',
    path: '/organizations/create-merchant',
    icon: <Plus className="h-5 w-5" />,
    permission: 'organization.create',
  },
];

export function Sidebar() {
  const location = useLocation();
  const { logout, memberships } = useAuth();

  const activeMembership = memberships[0];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold">Backoffice</h1>
        {activeMembership && (
          <p className="text-xs text-gray-400 mt-1">
            {activeMembership.organizationType} · {activeMembership.role}
          </p>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const content = (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                location.pathname === item.path
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );

          if (item.permission) {
            return (
              <PermissionGate key={item.path} permission={item.permission}>
                {content}
              </PermissionGate>
            );
          }

          return content;
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white w-full transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
