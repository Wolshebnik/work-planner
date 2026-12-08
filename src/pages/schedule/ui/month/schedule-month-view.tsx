import { useCallback, useEffect, useState } from 'react';

import type dayjs from 'dayjs';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import type { Employee } from '@/entities/employee';
import { useScheduleByMonth } from '@/entities/schedule';
import type { AvatarColor } from '@/shared/config/avatar-color';
import { isScheduleDateExpired } from '@/shared/lib/is-schedule-date-expired';
import { showToast } from '@/shared/ui/toast';
import type { DayEmployeeStats } from '@/widgets/month-view';

import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';
import { useScheduleMonthPager } from '../../model/month/use-schedule-month-pager';
import { ScheduleMonthDaySheet } from './schedule-month-day-sheet';
import { ScheduleMonthSlotItem } from './schedule-month-slot-item';

interface ScheduleMonthViewProps {
  employees?: Employee[];
  colorMap?: Map<string, AvatarColor>;
  date?: dayjs.Dayjs;
  onDateChange?: (newDate: dayjs.Dayjs) => void;
}

export function ScheduleMonthView(props: ScheduleMonthViewProps) {
  const context = useScheduleSlotContext();

  const currentDate = props.date ?? context.currentDate;
  const onDateChange = props.onDateChange ?? context.setCurrentDate;
  const employees = props.employees ?? context.employees;
  const colorMap = props.colorMap ?? context.colorMap;

  const [selectedDay, setSelectedDay] = useState<dayjs.Dayjs | null>(null);
  const [selectedDayStats, setSelectedDayStats] = useState<
    DayEmployeeStats | undefined
  >(undefined);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [adjacentReady, setAdjacentReady] = useState(false);
  const { data: currentMonthEntries } = useScheduleByMonth(currentDate);

  const handleDayPress = useCallback(
    (day: dayjs.Dayjs, statsByDate?: Map<string, DayEmployeeStats>) => {
      if (isScheduleDateExpired(day)) {
        showToast({ type: 'info', text1: 'Дані за цей період видалено.' });
        return;
      }

      setSelectedDay(day);
      const dateKey = day.format('YYYY-MM-DD');
      setSelectedDayStats(statsByDate?.get(dateKey));
      setIsSheetOpen(true);
    },
    [],
  );

  const handleSheetClose = useCallback(() => {
    setIsSheetOpen(false);
    setSelectedDay(null);
    setSelectedDayStats(undefined);
  }, []);

  const {
    slots,
    pageWidth,
    swipeGesture,
    animatedStyle,
    handleLayout,
    navigate,
  } = useScheduleMonthPager({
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

  const { registerNavigateHandler } = context;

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
                key={`month-slot-${slot.index}`}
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
                  <ScheduleMonthSlotItem
                    date={slot.date}
                    employees={employees}
                    isCurrentPage={slot.isCurrent}
                    includeAdjacentMonths={adjacentReady}
                    selectedDate={slot.isCurrent ? selectedDay : null}
                    onDayPress={slot.isCurrent ? handleDayPress : undefined}
                  />
                ) : null}
              </View>
            ))}
          </Animated.View>
        </GestureDetector>

      <ScheduleMonthDaySheet
        isOpen={isSheetOpen}
        selectedDate={selectedDay}
        dayStats={selectedDayStats}
        colorMap={colorMap}
        onClose={handleSheetClose}
      />
    </View>
  );
}
