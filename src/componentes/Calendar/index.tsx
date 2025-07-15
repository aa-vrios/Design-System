import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { DayPicker, DateRange } from 'react-day-picker';
import {
  addDays,
  differenceInCalendarDays,
  isSameDay,
  parseISO,
  isValid as isValidDate,
  format,
  isSameMonth,
  addMonths,
} from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Paper,
  useTheme,
  styled,
  useMediaQuery,
  Box,
  Button,
  Typography,
} from '@mui/material';
import { CalendarStyles } from './styles/CalendarStyles';
type DemandStatus = 'high_demand' | 'medium_demand' | 'low_demand';
interface IDemandDay {
  date: string;
  status: DemandStatus;
}

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today'>;
  startDate?: Date | null;
  endDate?: Date | null;
  blockedDays?: string[];
  demandDays?: IDemandDay[];
  disableFollowingDays?: number;
  onChange?: (range: DateRange) => void;
  handleClose: (open: boolean) => void;
  notDisablePast?: boolean;
  onMonthChange?: (month: Date) => void;
  focusOnStartMonth?: boolean;
}

interface IDateRange {
  from: Date | undefined;
  to: Date | undefined;
  diff?: number;
}

const StyledContainer = styled(Paper)(({ theme }) => ({
  justifyContent: 'center',
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[4],
  padding: '1.5rem',
}));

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

const modifiersStyles = {
  blocked: { color: '#ccc' },
  high_demand: {
    backgroundColor: DEMAND_COLORS.high_demand,
    borderRadius: '50%',
  },
  medium_demand: {
    backgroundColor: DEMAND_COLORS.medium_demand,
    borderRadius: '50%',
  },
  low_demand: {
    backgroundColor: DEMAND_COLORS.low_demand,
    borderRadius: '50%',
  },
};

export default function Calendar({
  startDate = null,
  endDate = null,
  blockedDays = [],
  demandDays = [],
  disableFollowingDays = 0,
  onChange,
  handleClose,
  notDisablePast = false,
  onMonthChange,
  actions = ['clear', 'accept', 'cancel', 'today'],
  focusOnStartMonth = false,
}: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [range, setRange] = useState<IDateRange>({
    from: undefined,
    to: undefined,
    diff: undefined,
  });
  const initialMonth =
    focusOnStartMonth && startDate
      ? startDate instanceof Date
        ? startDate
        : parseISO(startDate)
      : new Date();
  const [currentMonth, setCurrentMonth] = useState<Date>(initialMonth);

  // Si existe focusOnStartMonth, al cambiar startDate actualiza currentMonth
  useEffect(() => {
    if (focusOnStartMonth && startDate) {
      const m = startDate instanceof Date ? startDate : parseISO(startDate);
      setCurrentMonth(m);
    }
  }, [focusOnStartMonth, startDate]);

  const pickerKey = useMemo(() => {
    const fromDate = range.from
      ? range.from.toISOString().split('T')[0]
      : 'nofrom';
    const toDate = range.to ? range.to.toISOString().split('T')[0] : 'noto';
    return `${fromDate}_${toDate}`;
  }, [range.from, range.to]);

  const handleDatesChange = useCallback(
    (day: Date) => {
      if (modifiers.blocked.some((date) => isSameDay(date, day))) return;
      if (!range.from || (range.from && range.to) || day < range.from) {
        setRange({ from: day, to: undefined });
        const secondMonth = addMonths(currentMonth, 1);
        const dayIsVisible =
          isSameMonth(day, currentMonth) || isSameMonth(day, secondMonth);

        if (!dayIsVisible) {
          setCurrentMonth(day);
        }
        onChange?.({ from: day, to: undefined });
        return;
      }

      const minTo = addDays(range.from, disableFollowingDays + 1);
      const actualTo = day < minTo ? minTo : day;
      const diff = differenceInCalendarDays(actualTo, range.from);
      const newRange = { from: range.from, to: actualTo, diff };
      setRange(newRange);
      onChange?.(newRange);
    },
    [range, onChange, currentMonth],
  );

  const followingDisabledDates: Date[] = useMemo(() => {
    if (!range.from || disableFollowingDays <= 0) return [];
    const disabledDays = disableFollowingDays - 1;
    const arr: Date[] = [];
    for (let i = 1; i <= disabledDays; i++) {
      arr.push(addDays(range.from, i));
    }
    return arr;
  }, [range.from, disableFollowingDays]);

  const modifiers = useMemo(() => {
    const mods: Record<string, Date[]> = {
      blocked: blockedDays.map((d) => new Date(d)),
    };
    demandDays.forEach(({ date, status }) => {
      mods[status] = [...(mods[status] || []), new Date(date)];
    });
    return mods;
  }, [blockedDays, demandDays]);

  const clear = () => {
    const emptyRange: IDateRange = { from: undefined, to: undefined };
    setRange(emptyRange);
    onChange?.(emptyRange);
    handleClose(false);
  };

  const accept = () => {
    onChange?.({ from: range.from, to: range.to });
    handleClose(false);
  };

  const handleMonthChangeInternal = (month: Date) => {
    if (isValidDate(month)) {
      onMonthChange?.(month);
    }
  };

  const Container = isMobile ? 'div' : StyledContainer;

  React.useEffect(() => {
    const fromDate = startDate
      ? startDate instanceof Date
        ? startDate
        : parseISO(startDate)
      : undefined;

    const toDate = endDate
      ? endDate instanceof Date
        ? endDate
        : parseISO(endDate)
      : undefined;

    const fromOK = fromDate && isValidDate(fromDate);
    const toOK = toDate && isValidDate(toDate);

    if (fromOK && toOK) {
      setRange({
        from: fromDate,
        to: toDate,
        diff: differenceInCalendarDays(toDate, fromDate),
      });
    } else if (fromOK) {
      setRange({ from: fromDate, to: undefined });
    } else {
      setRange({ from: undefined, to: undefined });
    }
  }, [startDate, endDate]);

  return (
    <Container>
      <CalendarStyles />
      <DayPicker
        key={pickerKey}
        required={false}
        locale={es}
        mode="range"
        month={currentMonth}
        numberOfMonths={isMobile ? 1 : 2}
        selected={range}
        onDayClick={handleDatesChange}
        disabled={
          notDisablePast
            ? [...modifiers.blocked, ...followingDisabledDates]
            : [
                ...modifiers.blocked,
                { before: new Date() },
                ...followingDisabledDates,
              ]
        }
        modifiers={modifiers}
        modifiersStyles={modifiersStyles}
        onMonthChange={(month) => {
          handleMonthChangeInternal(month);
          setCurrentMonth(month);
        }}
        pagedNavigation
      />

      {demandDays.length > 0 && (
        <LegendContainer sx={{ flexDirection: isMobile ? 'column' : 'row' }}>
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

      <Box display="flex" mt={2} gap={isMobile ? 1 : 0}>
        <Box
          display={isMobile ? 'block' : 'flex'}
          flexDirection="row"
          justifyContent="space-between"
          gap={isMobile ? 1 : 0}
          minHeight={isMobile ? '6.5rem' : '2.3rem'}
          width="100%"
          alignItems="center"
        >
          {range.from && range.to && (
            <Typography
              variant="body2"
              textAlign={isMobile ? 'center' : 'left'}
            >
              {range.diff && (
                <Typography display="inline-block" fontWeight={600} mr={2}>
                  {range.diff} noche{range.diff > 1 ? 's' : ''}
                </Typography>
              )}
              {format(range.from, "d 'de' MMM.", { locale: es })} {' - '}
              {format(range.to, "d 'de' MMM.", { locale: es })}
            </Typography>
          )}
          {range.from && range.to && (
            <Box
              display="flex"
              gap={1}
              flexDirection={isMobile ? 'column' : 'row'}
              width={isMobile ? '100%' : 'auto'}
              borderTop={isMobile ? '1px solid #ccc' : 'none'}
              pt={isMobile ? 2 : 0}
              mt={isMobile ? 2 : 0}
            >
              {actions.includes('clear') && (
                <Button onClick={clear}>Borrar</Button>
              )}
              {actions.includes('accept') && (
                <Button variant="contained" onClick={accept}>
                  Aplicar
                </Button>
              )}
              {actions.includes('today') && (
                <Button
                  onClick={() => {
                    const today = new Date();
                    setRange({ from: today, to: undefined });
                    onChange?.({ from: today, to: undefined });
                  }}
                >
                  Hoy
                </Button>
              )}
              {actions.includes('cancel') && (
                <Button onClick={() => handleClose(false)}>Cancelar</Button>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Container>
  );
}
