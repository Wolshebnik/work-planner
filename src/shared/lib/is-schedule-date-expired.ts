import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export function isScheduleDateExpired(date: dayjs.Dayjs | string): boolean {
  const cutoff = dayjs().tz('Europe/Kyiv').startOf('month').subtract(5, 'month');

  return dayjs(date).format('YYYY-MM-DD') < cutoff.format('YYYY-MM-DD');
}
