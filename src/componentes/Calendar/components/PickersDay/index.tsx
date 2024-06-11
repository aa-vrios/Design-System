import React from 'react';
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
}

const StyledDateRangePickerDay = styled(DateRangePickerDay)(
  {
    '& .MuiPickersDay-root.Mui-selected': {
      backgroundColor: '#00ACC1',
      color: '#ffffff',
    },
    '& .MuiPickersDay-root.Mui-selected:hover': {
      backgroundColor: '#00ACC1',
    },
  }) as React.ComponentType<DateRangePickerDayProps<Dayjs>>;

const PickersDay = ({
  selectedDates,
  pickersDayProps,
  blockedDays,
}: PickersDayProps) => {
  const { day, outsideCurrentMonth } = pickersDayProps;

  const isInRange =
    selectedDates &&
    selectedDates[0] &&
    selectedDates[1] &&
    day.isBetween(selectedDates[0], selectedDates[1], 'day', '[]');

  const stringifiedDate = day.toISOString().slice(0, 10);
  const isBlocked = blockedDays?.includes(stringifiedDate);

  const isFinalRangeSelected = selectedDates && selectedDates[0] && selectedDates[1];
  const nights = isFinalRangeSelected
    ? (selectedDates[1]?.diff(selectedDates[0], 'day') ?? 0)
    : selectedDates && selectedDates[0]
    ? day.diff(selectedDates[0], 'day')
    : 0;

  const tooltipTitle = nights > 0 ? `${nights} ${nights === 1 ? 'noche' : 'noches'}` : '';

  if (!outsideCurrentMonth && (isInRange || (selectedDates && selectedDates[0] && !selectedDates[1] && day.isAfter(selectedDates[0], 'day')))) {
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

  return <StyledDateRangePickerDay {...pickersDayProps} disabled={isBlocked} />;
};

export default PickersDay;
