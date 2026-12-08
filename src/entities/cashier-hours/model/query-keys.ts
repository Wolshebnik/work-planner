import { queryOptions } from '@tanstack/react-query';

import { isScheduleDateExpired } from '@/shared/lib/is-schedule-date-expired';
import { getCashierHours } from '../api/get-cashier-hours';

export const cashierHoursKeys = {
  all: ['cashier-hours'] as const,
  month: (year: number, month: number) =>
    [...cashierHoursKeys.all, 'month', year, month] as const,
};

export function cashierHoursMonthQueryOptions(year: number, month: number) {
  return queryOptions({
    queryKey: isScheduleDateExpired(`${year}-${String(month).padStart(2, '0')}-01`)
      ? [...cashierHoursKeys.month(year, month), 'expired']
      : cashierHoursKeys.month(year, month),
    queryFn: () => getCashierHours(year, month),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
