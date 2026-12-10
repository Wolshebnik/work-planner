import { ActivityIndicator, Pressable, View } from 'react-native';

import dayjs from 'dayjs';

import { Screenshot, TableSearch, UploadCloud } from '@/assets/svg';
import { useCheckScheduleSheet } from '@/features/export-schedule-sheet';
import { Header } from '@/shared/ui/header';

import { useSetScheduleHeaderDate } from '../../model/context/schedule-header-date-context';
import { useScheduleSlotContext } from '../../model/context/schedule-slot-context';

interface ScheduleSlotHeaderProps {
  isRefreshing: boolean;
  onPullToRefresh: () => void;
}

export function ScheduleSlotHeader({
  isRefreshing,
  onPullToRefresh,
}: ScheduleSlotHeaderProps) {
  const setHeaderDate = useSetScheduleHeaderDate();
  const {
    currentDate,
    handleExportScreenshot,
    handleOpenExport,
    isExportingScreenshot,
    monthLabel,
    setCurrentDate,
    viewMode,
  } = useScheduleSlotContext();
  const { handleCheck, isChecking } = useCheckScheduleSheet({
    currentDate,
    monthLabel,
    onDifferenceFound: (date) => {
      const targetDate = dayjs(date);
      setCurrentDate(targetDate);
      setHeaderDate(targetDate);
    },
  });

  const isCheckVisible = viewMode === 'week';
  const isExportVisible = viewMode !== 'month';
  const isScreenshotVisible = viewMode === 'summary';
  const screenshotAction = (
    <Pressable
      accessibilityLabel='Створити скриншот'
      accessibilityRole='button'
      className='h-10 w-10 items-center justify-center rounded-full bg-button shadow-button active:scale-[0.98]'
      disabled={isExportingScreenshot}
      hitSlop={8}
      onPress={handleExportScreenshot}
    >
      {isExportingScreenshot ? (
        <ActivityIndicator color='#ffffff' size='small' />
      ) : (
        <Screenshot className='text-white' height={20} width={20} />
      )}
    </Pressable>
  );

  return (
    <Header
      title='Графік роботи'
      className='mb-2'
      isRefreshing={isRefreshing}
      leftAction={viewMode === 'week' ? screenshotAction : undefined}
      onPullToRefresh={onPullToRefresh}
      rightAction={
        <View className='flex-row gap-2'>
          {isCheckVisible && (
            <Pressable
              accessibilityLabel='Перевірити Google Sheets'
              accessibilityRole='button'
              className='h-10 w-10 items-center justify-center rounded-full bg-button shadow-button active:scale-[0.98]'
              disabled={isChecking}
              hitSlop={8}
              onPress={handleCheck}
            >
              {isChecking ? (
                <ActivityIndicator color='#ffffff' size='small' />
              ) : (
                <TableSearch className='text-white' height={22} width={22} />
              )}
            </Pressable>
          )}

          {isScreenshotVisible && (
            screenshotAction
          )}

          {isExportVisible && (
            <Pressable
              accessibilityLabel='Відправка у Google Sheets'
              accessibilityRole='button'
              className='h-10 w-10 items-center justify-center rounded-full bg-button shadow-button active:scale-[0.98]'
              hitSlop={8}
              onPress={handleOpenExport}
            >
              <UploadCloud className='text-white' height={22} width={22} />
            </Pressable>
          )}
        </View>
      }
    />
  );
}
