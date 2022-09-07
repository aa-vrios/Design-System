import * as React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { useMediaQuery, useTheme, styled, Paper } from '@mui/material';
import { DateRange } from '@mui/x-date-pickers-pro/DateRangePicker';
import './calendar-style-overrides.css';
import {
  DateRangePickerDay as MuiDateRangePickerDay,
  DateRangePickerDayProps,
} from '@mui/x-date-pickers-pro/DateRangePickerDay';
import { PickersActionBarProps } from '@mui/x-date-pickers/PickersActionBar';
import {
  useLocaleText,
  WrapperVariantContext,
} from '@mui/x-date-pickers/internals';
import { StaticDateRangePicker } from '@mui/x-date-pickers-pro/StaticDateRangePicker';
import Grid from '../Grid';
import Input from '../Input';
import Button from '../Button';
require('dayjs/locale/es');

interface ICalendar {
  actions: Array<any>;
  startDate: string | null;
  endDate: string | null;
}

const StyledContainer = styled(Paper)(
  ({ theme }) => `
    max-width: 590px;
    justify-content: center;
    ${theme.breakpoints.down('sm')}: {
      max-width: 100%,
    }
`,
);

const StyledGrid = styled(Grid)`
  justify-content: flex-end;
  & button {
    margin: 0.5rem;
  }
`;

const StyledButton = styled(Button)`
  text-transform: none;
  font-weight: 600;
  color: rgb(0, 172, 193);
  &:last-child {
    background-color: rgb(0, 172, 193);
    color: white;
    &:hover {
      background-color: rgba(0, 171, 193, 0.849);
    }
  }
`;

const DateRangePickerDay = styled(MuiDateRangePickerDay)(
  ({
    theme,
    isHighlighting,
    isStartOfHighlighting,
    isEndOfHighlighting,
    isStartOfPreviewing,
    isEndOfPreviewing,
  }) => ({
    ...(isHighlighting && {
      borderRadius: 0,
      backgroundColor: 'rgba(0, 172, 193, 0.12)',
      color: theme.palette.common.white,
      '&:hover, &:focus': {
        backgroundColor: 'rgba(0, 171, 193, 0.849)',
      },
    }),
    ...(isStartOfHighlighting && {
      borderTopLeftRadius: '4px',
      borderBottomLeftRadius: '4px',
      borderTopRightRadius: '0',
      borderBottomRightRadius: '0',
    }),
    ...(isEndOfHighlighting && {
      borderTopRightRadius: '4px',
      borderBottomRightRadius: '4px',
      borderTopLeftRadius: '0',
      borderBottomLeftRadius: '0',
    }),
    ...(isStartOfPreviewing && {
      backgroundColor: 'rgba(0, 171, 193, 0.849)',
      borderTopLeftRadius: '4px',
      borderBottomLeftRadius: '4px',
      borderTopRightRadius: '0',
      borderBottomRightRadius: '0',
    }),
    ...(isEndOfPreviewing && {
      backgroundColor: 'rgba(0, 171, 193, 0.849)',
      borderTopRightRadius: '4px',
      borderBottomRightRadius: '4px',
      borderTopLeftRadius: '0',
      borderBottomLeftRadius: '0',
    }),
  }),
) as React.ComponentType<DateRangePickerDayProps<Dayjs>>;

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

export default function Calendar({ actions, startDate, endDate }: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [dateRange, setDateRange] = React.useState<DateRange<Dayjs>>([
    startDate ? dayjs(startDate) : null,
    endDate ? dayjs(endDate) : null,
  ]);

  const renderWeekPickerDay = (
    date: Dayjs,
    dateRangePickerDayProps: DateRangePickerDayProps<Dayjs>,
  ) => {
    return <DateRangePickerDay {...dateRangePickerDayProps} />;
  };

  return (
    <StyledContainer>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        adapterLocale="es"
        localeText={{ start: 'Entrada', end: 'Salida' }}
      >
        <StaticDateRangePicker
          displayStaticWrapperAs="desktop"
          value={dateRange}
          onChange={(newDateRange) => {
            setDateRange(newDateRange);
          }}
          components={{
            ActionBar: CustomActionBar,
          }}
          componentsProps={{
            actionBar: {
              actions: actions,
            },
          }}
          calendars={isMobile ? 1 : 2}
          dayOfWeekFormatter={(day: any) =>
            `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
          }
          disablePast
          disableHighlightToday
          renderDay={renderWeekPickerDay}
          renderInput={(startProps, endProps) => (
            <>
              <Input {...startProps} />
              <Grid sx={{ mx: 2 }}> - </Grid>
              <Input {...endProps} />
            </>
          )}
        />
      </LocalizationProvider>
    </StyledContainer>
  );
}
