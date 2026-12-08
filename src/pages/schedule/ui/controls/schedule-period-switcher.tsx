import dayjs from 'dayjs';

import { PeriodSwitcher } from '@/shared/ui/period-switcher';

import {
  useScheduleHeaderDate,
  useSetScheduleHeaderDate,
} from '../../model/context/schedule-header-date-context';
import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';
import { useScheduleViewMode } from '../../model/navigation/use-schedule-view-mode';
import {
  getWeekNumberLabel,
  getWeekPeriodLabel,
} from '../../model/navigation/get-schedule-period-labels';

interface SchedulePeriodSwitcherProps {
  className?: string;
}

export function SchedulePeriodSwitcher({
  className,
}: SchedulePeriodSwitcherProps) {
  const viewMode = useScheduleViewMode();
  const headerDate = useScheduleHeaderDate();
  const setHeaderDate = useSetScheduleHeaderDate();
  const {
    monthLabel,
    handleResetToCurrent,
    handlePrev,
    handleNext,
  } = useScheduleSlotContext();

  return (
    <PeriodSwitcher
      className={className}
      weekPeriod={viewMode === 'week' ? getWeekPeriodLabel(headerDate) : undefined}
      week={viewMode === 'week' ? getWeekNumberLabel(headerDate) : undefined}
      month={viewMode !== 'week' ? monthLabel : undefined}
      onCalendarPress={() => {
        setHeaderDate(dayjs());
        handleResetToCurrent();
      }}
      onPreviousPress={handlePrev}
      onNextPress={handleNext}
    />
  );
}
