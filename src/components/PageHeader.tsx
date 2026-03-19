import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  backLink?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, action, backLink, className }: PageHeaderProps) {
  return (
    <div className={cn('space-y-1', className)}>
      {backLink && <div className="mb-2">{backLink}</div>}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action && <div className="flex items-center gap-2">{action}</div>}
      </div>
    </div>
  );
}
