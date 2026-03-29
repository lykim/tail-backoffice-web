import { useState } from 'react';
import { Search } from 'lucide-react';

import type { AuditAction, AuditTargetType, ViewAuditTrailParams } from '@/types/audit.types';

const ACTION_OPTIONS: AuditAction[] = ['CREATED', 'UPDATED', 'DELETED', 'REPLACED'];
const TARGET_TYPE_OPTIONS: AuditTargetType[] = ['ORGANIZATION', 'USER', 'MEMBERSHIP', 'PLAYER', 'USER_MEMBERSHIPS'];

const TARGET_TYPE_LABELS: Record<AuditTargetType, string> = {
  ORGANIZATION: 'Organization',
  USER: 'User',
  MEMBERSHIP: 'Membership',
  PLAYER: 'Player',
  USER_MEMBERSHIPS: 'User Memberships',
};

interface AuditTrailFiltersProps {
  params: ViewAuditTrailParams;
  onParamsChange: (params: ViewAuditTrailParams) => void;
  onSearch?: () => void;
}

export function AuditTrailFilters({ params, onParamsChange, onSearch }: AuditTrailFiltersProps) {
  const [usernameInput, setUsernameInput] = useState(params.actorUsername ?? '');

  const handleUsernameSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newUsername = usernameInput.trim() || undefined;
    onParamsChange({ ...params, actorUsername: newUsername, page: 1 });
    // Always trigger search callback to force refetch even if params unchanged
    onSearch?.();
  };

  const handleActionChange = (value: string) => {
    onParamsChange({ ...params, action: (value || undefined) as AuditAction | undefined, page: 1 });
  };

  const handleTargetTypeChange = (value: string) => {
    onParamsChange({ ...params, targetType: (value || undefined) as AuditTargetType | undefined, page: 1 });
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <form onSubmit={handleUsernameSearch} className="flex gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by username..."
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            className="pl-9 pr-4 py-2 border rounded-md bg-background text-sm w-56 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 cursor-pointer transition-colors"
        >
          Search
        </button>
      </form>

      <select
        value={params.action ?? ''}
        onChange={(e) => handleActionChange(e.target.value)}
        className="px-3 py-2 border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
      >
        <option value="">All Actions</option>
        {ACTION_OPTIONS.map((action) => (
          <option key={action} value={action}>{action}</option>
        ))}
      </select>

      <select
        value={params.targetType ?? ''}
        onChange={(e) => handleTargetTypeChange(e.target.value)}
        className="px-3 py-2 border rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
      >
        <option value="">All Target Types</option>
        {TARGET_TYPE_OPTIONS.map((type) => (
          <option key={type} value={type}>{TARGET_TYPE_LABELS[type]}</option>
        ))}
      </select>
    </div>
  );
}
