import { queryOptions } from '@tanstack/react-query';

import { isScheduleDateExpired } from '@/shared/lib/is-schedule-date-expired';
import { getScheduleByMonth } from '../api/get-schedule-by-month';

export const scheduleKeys = {
  all: ['schedule'] as const,
  month: (monthKey: string) =>
    [...scheduleKeys.all, 'month', monthKey] as const,
};

export function scheduleMonthQueryOptions(monthKey: string) {
  return queryOptions({
    queryKey: isScheduleDateExpired(`${monthKey}-01`)
      ? [...scheduleKeys.month(monthKey), 'expired']
      : scheduleKeys.month(monthKey),
    queryFn: () => getScheduleByMonth(monthKey),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

