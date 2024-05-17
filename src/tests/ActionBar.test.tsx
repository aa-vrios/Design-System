import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ActionBar from '../componentes/Calendar/components/ActionBar';
import dayjs from 'dayjs';

const theme = createTheme();

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>);
};

describe('ActionBar', () => {
  const handleClose = jest.fn();
  const onClear = jest.fn();
  const onSetToday = jest.fn();
  const startDate = dayjs('2024-05-10');
  const endDate = dayjs('2024-05-15');

  it('should render the correct number of nights', () => {
    renderWithTheme(
      <ActionBar
        actions={['accept', 'cancel']}
        handleClose={handleClose}
        startDate={startDate}
        endDate={endDate}
        onClear={onClear}
        onSetToday={onSetToday}
      />,
    );
    expect(screen.getByText('5 noches')).toBeInTheDocument();
    expect(screen.getByText('10 de May. - 15 de May.')).toBeInTheDocument();
  });

  it('should call onClear and handleClose when cancel is clicked', () => {
    renderWithTheme(
      <ActionBar
        actions={['accept', 'cancel']}
        handleClose={handleClose}
        startDate={startDate}
        endDate={endDate}
        onClear={onClear}
        onSetToday={onSetToday}
      />,
    );

    fireEvent.click(screen.getByText('Cancelar'));
    expect(onClear).toHaveBeenCalled();
    expect(handleClose).toHaveBeenCalledWith(false);
  });

  it('should call onClear and handleClose when accept is clicked with the same start and end date', () => {
    renderWithTheme(
      <ActionBar
        actions={['accept']}
        handleClose={handleClose}
        startDate={startDate}
        endDate={startDate}
        onClear={onClear}
        onSetToday={onSetToday}
      />,
    );

    fireEvent.click(screen.getByText('Aplicar'));
    expect(onClear).toHaveBeenCalled();
    expect(handleClose).toHaveBeenCalledWith(false);
  });

  it('should call handleClose when accept is clicked with different start and end dates', () => {
    renderWithTheme(
      <ActionBar
        actions={['accept']}
        handleClose={handleClose}
        startDate={startDate}
        endDate={endDate}
        onClear={onClear}
        onSetToday={onSetToday}
      />,
    );

    fireEvent.click(screen.getByText('Aplicar'));
    expect(handleClose).toHaveBeenCalledWith(false);
  });

  it('should call onSetToday when "Hoy" button is clicked', () => {
    renderWithTheme(
      <ActionBar
        actions={['today']}
        handleClose={handleClose}
        startDate={startDate}
        endDate={endDate}
        onClear={onClear}
        onSetToday={onSetToday}
      />,
    );

    fireEvent.click(screen.getByText('Hoy'));
    expect(onSetToday).toHaveBeenCalled();
  });
});
