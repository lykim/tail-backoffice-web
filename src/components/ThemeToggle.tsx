import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '@/features/shared/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  variant?: 'icon' | 'full';
  className?: string;
}

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  if (variant === 'icon') {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
        className={cn('h-9 w-9', className)}
        aria-label="Toggle theme"
      >
        {resolvedTheme === 'light' ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )}
      </Button>
    );
  }

  return (
    <div className={cn('flex items-center gap-1 rounded-lg bg-muted p-1', className)}>
      <ThemeOptionButton
        isActive={theme === 'light'}
        onClick={() => setTheme('light')}
        icon={<Sun className="h-4 w-4" />}
        label="Light"
      />
      <ThemeOptionButton
        isActive={theme === 'dark'}
        onClick={() => setTheme('dark')}
        icon={<Moon className="h-4 w-4" />}
        label="Dark"
      />
      <ThemeOptionButton
        isActive={theme === 'system'}
        onClick={() => setTheme('system')}
        icon={<Monitor className="h-4 w-4" />}
        label="System"
      />
    </div>
  );
}

interface ThemeOptionButtonProps {
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function ThemeOptionButton({ isActive, onClick, icon, label }: ThemeOptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
        isActive
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
      )}
      aria-label={`Switch to ${label} theme`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
