import {
  type CashierHoursItem,
  cashierHoursItemsSchema,
} from '../model/schema';
import { supabase } from '@/shared/api/supabase';
import { isScheduleDateExpired } from '@/shared/lib/is-schedule-date-expired';

export async function getCashierHours(
  year: number,
  month: number,
): Promise<CashierHoursItem[]> {
  if (isScheduleDateExpired(`${year}-${String(month).padStart(2, '0')}-01`)) return [];

  const { data, error } = await supabase
    .from('employee_monthly_stats')
    .select('employee_id, year, month, cashier_hours')
    .eq('year', year)
    .eq('month', month);

  if (error) {
    throw error;
  }

  return cashierHoursItemsSchema.parse(data ?? []);
}
