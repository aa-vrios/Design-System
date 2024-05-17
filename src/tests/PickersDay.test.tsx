import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import dayjs, { Dayjs } from 'dayjs';
import PickersDay from '../componentes/Calendar/components/PickersDay';
import { DateRangePickerDayProps } from '@mui/x-date-pickers-pro';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { LocalizationProvider } from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

jest.mock('../componentes/Tooltip', () => (props: any) => (
  <div {...props}>{props.children}</div>
));

const theme = createTheme();

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {component}
      </LocalizationProvider>
    </ThemeProvider>,
  );
};

describe('PickersDay', () => {
  const selectedDates: [Dayjs, Dayjs] = [
    dayjs('2024-05-10'),
    dayjs('2024-05-15'),
  ];
  const day = dayjs('2024-05-12');
  const pickersDayProps: DateRangePickerDayProps<Dayjs> = {
    day,
    outsideCurrentMonth: false,
    selected: true,
    disabled: false,
    isHighlighting: false,
    isEndOfHighlighting: false,
    isStartOfHighlighting: false,
    isPreviewing: false,
    isEndOfPreviewing: false,
    isStartOfPreviewing: false,
    onDaySelect: function (): void {
      throw new Error('Function not implemented.');
    },
    isFirstVisibleCell: false,
    isLastVisibleCell: false,
  };

  it('should render a day within the selected range with tooltip', () => {
    renderWithProviders(
      <PickersDay
        selectedDates={selectedDates}
        pickersDayProps={pickersDayProps}
        blockedDays={[]}
      />,
    );

    const dayElement = screen.getByText(day.date().toString());
    expect(dayElement).toBeInTheDocument();
    const tooltipElement = screen.getByTitle('5 noches');
    expect(tooltipElement).toBeInTheDocument();
  });

  it('should render a day outside the selected range without tooltip', () => {
    const dayOutsideRange = dayjs('2024-05-20');
    renderWithProviders(
      <PickersDay
        selectedDates={selectedDates}
        pickersDayProps={{ ...pickersDayProps, day: dayOutsideRange }}
        blockedDays={[]}
      />,
    );
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
