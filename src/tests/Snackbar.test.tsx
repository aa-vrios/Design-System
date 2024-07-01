import React from 'react';
import Snackbar from '../componentes/Snackbar';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Componente Snackbar', () => {
  test('Muestra snackbar Success', () => {
    render(
      <Snackbar
        open={true}
        onClose={jest.fn()}
        message="Success message"
        severity="success"
      />,
    );

    const body = screen.getByText('Success message');
    const icon = screen.getByTestId('CheckCircleOutlineOutlinedIcon');
    expect(body).toBeInTheDocument();
    expect(body).toHaveStyle('backgroundColor: #E6EFE6');
    expect(icon).toBeInTheDocument();
  });

  test('Muestra snackbar Error', () => {
    render(
      <Snackbar
        open={true}
        onClose={jest.fn()}
        message="Error message"
        severity="error"
      />,
    );

    const body = screen.getByText('Error message');
    const icon = screen.getByTestId('ErrorOutlineOutlinedIcon');
    expect(body).toBeInTheDocument();
    expect(body).toHaveStyle('backgroundColor: #FAE6E6');
    expect(icon).toBeInTheDocument();
  });
});
