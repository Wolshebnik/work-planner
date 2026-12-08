import { useEffect, useState } from 'react';

import type dayjs from 'dayjs';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import type { Employee } from '@/entities/employee';
import { useScheduleByWeek } from '@/entities/schedule';
import { ExportScheduleSheet } from '@/features/export-schedule-sheet';

import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';
import { useSetScheduleHeaderDate } from '../../model/context/schedule-header-date-context';
import { useScheduleWeekPager } from '../../model/week/use-schedule-week-pager';
import { ScheduleWeekEditSheet } from './schedule-week-edit-sheet';
import { ScheduleWeekSlotItem } from './schedule-week-slot-item';

interface ScheduleWeekViewProps {
  employees?: Employee[];
  currentDate?: dayjs.Dayjs;
  onCellPress?: (
    employeeId: string | undefined,
    employeeIndex: number,
    dayIndex: number,
  ) => void;
  onDateChange?: (newDate: dayjs.Dayjs) => void;
  selectedCell?: {
    dayIndex: number;
    employeeIndex: number;
  } | null;
  selectedDate?: dayjs.Dayjs | null;
}

export function ScheduleWeekView(props: ScheduleWeekViewProps) {
  const context = useScheduleSlotContext();
  const setHeaderDate = useSetScheduleHeaderDate();

  const currentDate = props.currentDate ?? context.currentDate;
  const onDateChange = props.onDateChange ?? context.setCurrentDate;
  const employees = props.employees ?? context.employees;
  const selectedCell = props.selectedCell ?? context.selectedCell;
  const selectedDate = props.selectedDate ?? context.selectedDate;
  const onCellPress = props.onCellPress ?? context.handleCellPress;
  const [adjacentReady, setAdjacentReady] = useState(false);
  const { isPending } = useScheduleByWeek(currentDate);

  const {
    slots,
    pageWidth,
    swipeGesture,
    animatedStyle,
    handleLayout,
    navigate,
  } = useScheduleWeekPager({
    currentDate,
    onDateChange,
    onHeaderDateChange: setHeaderDate,
  });

  useEffect(() => {
    if (isPending || pageWidth <= 0 || adjacentReady) return;

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setAdjacentReady(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [adjacentReady, isPending, pageWidth]);

  const { registerNavigateHandler, isExportOpen, handleCloseExport } = context;

  useEffect(() => {
    registerNavigateHandler(navigate);
    return () => {
      registerNavigateHandler(null);
    };
  }, [navigate, registerNavigateHandler]);

  const currentSlot = slots.find((s) => s.isCurrent) ?? slots[0];
  const activeDate = currentSlot.date;

  return (
    <View className='w-full overflow-hidden' onLayout={handleLayout}>
        <GestureDetector gesture={swipeGesture}>
          <Animated.View style={animatedStyle} collapsable={false}>
            {slots.map((slot) => (
              <View
                key={`slot-${slot.index}`}
                style={[
                  {
                    left: slot.logicalPage * pageWidth,
                    width: pageWidth || '100%',
                  },
                  slot.isCurrent
                    ? undefined
                    : {
                        position: 'absolute',
                        top: 0,
                      },
                ]}
              >
                {slot.isCurrent || (slot.isReady && adjacentReady) ? (
                  <ScheduleWeekSlotItem
                    date={slot.date}
                    employees={employees}
                    isCurrent={slot.isCurrent}
                    registerScreenshotHandler={context.registerScreenshotHandler}
                    selectedCell={selectedCell}
                    selectedDate={selectedDate}
                    setIsExportingScreenshot={context.setIsExportingScreenshot}
                    onCellPress={onCellPress}
                  />
                ) : null}
              </View>
            ))}
          </Animated.View>
        </GestureDetector>

      <ScheduleWeekEditSheet />

      <ExportScheduleSheet
        date={activeDate}
        isOpen={isExportOpen}
        onClose={handleCloseExport}
      />
    </View>
  );
}
