import { useEffect, useState } from 'react';

import type dayjs from 'dayjs';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import type { Employee } from '@/entities/employee';
import { useScheduleByMonth } from '@/entities/schedule';
import { ExportSummarySheet } from '@/features/export-summary-sheet';
import type { AvatarColor } from '@/shared/config/avatar-color';

import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';
import { useScheduleSummaryPager } from '../../model/summary/use-schedule-summary-pager';
import { ScheduleSummarySlotItem } from './schedule-summary-slot-item';

interface ScheduleSummaryViewProps {
  employees?: Employee[];
  colorMap?: Map<string, AvatarColor>;
  date?: dayjs.Dayjs;
  onDateChange?: (newDate: dayjs.Dayjs) => void;
}

export function ScheduleSummaryView(props: ScheduleSummaryViewProps) {
  const context = useScheduleSlotContext();

  const currentDate = props.date ?? context.currentDate;
  const onDateChange = props.onDateChange ?? context.setCurrentDate;
  const employees = props.employees ?? context.employees;
  const colorMap = props.colorMap ?? context.colorMap;
  const [adjacentReady, setAdjacentReady] = useState(false);
  const { data: currentMonthEntries } = useScheduleByMonth(currentDate);

  const {
    slots,
    pageWidth,
    swipeGesture,
    animatedStyle,
    handleLayout,
    navigate,
  } = useScheduleSummaryPager({
    currentDate,
    onDateChange,
  });

  useEffect(() => {
    if (!currentMonthEntries || pageWidth <= 0 || adjacentReady) return;

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setAdjacentReady(true));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [adjacentReady, currentMonthEntries, pageWidth]);

  const { registerNavigateHandler, isExportOpen, handleCloseExport } = context;

  useEffect(() => {
    registerNavigateHandler(navigate);

    return () => {
      registerNavigateHandler(null);
    };
  }, [navigate, registerNavigateHandler]);

  return (
    <View className='w-full overflow-hidden' onLayout={handleLayout}>
        <GestureDetector gesture={swipeGesture}>
          <Animated.View style={animatedStyle} collapsable={false}>
            {slots.map((slot) => (
              <View
                key={`summary-slot-${slot.index}`}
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
                  <ScheduleSummarySlotItem
                    date={slot.date}
                    employees={employees}
                    colorMap={colorMap}
                    isCurrent={slot.isCurrent}
                  />
                ) : null}
              </View>
            ))}
          </Animated.View>
        </GestureDetector>

      <ExportSummarySheet
        date={currentDate}
        isOpen={isExportOpen}
        onClose={handleCloseExport}
      />
    </View>
  );
}
