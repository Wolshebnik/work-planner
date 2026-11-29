import { Activity, useState } from 'react';

import type { ViewMode } from '@/shared/ui/view-switcher';

import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';
import { ScheduleMonthView } from '../month/schedule-month-view';
import { ScheduleSummaryView } from '../summary/schedule-summary-view';
import { ScheduleWeekView } from '../week/schedule-week-view';

export function ScheduleViewContent() {
  const { viewMode } = useScheduleSlotContext();
  const [visitedViews, setVisitedViews] = useState<ViewMode[]>([viewMode]);

  if (!visitedViews.includes(viewMode)) {
    setVisitedViews([...visitedViews, viewMode]);
  }

  return (
    <>
      {(viewMode === 'week' || visitedViews.includes('week')) && (
        <Activity mode={viewMode === 'week' ? 'visible' : 'hidden'}>
          <ScheduleWeekView />
        </Activity>
      )}
      {(viewMode === 'month' || visitedViews.includes('month')) && (
        <Activity mode={viewMode === 'month' ? 'visible' : 'hidden'}>
          <ScheduleMonthView />
        </Activity>
      )}
      {(viewMode === 'summary' || visitedViews.includes('summary')) && (
        <Activity mode={viewMode === 'summary' ? 'visible' : 'hidden'}>
          <ScheduleSummaryView />
        </Activity>
      )}
    </>
  );
}
