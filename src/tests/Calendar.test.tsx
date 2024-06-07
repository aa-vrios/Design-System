import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Calendar from '../componentes/Calendar';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';

describe('Calendar Component', () => {
  const renderCalendar = (props = {}) => {
    return render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Calendar handleClose={jest.fn()} {...props} />
      </LocalizationProvider>,
    );
  };

  it('renders Calendar component', () => {
    renderCalendar();

    const prevMonthButtons = screen.queryAllByLabelText('Previous month');
    expect(prevMonthButtons.length).toBeGreaterThan(0);
    prevMonthButtons.forEach((button) => {
      expect(button).toBeInTheDocument();
    });

    const nextMonthButtons = screen.queryAllByLabelText('Next month');
    expect(nextMonthButtons.length).toBeGreaterThan(0);
    nextMonthButtons.forEach((button) => {
      expect(button).toBeInTheDocument();
    });
  });

  it('handles date selection', () => {
    const handleChange = jest.fn();
    renderCalendar({ onChange: handleChange });

    const today = dayjs().format('D');
    const dayButtons = screen.getAllByText(today);

    const visibleButton = dayButtons.find(
      (button) => button.getAttribute('aria-selected') === 'false',
    );
    if (visibleButton) {
      fireEvent.click(visibleButton);
    }

    expect(handleChange).toHaveBeenCalled();
  });

  it('clears date selection', () => {
    renderCalendar({ actions: ['clear'] });

    const clearButton = screen.getByText('Borrar');
    fireEvent.click(clearButton);

    const startDate = screen.queryByLabelText('start date');
    const endDate = screen.queryByLabelText('end date');
    expect(startDate).toBeNull();
    expect(endDate).toBeNull();
  });

  it('handles month change', () => {
    renderCalendar();

    const nextMonthButtons = screen.queryAllByLabelText('Next month');
    fireEvent.click(nextMonthButtons[0]);

    const prevMonthButtons = screen.queryAllByLabelText('Previous month');
    expect(prevMonthButtons.length).toBeGreaterThan(0);
  });
});
