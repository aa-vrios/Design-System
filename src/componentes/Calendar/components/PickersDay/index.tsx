import React, { useMemo } from 'react';
import { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { DateRangePickerDay, DateRangePickerDayProps } from '@mui/x-date-pickers-pro';
import Tooltip from '../../../Tooltip';
require('dayjs/locale/es');

dayjs.extend(isBetween);

interface IDemandDay {
  date: string;
  status: 'high_demand' | 'medium_demand' | 'low_demand';
}

interface PickersDayProps {
  selectedDates: [Dayjs | null, Dayjs | null] | undefined,
  pickersDayProps: DateRangePickerDayProps<Dayjs>,
  blockedDays?: string[],
  notDisablePast?: boolean,
  demandDays?: IDemandDay[],
}

const DEMAND_COLORS = {
  high_demand: 'rgba(211, 47, 47, 0.3)',
  medium_demand: 'rgba(237, 108, 2, 0.3)',
  low_demand: 'rgba(46, 125, 50, 0.3)',
};

const tooltipStyles = {
  '& .MuiTooltip-tooltip': {
    backgroundColor: 'rgba(251, 192, 45, 1)',
    color: 'rgba(0, 0, 0, 0.87)',
    padding: '0.5rem 1rem',
  },
  '& .MuiTooltip-arrow': {
    color: 'rgba(251, 192, 45, 1)',
  },
};

const PickersDay = ({
  selectedDates,
  pickersDayProps,
  blockedDays,
  notDisablePast,
  demandDays,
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

  const backgroundColor = useMemo(() => {
    const demandDay = demandDays?.find((d) =>
      dayjs(d.date).isSame(day, 'date')
    );
    return demandDay ? DEMAND_COLORS[demandDay.status] : undefined;
  }, [demandDays, day]);
  
  if (tooltipTitle) {
    return (
      <Tooltip
        title={tooltipTitle}
        arrow
        placement="top"
        sx={tooltipStyles}
      >
        <DateRangePickerDay {...pickersDayProps} />
      </Tooltip>
    );
  }

  if (!outsideCurrentMonth) {
    return (
      <DateRangePickerDay
      {...pickersDayProps}
      disabled={notDisablePast ? false : isBlocked || isPast}
      sx={{
        bgcolor: backgroundColor || 'inherit',
        borderRadius: backgroundColor ? '50%' : '0',
      }}
    />
    )
  }

  return (
    <DateRangePickerDay
      {...pickersDayProps}
      disabled={notDisablePast ? false : isBlocked || isPast}
    />
  );
};

export default React.memo(PickersDay);