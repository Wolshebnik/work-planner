import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import type dayjs from 'dayjs';
import type { ViewMode } from '@/shared/ui/view-switcher';

const ScheduleHeaderDateContext = createContext<dayjs.Dayjs | null>(null);
const ScheduleHeaderDateSetterContext = createContext<
  ((date: dayjs.Dayjs) => void) | null
>(null);

interface ScheduleHeaderDateProviderProps {
  children: ReactNode;
  currentDate: dayjs.Dayjs;
  viewMode: ViewMode;
}

export function ScheduleHeaderDateProvider({
  children,
  currentDate,
  viewMode,
}: ScheduleHeaderDateProviderProps) {
  const [headerDate, setHeaderDate] = useState(currentDate);
  const setScheduleHeaderDate = useCallback((date: dayjs.Dayjs) => {
    setHeaderDate(date);
  }, []);

  useEffect(() => {
    if (viewMode === 'week' || headerDate.isSame(currentDate, 'day')) return;

    const frame = requestAnimationFrame(() => {
      setHeaderDate(currentDate);
    });

    return () => cancelAnimationFrame(frame);
  }, [currentDate, headerDate, viewMode]);

  return (
    <ScheduleHeaderDateContext.Provider value={headerDate}>
      <ScheduleHeaderDateSetterContext.Provider value={setScheduleHeaderDate}>
        {children}
      </ScheduleHeaderDateSetterContext.Provider>
    </ScheduleHeaderDateContext.Provider>
  );
}

export function useScheduleHeaderDate() {
  const date = useContext(ScheduleHeaderDateContext);
  if (!date) {
    throw new Error('useScheduleHeaderDate must be used within its provider');
  }
  return date;
}

export function useSetScheduleHeaderDate() {
  const setDate = useContext(ScheduleHeaderDateSetterContext);
  if (!setDate) {
    throw new Error('useSetScheduleHeaderDate must be used within its provider');
  }
  return setDate;
}
