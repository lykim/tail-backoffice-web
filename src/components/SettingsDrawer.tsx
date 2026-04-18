import { X, Globe, Palette } from 'lucide-react';
import { useTimezone } from '@/context/TimezoneContext';
import { useTheme } from '@/features/shared/context/ThemeContext';
import { TIMEZONE_OPTIONS, type TimezoneValue } from '@/lib/timezone';
import { cn } from '@/lib/utils';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDrawer({ isOpen, onClose }: SettingsDrawerProps) {
  const { timezone, setTimezone } = useTimezone();
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background border-l shadow-xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Settings</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Timezone Section */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <span>Timezone</span>
            </div>
            <p className="text-xs text-muted-foreground">
              All timestamps will be displayed in the selected timezone.
            </p>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value as TimezoneValue)}
              className="w-full px-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {TIMEZONE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </section>

          {/* Theme Section */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Palette className="h-4 w-4 text-muted-foreground" />
              <span>Appearance</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Choose your preferred color theme.
            </p>
            <div className="grid grid-cols-3 gap-2">
              <ThemeButton
                label="Light"
                isActive={theme === 'light'}
                onClick={() => setTheme('light')}
              />
              <ThemeButton
                label="Dark"
                isActive={theme === 'dark'}
                onClick={() => setTheme('dark')}
              />
              <ThemeButton
                label="System"
                isActive={theme === 'system'}
                onClick={() => setTheme('system')}
              />
            </div>
          </section>
        </div>

        <div className="p-4 border-t text-xs text-muted-foreground text-center">
          Settings are saved automatically
        </div>
      </div>
    </>
  );
}

interface ThemeButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function ThemeButton({ label, isActive, onClick }: ThemeButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-2 text-sm font-medium rounded-md border transition-colors cursor-pointer',
        isActive
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-background text-foreground border-border hover:bg-muted'
      )}
    >
      {label}
    </button>
  );
}
