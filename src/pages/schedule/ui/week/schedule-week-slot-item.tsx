import { memo } from 'react';

import type dayjs from 'dayjs';

import type { Employee } from '@/entities/employee';

import { ScheduleWeekContent } from './schedule-week-content';

export interface ScheduleWeekSlotItemProps {
  employees: Employee[];
  date: dayjs.Dayjs;
  isCurrent: boolean;
  registerScreenshotHandler: (
    handler: (() => void | Promise<void>) | null,
  ) => void;
  onCellPress: (
    employeeId: string | undefined,
    employeeIndex: number,
    dayIndex: number,
  ) => void;
  selectedCell: {
    dayIndex: number;
    employeeIndex: number;
  } | null;
  selectedDate?: dayjs.Dayjs | null;
  setIsExportingScreenshot: (isExporting: boolean) => void;
}

export const ScheduleWeekSlotItem = memo(
  function ScheduleWeekSlotItem({
    date,
    employees,
    isCurrent,
    registerScreenshotHandler,
    selectedCell,
    selectedDate,
    setIsExportingScreenshot,
    onCellPress,
  }: ScheduleWeekSlotItemProps) {
    return (
      <ScheduleWeekContent
        date={date}
        isCurrent={isCurrent}
        employees={employees}
        registerScreenshotHandler={registerScreenshotHandler}
        selectedCell={isCurrent ? selectedCell : null}
        selectedDate={isCurrent ? selectedDate : null}
        setIsExportingScreenshot={setIsExportingScreenshot}
        onCellPress={onCellPress}
      />
    );
  },
  (prev, next) => {
    if (!prev.date.isSame(next.date, 'day')) return false;
    if (prev.employees !== next.employees) return false;
    if (prev.isCurrent !== next.isCurrent) return false;
    if (prev.registerScreenshotHandler !== next.registerScreenshotHandler) return false;
    if (prev.selectedCell !== next.selectedCell) return false;
    if (prev.selectedDate !== next.selectedDate) return false;
    if (prev.setIsExportingScreenshot !== next.setIsExportingScreenshot) return false;
    if (prev.onCellPress !== next.onCellPress) return false;

    return true;
  },
);
