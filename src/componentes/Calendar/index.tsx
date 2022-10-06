import React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import {
  LocalizationProvider,
  DateRangePickerDayProps,
  DateRange,
  DateRangePickerDay,
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { useMediaQuery, useTheme, styled, Paper } from '@mui/material';
import { PickersActionBarProps } from '@mui/x-date-pickers/PickersActionBar';
import {
  useLocaleText,
  WrapperVariantContext,
} from '@mui/x-date-pickers/internals';
import Grid from '../Grid';
import Input from '../Input';
import Button from '../Button';
require('dayjs/locale/es');
import StyledCalendar from './styles';

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today'>;
  startDate: string | null;
  endDate: string | null;
  blockedDays?: string[];
}

const StyledContainer = styled(Paper)(
  ({ theme }) => `
  max-width: 36.875rem;
  justify-content: center;
  border-radius: .5rem;
  box-shadow: ${theme.shadows[4]};
  padding: 1.5rem;
`,
);

const StyledGrid = styled(Grid)(
  ({ theme }) => `
  justify-content: flex-end;
  ${theme.breakpoints.down('sm')} {
    justify-content: space-between;
    border-block-start: .063rem solid #E0E0E0;
    padding-block: .5rem;
    padding-inline: .2rem;
  },
`,
);

const StyledButton = styled(Button)(
  ({ theme }) => `
  text-transform: none;
  font-weight: 600;
  color: rgb(0, 172, 193);
  padding: .5rem 1.375rem;
  &:last-of-type {
    background-color: rgb(0, 172, 193);
    color: white;
    box-shadow: ${theme.shadows[2]};
    margin-inline-start: .5rem;
    &:hover: {
      backgroundColor: rgba(0, 171, 193, 0.849);
    };
    ${theme.breakpoints.down('sm')} {
      flex-grow: 2;
    };
  };
`,
);

const CustomActionBar = ({
  onAccept,
  onClear,
  onCancel,
  onSetToday,
  actions,
}: PickersActionBarProps) => {
  const wrapperVariant = React.useContext(WrapperVariantContext);
  const localeText = useLocaleText();
  const actionsArray =
    typeof actions === 'function' ? actions(wrapperVariant) : actions;

  if (actionsArray == null || actionsArray.length === 0) {
    return null;
  }

  const actionItems = actionsArray?.map((actionType: string) => {
    switch (actionType) {
      case 'clear':
        return { label: localeText.clearButtonLabel, func: onClear };
      case 'cancel':
        return { label: localeText.cancelButtonLabel, func: onCancel };
      case 'accept':
        return { label: localeText.okButtonLabel, func: onAccept };
      case 'today':
        return { label: localeText.todayButtonLabel, func: onSetToday };
      default:
        return null;
    }
  });

  return (
    <StyledGrid container>
      {actionItems.map((action: any) => {
        return (
          <StyledButton key={action.label} onClick={action.func}>
            {action.label}
          </StyledButton>
        );
      })}
    </StyledGrid>
  );
};

function DateRangePicker({
  actions,
  startDate,
  endDate,
  blockedDays,
}: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [dateRange, setDateRange] = React.useState<DateRange<Dayjs>>([
    startDate ? dayjs(startDate) : null,
    endDate ? dayjs(endDate) : null,
  ]);

  const renderBlockedDays = (
    date: any,
    dateRangePickerDayProps: DateRangePickerDayProps<any>,
  ) => {
    const stringifiedDate = date.toISOString().slice(0, 10);
    if (blockedDays?.includes(stringifiedDate)) {
      return <DateRangePickerDay {...dateRangePickerDayProps} disabled />;
    }
    return <DateRangePickerDay {...dateRangePickerDayProps} />;
  };

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale="es"
      localeText={{ start: 'Entrada', end: 'Salida' }}
    >
      <StyledCalendar
        displayStaticWrapperAs="desktop"
        value={dateRange}
        onChange={(newDateRange: DateRange<any>) => setDateRange(newDateRange)}
        components={{
          ActionBar: CustomActionBar,
        }}
        componentsProps={{
          actionBar: {
            actions: actions,
          },
        }}
        calendars={isMobile ? 1 : 2}
        dayOfWeekFormatter={(day: string) =>
          `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
        }
        disablePast
        disableHighlightToday
        renderDay={renderBlockedDays}
        renderInput={(startProps: any, endProps: any) => (
          <>
            <Input {...startProps} />
            <Grid sx={{ mx: 2 }}> - </Grid>
            <Input {...endProps} />
          </>
        )}
      />
    </LocalizationProvider>
  );
}

export default function Calendar({
  actions,
  startDate,
  endDate,
  blockedDays,
}: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return isMobile ? (
    <DateRangePicker
      actions={actions}
      startDate={startDate}
      endDate={endDate}
      blockedDays={blockedDays}
    />
  ) : (
    <StyledContainer>
      <DateRangePicker
        actions={actions}
        startDate={startDate}
        endDate={endDate}
        blockedDays={blockedDays}
      />
    </StyledContainer>
  );
}
