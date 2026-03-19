import { cn } from '@/lib/utils';

type StatusVariant = 'active' | 'inactive' | 'pending' | 'info' | 'neutral';

interface StatusBadgeProps {
  status: string;
  variant?: StatusVariant;
  className?: string;
}

const STATUS_VARIANT_MAP: Record<string, StatusVariant> = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'inactive',
  PENDING: 'pending',
  ENABLED: 'active',
  DISABLED: 'inactive',
};

const VARIANT_STYLES: Record<StatusVariant, string> = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  inactive: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
};

function resolveVariant(status: string, variant?: StatusVariant): StatusVariant {
  if (variant) return variant;
  return STATUS_VARIANT_MAP[status.toUpperCase()] ?? 'neutral';
}

export function StatusBadge({ status, variant, className }: StatusBadgeProps) {
  const resolved = resolveVariant(status, variant);

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        VARIANT_STYLES[resolved],
        className,
      )}
    >
      {status}
    </span>
  );
}
