import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import { 
  getStoredTimezone, 
  setStoredTimezone, 
  formatDateTime, 
  formatDateTimeShort,
  type TimezoneValue 
} from '@/lib/timezone';

interface TimezoneContextValue {
  timezone: TimezoneValue;
  setTimezone: (tz: TimezoneValue) => void;
  formatDateTime: (utcString: string, options?: Intl.DateTimeFormatOptions) => string;
  formatDateTimeShort: (utcString: string) => string;
}

const TimezoneContext = createContext<TimezoneContextValue | null>(null);

export function TimezoneProvider({ children }: { children: ReactNode }) {
  const [timezone, setTimezoneState] = useState<TimezoneValue>(getStoredTimezone);

  const setTimezone = useCallback((tz: TimezoneValue) => {
    setTimezoneState(tz);
    setStoredTimezone(tz);
  }, []);

  const formatDateTimeFn = useCallback(
    (utcString: string, options?: Intl.DateTimeFormatOptions) => {
      return formatDateTime(utcString, timezone, options);
    },
    [timezone]
  );

  const formatDateTimeShortFn = useCallback(
    (utcString: string) => {
      return formatDateTimeShort(utcString, timezone);
    },
    [timezone]
  );

  const value = useMemo(
    () => ({
      timezone,
      setTimezone,
      formatDateTime: formatDateTimeFn,
      formatDateTimeShort: formatDateTimeShortFn,
    }),
    [timezone, setTimezone, formatDateTimeFn, formatDateTimeShortFn]
  );

  return (
    <TimezoneContext.Provider value={value}>
      {children}
    </TimezoneContext.Provider>
  );
}

export function useTimezone() {
  const context = useContext(TimezoneContext);
  if (!context) {
    throw new Error('useTimezone must be used within a TimezoneProvider');
  }
  return context;
}
