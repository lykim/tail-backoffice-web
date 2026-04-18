// Common timezone options
export const TIMEZONE_OPTIONS = [
  { value: 'system', label: 'System Default' },
  { value: 'UTC', label: 'UTC' },
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta (WIB, UTC+7)' },
  { value: 'Asia/Makassar', label: 'Asia/Makassar (WITA, UTC+8)' },
  { value: 'Asia/Jayapura', label: 'Asia/Jayapura (WIT, UTC+9)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST, UTC+9)' },
  { value: 'Asia/Seoul', label: 'Asia/Seoul (KST, UTC+9)' },
  { value: 'Asia/Shanghai', label: 'Asia/Shanghai (CST, UTC+8)' },
  { value: 'Asia/Hong_Kong', label: 'Asia/Hong Kong (HKT, UTC+8)' },
  { value: 'Asia/Bangkok', label: 'Asia/Bangkok (ICT, UTC+7)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST, UTC+5:30)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST, UTC+4)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
  { value: 'America/New_York', label: 'America/New York (EST/EDT)' },
  { value: 'America/Chicago', label: 'America/Chicago (CST/CDT)' },
  { value: 'America/Denver', label: 'America/Denver (MST/MDT)' },
  { value: 'America/Los_Angeles', label: 'America/Los Angeles (PST/PDT)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)' },
  { value: 'Pacific/Auckland', label: 'Pacific/Auckland (NZST/NZDT)' },
] as const;

export type TimezoneValue = typeof TIMEZONE_OPTIONS[number]['value'];

const TIMEZONE_STORAGE_KEY = 'app-timezone';

export function getStoredTimezone(): TimezoneValue {
  if (typeof window === 'undefined') return 'system';
  const stored = localStorage.getItem(TIMEZONE_STORAGE_KEY);
  if (stored && TIMEZONE_OPTIONS.some(opt => opt.value === stored)) {
    return stored as TimezoneValue;
  }
  return 'system';
}

export function setStoredTimezone(timezone: TimezoneValue): void {
  localStorage.setItem(TIMEZONE_STORAGE_KEY, timezone);
}

export function getEffectiveTimezone(timezone: TimezoneValue): string {
  if (timezone === 'system') {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  return timezone;
}

export function formatDateTime(
  utcString: string,
  timezone: TimezoneValue,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = new Date(utcString);
  if (isNaN(date.getTime())) {
    return utcString;
  }

  const effectiveTimezone = getEffectiveTimezone(timezone);
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: effectiveTimezone,
  };

  return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(date);
}

export function formatDateTimeShort(utcString: string, timezone: TimezoneValue): string {
  const date = new Date(utcString);
  if (isNaN(date.getTime())) {
    return utcString;
  }

  const effectiveTimezone = getEffectiveTimezone(timezone);
  
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: effectiveTimezone,
  }).format(date);
}
