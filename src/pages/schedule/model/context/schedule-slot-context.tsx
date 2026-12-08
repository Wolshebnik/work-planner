import { createContext, type ReactNode, useContext } from 'react';

import { ScheduleHeaderDateProvider } from './schedule-header-date-context';
import { useScheduleSlot } from './use-schedule-slot';

type ScheduleSlotContextValue = ReturnType<typeof useScheduleSlot>;

const ScheduleSlotContext = createContext<ScheduleSlotContextValue | null>(
  null,
);

export function ScheduleSlotProvider({
  children,
}: {
  children: ReactNode;
}) {
  const value = useScheduleSlot();
  return (
    <ScheduleSlotContext.Provider value={value}>
      <ScheduleHeaderDateProvider
        currentDate={value.currentDate}
        viewMode={value.viewMode}
      >
        {children}
      </ScheduleHeaderDateProvider>
    </ScheduleSlotContext.Provider>
  );
}

export function useScheduleSlotContext(): ScheduleSlotContextValue {
  const context = useContext(ScheduleSlotContext);
  if (!context) {
    throw new Error(
      'useScheduleSlotContext must be used within a ScheduleSlotProvider',
    );
  }
  return context;
}
