import React, { useMemo } from 'react';
import { styled } from '@mui/material';
import { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { DateRangePickerDay, DateRangePickerDayProps } from '@mui/x-date-pickers-pro';
import Tooltip from '../../../Tooltip';
require('dayjs/locale/es');

dayjs.extend(isBetween);

interface PickersDayProps {
  selectedDates: [Dayjs | null, Dayjs | null] | undefined,
  pickersDayProps: DateRangePickerDayProps<Dayjs>,
  blockedDays?: string[],
  notDisablePast?: boolean,
  demandColor?: string,
}

const StyledDateRangePickerDay = styled(DateRangePickerDay)<{ bgColor?: string }>(
  ({ bgColor }) => ({
    '& .MuiPickersDay-root.MuiDateRangePickerDay-dayOutsideRangeInterval': {
      backgroundColor: bgColor || 'inherit',
    },
    '& .MuiPickersDay-root.Mui-selected': {
      backgroundColor: '#00ACC1',
      color: '#ffffff',
    },
    '& .MuiPickersDay-root.Mui-selected:hover': {
      backgroundColor: '#00ACC1',
    },
  }),
) as React.ComponentType<DateRangePickerDayProps<Dayjs> & { bgColor?: string }>;

const PickersDay = ({
  selectedDates,
  pickersDayProps,
  blockedDays,
  notDisablePast,
  demandColor,
}: PickersDayProps) => {
  const { day, outsideCurrentMonth } = pickersDayProps;

  const isPast = day.isBefore(dayjs(), 'day');
  const stringifiedDate = day.toISOString().slice(0, 10);
  const isBlocked = blockedDays?.includes(stringifiedDate);

  const tooltipTitle = useMemo(() => {
    if (!selectedDates || selectedDates[0] === null || selectedDates[1] === null) return null;

    const isInRange = day.isBetween(selectedDates[0], selectedDates[1], 'day', '[]');
    if (outsideCurrentMonth || !isInRange) return null;

    const nights = selectedDates[1]?.diff(selectedDates[0], 'day');
    if (typeof nights === 'number' && !isNaN(nights) && nights > 0) {
      return `${nights} ${nights === 1 ? 'noche' : 'noches'}`;
    }
    return null;
  }, [selectedDates, day, outsideCurrentMonth]);
  
  if (tooltipTitle) {
    return (
      <Tooltip
        title={tooltipTitle}
        arrow
        placement="top"
        sx={{
          '& .MuiTooltip-tooltip': {
            backgroundColor: 'rgba(251, 192, 45, 1)',
            color: 'rgba(0, 0, 0, 0.87)',
            padding: '0.5rem 1rem',
          },
          '& .MuiTooltip-arrow': {
            color: 'rgba(251, 192, 45, 1)',
          },
        }}
      >
        <StyledDateRangePickerDay {...pickersDayProps} />
      </Tooltip>
    );
  }

  return (
    <StyledDateRangePickerDay
      {...pickersDayProps}
      bgColor={demandColor}
      disabled={notDisablePast ? false : isBlocked || isPast}
    />
  );
};

export default React.memo(PickersDay);