import React from 'react';
import dayjs, { Dayjs } from 'dayjs';
import {
  LocalizationProvider,
  DateRangePickerDayProps,
  DateRange,
  StaticDateRangePicker,
  DateRangePickerDay,
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { useMediaQuery, useTheme, styled, Paper } from '@mui/material';
// require('./calendar-style-overrides.css');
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
  actions?: Array<any>;
  startDate: string | null;
  endDate: string | null;
  blockedDays?: string[];
}

const StyledContainer = styled(Paper)(({ theme }) => ({
  maxWidth: '36.875rem', // 590
  justifyContent: 'center',
  borderRadius: '.5rem',
  boxShadow: theme.shadows[4],
  padding: '1.5rem',
}));

const StyledGrid = styled(Grid)(({ theme }) => ({
  justifyContent: 'flex-end',
  [theme.breakpoints.down('sm')]: {
    justifyContent: 'space-between',
    borderBlockStart: '.063rem solid #E0E0E0',
    paddingBlock: '.5rem',
    paddingInline: '.2rem',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  color: 'rgb(0, 172, 193)',
  padding: '.5rem 1.375rem',
  '&:last-child': {
    backgroundColor: 'rgb(0, 172, 193)',
    color: 'white',
    boxShadow: theme.shadows[2],
    marginInlineStart: '.5rem',
    '&:hover': {
      backgroundColor: 'rgba(0, 171, 193, 0.849)',
    },
    [theme.breakpoints.down('sm')]: {
      flexGrow: 2,
    },
  },
}));

// const StyledCalendar = styled(StaticDateRangePicker)`
//   & div.css-193bp28 {
//     width: 100%;
//     min-width: 280px;
//   }

//   & div.css-mvmu1r {
//     margin: 0.094rem;
//   }

//   & span.css-10wpov9-MuiTypography-root {
//     font-weight: 700;
//     text-transform: capitalize;
//   }

//   & .css-i4bv87-MuiSvgIcon-root {
//     color: var(--main-color);
//   }

//   &
//     button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
//     border-radius: 4px;
//     background-color: var(--main-color);
//   }

//   &
//     button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected:hover {
//     background-color: var(--main-color-light);
//   }

//   &
//     button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
//     border-radius: 4px;
//     background-color: var(--main-color);
//   }

//   &
//     button.css-qhrdzm-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:hover {
//     border: none;
//     border-radius: 4px;
//   }

//   & div.css-18japi0-MuiDateRangePickerDay-rangeIntervalPreview {
//     border: 2px dashed transparent;
//   }

//   & div.css-1orce5z-MuiDateRangePickerDay-root {
//     border-radius: 4px;
//   }

//   &
//     button.css-l5pdik-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
//     border-radius: none;
//   }

//   & div.css-lsgr692-MuiDateRangePickerDay-rangeIntervalPreview {
//     background-color: rgb(224, 245, 248);
//   }

//   & div.css-1m3meum-MuiDateRangePickerDay-root {
//     background-color: rgb(224, 245, 248);
//   }

//   & div.css-1h14vs8-MuiDateRangePickerDay-root {
//     background-color: rgb(224, 245, 248);
//   }

//   &
//     button.css-qhrdzm-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
//     border-radius: 0;
//   }

//   &
//     div.MuiDateRangePickerDay-rangeIntervalPreview
//     .css-1o490ea-MuiDateRangePickerDay-rangeIntervalPreview {
//     border-radius: 0;
//   }

//   &
//     button.css-l5pdik-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
//     border-radius: 0;
//   }

//   & div.css-13idowi-MuiDateRangePickerDay-root:last-of-type {
//     border-radius: 0;
//   }

//   & div.css-9klgws-MuiDateRangePickerDay-root:last-of-type {
//     border-radius: 0;
//   }

//   & div.css-1lfmqym-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-1h14vs8-MuiDateRangePickerDay-root {
//     border-top-left-radius: 4px;
//     border-bottom-left-radius: 4px;
//   }

//   & div.css-1m3meum-MuiDateRangePickerDay-root {
//     border-top-right-radius: 4px;
//     border-bottom-right-radius: 4px;
//   }

//   & div.css-1m3meum-MuiDateRangePickerDay-root:first-of-type {
//     border-top-left-radius: 4px;
//     border-bottom-left-radius: 4px;
//   }

//   & div.css-1f2kitb-MuiDateRangePickerDay-root {
//     background-color: rgba(0, 172, 193, 0.12);
//   }

//   &
//     button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected {
//     background-color: var(--main-color);
//   }

//   &
//     button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
//     background-color: var(--main-color);
//   }

//   &
//     button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected {
//     background-color: var(--main-color);
//   }

//   &
//     button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected:hover {
//     background-color: var(--main-color-light);
//   }

//   &
//     button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected:hover {
//     background-color: var(--main-color-light);
//   }

//   & div.css-1m3meum-MuiDateRangePickerDay-root:hover {
//     background-color: var(--main-color-light);
//   }

//   & div.css-1f2kitb-MuiDateRangePickerDay-root:last-of-type {
//     border-radius: 4px;
//   }

//   & div.css-1f2kitb-MuiDateRangePickerDay-root:first-of-type {
//     border-radius: 4px;
//   }

//   & div.css-w25sph-MuiDateRangePickerDay-root:last-of-type {
//     border-top-right-radius: 4px;
//     border-bottom-right-radius: 4px;
//   }
//   & div.css-w25sph-MuiDateRangePickerDay-root:first-of-type {
//     border-top-left-radius: 4px;
//     border-bottom-left-radius: 4px;
//   }

//   & div.css-lsgr692-MuiDateRangePickerDay-rangeIntervalPreview {
//     border: none;
//   }

//   & div.css-lq5t8tz-MuiDateRangePickerDay-root {
//     background-color: transparent;
//     border-radius: 4px;
//   }

//   & div.css-1xiejpl-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-1dj40dz-MuiDateRangePickerDay-root:hover,
//   .css-1dj40dz-MuiDateRangePickerDay-root:focus {
//     background-color: transparent;
//   }

//   & div.css-1xiejpl-MuiDateRangePickerDay-root:hover,
//   .css-1xiejpl-MuiDateRangePickerDay-root:focus {
//     background-color: transparent;
//   }

//   & div.css-1tape97:not(:last-of-type) {
//     border-right: initial;
//   }

//   & div.css-1l1wsfz-MuiDateRangePickerDay-root:hover,
//   .css-1l1wsfz-MuiDateRangePickerDay-root:focus {
//     background-color: transparent;
//   }

//   & div.css-20b7q8-MuiDateRangePickerDay-root:hover,
//   .css-20b7q8-MuiDateRangePickerDay-root:focus {
//     background-color: transparent;
//   }

//   & div.css-1dj40dz-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-1l1wsfz-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-ye6zgh-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-20b7q8-MuiDateRangePickerDay-root {
//     background-color: transparent;
//   }

//   & div.css-18i6itm-MuiDateRangePickerDay-rangeIntervalPreview {
//     background-color: rgba(0, 172, 193, 0.12);
//     border: 2px solid transparent;
//     border-radius: none;
//   }

//   & div.css-1dheud2-MuiDateRangePickerDay-rangeIntervalPreview {
//     border: 2px solid transparent;
//   }

//   &
//     div.css-j1kj3q-MuiDateRangePickerDay-root:last-of-type.MuiDateRangePickerDay-rangeIntervalDayPreview {
//     border-radius: initial;
//   }
//   &
//     div.css-170wqfs-MuiDateRangePickerDay-root:last-of-type.MuiDateRangePickerDay-rangeIntervalDayPreview {
//     border-radius: 4px;
//     background-color: tomato;
//   }
//   @media (max-width: 599.95px) {
//     &
//       div
//       > .MuiButton-root.MuiButton-text.MuiButton-textPrimary.MuiButton-sizeMedium.MuiButton-textSizeMedium.MuiButtonBase-root.css-a27fkw-MuiButtonBase-root-MuiButton-root:last-child {
//       width: 60vw;
//     }

//     & div.css-1dj40dz-MuiDateRangePickerDay-root {
//       background-color: initial;
//     }

//     & div.css-n1byp1-MuiDateRangePickerDay-root {
//       background-color: initial;
//     }
//   }
//   @media (min-width: 600px) {
//     & div.css-193bp28 {
//       margin-inline-end: 10px;
//     }
//   }
// `;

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
        onChange={(newDateRange: DateRange<any>) => {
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
        renderDay={renderBlockedDays}
        renderInput={(startProps, endProps) => (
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
