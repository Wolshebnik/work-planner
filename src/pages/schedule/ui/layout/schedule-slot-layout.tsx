import { type ReactNode, useCallback, useEffect, useState } from 'react';

import { ScrollView, View } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';

import { preparePagerMonths, useScheduleByMonth } from '@/entities/schedule';
import { ResponsiveContainer } from '@/shared/ui/responsive-container';
import { RefreshOverlay } from '@/shared/ui/refresh-overlay';

import {
  ScheduleSlotProvider,
  useScheduleSlotContext,
} from '../../model/context/schedule-slot-context';
import { ScheduleSlotControls } from '../controls/schedule-slot-controls';
import { ScheduleSlotHeader } from './schedule-slot-header';
import { ScheduleViewContent } from './schedule-view-content';

function ScheduleSlotLayoutContent({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { currentDate, viewMode } = useScheduleSlotContext();
  const [refreshing, setRefreshing] = useState(false);
  const { data: currentMonthEntries } = useScheduleByMonth(currentDate);

  useEffect(() => {
    if (!currentMonthEntries) return;

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        void preparePagerMonths(currentDate, viewMode, queryClient);
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [currentDate, currentMonthEntries, viewMode, queryClient]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await queryClient.refetchQueries();
      await preparePagerMonths(currentDate, viewMode, queryClient);
    } finally {
      setRefreshing(false);
    }
  }, [currentDate, queryClient, viewMode]);

  return (
    <View className='flex-1 bg-background'>
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ flexGrow: 1 }}
        contentContainerClassName='pb-6'
        showsVerticalScrollIndicator={false}
      >
        <ScheduleSlotHeader
          isRefreshing={refreshing}
          onPullToRefresh={handleRefresh}
        />

        <ResponsiveContainer>
          <ScheduleSlotControls />
          {children}
          <ScheduleViewContent />
        </ResponsiveContainer>
      </ScrollView>
      <RefreshOverlay isRefreshing={refreshing} />
    </View>
  );
}

export function ScheduleSlotLayout({ children }: { children: ReactNode }) {
  return (
    <ScheduleSlotProvider>
      <ScheduleSlotLayoutContent>{children}</ScheduleSlotLayoutContent>
    </ScheduleSlotProvider>
  );
}
