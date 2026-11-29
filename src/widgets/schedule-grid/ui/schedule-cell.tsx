import { memo } from 'react';
import { View } from 'react-native';

import { Lock } from '@/assets/svg';
import { cn } from '@/shared/lib/cn';
import { HexStatusBadge } from '@/shared/ui/hex-status-badge';

import type { DayCell } from '../model/types';

interface ScheduleCellProps {
  className?: string;
  dayIndex: number;
  employeeId?: string;
  employeeIndex: number;
  isMismatch?: boolean;
  isSelected?: boolean;
  onCellPress?: (
    employeeId: string | undefined,
    employeeIndex: number,
    dayIndex: number,
  ) => void;
  value?: DayCell | null;
}

export const ScheduleCell = memo(function ScheduleCell({
  value,
  className,
  dayIndex,
  employeeId,
  employeeIndex,
  isMismatch,
  onCellPress,
  isSelected,
}: ScheduleCellProps) {
  const isEmpty = !value || !value.color;
  const isLocked = Boolean(value?.isLocked);
  return (
    <HexStatusBadge
      color={isEmpty ? 'transparent' : value.color}
      className={cn(
        'h-8.5 w-8.5',
        isSelected && 'ring-2 ring-primary ring-offset-1',
        isMismatch && 'ring-2 ring-orange-500 ring-offset-1',
        isEmpty && 'shadow-none border border-primary',
        className,
      )}
      onPress={() => onCellPress?.(employeeId, employeeIndex, dayIndex)}
    >
      {isLocked ? (
        <View className='items-center justify-center'>
          <Lock className='h-4 w-4 text-white' />
        </View>
      ) : (
        !isEmpty && value.scheduleMark
      )}
    </HexStatusBadge>
  );
});
