/* eslint-disable jest/no-conditional-expect */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Calendar from '../componentes/Calendar';
import { LocalizationProvider } from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';

describe('Calendar', () => {
  const renderCalendar = (props = {}) => {
    return render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Calendar handleClose={jest.fn()} {...props} />
      </LocalizationProvider>,
    );
  };

  it('renderiza correctamente el componente', () => {
    renderCalendar();

    const days = screen.getAllByRole('gridcell');
    expect(days.length).toBeGreaterThan(0);
  });

  it('permite seleccionar una fecha', () => {
    const handleChange = jest.fn();
    renderCalendar({
      onChange: handleChange,
      notDisablePast: true,
      blockedDays: [],
      startDate: undefined,
      endDate: undefined,
    });

    const todayButton = screen.getByRole('button', {
      name: /^Today,/i,
    });

    expect(todayButton).toBeEnabled();

    fireEvent.click(todayButton);
    expect(handleChange).toHaveBeenCalled();
  });

  it('permite limpiar la selección con el botón Borrar', () => {
    const handleChange = jest.fn();
    renderCalendar({
      actions: ['clear'],
      startDate: new Date(),
      endDate: new Date(),
      onChange: handleChange,
    });

    const clearButton = screen.getByText('Borrar');
    fireEvent.click(clearButton);

    expect(handleChange).toHaveBeenCalledWith({
      from: undefined,
      to: undefined,
    });
  });

  it('muestra correctamente la leyenda si hay demandDays', () => {
    renderCalendar({
      demandDays: [{ date: new Date().toISOString(), status: 'high_demand' }],
    });

    expect(screen.getByText(/Muy solicitado/i)).toBeInTheDocument();
    expect(screen.getByText(/Según la demanda/i)).toBeInTheDocument();
  });

  it('permite cambiar de mes', () => {
    const handleMonthChange = jest.fn();
    renderCalendar({ onMonthChange: handleMonthChange });

    const buttons = screen.getAllByRole('button');

    const nextButton = buttons.find(
      (btn) =>
        btn.getAttribute('aria-label')?.toLowerCase().includes('next') ||
        btn.textContent?.includes('›') ||
        btn.getAttribute('title')?.toLowerCase().includes('next'),
    );

    if (nextButton) {
      fireEvent.click(nextButton);
      expect(handleMonthChange).toHaveBeenCalled();
    } else {
      console.log(buttons.map((b) => b.outerHTML));
      throw new Error('No se encontró botón para avanzar mes');
    }
  });
});
