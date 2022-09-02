import * as React from 'react';
import { Dayjs } from 'dayjs';
import { Button, useMediaQuery, useTheme } from '@mui/material';
import Grid from '../Grid';
import Input from '../Input';
// import Button from '../Button';
import { LocalizationProvider } from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import {
  DateRangePicker,
  DateRange,
} from '@mui/x-date-pickers-pro/DateRangePicker';
import './calendar-style-overrides.css';
require('dayjs/locale/es');

export default function Calendar(props: any) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [dateRange, setDateRange] = React.useState<DateRange<Dayjs>>([
    null,
    null,
  ]);

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale="es"
      localeText={{ start: 'Entrada', end: 'Salida' }}
    >
      <DateRangePicker
        value={dateRange}
        onChange={(newDateRange) => {
          setDateRange(newDateRange);
        }}
        // components={{ PaperContent: () => <Button>Cancel</Button> }}
        // Coustom components: https://mui.com/x/react-date-pickers/custom-components/
        components={{ ActionBar: () => <Button>Cancel</Button> }}
        calendars={isMobile ? 1 : 2}
        dayOfWeekFormatter={(day: any) =>
          `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
        }
        PopperProps={{ placement: 'auto-start' }}
        disablePast
        disableHighlightToday
        closeOnSelect={false}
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
