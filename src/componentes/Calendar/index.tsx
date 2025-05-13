import React, { useState, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import {
  Paper,
  useTheme,
  styled,
  useMediaQuery,
  Box,
  Typography,
} from '@mui/material';
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import {
  LocalizationProvider,
  DateRange,
  DateRangeCalendar,
  DateRangePickerDayProps,
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import PickersDay from './components/PickersDay/index';
import ActionBar from './components/ActionBar/index';
import 'dayjs/locale/es';

dayjs.extend(isBetween);

interface IDemandDay {
  date: string;
  status: 'high_demand' | 'medium_demand' | 'low_demand';
}

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  blockedDays?: string[];
  demandDays?: IDemandDay[];
  onChange?: (e: DateRange<Dayjs>) => void;
  handleClose: (value: boolean) => void;
  notDisablePast?: boolean;
  onMonthChange?: (newMonth: Dayjs) => void;
}

const CalendarWrapper = styled('div')(() => ({
  '& .MuiDateRangeCalendar-root > div:first-of-type': {
    opacity: '0 !important',
  },
}));

const StyledContainer = styled(Paper)(
  ({ theme }) => `
  justify-content: center;
  border-radius: .5rem;
  box-shadow: ${theme.shadows[4]};
  padding: 1.5rem;
`,
);

const LegendContainer = styled(Box)`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 1.5rem;
  gap: 0.4rem;
`;

const LegendItem = styled(Box)`
  position: relative;
  display: flex;
  align-items: center;
`;

const LegendColor = styled(Box)(
  ({ color }) => `
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 0.3rem;
  background-color: ${color};
`,
);

const StyledLegendText = styled(Typography)`
  padding: 0.1rem 0.3rem;
  font-size: 0.75rem;
`;

const StyledNote = styled(Typography)`
  color: rgba(0, 0, 0, 0.6);
`;

const DEMAND_COLORS = {
  high_demand: 'rgba(211, 47, 47, 0.3)',
  medium_demand: 'rgba(237, 108, 2, 0.3)',
  low_demand: 'rgba(46, 125, 50, 0.3)',
};

export default function Calendar({
  actions,
  blockedDays,
  startDate = null,
  endDate = null,
  demandDays,
  onChange,
  handleClose,
  notDisablePast,
  onMonthChange,
}: ICalendar) {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([
    startDate,
    endDate,
  ]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleMonthChange = useCallback(
    (newMonth: Dayjs) => {
      if (newMonth.isSame(currentMonth, 'month')) return;
      onMonthChange?.(newMonth);
      setCurrentMonth(newMonth);
    },
    [currentMonth, onMonthChange],
  );

  const onClear = () => {
    setDateRange([null, null]);
  };

  const onSetToday = () => {
    const today = dayjs();
    setDateRange([today, today]);
  };

  const CalendarContainer = isMobile ? 'div' : StyledContainer;

  const handleDateChange = useCallback(
    (newRange: DateRange<Dayjs>) => {
      setDateRange(newRange);
      onChange?.(newRange);
    },
    [dateRange, onChange],
  );

  return (
    <LocalizationProvider
      adapterLocale="es"
      dateAdapter={AdapterDayjs}
      localeText={{ start: 'Entrada', end: 'Salida' }}
    >
      <CalendarWrapper>
        <CalendarContainer>
          <DateRangeCalendar
            calendars={isMobile ? 1 : 2}
            dayOfWeekFormatter={(day: string) =>
              `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
            }
            disableHighlightToday
            onChange={handleDateChange}
            onMonthChange={handleMonthChange}
            slots={{
              day: (dateRangeCalendarProps: DateRangePickerDayProps<Dayjs>) => {
                return (
                  <PickersDay
                    selectedDates={dateRange}
                    pickersDayProps={dateRangeCalendarProps}
                    blockedDays={blockedDays}
                    notDisablePast={notDisablePast}
                    demandDays={demandDays}
                  />
                );
              },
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
          {demandDays && (
            <LegendContainer
              sx={{ flexDirection: isMobile ? 'column' : 'row' }}
            >
              <Box display="flex" gap={0.5}>
                <LegendItem>
                  <LegendColor color={DEMAND_COLORS.low_demand} />
                  <StyledLegendText variant="body2">
                    Poco solicitado
                  </StyledLegendText>
                </LegendItem>
                <LegendItem>
                  <LegendColor color={DEMAND_COLORS.medium_demand} />
                  <StyledLegendText variant="body2">Normal</StyledLegendText>
                </LegendItem>
                <LegendItem>
                  <LegendColor color={DEMAND_COLORS.high_demand} />
                  <StyledLegendText variant="body2">
                    Muy solicitado
                  </StyledLegendText>
                </LegendItem>
              </Box>
              <StyledNote variant="caption">
                Según la demanda de alojamientos
              </StyledNote>
            </LegendContainer>
          )}
          <ActionBar
            startDate={dateRange[0]}
            endDate={dateRange[1]}
            handleClose={handleClose}
            actions={actions}
            onClear={onClear}
            onSetToday={onSetToday}
          />
        </CalendarContainer>
      </CalendarWrapper>
    </LocalizationProvider>
  );
}
