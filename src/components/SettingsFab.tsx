import { useState } from 'react';
import { Settings } from 'lucide-react';
import { SettingsDrawer } from './SettingsDrawer';
import { cn } from '@/lib/utils';

export function SettingsFab() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 z-30',
          'flex items-center justify-center',
          'h-12 w-12 rounded-full',
          'bg-primary text-primary-foreground',
          'shadow-lg hover:shadow-xl',
          'hover:scale-105 active:scale-95',
          'transition-all duration-200',
          'cursor-pointer'
        )}
        aria-label="Open settings"
        title="Settings"
      >
        <Settings className="h-5 w-5" />
      </button>

      <SettingsDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
