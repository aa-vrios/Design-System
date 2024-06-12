import React, { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { Paper, useTheme, styled, useMediaQuery } from '@mui/material';
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import {
  LocalizationProvider,
  DateRange,
  DateRangeCalendar,
  DateRangePickerDayProps,
  LicenseInfo,
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import PickersDay from './components/PickersDay/index';
import ActionBar from './components/ActionBar/index';
import 'dayjs/locale/es';

dayjs.extend(isBetween);

LicenseInfo.setLicenseKey(process?.env?.REACT_APP_CALENDAR_KEY || '');

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  blockedDays?: string[];
  onChange?: (e: DateRange<Dayjs>) => void;
  handleClose: (value: boolean) => void;
}

const StyledContainer = styled(Paper)(
  ({ theme }) => `
  width: 39rem;
  justify-content: center;
  border-radius: .5rem;
  box-shadow: ${theme.shadows[4]};
  padding: 1.5rem;
`,
);

export default function Calendar({
  actions,
  blockedDays,
  startDate = null,
  endDate = null,
  onChange,
  handleClose,
}: ICalendar) {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([
    startDate,
    endDate,
  ]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleMonthChange = (newMonth: Dayjs) => {
    setCurrentMonth(newMonth);
  };

  const onClear = () => {
    setDateRange([null, null]);
  };

  const onSetToday = () => {
    const today = dayjs();
    setDateRange([today, today]);
  };

  const CalendarContainer = isMobile ? 'div' : StyledContainer;

  return (
    <LocalizationProvider
      adapterLocale="es"
      dateAdapter={AdapterDayjs}
      localeText={{ start: 'Entrada', end: 'Salida' }}
    >
      <CalendarContainer>
        <DateRangeCalendar
          calendars={isMobile ? 1 : 2}
          dayOfWeekFormatter={(day: string) =>
            `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
          }
          disableHighlightToday
          disablePast
          onChange={(newRange) => {
            setDateRange(newRange);
            onChange?.(newRange);
          }}
          onMonthChange={handleMonthChange}
          slots={{
            day: (dateRangeCalendarProps: DateRangePickerDayProps<Dayjs>) => (
              <PickersDay
                selectedDates={dateRange}
                pickersDayProps={dateRangeCalendarProps}
                blockedDays={blockedDays}
              />
            ),
            leftArrowIcon: () => (
              <KeyboardArrowLeft
                sx={{
                  color: currentMonth.isSame(dayjs(), 'month')
                    ? '#BDBDBD'
                    : '#00ACC1',
                }}
              />
            ),
            rightArrowIcon: () => (
              <KeyboardArrowRight sx={{ color: '#00ACC1' }} />
            ),
          }}
          sx={{ textTransform: 'capitalize' }}
          value={dateRange}
        />
        <ActionBar
          startDate={dateRange[0]}
          endDate={dateRange[1]}
          handleClose={handleClose}
          actions={actions}
          onClear={onClear}
          onSetToday={onSetToday}
        />
      </CalendarContainer>
    </LocalizationProvider>
  );
}
